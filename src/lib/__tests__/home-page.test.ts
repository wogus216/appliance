import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import HomePage from '@/app/page';
import { DISPLAYS, PLATES, ReadingList } from '@/components/home/reading-list';
import { SameCodeCases } from '@/components/home/same-code-cases';
import { getIndexableBlogPosts } from '@/lib/blog';
import { CODE_BLOG_SLUGS, LABEL_BLOG_SLUGS } from '@/lib/site-scope';
import type { BlogPost } from '@/types/blog';
import { layoutSegments } from '@/lib/segment-display';

const html = renderToStaticMarkup(createElement(HomePage));

describe('홈의 글 목록', () => {
  it('첫 제목에 에러코드를 쓰고 코드 글을 숫자 글보다 먼저 보여 준다', () => {
    expect(html).toMatch(/<h1[^>]*>가전 에러코드/);
    expect(html).toContain('id="code-posts-heading"');
    expect(html).toContain('id="label-posts-heading"');
    expect(html.indexOf('id="code-posts-heading"')).toBeLessThan(html.indexOf('id="label-posts-heading"'));
    expect(html).toContain('전원을 끄고 급수밸브를 잠근 뒤');
  });

  it('공개된 글만, 빠짐없이 잇는다', () => {
    for (const post of getIndexableBlogPosts()) expect(html, post.slug).toContain(`href="/blog/${post.slug}"`);
    const empty = renderToStaticMarkup(createElement(ReadingList, { posts: [] }));
    expect(empty).toBe('');
  });

  it('명판과 표시창의 값이 해당 글에 있다', () => {
    const posts = new Map(getIndexableBlogPosts().map((post) => [post.slug, JSON.stringify(post)]));
    for (const slug of LABEL_BLOG_SLUGS) {
      const post = posts.get(slug);
      if (!post) continue;
      for (const item of PLATES[slug]) for (const value of item.value.split('~')) expect(post, `${slug} ${item.label}`).toContain(value);
    }
    for (const slug of CODE_BLOG_SLUGS) {
      const post = posts.get(slug);
      if (post) expect(post, slug).toContain(DISPLAYS[slug]);
    }
  });
});

describe('홈의 같은 표시 사례', () => {
  it('두 사례가 모두 정적 HTML에 있고 98은 세 갈래다', () => {
    for (const text of ['거꾸로IN, 거꾸로IIHi', '거꾸로 IoT 콘덴싱', '거꾸로 NEW콘덴싱', '쿠쿠 CDW-A0611TS', 'SK매직 DWA2910', 'SK매직 DWA2800', 'SK매직 DWA-81R0D']) expect(html).toContain(text);
  });
  it('98과 E4를 해당 글로 잇고, 비공개로 돌린 글로는 잇지 않는다', () => {
    const render = (posts: BlogPost[]) => renderToStaticMarkup(createElement(SameCodeCases, { posts }));
    const [before, after] = render(getIndexableBlogPosts()).split('식기세척기 네 모델, 같은 E4');
    expect(before).toContain('href="/blog/kiturami-codes-by-product"');
    expect(after).toContain('href="/blog/dishwasher-codes-cuckoo-skmagic"');
    expect(render([])).not.toContain('href="/blog/');
  });
  it('노출 순위와 항목 수 문구를 싣지 않는다', () => {
    expect(html).not.toMatch(/네이버|노출이 많은|항목 \d+개|표시 코드 \d+개/);
  });
});

describe('표시창', () => {
  it('일곱 획으로 그릴 수 없는 글자는 그리지 않는다', () => {
    for (const text of ['K1', 'M', '급수', 'W']) expect(layoutSegments(text), text).toBeNull();
    for (const text of ['E4', '98', 'dr', 'F:01', 'Error 4', 'Er rF', 'dH', '9C2']) expect(layoutSegments(text), text).not.toBeNull();
  });
});
