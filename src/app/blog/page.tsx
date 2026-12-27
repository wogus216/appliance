import type { Metadata } from 'next';
import { AdSenseScript } from '@/components/adsense-script';
import Link from 'next/link';
import { getIndexableBlogPosts } from '@/lib/blog';
import { BreadcrumbJsonLd } from '@/components/jsonld';
import { SourceMarkNote } from '@/components/display';
import { ArticleDisplay, articleGroups, articlePreview } from '@/components/blog/article-display';

export const metadata: Metadata = {
  title: '표시 해설',
  description: '가전 화면에 뜬 코드와 제품에 적힌 숫자를 제조사 설명서와 정부 고시에 비춰 읽습니다.',
  alternates: { canonical: '/blog' },
};

export default function BlogIndexPage() {
  const posts = new Map(getIndexableBlogPosts().map((post) => [post.slug, post]));
  return (
    <div className="mx-auto max-w-[1160px] px-5 pt-10 pb-20">
      <AdSenseScript />
      <BreadcrumbJsonLd items={[{ name: '홈', path: '/' }, { name: '표시 해설' }]} />
      <h1 className="text-[34px] leading-tight font-bold md:text-5xl">표시 해설</h1>
      <p className="mt-4 text-lg">가전 화면에 뜬 코드와 제품에 적힌 숫자를 제조사 설명서와 정부 고시에 비춰 읽습니다.</p>
      {articleGroups.map(({ title, slugs }) => (
        <section key={title} className="mt-14">
          <h2 className="border-b-[3px] border-ink pb-3 text-2xl font-bold md:text-[28px]">{title}</h2>
          <ul className="divide-y divide-hair">
            {slugs.map((slug) => {
              const post = posts.get(slug);
              if (!post) return null;
              const preview = articlePreview(slug);
              return (
                <li key={slug} className="grid items-center gap-4 py-7 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-12">
                  <div className="max-w-[340px]"><ArticleDisplay preview={preview} compact /></div>
                  <div>
                    <h3 className="text-xl leading-snug font-bold md:text-2xl">
                      <Link href={`/blog/${slug}#article-start`}>{post.title}</Link>
                    </h3>
                    <p className="mt-2">{preview.conclusion}</p>
                    <p className="mt-1 text-sm text-sub">대조 자료 · {preview.documents}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <SourceMarkNote />
      <p className="mt-10 border-t border-hair pt-5">다른 표시가 떴다면 <Link href="/error-codes">에러코드 찾기</Link>에서 모델명과 코드를 검색하세요.</p>
    </div>
  );
}
