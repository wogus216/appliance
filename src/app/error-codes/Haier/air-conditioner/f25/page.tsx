import type { Metadata } from 'next';
import { AdSenseScript } from '@/components/adsense-script';
import { EvidenceBlock } from '@/components/evidence-block';
import { ERROR_CODE_SCOPE_NOTE } from '@/components/error-codes/evidence-section';
import { SITE_AUTHOR } from '@/lib/constants';
import { buildOpenGraph } from '@/lib/metadata';
import { ErrorActionCard } from '@/components/error-codes/action-card';
import { ErrorCodeDetailShell } from '@/components/error-codes/detail-shell';
import { ErrorCodeNextTools } from '@/components/error-codes/next-tools';
import { HAIER_F25_ACTION_GUIDE } from '@/lib/data/error-codes/action-guides';

const PATH = '/error-codes/Haier/air-conditioner/f25';
const TITLE = '하이얼 CTH06QBW·CTH10QBW 에어컨 F25 확인 순서';
const DESCRIPTION =
  '국내 CTH06QBW·CTH10QBW 설명서의 F25 안내와 해외 하이얼 FAQ의 차이를 대조했습니다. 외기 온도, 재시작, 서비스 요청 기준을 확인하세요.';

const manual06 =
  'https://www.haier.co.kr/include/download.asp?file_name=HSU06_Series__CTH06_Series_%EC%82%AC%EC%9A%A9%EC%84%A4%EB%AA%85%EC%84%9C_20240221.pdf&file_full_name=00000002312024000262_file1.pdf&folder=0000000231';
const manual10 =
  'https://www.haier.co.kr/include/download.asp?file_name=HSU10Q_Series__CTH10Q_Series_%EC%82%AC%EC%9A%A9%EC%84%A4%EB%AA%85%EC%84%9C_20240221.pdf&file_full_name=00000002312024000264_file1.pdf&folder=0000000231';

const sources = [
  {
    url: 'https://www.haier.co.kr/board/board_manual/board_list.asp?scrID=0000000231&pageNum=3&subNum=7&ssubNum=1&page=1&s_string=CTH06QBW',
    title: 'CTH06QBW 모델별 설명서 검색 결과',
    publisher: '하이얼코리아',
  },
  {
    url: manual06,
    title: 'HSU06·CTH06 계열 사용설명서, 인쇄 28쪽',
    publisher: '하이얼코리아',
  },
  {
    url: 'https://www.haier.co.kr/board/board_manual/board_list.asp?scrID=0000000231&pageNum=3&subNum=7&ssubNum=1&page=1&s_string=CTH10QBW',
    title: 'CTH10QBW 모델별 설명서 검색 결과',
    publisher: '하이얼코리아',
  },
  {
    url: manual10,
    title: 'HSU10Q·CTH10Q 계열 사용설명서, 인쇄 28쪽',
    publisher: '하이얼코리아',
  },
  {
    url: 'https://www.haier.com/ae/service-support/self-service/20150213_83062.shtml',
    title: '해외 하이얼 F25 FAQ — 모델 적용 범위 미기재',
    publisher: '하이얼 UAE',
  },
  {
    url: 'https://www.haier.co.kr/',
    title: '고객센터 1588-6645 — 토·일·공휴일 휴무(콜백 시스템) 표기',
    publisher: '하이얼코리아',
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: buildOpenGraph({ title: TITLE, description: DESCRIPTION, url: PATH }),
};

export default function HaierAirConditionerF25Page() {
  return (
    <>
      <AdSenseScript />
      <ErrorCodeDetailShell
        brandLabel="에어컨"
        brandHref="/error-codes#air-conditioner"
        code="F25"
        title={TITLE}
        intro={
          <>
            <p>
              명판의 모델명이 CTH06QBW 또는 CTH10QBW인지 확인하세요. 두 모델의 국내 설명서는 외부 온도가
              0℃ 미만일 때 F25가 표시될 수 있다고 안내합니다. 0℃ 이상이거나 당시 기온을 모르면 재시작을 보류하고 문의하세요.
            </p>
            <p><a href="#action-card" className="font-bold">AS 상담 기록 만들기</a></p>
          </>
        }
        toc={[
          { href: '#models-heading', label: '적용 모델 확인' },
          { href: '#unknown-heading', label: '확인하지 못한 코드 E1~E6·F1' },
          { href: '#steps-heading', label: '표시 상황에 따라 확인' },
          { href: '#action-card', label: 'AS에 전달할 내용 정리' },
          { href: '#scope-heading', label: '해외 안내를 그대로 쓰지 않는 이유' },
          { href: '#service-heading', label: '점검을 요청할 때' },
          { href: '#evidence-heading', label: '이 문서의 근거' },
        ]}
      >
        <section aria-labelledby="models-heading">
          <h2 id="models-heading" className="text-2xl font-bold">모델명부터 맞추세요</h2>
          <p className="mt-3">
            아래 연결은 하이얼코리아의 <strong>정확한 모델명 검색 결과</strong>와 PDF를 직접
            대조한 것입니다. 설명서의 사양표는 계열명으로 묶여 있으므로, 같은 하이얼 브랜드의
            모든 에어컨에 이 안내를 적용할 수는 없습니다.
          </p>
          <dl className="mt-4 border-t-2 border-ink">
            {[['CTH06QBW', 'HSU06·CTH06 계열'], ['CTH10QBW', 'HSU10Q·CTH10Q 계열']].map(([model, manual]) => (
              <div key={model} className="border-b border-hair py-3 sm:grid sm:grid-cols-[10rem_minmax(0,1fr)]"><dt className="font-bold">{model}</dt><dd>{manual} 설명서, F25는 인쇄 28쪽</dd></div>
            ))}
          </dl>
          <p className="mt-3">제품 명판의 모델명이 다르면 해당 제품 설명서를 먼저 찾으세요.</p>
        </section>

        <section aria-labelledby="unknown-heading">
          <h2 id="unknown-heading" className="text-2xl font-bold">확인하지 못한 코드 E1~E6·F1</h2>
          <p className="mt-3">
            CTH06QBW·CTH10QBW에서 E1~E6·F1의 뜻과 조치를 알려 주는 모델별 진단표는 찾지 못했습니다.
            F25의 조치를 적용하지 말고 모델명과 표시를 하이얼코리아(1588-6645)에 알려 확인하세요.
          </p>
        </section>

        <section aria-labelledby="steps-heading">
          <h2 id="steps-heading" className="text-2xl font-bold">표시 상황에 따라 확인하세요</h2>
          <p className="mt-5 border border-stop px-4 py-3.5">
            타는 냄새나 연기가 나거나 손이나 플러그·콘센트 주변이 젖었다면 기기를 만지지 말고 물러나 점검을 요청하세요.
            배선이나 차단기 내부, 실외기 팬 가드 안이나 외벽에 설치한 실외기에는 손대지 마세요.
          </p>
          <ol className="mt-4 list-decimal space-y-3 pl-6">
            <li><strong>F25가 뜬 시각과 당시 외기 온도를 확인하세요.</strong> 외기가 0℃ 미만이어도 기기가 정상이라고 단정할 수 없습니다.</li>
            <li><strong>정확히 0℃이거나 그보다 높을 때, 기온을 모를 때는 재시작을 보류하세요.</strong> 모델명과 운전 모드를 서비스센터에 알려 주세요.</li>
            <li><strong>외기가 0℃ 미만으로 확인되고 안전 문제가 없을 때만 한 번 시도하세요.</strong> 두 모델 설명서는 기기를 끄고 10초 뒤 다시 시작하라고 합니다. 온도에 따른 보류와 횟수 제한은 살림랩의 안전 기준입니다.</li>
            <li>F25가 다시 뜨면 사용을 멈추고 점검을 요청하세요. 코드 사진과 모델명, 발생 시각, 외기 온도, 운전 모드를 함께 전하세요.</li>
          </ol>
        </section>

        <ErrorActionCard guide={HAIER_F25_ACTION_GUIDE} />

        <section aria-labelledby="scope-heading">
          <h2 id="scope-heading" className="text-2xl font-bold">해외의 ‘센서 교체’ 안내를 그대로 쓰지 않는 이유</h2>
          <p className="mt-3">
            하이얼 UAE의 별도 F25 FAQ는 압축기 토출 센서를 원인으로 쓰고 서비스 교체를
            안내합니다. 그 페이지에는 CTH06QBW·CTH10QBW 또는 국내 판매형의
            적용 모델번호가 없습니다. <strong>코드가 같다는 이유만으로 해외 문서의 부품 진단을 두 국내
            모델에 옮길 근거는 없습니다.</strong>
          </p>
          <p className="mt-3">
            재시작으로 표시가 사라져도 수리 완료로 기록할 수 없고, 반복돼도 곧바로 센서
            불량이라고 단정할 수 없습니다. 두 경우 모두 실제 원인을 확인하려면 제품 상태를
            현장에서 점검해야 합니다.
          </p>
        </section>

        <section className="bg-steel p-5">
          <h2 id="service-heading" className="text-2xl font-bold">점검을 요청할 때</h2>
          <p className="mt-2">
            하이얼코리아 고객센터는 <a href="tel:15886645">1588-6645</a>입니다.
            공식 사이트는 토요일·일요일·공휴일 휴무(콜백 시스템)라고만 적고 평일 상담 시간은 밝히지 않아,
            주말에 표시가 났다면 콜백을 남기거나 평일에 접수하세요.
            모델명 전체와 F25 사진, 발생 시각의 외기 온도, 재시작 후 재발 여부를 알려 주세요.
          </p>
        </section>

        <ErrorCodeNextTools brand="Haier" />

        <EvidenceBlock
          reviewedBy={SITE_AUTHOR}
          checkedAt="2026-10-11"
          covers="하이얼코리아의 두 정확한 모델별 설명서 연결, 인쇄 28쪽의 F25 안내, 해외 하이얼 FAQ의 모델 적용 범위와 하이얼코리아 공식 사이트의 고객센터 휴무 표기를 대조했습니다. 외기 온도 기록과 서비스 요청 경계는 살림랩이 자료의 범위 안에서 정리한 판단 순서입니다. 국내 두 모델의 부품 고장 원인·수리 결과는 확인하지 못했습니다."
          sources={sources}
          footnote={<>{ERROR_CODE_SCOPE_NOTE} 사용 중인 제품의 정확한 모델 설명서가 이 페이지와 다르면 해당 설명서를 따르세요.</>}
        />
      </ErrorCodeDetailShell>
    </>
  );
}
