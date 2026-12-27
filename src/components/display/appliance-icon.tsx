import type { ReactNode } from 'react';

/** 겉모습 윤곽만 그린다. 내부 구조나 특정 제품의 모양을 나타내지 않는다. */
const SHAPES: Record<string, ReactNode> = {
  식기세척기: <><rect x="5" y="4" width="22" height="25" /><path d="M5 10h22M12 7h8" /><path d="M10 25v-9M16 25v-9M22 25v-9" /></>,
  정수기: <><path d="M8 4h16v9H8zM8 13v16M8 29h17M8 24h17v5" /><path d="M18 13v4" /></>,
  가스보일러: <><rect x="7" y="8" width="18" height="17" /><path d="M13 8V3h6v5M11 25v4M16 25v4M21 25v4" /><path d="M12 13h8" /></>,
  세탁기: <><rect x="5" y="4" width="22" height="25" /><path d="M5 10h22M20 7h3" /><circle cx="16" cy="19.5" r="6" /><path d="M10.5 20.5c3.5-2.4 7.5 2 11 -.5" /></>,
  건조기: <><rect x="5" y="4" width="22" height="25" /><path d="M5 10h22M9 7h3" /><circle cx="16" cy="19.5" r="6" /><path d="M13.5 23v-7M16 23v-7M18.5 23v-7" /></>,
  냉장고: <><rect x="7" y="3" width="18" height="26" /><path d="M7 13h18M11 7v3M11 16v5" /></>,
  에어컨: <><rect x="3" y="8" width="26" height="11" /><path d="M7 15h18M9 23v3M16 23v3M23 23v3" /></>,
  로봇청소기: <><circle cx="16" cy="16" r="12" /><circle cx="16" cy="12" r="3.5" /><path d="M8 23h16" /></>,
};

export function ApplianceIcon({ category, className = 'size-8' }: { category: string; className?: string }) {
  const shape = SHAPES[category];
  if (!shape) return null;
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round">
      {shape}
    </svg>
  );
}
