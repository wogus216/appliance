import type { NoCardCode } from '@/lib/data/error-codes/action-guides';

/**
 * 사용자가 할 조치를 확인하지 못한 코드의 목록.
 *
 * 2026-12-27: 코드별 바로가기는 허브 왼쪽 목차와 겹쳐서 뺐다. 예전 링크(#service-record)는 허브의
 * 코드 목록 전체를 감싼 상자가 받는다.
 */
export function UnconfirmedCodesNote({ noCard }: { noCard: NoCardCode[] }) {
  // 2026-10-29: 공용 안내에만 조치가 있는 코드(sharedGuide)는 「조치를 확인하지 못한 코드」로 묶지 않는다.
  // 그 코드의 해결 문단이 공용 안내의 조치를 싣고 있어 같은 페이지 안에서 말이 달라진다.
  const noAction = noCard.filter((item) => !item.sharedGuide);
  const sharedOnly = noCard.filter((item) => item.sharedGuide);
  if (!noAction.length && !sharedOnly.length) return null;
  return (
    <section aria-labelledby="unconfirmed-heading" className="mt-14">
      <h2 id="unconfirmed-heading" className="text-2xl font-bold">내 모델에 맞는지 더 확인할 코드</h2>
      {noAction.length > 0 && (
        <p className="mt-3">
          공식 자료에서 사용자 조치를 확인하지 못한 코드:{' '}
          <strong>{noAction.map((item) => item.scopeLabel ? `${item.code} (${item.scopeLabel})` : item.code).join(' · ')}</strong>.
          모델명과 표시를 공식 서비스에 알려 확인하세요.
        </p>
      )}
      {sharedOnly.length > 0 && (
        <p className="mt-3">
          모델명이 적힌 원문 없이 제조사 공용 안내에만 조치가 있는 코드: <strong>{sharedOnly.map((item) => item.code).join(' · ')}</strong>.
          내 모델에 맞는지는 모델명과 표시를 공식 서비스에 알려 확인하세요.
        </p>
      )}
    </section>
  );
}
