import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import sitemap from '@/app/sitemap';
import { ADSENSE_CLIENT_ID, SITE_URL } from '@/lib/constants';

const ROOT = process.cwd();
const APP_DIR = join(ROOT, 'src/app');
const read = (p: string) => readFileSync(join(ROOT, p), 'utf-8');

describe('ads.txt', () => {
  const raw = read('public/ads.txt');

  it('정확히 한 줄이고 일반 텍스트다', () => {
    const lines = raw.trim().split('\n');
    expect(lines).toHaveLength(1);
    expect(raw).not.toMatch(/<[a-z!/]/i); // HTML이 아니다
  });

  it('IAB 형식과 정확히 일치한다', () => {
    expect(raw.trim()).toBe('google.com, pub-5040630448523471, DIRECT, f08c47fec0942fa0');
  });

  it('게시자 ID가 코드의 ADSENSE_CLIENT_ID와 일치한다', () => {
    const publisherId = raw.trim().split(',')[1].trim(); // 'pub-...'
    // ADSENSE_CLIENT_ID는 'ca-' 접두사가 붙은 형태다
    expect(ADSENSE_CLIENT_ID).toBe(`ca-${publisherId}`);
  });
});

/**
 * 화면 문구도 데이터와 같은 기준을 따른다.
 *
 * 2026-08-24에 홈(`src/app/page.tsx`)이 "정가와 실거래가는 다릅니다 … 제품별 월 유지비를
 * 함께 보세요"라고 안내하고 있었다. 두 표기 모두 그 전에 폐기한 것이고, 월 유지비는
 * 카탈로그에서 65건 전량 삭제한 값이다. 데이터 쪽 테스트는 .ts만 보기 때문에 .tsx에 박힌
 * 같은 문장을 놓쳤다.
 *
 * 주석은 검사 대상이 아니다 — "왜 지웠는지" 적어 둔 설명까지 막으면 기록을 잃는다.
 */
describe('화면 문구가 폐기한 표기를 쓰지 않는다', () => {
  const stripComments = (s: string) =>
    s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

  const uiFiles = (): { path: string; source: string }[] => {
    const out: { path: string; source: string }[] = [];
    const walk = (dir: string) => {
      if (!existsSync(dir)) return;
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        if (e.name.startsWith('.')) continue;
        const full = join(dir, e.name);
        if (e.isDirectory()) walk(full);
        else if (e.name.endsWith('.tsx')) {
          out.push({ path: relative(ROOT, full), source: stripComments(readFileSync(full, 'utf-8')) });
        }
      }
    };
    walk(join(ROOT, 'src/app'));
    walk(join(ROOT, 'src/components'));
    return out;
  };

  // '실거래가'는 정가와 짝을 이루던 표기다. 데이터에서 streetPrice를 지웠으니 화면에서도 쓰지 않는다.
  // 다만 /methodology는 "예전에는 이렇게 했고 지금은 안 한다"를 설명해야 해서 예외로 둔다.
  it("'실거래가' 표기가 화면에 남아 있지 않다", () => {
    const offenders = uiFiles()
      .filter((f) => !f.path.endsWith('src/app/methodology/page.tsx'))
      .filter((f) => f.source.includes('실거래가'))
      .map((f) => f.path);
    expect(offenders, `실거래가 표기가 남은 화면: ${offenders.join(', ')}`).toEqual([]);
  });

  // "월 유지비/월 전기요금을 보라"고 안내하는 문구. 값이 하나도 없으므로 빈 곳을 가리키게 된다.
  it('없는 월 유지비를 보라고 안내하지 않는다', () => {
    const offenders = uiFiles()
      .filter((f) => /월\s*유지비를?\s*(함께\s*)?(보|확인)/.test(f.source))
      .map((f) => f.path);
    expect(offenders, `없는 값을 안내하는 화면: ${offenders.join(', ')}`).toEqual([]);
  });
});

/** src/app 아래 page.tsx / not-found.tsx 를 전부 모은다 */
function appEntryFiles(): { route: string; file: string; source: string }[] {
  const out: { route: string; file: string; source: string }[] = [];
  const walk = (dir: string) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, e.name);
      if (e.isDirectory()) {
        if (e.name.startsWith('.')) continue;
        walk(full);
      } else if (e.name === 'page.tsx' || e.name === 'not-found.tsx') {
        out.push({
          route: relative(APP_DIR, full),
          file: full,
          source: readFileSync(full, 'utf-8'),
        });
      }
    }
  };
  walk(APP_DIR);
  return out;
}

/** JSX로 광고 컴포넌트를 실제 렌더하는가. 주석 속 언급에 걸리지 않도록 태그 형태로 찾는다 */
const RENDERS_AD = /<AdSenseScript\b/;

/** 광고 스크립트를 넣기로 한 라우트(2026-12-27 결정 D8). 도구·정책·소개·문의·404는 제외한다. */
const AD_BEARING_ROUTES = new Set([
  'page.tsx',
  'error-codes/page.tsx',
  'error-codes/[brand]/page.tsx',
  'blog/page.tsx',
  'error-codes/SKMagic/dishwasher/e4/page.tsx',
  'error-codes/Haier/air-conditioner/f25/page.tsx',
  'error-codes/Cuckoo/dishwasher/e4/page.tsx',
  'blog/[slug]/page.tsx',
]);

describe('광고 스크립트 배치', () => {
  const entries = appEntryFiles();

  it('루트 레이아웃에는 광고 스크립트가 없다 (404까지 따라붙지 않도록)', () => {
    const layout = read('src/app/layout.tsx');
    expect(layout).not.toContain('adsbygoogle');
    expect(layout).not.toMatch(RENDERS_AD);
  });

  it('소유권 확인용 메타태그는 레이아웃에 남아 있다', () => {
    const layout = read('src/app/layout.tsx');
    expect(layout).toContain('google-adsense-account');
    expect(layout).toContain('ADSENSE_CLIENT_ID');
  });

  it('404 화면은 광고 스크립트를 렌더하지 않는다', () => {
    const notFound = entries.find((e) => e.route === 'not-found.tsx');
    expect(notFound, 'not-found.tsx를 찾지 못함').toBeDefined();
    expect(notFound!.source).not.toMatch(RENDERS_AD);
    expect(notFound!.source).not.toContain('adsbygoogle');
  });

  it('허용된 라우트만 광고 스크립트를 렌더한다', () => {
    const rendering = entries
      .filter((e) => RENDERS_AD.test(e.source))
      .map((e) => e.route)
      .sort();
    expect(rendering).toEqual([...AD_BEARING_ROUTES].sort());
  });

  it('adsbygoogle URL을 직접 쓰는 곳은 AdSenseScript 컴포넌트뿐이다', () => {
    const offenders = entries.filter((e) => e.source.includes('pagead2.googlesyndication.com'));
    expect(offenders.map((e) => e.route)).toEqual([]);
    expect(read('src/components/adsense-script.tsx')).toContain('pagead2.googlesyndication.com');
  });

  it('정책·안내 페이지에는 광고를 싣지 않는다', () => {
    for (const route of ['about', 'contact', 'privacy', 'terms', 'editorial-policy', 'methodology']) {
      const e = entries.find((x) => x.route === `${route}/page.tsx`);
      expect(e, `${route}/page.tsx 없음`).toBeDefined();
      expect(e!.source, `${route}에 광고가 실림`).not.toMatch(RENDERS_AD);
    }
  });

  it('개인정보처리방침은 Google 광고 데이터 수집·공유 기술을 고지한다', () => {
    const privacy = read('src/app/privacy/page.tsx');
    const renderedText = privacy.replace(/\s+/g, ' ');
    for (const disclosure of ['쿠키를 저장하거나 기존 쿠키를 읽을 수 있습니다', '웹 비콘', 'IP 주소', '기타 식별자', '수집·공유·이용']) {
      expect(renderedText, `${disclosure} 고지 없음`).toContain(disclosure);
    }
    expect(privacy).toContain('https://policies.google.com/technologies/partner-sites');
  });
});

// 빌드 산출물이 있으면 실제 HTML도 확인한다. `npm run build` 전에는 건너뛴다.
const OUT = join(ROOT, 'out');
const hasBuild = existsSync(join(OUT, '404.html'));

describe.skipIf(!hasBuild)('빌드 산출물 검증 (out/)', () => {
  it('404.html에 adsbygoogle이 없다', () => {
    expect(readFileSync(join(OUT, '404.html'), 'utf-8')).not.toContain('adsbygoogle');
  });

  it('사이트맵의 홈·에러코드·글 화면에만 광고 스크립트가 있다', () => {
    const htmlFiles = (readdirSync(OUT, { recursive: true, withFileTypes: false }) as string[])
      .filter((file) => file.endsWith('.html'));
    const withAds = htmlFiles.filter((file) => readFileSync(join(OUT, file), 'utf-8').includes('adsbygoogle.js'));
    const expected = sitemap()
      .map((entry) => entry.url.slice(SITE_URL.length).replace(/^\//, ''))
      .filter((path) => path === '' || /^(error-codes|blog)(\/|$)/.test(path))
      .map((path) => `${path || 'index'}.html`);
    // 홈 1, 에러코드 모음 1, 허브 7(하이얼은 상세로 통합), 상세 3, 글 목록 1, 글 9
    expect(expected).toHaveLength(22);
    expect(withAds.sort()).toEqual(expected.sort());
  });

  it('소유권 확인 메타태그는 홈과 404에 남는다', () => {
    expect(readFileSync(join(OUT, 'index.html'), 'utf-8')).toContain(`<meta name="google-adsense-account" content="${ADSENSE_CLIENT_ID}"`);
    expect(readFileSync(join(OUT, '404.html'), 'utf-8')).toContain('google-adsense-account');
  });

  it('/ads.txt가 존재하고 HTML이 아니다', () => {
    const p = join(OUT, 'ads.txt');
    expect(existsSync(p)).toBe(true);
    const body = readFileSync(p, 'utf-8');
    expect(body.trim()).toBe('google.com, pub-5040630448523471, DIRECT, f08c47fec0942fa0');
    expect(body).not.toMatch(/<[a-z!/]/i);
  });
});
