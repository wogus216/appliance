import Link from 'next/link';
import { SITE_NAME } from '@/lib/constants';
import { MainNav } from '@/components/main-nav';
import { MobileNav } from '@/components/mobile-nav';

export function Header() {
  return (
    <header className="relative z-50 border-b border-hair bg-white">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-5 md:h-18">
        <Link href="/" aria-label={`${SITE_NAME} 홈`} className="rounded-[5px] bg-ink px-3 pt-2 pb-2.5 text-xl leading-none font-bold tracking-tight text-lit">
          {SITE_NAME}
        </Link>
        <MainNav />
        <MobileNav />
      </div>
    </header>
  );
}
