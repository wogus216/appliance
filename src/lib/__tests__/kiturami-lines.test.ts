import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { kituramiCodesByProduct } from '@/lib/data/blog/posts/kiturami-codes-by-product';
import { KITURAMI_LINES, KITURAMI_LINE_ROWS } from '@/lib/data/error-codes/kiturami-lines';
import { getErrorCodeLookupBrands } from '@/lib/data/error-codes/lookup';
import { lookupErrorCode } from '@/lib/error-code-lookup';
import { getBrandErrorCodes, splitDisplayCodes } from '@/lib/error-codes';

type Source = Record<string, { name: string; url: string; rows: { label: string; codes: string[]; text: string }[] }>;
const source: Source = JSON.parse(readFileSync(join(process.cwd(), 'research/evidence/2026-12-27/kiturami-25/rows-by-product.json'), 'utf8'));
const { entries, lines } = getErrorCodeLookupBrands().find(({ brand }) => brand === 'Kiturami')!;
const search = (code: string, line: string) => lookupErrorCode(entries, code, line, lines);
const plain = (value: string) => value.replace(/\s+/g, '');

const codesOf = (id: number) => new Set(source[id].rows.flatMap((row) => row.codes));
const allCodes = [...new Set(KITURAMI_LINES.flatMap(({ id }) => [...codesOf(id)]))].sort();
/** 자가진단 페이지에는 없고 거꾸로 IN AD 설명서(28쪽 E2 05)에만 있는 번호 */
const MANUAL_ONLY = new Set(['192|04', '192|05']);
/** 자가진단 본문이 97 경보를 '50'으로 적은 두 제품군. 표의 번호 칸에는 없다 */
const IN_BODY_ONLY = new Set(['350|50', '355|50']);

describe('귀뚜라미 25개 제품군의 검색', () => {
  it('제품군 이름은 25개이고 공식 페이지 주소가 근거와 같다', () => {
    expect(KITURAMI_LINES).toHaveLength(25);
    expect(new Set(KITURAMI_LINES.map(({ name }) => plain(name).toUpperCase())).size).toBe(25);
    for (const { id, url } of KITURAMI_LINES) expect(source[id].url).toBe(url);
    expect(Object.keys(source)).toHaveLength(25);
  });

  it('원문에서 읽은 번호가 충분하다(대조군)', () => {
    expect(allCodes.length).toBeGreaterThan(60);
    for (const code of ['98', '34', '10', '05', 'E622', 'E294', 'E001', '01']) expect(allCodes).toContain(code);
  });

  it.each(KITURAMI_LINES.map((line) => [line.name, line] as const))('%s: 모든 번호에 그 제품군의 답만 준다', (_name, line) => {
    const own = codesOf(line.id);
    for (const code of [...allCodes, '50']) {
      const key = `${line.id}|${code}`;
      const known = own.has(code) || MANUAL_ONLY.has(key) || IN_BODY_ONLY.has(key);
      for (const typed of [line.name, plain(line.name), `${line.name} 가스보일러`]) {
        const result = search(code, typed);
        expect(result.knownLine?.name, `${typed} ${code}`).toBe(line.name);
        // 앞자리를 붙인 설명서 표기(E1 10 → E110)는 제품군이 맞을 때만 답이 된다.
        const alias = result.codeMatches.some((entry) => entry.matchedAlias);
        expect(result.type, `${typed} ${code}`).toBe(known || alias ? 'product_line' : 'none');
        for (const entry of result.codeMatches) expect(entry.productLines, `${typed} ${code}`).toContain(line.name);
        if (!known && !alias) expect(result.codeMatches, `${typed} ${code}`).toEqual([]);
      }
    }
  });

  it('글의 표에서 「없음」이 아닌 칸은 그 제품군의 검색 결과가 된다', () => {
    let checked = 0;
    for (const section of kituramiCodesByProduct.sections.slice(1, 4)) {
      const table = section.table;
      if (!table || table.caption.includes('같은 계통')) continue;
      for (const row of table.rows) {
        const names = row.label.split(' / ').map((label) => {
          const suffix = /^(L20|S20)$/.test(label) ? `거꾸로 ECO 콘덴싱 ${label}` : label;
          return KITURAMI_LINES.find(({ name }) => plain(name) === plain(suffix));
        });
        for (const line of names) {
          expect(line, row.label).toBeDefined();
          table.columns.forEach((column, i) => {
            const code = column.match(/E?\d{2,3}/)![0];
            const result = search(code, line!.name);
            // 거꾸로 IN AD의 05는 표 아래 설명으로 적은 설명서 표기라 허브 항목이 답한다.
            const manualOnly = MANUAL_ONLY.has(`${line!.id}|${code}`);
            expect(result.type, `${line!.name} ${code}`).toBe(row.values[i] === '없음' && !manualOnly ? 'none' : 'product_line');
            checked += 1;
          });
        }
      }
    }
    expect(checked).toBe(17 * 4 + 8 * 3);
  });

  it('비교 행은 원문에 있는 번호만 쓰고 허브 항목과 겹치지 않는다', () => {
    const hub = getBrandErrorCodes('Kiturami').flatMap((group) => group.entries);
    const seen = new Set<string>();
    for (const row of KITURAMI_LINE_ROWS) {
      expect(row.action.length, row.code).toBeGreaterThan(5);
      for (const id of row.lines) {
        const { name } = KITURAMI_LINES.find((line) => line.id === id)!;
        for (const code of splitDisplayCodes(row.code)) {
          const key = `${id}|${code}`;
          expect(codesOf(id).has(code) || IN_BODY_ONLY.has(key), `${name} ${code}: 원문에 없음`).toBe(true);
          expect(hub.some((entry) => splitDisplayCodes(entry.code).includes(code) && entry.productLines?.includes(name)), `${name} ${code}: 허브와 겹침`).toBe(false);
          // E495는 원문에서 물 부족과 지진 감지 두 행에 적혀 있다.
          if (code !== 'E495') expect(seen.has(key), `${name} ${code}: 두 번 적음`).toBe(false);
          seen.add(key);
        }
      }
    }
  });

  it('가스 경보는 어느 제품군에서도 밖에서 연락하라는 순서를 지킨다', () => {
    const gas = KITURAMI_LINE_ROWS.filter(({ code }) => ['97', '50', 'E297'].includes(code));
    expect(gas.flatMap(({ lines: ids }) => ids)).toHaveLength(12 + 2 + 7);
    for (const { action } of gas) {
      expect(action.indexOf('쓰지 말고')).toBeLessThan(action.indexOf('밸브'));
      expect(action.indexOf('창문')).toBeLessThan(action.indexOf('밖에서'));
    }
    for (const { code, action } of KITURAMI_LINE_ROWS) {
      if (/전원 코드를 뺐다가/.test(action)) expect(action, code).toContain('모두 말랐을 때만');
      if (/재가동하세요/.test(action)) expect(action, code).toContain('가스 냄새와 가스 경보가 모두 없을 때만');
    }
  });
});

describe('귀뚜라미 허브의 앵커와 제품군', () => {
  it.each([
    ['gas-boiler-98', '98', ['거꾸로IN', '거꾸로IIHi']],
    ['gas-boiler-98-2', '98', ['거꾸로 IoT 콘덴싱']],
    ['gas-boiler-98-3', '98', ['거꾸로 콘덴싱', '거꾸로 NEW콘덴싱', '거꾸로 하이핀']],
    ['gas-boiler-10', '10', ['거꾸로 IN AD']],
    ['gas-boiler-10-2', '10', ['거꾸로 IoT 콘덴싱']],
  ])('%s의 짝이 바뀌지 않는다', (anchorId, code, productLines) => {
    const entry = getBrandErrorCodes('Kiturami')[0].entries.find((item) => item.anchorId === anchorId);
    expect(entry).toMatchObject({ code, productLines });
  });
});

/** origin/main 9dcb746이 내보낸 허브 앵커(2026-12-27). 하이얼 허브는 상세로 합쳐 뺐다. 밖에서 걸린 링크가 있어 지우지 않는다. */
const DEPLOYED_ANCHORS: Record<string, string[]> = {
  Samsung: [
    'air-conditioner-e101', 'air-conditioner-e422', 'air-conditioner-e458', 'air-conditioner-e464', 'washer-5c', 'dryer-9c2', 'dryer-hc', 'dryer-tc5',
  ],
  SKMagic: [
    'dishwasher-au', 'dishwasher-dr', 'dishwasher-e2', 'dishwasher-e3', 'dishwasher-e4', 'dishwasher-f1', 'dishwasher-f3', 'dishwasher-f5', 'dishwasher-f9', 'dishwasher-ts-to', 'water-purifier-f-01',
  ],
  Cuckoo: [
    'dishwasher-dr', 'dishwasher-e1', 'dishwasher-e2', 'dishwasher-e3', 'dishwasher-e4', 'dishwasher-e6-e7', 'dishwasher-ed',
  ],
  Roborock: [
    'robot-vacuum-error-1', 'robot-vacuum-error-10', 'robot-vacuum-error-13', 'robot-vacuum-error-18', 'robot-vacuum-error-2', 'robot-vacuum-error-4', 'robot-vacuum-error-4-2', 'robot-vacuum-error-5', 'robot-vacuum-error-7', 'robot-vacuum-error-9',
  ],
  Kiturami: [
    'gas-boiler-01-02-03', 'gas-boiler-04-05', 'gas-boiler-06', 'gas-boiler-07', 'gas-boiler-08', 'gas-boiler-10', 'gas-boiler-10-2', 'gas-boiler-21', 'gas-boiler-95', 'gas-boiler-96', 'gas-boiler-97', 'gas-boiler-98', 'gas-boiler-98-2', 'gas-boiler-e001-e002-e003', 'gas-boiler-e106', 'gas-boiler-e107-e110', 'gas-boiler-e204-e214-e224-e234', 'gas-boiler-e294-e495', 'gas-boiler-e297', 'gas-boiler-e396-e399', 'gas-boiler-e491', 'gas-boiler-e508', 'gas-boiler-e621', 'gas-boiler-e622', 'gas-boiler-e743',
  ],
  Navien: [
    'gas-boiler-e594-e615', 'gas-boiler-er02', 'gas-boiler-er03-e3-e003', 'gas-boiler-er24-e324', 'gas-boiler-er25-e325', 'gas-boiler-er26-e026', 'gas-boiler-er28-e228', 'gas-boiler-er29-e255', 'gas-boiler-er407-e407-er07-er08', 'gas-boiler-er49-e049', 'gas-boiler-er50-e250', 'gas-boiler-er51-e351', 'gas-boiler-er54-e154',
  ],
  LG: [
    'refrigerator-cf', 'refrigerator-co', 'refrigerator-dh', 'refrigerator-er-ff', 'refrigerator-er-rf',
  ],
};

describe('배포된 허브 앵커', () => {
  it.each(Object.entries(DEPLOYED_ANCHORS))('%s: 하나도 사라지지 않는다', (brand, anchors) => {
    const now = getBrandErrorCodes(brand).flatMap((group) => group.entries.map((entry) => entry.anchorId));
    expect(anchors.filter((anchor) => !now.includes(anchor))).toEqual([]);
  });
});

it('제품군 이름을 띄엄띄엄 적어도 그 낱말이 모두 든 제품군만 보여 준다', () => {
  const { codeMatches, candidateLines } = search('E622', 'ECO S20');
  expect(candidateLines.map(({ name }) => name)).toEqual(['거꾸로 ECO 콘덴싱 S20']);
  expect(codeMatches.flatMap((entry) => entry.productLines)).toEqual(['거꾸로 ECO 콘덴싱 S20']);
});
