import type { ReactNode } from 'react';

/**
 * 제조사 문서·정부 고시에 적힌 말과 값을 글자 그대로 옮긴 부분.
 *
 * 요약하거나 풀어 쓴 말, 살림랩이 계산한 값에는 쓰지 않는다. 원문과 한 글자라도 다르거나
 * 근거 기록(research/evidence)에서 원문을 확인하지 못했으면 표시하지 않는다.
 */
export function SourceMark({ children, block = false }: { children: ReactNode; block?: boolean }) {
  return <mark className={block ? 'inline-block px-[0.1em] pt-[0.06em] pb-[0.1em] leading-none' : undefined}>{children}</mark>;
}

/** 노란 표시의 뜻. 노란 표시가 있는 문서마다 한 번 둔다. */
export function SourceMarkNote({ children }: { children?: ReactNode }) {
  return <p className="text-sm"><SourceMark>노란 표시</SourceMark>는 제조사 문서나 고시에 적힌 말을 그대로 옮긴 부분입니다. {children}</p>;
}
