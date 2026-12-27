import { allAppliances } from '@/lib/data/appliances';
import { CATEGORY_SLUGS } from '@/lib/category-config';
import { BRAND_LABELS } from '@/lib/constants';
import { getErrorCodeDetailPage } from '@/lib/data/error-codes/detail-pages';
import { POPULAR_CODES, type PopularCode } from '@/lib/data/error-codes/popular';
import type { ApplianceCategory, ErrorCode } from '@/types/appliance';
import {
  STANDALONE_CATEGORY_SLUGS,
  getStandaloneBrands,
  getStandaloneGroups,
  type ErrorCodeLink,
} from '@/lib/data/error-codes/standalone';

/** 에러코드를 URL-safe 슬러그로 변환 ('CH 05'→'ch-05', 'rd / Er FF'→'rd-er-ff', '88 88'→'88-88') */
export function slugifyCode(code: string): string {
  return code
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * 브랜드 허브 안에서 코드 블록의 DOM id.
 *
 * 같은 코드가 카테고리마다 다른 의미다(삼성 E1은 에어컨에서 온도센서, 제습기에서 수위센서).
 * 그래서 코드만으로는 id가 유일하지 않고 카테고리를 함께 넣는다.
 */
/**
 * 에러코드 화면에서 카테고리를 가리키는 슬러그.
 *
 * 제품 카테고리면 CATEGORY_SLUGS, 제품 없는 카테고리(보일러 등)면 별도 맵을 쓴다.
 * 어느 쪽에도 없으면 카테고리 이름 자체를 슬러그로 만든다 — 앵커가 빈 문자열이 되면
 * 페이지 안의 모든 섹션이 같은 id를 갖게 되므로 무엇이든 값이 있어야 한다.
 */
export function errorCodeCategorySlug(category: string): string {
  return (
    CATEGORY_SLUGS[category as ApplianceCategory] ??
    STANDALONE_CATEGORY_SLUGS[category] ??
    slugifyCode(category)
  );
}

/** 브랜드 허브에서 한 제품군 섹션의 DOM id. 허브 밖에서 제품군으로 링크할 때도 이것을 쓴다 */
export function errorCodeCategorySectionId(category: string): string {
  return `cat-${errorCodeCategorySlug(category)}`;
}

export function errorCodeAnchorId(category: string, code: string): string {
  return `${errorCodeCategorySlug(category)}-${slugifyCode(code)}`;
}

/**
 * 제품의 에러코드 레코드가 브랜드 허브에서 실제로 어느 앵커를 갖는지 찾는다.
 *
 * getBrandErrorCodes는 같은 (카테고리,코드)라도 본문이 다르면 -2, -3 접미사를 붙여 항목을
 * 나눈다. 그 접미사는 여기서만 계산되므로, 링크를 만드는 쪽이 각자 errorCodeAnchorId로
 * 접미사 없는 id를 다시 만들면 첫 항목(다른 제품의 답일 수 있다)으로 잘못 연결된다.
 * 앵커를 만드는 지점을 여기 하나로 모아, 카테고리·코드·본문이 모두 일치하는 항목을 찾고
 * 그 항목이 실제로 가진 id를 쓴다. 일치하는 항목이 없으면(데이터 불일치 등) 앵커 없이
 * 허브 맨 위로 보낸다 — 틀린 답으로 보내는 것보다 낫다.
 */
export function resolveErrorCodeAnchor(
  brand: string,
  category: ApplianceCategory,
  code: ErrorCode,
): string {
  const group = getBrandErrorCodes(brand).find((g) => g.category === category);
  const entry = group?.entries.find(
    (e) =>
      e.code === code.code &&
      e.description === code.description &&
      e.cause === code.cause &&
      e.solution === code.solution,
  );

  return getErrorCodeHubHref(brand, entry?.anchorId);
}

/** 에러코드를 가진 브랜드 목록 (카탈로그 등장 순) */
export function getErrorCodeBrands(): string[] {
  const seen = new Set<string>();
  for (const a of allAppliances) {
    if (a.errorCodes?.length) seen.add(a.brand);
  }
  // 카탈로그에 제품이 없어도 코드만으로 허브를 갖는 브랜드(보일러 등)
  for (const b of getStandaloneBrands()) seen.add(b);
  return [...seen];
}

/**
 * 실린 코드가 하나뿐이라 허브를 만들지 않고 상세 안내가 대신하는 브랜드.
 * 허브 주소는 public/_redirects가 상세로 보낸다(2026-12-27, 하이얼).
 */
const DETAIL_AS_HUB: Record<string, string | undefined> = {
  Haier: getErrorCodeDetailPage('Haier', '에어컨', 'F25')?.href,
};

/** 허브 페이지를 만드는 브랜드 */
export function getErrorCodeHubBrands(): string[] {
  return getErrorCodeBrands().filter((brand) => !DETAIL_AS_HUB[brand]);
}

/** 브랜드 이름으로 링크할 주소. 허브가 없으면 상세 안내로 바로 보낸다 */
export function getErrorCodeHubHref(brand: string, anchorId?: string): string {
  return DETAIL_AS_HUB[brand] ?? `/error-codes/${brand}${anchorId ? `#${anchorId}` : ''}`;
}

export type BrandErrorCodeEntry = {
  code: string;
  /** 브랜드 허브 안에서 이 블록의 DOM id. 같은 (카테고리,코드)가 둘 이상이면 -2, -3이 붙는다 */
  anchorId: string;
  severity: ErrorCode['severity'];
  description: string;
  cause: string;
  solution: string;
  /** 이 코드를 싣고 있는 카탈로그 제품. 제품 상세로 링크한다 */
  products: { slug: string; name: string }[];
  /**
   * 제품 없이 실린 코드가 확인된 제품군 이름(보일러 등).
   * 링크할 상세 페이지가 없는 대신 "어디서 확인한 코드인지"를 밝힌다.
   */
  productLines?: string[];
  /** 공식 원문의 확인 순서(독립 코드만) */
  steps?: string[];
  /** 같은 허브의 다른 카드(#앵커) 또는 공식 원문 링크(독립 코드만) */
  links?: ErrorCodeLink[];
};

/**
 * 한 항목에 실린 표시 코드 수. '01 / 02 / 03'처럼 한 카드에 여러 코드를 묶은 항목이 있어
 * 항목 수와 코드 수가 다르다(2026-10-11 P8: 귀뚜라미 '25개'가 무엇의 개수인지 모호).
 */
export function splitDisplayCodes(code: string): string[] {
  return code
    .split('/')
    .map((c) => c.trim())
    .filter(Boolean);
}

/** 항목 목록의 서로 다른 표시 코드 수. 같은 번호가 제품군별로 두 항목이면 한 번만 센다 */
export function countDisplayCodes(entries: { code: string }[]): number {
  return new Set(entries.flatMap((e) => splitDisplayCodes(e.code))).size;
}

/** 화면 표기: 항목 수와 코드 수가 같으면 'N개', 다르면 '항목 N개(표시 코드 M개)' */
export function formatCodeCount(entryCount: number, displayCodeCount: number): string {
  return entryCount === displayCodeCount
    ? `${entryCount}개`
    : `항목 ${entryCount}개(표시 코드 ${displayCodeCount}개)`;
}

export type BrandCategoryCodes = {
  /**
   * 카테고리. 카탈로그 제품에서 온 것은 ApplianceCategory 값이고,
   * 독립 에러코드(standalone.ts)는 '가스보일러'처럼 그 밖의 값도 들어온다.
   */
  category: string;
  entries: BrandErrorCodeEntry[];
};

/**
 * 브랜드의 전 에러코드를 카테고리별로 묶는다.
 *
 * 묶는 키에 본문(description·cause·solution)까지 넣는 이유: 같은 브랜드·카테고리·코드가
 * 제품 여럿에 걸릴 때 보통은 본문이 같아 제품만 합치면 되지만, 다를 수도 있다.
 * 첫 번째만 남기면 정보가 조용히 사라지므로, 본문이 다르면 항목을 따로 남긴다.
 */
export function getBrandErrorCodes(brand: string): BrandCategoryCodes[] {
  type Bucket = Omit<BrandErrorCodeEntry, 'anchorId'>;
  const byCategory = new Map<string, Map<string, Bucket>>();

  for (const a of allAppliances) {
    if (a.brand !== brand || !a.errorCodes) continue;
    for (const ec of a.errorCodes) {
      const codeSlug = slugifyCode(ec.code);
      if (!codeSlug) continue;

      // JSON.stringify로 키를 만든다. 구분자로 이으면 서로 다른 조합이 같은 문자열이 될 수 있는데,
      // 배열 직렬화는 그런 충돌이 구조적으로 없다.
      const key = JSON.stringify([codeSlug, ec.description, ec.cause, ec.solution]);

      let buckets = byCategory.get(a.category);
      if (!buckets) {
        buckets = new Map();
        byCategory.set(a.category, buckets);
      }

      const existing = buckets.get(key);
      if (existing) {
        existing.products.push({ slug: a.slug, name: a.name });
      } else {
        buckets.set(key, {
          code: ec.code,
          severity: ec.severity,
          description: ec.description,
          cause: ec.cause,
          solution: ec.solution,
          products: [{ slug: a.slug, name: a.name }],
        });
      }
    }
  }

  // 제품 없이 실린 코드(보일러 등)를 같은 버킷에 넣는다.
  //
  // 제품 기반 코드와 키 규칙을 똑같이 쓰므로, 훗날 같은 브랜드에 제품이 생겨 같은 코드를
  // 싣더라도 본문이 같으면 자연스럽게 한 항목으로 합쳐진다.
  for (const group of getStandaloneGroups(brand)) {
    let buckets = byCategory.get(group.category);
    if (!buckets) {
      buckets = new Map();
      byCategory.set(group.category, buckets);
    }
    for (const ec of group.entries) {
      const codeSlug = slugifyCode(ec.code);
      if (!codeSlug) continue;
      const key = JSON.stringify([codeSlug, ec.description, ec.cause, ec.solution]);
      const existing = buckets.get(key);
      if (existing) {
        existing.productLines = [...(existing.productLines ?? []), ...ec.productLines];
      } else {
        buckets.set(key, {
          code: ec.code,
          severity: ec.severity,
          description: ec.description,
          cause: ec.cause,
          solution: ec.solution,
          products: [],
          productLines: ec.productLines,
          ...(ec.steps ? { steps: ec.steps } : {}),
          ...(ec.links ? { links: ec.links } : {}),
        });
      }
    }
  }

  // 정적 생성이라 순서가 흔들리면 빌드마다 HTML이 달라진다. 카테고리·코드 모두 고정한다.
  // 제품 카테고리를 먼저 놓고, 제품 없는 카테고리를 뒤에 붙인다.
  const categoryOrder = [...Object.keys(CATEGORY_SLUGS), ...Object.keys(STANDALONE_CATEGORY_SLUGS)];

  return categoryOrder
    .filter((c) => byCategory.has(c))
    .map((category) => {
      const sorted = [...byCategory.get(category)!.values()].sort((x, y) =>
        x.code.localeCompare(y.code, 'ko'),
      );

      // 본문이 달라 같은 (카테고리,코드)가 둘 이상이면 id가 겹친다. 첫 항목만 깨끗한 id를 갖는다.
      const used = new Map<string, number>();
      return {
        category,
        entries: sorted.map((e) => {
          const base = errorCodeAnchorId(category, e.code);
          const n = (used.get(base) ?? 0) + 1;
          used.set(base, n);
          return { ...e, anchorId: n === 1 ? base : `${base}-${n}` };
        }),
      };
    });
}

/**
 * 제품군을 놓는 순서 — 사람들이 실제로 찾아온 순서다.
 *
 * 네이버 서치어드바이저 검색어 TOP 30(30일, 기준일 2026-09-16)이 식기세척기·정수기 코드로
 * 채워져 있었다. 난방 시즌을 앞둔 보일러를 그다음에 둔다. 여기 없는 제품군은 가나다순으로
 * 뒤에 붙는다 — 새 제품군이 목록에서 조용히 빠지지 않게.
 */
const DIRECTORY_ORDER = [
  '식기세척기',
  '정수기',
  '가스보일러',
  '세탁기',
  '건조기',
  '냉장고',
  '에어컨',
  '로봇청소기',
  '제습기',
  '공기청정기',
  '선풍기',
];

export type ErrorCodeDirectoryBrand = {
  brand: string;
  label: string;
  /** 브랜드 허브의 해당 제품군 섹션 */
  href: string;
  entries: BrandErrorCodeEntry[];
};

export type ErrorCodeDirectoryGroup = {
  category: string;
  slug: string;
  brands: ErrorCodeDirectoryBrand[];
  /** 항목(카드) 수 */
  codeCount: number;
  /** 서로 다른 표시 코드 수(브랜드별로 센 합) — formatCodeCount와 함께 쓴다 */
  displayCodeCount: number;
};

/**
 * 제품군 → 브랜드 → 코드. 고장 난 사람은 브랜드보다 "식기세척기가 멈췄다"로 먼저 생각한다.
 *
 * 브랜드 허브(getBrandErrorCodes)를 다시 묶은 것이라 앵커·중복 규칙이 허브와 같다.
 */
export function getErrorCodeDirectory(): ErrorCodeDirectoryGroup[] {
  const byCategory = new Map<string, ErrorCodeDirectoryBrand[]>();
  for (const brand of getErrorCodeBrands()) {
    for (const g of getBrandErrorCodes(brand)) {
      const list = byCategory.get(g.category) ?? [];
      list.push({
        brand,
        label: BRAND_LABELS[brand] ?? brand,
        href: getErrorCodeHubHref(brand, errorCodeCategorySectionId(g.category)),
        entries: g.entries,
      });
      byCategory.set(g.category, list);
    }
  }

  const rest = [...byCategory.keys()]
    .filter((c) => !DIRECTORY_ORDER.includes(c))
    .sort((x, y) => x.localeCompare(y, 'ko'));

  return [...DIRECTORY_ORDER, ...rest]
    .filter((c) => byCategory.has(c))
    .map((category) => {
      const brands = byCategory
        .get(category)!
        .sort((x, y) => y.entries.length - x.entries.length || x.brand.localeCompare(y.brand));
      return {
        category,
        slug: errorCodeCategorySlug(category),
        brands,
        codeCount: brands.reduce((n, b) => n + b.entries.length, 0),
        displayCodeCount: brands.reduce((n, b) => n + countDisplayCodes(b.entries), 0),
      };
    });
}

export type ResolvedPopularCode = PopularCode & {
  label: string;
  description: string;
  href: string;
};

export function getErrorCodeEntryHref(brand: string, category: string, entry: Pick<BrandErrorCodeEntry, 'code' | 'anchorId'>): string {
  const detail = getErrorCodeDetailPage(brand, category, entry.code);
  return detail?.href ?? getErrorCodeHubHref(brand, entry.anchorId);
}

/** 수요가 확인된 코드를 상세 안내 또는 브랜드 페이지의 코드 위치로 연결한다. */
export function resolvePopularCodes(list: PopularCode[] = POPULAR_CODES): ResolvedPopularCode[] {
  return list.flatMap((p) => {
    const entry = getBrandErrorCodes(p.brand)
      .find((g) => g.category === p.category)
      ?.entries.find((e) => e.code === p.code);
    if (!entry) return [];
    return [
      {
        ...p,
        label: BRAND_LABELS[p.brand] ?? p.brand,
        description: entry.description,
        href: getErrorCodeEntryHref(p.brand, p.category, entry),
      },
    ];
  });
}
