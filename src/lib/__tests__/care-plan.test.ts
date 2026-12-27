import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { allAppliances } from '@/lib/data/appliances';
import { UNVERIFIED_SLUGS } from '@/lib/data/appliances/unverified';
import { CARE_PLAN_INTERVALS, CARE_PLAN_PRODUCTS } from '@/lib/data/care-plan';
import {
  addCalendarDays, addCalendarMonths, calculateCarePlan, carePlanHref, carePlanIcs,
  carePlanRecord, isSelectableCareProduct, parseCareModel, type CarePlanInput,
} from '@/lib/care-plan';
import { ErrorCodeNextTools } from '@/components/error-codes/next-tools';
import CarePlanPage from '@/app/tools/care-plan/page';

vi.mock('next/navigation', () => ({ useSearchParams: () => new URLSearchParams() }));

const today = '2026-10-28';
const empty: CarePlanInput = { purchaseDate: '', lastCareDate: '', chosenDate: '' };
const coway = CARE_PLAN_PRODUCTS.find((product) => product.modelNumber === 'CHPI-7400N')!;
const outlet = coway.items.find((item) => item.id === 'outlet')!;
const icebin = coway.items.find((item) => item.id === 'icebin')!;

describe('공개 제품과 설명서 주기만 일정에 적용', () => {
  it('기존 기록을 읽는 전체 목록에 34개 모델을 정확히 한 번 등록하고 각 항목을 원문과 연결한다', () => {
    expect(CARE_PLAN_PRODUCTS).toHaveLength(34);
    expect(new Set(CARE_PLAN_PRODUCTS.map((p) => p.modelNumber)).size).toBe(34);
    expect(CARE_PLAN_PRODUCTS.map((p) => p.slug).sort()).toEqual(allAppliances.map((p) => p.slug).sort());
    for (const product of CARE_PLAN_PRODUCTS) {
      expect(UNVERIFIED_SLUGS.has(product.slug)).toBe(false);
      expect(product.items.length).toBeGreaterThan(0);
      for (const item of product.items) {
        expect(item.sourceUrl).toMatch(/^https:\/\//);
        expect(item.sourceLabel).not.toBe('');
        expect(item.description).not.toBe('');
        expect(item.interval).toEqual(CARE_PLAN_INTERVALS[`${product.modelNumber}:${item.id}`]);
      }
    }
    const definedKeys = CARE_PLAN_PRODUCTS.flatMap((product) => product.items.map((item) => `${product.modelNumber}:${item.id}`));
    expect(Object.keys(CARE_PLAN_INTERVALS).every((key) => definedKeys.includes(key))).toBe(true);
    expect(Object.keys(CARE_PLAN_INTERVALS)).toHaveLength(9);
    expect(CARE_PLAN_PRODUCTS.find((p) => p.modelNumber === 'RO585HGH')!.items.every((item) => !item.interval)).toBe(true);
  });

  it('보증 종료일과 자동 계산은 해당 모델의 지원 범위 안에서만 안내한다', () => {
    const nextTools = (brand: string) => renderToStaticMarkup(createElement(ErrorCodeNextTools, { brand }));
    for (const brand of ['Cuckoo', 'Roborock']) {
      expect(nextTools(brand)).toContain('고시에서 품목별 기간을 확인한 경우에만 보증 종료일을 계산합니다.');
    }
    expect(nextTools('Cuckoo')).toContain('확인일을 직접 정합니다.');
    expect(nextTools('Roborock')).toContain('일부 항목은 설명서 주기로');
    expect(nextTools('Apple')).not.toContain('/tools/care-plan');
  });

  it('모델 주소는 정확 모델만 받고 개인 날짜를 넣지 않는다', () => {
    const url = new URL(carePlanHref('A3063 / A3064 / A3122'), 'https://salimlab.kr');
    expect(parseCareModel(url.searchParams.get('model'), CARE_PLAN_PRODUCTS)).toBe('A3063 / A3064 / A3122');
    expect([...url.searchParams.keys()]).toEqual(['model']);
    expect(parseCareModel('RF85', CARE_PLAN_PRODUCTS)).toBe('');
    expect(parseCareModel('__proto__', CARE_PLAN_PRODUCTS)).toBe('');
    expect(parseCareModel(null, CARE_PLAN_PRODUCTS)).toBe('');
  });
});

describe('달력 날짜와 입력 경계', () => {
  it('날짜 경계와 월말을 달력대로 계산한다', () => {
    expect(addCalendarDays('2026-10-25', 7)).toBe('2026-11-01');
    expect(addCalendarMonths('2024-01-31', 1)).toBe('2024-02-29');
    expect(addCalendarMonths('2025-01-31', 1)).toBe('2025-02-28');
    expect(addCalendarMonths('2025-11-30', 3)).toBe('2026-02-28');
    expect(addCalendarDays('2026-02-30', 7)).toBeUndefined();
  });

  it('주기가 확인된 항목은 마지막 관리일로만 계산하고 지난 날짜는 오늘 확인 일정으로 낸다', () => {
    const due = calculateCarePlan(outlet, { ...empty, purchaseDate: '2020-01-01', lastCareDate: '2026-10-24' }, today);
    expect(due).toMatchObject({ kind: 'ready', dueDate: '2026-10-31', calendarDate: '2026-10-31', overdue: false });
    const overdue = calculateCarePlan(outlet, { ...empty, lastCareDate: '2026-10-01' }, today);
    expect(overdue).toMatchObject({ kind: 'ready', dueDate: '2026-10-08', calendarDate: today, overdue: true });
    expect(calculateCarePlan(outlet, { ...empty, purchaseDate: '2026-10-01' }, today).kind).toBe('empty');
  });

  it('자동 계산을 지원하지 않는 항목은 설명서를 확인하고 직접 정하도록 안내한다', () => {
    expect(calculateCarePlan(icebin, empty, today)).toMatchObject({ kind: 'empty', message: expect.stringContaining('자동 계산을 지원하지 않습니다. 모델 설명서를 확인하고 날짜를 직접 정하세요') });
    expect(calculateCarePlan(icebin, { ...empty, chosenDate: '2026-11-05' }, today)).toMatchObject({ kind: 'ready', dueDate: '2026-11-05', basis: expect.stringContaining('직접 정한') });
    expect(calculateCarePlan(icebin, { ...empty, chosenDate: '2026-10-20' }, today).kind).toBe('invalid');
  });

  it.each([
    { ...empty, purchaseDate: '2026-10-29', lastCareDate: '2026-10-01' },
    { ...empty, lastCareDate: '2026-10-29' },
    { ...empty, lastCareDate: '2026-02-30' },
  ])('미래·존재하지 않는 입력 날짜를 거절한다', (input) => {
    expect(calculateCarePlan(outlet, input, today).kind).toBe('invalid');
  });
});

describe('사용자에게 남는 기록', () => {
  const input = { ...empty, purchaseDate: '2025-06-01', lastCareDate: '2026-10-24' };
  const result = calculateCarePlan(outlet, input, today);
  if (result.kind !== 'ready') throw new Error('fixture due date missing');

  it('행동 이름에 확인이 있으면 달력 제목에 되풀이하지 않는다', () => {
    const fridge = CARE_PLAN_PRODUCTS.find((product) => product.modelNumber === 'T873MEE111')!;
    const item = fridge.items.find((entry) => entry.id === 'cooling')!;
    const chosen = { ...empty, chosenDate: '2026-11-05' };
    const due = calculateCarePlan(item, chosen, today);
    if (due.kind !== 'ready') throw new Error('fixture due date missing');
    const ics = carePlanIcs(fridge, item, chosen, due, 'action-title', new Date('2026-10-28T00:00:00Z')).replace(/\r\n /g, '');
    expect(ics).toContain(`SUMMARY:${fridge.title} ${item.title}\r\n`);
    expect(ics).not.toContain('확인 확인');
  });

  it('원문·조건·모델을 기록하고 날짜를 한 번만 달력에 넣는다', () => {
    const record = carePlanRecord(coway, outlet, input, result);
    expect(record).toContain('CHPI-7400N');
    expect(record).toContain('구입일: 2025-06-01 · 계산에 사용하지 않음');
    expect(record).toContain('마지막 관리일: 2026-10-24');
    expect(record).toContain('확인 기준일: 2026-10-31');
    // 결과와 기록에서 사용자 입력·계산값·공식 주기를 구별한다.
    expect(record).toContain('[사용자 입력] 마지막 관리일: 2026-10-24');
    expect(record).toContain('[계산값] 확인 기준일: 2026-10-31');
    expect(record).toContain('날짜의 근거: [공식 자료]');
    expect(record).toContain(outlet.sourceUrl);
    expect(record).not.toContain('/products/');
    const ics = carePlanIcs(coway, outlet, input, result, 'test-123', new Date('2026-10-28T00:00:00.000Z'));
    expect(ics).toContain('DTSTART;VALUE=DATE:20261031\r\n');
    expect(ics).toContain('DTEND;VALUE=DATE:20261101\r\n');
    expect(ics).toContain('UID:test-123@salimlab.kr');
    expect(ics).not.toContain('RRULE');
    expect(ics.replace(/\r\n /g, '')).toContain(`URL:${outlet.sourceUrl}`);
    expect(ics).toContain('BEGIN:VEVENT');
    expect(ics).toContain('END:VCALENDAR\r\n');
    expect(ics.split('\r\n').every((line) => new TextEncoder().encode(line).length <= 75)).toBe(true);
  });

  it('일정표의 신규 선택은 25개 모델 80개 항목이고 자동 계산은 5개 모델 9개 항목이다', () => {
    const html = renderToStaticMarkup(createElement(CarePlanPage));
    const models = CARE_PLAN_PRODUCTS.filter(isSelectableCareProduct);
    expect(models).toHaveLength(25);
    const items = models.flatMap((product) => product.items);
    expect(items).toHaveLength(80);
    expect(models.filter((product) => product.items.some((item) => item.interval))).toHaveLength(5);
    expect(items.filter((item) => item.interval)).toHaveLength(9);
    expect(html).toContain('5개 모델의 9개 항목');
    expect(html.match(/<option value="/g)).toHaveLength(models.length + 2);
    for (const product of CARE_PLAN_PRODUCTS) {
      const excluded = ['무선이어폰', 'TV'].includes(product.category);
      expect(html.includes(`<option value="${product.modelNumber}"`), product.modelNumber).toBe(!excluded);
    }
    expect(html).toContain('정확한 모델과 항목을 고르세요');
    expect(html).toContain('다음 확인 일정');
  });
});
