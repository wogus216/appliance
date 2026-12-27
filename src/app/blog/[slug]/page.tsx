import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allBlogPosts, getBlogPost } from '@/lib/data/blog';
import { isPostIndexable } from '@/lib/blog';
import { SITE_AUTHOR, SITE_URL } from '@/lib/constants';
import { buildOpenGraph } from '@/lib/metadata';
import { JsonLd, BreadcrumbJsonLd } from '@/components/jsonld';
import { AdSenseScript } from '@/components/adsense-script';
import { SourceMarkNote } from '@/components/display';
import { BlogComparisonTable } from '@/components/blog/comparison-table';
import { ArticleDisplay, articleGroups, articlePreview, articleText, hasSourceMark } from '@/components/blog/article-display';
import { ArticleFigure } from '@/components/blog/article-figure';
import { DecisionRules } from '@/components/blog/decision-rules';
import { AuthorName } from '@/components/author-name';
import { lastRevisionFor, resolveLastModified } from '@/lib/data/site-revisions';

import { PUBLISHED_BLOG_SLUGS } from '@/lib/site-scope';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allBlogPosts.filter((post) => PUBLISHED_BLOG_SLUGS.has(post.slug)).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post || !PUBLISHED_BLOG_SLUGS.has(post.slug)) return { title: '글을 찾을 수 없습니다' };

  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: buildOpenGraph({ title: post.title, description: post.description, url }),
    // 판정은 사이트맵과 같은 함수(isPostIndexable)를 쓴다.
    ...(isPostIndexable(post) ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post || !PUBLISHED_BLOG_SLUGS.has(post.slug)) notFound();

  const preview = articlePreview(slug);
  const group = articleGroups.find(({ slugs }) => slugs.some((item) => item === slug))!;
  const related = group.slugs.filter((item) => item !== slug).map(getBlogPost).filter((item) => !!item).slice(0, 3);
  const revision = lastRevisionFor(`/blog/${post.slug}`);
  // 전체 블로그 개편이 새 글 작성일보다 앞섰다면 이 글의 편집 이력으로 표시하지 않는다.
  const contentChangedAt = revision && revision >= post.publishedAt ? revision : undefined;

  return (
    <>
      <AdSenseScript />
      <BreadcrumbJsonLd
        items={[{ name: '홈', path: '/' }, { name: '표시 해설', path: '/blog' }, { name: post.title }]}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.description,
          inLanguage: 'ko',
          datePublished: post.publishedAt,
          dateModified: resolveLastModified(`/blog/${post.slug}`, post.updatedAt),
          // 소개 페이지가 밝힌 대로 글을 쓰는 것은 필명 운영자 한 사람이다 — 단체가 아니라 사람으로 표기한다.
          author: {
            '@type': 'Person',
            name: post.reviewedBy,
            ...(post.reviewedBy === SITE_AUTHOR ? { url: `${SITE_URL}/about#operator` } : {}),
          },
          publisher: { '@id': `${SITE_URL}/#organization` },
          mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
          // 인용한 자료를 스키마에도 남긴다 — 화면과 기계가 같은 출처를 본다.
          citation: post.sources.map((s) => s.url),
        }}
      />
      {post.faqs.length > 0 && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: post.faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          }}
        />
      )}

      <article id="article-start" className="mx-auto max-w-[1160px] px-5 pt-7 pb-20 [overflow-wrap:anywhere]">
        <nav aria-label="현재 위치" className="flex gap-2 text-sm text-sub">
          <Link href="/">홈</Link><span aria-hidden="true">/</span><Link href="/blog">표시 해설</Link>
        </nav>
        <header className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <h1 className="max-w-[820px] text-[33px] leading-[1.28] font-bold md:text-[46px] xl:text-[52px]">{post.title}</h1>
          <div className="shrink-0 lg:max-w-[44%]"><ArticleDisplay preview={preview} /></div>
        </header>
        {(slug === 'fridge-monthly-kwh-measurement' || slug === 'samsung-washer-check-codes') && (
          <p className="mt-5 font-bold">{post.question}</p>
        )}
        <section id="answer" aria-label={post.question}
          className="mt-6 grid gap-3 text-lg leading-[1.7] md:mt-9 md:grid-cols-2 md:gap-x-12 md:text-[21px]">
          {post.answer.map((answer, i) => (
            <p key={answer} className={i === 2 ? 'md:col-span-2' : undefined}>{articleText(slug, answer)}</p>
          ))}
        </section>
        <div className="mt-4 space-y-1 text-sm text-sub">
          <p>
            <AuthorName name={post.reviewedBy} /> · <a href="#sources">{preview.documents}</a> 대조 ·{' '}
            <time dateTime={post.updatedAt}>{post.updatedAt}</time> 본문 확인
          </p>
          {hasSourceMark(slug) && <SourceMarkNote />}
        </div>

        <div className="mt-9"><ArticleFigure post={post} /></div>

        <div className="mt-12 grid gap-y-8 lg:mt-16 lg:grid-cols-[minmax(0,680px)_240px] lg:gap-x-16">
          <nav aria-label="글 차례" className="hidden self-start text-sm lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1 lg:block lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto">
            <p className="font-bold">차례</p>
            <ul className="mt-2 divide-y divide-hair">
              {post.comparison && <li><a className="block py-2" href="#comparison">{post.comparison.caption}</a></li>}
              {post.sections.map((section, index) => (
                <li key={section.heading}><a className="block py-2" href={`#section-${index}`}>{section.heading}</a></li>
              ))}
              {post.decisionRules.length > 0 && <li><a className="block py-2" href="#decision">상황별로 확인할 점</a></li>}
              {post.faqs.length > 0 && <li><a className="block py-2" href="#faq">자주 묻는 질문</a></li>}
              <li><a className="block py-2" href="#sources">확인한 자료</a></li>
            </ul>
          </nav>

          <div id="guide-detail" className="min-w-0 max-w-[680px] space-y-12 md:space-y-16 lg:col-start-1 lg:row-start-1">
            {post.comparison && (
              <section id="comparison">
                <h2 className="mb-4 text-2xl leading-snug font-bold md:text-[28px]">{post.comparison.caption}</h2>
                <BlogComparisonTable slug={slug} table={post.comparison} hideCaption />
              </section>
            )}
            {post.sections.map((section, index) => (
              <section key={section.heading} aria-labelledby={`section-${index}`} className="space-y-4">
                <h2 id={`section-${index}`} className="text-2xl leading-snug font-bold md:text-[28px]">{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="leading-[1.8] md:text-[18px]">{articleText(slug, paragraph)}</p>
                ))}
                {section.table && <BlogComparisonTable slug={slug} table={section.table} />}
                {section.links && (
                  <ul className="flex flex-wrap gap-x-5 text-sm">
                    {section.links.map((link) => (
                      <li key={link.href}><Link className="inline-flex min-h-11 items-center" href={link.href}>{link.label}</Link></li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <DecisionRules slug={slug} rules={post.decisionRules} />
            {post.faqs.length > 0 && (
              <section id="faq">
                <h2 className="mb-4 text-2xl font-bold md:text-[28px]">자주 묻는 질문</h2>
                <div className="divide-y divide-hair border-y border-hair">
                  {post.faqs.map(({ question, answer }) => (
                    <details key={question} className="py-4">
                      <summary className="cursor-pointer font-bold">{question}</summary>
                      <p className="mt-3">{articleText(slug, answer)}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
        <section id="related" className="mt-14 max-w-[680px]">
          <h2 className="mb-3 text-2xl font-bold">관련 글</h2>
          <ul className="divide-y divide-hair">
            {related.map((item) => (
              <li key={item.slug} className="py-3"><Link href={`/blog/${item.slug}#article-start`}>{item.title}</Link></li>
            ))}
          </ul>
        </section>
        <section id="sources" className="mt-14 border-t-2 border-ink pt-5">
          <h2 className="text-2xl font-bold">확인한 자료</h2>
          <p className="mt-2 text-sm text-sub">
            최초 작성 <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            {contentChangedAt && <> · 문서 편집 <time dateTime={contentChangedAt}>{contentChangedAt}</time></>}
            {' · '}<Link href="/editorial-policy">편집 원칙</Link>
          </p>
          <ul className="mt-5 gap-x-10 text-sm md:columns-2">
            {post.sources.map(({ url, title, publisher }) => (
              <li key={url} className="break-inside-avoid pb-3">
                <a href={url}>{title.replaceAll(' — ', ' · ')}</a>{publisher && <span className="text-sub"> · {publisher}</span>}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
