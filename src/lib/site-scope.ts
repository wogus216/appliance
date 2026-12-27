/** 공개 범위: 화면에 뜬 코드와 제품에 적힌 숫자 읽기 → 수리 상담 → 관리 기록. 원자료는 도구의 근거로 보관한다. */

/** 화면에 뜬 코드를 읽는 글 */
export const CODE_BLOG_SLUGS = [
  'restart-after-error-code',
  'kiturami-codes-by-product',
  'dishwasher-codes-cuckoo-skmagic',
  'samsung-washer-check-codes',
] as const;

/** 제품과 라벨에 적힌 숫자를 읽는 글 */
export const LABEL_BLOG_SLUGS = [
  'dehumidifier-liters-measurement',
  'fridge-monthly-kwh-measurement',
  'air-purifier-area-numbers',
  'robot-vacuum-suction-numbers',
  'dishwasher-water-per-person',
] as const;

export const PUBLISHED_BLOG_SLUGS: ReadonlySet<string> = new Set([...CODE_BLOG_SLUGS, ...LABEL_BLOG_SLUGS]);
export const PUBLISHED_TOOL_SLUGS = new Set(['repair-replace', 'care-plan', 'household-care']);
