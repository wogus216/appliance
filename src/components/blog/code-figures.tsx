import type { ReactNode } from 'react';
import { FigureFrame, SourceMark } from '@/components/display';

// 연결선은 CSS로만 그린다. 화면 낭독기는 각 갈래의 조건과 결과를 한 항목으로 읽는다.
export function Branches({ items }: { items: { label: string; quoted?: boolean; result: ReactNode; stop?: boolean }[] }) {
  return (
    <ul className="ml-1">
      {items.map(({ label, quoted, result, stop }) => (
        <li key={label} className="relative grid gap-1 py-3 pl-6 before:absolute before:top-6 before:left-0 before:w-4 after:absolute after:inset-y-0 after:left-0 after:border-l-2 after:border-ink last:after:h-6 before:border-t-2 before:border-ink md:grid-cols-[36%_1fr] md:gap-6 md:pl-10 md:before:w-7">
          <strong className={stop ? 'text-stop' : undefined}>{quoted ? <SourceMark>{label}</SourceMark> : label}</strong>
          <div>{result}</div>
        </li>
      ))}
    </ul>
  );
}

export function BoilerFigure() {
  return (
    <FigureFrame
      title="귀뚜라미 98이 뜻하는 세 가지"
      description="98이 실린 여섯 제품군 중 보일러에 적힌 이름을 찾아 해당하는 뜻을 읽으세요."
      note="거꾸로 IN AD와 거꾸로IN은 이름이 비슷합니다. 아래 표에서 제품군 이름을 끝까지 확인하세요."
    >
      <p className="sr-only">98은 제품군에 따라 물 부족, 과열 안전장치 작동, 과열 또는 지진감지로 나뉩니다.</p>
      <Branches items={[
        { label: '물 부족', result: '거꾸로IN · 거꾸로IIHi' },
        { label: '과열 안전장치', quoted: true, result: '거꾸로 IoT 콘덴싱' },
        { label: '과열 또는 지진감지', result: (
          <dl className="divide-y divide-line border-y border-line text-sm">
            {[
              ['거꾸로 NEW콘덴싱', '배기 과열 또는 지진감지'],
              ['거꾸로 콘덴싱', '버너·배기 과열 또는 지진감지'],
              ['거꾸로 하이핀', '버너 과열 또는 지진감지'],
            ].map(([model, meaning]) => (
              <div key={model} className="grid gap-1 py-2 sm:grid-cols-[44%_1fr]">
                <dt className="font-bold">{model}</dt><dd>{meaning}</dd>
              </div>
            ))}
          </dl>
        ) },
      ]} />
    </FigureFrame>
  );
}

export function DishwasherCodesFigure() {
  return (
    <FigureFrame
      title="쿠쿠와 SK매직에서 E4와 E2를 읽는 법"
      description="화면에 뜬 코드를 찾고, 같은 회사 안에서도 모델명에 따라 갈리는 뜻을 확인하세요."
      note="쿠쿠 CDW-A0611TS·TW 설명서에서는 E2를, SK매직 터치온 DWA-81 설명서에서는 E4를 찾지 못했습니다."
    >
      <p className="sr-only">E4는 쿠쿠의 누수 점검과 SK매직의 네 가지 안내로, E2는 히터와 급수 점검으로 나뉩니다.</p>
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h3 className="text-3xl font-bold">E4</h3>
          <p className="my-3 flex flex-wrap items-baseline gap-x-4"><strong>쿠쿠 CDW-CS0610T</strong><SourceMark>누수 점검</SourceMark></p>
          <p className="mt-5 font-bold">SK매직</p>
          <Branches items={[
            { label: 'DWA16 클림 계열·DWA12인용', result: '60℃ 이상 온수 급수' },
            { label: 'DWA2900', result: 'FAQ 제목과 본문 적용 목록이 다릅니다. 조치 전에 1600-1661에 확인하세요.', stop: true },
            { label: 'DWA2910·2920·2930', result: '거품 과다·누수 또는 물 가열 불량' },
            { label: 'DWA2800·2810·2820', result: '손으로 물을 채울 때 넘침' },
            { label: 'DWA19R', result: '배수필터·하부 날개 막힘이나 거품으로 순환 불량' },
          ]} />
        </div>
        <div>
          <h3 className="text-3xl font-bold">E2</h3>
          <Branches items={[
            { label: '쿠쿠 CDW-CS0610T', result: <SourceMark>히터 저온 점검</SourceMark> },
            { label: 'SK매직 터치온 DWA-81', result: '급수 이상' },
          ]} />
        </div>
      </div>
    </FigureFrame>
  );
}

export function PowerFigure() {
  return (
    <FigureFrame
      title="설명서에서 갈리는 네 가지 전원 조치"
      description="내 모델의 코드와 증상이 일치하는 예에서 전원을 어떻게 다루는지 확인하세요."
      note="네 갈래의 이름은 제조사 안내를 바탕으로 살림랩이 붙였습니다."
    >
      <p className="sr-only">다시 켜기, 기다렸다 켜기, 켜지 않기, 끄지 않기 순서로 예를 듭니다.</p>
      <p className="mb-2 font-bold text-stop">가스 경보나 누수, 이상한 소리·냄새·연기가 있으면 본문의 안전 안내를 먼저 확인하세요.</p>
      <Branches items={[
        { label: '다시 켜기', result: '쿠쿠 식기세척기 CDW-CS0620T 계열 E2·E3는 전원을 껐다 켜서 다시 시작합니다.' },
        { label: '기다렸다 켜기', result: '삼성 건조기 DV17A9720·DV17A9740의 TC5는 2~3분을 기다린 뒤 다시 시작합니다.' },
        { label: '켜지 않기', stop: true, result: '쿠쿠 식기세척기 CDW-CS0620T 계열 E4·E6·E7은 다시 켜지 말고 바로 문의합니다. 손이나 전원 주변이 젖었다면 플러그를 만지지 마세요.' },
        { label: '끄지 않기', result: <>LG 냉장고 T873MEE111·S834MWW1D에 코드가 뜨고 버튼이 듣지 않으면 <SourceMark>전원을 끄지 말고 바로</SourceMark> 서비스센터에 연락합니다.</> },
      ]} />
    </FigureFrame>
  );
}
