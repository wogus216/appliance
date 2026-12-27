import Link from 'next/link';
import type { BlogPost } from '@/types/blog';
import { LabelPlate, SegmentDisplay, type PlateItem } from '@/components/display';
import { CODE_BLOG_SLUGS, LABEL_BLOG_SLUGS } from '@/lib/site-scope';

/** 글에 나오는 숫자 두 개. 값은 각 글의 표와 같아야 한다(home-page.test.ts가 대조한다). */
export const PLATES: Record<(typeof LABEL_BLOG_SLUGS)[number], PlateItem[]> = {
  'dehumidifier-liters-measurement': [{ label: '하루 제습량', value: '16', unit: 'L' }, { label: '물통 만수', value: '4.5', unit: 'L' }],
  'fridge-monthly-kwh-measurement': [{ label: '제조사 사양', value: '43.0', unit: 'kWh' }, { label: '공단 신고', value: '41.38', unit: 'kWh' }],
  'air-purifier-area-numbers': [{ label: '제조사 표기', value: '48', unit: '㎡' }, { label: '국내 신고', value: '42.5~45.5', unit: '㎡' }],
  'robot-vacuum-suction-numbers': [{ label: 'LG 소비전력', value: '30', unit: 'W' }, { label: '삼성 최대 흡입력', value: '30', unit: 'W' }],
  'dishwasher-water-per-person': [{ label: '12인용 한 번', value: '16.4', unit: 'L' }, { label: '6인용 한 번', value: '8.3', unit: 'L' }],
};

/** 글이 다루는 코드 가운데 하나 */
export const DISPLAYS: Record<(typeof CODE_BLOG_SLUGS)[number], string> = {
  'restart-after-error-code': 'E3',
  'kiturami-codes-by-product': '34',
  'dishwasher-codes-cuckoo-skmagic': 'E2',
  'samsung-washer-check-codes': '5C',
};

const inOrder = <T extends string>(slugs: readonly T[], posts: BlogPost[]) =>
  slugs.flatMap((slug) => posts.filter((post) => post.slug === slug).map((post) => ({ slug, post })));

/** 표시창과 명판은 각각 화면에 뜬 코드와 인쇄된 숫자를 뜻한다. 공개 목록에 있는 글만 나온다. */
export function ReadingList({ posts }: { posts: BlogPost[] }) {
  // 공개된 코드 글 가운데 맨 앞(site-scope.ts 순서)을 대표 글로 크게 놓는다.
  const [lead, ...codePosts] = inOrder(CODE_BLOG_SLUGS, posts);
  const leadPosts = lead ? [lead] : [];
  const labelPosts = inOrder(LABEL_BLOG_SLUGS, posts);
  return (
    <>
      {leadPosts.length > 0 && (
        <section aria-labelledby="code-posts-heading" className="bg-ink text-lit [&_:focus-visible]:outline-lit">
          <div className="mx-auto max-w-[1160px] px-5 py-14 md:py-18">
            <h2 id="code-posts-heading" className="text-[1.6rem] leading-snug font-bold md:text-3xl">화면에 뜬 코드를 풀어 읽은 글</h2>
            <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-[1.1fr_1fr]">
              {leadPosts.map(({ slug, post }) => (
                <div key={slug} className="lg:border-r lg:border-sub lg:pr-16">
                  <SegmentDisplay text={DISPLAYS[slug]} framed={false} className="h-24 w-auto md:h-36" />
                  <h3 className="mt-6 text-[1.5rem] leading-snug font-bold md:text-[1.9rem]"><Link href={`/blog/${slug}`}>{post.title}</Link></h3>
                  <p className="mt-3 max-w-[34rem]">{post.description}</p>
                </div>
              ))}
              <ul className="self-center">
                {codePosts.map(({ slug, post }) => (
                  <li key={slug} className="grid grid-cols-[88px_minmax(0,1fr)] items-center gap-6 border-b border-sub py-5 first:border-t lg:first:border-t-0">
                    <SegmentDisplay text={DISPLAYS[slug]} framed={false} className="h-auto w-full" />
                    <h3 className="text-lg leading-normal font-bold"><Link href={`/blog/${slug}`}>{post.title}</Link></h3>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
      {labelPosts.length > 0 && (
        <section aria-labelledby="label-posts-heading" className="mx-auto max-w-[1160px] px-5 pt-16 pb-14 md:pt-20 md:pb-18">
          <h2 id="label-posts-heading" className="text-[1.6rem] leading-snug font-bold md:text-3xl">라벨에 적힌 숫자가 서로 다를 때</h2>
          <ul className="mt-4">
            {labelPosts.map(({ slug, post }) => (
              <li key={slug} className="grid items-center gap-x-12 gap-y-4 border-b border-hair py-7 md:grid-cols-[400px_minmax(0,1fr)]">
                <LabelPlate items={PLATES[slug]} />
                <div>
                  <h3 className="text-[1.3rem] leading-snug font-bold md:text-[1.4rem]"><Link href={`/blog/${slug}`}>{post.title}</Link></h3>
                  <p className="mt-1.5">{post.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
