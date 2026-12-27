import { describe, it, expect } from 'vitest';
import {
  slugifyCode,
  errorCodeAnchorId,
  resolveErrorCodeAnchor,
  getErrorCodeBrands,
  getErrorCodeHubBrands,
  getBrandErrorCodes,
} from '@/lib/error-codes';
import { getErrorCodeDetailPage } from '@/lib/data/error-codes/detail-pages';
import { allAppliances } from '@/lib/data/appliances';
import { STANDALONE_ERROR_CODE_GROUPS } from '@/lib/data/error-codes/standalone';
import { CATEGORY_SLUGS } from '@/lib/category-config';

describe('귀뚜라미 제품군별 적용 범위', () => {
  const entries = getBrandErrorCodes('Kiturami').find((g) => g.category === '가스보일러')!.entries;

  // 2026-10-29: IN AD의 10은 자가진단 페이지(센서부 이상)와 같은 제품군 설명서 28쪽(E1 10 배풍기 회전수 낮음)이
  // 서로 다르다. 한쪽으로 단정하지 않고 두 원문을 함께 싣는다(research/evidence/2026-10-29/error-actions/boilers.md).
  it('10은 IN AD와 IoT를 나누고, IN AD는 서로 다른 두 공식 원문을 함께 싣는다', () => {
    const codes = entries.filter((e) => e.code === '10');
    expect(codes).toHaveLength(2);
    expect(new Set(codes.map((e) => e.anchorId)).size).toBe(2);
    const inAd = codes.find((e) => e.productLines?.includes('거꾸로 IN AD'))!;
    expect(inAd.description).toContain('센서');
    expect(inAd.description).toContain('배풍기');
    expect(inAd.cause).toContain('센서부에 이상');
    expect(inAd.cause).toContain('E1 10 배풍기 회전수 낮은 경우');
    expect(inAd.cause).not.toContain('해석하지 마세요');
    expect(codes.find((e) => e.productLines?.includes('거꾸로 IoT 콘덴싱'))?.description).toContain('송풍기');
  });

  it('98의 물 부족과 과열을 나누며 4번 타는에는 미확인 98을 적용하지 않는다', () => {
    const codes = entries.filter((e) => e.code === '98');
    expect(codes).toHaveLength(3);
    expect(codes.every((e) => !e.productLines?.includes('4번 타는'))).toBe(true);
    const third = codes.find((e) => e.productLines?.includes('거꾸로 하이핀'))!;
    expect(third.productLines).toEqual(['거꾸로 콘덴싱', '거꾸로 NEW콘덴싱', '거꾸로 하이핀']);
    expect(third.description).toMatch(/과열 또는 지진 감지/);
    expect(third.solution).toContain('할 일을 적지 않았습니다');
    expect(third.solution).toContain('살림랩은 다시 켜지 말고');
    expect(codes.find((e) => e.productLines?.includes('거꾸로 IoT 콘덴싱'))?.description).toContain('과열');
  });

  it('97은 가스 누설 경보와 외부 전화 조치를 포함하고, 같은 조치를 적은 IoT 콘덴싱에도 적용한다', () => {
    const code = entries.find((e) => e.code === '97')!;
    expect(code.description).toContain('가스 누설');
    expect(code.solution).toContain('외부 전화');
    expect(code.solution).toContain('다시 점화하지');
    expect(code.productLines).toContain('거꾸로 IoT 콘덴싱');
  });
});

describe('slugifyCode', () => {
  it('공백과 기호를 하이픈으로 바꾼다', () => {
    expect(slugifyCode('CH 05')).toBe('ch-05');
    expect(slugifyCode('rd / Er FF')).toBe('rd-er-ff');
    expect(slugifyCode('88 88')).toBe('88-88');
  });

  it('한글은 남긴다', () => {
    expect(slugifyCode('냉각 이상')).toBe('냉각-이상');
  });
});

describe('errorCodeAnchorId', () => {
  it('카테고리 슬러그와 코드 슬러그를 잇는다', () => {
    expect(errorCodeAnchorId('에어컨', 'E1')).toBe('air-conditioner-e1');
    expect(errorCodeAnchorId('세탁기', 'CH 05')).toBe('washer-ch-05');
  });
});

describe('resolveErrorCodeAnchor', () => {
  it('본문까지 일치하는 항목의 실제 anchorId로 링크한다', () => {
    const brand = getErrorCodeBrands()[0];
    const appliance = allAppliances.find(
      (a) => a.brand === brand && (a.errorCodes?.length ?? 0) > 0,
    )!;
    const code = appliance.errorCodes![0];

    const expectedId = getBrandErrorCodes(brand)
      .find((g) => g.category === appliance.category)!
      .entries.find(
        (e) =>
          e.code === code.code &&
          e.description === code.description &&
          e.cause === code.cause &&
          e.solution === code.solution,
      )!.anchorId;

    expect(resolveErrorCodeAnchor(brand, appliance.category, code)).toBe(
      `/error-codes/${brand}#${expectedId}`,
    );
  });

  it('일치하는 항목이 없으면 앵커 없이 허브 상단으로 보낸다', () => {
    const brand = getErrorCodeBrands()[0];
    const appliance = allAppliances.find((a) => a.brand === brand)!;
    const fake = {
      code: '존재하지-않는-코드',
      description: '없음',
      cause: '없음',
      solution: '없음',
      severity: 'low' as const,
    };

    expect(resolveErrorCodeAnchor(brand, appliance.category, fake)).toBe(
      `/error-codes/${brand}`,
    );
  });

  // 이 테스트가 이 픽스의 핵심 게이트다. 같은 (카테고리,코드)에 본문이 다른 항목이 여럿이면
  // getBrandErrorCodes가 -2, -3 접미사를 붙이는데, 링크를 만드는 쪽이 본문을 보지 않고
  // 접미사 없는 id로만 링크하면 다른 제품의 답으로 연결된다. 전 제품·전 코드에 대해
  // resolveErrorCodeAnchor가 가리키는 항목이 실제로 그 제품 자신의 본문과 같은지 확인한다.
  it('모든 제품의 모든 에러코드가 자기 자신의 본문이 있는 항목으로 링크된다', () => {
    const mismatches: string[] = [];

    for (const a of allAppliances) {
      for (const ec of a.errorCodes ?? []) {
        if (!slugifyCode(ec.code)) continue;

        const href = resolveErrorCodeAnchor(a.brand, a.category, ec);
        // 하이얼은 허브 없이 F25 상세 하나로 연결한다. 상세가 다루는 코드와 품목인지 확인한다.
        const detail = getErrorCodeDetailPage(a.brand, a.category, ec.code);
        if (!getErrorCodeHubBrands().includes(a.brand)) {
          if (href !== detail?.href) mismatches.push(`${a.slug} ${ec.code}`);
          continue;
        }
        const [path, anchorId] = href.split('#');
        const brand = path.replace('/error-codes/', '');

        const entry = getBrandErrorCodes(brand)
          .find((g) => g.category === a.category)
          ?.entries.find((e) => e.anchorId === anchorId);

        const matches =
          !!entry &&
          entry.description === ec.description &&
          entry.cause === ec.cause &&
          entry.solution === ec.solution &&
          entry.severity === ec.severity;

        if (!matches) mismatches.push(`${a.slug} ${ec.code}`);
      }
    }

    expect(
      mismatches,
      `${mismatches.length}건 불일치: ${mismatches.slice(0, 10).join(', ')}`,
    ).toEqual([]);
  });
});

describe('getErrorCodeBrands', () => {
  const brands = getErrorCodeBrands();

  it('에러코드를 가진 브랜드만 낸다', () => {
    expect(brands.length).toBeGreaterThan(0);
    for (const b of brands) {
      const fromProducts = allAppliances.some(
        (a) => a.brand === b && (a.errorCodes?.length ?? 0) > 0,
      );
      // 카탈로그 제품 없이 코드만 가진 브랜드(보일러 등)도 허브를 갖는다
      const fromStandalone = STANDALONE_ERROR_CODE_GROUPS.some(
        (g) => g.brand === b && g.entries.length > 0,
      );
      expect(fromProducts || fromStandalone, `${b}는 에러코드가 없는데 목록에 있다`).toBe(true);
    }
  });

  it('중복이 없다', () => {
    expect(new Set(brands).size).toBe(brands.length);
  });

  it('에러코드를 가진 브랜드를 빠뜨리지 않는다', () => {
    const expected = new Set([
      ...allAppliances.filter((a) => a.errorCodes?.length).map((a) => a.brand),
      ...STANDALONE_ERROR_CODE_GROUPS.filter((g) => g.entries.length > 0).map((g) => g.brand),
    ]);
    expect(new Set(brands)).toEqual(expected);
  });
});

// 이 describe가 이 작업의 핵심 게이트다.
// 254개 페이지를 지우면서 코드 하나라도 증발하면 콘텐츠를 줄인 것이 된다.
describe('getBrandErrorCodes: 정보 손실 없음', () => {
  it.each(getErrorCodeBrands().map((b) => [b] as const))(
    '%s: 원본 데이터의 모든 (카테고리·코드·본문) 조합이 그대로 나온다',
    (brand) => {
      const expected = new Set<string>();
      for (const a of allAppliances) {
        if (a.brand !== brand) continue;
        for (const ec of a.errorCodes ?? []) {
          if (!slugifyCode(ec.code)) continue;
          expected.add(`${a.category}|${ec.code}|${ec.description}|${ec.cause}|${ec.solution}`);
        }
      }
      // 제품 없이 실린 코드도 같은 손실 검사를 받는다. 소스가 둘로 늘었으니
      // 게이트도 둘 다 덮어야 한다 — 한쪽만 보면 나머지가 조용히 사라져도 통과한다.
      for (const g of STANDALONE_ERROR_CODE_GROUPS) {
        if (g.brand !== brand) continue;
        for (const ec of g.entries) {
          if (!slugifyCode(ec.code)) continue;
          expected.add(`${g.category}|${ec.code}|${ec.description}|${ec.cause}|${ec.solution}`);
        }
      }

      const actual = new Set<string>();
      for (const g of getBrandErrorCodes(brand)) {
        for (const e of g.entries) {
          actual.add(`${g.category}|${e.code}|${e.description}|${e.cause}|${e.solution}`);
        }
      }

      expect(actual).toEqual(expected);
    },
  );

  it.each(getErrorCodeBrands().map((b) => [b] as const))(
    '%s: 모든 (제품, 코드) 쌍이 어딘가의 products에 들어 있다',
    (brand) => {
      const expected = new Set<string>();
      for (const a of allAppliances) {
        if (a.brand !== brand) continue;
        for (const ec of a.errorCodes ?? []) {
          if (!slugifyCode(ec.code)) continue;
          expected.add(`${a.slug}|${ec.code}`);
        }
      }

      const actual = new Set<string>();
      for (const g of getBrandErrorCodes(brand)) {
        for (const e of g.entries) {
          for (const p of e.products) actual.add(`${p.slug}|${e.code}`);
        }
      }

      expect(actual).toEqual(expected);
    },
  );
});

describe('getBrandErrorCodes: 앵커 id', () => {
  it.each(getErrorCodeBrands().map((b) => [b] as const))('%s: id가 유일하다', (brand) => {
    const ids = getBrandErrorCodes(brand).flatMap((g) => g.entries.map((e) => e.anchorId));
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    expect(dupes, `중복 id: ${[...new Set(dupes)].join(', ')}`).toEqual([]);
  });

  it.each(getErrorCodeBrands().map((b) => [b] as const))(
    '%s: 각 (카테고리, 코드)의 첫 항목은 접미사 없는 id를 갖는다',
    (brand) => {
      for (const g of getBrandErrorCodes(brand)) {
        const seen = new Set<string>();
        for (const e of g.entries) {
          const base = errorCodeAnchorId(g.category, e.code);
          if (!seen.has(base)) {
            expect(e.anchorId, `${brand} ${g.category} ${e.code}`).toBe(base);
            seen.add(base);
          }
        }
      }
    },
  );
});

describe('getBrandErrorCodes: 결정적 순서', () => {
  it('카테고리는 CATEGORY_SLUGS 선언 순서를 따른다', () => {
    const order = Object.keys(CATEGORY_SLUGS);
    for (const brand of getErrorCodeBrands()) {
      const got = getBrandErrorCodes(brand).map((g) => g.category as string);
      const sorted = [...got].sort((a, b) => order.indexOf(a) - order.indexOf(b));
      expect(got, `${brand}의 카테고리 순서가 선언 순서와 다르다`).toEqual(sorted);
    }
  });

  it('entries는 코드 오름차순이다', () => {
    for (const brand of getErrorCodeBrands()) {
      for (const g of getBrandErrorCodes(brand)) {
        const codes = g.entries.map((e) => e.code);
        const sorted = [...codes].sort((a, b) => a.localeCompare(b, 'ko'));
        expect(codes, `${brand} ${g.category}`).toEqual(sorted);
      }
    }
  });

  it('두 번 호출해도 같은 결과다', () => {
    const brand = getErrorCodeBrands()[0];
    expect(JSON.stringify(getBrandErrorCodes(brand))).toBe(
      JSON.stringify(getBrandErrorCodes(brand)),
    );
  });
});

describe('getBrandErrorCodes: 경계', () => {
  it('에러코드가 없는 브랜드는 빈 배열', () => {
    expect(getBrandErrorCodes('없는브랜드')).toEqual([]);
  });
});
