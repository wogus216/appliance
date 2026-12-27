// @vitest-environment jsdom
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import BlogPage from '@/app/blog/[slug]/page';
import BlogIndexPage from '@/app/blog/page';
import { articleText } from '@/components/blog/article-display';
import { getBlogPost } from '@/lib/data/blog';
import { CODE_BLOG_SLUGS, LABEL_BLOG_SLUGS, PUBLISHED_BLOG_SLUGS } from '@/lib/site-scope';

async function renderArticle(slug: string) {
  const node = document.createElement('div');
  node.innerHTML = renderToStaticMarkup(await BlogPage({ params: Promise.resolve({ slug }) }));
  return node;
}

describe('표시 해설', () => {
  it('코드와 숫자 글을 공개 목록 순서로 나누고, 표시창과 명판을 함께 보여 준다', () => {
    const node = document.createElement('div');
    node.innerHTML = renderToStaticMarkup(createElement(BlogIndexPage));
    expect(node.querySelector('h1')?.textContent).toBe('표시 해설');
    const groups = [...node.querySelectorAll('section')];
    expect(groups.map((group) => group.querySelector('h2')?.textContent)).toEqual(['화면에 뜬 코드', '제품에 적힌 숫자']);
    [CODE_BLOG_SLUGS, LABEL_BLOG_SLUGS].forEach((slugs, index) => {
      const rows = [...groups[index].querySelectorAll('li')];
      expect(rows.map((row) => row.querySelector('a')?.getAttribute('href')?.split('#')[0])).toEqual(slugs.map((slug) => '/blog/' + slug));
      for (const row of rows) {
        expect(row.querySelector(index ? 'dl' : 'svg')).toBeTruthy();
        expect(row.querySelectorAll('p')).toHaveLength(2);
      }
    });
  });

  it.each([...PUBLISHED_BLOG_SLUGS])('%s에 답, 도해, 본문, 관련 글과 원문을 순서대로 싣는다', async (slug) => {
    const node = await renderArticle(slug);
    const post = getBlogPost(slug)!;
    const order = ['#answer', 'figure', '#guide-detail', '#related', '#sources'];
    const sections = [...node.querySelectorAll(order.join(','))];
    expect(sections).toHaveLength(order.length);
    order.forEach((selector, index) => expect(sections[index].matches(selector)).toBe(true));
    expect(node.querySelectorAll('#answer p')).toHaveLength(post.answer.length);
    expect(node.querySelector('figcaption h2')?.textContent).toBeTruthy();
    expect(node.querySelector('figcaption div')?.textContent).toBeTruthy();
    expect(node.querySelector('figure :is(svg[aria-label], ol, ul, dl)')).toBeTruthy();
    expect(node.querySelector('figure :is(svg[aria-label], p.sr-only)')).toBeTruthy();
    for (const svg of node.querySelectorAll('figure svg')) {
      expect(svg.getAttribute('role')).toBe('img');
      expect(svg.getAttribute('aria-label')).toBeTruthy();
    }
    const tables = [post.comparison, ...post.sections.map((section) => section.table)].filter((table) => !!table);
    expect([...node.querySelectorAll('#guide-detail caption')].map((el) => el.textContent)).toEqual(tables.map((table) => table.caption));
    for (const table of node.querySelectorAll('table')) {
      const columns = [...table.querySelectorAll('thead th')].slice(1).map((th) => th.textContent);
      for (const row of table.querySelectorAll('tbody tr:has(th[scope="row"])')) {
        const labels = [...row.querySelectorAll('td > [aria-hidden="true"]')].map((label) => label.textContent);
        expect(labels).toEqual(columns);
      }
    }
    const group = [...CODE_BLOG_SLUGS].some((s) => s === slug) ? CODE_BLOG_SLUGS : LABEL_BLOG_SLUGS;
    const related = [...node.querySelectorAll('#related a')].map((a) => a.getAttribute('href')!.split('#')[0]);
    expect(new Set(related).size).toBeGreaterThanOrEqual(2);
    expect(related.length).toBeLessThanOrEqual(3);
    for (const path of related) {
      expect(path).not.toBe('/blog/' + slug);
      expect(group.map((s) => '/blog/' + s)).toContain(path);
    }
    expect(node.querySelector('#sources details')).toBeNull();
    const sources = [...node.querySelectorAll('#sources li a')].map((link) => link.getAttribute('href'));
    expect(sources).toEqual(post.sources.map((source) => source.url));
    if (slug === 'kiturami-codes-by-product') {
      expect(sources.filter((url) => url?.includes('krb.co.kr/self/'))).toHaveLength(25);
    }
    const schemas = [...node.querySelectorAll('script[type="application/ld+json"]')].map((el) => JSON.parse(el.textContent!));
    expect(schemas.map((schema) => schema['@type'])).toEqual(['BreadcrumbList', 'Article', 'FAQPage']);
    expect(schemas[1].citation).toEqual(sources);
    const marks = [...node.querySelectorAll('mark')].map((mark) => mark.textContent);
    expect(marks.filter((text) => text === '노란 표시')).toHaveLength(marks.length ? 1 : 0);
  });

  it('글과 인용문이 모두 근거와 일치할 때에만 표시한다', () => {
    const sample = '「누수 점검」과 「누수점검」, 「1.37L」';
    expect(renderToStaticMarkup(articleText('dishwasher-codes-cuckoo-skmagic', sample))).toBe('「<mark>누수 점검</mark>」과 「누수점검」, 「1.37L」');
    expect(renderToStaticMarkup(articleText('kiturami-codes-by-product', sample))).toBe(sample);
  });

  it('삼성 세탁기 도해 한 곳에 공통 표시 표와 세 갈래를 보존한다', async () => {
    const node = await renderArticle('samsung-washer-check-codes');
    const summary = node.querySelector('#visual-summary')!;
    expect(summary.querySelector('caption')?.textContent?.trim()).toBeTruthy();
    expect(summary.querySelectorAll('thead th[scope="col"]')).toHaveLength(3);
    expect(summary.querySelectorAll('tbody th[scope="row"]').length).toBeGreaterThanOrEqual(3);
    const branches = summary.querySelectorAll('#decision-flow-heading + ul li');
    expect(branches).toHaveLength(3);
    expect(branches[0].textContent).toMatch(/누수감지.*멈추고.*점검/);
    const row = [...summary.querySelectorAll('tbody tr')].find((entry) => entry.querySelector('th')?.textContent?.includes('dC'))!;
    const meaning = row.querySelector('td')!.textContent;
    expect(meaning).not.toContain('문 잠김');
    expect(meaning).toMatch(/문열림|도어 감지/);
  });
});
