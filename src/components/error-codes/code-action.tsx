import Link from 'next/link';
import { displayActionModel, getStaticActionPlan, type ErrorActionGuide, type ErrorActionModel } from '@/lib/error-action';
import { hubActionAnchor, NO_CARD_DEFAULT_NOTE, type NoCardCode } from '@/lib/data/error-codes/action-guides';
import { ActionRecordDisclosure } from './action-record-disclosure';

/** 같은 설명서를 공유하는 모델은 근거를 한 번만 적는다 */
export function uniqueSources(models: ErrorActionModel[]) {
  const seen = new Map<string, ErrorActionModel>();
  for (const model of models) {
    const key = `${model.manualUrl}|${model.manualLabel}`;
    if (!seen.has(key)) seen.set(key, model);
  }
  return [...seen.values()];
}

/**
 * 상담 기록 폼에 넘기는 값. 근거 표시와 허브 범위는 빼서 클라이언트 페이로드를 줄인다.
 * 위험 종류와 멈춤 조건은 폼의 결과·복사 기록에도 필요하므로 뺄 수 없다.
 */
function toRecordGuide(guide: ErrorActionGuide): ErrorActionGuide {
  return {
    id: guide.id,
    brand: guide.brand,
    category: guide.category,
    code: guide.code,
    href: guide.href,
    version: guide.version,
    models: guide.models,
    modelKind: guide.modelKind,
    serviceUrl: guide.serviceUrl,
    observationHint: guide.observationHint,
    anchor: guide.anchor,
    action: guide.action,
    hazard: guide.hazard,
    gasAlarm: guide.gasAlarm,
    stopConditions: guide.stopConditions,
  };
}

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** 본문 옆 근거. 좁은 화면에서는 본문 아래로 내려간다. */
function SourceNote({ children }: { children: React.ReactNode }) {
  return <div className="mt-5 border-t border-hair pt-3 text-sm break-words text-sub lg:mt-0 lg:border-t-0 lg:pt-0">{children}</div>;
}

/**
 * 허브 코드 항목 안의 행동 안내.
 *
 * 2026-10-29: 코드를 찾은 자리에서 다음 행동·사용 중지 조건·적용 범위를 바로 보게 했다. 이 블록은
 * 서버에서 정적 HTML로 나가며(크롤러가 읽는 본문), 상담 기록 폼은 펼칠 때만 그린다.
 * 상세 안내 페이지가 있는 카드(쿠쿠 E4·하이얼 F25)는 폼을 그 페이지에 두고 여기서는 링크만 건다.
 *
 * 2026-12-27: 보일러는 제품군마다 자료 하나를 여러 코드가 함께 써서 같은 긴 출처 이름이 코드마다 되풀이됐다.
 * sourcesHref를 주면 여기서는 제품군 이름만 원문으로 잇고, 자료의 정식 이름과 쪽수는 그 절에 한 번만 적는다.
 */
export function CodeActionGuide({ guide, sourcesHref }: { guide: ErrorActionGuide; sourcesHref?: string }) {
  const anchor = hubActionAnchor(guide);
  const plan = getStaticActionPlan(guide);
  const unit = guide.modelKind === 'product-line' ? '제품군' : '모델';
  const sources = uniqueSources(guide.models);
  const faqs = [...new Set(guide.models.flatMap((m) => (m.faqUrl ? [m.faqUrl] : [])))];
  const urgent = Boolean(guide.hazard) && guide.action.type === 'contact';

  return (
    <section id={anchor} aria-labelledby={`${anchor}-title`} className="mt-5 grid scroll-mt-6 gap-x-10 lg:grid-cols-[minmax(0,1fr)_200px]">
      <div>
        <h4 id={`${anchor}-title`} className={urgent ? 'inline-block bg-stop px-3.5 py-1.5 text-lg leading-snug font-bold text-white' : 'text-lg leading-snug font-bold'}>{plan.title}</h4>
        <p className="mt-2 break-words">
          <span className="font-bold">적용 {unit}</span> {guide.models.map((m) => displayActionModel(m.model)).join(' · ')}
        </p>

        {guide.stopConditions && guide.stopConditions.length > 0 && (
          <div className="mt-4 border border-stop px-4 pt-3 pb-3.5">
            <p className="font-bold text-stop">이럴 때는 멈추고 서비스에 연락</p>
            <ul className="mt-1 list-[square] space-y-1 pl-5 marker:text-stop">
              {guide.stopConditions.map((stop) => <li key={stop}>{stop}</li>)}
            </ul>
          </div>
        )}

        {guide.hubNote && (
          <p className="mt-4">
            {guide.hubNote.text}
            {guide.hubNote.sourceUrl && <> <a href={guide.hubNote.sourceUrl} {...external}>제조사 공용 FAQ</a></>}
          </p>
        )}
        <p className="mt-5 font-bold">{guide.action.type === 'contact' ? '할 일' : '확인 순서'}</p>
        <ol className="mt-1 list-decimal space-y-2 pl-6">
          {plan.steps.map((step) => <li key={step} className="pl-1">{step}</li>)}
        </ol>

        {guide.anchor ? (
          <ActionRecordDisclosure guide={toRecordGuide(guide)} />
        ) : (
          <Link href={`${guide.href}#action-card`} className="mt-4 inline-flex min-h-11 items-center font-bold">상담 기록은 상세 안내에서 만들기</Link>
        )}
      </div>

      <SourceNote>
        <p className="font-bold text-ink">대조한 원문</p>
        <ul className="mt-1 space-y-1">
          {sourcesHref
            ? guide.models.map((model) => <li key={model.model}><a href={model.manualUrl} {...external}>{displayActionModel(model.model)}</a></li>)
            : sources.map((source) => <li key={source.manualUrl + source.manualLabel}><a href={source.manualUrl} {...external}>{source.manualLabel}</a></li>)}
          {faqs.map((faq) => <li key={faq}><a href={faq} {...external}>제조사 서비스 FAQ 원문</a></li>)}
        </ul>
        <p className="mt-2">{guide.models[0].checkedAt} 확인{sourcesHref && <>. <a href={sourcesHref}>자료 이름과 쪽수</a></>}</p>
      </SourceNote>
    </section>
  );
}

/**
 * 카드 없이 짧은 안내만 붙는 코드. 공식 자료에서 사용자 조치를 확인하지 못했거나, 모델을 적지 않은 공용 안내에만
 * 조치가 있는 코드(sharedGuide — 안내가 해결 문단의 출처 범위를 밝힌다). 내부 판정 사유 대신 짧은 안내만 싣는다
 */
export function CodeNoCardNote({ item }: { item: NoCardCode }) {
  return (
    <div className="mt-5 bg-steel px-4 py-3.5">
      <p className="font-bold">{item.sharedGuide ? '공용 안내의 적용 범위' : '공식 서비스에 먼저 확인하세요'}</p>
      <p className="mt-1">{item.note ?? NO_CARD_DEFAULT_NOTE}</p>
      {item.scopeHref && <p className="mt-1"><a href={item.scopeHref}>모델 설명서와 공용 안내 대조 보기</a></p>}
      <p className="mt-2 text-sm text-sub">공식 자료 {item.checkedAt} 확인. <a href={item.serviceUrl} {...external}>공식 서비스 안내</a></p>
    </div>
  );
}
