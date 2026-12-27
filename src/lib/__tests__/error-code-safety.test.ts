// @vitest-environment jsdom
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import CuckooE4 from '@/app/error-codes/Cuckoo/dishwasher/e4/page';
import SkMagicE4 from '@/app/error-codes/SKMagic/dishwasher/e4/page';
import HaierF25 from '@/app/error-codes/Haier/air-conditioner/f25/page';
import { getErrorCodeCategoryNote } from '@/lib/data/error-codes/category-notes';
import { ERROR_CODE_EDITORIAL } from '@/lib/data/editorial/error-code-editorial';
import { ROBOROCK_ACTIONS } from '@/lib/data/error-codes/actions/roborock';
import { getStaticActionPlan } from '@/lib/error-action';
import { restartAfterErrorCode } from '@/lib/data/blog/posts/restart-after-error-code';
import { dishwasherCodesCuckooSkmagic } from '@/lib/data/blog/posts/dishwasher-codes-cuckoo-skmagic';

function render(page: typeof HaierF25) {
  return new DOMParser().parseFromString(renderToStaticMarkup(createElement(page)), 'text/html');
}

describe('에러코드 안전 조건과 모델 범위', () => {
  it('LG 냉장고는 가스 누출, 비정상 소리·냄새·연기, 버튼이 듣지 않는 경우 순으로 안내한다', () => {
    for (const note of [getErrorCodeCategoryNote('냉장고'), getErrorCodeCategoryNote('냉장고', 'LG'), ERROR_CODE_EDITORIAL.LG.covers]) {
      expect(note).toMatch(/가스.*소리·냄새·연기.*전원을 차단.*버튼이 듣지 않고.*에러 코드.*전원을 끄지 말고/);
      expect(note).toContain('6·7·14~15쪽');
    }
    expect(ERROR_CODE_EDITORIAL.LG.covers).toContain('「전원을 끄지 말고 바로 LG전자 서비스 센터(1544-7777)로 연락하여 수리 기사와 통화하세요.」');
  });

  it.each([CuckooE4, SkMagicE4])('E4 상세에서 젖은 곳을 먼저 확인한다', (page) => {
    const steps = render(page).querySelector('#now-heading + ol')!.textContent;
    expect(steps).toMatch(/손과 플러그·콘센트 주변.*만지지 말고 물러나 연락.*모두 말랐을 때만 전원을 끄고 플러그를 뽑/);
    expect(steps.indexOf('젖')).toBeLessThan(steps.indexOf('전원을 끄고'));
  });

  it('DWA19 청소 전 첫 단계에 급수·전원 차단과 냉각을 놓는다', () => {
    const page = render(SkMagicE4);
    expect(page.querySelector('#dwa19 li')!.textContent).toMatch(/젖.*급수밸브.*전원을 끈 뒤 플러그를 뽑.*약 30분.*충분히 식/);
    expect(page.querySelector('a[href$="DWA19R0P00BL/Manual.htm"]')).not.toBeNull();
  });

  it('DWA2900은 상세와 두 글에서 모두 조치 전 문의로 분리한다', () => {
    const page = render(SkMagicE4);
    const notice = page.getElementById('dwa2900')!.textContent;
    expect(notice).toMatch(/제목.*연결 제품.*본문.*조치 전.*1600-1661/);
    expect(notice).not.toMatch(/1~2일|재연결/);
    expect(page.getElementById('dwa29')!.textContent).toMatch(/DWA2910·2920·2930.*1~2일/);
    for (const post of [dishwasherCodesCuckooSkmagic, restartAfterErrorCode]) {
      const rows = post.sections.flatMap((section) => section.table?.rows ?? []);
      const row = rows.find(({ label }) => label.includes('DWA2900'))!;
      expect(row.label).not.toContain('2910');
      expect(row.values.join(' ')).toMatch(/제목.*연결 제품.*본문.*조치 전.*1600-1661/);
      expect(row.values.join(' ')).not.toMatch(/1~2일|재연결/);
      expect(rows.find(({ label }) => label.includes('DWA2910'))?.values.join(' ')).toContain('1~2일');
    }
  });

  it('F25는 외기와 안전 조건을 먼저 확인하고 10초 재시작을 한 번만 안내한다', () => {
    const page = render(HaierF25);
    expect(page.body.textContent).toContain('확인하지 못한 코드 E1~E6·F1');
    expect(page.querySelector('a[href="/error-codes/Haier"]')).toBeNull();
    const steps = page.querySelector('[aria-labelledby="steps-heading"]')!.textContent!;
    expect(steps).toMatch(/정확히 0℃.*기온을 모를 때.*보류.*0℃ 미만.*안전 문제가 없을 때만 한 번.*10초/);
    const rows = restartAfterErrorCode.sections.flatMap((section) => section.table?.rows ?? []);
    expect(rows.find(({ label }) => label.includes('F25'))?.values[0]).toBe('다시 켜기');
    expect(rows.find(({ label }) => label.includes('TC5'))?.values).toEqual(['기다렸다 켜기', expect.stringContaining('2~3분'), expect.any(String)]);
    const section = restartAfterErrorCode.sections.find(({ body }) => body.join('').includes('하이얼 F25'))!;
    expect(section.heading).toContain('다시 켜는 코드');
    expect(section.links?.find(({ href }) => href.endsWith('/f25'))?.label).toContain('CTH06QBW·CTH10QBW');
    expect(section.body.join(' ')).toMatch(/모델을 적지 않은 공용 FAQ는.*30초.*DWA-81.*이 단계가 없/);
  });

  it('로보락 센서·접점 청소 전에 본체와 도크의 전원을 분리한다', () => {
    const guides = ROBOROCK_ACTIONS.guides.filter(({ code }) => code === 'Error 4' || code === 'Error 13');
    expect(guides).toHaveLength(3);
    for (const guide of guides) {
      const steps = getStaticActionPlan(guide).steps.join(' ');
      expect(steps).toMatch(/로봇 전원을 끄고 도크 플러그를 뽑.*마른 천으로 닦/);
      expect(steps.indexOf('도크 플러그')).toBeLessThan(steps.indexOf('닦'));
    }
  });
});
