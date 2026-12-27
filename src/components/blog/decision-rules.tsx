import type { DecisionRule } from '@/types/blog';
import { articleText } from './article-display';

export function DecisionRules({ slug, rules }: { slug: string; rules: DecisionRule[] }) {
  if (!rules.length) return null;
  return (
    <section aria-labelledby="decision-heading" id="decision">
      <h2 id="decision-heading" className="mb-4 text-2xl leading-snug font-bold md:text-[28px]">상황별로 확인할 점</h2>
      <dl className="divide-y divide-hair border-y border-hair">
        {rules.map((rule) => (
          <div key={rule.when} className="py-4">
            <dt className="font-bold">{rule.when}</dt>
            <dd className="mt-1">{articleText(slug, rule.then)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
