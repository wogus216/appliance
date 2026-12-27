import { layoutSegments, segmentPoints, SEGMENT_HEIGHT } from '@/lib/segment-display';

const HEIGHT = { sm: 'h-7', md: 'h-11', lg: 'h-24' } as const;
const TEXT = { sm: 'text-xl leading-7', md: 'text-3xl leading-[2.75rem]', lg: 'text-6xl leading-[6rem]' } as const;

type Props = {
  /** 화면에 뜬 글자 하나. 'Er28 / E228'처럼 여러 표시를 묶은 값은 CodeDisplay를 쓴다. */
  text: string;
  size?: keyof typeof HEIGHT;
  /** 검은 유리 테두리. 이미 검은 면 위에 놓을 때는 끈다. */
  framed?: boolean;
  /**
   * 화면 낭독기용 이름. 옆에 같은 글자가 이미 있으면 비워 둔다(장식으로 처리).
   * 세그먼트는 5와 S, 0과 O가 같은 모양이라 옆에 일반 글자로도 반드시 적는다.
   */
  label?: string;
  /** 크기를 직접 정할 때(예: 'w-full'). 주면 size의 높이를 쓰지 않는다. */
  className?: string;
};

/** 가전 화면에 켜진 글자. 라벨에 인쇄된 숫자는 LabelPlate로 그린다. */
export function SegmentDisplay({ text, size = 'md', framed = true, label, className }: Props) {
  const layout = layoutSegments(text);
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };
  const body = layout ? (
    <svg viewBox={`0 0 ${layout.width} ${SEGMENT_HEIGHT}`} focusable="false" className={`block max-w-full ${className ?? `${HEIGHT[size]} w-auto`}`} {...a11y}>
      {layout.cells.flatMap((cell) => cell.kind === 'colon'
        ? [30, 70].map((y) => <rect key={`${cell.x}-${y}`} x={cell.x} y={y - 6} width="12" height="12" className="fill-lit" />)
        : [...'abcdefg'].map((segment) => (
          <polygon key={`${cell.x}-${segment}`} points={segmentPoints(segment, cell.x)} className={cell.lit.includes(segment) ? 'fill-lit' : 'fill-unlit'} />
        )))}
    </svg>
  ) : (
    // 일곱 획으로 그릴 수 없는 글자(한글 문구, W·K 등)는 모양을 지어내지 않고 일반 글자로 쓴다.
    <span className={`block font-bold text-lit ${TEXT[size]}`} {...a11y}>{text}</span>
  );
  if (!framed) return body;
  return (
    <span className={`inline-block max-w-full rounded-md bg-ink [print-color-adjust:exact] forced-color-adjust-none ${size === 'sm' ? 'px-2.5 py-2' : 'px-4 py-3.5'}`}>
      {body}
    </span>
  );
}

/** 'Er28 / E228'처럼 한 항목에 묶인 표시를 표시창 여러 개로 나눠 그린다. */
export function CodeDisplay({ code, size = 'md' }: { code: string; size?: keyof typeof HEIGHT }) {
  const parts = code.split(' / ');
  return (
    <span className="flex flex-wrap gap-1.5">
      {parts.map((part) => <SegmentDisplay key={part} text={part} size={parts.length > 1 ? 'sm' : size} />)}
    </span>
  );
}
