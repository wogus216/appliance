// @vitest-environment jsdom
// @vitest-environment-options {"url":"https://salimlab.kr/error-codes"}
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import { ModelCodeLookup } from '@/components/error-codes/model-code-lookup';
import { getErrorCodeLookupBrands } from '@/lib/data/error-codes/lookup';
import { getBrandErrorCodes, getErrorCodeBrands, getErrorCodeEntryHref, splitDisplayCodes } from '@/lib/error-codes';
import { lookupErrorCode } from '@/lib/error-code-lookup';

const brands = getErrorCodeLookupBrands();

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

async function submit(brand: string, code: string, model = '') {
  const container = document.createElement('div');
  const root = createRoot(container);
  const gtag = vi.fn();
  window.gtag = gtag;
  try {
    await act(() => root.render(createElement(ModelCodeLookup, { brands })));
    for (const [field, value] of Object.entries({ brand, code, model })) {
      const element = container.querySelector(`#lookup-${field}`)!;
      await act(() => {
        Object.getOwnPropertyDescriptor(Object.getPrototypeOf(element), 'value')!.set!.call(element, value);
        element.dispatchEvent(new Event('change', { bubbles: true }));
      });
    }
    expect(gtag).not.toHaveBeenCalled();
    await act(() => { container.querySelector('form')!.requestSubmit(); });
    const result = container.querySelector('#lookup-result[aria-live="polite"][aria-atomic="true"]')!;
    return {
      heading: result.querySelector('p')?.textContent,
      links: [...result.querySelectorAll('li a')].map((link) => [link.getAttribute('href'), link.textContent]),
      text: result.textContent ?? '',
      outside: [...result.querySelectorAll('a[target="_blank"]')].map((link) => link.getAttribute('href')),
      calls: gtag.mock.calls,
    };
  } finally {
    await act(() => root.unmount());
    delete window.gtag;
  }
}

describe('검색 결과 화면', () => {
  it('98은 링크만 읽어도 제품군과 뜻을 구분할 수 있다', async () => {
    expect((await submit('Kiturami', '98')).links).toEqual([
      ['/error-codes/Kiturami#gas-boiler-98', expect.stringMatching(/거꾸로IN.*거꾸로IIHi.*물 부족/)],
      ['/error-codes/Kiturami#gas-boiler-98-2', expect.stringMatching(/거꾸로 IoT 콘덴싱.*과열 안전장치/)],
      ['/error-codes/Kiturami#gas-boiler-98-3', expect.stringMatching(/거꾸로 콘덴싱.*거꾸로 NEW콘덴싱.*거꾸로 하이핀.*과열 또는 지진 감지/)],
    ]);
  });

  it('E110 후보마다 해당 제품군의 표기를 보여 준다', async () => {
    const { links } = await submit('Kiturami', 'E110');
    // IN AD·AST 콘덴싱 둘에, 비교표에만 있는 두 묶음이 더해진다.
    expect(links).toHaveLength(4);
    expect(links.flat().join(' ')).toMatch(/거꾸로 IN AD.*E1 10/);
    expect(links.flat().join(' ')).toMatch(/AST 콘덴싱.*E110/);
    expect(links.flat().join(' ')).toMatch(/거꾸로 IN L10.*E107 \/ E110/);
    expect(links.flat().join(' ')).toMatch(/빌라형 거꾸로 콘덴싱.*06 \/ E110/);
  });

  it.each([
    ['E1 10', 'gas-boiler-10', '공식 원문 둘이 다름'],
    ['E2 04', 'gas-boiler-04-05', 'E2 04 → 04 · 수온센서 이상'],
    ['E2 05', 'gas-boiler-04-05', 'E2 05 → 05 · 과열센서 이상'],
  ])('%s + 거꾸로 IN AD는 해당 제품군의 코드 본문만 연결한다', async (code, anchor, meaning) => {
    const { heading, links } = await submit('Kiturami', code, '거꾸로 IN AD');
    expect(heading).toContain('제품군 일치');
    expect(links).toEqual([[`/error-codes/Kiturami#${anchor}`, expect.stringContaining(meaning)]]);
  });

  it('아는 제품군의 자료에 없는 표기는 찾지 못했다고 답하고 다른 제품군의 안내를 내놓지 않는다', async () => {
    const result = await submit('Kiturami', 'E98', '거꾸로IN');
    expect(result.heading).toContain('거꾸로IN의 공식 자가진단 자료에서 E98 표시를 찾지 못했습니다');
    expect(result.links).toEqual([]);
    expect(result.outside).toContain('https://krb.co.kr/self/359');
    expect(result.text).not.toContain('과열');
  });

  it('이름의 일부만 적으면 하나로 정하지 않고 고르게 한다', async () => {
    const result = await submit('Kiturami', '98', '콘덴싱');
    expect(result.heading).toContain('똑같은 줄을 고르세요');
    expect(result.links.map(([href]) => href)).toEqual([
      '/error-codes/Kiturami#gas-boiler-98-2', '/error-codes/Kiturami#gas-boiler-98-3',
    ]);
  });

  it('비교표로 보내는 결과에는 뜻과 먼저 할 일이 함께 있다', async () => {
    const result = await submit('Kiturami', '34', '거꾸로 콘덴싱');
    expect(result.links[0]).toEqual(['/blog/kiturami-codes-by-product#section-1', expect.stringContaining('응축수 배출 불량')]);
    expect(result.text).toContain('가동을 멈춘 뒤 1588-9000에 연락하세요');
    expect(result.text).toContain('이름이 비슷한 제품군');
  });

  it('쿠쿠 CS0620T의 E4는 A0611이 아니라 누수 점검과 전원 조건을 답한다', async () => {
    const result = await submit('Cuckoo', 'E4', 'CS0620T');
    expect(result.heading).toBe('정확한 모델 일치');
    expect(result.text).toContain('누수 점검');
    expect(result.text).toContain('손과 플러그·콘센트 주변이 모두 말랐을 때만');
    expect(result.text).not.toContain('A0611');
  });

  it('건조기 모델에 세탁기 공통 안내만 있으면 다른 제품군임을 먼저 알린다', async () => {
    expect((await submit('Samsung', '4C', 'DV17A9720BV')).heading).toContain('다른 제품군');
  });

  it('여러 제품군이 공유하는 안내도 입력한 제품군으로 좁힌다', async () => {
    const result = await submit('Kiturami', '07', '거꾸로 IN AD');
    expect(result.heading).toContain('제품군 일치');
    expect(result.links).toEqual([['/error-codes/Kiturami#gas-boiler-07', expect.stringContaining('거꾸로 IN AD')]]);
    expect(result.links[0][1]).not.toContain('거꾸로 IoT 콘덴싱');
  });

  it('모델 미표기 공통 자료는 다른 제품 전용으로 단정하지 않는다', async () => {
    const result = await submit('Samsung', 'E101', 'AR07A9170HCN');
    expect(result.heading).toContain('적용 범위');
    expect(result.links[0][1]).toContain('모델 미표기');
  });

  it('HC는 링크에서 세탁기 공통과 건조기 모델의 뜻을 구분한다', async () => {
    const result = await submit('Samsung', 'HC', 'WD25DB8995BZ');
    expect(result.heading).toContain('공통 안내');
    expect(result.links).toEqual([
      ['/blog/samsung-washer-check-codes#section-0', expect.stringMatching(/드럼세탁기 공통 안내.*세탁 히터/)],
      ['/error-codes/Samsung#dryer-hc', expect.stringMatching(/건조기.*DV17A9720BV.*압축기 과열/)],
    ]);
  });

  it('공백만 입력한 경우 검색 통계에 포함하지 않는다', async () => {
    expect((await submit('Samsung', '   ')).calls).toEqual([]);
  });

  it.each([
    ['Roborock', '4', 'S7', 'exact_model'],
    ['Kiturami', '10', '거꾸로 IN AD', 'product_line'],
    ['Samsung', 'HC', 'WD25DB8995BZ', 'common'],
    ['Samsung', '없는 코드', '임의 모델', 'none'],
  ])('제출할 때만 %s %s의 결과 유형 한 개를 보낸다', async (brand, code, model, type) => {
    expect((await submit(brand, code, model)).calls).toEqual([['event', 'error_code_lookup', { result_type: type }]]);
  });
});

function search(brand: string, code: string, model = '') {
  const { entries, lines } = brands.find((option) => option.brand === brand)!;
  return lookupErrorCode(entries, code, model, lines);
}

describe('모델명과 코드 검색', () => {
  it('같은 코드를 쓰는 로보락 모델을 구분하고 해당 공식 설명서와 점검 위치를 연결한다', () => {
    const { codeMatches, modelMatches } = search('Roborock', 'error4', ' s7 ');
    expect(codeMatches).toHaveLength(2);
    expect(modelMatches).toHaveLength(1);
    expect(modelMatches[0].source).toMatchObject({
      model: 'S7',
      manualLabel: expect.stringContaining('Roborock S7 공식 영문 설명서'),
      href: '/error-codes/Roborock#action-roborock-s7-error4',
    });
    expect(search('Roborock', 'Error 4', 'Qrevo Curv').modelMatches[0].source.href)
      .toBe('/error-codes/Roborock#action-roborock-error4');
    expect(search('Roborock', 'Error 4', 'S7 MaxV').modelMatches).toEqual([]);
  });

  it('쿠쿠 E4에서 확인된 모델만 기존 상세 안내에 연결한다', () => {
    expect(search('Cuckoo', 'e4', 'cdw-a0611ts').modelMatches[0].source.href)
      .toBe('/error-codes/Cuckoo/dishwasher/e4');
    expect(search('Cuckoo', 'E4', 'CDW-A0611').modelMatches).toEqual([]);
  });

  it.each([
    ['DWA2900', 'dwa2900', 'FAQ210104033077'],
    ['DWA2910', 'dwa29', 'FAQ210104033077'],
    ['DWA2920', 'dwa29', 'FAQ210104033077'],
    ['DWA2930', 'dwa29', 'FAQ210104033077'],
    ['DWA2800', 'dwa28', 'FAQ261028039815'],
    ['DWA2810', 'dwa28', 'FAQ261028039815'],
    ['DWA2820', 'dwa28', 'FAQ261028039815'],
  ])('SK매직 %s의 E4는 해당 절과 공식 FAQ를 연결한다', (model, anchor, faqId) => {
    const { modelMatches } = search('SKMagic', 'e4', ` ${model.toLowerCase()} `);
    expect(modelMatches).toHaveLength(1);
    expect(modelMatches[0].source).toMatchObject({
      model,
      href: `/error-codes/SKMagic/dishwasher/e4#${anchor}`,
      manualUrl: expect.stringContaining(`inputFaqId=${faqId}`),
      stopCondition: expect.stringContaining('다시 가동하지 말고'),
    });
  });

  it('DWA2900의 E4 검색 결과는 FAQ 본문 누락과 조치 전 문의만 안내한다', () => {
    const { source } = search('SKMagic', 'E4', 'DWA2900').modelMatches[0];
    expect(source.summary).toMatch(/제목.*연결 제품.*본문.*없/);
    expect(source.summary).toMatch(/조치 전.*1600-1661/);
    expect(source.stopCondition).toContain('다시 가동하지 말고');
    expect([source.summary, source.stopCondition].join(' ')).not.toMatch(/1~2일|재연결/);
  });

  it.each(['DWA-81R0D00SL', 'DWA29', 'DWA2900X', '12인용'])(
    'SK매직 E4에서 근거 범위를 확인하지 못한 %s는 일반 상세 안내로 보낸다', (model) => {
      const { codeMatches, modelMatches } = search('SKMagic', 'E4', model);
      expect(codeMatches[0].href).toBe('/error-codes/SKMagic/dishwasher/e4');
      expect(modelMatches).toEqual([]);
    },
  );

  it('함께 표기된 코드는 개별 코드로도 찾되 보일러 제품군은 모델 일치로 표시하지 않는다', () => {
    expect(search('Cuckoo', 'e7').codeMatches.map((entry) => entry.code)).toContain('E6 / E7');
    const boiler = search('Navien', 'E250', '가스보일러');
    expect(boiler.codeMatches.map((entry) => entry.code)).toContain('Er50 / E250');
    expect(boiler.modelMatches).toEqual([]);
  });

  it('브랜드에 없는 코드나 빈 코드는 결과를 반환하지 않는다', () => {
    expect(search('Cuckoo', 'Error 4', 'S7').codeMatches).toEqual([]);
    expect(search('Roborock', '   ', 'S7').codeMatches).toEqual([]);
  });
});

describe('글에서 풀어 쓴 공통 코드도 검색에 걸린다', () => {
  const samsung = getErrorCodeLookupBrands().find((brand) => brand.brand === 'Samsung')!;

  it.each([
    ['4C', '#section-1'], ['4e', '#section-1'], ['5E', '#section-2'], ['UE', '#section-3'], ['U6', '#section-3'],
    ['dC', '#section-4'], ['dE', '#section-4'], ['LC', '#section-4'], ['LE', '#section-4'], ['oC', '#section-0'], ['FE', '#section-0'],
  ])('삼성 %s는 세탁기 글의 해당 절로 간다', (code, anchor) => {
    const { codeMatches } = lookupErrorCode(samsung.entries, code, '');
    const match = codeMatches.find((entry) => entry.href === `/blog/samsung-washer-check-codes${anchor}`);
    expect(match, code).toBeDefined();
    expect(match!.category).toBe('세탁기');
    // 공통 안내를 특정 모델에서 확인한 자료처럼 보이게 하지 않는다.
    expect(match!.models).toEqual([]);
    expect(match!.scopeNote).toContain('공통 안내');
    expect(search('Samsung', code).type).toBe('common');
  });

  it('5C는 모델이 확인된 허브 항목을 공통 안내보다 먼저 보여준다', () => {
    const { codeMatches } = lookupErrorCode(samsung.entries, '5C', '');
    expect(codeMatches[0].href).toContain('/error-codes/Samsung');
    expect(codeMatches.map((entry) => entry.href)).toContain('/blog/samsung-washer-check-codes#section-2');
  });
});

describe('제품군과 표기를 구분하는 코드 검색', () => {
  it.each(['F01', 'F:01'])('SK매직 %s + WPU-IAC425는 같은 누수 안내를 연다', (code) => {
    const result = search('SKMagic', code, 'WPU-IAC425');
    expect(result.modelMatches.map(({ source }) => source.href)).toEqual(['/error-codes/SKMagic#action-skmagic-f01']);
    expect(result.type).toBe('exact_model');
    expect(search('SKMagic', code, 'WPU-A710C').type).toBe('common');
  });

  it.each(['4', 'Error 4'])('로보락 %s는 모델에 맞는 센서 안내를 연다', (code) => {
    for (const model of ['S7', 'S8 Pro Ultra', 'Qrevo Curv']) {
      const result = search('Roborock', code, model);
      expect(result.modelMatches.map(({ source }) => source.href)).toEqual([
        model === 'S7' ? '/error-codes/Roborock#action-roborock-s7-error4' : '/error-codes/Roborock#action-roborock-error4',
      ]);
      expect(result.type).toBe('exact_model');
    }
  });

  it.each([
    ['98', '물 부족', '과열 안전장치', 3],
    ['10', '공식 원문 둘이 다름', '송풍기 회전수 이상', 2],
  ])('귀뚜라미 %s의 허브 항목은 제품군마다 다른 본문을 가리킨다', (code, first, second, count) => {
    const hub = search('Kiturami', code).codeMatches.filter(({ href }) => href?.startsWith('/error-codes/'));
    expect(hub).toHaveLength(count);
    expect(hub.slice(0, 2).map(({ description, href }) => [description, href])).toEqual([
      [expect.stringContaining(first), `/error-codes/Kiturami#gas-boiler-${code}`],
      [expect.stringContaining(second), `/error-codes/Kiturami#gas-boiler-${code}-2`],
    ]);
    expect(search('Kiturami', code, '거꾸로 IoT 콘덴싱').codeMatches).toEqual([hub[1]]);
  });

  it.each([
    ['E98', '98', '거꾸로 IoT 콘덴싱'],
    ['E97', '97', '거꾸로 IoT 콘덴싱'],
    ['E01', '01 / 02 / 03', '거꾸로 IoT 콘덴싱'],
    ['E0 01', '01 / 02 / 03', '거꾸로 IN AD'],
    ['E1 07', '07', '거꾸로 IN AD'],
    ['E1 10', '10', '거꾸로 IN AD'],
    ['E2 04', '04 / 05', '거꾸로 IN AD'],
    ['E2 05', '04 / 05', '거꾸로 IN AD'],
    ['E2 97', '97', '거꾸로 IN AD'],
    ['E4 95', '95', '거꾸로 IN AD'],
  ])('귀뚜라미 %s는 설명서에 적힌 제품군에만 적용한다', (input, code, line) => {
    const { codeMatches } = search('Kiturami', input);
    expect(codeMatches).toMatchObject([{ code, productLines: [line] }]);
    const result = search('Kiturami', input, line);
    expect(result.type).toBe('product_line');
    expect(result.modelMatches).toEqual([]);
    expect(result.codeMatches).toEqual(codeMatches);
    // 다른 제품군의 설명서 표기는 이 제품군의 답이 될 수 없다.
    expect(search('Kiturami', input, '거꾸로IN')).toMatchObject({ type: 'none', codeMatches: [] });
  });

  it.each([
    ['E110', '10', 'E107 / E110'],
    ['E204', '04 / 05', 'E204 / E214 / E224 / E234'],
    ['E001', '01 / 02 / 03', 'E001 / E002 / E003'],
    ['E107', '07', 'E107 / E110'],
    ['E297', '97', 'E297'],
    ['E495', '95', 'E294 / E495'],
  ])('붙여 쓴 %s는 허브의 두 후보를 남기고 제품군으로 좁힌다', (code, inAd, ast) => {
    const both = search('Kiturami', code);
    expect(both.codeMatches.filter(({ href }) => href?.startsWith('/error-codes/')).map((entry) => entry.code).sort()).toEqual([inAd, ast].sort());
    expect(search('Kiturami', code, ' 거꾸로  in ad ').codeMatches).toMatchObject([{ code: inAd }]);
    expect(search('Kiturami', code, 'AST 콘덴싱').codeMatches).toMatchObject([{ code: ast }]);
  });

  it.each([
    ['Kiturami', 'E 110'], ['Kiturami', 'E1 06'], ['Kiturami', 'E:98'],
    ['Cuckoo', '4'], ['SKMagic', 'F 01'], ['SKMagic', 'F:1'], ['Samsung', 'E98'],
  ])('%s %s는 무근거 별칭으로 찾지 않는다', (brand, code) => {
    expect(search(brand, code).codeMatches).toEqual([]);
  });

  it('삼성 HC + WD25DB8995BZ는 세탁기 공통 안내를 먼저, 건조기를 별도로 표시한다', () => {
    const result = search('Samsung', 'HC', 'WD25DB8995BZ');
    expect(result.modelMatches).toEqual([]);
    expect(result.codeMatches).toMatchObject([
      { category: '세탁기', description: expect.stringContaining('히터'), href: '/blog/samsung-washer-check-codes#section-0' },
      { category: '건조기', description: expect.stringContaining('압축기 과열'), href: '/error-codes/Samsung#dryer-hc' },
    ]);
    expect(result.type).toBe('common');
  });

  it('전체 브랜드 허브의 모든 표시 코드가 같은 설명과 링크로 돌아온다', () => {
    for (const brand of getErrorCodeBrands()) {
      for (const { category, entries } of getBrandErrorCodes(brand)) {
        for (const entry of entries) {
          const href = getErrorCodeEntryHref(brand, category, entry);
          for (const token of splitDisplayCodes(entry.code)) {
            expect(search(brand, token).codeMatches, `${brand} ${token} ${href}`).toContainEqual(
              expect.objectContaining({ href, description: entry.description, code: entry.code, category }),
            );
          }
        }
      }
    }
    // 허브 밖 공통 글을 포함해 검색에 실린 항목도 빠짐없이 확인한다.
    for (const { brand, entries } of brands) {
      for (const entry of entries) {
        for (const token of splitDisplayCodes(entry.code)) {
          expect(search(brand, token).codeMatches, `${brand} ${token}`).toContainEqual(entry);
        }
      }
    }
  });
});

describe('4라운드 심사에서 비어 있던 입력 (2026-12-27)', () => {
  const find = (brand: string, code: string, model = '') => {
    const { entries, lines } = getErrorCodeLookupBrands().find((item) => item.brand === brand)!;
    return lookupErrorCode(entries, code, model, lines);
  };

  it.each(['F2', 'F4', 'F6', 'F7', 'F8'])('SK매직 %s는 DWA-81이면 모델 일치, 모델이 없으면 공통 안내로 답한다', (code) => {
    expect(find('SKMagic', code, 'DWA-81R0D').type).toBe('exact_model');
    expect(find('SKMagic', code).type).toBe('common');
    expect(find('SKMagic', code).codeMatches[0].action).toContain('모두 말랐을 때만');
  });

  it('SK매직 E5는 누수로 답하고 모델 일치라고 하지 않는다', () => {
    const result = find('SKMagic', 'E5', 'DWA-81R0D');
    expect(result.type).toBe('common');
    expect(result.codeMatches[0].description).toContain('누수');
    expect(result.codeMatches[0].action).toContain('다시 켜지 마세요');
  });

  it.each([['SKMagic', 'E1', 'DWA-81R0D'], ['Roborock', 'Error 2', 'S8 Pro Ultra'], ['Cuckoo', 'E2', 'CDW-A0611TS']])(
    '%s %s / %s: 다른 모델의 안내뿐이면 뜻과 조치를 옮기지 않는다', (brand, code, model) => {
      expect(find(brand, code, model).otherModelsOnly).toBe(true);
      expect(find(brand, code).otherModelsOnly).toBe(false);
    });

  it('한글로 「에러」를 붙여 적어도 같은 코드를 찾는다', () => {
    expect(find('Roborock', '에러 4').codeMatches.map(({ code }) => code)).toEqual(find('Roborock', 'Error 4').codeMatches.map(({ code }) => code));
    expect(find('Roborock', '에러 4').codeMatches).not.toHaveLength(0);
    expect(find('Kiturami', '에러 98').codeMatches).toHaveLength(3);
  });
});
