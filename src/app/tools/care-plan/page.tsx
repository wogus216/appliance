import type { Metadata } from 'next';
import Link from 'next/link';
import { CarePlanTool } from '@/components/tools/care-plan-tool';
import { CarePlanGuide } from '@/components/tools/guides/care-plan-guide';
import { isSelectableCareProduct } from '@/lib/care-plan';
import { CARE_PLAN_PRODUCTS } from '@/lib/data/care-plan';
import { buildOpenGraph } from '@/lib/metadata';

const selectableProducts = CARE_PLAN_PRODUCTS.filter(isSelectableCareProduct);
const automatic = selectableProducts.filter((product) => product.items.some((item) => item.interval));
const automaticCount = automatic.flatMap((product) => product.items).filter((item) => item.interval).length;

const title = '가전 관리 일정표';
const description = '정확한 제품 모델과 관리 항목을 고르세요. 설명서에 확인된 주기로 다음 확인일을 계산하거나 직접 날짜를 정해 달력·인쇄용으로 저장할 수 있습니다.';
export const metadata: Metadata = {
  title, description, alternates: { canonical: '/tools/care-plan' },
  openGraph: buildOpenGraph({ title, description, url: '/tools/care-plan' }),
};

export default function CarePlanPage() {
  return <div id="care-plan-page" className="mx-auto max-w-[1160px] px-5 pt-6">
    <nav aria-label="현재 위치" className="mb-3 flex items-center gap-2 text-sm text-gray-600 print:hidden"><Link href="/" className="text-blue-700 hover:underline">홈</Link><span aria-hidden="true">/</span><Link href="/tools" className="text-blue-700 hover:underline">도구</Link><span aria-hidden="true">/</span><span>가전 관리 일정표</span></nav>
    <h1 className="text-[2rem] leading-tight font-bold md:text-[2.6rem] print:hidden">{title}</h1>
    <p className="mt-4 max-w-prose text-base leading-relaxed text-gray-700 print:hidden">명판의 모델명과 마지막 관리일을 준비하세요. 자동으로 다음 확인일을 계산하는 범위는 {automatic.length}개 모델의 {automaticCount}개 항목입니다. 나머지는 설명서에 주기가 있어도 날짜를 직접 정해 달력 파일에 담으세요.</p>
    <a href="#tool-guide" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-blue-700 underline underline-offset-4 print:hidden">관리 날짜 계산 예시 보기</a>
    <CarePlanTool products={selectableProducts} />
    <CarePlanGuide products={selectableProducts} />
  </div>;
}
