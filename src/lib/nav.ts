/** 머리말·모바일 메뉴가 함께 쓰는 주 메뉴. 순서와 이름을 한곳에서 정한다. */
export const MAIN_NAV = [
  { href: '/error-codes', label: '에러코드 찾기' },
  { href: '/blog', label: '표시 해설' },
  { href: '/tools', label: '수리·관리 도구' },
  { href: '/about', label: '소개' },
] as const;

/** 하위 문서에 있어도 그 문서가 속한 메뉴를 현재 위치로 본다. */
export function isCurrentNav(pathname: string | null, href: string): boolean {
  return pathname === href || Boolean(pathname?.startsWith(`${href}/`));
}
