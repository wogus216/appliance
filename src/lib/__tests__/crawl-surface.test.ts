import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { NavMenu } from '@/components/nav-menu';
import { LayerDiagram } from '@/components/materials/layer-diagram';
import { ProductJsonLd } from '@/components/detail/product-jsonld';
import ErrorCodesPage from '@/app/error-codes/page';
import { allAppliances } from '@/lib/data/appliances';
import {
  getErrorCodeBrands,
  getErrorCodeHubHref,
  getBrandErrorCodes,
  getErrorCodeDirectory,
  resolvePopularCodes,
} from '@/lib/error-codes';
import { POPULAR_CODES } from '@/lib/data/error-codes/popular';
import { ErrorCodeFinder } from '@/components/home/error-code-finder';
import { getValidPurchaseLinks } from '@/lib/purchase-links';
import { getDetailedReview } from '@/lib/data/detailed-reviews';

// 2026-09-18 Codex·Claude 교차 진단(.omc/research/)에서 나온 결함의 회귀 방지.
// 크롤러와 심사자가 정적 HTML에서 보는 것을 고정한다.

describe('헤더 드롭다운', () => {
  it('닫힌 상태에서도 링크가 정적 HTML에 있다', () => {
    const items = [
      { label: '에어컨', href: '/category/air-conditioner' },
      { label: '세탁기', href: '/category/washer' },
    ];
    const html = renderToStaticMarkup(createElement(NavMenu, { label: '카테고리', items }));
    for (const it of items) expect(html).toContain(`href="${it.href}"`);
    expect(html).toContain('hidden');
  });
});

describe('성분 사전 층 다이어그램', () => {
  it('"준비 중" 자리표시자를 렌더하지 않는다', () => {
    const html = renderToStaticMarkup(createElement(LayerDiagram));
    expect(html).not.toContain('준비 중');
  });
});

describe('Product 구조화 데이터', () => {
  const offersOf = (html: string) => {
    const json = JSON.parse(html.replace(/^<script[^>]*>|<\/script>$/g, ''));
    return json.offers as Record<string, unknown> | undefined;
  };

  it.each(allAppliances.map((a) => [a.slug, a] as const))(
    '%s: 실제 구매처가 있을 때만 offers를 내고, 재고는 선언하지 않는다',
    (_slug, a) => {
      const html = renderToStaticMarkup(createElement(ProductJsonLd, { appliance: a }));
      const offers = offersOf(html);
      const validLinks = getValidPurchaseLinks(a.purchaseLinks);
      if (validLinks.length > 0 && a.price != null) {
        expect(offers?.offerCount).toBe(validLinks.length);
      } else {
        expect(offers).toBeUndefined();
      }
      expect(html).not.toContain('InStock');
    },
  );
});

describe('에러코드 목록(홈·허브 공용)', () => {
  it('제품군 목록이 브랜드 허브의 코드를 하나도 빠뜨리지 않는다', () => {
    const inHubs = getErrorCodeBrands().reduce(
      (n, b) => n + getBrandErrorCodes(b).reduce((m, g) => m + g.entries.length, 0),
      0,
    );
    const inDirectory = getErrorCodeDirectory().reduce((n, g) => n + g.codeCount, 0);
    expect(inDirectory).toBe(inHubs);
  });

  it('사람들이 많이 찾는 코드를 상세 안내 또는 실제 코드 앵커로 연결한다', () => {
    // 코드가 데이터에서 사라지거나 제품군이 바뀌면 조용히 빠지는 대신 여기서 실패한다
    const resolved = resolvePopularCodes();
    expect(resolved.map((p) => `${p.brand}/${p.category}/${p.code}`)).toEqual(
      POPULAR_CODES.map((p) => `${p.brand}/${p.category}/${p.code}`),
    );
    const e4Links = new Map([
      ['SKMagic', '/error-codes/SKMagic/dishwasher/e4'],
      ['Cuckoo', '/error-codes/Cuckoo/dishwasher/e4'],
    ]);
    for (const p of resolved) {
      const detailHref = p.code === 'E4' ? e4Links.get(p.brand) : undefined;
      const entry = getBrandErrorCodes(p.brand)
        .find((group) => group.category === p.category)?.entries.find((entry) => entry.code === p.code);
      expect(entry).toBeDefined();
      expect(p.href, p.code).toBe(detailHref ?? `/error-codes/${p.brand}#${entry!.anchorId}`);
    }
  });

  it('홈의 에러코드 찾기가 제품군별 링크와 많이 찾는 코드를 HTML에 싣는다', () => {
    // 홈 페이지 전체는 클라이언트 라우터가 필요해 여기서 못 그린다. 페이지 단위 확인은
    // 빌드 산출물(out/index.html)에서 한다 — 이 테스트는 컴포넌트가 링크를 빠뜨리지 않는지만 본다.
    const html = renderToStaticMarkup(
      createElement(ErrorCodeFinder, {
        directory: getErrorCodeDirectory(),
        popular: resolvePopularCodes(),
      }),
    );
    for (const g of getErrorCodeDirectory()) {
      for (const b of g.brands) expect(html, b.href).toContain(`href="${b.href}"`);
    }
    for (const p of resolvePopularCodes()) expect(html, p.href).toContain(`href="${p.href}"`);
  });
});

describe('에러코드 허브', () => {
  it('SK매직 E4의 모델별 절은 검색 실행 전부터 HTML 링크로 보인다', () => {
    const html = renderToStaticMarkup(createElement(ErrorCodesPage));
    expect(html).toContain('href="/error-codes/SKMagic/dishwasher/e4#dwa29"');
    expect(html).toContain('href="/error-codes/SKMagic/dishwasher/e4#dwa28"');
  });

  it('에러코드가 있는 모든 브랜드 허브로 링크한다', () => {
    const html = renderToStaticMarkup(createElement(ErrorCodesPage));
    for (const b of getErrorCodeBrands()) {
      expect(html, b).toContain(`href="${getErrorCodeHubHref(b)}"`);
    }
    expect(html).not.toMatch(/href="\/error-codes\/Haier["#]/);
  });

  it('개별 상세가 있으면 상세로, 나머지는 보일러 코드까지 각각의 앵커로 링크한다', () => {
    const html = renderToStaticMarkup(createElement(ErrorCodesPage));
    const detailHrefs: Record<string, string> = {
      'SKMagic/dishwasher-e4': '/error-codes/SKMagic/dishwasher/e4',
      'Cuckoo/dishwasher-e4': '/error-codes/Cuckoo/dishwasher/e4',
      'Haier/air-conditioner-f25': '/error-codes/Haier/air-conditioner/f25',
    };
    for (const b of getErrorCodeBrands()) {
      for (const g of getBrandErrorCodes(b)) {
        for (const e of g.entries) {
          const href = detailHrefs[`${b}/${e.anchorId}`] ?? `/error-codes/${b}#${e.anchorId}`;
          expect(html, `${b} ${e.code}`).toContain(`href="${href}"`);
        }
      }
    }
  });
});

// 사이트는 /about·/methodology에서 "직접 구매·측정하지 않는다"고 밝힌다. 그런데 본문이
// "정숙함이 압도적", "착용감이 크게 개선", "작동음이 크다"처럼 써 본 사람의 목소리로 말하면
// 고지와 본문이 같은 페이지에서 모순된다(2026-09-18 애드센스 진단의 본체). 감각·체험
// 주장은 스펙 표기로 바꾸거나, 수치가 없으면 "공개하지 않았다"고 적는다.
const EXPERIENTIAL =
  /압도적|탁월|(?<!일)체감|후회 없|매끄럽|편안|착용[^.]*편합니다|정숙함|조용(?!한 (?:공간|실내))[하한해합]|시끄|거슬리|느껴[지집]|착용감이 (?:좋|개선|크게)|작동음(?:이|은|도)? ?(?:크|큽|낮)|손에 닿는|쿠팡 판매 TOP|판매 1위/;

describe('제품 산문에 체험형 주장이 없다', () => {
  it.each(allAppliances.map((a) => [a.slug, a] as const))('%s', (_slug, a) => {
    const prose = [
      a.description,
      a.oneliner,
      a.editorComment,
      ...a.targetUsers.recommended,
      ...a.targetUsers.notRecommended,
      ...a.features,
      ...(getDetailedReview(a.slug) ?? []).map((s) => s.body),
    ].filter((t): t is string => !!t);
    const hits = prose.flatMap((t) => t.split(/(?<=[.다])\s+/)).filter((s) => EXPERIENTIAL.test(s));
    expect(hits).toEqual([]);
  });
});

// 전수 편집 중 요약이 다음 모델까지 덮어쓰이지 않도록 서로 다른 제품군을 확인한다.
describe('제품 요약의 모델별 맥락', () => {
  it.each([
    ['samsung-the-movingstyle', /QHD.*120Hz/, /㎡|세탁|건조/],
    ['samsung-galaxy-buds3-pro', /SM-R630N.*갤럭시/, /24kg|세탁|건조/],
    ['samsung-bespoke-ai-combo-wd25', /세탁 25kg.*건조 15kg/, /이어폰|QHD/],
  ] as const)('%s의 요약이 해당 제품군을 설명한다', (slug, expected, unrelated) => {
    const summary = allAppliances.find((a) => a.slug === slug)!.editorComment;
    expect(summary).toMatch(expected);
    expect(summary).not.toMatch(unrelated);
  });
});
