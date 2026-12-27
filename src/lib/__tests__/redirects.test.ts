import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getAllBrands } from '@/lib/data/appliances';
import { getErrorCodeBrands, getErrorCodeHubBrands } from '@/lib/error-codes';

const rules = readFileSync('public/_redirects', 'utf8').split('\n')
  .map((line) => line.trim()).filter((line) => line && !line.startsWith('#'))
  .map((line) => line.split(/\s+/));

describe('없앤 오류 허브의 이동', () => {
  const removed = ['Coway', 'Dyson', 'Winix', 'Xiaomi'];

  it('코드표가 없어 허브를 만들지 않는 브랜드만 같은 상담 정보를 제공하는 에러코드 모음으로 보낸다', () => {
    for (const brand of removed) {
      expect(getErrorCodeBrands()).not.toContain(brand);
      expect(getAllBrands()).toContain(brand);
      for (const from of [`/error-codes/${brand}`, `/error-codes/${brand}/`]) {
        expect(rules.find(([source]) => source === from), from).toEqual([from, `/error-codes#support-${brand}`, '301']);
      }
    }
  });

  it('살아 있는 오류 허브는 이동 규칙에 걸리지 않는다', () => {
    const sources = new Set(rules.map(([source]) => source));
    for (const brand of getErrorCodeHubBrands()) expect(sources.has(`/error-codes/${brand}`)).toBe(false);
  });

  it('하이얼 허브의 옛 주소는 끝 슬래시와 코드 주소까지 한 번에 F25 상세로 간다', () => {
    const f25 = '/error-codes/Haier/air-conditioner/f25';
    expect(getErrorCodeHubBrands()).not.toContain('Haier');
    for (const from of ['/error-codes/Haier', '/error-codes/Haier/', '/brand/Haier', '/brand/Haier/', '/error-codes/Haier/:code', '/error-codes/Haier/:code/']) {
      expect(rules.find(([source]) => source === from), from).toEqual([from, f25, '301']);
    }
    // 먼저 적힌 규칙이 이긴다. 일반 규칙이 앞서면 허브를 거쳐 두 번 이동한다.
    const at = (source: string) => rules.findIndex(([from]) => from === source);
    expect(at('/error-codes/Haier/:code')).toBeLessThan(at('/error-codes/:brand/:code'));
    expect(at('/error-codes/Haier/:code/')).toBeLessThan(at('/error-codes/:brand/:code/'));
    expect(rules.some(([, to]) => to === '/error-codes/Haier')).toBe(false);
  });

  it('구체적인 이동 규칙이 패턴 규칙보다 먼저 온다', () => {
    const firstPattern = rules.findIndex(([source]) => source.includes(':'));
    const lastRemoved = Math.max(...removed.map((brand) => rules.findIndex(([source]) => source === `/error-codes/${brand}/`)));
    expect(lastRemoved).toBeLessThan(firstPattern);
  });
});
