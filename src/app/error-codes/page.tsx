import { Metadata } from 'next';
import { BRAND_LABELS } from '@/lib/constants';
import {
  getErrorCodeBrands,
  getErrorCodeDirectory,
  getErrorCodeEntryHref,
  countDisplayCodes,
  formatCodeCount,
} from '@/lib/error-codes';
import { buildOpenGraph } from '@/lib/metadata';
import Link from 'next/link';
import { getBrandProfile } from '@/lib/data/brands';
import { getErrorCodeLookupBrands } from '@/lib/data/error-codes/lookup';
import { SKMAGIC_E4_MODEL_GROUPS, SKMAGIC_E4_PATH } from '@/lib/data/error-codes/skmagic-e4';
import { ModelCodeLookup } from '@/components/error-codes/model-code-lookup';
import { ErrorCodeNextTools } from '@/components/error-codes/next-tools';

const directory = getErrorCodeDirectory();
const codeCount = directory.reduce((n, g) => n + g.codeCount, 0);
// 2026-10-11(P8): 한 항목에 여러 코드를 묶은 곳이 있어 항목 수와 표시 코드 수를 함께 밝힌다
const countLabel = formatCodeCount(codeCount, directory.reduce((n, g) => n + g.displayCodeCount, 0));
const TITLE = '가전 에러코드 자가진단';
// 설명에 제품군과 개수를 싣는다 — 검색 결과에서 "무엇의 에러코드인지"가 먼저 보여야 한다
const DESCRIPTION =
  `${directory.map((g) => g.category).slice(0, 5).join('·')} 등 ${directory.length}개 제품군, ` +
  `에러코드 ${countLabel}의 뜻과 직접 해볼 수 있는 조치를 제품군·브랜드별로 정리했습니다.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/error-codes' },
  openGraph: buildOpenGraph({ title: TITLE, description: DESCRIPTION, url: '/error-codes' }),
};

export default function ErrorCodesPage() {
  return (
    <>
        <section className="bg-gradient-to-b from-orange-50 to-white py-12">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-3">{TITLE}</h1>
            <p className="text-gray-600">
              화면에 뜬 코드로 내 모델의 자료를 검색하거나, 제품군과 브랜드별 안내를 찾아보세요.
            </p>
            <p className="text-gray-500 text-sm mt-3">
              {directory.length}개 제품군 · 에러코드 {countLabel}
            </p>
          </div>
        </section>

        <ModelCodeLookup brands={getErrorCodeLookupBrands()} />

        <section aria-labelledby="skmagic-e4-heading" className="mx-auto max-w-4xl px-4 pt-6">
          <h2 id="skmagic-e4-heading" className="text-sm font-semibold text-gray-900">SK매직 식기세척기 E4 모델별 안내</h2>
          <ul className="mt-1 divide-y divide-gray-200">
            {SKMAGIC_E4_MODEL_GROUPS.map((group) => (
              <li key={group.anchor} className="py-2">
                <Link href={`${SKMAGIC_E4_PATH}#${group.anchor}`} className="inline-flex min-h-11 items-center text-sm font-semibold text-blue-700 underline underline-offset-4">
                  {group.models.join('·')}
                </Link>
                <p className="text-sm text-gray-700">{group.summary}</p>
              </li>
            ))}
          </ul>
          <Link href={`${SKMAGIC_E4_PATH}#model-heading`} className="inline-flex min-h-11 items-center text-sm text-blue-700 underline underline-offset-4">다른 모델의 E4 안내 확인하기</Link>
        </section>

        {/* 브랜드 허브로 가는 링크 — 모든 브랜드 허브의 입구를 한 줄에 모은다 */}
        <nav aria-label="브랜드별 에러코드" className="max-w-4xl mx-auto px-4 pt-8">
          <h2 className="text-sm font-semibold text-gray-500 mb-3">브랜드별 에러코드</h2>
          <div className="flex flex-wrap gap-2">
            {getErrorCodeBrands().map((b) => (
              <Link
                key={b}
                href={`/error-codes/${b}`}
                className="px-3 py-1.5 rounded-full border text-sm text-gray-700 hover:border-orange-300 hover:text-orange-600 transition-colors"
              >
                {BRAND_LABELS[b] || b}
              </Link>
            ))}
          </div>
        </nav>

        <nav aria-label="제품군" className="max-w-4xl mx-auto px-4 pt-6">
          <h2 className="text-sm font-semibold text-gray-500 mb-3">제품군</h2>
          <div className="flex flex-wrap gap-2">
            {directory.map((g) => (
              <a
                key={g.category}
                href={`#${g.slug}`}
                className="inline-flex min-h-11 items-center rounded-full bg-gray-100 px-3 text-sm text-gray-950 transition-colors hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-blue-700"
              >
                {g.category} {g.codeCount}
              </a>
            ))}
          </div>
        </nav>

        {/* 제품군 → 브랜드 → 코드. 제품에 붙은 코드와 제품 없이 실린 코드(보일러)를 같은 목록에 싣는다 */}
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
          {directory.map((g) => (
            <section key={g.category} id={g.slug} className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{g.category} 에러코드</h2>
              <div className="space-y-6">
                {g.brands.map((b) => (
                  <div key={b.brand}>
                    <h3 className="text-lg font-semibold mb-2">
                      <Link href={b.href} className="text-blue-600 hover:underline">
                        {b.label} {g.category} 에러코드 {formatCodeCount(b.entries.length, countDisplayCodes(b.entries))}
                      </Link>
                    </h3>
                    <ul className="space-y-1.5">
                      {b.entries.map((e) => (
                        <li key={e.anchorId}>
                          <Link
                            href={getErrorCodeEntryHref(b.brand, g.category, e)}
                            aria-label={`${b.label} ${g.category} ${e.code} ${e.description}`}
                            className="flex min-h-11 items-baseline gap-3 rounded-lg bg-gray-50 p-3 text-sm text-gray-900 hover:bg-gray-100 hover:underline focus-visible:outline-2 focus-visible:outline-blue-700"
                          >
                            <span className="w-24 shrink-0 font-mono font-bold text-red-700">{e.code}</span>
                            <span>{e.description}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
          <section id="manufacturer-support" aria-labelledby="manufacturer-support-heading" className="scroll-mt-24 border-t pt-8">
            <h2 id="manufacturer-support-heading" className="text-xl font-bold text-gray-900">공개 코드표가 확인되지 않은 브랜드</h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">아래 브랜드는 현재 사이트에 적용 모델이 확인된 코드표를 싣지 않습니다. 표시를 임의로 해석하지 말고 정확한 모델과 화면 사진을 준비해 공식 창구에 문의하세요.</p>
            <ul className="mt-4 divide-y divide-gray-200">{['Coway', 'Dyson', 'Winix', 'Xiaomi'].map((brand) => {
              const profile = getBrandProfile(brand);
              return profile?.serviceCenter ? <li key={brand} id={`support-${brand}`} className="scroll-mt-24 py-4"><h3 className="font-semibold text-gray-900">{BRAND_LABELS[brand]}</h3><p className="mt-2 text-sm">{profile.serviceCenter.phone}</p><a href={profile.serviceCenter.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-blue-700 underline">공식 서비스 안내 확인</a><p className="mt-1 text-sm leading-relaxed text-gray-600">{profile.serviceCenter.note}</p></li> : null;
            })}</ul>
          </section>
          <ErrorCodeNextTools />
        </div>
    </>
  );
}
