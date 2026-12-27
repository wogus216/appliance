'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MAIN_NAV, isCurrentNav } from '@/lib/nav';

export function MainNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="주 메뉴" className="hidden h-full items-stretch gap-8 text-base md:flex">
      {MAIN_NAV.map(({ href, label }) => {
        const current = isCurrentNav(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? (pathname === href ? 'page' : 'true') : undefined}
            className={`flex items-center border-y-4 border-transparent hover:underline hover:underline-offset-8 ${current ? 'border-b-ink font-bold' : ''}`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
