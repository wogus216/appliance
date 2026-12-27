import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_NAME, CONTACT_EMAIL } from '@/lib/constants';

export const metadata: Metadata = {
  title: '이용약관',
  description: `${SITE_NAME} 이용약관 — 정보 제공 목적, 정확성 비보장, 저작권, 책임의 한계 안내.`,
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">이용약관</h1>
      <p className="mt-3 text-sm text-gray-500">최종 업데이트 <time dateTime="2026-12-27">2026년 12월 27일</time></p>

      <div className="mt-8 space-y-8 text-gray-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900">1. 목적</h2>
          <p>
            본 약관은 {SITE_NAME}(이하 &lsquo;사이트&rsquo;)이 제공하는 가전 에러코드 안내, 표시 해설과 수리·관리 도구의
            이용 조건을 규정합니다. 사이트를 이용함으로써 본 약관에 동의한 것으로 봅니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900">2. 정보의 성격과 정확성</h2>
          <p>
            사이트가 제공하는 에러코드 안내와 도구의 계산 결과는 참고용이며 정확성·완전성·최신성을 보장하지 않습니다.
            수리·교체를 결정하기 전에 정확한 모델의 제조사 안내와 실제 견적의 조건을 확인하시기 바랍니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900">3. 책임의 한계</h2>
          <p>
            사이트는 제공된 정보를 신뢰하여 이용자가 내린 결정 및 그 결과에 대해 법적 책임을 지지
            않습니다. 에러코드 자가진단 등은 참고 정보이며, 실제 수리는 반드시 제조사 서비스센터
            또는 전문가를 통해 진행하시기 바랍니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900">4. 저작권</h2>
          <p>
            사이트가 직접 작성한 글과 도표에 대한 권리는 {SITE_NAME}에 있습니다.
            인용한 문서와 브랜드명·제품명에 대한 권리는 각 권리자에게 있습니다.
            권리 관련 문의는 아래 연락처로 접수해 주세요.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900">5. 외부 링크와 광고</h2>
          <p>
            사이트는 제조사 설명서와 고객지원 페이지 등 외부 자료를 링크합니다.
            외부 사이트의 내용과 이용 조건은 해당 사이트에서 확인해 주세요.
          </p>
          <p>
            일부 화면에 Google AdSense 광고 스크립트가 있습니다. 광고와 편집은 분리합니다. 수리비·관리 날짜
            계산 방식은{' '}
            <Link href="/methodology" className="text-blue-600 hover:underline">계산 방법</Link>에,
            편집과 광고를 어떻게 분리하는지는{' '}
            <Link href="/editorial-policy" className="text-blue-600 hover:underline">편집 원칙</Link>에
            공개되어 있습니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900">6. 이용자의 의무</h2>
          <p>
            이용자는 사이트를 이용하면서 다음 행위를 해서는 안 됩니다.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>사이트 콘텐츠를 무단으로 대량 복제·전재하거나 재배포하는 행위</li>
            <li>자동화된 수단으로 서비스 운영에 지장을 주는 수준의 트래픽을 유발하는 행위</li>
            <li>사이트의 정보를 사실과 다르게 편집해 제3자에게 제공하는 행위</li>
            <li>기타 관계 법령을 위반하거나 타인의 권리를 침해하는 행위</li>
          </ul>
          <p>
            사이트 콘텐츠의 인용은 출처를 밝히고 원문 링크를 함께 표기하는 범위에서 가능합니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900">7. 서비스의 변경·중단</h2>
          <p>
            사이트는 다루는 카테고리·제품 목록·페이지 구성을 사전 통지 없이 변경할 수 있습니다.
            근거가 확인되지 않은 정보는 예고 없이 내려갈 수 있으며, 이는 오류를 남겨 두지 않기
            위한 조치입니다. 기술적 사유로 서비스가 일시 중단될 수 있고, 이로 인한 이용자의
            손해에 대해 사이트는 고의 또는 중대한 과실이 없는 한 책임지지 않습니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900">8. 개인정보</h2>
          <p>
            사이트에는 회원가입 기능이 없습니다. 문의 메일의 처리, 브라우저 기록 보관과 방문 분석·광고에 사용하는 쿠키는{' '}
            <Link href="/privacy" className="text-blue-600 hover:underline">개인정보처리방침</Link>에
            따릅니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900">9. 준거법과 분쟁 해결</h2>
          <p>
            본 약관과 사이트 이용에는 대한민국 법을 적용합니다. 분쟁이 생긴 경우 먼저 아래
            연락처를 통한 협의로 해결하도록 노력하며, 협의가 이루어지지 않으면 민사소송법에
            따른 관할 법원에 제기합니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900">10. 약관의 개정과 문의</h2>
          <p>
            본 약관은 필요 시 개정될 수 있으며, 개정된 약관은 이 페이지에 게시한 시점부터
            적용됩니다. 개정 시에는 이 페이지 상단의 최종 업데이트 날짜를 함께 갱신합니다.
            약관 관련 문의는{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-600 hover:underline">
              {CONTACT_EMAIL}
            </a>
            로 연락해 주세요. 접수·처리 절차는{' '}
            <Link href="/contact" className="text-blue-600 hover:underline">문의</Link> 페이지에
            안내되어 있습니다.
          </p>
        </section>
      </div>
    </div>
  );
}
