import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import TermsPage from '@/app/terms/page';
import ContactPage from '@/app/contact/page';
import AboutPage from '@/app/about/page';
import EditorialPolicyPage from '@/app/editorial-policy/page';
import MethodologyPage from '@/app/methodology/page';
import { SITE_AUTHOR } from '@/lib/constants';

const about = renderToStaticMarkup(createElement(AboutPage));
const editorial = renderToStaticMarkup(createElement(EditorialPolicyPage));
const methodology = renderToStaticMarkup(createElement(MethodologyPage));

describe('운영 안내의 사실·보관·광고 경계', () => {
  it.each([about, editorial, methodology])('심사 상태나 자체 검사 문구와 광고 스크립트를 싣지 않는다', (html) => {
    expect(html).not.toMatch(/승인 전|출처 수·글자 수·테스트 통과|품질 판정|adsbygoogle/);
  });
  it.each([about, editorial])('광고 스크립트의 범위와 편집 독립성을 밝힌다', (html) => {
    expect(html).toContain('일부 화면에 Google AdSense 광고 스크립트');
    expect(html).toContain('광고와 편집은 분리');
    expect(html).toContain('생성형 AI');
  });
  it('제품군을 대조한 예와 근거로 연결한다', () => {
    expect(about).toContain('/blog/kiturami-codes-by-product');
    for (const fact of ['98', '거꾸로IN', '물 부족', '과열 안전장치', '지진감지']) expect(about).toContain(fact);
  });
  it('운영자의 실제 배경과 자료 사용 범위를 보존한다', () => {
    expect(about).toContain(SITE_AUTHOR);
    for (const fact of ['필명', '개발자', '가전 관련 자격증', '계측기로 측정한 적도 없습니다', '업계 경력은 없습니다', '직접 써 본 적은 없고', '제조사나 공인 서비스센터가 아닙니다']) expect(about).toContain(fact);
    expect(about).toContain('id="operator"');
    expect(about).toContain('id="corrections"');
  });
  it('정정 기록에서 E1의 추가 적용 모델과 F3 전원 조작 순서를 밝힌다', () => {
    expect(about).toContain('DWA2900·2910·2920·2930에서도 E1이 급수 표시');
    expect(about).toContain('전원을 끄고 플러그를 뽑은 뒤 중간밸브');
    expect(about).not.toMatch(/2820 전용 코드|전원·플러그를 끄고/);
  });
  it('문의 메일 처리와 실제 광고 범위를 밝힌다', () => {
    const terms = renderToStaticMarkup(createElement(TermsPage));
    const contact = renderToStaticMarkup(createElement(ContactPage));
    expect(contact).toContain('발신 주소와 메일 내용을 확인합니다');
    expect(contact).not.toMatch(/직접 수집하지 않습니다|평가·순위/);
    expect(terms).toContain('Google AdSense');
    expect(terms).not.toMatch(/제휴|제품 이미지/);
    for (const html of [terms, contact]) expect(html).toContain('href="/privacy"');
  });
  it('공식 자료의 적용 모델과 사용자 조치 경계를 안내한다', () => {
    for (const fact of ['정확한 모델 설명서', '근거 없는 분해', '공통 안내', '서비스 점검', '반복 초기화', '접수 버튼처럼 꾸미지 않습니다']) expect(editorial).toContain(fact);
  });
  it('살아 있는 도구의 계산과 원문만 안내한다', () => {
    for (const slug of ['repair-replace#tool-guide', 'care-plan', 'household-care']) expect(methodology).toContain(`href="/tools/${slug}"`);
    expect(methodology).toContain('4.5L ÷ 16L × 24시간 = 6시간 45분');
    expect(methodology).toContain('무상수리 여부나 법적 책임을 판단할 수 없습니다');
    expect(methodology).toContain('자동으로 동기화되지 않으며');
    expect(methodology).toContain('입력한 설치·철거·배송 비용을 더한 값');
    expect(methodology).toContain('www.law.go.kr');
    expect(methodology).toContain('localStorage');
    expect(methodology).toContain('JSON');
  });
  it('안내 문서에서 퇴역 URL로 보내지 않는다', () => {
    for (const html of [about, editorial, methodology]) {
      expect(html).not.toMatch(/href="\/(?:products|brand|category|compare|materials)(?:\/|"|#)/);
      expect(html).not.toMatch(/href="\/tools\/(?:home-energy|install-check|water-purifier-cost|fridge-fit|dishwasher-fit)/);
    }
  });
});
