import { FigureFrame } from '@/components/display';
import type { GuideVisualSummary as Summary } from '@/types/guide-visual';
import { BlogComparisonTable } from './comparison-table';
import { Branches } from './code-figures';

export function GuideVisualSummary({ slug, summary }: { slug: string; summary: Summary }) {
  const [firstColumn, ...columns] = summary.columns;
  return (
    <FigureFrame
      id="visual-summary"
      title="삼성 세탁기 코드별 확인 위치"
      description="표시와 증상을 맞춰 보고, 아래 세 갈래에서 직접 확인할 수 있는 범위를 찾으세요."
      note={summary.flow.note}
    >
      <p className="sr-only">급수와 배수, 쏠림과 문열림, 누수감지에 관한 표 뒤에 점검을 요청할 때와 직접 확인할 때를 나눴습니다.</p>
      <BlogComparisonTable
        slug={slug}
        hideCaption
        firstColumn={firstColumn}
        table={{
          caption: summary.heading,
          columns,
          rows: summary.rows.map(({ label, meaning, action }) => ({ label, values: [meaning, action] })),
          footnote: summary.takeaway,
        }}
      />
      <h3 id="decision-flow-heading" className="mt-7 mb-2 text-xl font-bold">{summary.flow.question}</h3>
      <Branches items={summary.flow.branches.map(({ condition, action }) => ({
        label: condition, result: action, stop: condition.includes('침수'),
      }))} />
    </FigureFrame>
  );
}
