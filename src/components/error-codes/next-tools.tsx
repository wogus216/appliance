import Link from 'next/link';
import { getAppliancesByBrand } from '@/lib/data/appliances';
import { isSelectableCareProduct } from '@/lib/care-plan';
import { CARE_PLAN_PRODUCTS } from '@/lib/data/care-plan';
import { getTool } from '@/lib/tool-directory';

/**
 * 코드를 확인한 뒤 이어서 쓸 도구.
 *
 * 2026-10-30: 네이버 클릭 대부분이 에러코드 페이지로 들어오는데 거기서 도구로 가는 링크가 0개였다.
 * 수첩·관리 일정표는 공개 제품 모델만 고를 수 있으므로 그 브랜드의 제품이 있을 때만 잇는다.
 * 보일러 허브에서 이으면 찾는 모델이 없는 선택지를 만난다.
 */
export function ErrorCodeNextTools({ brand }: { brand?: string }) {
  const models = new Set(brand ? getAppliancesByBrand(brand).map((product) => product.modelNumber) : []);
  const supported = CARE_PLAN_PRODUCTS.filter((product) => models.has(product.modelNumber) && isSelectableCareProduct(product));
  const hasProducts = supported.length > 0;
  const hasInterval = supported.some((product) => product.items.some((item) => item.interval));
  const tools = [
    ['repair-replace', '받은 수리 견적과 새 제품 비용을 나란히 적습니다. 모델 제한이 없습니다.'],
    ...(hasProducts ? [
      ['household-care', '지원 모델의 구입일과 수리 내역을 기록합니다. 고시에서 품목별 기간을 확인한 경우에만 보증 종료일을 계산합니다.'],
      ['care-plan', hasInterval ? '일부 항목은 설명서 주기로 다음 확인일을 계산하고, 나머지는 날짜를 직접 정합니다.' : '이 브랜드는 설명서의 관리 안내를 보고 확인일을 직접 정합니다.'],
    ] : []),
  ] as [Parameters<typeof getTool>[0], string][];
  return (
    <section id="next-tools" aria-labelledby="next-tools-heading" className="mt-14 scroll-mt-6">
      <h2 id="next-tools-heading" className="text-2xl font-bold">코드를 확인한 다음</h2>
      <ul className="mt-3 border-t border-hair">
        {tools.map(([slug, description]) => (
          <li key={slug} className="border-b border-hair py-3">
            <Link href={`/tools/${slug}`} className="font-bold">{getTool(slug).title}</Link>
            <p>{description}</p>
          </li>
        ))}
      </ul>
      {hasProducts && <p className="mt-2 text-sm text-sub">수첩과 관리 일정표는 관리 자료를 확인한 모델만 고를 수 있습니다.</p>}
    </section>
  );
}
