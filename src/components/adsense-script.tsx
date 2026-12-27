import { ADSENSE_CLIENT_ID } from '@/lib/constants';

/**
 * 홈, 에러코드 화면(모음·브랜드 허브·상세), 글 목록과 글에서 렌더한다.
 * 정책·소개·문의·도구·404에는 넣지 않는다(adsense.test.ts가 목록을 고정한다). 사이트 소유권 확인에는 루트 메타태그와 ads.txt를 쓴다.
 * 자동 광고의 페이지 제외 설정은 AdSense 계정에서 관리한다.
 */
export function AdSenseScript() {
  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
      crossOrigin="anonymous"
    />
  );
}
