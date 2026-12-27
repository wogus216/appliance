import Link from 'next/link';
import type { ErrorCodeDirectoryGroup, ResolvedPopularCode } from '@/lib/error-codes';
import { ApplianceIcon } from '@/components/display';

/**
 * 홈의 제품군·코드 목록.
 *
 * 서버 컴포넌트로 둔다. 링크 전부가 정적 HTML 원문에 실려야 한다. 클라이언트 필터 안에
 * 넣으면 정적 export에서 스켈레톤만 남는다(2026-08-13 홈 스펙에서 겪었다).
 */
export function ErrorCodeFinder({
  directory,
  popular,
}: {
  directory: ErrorCodeDirectoryGroup[];
  popular: ResolvedPopularCode[];
}) {
  return (
    <>
      <section aria-labelledby="error-code-finder">
        <h2 id="error-code-finder" className="text-2xl font-bold">제품군으로 찾기</h2>
        <ul className="mt-3 border-t border-hair">
          {directory.map((g) => (
            <li key={g.category} className="grid grid-cols-[2rem_6.2rem_minmax(0,1fr)] items-center gap-x-3 border-b border-hair py-1.5">
              <ApplianceIcon category={g.category} />
              <span className="font-bold">{g.category}</span>
              <span className="flex flex-wrap gap-x-5">
                {g.brands.map((b) => (
                  <Link key={b.brand} href={b.href} aria-label={`${b.label} ${g.category} 에러코드`} className="inline-flex min-h-11 items-center">{b.label}</Link>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {popular.length > 0 && (
        <section aria-labelledby="popular-codes" className="mt-12">
          <h2 id="popular-codes" className="text-2xl font-bold">코드로 바로 가기</h2>
          {/* 고른 기준은 src/lib/data/error-codes/popular.ts의 측정 사양에 있다. 화면에는 싣지 않는다(DECISIONS D5). */}
          <ul className="mt-3 border-t border-hair">
            {popular.map((p) => (
              <li key={`${p.brand}-${p.category}-${p.code}`} className="border-b border-hair">
                <Link href={p.href} className="grid min-h-11 grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-3 py-2.5 no-underline hover:underline">
                  <strong>{p.code}</strong>
                  <span>{p.label} {p.category}, {p.description.split(' — ')[0]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
