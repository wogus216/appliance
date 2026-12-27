import { Fragment } from 'react';
import type { ComparisonTable } from '@/types/blog';
import { articleText } from './article-display';

type Props = {
  slug: string;
  table: ComparisonTable;
  firstColumn?: string;
  hideCaption?: boolean;
};

export function BlogComparisonTable({ slug, table, firstColumn = '항목', hideCaption }: Props) {
  return (
    <div className="text-sm [overflow-wrap:anywhere]">
      <table className="block w-full text-left md:table md:table-fixed">
        <caption className={hideCaption ? 'sr-only' : 'mb-3 block text-left text-lg leading-snug font-bold md:table-caption'}>
          {table.caption}
        </caption>
        <thead className="sr-only md:not-sr-only">
          <tr className="border-b-2 border-ink align-bottom">
            {[firstColumn, ...table.columns].map((column) => (
              <th scope="col" key={column} className="py-2 pr-3 last:pr-0">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody className="block border-t-2 border-ink md:table-row-group md:border-t-0">
          {table.rows.map((row) => (
            <Fragment key={row.label}>
              <tr className={`block py-3 align-top md:table-row ${row.note ? '' : 'border-b border-line'}`}>
                <th scope="row" className="block pb-1 md:table-cell md:py-3 md:pr-3">{row.label}</th>
                {row.values.map((value, index) => (
                  <td key={table.columns[index]} className="grid grid-cols-[34%_1fr] gap-3 py-1 md:table-cell md:py-3 md:pr-3 md:last:pr-0">
                    <span aria-hidden="true" className="text-sub md:hidden">{table.columns[index]}</span>
                    <span>{articleText(slug, value)}</span>
                  </td>
                ))}
              </tr>
              {row.note && (
                <tr className="block border-b border-line md:table-row">
                  <td colSpan={table.columns.length + 1} className="block pb-3 text-sub md:table-cell">
                    {articleText(slug, row.note)}
                  </td>
                </tr>
              )}
            </Fragment>
          ))}
        </tbody>
      </table>
      {table.footnote && <p className="mt-3 text-sub">{articleText(slug, table.footnote)}</p>}
    </div>
  );
}
