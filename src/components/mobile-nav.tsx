'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MAIN_NAV, isCurrentNav } from '@/lib/nav';

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);
  return (
    <div className="md:hidden">
      <button type="button" aria-label={open ? '메뉴 닫기' : '메뉴 열기'} aria-controls="mobile-menu" aria-expanded={open} onClick={() => setOpen(!open)} className="-mr-2 flex min-h-11 min-w-11 items-center justify-center px-2 font-bold">
        {open ? '닫기' : '메뉴'}
      </button>
      {open && (
        <nav id="mobile-menu" aria-label="모바일 메뉴" className="absolute inset-x-0 top-full border-y border-ink bg-white px-5 py-2">
          {MAIN_NAV.map(({ href, label }) => {
            const current = isCurrentNav(pathname, href);
            return (
              <Link key={href} href={href} aria-current={current ? (pathname === href ? 'page' : 'true') : undefined} onClick={() => setOpen(false)} className={`flex min-h-12 items-center border-b border-hair last:border-b-0 ${current ? 'font-bold' : ''}`}>
                {label}
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}
