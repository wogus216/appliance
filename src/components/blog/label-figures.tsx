import { FigureFrame } from '@/components/display';

function WaterChart({ mobile }: { mobile: boolean }) {
  const width = mobile ? 350 : 960;
  const left = mobile ? 12 : 28;
  const base = mobile ? 214 : 252;
  const top = 54;
  // 가로는 하루 동안 모인 16L에 비례한다. 만수 때마다 바로 비운다.
  const x = (liters: number) => left + (width - left * 2) * liters / 16;
  const end = base - (base - top) * 2.5 / 4.5;
  return (
    <svg className={mobile ? 'fig md:hidden' : 'fig hidden md:block'} role="img"
      aria-label="하루 16L가 일정하게 모이면 6시간 45분마다 물통이 가득 찹니다. 세 번 비운 뒤 24시간째에는 2.5L가 남습니다."
      viewBox={`0 0 ${width} ${base + 40}`} fontSize={mobile ? 14 : 21}>
      <path className="fig-dash" d={`M${left} ${top}H${x(16)}`} />
      {[0, 4.5, 9, 13.5].map((start, index) => {
        const full = index < 3;
        const right = x(full ? start + 4.5 : 16);
        const points = `${x(start)},${base} ${right},${full ? top : end} ${right},${base}`;
        return (
          <g key={start}>
            <polygon className="fig-area" points={points} />
            <polyline className="fig-axis" points={points} />
            {full && <circle className="fig-solid" cx={right} cy={top} r={4} />}
            <text className="fig-strong" x={right - (full ? 10 : 0)} y={full ? base - 20 : end - 10} textAnchor="end">{full ? '4.5L' : '2.5L'}</text>
          </g>
        );
      })}
      <path className="fig-axis" d={`M${left} ${base}H${x(16)}`} />
      <text x={left} y={base + 27}>시작</text>
      <text x={x(16)} y={base + 27} textAnchor="end">24시간</text>
      <text x={x(4.5)} y={34} textAnchor="middle">6시간 45분</text>
      <text x={x(9)} y={34} textAnchor="middle">만수</text>
      <text x={x(13.5)} y={34} textAnchor="middle">만수</text>
    </svg>
  );
}

export function WaterFigure() {
  return (
    <FigureFrame title="하루 16L를 4.5L 물통에 받으면"
      description="물이 일정한 속도로 모이고 만수 때마다 바로 비운다고 가정하면, 선이 점선에 닿을 때마다 한 통이 찹니다."
      note="4.5L ÷ 16L × 24시간 = 6시간 45분. 세 번 비우고 나면 2.5L가 더 모입니다.">
      <WaterChart mobile /><WaterChart mobile={false} />
    </FigureFrame>
  );
}

const filings = [
  ['샤오미테크놀로지코리아', 45.5],
  ['대원씨티에스', 43.2],
  ['패스트레인코리아', 43.0],
  ['쿠팡', 42.5],
] as const;

function AreaChart({ mobile }: { mobile: boolean }) {
  const width = mobile ? 350 : 960;
  const left = mobile ? 65 : 275;
  const right = width - (mobile ? 25 : 64);
  const x = (area: number) => left + (area - 28) / (48 - 28) * (right - left);
  return (
    <svg className={mobile ? 'fig md:hidden' : 'fig hidden md:block'} role="img"
      aria-label="제조사의 유효 청정 면적은 28~48㎡입니다. 국내 표준사용면적은 샤오미테크놀로지코리아 45.5㎡, 대원씨티에스 43.2㎡, 패스트레인코리아 43.0㎡, 쿠팡 42.5㎡입니다."
      viewBox={`0 0 ${width} 302`} fontSize={mobile ? 14 : 20}>
      <text className="fig-strong" x="2" y="25">제조사 유효 청정 면적</text>
      <rect className="fig-solid" x={left} y="63" width={right - left} height="9" />
      <text x={left} y="55" textAnchor="middle">28㎡</text>
      <text x={right} y="55" textAnchor="middle">48㎡</text>
      <text className="fig-strong" x="2" y="111">국내 표준사용면적</text>
      <path className="fig-dash" d={`M${right} 72V290`} />
      {filings.map(([name, area], i) => (
        <g key={name} transform={`translate(0 ${146 + i * 44})`}>
          <text x="2" y="0">{name}</text>
          <text x={x(area) - 9} y="0" textAnchor="end" className="fig-strong">{area.toFixed(1)}㎡</text>
          <rect className="fig-area" x={left} y="9" width={right - left} height="2" />
          <circle className="fig-solid" cx={x(area)} cy="10" r="6" />
        </g>
      ))}
    </svg>
  );
}

export function AreaFigure() {
  return (
    <FigureFrame title="샤오미 AC-M16-SC의 면적을 한 눈금에 놓으면"
      description="굵은 선은 제조사가 제시한 범위이고, 점은 국내 신고 한 건마다 적힌 면적입니다."
      note="28~48㎡는 제조사의 한 가지 범위입니다. 42.5~45.5㎡는 국내 신고 네 건의 최솟값과 최댓값입니다.">
      <AreaChart mobile /><AreaChart mobile={false} />
    </FigureFrame>
  );
}

export function FridgeFigure() {
  return (
    <FigureFrame title="삼성 RF85의 월간값에서 하루치로"
      description="사양표의 월간 소비전력량에서 시작해 고시의 산식을 거꾸로 따라가세요."
      note="43.0 ÷ 1.6 × 12 ÷ 365 ≈ 0.884kWh/일. 중간값은 표시할 때만 반올림했습니다.">
      <p className="sr-only">월간값을 1.6으로 나눈 뒤 12를 곱하고 365로 나누면 하루치가 됩니다.</p>
      <ol className="grid gap-y-3 md:grid-cols-3">
        {[
          ['제조사 사양표', '43.0', 'kWh/월'],
          ['÷ 1.6', '약 26.9', 'kWh/월'],
          ['× 12 ÷ 365', '약 0.884', 'kWh/일'],
        ].map(([step, value, unit]) => (
          <li key={step} className="relative border-l-2 border-ink px-5 py-2 before:absolute before:top-5 before:-left-[5px] before:size-2 before:bg-ink md:border-t-2 md:border-l-0 md:pt-5 md:before:-top-[5px] md:before:left-5">
            <p>{step}</p>
            <strong className="text-2xl lg:text-4xl">{value}</strong> {unit}
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function VacuumFigure() {
  return (
    <FigureFrame title="전력과 흡입력을 어디서 구분할까요?"
      description="각 숫자를 같은 줄의 사양표 항목과 시험 조건에 연결해 읽으세요."
      note="로보락 Qrevo Curv는 공기가 지나는 구멍의 지름을 0mm로 두고 단일 팬의 정압을 쟀습니다.">
      <p className="sr-only">같은 30W도 소비전력과 최대 흡입력으로 뜻이 다릅니다. Pa는 압력을 나타냅니다.</p>
      <dl className="divide-y divide-line border-y border-line">
        {[
          ['LG 코드제로 R5', '30W', '소비전력', '터보 모드에서 본체가 쓰는 전력'],
          ['삼성 제트봇 AI 해외형', '30W', '최대 흡입력', '해외 사양표의 흡입 성능'],
          ['삼성 제트봇 AI 국내형', '1,200W', '청정스테이션 소비전력', '본체의 먼지를 비울 때 쓰는 전력'],
          ['로보락 Qrevo Curv', '18,500Pa', '단일 팬의 정압', '공기 통로를 막고 잰 압력'],
        ].map(([model, value, item, meaning]) => (
          <div key={model} className="grid grid-cols-[minmax(0,2fr)_1fr_minmax(0,3fr)] items-center gap-3 py-4">
            <dt><strong className="block text-xl md:text-3xl">{value}</strong><span className="text-sm">{model}</span></dt>
            <dd className="col-span-2 grid grid-cols-subgrid items-center"><span aria-hidden="true" className="h-0.5 bg-ink" /><div><strong>{item}</strong><p className="text-sm">{meaning}</p></div></dd>
          </div>
        ))}
      </dl>
    </FigureFrame>
  );
}

export function DishwasherUseFigure() {
  return (
    <FigureFrame title="12인용과 6인용의 물과 전기"
      description="물은 정격 1인당 사용량을, 전기는 고시의 1회 기준값을 같은 단위끼리 비교하세요."
      note="물은 설명서의 16.4L와 8.3L를 각각 12와 6으로 나눴습니다. 전기는 고시의 산식에 용량을 넣은 값입니다. 두 제품의 실제 전력량은 확인하지 못했습니다.">
      <p className="sr-only">두 용량의 1인당 물 사용량은 비슷하고, 1회 표준전기사용량은 12인용이 더 큽니다.</p>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        {[
          { heading: '정격 1인당 물 사용량', amounts: [16.4 / 12, 8.3 / 6], labels: ['약 1.37L', '약 1.38L'] },
          { heading: '1회 표준전기사용량', amounts: [1710, 1098], labels: ['1,710Wh', '1,098Wh'] },
        ].map(({ heading, amounts, labels }) => (
          <div key={heading}>
            <h3 className="font-bold">{heading}</h3>
            <dl>
              {amounts.map((amount, i) => (
                <div key={labels[i]} className="mt-3 grid grid-cols-[4em_1fr_5em] items-center gap-2">
                  <dt>{i === 0 ? '12인용' : '6인용'}</dt>
                  <dd className="col-span-2 grid grid-cols-subgrid items-center text-right">
                    <span aria-hidden="true" className="h-5 bg-ink" style={{ width: `${amount / Math.max(...amounts) * 100}%` }} />
                    {labels[i]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}
