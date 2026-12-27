import type { Metadata } from 'next';
import Link from 'next/link';
import { CONSUMER_STANDARD_NOTICE } from '@/lib/data/consumer-standards';

export const metadata: Metadata = {
  title: '계산 방법',
  description: '표시값과 수리 견적, 관리 날짜와 보증 기간을 계산하는 방법과 기록 보관 방식을 설명합니다.',
  alternates: { canonical: '/methodology' },
};

export default function MethodologyPage() {
  return (
    <div className="mx-auto max-w-[720px] space-y-12 px-5 py-12">
      <header>
        <h1 className="text-[34px] leading-tight font-bold md:text-5xl">계산 방법</h1>
        <p className="mt-4">제조사나 고시가 밝힌 값과 사용자가 입력한 값, 살림랩이 계산한 값을 구분합니다. 각 글과 도구에 계산 조건과 근거를 함께 적습니다.</p>
      </header>
      <section className="space-y-3">
        <h2 className="text-2xl font-bold">표시값으로 계산할 때</h2>
        <p>예를 들어 위닉스 DN2 설명서에는 하루 제습량이 16L, 물통 만수량이 4.5L로 나옵니다. 빈 통에 일정한 속도로 물이 모인다고 가정하면 처음 가득 차기까지 걸리는 시간을 구할 수 있습니다.</p>
        <p className="font-bold">4.5L ÷ 16L × 24시간 = 6시간 45분</p>
        <p>온도와 습도에 따라 실제 시간은 달라집니다. <Link href="/blog/dehumidifier-liters-measurement">제습량과 물통 용량 해설</Link>에서 시험 조건과 설명서 원문을 볼 수 있습니다.</p>
      </section>
      <section id="repair-replace" className="space-y-3">
        <h2 className="text-2xl font-bold">수리·교체 비교</h2>
        <p>교체 비용은 제품 가격에 입력한 설치·철거·배송 비용을 더한 값입니다. 여기서 수리 견적을 빼 두 금액의 차이를 구합니다.</p>
        <p>양쪽 총액에 어떤 비용이 들어갔는지 확인해야 전체 비용을 비교할 수 있습니다. 확인하지 않은 비용이 있으면 부분 비교로 표시하고 다음에 물어볼 항목을 보여 줍니다.</p>
        <Link className="inline-block" href="/tools/repair-replace#tool-guide">수리·교체 비교 계산 예시 보기</Link>
      </section>
      <section id="care-plan" className="space-y-3">
        <h2 className="text-2xl font-bold">관리 일정</h2>
        <p>마지막 관리일에 설명서의 주기를 더해 다음 확인일을 구합니다. 일 단위는 달력 날짜로 더합니다. 개월 단위는 같은 날짜가 없는 달에 그달 마지막 날로 맞춥니다.</p>
        <p>자동 계산을 지원하지 않는 항목은 다음 날짜를 직접 정합니다. 사용 환경에 따라 관리 시점은 달라질 수 있습니다. 계산한 날짜로 제품 상태를 진단하거나 고장 예방을 보장할 수 없습니다.</p>
        <p>달력 파일에는 내보낸 시점의 일정이 담깁니다. 이후 변경 사항은 자동으로 동기화되지 않으며 살림랩에서 알림을 보내지 않습니다.</p>
        <Link className="inline-block" href="/tools/care-plan">관리 일정표 열기</Link>
      </section>
      <section id="household-care" className="space-y-3">
        <h2 className="text-2xl font-bold">구입·보증·수리 기록</h2>
        <p>품질보증기간과 부품보유기간은 품목별 기간과 시작일 규칙에 따라 계산합니다. 품목 구분과 구입일, 인도일, 제조일, 보증서 조건을 확인하세요. 수첩에 나온 날짜만으로 무상수리 여부나 법적 책임을 판단할 수 없습니다.</p>
        <p>근거는 {CONSUMER_STANDARD_NOTICE.notice} <a href={CONSUMER_STANDARD_NOTICE.table3Url}>소비자분쟁해결기준 [별표 Ⅲ]</a>입니다. 원자료 확인일은 {CONSUMER_STANDARD_NOTICE.checkedAt}입니다. 기간과 시작일에 관한 설명은 수첩 아래에 있습니다.</p>
        <Link className="inline-block" href="/tools/household-care">가전 수첩 열기</Link>
      </section>
      <section id="storage" className="space-y-3">
        <h2 className="text-2xl font-bold">입력과 보관</h2>
        <p>입력값은 제조사나 상담처에 전송되지 않습니다. 수첩은 이 브라우저의 localStorage에 저장되며 다른 브라우저나 기기와 공유되지 않습니다. 브라우저 데이터를 지우면 사라질 수 있으니 중요한 기록은 JSON 파일로 내보내세요.</p>
        <p>파일을 불러올 때는 형식과 지원 모델을 확인합니다. 기록에 남긴 날짜와 원자료를 확인한 날짜는 구분합니다.</p>
        <p><Link href="/tools#value-kinds">값 종류 표시의 뜻</Link> · <Link href="/privacy">개인정보처리방침</Link> · <Link href="/editorial-policy">편집 원칙</Link></p>
      </section>
    </div>
  );
}
