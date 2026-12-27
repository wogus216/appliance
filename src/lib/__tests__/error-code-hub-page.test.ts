// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import HubPage, { generateMetadata, generateStaticParams } from '@/app/error-codes/[brand]/page';
import { metadata as indexMetadata } from '@/app/error-codes/page';
import { allBlogPosts } from '@/lib/data/blog';
import { HUB_GUIDES } from '@/lib/data/error-codes/hub-guides';
import { getErrorCodeLookupBrands } from '@/lib/data/error-codes/lookup';
import { getBrandErrorCodes, getErrorCodeHubBrands } from '@/lib/error-codes';
import { PUBLISHED_BLOG_SLUGS } from '@/lib/site-scope';

const brands = getErrorCodeHubBrands();
const params = (brand: string) => ({ params: Promise.resolve({ brand }) });
const render = async (brand: string) => new DOMParser().parseFromString(renderToStaticMarkup(await HubPage(params(brand))), 'text/html');

function expectGuideHref(href: string) {
  const [path, hash] = href.split('#');
  const slug = path.replace('/blog/', '');
  expect(PUBLISHED_BLOG_SLUGS.has(slug), href).toBe(true);
  const post = allBlogPosts.find((item) => item.slug === slug)!;
  if (hash) expect(post.sections[Number(hash.replace('section-', ''))], href).toBeDefined();
}

describe('브랜드 허브의 첫 화면', () => {
  it('하이얼을 뺀 일곱 브랜드만 허브를 만든다', () => {
    expect(generateStaticParams().map(({ brand }) => brand).sort())
      .toEqual(['Cuckoo', 'Kiturami', 'LG', 'Navien', 'Roborock', 'SKMagic', 'Samsung']);
  });

  it.each(brands)('%s: 제목, 중단 조건, 목차, 상담 시간 순서이고 중단 조건을 접지 않는다', async (brand) => {
    const page = await render(brand);
    const text = page.body.textContent!;
    const nav = page.getElementById('code-list')!;
    const stop = page.querySelector('h1 + div')!;
    expect(stop.textContent).toMatch(/마세요|멈추|말고/);
    expect(stop.closest('details')).toBeNull();
    const after = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(after(stop, nav)).toBe(true);
    const phone = page.querySelector('a[href^="tel:"]');
    if (phone) expect(after(nav, phone)).toBe(true);
    if (text.includes('표시창 그림은 예시')) expect(text.indexOf('표시창 그림은 예시')).toBeGreaterThan(text.indexOf(nav.textContent!));
    // 목차로 돌아가는 링크
    expect(page.querySelectorAll('a[href="#code-list"]').length).toBeGreaterThanOrEqual(2);
    // 목차의 모든 코드에 뜻이 붙는다
    for (const entry of getBrandErrorCodes(brand).flatMap((group) => group.entries)) {
      expect(nav.querySelector(`a[href="#${entry.anchorId}"]`)?.textContent, entry.anchorId).toContain(entry.description.split(/ \(| — /)[0]);
    }
  });

  it('귀뚜라미는 가스 경보를 맨 앞에, 다루는 여섯 제품군과 비교표를 그다음에 적는다', async () => {
    const page = await render('Kiturami');
    const stop = page.querySelector('h1 + div')!;
    expect(stop.textContent).toMatch(/97·E297.*전기·전화·불을 쓰지 말고.*밖에서/);
    const coverage = stop.nextElementSibling!;
    for (const line of ['거꾸로IN', '거꾸로 IN AD', '거꾸로IIHi', '4번 타는', '거꾸로 IoT 콘덴싱', 'AST 콘덴싱', '여섯 제품군']) expect(coverage.textContent).toContain(line);
    expect(coverage.querySelector('a')?.getAttribute('href')).toBe('/blog/kiturami-codes-by-product');
  });
});

describe('허브와 해설 글의 연결', () => {
  it.each(Object.entries(HUB_GUIDES))('%s: 허브 위쪽과 코드 항목의 글 링크가 실제 절로 간다', async (brand, guide) => {
    const page = await render(brand);
    const hrefs = [...page.querySelectorAll('a')].map((link) => link.getAttribute('href'));
    for (const { href } of [...guide.links, ...Object.values(guide.entries)]) {
      expect(hrefs).toContain(href);
      expectGuideHref(href);
    }
    for (const [anchor, { href }] of Object.entries(guide.entries)) {
      expect(page.getElementById(anchor)?.querySelector(`a[href="${href}"]`), `${brand}#${anchor}`).not.toBeNull();
    }
    expect(page.body.textContent).toContain(guide.finding);
  });

  it('브랜드마다 문장이 다르다', () => {
    const findings = Object.values(HUB_GUIDES).map(({ finding }) => finding);
    expect(new Set(findings).size).toBe(findings.length);
  });

  it('검색 결과가 보내는 글 링크도 모두 실제 절이다', () => {
    const hrefs = getErrorCodeLookupBrands().flatMap(({ entries }) => entries.flatMap((entry) => [entry.href, ...entry.models.map((model) => model.href)]))
      .filter((href): href is string => Boolean(href?.startsWith('/blog/')));
    expect(hrefs.length).toBeGreaterThan(30);
    hrefs.forEach(expectGuideHref);
  });
});

describe('제목과 설명', () => {
  it.each(brands)('%s: 품목 이름과 「뜻과 먼저 할 일」을 쓰고 상투구와 개수를 쓰지 않는다', async (brand) => {
    const { title, description } = await generateMetadata(params(brand));
    expect(title).toContain('뜻과 먼저 할 일');
    for (const { category } of getBrandErrorCodes(brand)) expect(title).toContain(category);
    expect(`${title} ${description}`).not.toMatch(/원인·해결법|서비스센터에 연락하기 전에|전체|항목 \d+개|표시 코드 \d+개/);
  });

  it('에러코드 모음의 설명에 항목 수를 늘어놓지 않는다', () => {
    expect(`${indexMetadata.title} ${indexMetadata.description}`).not.toMatch(/\d+개/);
  });
});
