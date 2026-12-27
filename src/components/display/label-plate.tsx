import { SourceMark } from './source-mark';

export type PlateItem = {
  label: string;
  value: string;
  unit?: string;
  /** 제조사 문서·고시에 적힌 값과 글자까지 같을 때만 켠다. */
  quoted?: boolean;
};

const VALUE = { md: 'text-[1.95rem] md:text-[2.35rem]', lg: 'text-5xl md:text-[4.5rem]' } as const;

/** 제품 라벨·사양표에 인쇄된 숫자. 화면에 켜진 글자는 SegmentDisplay로 그린다. */
export function LabelPlate({ items, size = 'md' }: { items: PlateItem[]; size?: keyof typeof VALUE }) {
  return (
    <dl className="flex w-full flex-wrap border-2 border-ink bg-white">
      {items.map((item, index) => {
        const value = <>{item.value}{item.unit && <span className="ml-0.5 text-[0.5em] tracking-normal">{item.unit}</span>}</>;
        return (
          <div key={item.label} className={`flex-auto px-4 pt-2 pb-2.5 ${index ? 'border-l border-ink' : ''}`}>
            <dt className="text-sm leading-snug">{item.label}</dt>
            <dd className={`leading-tight font-bold tracking-tighter whitespace-nowrap ${VALUE[size]}`}>
              {item.quoted ? <SourceMark block>{value}</SourceMark> : value}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
