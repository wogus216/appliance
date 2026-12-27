import { Metadata } from 'next';
import { AdSenseScript } from '@/components/adsense-script';
import { BRAND_LABELS } from '@/lib/constants';
import {
  getErrorCodeBrands,
  getErrorCodeHubHref,
  getErrorCodeDirectory,
  getErrorCodeEntryHref,
} from '@/lib/error-codes';
import { buildOpenGraph } from '@/lib/metadata';
import Link from 'next/link';
import { getBrandProfile } from '@/lib/data/brands';
import { getErrorCodeLookupBrands } from '@/lib/data/error-codes/lookup';
import { SKMAGIC_E4_MODEL_GROUPS, SKMAGIC_E4_PATH } from '@/lib/data/error-codes/skmagic-e4';
import { ModelCodeLookup } from '@/components/error-codes/model-code-lookup';
import { ErrorCodeNextTools } from '@/components/error-codes/next-tools';
import { Breadcrumb } from '@/components/breadcrumb';
import { ApplianceIcon } from '@/components/display';

const directory = getErrorCodeDirectory();
const TITLE = '가전 에러코드 뜻과 먼저 할 일';
// 검색 결과에서 "무엇의 에러코드인지"가 먼저 보이게 제품군을 앞에 둔다
const DESCRIPTION =
  `${directory.map((g) => g.category).join('·')} 화면에 뜬 코드를 모델명이나 제품군으로 찾습니다. ` +
  `브랜드마다 다른 뜻과 먼저 할 일을 제조사 설명서와 공식 안내에서 확인해 적었습니다.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/error-codes' },
  openGraph: buildOpenGraph({ title: TITLE, description: DESCRIPTION, url: '/error-codes' }),
};

export default function ErrorCodesPage() {
  return (
    <div className="mx-auto max-w-[1160px] px-5 pt-4">
      <AdSenseScript />
      <Breadcrumb items={[{ label: '홈', href: '/' }, { label: '에러코드' }]} />
      <h1 className="mt-3 text-[2rem] leading-tight font-bold md:text-[2.6rem]">{TITLE}</h1>
      <p className="mt-3 max-w-[680px]">화면에 뜬 코드로 내 모델의 자료를 검색하거나, 아래 목록에서 제품군과 브랜드를 고르세요.</p>

      <ModelCodeLookup brands={getErrorCodeLookupBrands()} />

      <div className="mt-12 grid gap-x-14 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label="제품군" className="mb-10 lg:sticky lg:top-6 lg:mb-0 lg:self-start">
          <h2 className="border-b-2 border-ink pb-2 font-bold">제품군</h2>
          <ul className="grid grid-cols-2 gap-x-5 lg:grid-cols-1">
            {directory.map((g) => (
              <li key={g.category} className="border-b border-hair">
                <a href={`#${g.slug}`} className="flex min-h-11 items-center gap-2.5 no-underline hover:underline"><ApplianceIcon category={g.category} className="size-6" />{g.category}</a>
              </li>
            ))}
          </ul>
          {/* 브랜드 허브로 가는 링크. 모든 브랜드 허브의 입구를 한곳에 모은다 */}
          <h2 className="mt-7 border-b-2 border-ink pb-2 font-bold">브랜드</h2>
          <ul className="grid grid-cols-2 gap-x-5">
            {getErrorCodeBrands().map((b) => (
              <li key={b} className="border-b border-hair"><Link href={getErrorCodeHubHref(b)} className="flex min-h-11 items-center">{BRAND_LABELS[b] || b}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          {/* 제품군, 브랜드, 코드 순서. 제품에 붙은 코드와 제품 없이 실린 코드(보일러)를 같은 목록에 싣는다 */}
          {directory.map((g, index) => (
            <section key={g.category} id={g.slug} className={`scroll-mt-6 ${index ? 'mt-14' : ''}`}>
              <h2 className="flex items-center gap-3 border-b-[3px] border-ink pb-3 text-[1.75rem] leading-tight font-bold"><ApplianceIcon category={g.category} className="size-9" />{g.category} 에러코드</h2>
              {g.brands.map((b) => (
                <div key={b.brand} className="mt-6">
                  <h3 className="text-lg font-bold"><Link href={b.href}>{b.label} {g.category} 에러코드</Link></h3>
                  <ul className="mt-2 border-t border-hair">
                    {b.entries.map((e) => (
                      <li key={e.anchorId} className="border-b border-hair">
                        <Link
                          href={getErrorCodeEntryHref(b.brand, g.category, e)}
                          aria-label={`${b.label} ${g.category} ${e.code} ${e.description}`}
                          className="grid min-h-11 grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-x-4 py-2.5 no-underline hover:underline sm:grid-cols-[8.5rem_minmax(0,1fr)]"
                        >
                          <strong>{e.code}</strong>
                          <span>{e.description}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {b.brand === 'SKMagic' && g.category === '식기세척기' && (
                    <div className="mt-4 bg-steel px-4 py-3.5">
                      <h4 id="skmagic-e4-heading" className="font-bold">SK매직 식기세척기 E4 모델별 안내</h4>
                      <ul className="mt-1 space-y-1">
                        {SKMAGIC_E4_MODEL_GROUPS.map((group) => (
                          <li key={group.anchor}><Link href={`${SKMAGIC_E4_PATH}#${group.anchor}`}>{group.models.join('·')}</Link> {group.summary}</li>
                        ))}
                        <li><Link href={`${SKMAGIC_E4_PATH}#model-heading`}>다른 모델의 E4 안내 확인하기</Link></li>
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </section>
          ))}

          <section aria-labelledby="before-call-heading" className="mt-14">
            <h2 id="before-call-heading" className="text-2xl font-bold">서비스를 접수하기 전에 적어 둘 것</h2>
            {/* 제조사 설명서(예: 삼성 DV17A9720BV 뒤표지)가 접수 때 요구하는 정보와 상세 안내 3쪽의 기록 항목을 묶었다.
                2026-12-27: 브랜드 허브 8곳에 되풀이되던 문장을 여기 한 곳으로 모았다. */}
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>제품 명판의 모델명 전체. 용량 표기만으로는 부족합니다.</li>
              <li>화면에 뜬 글자 그대로와 사진</li>
              <li>표시가 뜬 시점(작동 직후, 진행 중, 특정 날씨)</li>
              <li>이미 해 본 조치</li>
            </ul>
          </section>

          <section id="manufacturer-support" aria-labelledby="manufacturer-support-heading" className="mt-14 scroll-mt-6">
            <h2 id="manufacturer-support-heading" className="text-2xl font-bold">공개 코드표가 확인되지 않은 브랜드</h2>
            <p className="mt-3 max-w-[680px]">아래 브랜드는 현재 사이트에 적용 모델이 확인된 코드표를 싣지 않습니다. 표시를 임의로 해석하지 말고 정확한 모델과 화면 사진을 준비해 공식 창구에 문의하세요.</p>
            <ul className="mt-3 border-t border-hair">{['Coway', 'Dyson', 'Winix', 'Xiaomi'].map((brand) => {
              const profile = getBrandProfile(brand);
              return profile?.serviceCenter ? <li key={brand} id={`support-${brand}`} className="scroll-mt-6 border-b border-hair py-4"><h3 className="font-bold">{BRAND_LABELS[brand]} {profile.serviceCenter.phone}</h3><p>{profile.serviceCenter.note}</p><a href={profile.serviceCenter.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">공식 서비스 안내 확인</a></li> : null;
            })}</ul>
          </section>
          <ErrorCodeNextTools />
        </div>
      </div>
    </div>
  );
}
