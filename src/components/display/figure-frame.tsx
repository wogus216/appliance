import type { ReactNode } from 'react';

type Props = {
  id?: string;
  title: string;
  /** 그림을 못 보는 사람도 같은 결론을 얻는 문장. 가정이 있으면 여기에 적는다. */
  description: ReactNode;
  /** 그림 아래에 두는 계산식·출처·개념도 고지 */
  note?: ReactNode;
  /** svg에는 class="fig"와 role="img"·aria-label을 붙인다. 좁은 화면용 그림은 따로 그려 md: 로 바꿔 낸다. */
  children: ReactNode;
  headingLevel?: 'h2' | 'h3';
};

/** 도해 틀. 정보가 없는 장식 그림에는 쓰지 않는다. */
export function FigureFrame({ id, title, description, note, children, headingLevel: Heading = 'h2' }: Props) {
  return (
    <figure id={id} className="-mx-5 bg-steel px-5 py-7 sm:mx-0 sm:px-9 sm:py-8">
      <figcaption className="mb-5">
        <Heading className="text-2xl leading-snug font-bold">{title}</Heading>
        <div className="mt-1">{description}</div>
      </figcaption>
      {children}
      {note && <div className="mt-3 text-sm">{note}</div>}
    </figure>
  );
}
