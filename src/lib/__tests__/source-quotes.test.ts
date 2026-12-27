import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getBrandErrorCodes, getErrorCodeBrands } from '@/lib/error-codes';
import { ERROR_CODE_SOURCE_QUOTES } from '@/lib/data/error-codes/source-quotes';

type Row = { hub: string; code: string; quotes?: { text: string }[] };
const DIR = 'research/evidence/2026-10-29/error-actions';
const rows: Row[] = ['boilers', 'skmagic-cuckoo-roborock', 'samsung-lg-haier', 'legacy-cards']
  .flatMap((name) => JSON.parse(readFileSync(join(process.cwd(), DIR, `${name}.json`), 'utf8')))
  .concat(JSON.parse(readFileSync(join(process.cwd(), 'research/evidence/2026-12-27/kiturami-25/kiturami-98.json'), 'utf8')));
const entries = new Map<string, { brand: string; code: string }>(getErrorCodeBrands().flatMap((brand) =>
  getBrandErrorCodes(brand).flatMap((group) => group.entries.map((entry) => [`${brand}/${entry.anchorId}`, { brand, code: entry.code }] as const))));
const plain = (code: string) => code.replace(/[:\s]/g, '').toUpperCase();

/** 노란 표시는 "제조사 문서에 적힌 말을 그대로 옮겼다"는 약속이다. 근거 기록과 한 글자라도 다르면 실패시킨다. */
describe('허브의 노란 원문', () => {
  it.each(Object.entries(ERROR_CODE_SOURCE_QUOTES))('%s: 같은 허브·코드의 근거 기록에 글자 그대로 있다', (key, quotes) => {
    const entry = entries.get(key);
    expect(entry, `${key} 앵커가 허브에 없음`).toBeDefined();
    const recorded = rows
      .filter((row) => row.hub === entry!.brand && plain(row.code) === plain(entry!.code))
      .flatMap((row) => row.quotes?.map((quote) => quote.text) ?? []);
    for (const quote of quotes) expect(recorded.some((text) => text.includes(quote.text)), quote.text).toBe(true);
  });
});
