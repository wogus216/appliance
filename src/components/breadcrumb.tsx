import Link from 'next/link';

/** 현재 위치. 마지막 항목은 링크 없이 쓴다. */
export function Breadcrumb({ items, className = '' }: { items: { label: string; href?: string }[]; className?: string }) {
  return (
    <nav aria-label="현재 위치" className={`text-sm text-sub ${className}`}>
      <ol className="flex flex-wrap items-center gap-x-2">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-x-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.href ? <Link href={item.href} className="inline-flex min-h-11 items-center">{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
