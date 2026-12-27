import { Metadata } from 'next';
import { AdSenseScript } from '@/components/adsense-script';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getErrorCodeHubBrands,
  getBrandErrorCodes,
  errorCodeCategorySectionId,
} from '@/lib/error-codes';
import { SITE_URL, BRAND_LABELS } from '@/lib/constants';

import { buildOpenGraph } from '@/lib/metadata';
import { ErrorCodeEvidenceSection } from '@/components/error-codes/evidence-section';
import { getErrorCodeEditorial } from '@/lib/data/editorial/error-code-editorial';
import { getErrorCodeCategoryNote } from '@/lib/data/error-codes/category-notes';
import { getErrorCodeDetailPage } from '@/lib/data/error-codes/detail-pages';
import { isErrorCodeHubIndexable } from '@/lib/content-quality';
import {
  getEntryActionGuides,
  getEntryNoCard,
  getHubNoCardCodes,
} from '@/lib/data/error-codes/action-guides';
import { UnconfirmedCodesNote } from '@/components/error-codes/action-guides-section';
import { CodeActionGuide, CodeNoCardNote, uniqueSources } from '@/components/error-codes/code-action';
import { ErrorCodeNextTools } from '@/components/error-codes/next-tools';
import { HUB_GUIDES, getHubStopConditions } from '@/lib/data/error-codes/hub-guides';
import { getSourceQuotes } from '@/lib/data/error-codes/source-quotes';
import { displayActionModel } from '@/lib/error-action';
import { Breadcrumb } from '@/components/breadcrumb';
import { ApplianceIcon, CodeDisplay, SourceMark, SourceMarkNote } from '@/components/display';

type Props = {
  params: Promise<{ brand: string }>;
};

/** 목차에는 뜻의 앞부분만 싣는다. 제품군·모델 설명은 본문 제목에 있다 */
const shortDescription = (text: string) => text.split(/ \(| — /)[0];

export function generateStaticParams() {
  return getErrorCodeHubBrands().map((brand) => ({ brand }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand } = await params;
  const groups = getBrandErrorCodes(brand);
  if (groups.length === 0) return { title: '에러코드를 찾을 수 없습니다' };

  const brandLabel = BRAND_LABELS[brand] || brand;
  const total = groups.reduce((s, g) => s + g.entries.length, 0);
  const cats = groups.map((g) => g.category).join('·');

  // 제목에 제품군을 넣는다.
  //
  // 2026-09-16 네이버 실적: /error-codes/Winix 가 노출 111에 클릭 0이었다. 제목이
  // "위닉스 에러코드 전체"인데 실제로 실린 것은 제습기 6개뿐이고, 위닉스 주력은
  // 공기청정기다. 찾아온 사람이 스니펫에서 자기 제품이 아님을 보고 지나간 셈이다.
  // 2026-12-27: 삼성에 남아 있던 "전체"도 실제 품목 이름으로 바꿨다. 싣지 않은 품목까지 있는 것처럼 읽힌다.
  const title = `${brandLabel} ${cats} 에러코드 뜻과 먼저 할 일`;

  // 설명에는 실제 코드를 앞에 깐다. 사람들은 코드 하나를 들고 검색한다.
  // 같은 글자가 제품군별 항목으로 나뉘면(귀뚜라미 98) 한 번만 적고, 항목 사이는 쉼표로 쓴다.
  const codeList = [...new Set(groups.flatMap((g) => g.entries.map((e) => e.code)))];
  const description =
    `${brandLabel} ${cats}에 뜨는 ${codeList.slice(0, 8).join(', ')}${codeList.length > 8 ? ' 등' : ''}의 뜻과 먼저 할 일을 ` +
    `제조사 설명서와 공식 안내에서 확인해 적었습니다. 적용되는 모델과 제품군도 함께 봅니다.`;
  const url = `/error-codes/${brand}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: buildOpenGraph({ title, description, url }),
    ...(isErrorCodeHubIndexable({ entryCount: total }) ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function BrandErrorCodesPage({ params }: Props) {
  const { brand } = await params;
  const groups = getBrandErrorCodes(brand).map((group) => ({
    ...group,
    entries: group.entries.map((entry) => {
      const guides = getEntryActionGuides(brand, group.category, entry);
      const noCard = getEntryNoCard(brand, group.category, entry);
      const detail = getErrorCodeDetailPage(brand, group.category, entry.code);
      const useDetailForModels = Boolean(detail && noCard?.scopeLabel);
      const showEntryDetails = !useDetailForModels && guides.length === 0;
      const showCause = !useDetailForModels && (brand !== 'Roborock' || guides.length === 0);
      return { ...entry, guides, noCard, detail, showCause, showEntryDetails, quotes: getSourceQuotes(brand, entry.anchorId) };
    }),
  })).map((group) => {
    // 자료 하나를 여러 코드가 함께 쓰면(귀뚜라미 제품군별 자가진단 표) 출처의 정식 이름은 제품군 절에 한 번만 적는다.
    const productLineGuides = group.entries.flatMap((entry) => entry.guides).filter((guide) => guide.modelKind === 'product-line');
    const labels = productLineGuides.flatMap((guide) => guide.models.map((model) => model.manualLabel));
    const sharesSources = labels.length > new Set(labels).size * 2;
    return { ...group, sharedSources: sharesSources ? uniqueSources(productLineGuides.flatMap((guide) => guide.models)) : [] };
  });
  if (groups.length === 0) notFound();

  const brandLabel = BRAND_LABELS[brand] || brand;
  const hasQuotes = groups.some((g) => g.entries.some((e) => e.quotes.length > 0));
  const editorial = getErrorCodeEditorial(brand);
  const contact = editorial?.contact;
  const hubGuide = HUB_GUIDES[brand];
  const stopConditions = getHubStopConditions(brand, groups.map((g) => g.category));
  const noCardCodes = getHubNoCardCodes(brand);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '에러코드', item: `${SITE_URL}/error-codes` },
      {
        '@type': 'ListItem',
        position: 3,
        name: brandLabel,
        item: `${SITE_URL}/error-codes/${brand}`,
      },
    ],
  };

  return (
    <>
      <AdSenseScript />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <div className="mx-auto max-w-[1160px] px-5 pt-4 pb-6">
        <Breadcrumb items={[{ label: '홈', href: '/' }, { label: '에러코드', href: '/error-codes' }, { label: brandLabel }]} />
        {/* 제목도 제품군을 밝힌다. 근거는 generateMetadata의 주석 참조 */}
        <h1 className="mt-3 text-[2rem] leading-tight font-bold md:text-[2.6rem]">
          {brandLabel} {groups.map((g) => g.category).join('·')} 에러코드
        </h1>
        {/* 좁은 화면의 첫 화면 순서: 제목, 바로 멈출 조건, 다루는 범위, 목차. 상담 시간과 노란 표시 설명은 목차 뒤에 둔다 */}
        {stopConditions.length > 0 && (
          <div className="mt-4 max-w-[760px] border-l-4 border-stop bg-steel px-4 py-3.5">
            {stopConditions.map(({ text, categories, link }) => (
              <p key={text} className="not-first:mt-2"><strong>{stopConditions.length > 1 ? categories.join('·') : '먼저 볼 것'}</strong> {text}{link && <> <a href={link.href}>{link.label}</a></>}</p>
            ))}
          </div>
        )}
        {hubGuide?.coverage && (
          <p className="mt-3 max-w-[680px]">{hubGuide.coverage.text} <Link href={hubGuide.coverage.link.href}>{hubGuide.coverage.link.label}</Link></p>
        )}
      </div>

      <div className="mx-auto grid max-w-[1160px] gap-x-14 px-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        {/* 코드 바로가기. 항목마다 앵커 id가 있다. 좁은 화면에서도 뜻을 함께 보여준다 */}
        <nav id="code-list" aria-label="코드 바로가기" className="mb-8 scroll-mt-6 lg:sticky lg:top-6 lg:mb-0 lg:max-h-[calc(100vh-3rem)] lg:self-start lg:overflow-y-auto">
          {groups.map((g) => (
            <div key={g.category} className="mb-5">
              <a href={`#${errorCodeCategorySectionId(g.category)}`} className="flex min-h-11 items-center gap-2 border-b-2 border-ink font-bold no-underline hover:underline">
                <ApplianceIcon category={g.category} className="size-6" />{g.category}
              </a>
              <ul className="grid grid-cols-2 gap-x-5 lg:grid-cols-1">
                {g.entries.map((e) => {
                  const needsModelLabel = g.entries.some((other) => other !== e && other.code === e.code);
                  const modelNames = needsModelLabel
                    ? e.guides.flatMap((guide) => guide.models.map((model) => displayActionModel(model.model))).join(' / ')
                    : '';
                  const meaning = shortDescription(e.description);
                  return (
                    <li key={e.anchorId} className="border-b border-hair">
                      <a
                        href={`#${e.anchorId}`}
                        aria-label={modelNames ? `${e.code} · ${modelNames} · ${meaning}` : undefined}
                        className="block py-2 leading-snug no-underline hover:underline max-lg:min-h-11"
                      >
                        <strong>{e.code}</strong>
                        {modelNames
                          ? <span className="text-sm"> · {modelNames}</span>
                          : null}
                        <span className="block text-sm text-sub">{meaning}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="min-w-0">
          <div className="mb-10 max-w-[680px] space-y-3">
            {/* 원문을 대조해 실제로 갈린 지점과 그 표가 있는 글(hub-guides.ts) */}
            {hubGuide && (
              <div>
                <p>{hubGuide.finding}</p>
                <ul>{hubGuide.links.map((link) => <li key={link.href}><Link href={link.href} className="inline-flex min-h-11 items-center">{link.label}</Link></li>)}</ul>
              </div>
            )}
            {/* 2026-10-11(페르소나 평가): 새벽·저녁에 지금 전화가 되는지 알 수 없었다.
                운영시간은 공식 사이트에서 확인한 브랜드에만 싣는다(error-code-editorial.ts contact).
                2026-12-27: 접수 전에 적어 둘 것은 브랜드마다 같은 문장이라 /error-codes 한 곳으로 옮겼다. */}
            {contact && (
              <p>
                <strong>{brandLabel} 고객센터 <a href={`tel:${contact.phone.replace(/-/g, '')}`}>{contact.phone}</a></strong>
                {contact.hours && <>, {contact.hours}</>}
                {contact.note && <>. {contact.note}</>}{' '}
                <a href={contact.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-sub">공식 표기, {contact.checkedAt} 확인</a>
              </p>
            )}
            {hasQuotes && <SourceMarkNote>표시창 그림은 예시입니다.</SourceMarkNote>}
            <p><a href="#next-tools">수리 견적을 받았다면</a> 비교표로 바로 가세요.</p>
          </div>

          {/* 예전 「코드별 다음 행동」 절로 들어오던 링크(#service-record)를 코드 목록이 받는다 */}
          <div id="service-record" className="scroll-mt-6">
            {groups.map((g, groupIndex) => {
              const sourcesId = `${errorCodeCategorySectionId(g.category)}-sources`;
              return (
                <section key={g.category} id={errorCodeCategorySectionId(g.category)} className={`scroll-mt-6 ${groupIndex ? 'mt-16' : ''}`}>
                  <h2 className="border-b-[3px] border-ink pb-3 text-[1.75rem] leading-tight font-bold">
                    {groups.length === 1 ? '코드별 뜻과 할 일' : `${brandLabel} ${g.category} 에러코드`}
                  </h2>
                  {getErrorCodeCategoryNote(g.category, brand) && (
                    <p className="mt-5 bg-steel px-4 py-3.5">{getErrorCodeCategoryNote(g.category, brand)}</p>
                  )}

                  {g.entries.map((e) => (
                    <div key={e.anchorId} id={e.anchorId} className="scroll-mt-6 border-b border-hair pt-8 pb-10">
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:flex-nowrap">
                        <div className="min-w-0 max-w-full lg:shrink-0"><CodeDisplay code={e.code} /></div>
                        <h3 className="text-[1.35rem] leading-snug font-bold md:text-2xl">
                          {e.code} <span className="ml-1">{e.description}</span>
                        </h3>
                      </div>
                      {e.quotes.length > 0 && (
                        <div className="mt-4 space-y-1">
                          {e.quotes.map((quote) => (
                            <p key={quote.text}><span lang={quote.lang}><SourceMark>{quote.text}</SourceMark></span> <span className="text-sm text-sub">{quote.where}</span></p>
                          ))}
                        </div>
                      )}

                      {e.noCard?.sharedGuide && <CodeNoCardNote item={e.noCard} />}
                      {(e.showCause || e.showEntryDetails) && (
                        <div className="mt-4 max-w-[680px] space-y-2">
                          {e.showCause && <p>{e.cause}</p>}
                          {e.showEntryDetails && <p><strong>할 일</strong> {e.solution}</p>}
                        </div>
                      )}

                      {/* 공식 원문의 확인 순서. 항목 하나에서 절차를 끝낼 수 있게 한다(standalone.ts steps) */}
                      {e.showEntryDetails && e.steps && e.steps.length > 0 && (
                        <ol className="mt-3 list-decimal space-y-2 pl-6">
                          {e.steps.map((step) => <li key={step}>{step}</li>)}
                        </ol>
                      )}

                      {e.links && e.links.length > 0 && (
                        <ul className="mt-3">
                          {e.links.map((l) => (
                            <li key={l.href}>
                              {l.href.startsWith('#')
                                ? <a href={l.href}>{l.label}</a>
                                : <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label} (새 창)</a>}
                            </li>
                          ))}
                        </ul>
                      )}

                      {hubGuide?.entries[e.anchorId] && (
                        <p className="mt-3"><Link href={hubGuide.entries[e.anchorId].href} className="inline-flex min-h-11 items-center">{hubGuide.entries[e.anchorId].label}</Link></p>
                      )}

                      {e.detail && (
                        <Link href={e.detail.href} className="mt-3 inline-flex min-h-11 items-center font-bold">{e.detail.label}</Link>
                      )}

                      {/* 행동 카드와 상세 안내가 적용 모델을 보여주는 경우에는 그 목록을 쓴다. */}
                      {e.showEntryDetails && !e.noCard?.sharedGuide && (e.products.length > 0 ? (
                        <p className="mt-3"><strong>이 코드가 표시되는 제품</strong> {e.products.map((p) => p.name).join(' · ')}</p>
                      ) : e.productLines?.length ? (
                        <p className="mt-3"><strong>확인된 제품군</strong> {e.productLines.join(' · ')}</p>
                      ) : null)}

                      {/* 2026-10-29: 코드를 찾은 자리에서 다음 행동을 본다. 원문 대조 카드 또는 「카드 없음」 안내 */}
                      {e.guides.map((guide) => (
                        <CodeActionGuide key={guide.id} guide={guide} sourcesHref={g.sharedSources.length ? `#${sourcesId}` : undefined} />
                      ))}
                      {e.noCard && !e.noCard.sharedGuide && <CodeNoCardNote item={e.noCard} />}
                    </div>
                  ))}

                  {g.sharedSources.length > 0 && (
                    <section id={sourcesId} aria-labelledby={`${sourcesId}-heading`} className="scroll-mt-6 pt-9">
                      <h3 id={`${sourcesId}-heading`} className="text-xl font-bold">제품군별로 대조한 자료</h3>
                      <dl className="mt-3 border-t border-hair">
                        {g.sharedSources.map((source) => (
                          <div key={source.manualUrl} className="gap-x-6 border-b border-hair py-3 sm:grid sm:grid-cols-[10rem_minmax(0,1fr)]">
                            <dt className="font-bold">{displayActionModel(source.model)}</dt>
                            <dd className="text-sm"><a href={source.manualUrl} target="_blank" rel="noopener noreferrer">{source.manualLabel}</a></dd>
                          </div>
                        ))}
                      </dl>
                    </section>
                  )}
                </section>
              );
            })}
            <UnconfirmedCodesNote noCard={noCardCodes} />
            <p className="mt-6 lg:hidden"><a href="#code-list" className="inline-flex min-h-11 items-center font-bold">코드 목차로 돌아가기</a></p>
          </div>

          <ErrorCodeNextTools brand={brand} />
          <ErrorCodeEvidenceSection brandLabel={brandLabel} meta={editorial} />
          <p className="mt-8"><Link href="/error-codes" className="inline-flex min-h-11 items-center">전체 에러코드 목록</Link></p>
          <p className="lg:hidden"><a href="#code-list" className="inline-flex min-h-11 items-center">코드 목차로 돌아가기</a></p>
        </div>
      </div>
    </>
  );
}
