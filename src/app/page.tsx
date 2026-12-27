import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_NAME, SITE_DESCRIPTION } from '@/lib/constants';
import { buildOpenGraph } from '@/lib/metadata';
import { AdSenseScript } from '@/components/adsense-script';
import { ErrorCodeFinder } from '@/components/home/error-code-finder';
import { ReadingList } from '@/components/home/reading-list';
import { SameCodeCases } from '@/components/home/same-code-cases';
import { ModelCodeLookup } from '@/components/error-codes/model-code-lookup';
import { getErrorCodeDirectory, resolvePopularCodes } from '@/lib/error-codes';
import { getErrorCodeLookupBrands } from '@/lib/data/error-codes/lookup';
import { getIndexableBlogPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: SITE_NAME, description: SITE_DESCRIPTION, alternates: { canonical: '/' },
  openGraph: buildOpenGraph({ title: SITE_NAME, description: SITE_DESCRIPTION, url: '/' }),
};

const TOOLS = [
  ['/tools/repair-replace', '수리 견적과 교체 비용 비교', '받은 견적과 새 제품 가격을 적고, 빠진 비용과 물어볼 것을 챙깁니다.'],
  ['/tools/household-care', '구입일·수리·상담 기록', '제품별 기록과 관리 날짜를 이 브라우저에 모아 둡니다.'],
  ['/tools/care-plan', '다음 관리 날짜 정하기', '일부 항목은 설명서 주기로 계산하고 나머지는 날짜를 직접 정합니다.'],
];

export default function HomePage() {
  const posts = getIndexableBlogPosts();
  return (
    <>
      <AdSenseScript />
      <div className="mx-auto max-w-[1160px] px-5 pt-6 pb-8 md:pt-8 md:pb-9">
        <h1 className="text-[2rem] leading-[1.28] font-bold md:text-[2.75rem]">가전 에러코드,<br />모델마다 뜻이 다릅니다</h1>
        <p className="mt-3 max-w-[42rem] md:text-lg">살림랩은 화면의 코드와 라벨의 숫자를 제조사 설명서, 정부 고시와 대조합니다.</p>
        <ModelCodeLookup brands={getErrorCodeLookupBrands()} />
        <p className="mt-3">가스 냄새·연기·누수가 있으면 검색보다 안전 확보와 신고가 먼저입니다.</p>
      </div>

      <SameCodeCases posts={posts} />
      <ReadingList posts={posts} />

      <div className="mx-auto grid max-w-[1160px] gap-x-20 gap-y-14 px-5 pt-16 md:pt-20 lg:grid-cols-[1.15fr_1fr]">
        <div id="home-error-finder" className="scroll-mt-6">
          <ErrorCodeFinder directory={getErrorCodeDirectory()} popular={resolvePopularCodes()} />
        </div>
        <div>
          <section aria-labelledby="next-step-heading">
            <h2 id="next-step-heading" className="text-2xl font-bold">확인한 다음에 쓰는 도구</h2>
            <ul className="mt-3 border-t border-hair">
              {TOOLS.map(([href, title, description]) => (
                <li key={href} className="border-b border-hair py-3.5">
                  <Link href={href} className="font-bold">{title}</Link>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="who-heading" className="mt-12">
            <h2 id="who-heading" className="text-2xl font-bold">누가 대조하나요</h2>
            <p className="mt-3">필명 산초, 개발자입니다. 설명서와 서비스 안내, 정부 고시를 나란히 놓고 읽습니다. 직접 수리하거나 측정한 글은 아닙니다.</p>
            <p className="mt-2"><Link href="/about#operator">운영자 소개</Link></p>
          </section>
        </div>
      </div>
    </>
  );
}
