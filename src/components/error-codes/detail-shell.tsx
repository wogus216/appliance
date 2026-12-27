import type { ReactNode } from 'react';
import Link from 'next/link';
import { Breadcrumb } from '@/components/breadcrumb';
import { SegmentDisplay } from '@/components/display';

type Props = {
  brandLabel: string;
  brandHref: string;
  code: string;
  title: string;
  intro: ReactNode;
  /** 본문 절로 가는 차례 */
  toc: { href: string; label: string }[];
  /** 차례와 본문 앞에 온 폭으로 놓는 것 */
  lead?: ReactNode;
  children: ReactNode;
};

/** 코드 하나를 다루는 상세 안내 3쪽의 틀. 본문은 허브와 같은 왼쪽 차례 + 읽기 열로 놓는다. */
export function ErrorCodeDetailShell({ brandLabel, brandHref, code, title, intro, toc, lead, children }: Props) {
  return (
    <div className="mx-auto max-w-[1160px] px-5 pt-4">
      <Breadcrumb items={[{ label: '에러코드', href: '/error-codes' }, { label: brandLabel, href: brandHref }, { label: code }]} />
      <header className="mt-3 flex flex-col gap-x-14 gap-y-5 md:flex-row md:items-start">
        <div className="max-w-[760px] flex-1">
          <h1 className="text-[1.9rem] leading-[1.3] font-bold md:text-[2.5rem]">{title}</h1>
          <div className="mt-4 space-y-3">{intro}</div>
        </div>
        {!lead && <div className="order-first shrink-0 md:order-none md:pt-2"><SegmentDisplay text={code} size="lg" /></div>}
      </header>
      {lead}
      <div className="mt-10 grid gap-x-14 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label="이 안내의 차례" className="mb-10 lg:sticky lg:top-6 lg:mb-0 lg:self-start">
          <p className="border-b-2 border-ink pb-2 font-bold">차례</p>
          <ul>{toc.map((item) => <li key={item.href} className="border-b border-hair"><a href={item.href} className="flex min-h-11 items-center py-2 leading-snug no-underline hover:underline">{item.label}</a></li>)}</ul>
        </nav>
        <article className="max-w-[720px] min-w-0 space-y-12 [&_h2]:scroll-mt-6">
          {children}
          <p><Link href={brandHref} className="inline-flex min-h-11 items-center">{brandLabel} 에러코드 목록</Link></p>
        </article>
      </div>
    </div>
  );
}
