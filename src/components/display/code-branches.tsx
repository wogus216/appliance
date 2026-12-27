import type { ReactNode } from 'react';

/**
 * 표시 하나가 제품마다 다른 뜻으로 갈라지는 모양. 표시창(검은 면) 오른쪽이나 바로 아래에 붙여 쓴다.
 * 넓은 화면은 왼쪽 표시창에서, 좁은 화면은 위 표시창에서 선이 들어온다. 선은 장식이라 낭독하지 않는다.
 */
export function CodeBranches({ heading, headingId, children }: { heading: ReactNode; headingId?: string; children: ReactNode }) {
  return (
    <>
      <div className="relative pt-6 pl-8 lg:pt-0 lg:pl-9">
        <span aria-hidden="true" className="absolute top-0 left-0 h-full w-0.5 bg-ink lg:top-5 lg:h-[calc(100%-1.25rem)]" />
        <span aria-hidden="true" className="absolute top-5 -left-9 hidden h-0.5 w-9 bg-ink lg:block" />
        <h2 id={headingId} className="scroll-mt-6 text-[1.45rem] leading-snug font-bold md:text-[1.7rem]">{heading}</h2>
      </div>
      <ul>{children}</ul>
    </>
  );
}

export function CodeBranch({ scope, children }: { scope: ReactNode; children: ReactNode }) {
  return (
    <li className="group/branch relative pt-5 pl-8 lg:pl-9">
      <span aria-hidden="true" className="absolute top-0 left-0 h-full w-0.5 bg-ink group-last/branch:h-9" />
      <span aria-hidden="true" className="absolute top-9 left-0 h-0.5 w-5 bg-ink lg:w-6" />
      <h3 className="text-lg font-bold">{scope}</h3>
      {children}
    </li>
  );
}
