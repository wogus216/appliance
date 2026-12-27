import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_AUTHOR, CONTACT_EMAIL } from '@/lib/constants';

export const metadata: Metadata = {
  title: '편집 원칙',
  description: '가전 코드와 표시값의 출처, 적용 범위, 오류 정정과 광고에 관한 편집 원칙입니다.',
  alternates: { canonical: '/editorial-policy' },
};

export default function EditorialPolicyPage() {
  return (
    <div className="mx-auto max-w-[720px] space-y-12 px-5 py-12">
      <h1 className="text-[34px] leading-tight font-bold md:text-5xl">편집 원칙</h1>
      <section className="space-y-3">
        <h2 className="text-2xl font-bold">출처와 적용 모델</h2>
        <p>코드의 뜻은 제조사 설명서와 공식 서비스 자료에서 찾습니다. 공통 안내와 정확한 모델 설명서의 적용 범위를 구분합니다. 다른 모델의 조치를 확인 없이 옮기지 않습니다.</p>
        <p>제품에 적힌 숫자는 사양표와 정부 고시에서 단위와 시험 조건을 확인합니다. 자료마다 값이 다르면 출처별로 적고, 차이가 난 이유를 확인하지 못한 경우에는 그 한계를 밝힙니다.</p>
        <p>원문 링크를 남기고, 제조사 문서나 고시에서 그대로 옮긴 말과 값에만 노란 표시를 씁니다. 자료 확인일은 원문을 읽은 날입니다.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-2xl font-bold">직접 확인할 수 있는 범위</h2>
        <p>공식 자료에서 사용자가 확인할 수 있는 일과 서비스 점검이 필요한 일을 나눕니다. 가스·누수·과열·전기 관련 표시에서 근거 없는 분해나 우회, 반복 초기화를 안내하지 않습니다. 살림랩이 정한 중단 기준은 따로 밝힙니다.</p>
        <p>코드만 보고 고장 난 부품이나 수리비를 확정하지 않습니다. 안내가 엇갈리면 정확한 모델 설명서를 우선하고, 적용 범위가 불분명하면 제조사에 확인하세요.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-2xl font-bold">작성과 검수</h2>
        <p><Link href="/about#operator">{SITE_AUTHOR}</Link> 한 사람이 글을 쓰고 검수합니다. 자료 검색과 초안 작성, 원문 대조에 생성형 AI를 함께 씁니다. AI가 쓴 문장에도 같은 출처 기준을 적용합니다.</p>
        <p>구매자 후기를 지어내거나 제품에 점수나 별점을 매기지 않습니다.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-2xl font-bold">계산과 기록</h2>
        <p>자료에 적힌 값과 살림랩이 계산한 값을 구분하고 계산에 쓴 가정을 밝힙니다. 수리 견적과 교체 비용을 비교할 때는 모르는 비용을 따로 표시합니다. 가격만으로 수리나 교체를 추천하지 않습니다.</p>
        <p>관리 주기는 설명서에서 확인한 항목에만 적용합니다. 사용자가 직접 정한 날짜는 따로 표시합니다. 계산식과 보관 방식은 <Link href="/methodology">계산 방법</Link>에서 볼 수 있습니다.</p>
      </section>
      <section id="commerce" className="space-y-3">
        <h2 className="text-2xl font-bold">광고와 편집</h2>
        <p>일부 화면에 Google AdSense 광고 스크립트가 있습니다. 광고와 편집은 분리합니다. 광고 여부에 따라 코드의 뜻이나 위험 안내, 조치, 정정 내용을 바꾸지 않습니다.</p>
        <p>광고를 공식 고객센터나 수리 접수 버튼처럼 꾸미지 않습니다.</p>
      </section>
      <section id="corrections" className="space-y-3">
        <h2 className="text-2xl font-bold">정정과 문의</h2>
        <p>오류를 확인하면 바로잡고, 판단에 영향을 주는 변경은 <Link href="/about#corrections">고친 기록</Link>에 남깁니다. 문서를 편집한 날과 원자료를 확인한 날은 구분합니다.</p>
        <p>페이지 주소와 정확한 모델명, 공식 원문을 <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>로 보내 주세요. 접수 범위는 <Link href="/contact">문의 안내</Link>에서 확인할 수 있습니다.</p>
      </section>
    </div>
  );
}
