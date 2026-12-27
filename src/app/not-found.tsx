import Link from 'next/link';
import type { Metadata } from 'next';
import { SegmentDisplay } from '@/components/display';

export const metadata: Metadata = {
  title: '페이지를 찾을 수 없습니다',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1160px] px-5 py-14 md:py-20">
      <SegmentDisplay text="404" size="lg" label="404" />
      <h1 className="mt-7 text-[2rem] leading-tight font-bold md:text-[2.6rem]">페이지를 찾을 수 없습니다</h1>
      <p className="mt-3 max-w-[680px]">주소가 바뀌었거나 없어진 페이지입니다. 화면에 뜬 코드를 찾고 있었다면 에러코드 목록에서 브랜드를 골라 보세요.</p>
      <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href="/error-codes" className="inline-flex min-h-12 items-center rounded-sm bg-ink px-6 font-bold text-white no-underline hover:underline">에러코드 찾기</Link>
        <Link href="/" className="inline-flex min-h-12 items-center">홈으로</Link>
      </p>
    </div>
  );
}
