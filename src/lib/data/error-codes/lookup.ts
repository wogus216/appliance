import { BRAND_LABELS } from '@/lib/constants';
import { getBrandProfile } from '@/lib/data/brands';
import { getBrandErrorCodes, getErrorCodeBrands, getErrorCodeEntryHref, splitDisplayCodes } from '@/lib/error-codes';
import type { LookupBrand, LookupEntry, LookupModel } from '@/lib/error-code-lookup';
import { getEntryActionGuides, SKMAGIC_F9_ACTION_GUIDE } from './action-guides';
import { KITURAMI_GUIDE_PATH, KITURAMI_LINES, KITURAMI_LINE_ROWS } from './kiturami-lines';
import { SKMAGIC_E4_FAQ_CHECKED_AT, SKMAGIC_E4_MODEL_GROUPS, SKMAGIC_E4_PATH, skMagicDishwasherFaqUrl } from './skmagic-e4';

const skMagicE4Models = SKMAGIC_E4_MODEL_GROUPS.flatMap((group) => group.models.map((model) => ({
  model,
  href: `${SKMAGIC_E4_PATH}#${group.anchor}`,
  manualUrl: skMagicDishwasherFaqUrl(group.faqId),
  manualLabel: `SK인텔릭스서비스 ${group.models.join('·')} 공식 FAQ`,
  checkedAt: SKMAGIC_E4_FAQ_CHECKED_AT,
  summary: group.summary,
  stopCondition: group.stopCondition,
})));

const WASHER_GUIDE_PATH = '/blog/samsung-washer-check-codes';

/**
 * 삼성 세탁기 글이 풀어 쓴 공통 점검 코드. 허브에는 모델 설명서로 확인한 5C만 있어서,
 * 이 목록이 없으면 글이 있는 코드를 검색해도 "찾지 못했다"고 답한다.
 * 묶음은 글의 근거 주석(삼성전자서비스 solution/1571074 등)을 따른다.
 */
const SAMSUNG_WASHER_GUIDE_ENTRIES: LookupEntry[] = ([
  ['4C / 4E', 1, '급수 점검'],
  ['5C / 5E / SC / SE / E2', 2, '배수 점검'],
  ['UE / Ub / U6', 3, '탈수 불균형'],
  ['dC / dE', 4, '도어 점검'],
  ['LC / LE', 4, '누수 감지'],
  ['oC / oF', 0, '물 수위 감지 이상'],
  ['HC / HE', 0, '세탁 히터 동작 이상'],
  ['FC / FE', 0, '건조 팬 모터 동작 이상'],
] as const).map(([code, section, description]) => ({
  category: '세탁기',
  code,
  description,
  productLines: ['드럼세탁기'],
  href: `${WASHER_GUIDE_PATH}#section-${section}`,
  models: [],
  scopeNote: '삼성전자서비스 드럼세탁기 공통 안내를 풀어 쓴 글입니다. 내 모델의 화면과 설명서를 먼저 확인하세요.',
}));

/** 허브 카드가 없는 귀뚜라미 제품군·번호. 글에 표가 있으면 그 표로, 없으면 제품군의 공식 페이지로 보낸다. */
const KITURAMI_LINE_ENTRIES: LookupEntry[] = KITURAMI_LINE_ROWS.map(({ code, lines, description, action, section }) => ({
  category: '가스보일러',
  code,
  description,
  productLines: KITURAMI_LINES.filter((line) => lines.includes(line.id)).map((line) => line.name),
  ...(section ? { href: `${KITURAMI_GUIDE_PATH}#section-${section}` } : {}),
  models: [],
  action,
}));

const DISHWASHER_GUIDE_PATH = '/blog/dishwasher-codes-cuckoo-skmagic';
const RESTART_GUIDE_PATH = '/blog/restart-after-error-code';
const DISHWASHER_CHECKED_AT = '2026-12-27';
const cuckooPdf = (file: string) => `https://cdn.cuckoo.co.kr/upload_cuckoo/_bo_rep/manual/file_${file}.pdf`;

// 쿠쿠 설명서 「에러코드 발생시 대처방법」. 쪽과 모델은 식기세척기 글의 근거 주석과
// research/evidence/2026-10-29/error-actions/skmagic-cuckoo-roborock.md:80-87을 따른다.
const CUCKOO_HEATER_MODELS = [
  { model: 'CDW-CS0620T', aliases: ['CDW-CS0620TWE'], manualUrl: cuckooPdf('42564d7e-2cf0-4afa-a733-16ec86be146a'), manualLabel: '쿠쿠 CDW-CS0620T 설명서 인쇄 26쪽' },
  { model: 'CDW-CS0610T', aliases: ['CDW-CS0610TW', 'CDW-CS0610TGP', 'CDW-CS0610TGW'], manualUrl: cuckooPdf('81c59aac-9db5-4986-99d1-bb7727c8bacd'), manualLabel: '쿠쿠 CDW-CS0610T 설명서 인쇄 26쪽' },
  { model: 'CDW-BD0610T', aliases: ['CDW-BD0610TB', 'CDW-BD0610TG'], manualUrl: cuckooPdf('510811c7-6e60-4e0a-a8a8-a02cc66427cd'), manualLabel: '쿠쿠 CDW-BD0610T·BD0620T 설명서 인쇄 25쪽' },
  { model: 'CDW-BD0620T', aliases: ['CDW-BD0620TB', 'CDW-BD0620TW'], manualUrl: cuckooPdf('510811c7-6e60-4e0a-a8a8-a02cc66427cd'), manualLabel: '쿠쿠 CDW-BD0610T·BD0620T 설명서 인쇄 25쪽' },
];
const CUCKOO_BS_MODELS = [
  { model: 'CDW-BS0310T', aliases: ['CDW-BS0310TWE'], manualUrl: cuckooPdf('1485a9e8-af7f-4595-9393-99e30f350a22'), manualLabel: '쿠쿠 CDW-BS0310T 설명서 인쇄 26쪽' },
];
/** 허브 카드의 모델 이름과 같은 설명서가 적용되는 다른 표기 */
const CUCKOO_MODEL_ALIASES: Record<string, string[]> = {
  'CDW-CS0620T Series': ['CDW-CS0620TWE'],
  'CDW-CS0610T Series': ['CDW-CS0610TW', 'CDW-CS0610TGP', 'CDW-CS0610TGW'],
  'CDW-BS0310T Series': ['CDW-BS0310TWE'],
  'CDW-BD0610TB': ['CDW-BD0610T'],
  'CDW-BD0620TB': ['CDW-BD0620T'],
};

const skMagicModels = (models: string[], faqId: string, title: string) => models.map((model) => ({
  model, manualUrl: skMagicDishwasherFaqUrl(faqId), manualLabel: `SK인텔릭스서비스 공식 FAQ 「${title}」`,
}));
const DWA28 = ['DWA2800', 'DWA2810', 'DWA2820'];
const DWA29 = ['DWA2900', 'DWA2910', 'DWA2920', 'DWA2930'];

// 카드 F1·F3·F5·F9와 같은 설명서·모델 범위. 모델 없이 찾으면 적용 범위를 확인하라는 공통 결과로 나온다.
const DWA81_FAULT_MODELS = SKMAGIC_F9_ACTION_GUIDE.models.map(({ model, manualUrl, manualLabel }) => ({ model, manualUrl, manualLabel }));

const DRY_SHUT_OFF = '손과 플러그·콘센트 주변이 모두 말랐을 때만 전원을 끄고 플러그를 뽑은 뒤, 급수 연결부를 잠그고 1588-8899에 문의하세요.';
const WET_STOP = '물이 보이면 다시 켜지 마세요. 손이나 전원 주변이 젖었으면 플러그를 만지지 말고 물러나 연락하세요.';
const RESTART_ONCE = '전원을 껐다 켜서 다시 시작하고, 같은 표시가 뜨면 1588-8899에 문의하세요.';

type DishwasherRow = {
  code: string;
  section: number;
  /** 식기세척기 글이 아니라 다른 글이 그 코드를 설명할 때 */
  guide?: string;
  description: string;
  action: string;
  stopCondition?: string;
  models: Pick<LookupModel, 'model' | 'aliases' | 'manualUrl' | 'manualLabel'>[];
};

function dishwasherEntries(rows: DishwasherRow[]): LookupEntry[] {
  return rows.map(({ code, section, guide = DISHWASHER_GUIDE_PATH, description, action, stopCondition, models }) => {
    const href = `${guide}#section-${section}`;
    return {
      category: '식기세척기', code, description, action, href, productLines: [],
      models: models.map((model) => ({ ...model, href, action, stopCondition, checkedAt: DISHWASHER_CHECKED_AT })),
    };
  });
}

/** 허브 카드에 없는 모델의 식기세척기 코드. 글의 표가 답을 갖고 있어 그 절로 보낸다. */
const DISHWASHER_GUIDE_ENTRIES: Record<string, LookupEntry[]> = {
  Cuckoo: dishwasherEntries([
    { code: 'E1', section: 2, description: '급수 점검', models: CUCKOO_HEATER_MODELS,
      action: '중간밸브, 단수, 수압, 급수호스를 차례로 확인하고 계속되면 1588-8899에 문의하세요.' },
    { code: 'E1', section: 2, description: '급수 점검(급수탱크의 물 부족)', models: CUCKOO_BS_MODELS,
      action: '급수탱크에 물을 더 채우세요. 물 부족 표시가 사라지면 코스가 이어집니다.' },
    { code: 'E3', section: 2, description: '히터 고온 점검', models: CUCKOO_HEATER_MODELS, action: RESTART_ONCE },
    { code: 'E3', section: 1, description: '히터 점검(E2와 같은 줄)', models: CUCKOO_BS_MODELS, action: RESTART_ONCE },
    { code: 'E4', section: 0, description: '누수 점검', models: CUCKOO_HEATER_MODELS, action: DRY_SHUT_OFF, stopCondition: WET_STOP },
    { code: 'E4', section: 0, description: '누수 점검', models: CUCKOO_BS_MODELS, stopCondition: WET_STOP,
      action: '작동음이 끝난 뒤, 손과 플러그·콘센트 주변이 모두 말랐을 때만 전원을 끄고 플러그를 뽑고 1588-8899에 문의하세요.' },
    { code: 'E6 / E7', guide: RESTART_GUIDE_PATH, section: 4, description: '온도센서 점검', models: CUCKOO_HEATER_MODELS, action: DRY_SHUT_OFF },
    { code: 'E10', guide: RESTART_GUIDE_PATH, section: 4, description: '비정상 급수', models: CUCKOO_HEATER_MODELS, action: DRY_SHUT_OFF, stopCondition: WET_STOP },
    { code: 'E14', section: 3, description: '세제 오사용', models: CUCKOO_BS_MODELS,
      action: '식기세척기 전용 세제를 알맞게 넣었는지 확인하고, 계속되면 1588-8899에 문의하세요.' },
  ]),
  SKMagic: dishwasherEntries([
    { code: 'E1', section: 2, description: '급수 이상', models: skMagicModels(DWA28, 'FAQ210104033067', '[E1] 표시가 떠요'),
      action: '중간밸브·단수·급수호스를 확인하세요. 손으로 물을 채운다면 만수 알림음이 울릴 때 멈추고, 계속되면 1600-1661에 문의하세요.' },
    { code: 'E1', section: 2, description: '급수 이상', models: skMagicModels(DWA29, 'FAQ210104033067', '[E1] 표시가 떠요'),
      action: '중간밸브, 단수, 수압, 급수호스를 차례로 확인하고 계속되면 1600-1661에 문의하세요.' },
    { code: 'E3', section: 2, description: '배수 이상 또는 온도 감지 이상', models: skMagicModels(DWA29, 'FAQ220420036662', '[E6] 표시가 떠요 (DWA2900/2910/2920/2930)'),
      action: '물이 남아 있으면 거름망과 배수호스를 보세요. 물이 다 빠졌는데도 E3가 남으면 1600-1661에 문의하세요.' },
    { code: 'E6', section: 2, description: '온도 감지 이상(E3·E7로 표시되기도 함)', models: skMagicModels(DWA29, 'FAQ220420036662', '[E6] 표시가 떠요 (DWA2900/2910/2920/2930)'),
      action: '1600-1661에 모델명과 화면 표시를 알려 점검을 요청하세요.' },
    { code: 'E7', section: 2, description: '온도 감지 이상(E3·E6으로 표시되기도 함)', models: skMagicModels(DWA29, 'FAQ220420036663', '[E7] 표시가 떠요 (DWA2900/2910/2920/2930)'),
      action: '1600-1661에 모델명과 화면 표시를 알려 점검을 요청하세요.' },
    { code: 'E5', section: 3, description: '제품 하부 누수 감지(공식 FAQ에 적용 모델 표기 없음)', models: [],
      action: '다시 켜지 마세요. 손이나 플러그·콘센트 주변이 젖었으면 만지지 말고 물러나 1600-1661에 연락하세요. 안전하게 닿을 때만 중간밸브를 잠그세요.' },
    { code: 'F2 / F4 / F6 / F7 / F8', guide: RESTART_GUIDE_PATH, section: 4, description: '기능 이상(공용 FAQ는 내부 센서 이상·누수·단선을 감지한 표시로 설명)', models: DWA81_FAULT_MODELS,
      action: '손과 플러그·콘센트 주변이 모두 말랐을 때만 전원을 끄고 플러그를 뽑은 뒤, 중간밸브를 잠그고 1600-1661에 문의하세요.',
      stopCondition: '다시 켜서 시험하지 마세요. 손이나 전원 주변이 젖었으면 플러그를 만지지 말고 물러나 연락하세요.' },
  ]),
};

const EXTRA_ENTRIES: Record<string, LookupEntry[]> = {
  Samsung: SAMSUNG_WASHER_GUIDE_ENTRIES,
  Kiturami: KITURAMI_LINE_ENTRIES,
  ...DISHWASHER_GUIDE_ENTRIES,
};

// 허브 항목의 설명에 이미 적힌 다른 표기. 삼성 공통 코드표(solution/1481874)는 C101·E101을 한 행에 싣고,
// LG 공용 안내(20153004158622·20155399741079·20153004125968)는 dH·CF·CO를 F dH·r dH·Er dH·Er CF·Er CO로도 적는다.
const WRITTEN_ALIASES: Record<string, Record<string, string[]>> = {
  Samsung: { E101: ['C101'] },
  LG: { dH: ['F dH', 'r dH', 'Er dH'], CF: ['Er CF'], CO: ['Er CO'] },
};

// research/evidence/2026-10-29/error-actions/boilers.md:66-67,104,111,125 및
// boilers.json:148,592. 앞자리를 추정하지 않고 설명서에 기록된 표기만 연결한다.
const KITURAMI_ALIASES = [
  { productLine: '거꾸로 IN AD', codes: [
    ['01', 'E0 01'], ['04', 'E2 04', '수온센서 이상'], ['05', 'E2 05', '과열센서 이상'], ['07', 'E1 07'],
    ['10', 'E1 10'], ['95', 'E4 95'], ['97', 'E2 97'],
  ] },
  { productLine: '거꾸로 IoT 콘덴싱', codes: [['01', 'E01'], ['97', 'E97'], ['98', 'E98']] },
] as const;

function getAliases(brand: string, entry: LookupEntry): LookupEntry['aliases'] {
  const { category, code, productLines, models } = entry;
  if (brand === 'Kiturami' && category === '가스보일러') {
    const tokens = splitDisplayCodes(code);
    return KITURAMI_ALIASES.flatMap(({ productLine, codes }) => {
      if (!productLines.includes(productLine)) return [];
      return codes.flatMap(([token, alias, description]) =>
        tokens.includes(token) ? [{ code: alias, token, productLine, description }] : []
      );
    });
  }
  const written = WRITTEN_ALIASES[brand]?.[code];
  if (written) return written.map((alias) => ({ code: alias, token: code }));
  // 같은 근거 폴더 skmagic-cuckoo-roborock.md:60-61(FAQ 제목과 표), 91-93(Error 4의 번호).
  if (!models.length) return;
  if (brand === 'SKMagic' && category === '정수기' && code === 'F:01' &&
    models.every(({ model }) => ['WPU-IAC425', 'WPU-IAC506', 'WPU-IAC606'].includes(model))) {
    return [{ code: 'F01', token: code }];
  }
  if (brand === 'Roborock' && category === '로봇청소기' && code === 'Error 4' &&
    models.every(({ model }) => ['S7', 'S8 Pro Ultra', 'Qrevo Curv'].includes(model))) {
    return [{ code: '4', token: code }];
  }
}

export function getErrorCodeLookupBrands(): LookupBrand[] {
  return getErrorCodeBrands().map((brand) => ({
    brand,
    label: BRAND_LABELS[brand] ?? brand,
    serviceUrl: getBrandProfile(brand)?.serviceCenter?.sourceUrl,
    ...(brand === 'Kiturami' ? { lines: KITURAMI_LINES.map(({ name, url }) => ({ name, url })) } : {}),
    entries: [...getBrandErrorCodes(brand).flatMap(({ category, entries }) => entries.map((entry) => {
      const href = getErrorCodeEntryHref(brand, category, entry);
      const models = getEntryActionGuides(brand, category, entry)
        .filter((guide) => guide.modelKind !== 'product-line')
        .flatMap((guide) => guide.models.map(({ model, manualUrl, manualLabel, checkedAt }) => ({
          model,
          manualUrl,
          manualLabel,
          checkedAt,
          ...(brand === 'Cuckoo' && CUCKOO_MODEL_ALIASES[model] ? { aliases: CUCKOO_MODEL_ALIASES[model] } : {}),
          href: guide.anchor ? `${guide.href}#${guide.anchor}` : guide.href,
        })));
      const item: LookupEntry = {
        category,
        code: entry.code,
        description: entry.description,
        // 04/05의 IN AD는 조치 카드 대신 코드 본문에 설명서 표기와 함께 실려 있다.
        productLines: (entry.productLines ?? []).map((line) => line.replace(/\(설명서 표기 .+\)$/, '')),
        href,
        models: href === SKMAGIC_E4_PATH ? [...models, ...skMagicE4Models] : models,
      };
      const aliases = getAliases(brand, item);
      if (aliases?.length) item.aliases = aliases;
      return item;
    })), ...(EXTRA_ENTRIES[brand] ?? [])],
  }));
}
