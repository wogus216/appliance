import Link from 'next/link';
import type { SourceRef } from '@/types/source';
import { AuthorName } from '@/components/author-name';

/**
 * "이 문서의 근거" 블록 — 에러코드 허브와 카테고리 가이드가 함께 쓴다.
 *
 * 제품 상세의 `EditorialMetaSection`과 자리·모양은 같지만 성격이 다르다. 제품 쪽은
 * "이 제품의 사양을 어디서 봤는가"이고, 여기는 "이 서술을 무엇과 대조했는가"다.
 * 후자에서는 근거가 **덮지 못하는 범위**를 밝히는 문장(`covers`)이 출처 목록만큼
 * 중요해서 별도 필드로 받는다.
 *
 * 근거가 없으면 빈 블록을 만들지 않고 `fallback`을 그대로 보여 준다 — 빈 껍데기를
 * 채우는 순간 근거 표시가 신호로서 무의미해진다(editorial.ts의 원칙과 같다).
 */
export function EvidenceBlock({
  heading = '이 문서의 근거',
  reviewedBy,
  checkedAt,
  covers,
  sources,
  fallback,
  footnote,
}: {
  heading?: string;
  reviewedBy?: string;
  checkedAt?: string;
  covers?: string;
  sources?: SourceRef[];
  /** 출처가 없을 때 대신 보여 줄 고지 */
  fallback?: React.ReactNode;
  /** 블록 맨 아래 주의문 — 한 문장. 없으면 편집 원칙 링크만 남는다 */
  footnote?: React.ReactNode;
}) {
  const hasSources = !!sources?.length;

  return (
    <section aria-labelledby="evidence-heading" className="mt-14">
      <h2 id="evidence-heading" className="text-2xl font-bold">{heading}</h2>
      {hasSources ? (
        <>
          {covers && <p className="mt-3 max-w-[680px]">{covers}</p>}
          <h3 className="mt-5 font-bold">대조한 자료</h3>
          <ul className="mt-1 border-t border-hair text-sm">
            {sources!.map((s) => (
              <li key={s.url} className="border-b border-hair py-2.5">
                <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}<span className="sr-only"> (새 창)</span></a>
                {s.publisher && <span className="text-sub"> {s.publisher}</span>}
              </li>
            ))}
          </ul>
          {(reviewedBy || checkedAt) && (
            <p className="mt-3 text-sm">
              {reviewedBy && <>작성 <AuthorName name={reviewedBy} /></>}
              {reviewedBy && checkedAt && ', '}
              {checkedAt && <>최종 확인 <time dateTime={checkedAt}>{checkedAt}</time></>}
            </p>
          )}
        </>
      ) : (
        <div className="mt-3 space-y-2">{fallback}</div>
      )}
      {/* 2026-10-09 4차: 가이드 12편·허브 8곳·상세 3곳에 같은 꼬리말이 붙는다는 지적. 주의문은 한 문장까지,
          나머지는 편집 원칙 링크 한 줄 */}
      <p className="mt-3 text-sm">{footnote ? <>{footnote} </> : null}출처를 고르는 원칙은 <Link href="/editorial-policy">편집 원칙</Link>에 있습니다.</p>
    </section>
  );
}
