import Link from 'next/link';
import { SITE_NAME } from '@/lib/constants';

const LINKS = [
  ['/error-codes', '에러코드 찾기'], ['/blog', '표시 해설'], ['/tools', '수리·관리 도구'], ['/about', '소개'],
  ['/editorial-policy', '편집 원칙'], ['/methodology', '계산 방법'],
  ['/contact', '문의'], ['/privacy', '개인정보처리방침'], ['/terms', '이용약관'],
];

export function Footer() {
  return (
    <footer className="mt-20 bg-ink py-11 text-[#d5d9de] [&_:focus-visible]:outline-lit">
      <div className="mx-auto max-w-[1160px] px-5 text-sm">
        <p className="text-xl font-bold text-lit">{SITE_NAME}</p>
        <p className="mt-3 max-w-2xl">제품의 정확한 설명서와 제조사 안내를 먼저 확인하세요. 고장 원인이나 수리 필요 여부를 확정하는 서비스가 아닙니다.</p>
        <nav aria-label="사이트 안내" className="mt-5 flex flex-wrap gap-x-6">
          {LINKS.map(([href, label]) => <Link key={href} href={href} className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:decoration-2">{label}</Link>)}
        </nav>
        <p className="mt-4 text-xs">&copy; {new Date().getFullYear()} {SITE_NAME}</p>
      </div>
    </footer>
  );
}
