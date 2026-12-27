// 브랜드 허브와 해설 글을 잇는 문장과 링크.
//
// 허브에서 해설 글로 가는 길이 없어 같은 코드를 풀어 쓴 표를 지나치기 쉬웠다(2026-12-27 3라운드 심사).
// 문장은 브랜드마다 원문을 대조해 실제로 갈린 지점을 적는다. 같은 문장을 이름만 바꿔 쓰지 않는다.
// 근거는 링크한 글의 근거 주석에 있다. 해당하는 글이 없는 브랜드(로보락)는 비워 둔다.

export type HubGuideLink = { label: string; href: string };

export type HubGuide = {
  /** 이 허브가 다루는 범위. 여러 제품군 가운데 일부만 다룰 때만 적는다 */
  coverage?: { text: string; link: HubGuideLink };
  finding: string;
  links: HubGuideLink[];
  /** 허브 앵커별로 붙이는 글 링크 */
  entries: Record<string, HubGuideLink>;
};

const KITURAMI = '/blog/kiturami-codes-by-product';
const DISHWASHER = '/blog/dishwasher-codes-cuckoo-skmagic';
const RESTART = '/blog/restart-after-error-code';
const WASHER = '/blog/samsung-washer-check-codes';

const KITURAMI_98 = { label: '98의 뜻을 제품군별로 비교한 표', href: `${KITURAMI}#section-1` };
const KITURAMI_10 = { label: '10의 뜻을 제품군별로 비교한 표', href: `${KITURAMI}#section-1` };
const LG_CONFLICT = { label: '설명서와 공용 안내가 엇갈릴 때 무엇을 따를지', href: `${RESTART}#section-5` };

export const HUB_GUIDES: Record<string, HubGuide> = {
  Kiturami: {
    coverage: {
      text: '거꾸로IN, 거꾸로 IN AD, 거꾸로IIHi, 4번 타는, 거꾸로 IoT 콘덴싱, AST 콘덴싱 여섯 제품군의 번호를 다룹니다. 98만 거꾸로 콘덴싱·NEW콘덴싱·하이핀까지 실었습니다. 나머지 제품군은 비교표에서 찾으세요.',
      link: { label: '귀뚜라미 25개 제품군 번호 비교표', href: KITURAMI },
    },
    finding: '25개 제품군의 자가진단 페이지를 대조하니 98의 뜻이 세 가지였습니다. 물 부족, 과열, 그리고 과열 또는 지진 감지입니다. 34도 응축수 배출 불량인 제품군과 센서 이상인 제품군이 나뉩니다.',
    links: [
      { label: '98·34·10·05를 제품군별로 비교한 표', href: `${KITURAMI}#section-1` },
      { label: 'E622·E294를 제품군별로 비교한 표', href: `${KITURAMI}#section-3` },
    ],
    entries: {
      'gas-boiler-98': KITURAMI_98,
      'gas-boiler-98-2': KITURAMI_98,
      'gas-boiler-98-3': KITURAMI_98,
      'gas-boiler-10': KITURAMI_10,
      'gas-boiler-10-2': KITURAMI_10,
      'gas-boiler-04-05': { label: '05와 34를 제품군별로 확인하는 방법', href: `${KITURAMI}#section-2` },
      'gas-boiler-e622': { label: 'E622에서 할 일이 갈리는 제품군', href: `${KITURAMI}#section-3` },
      'gas-boiler-e294-e495': { label: '다른 제품군의 E294 안내', href: `${KITURAMI}#section-3` },
    },
  },
  SKMagic: {
    finding: 'SK매직 식기세척기 E4는 모델에 따라 온수 급수, 거품·가열 불량, 물 넘침, 순환 불량으로 뜻이 갈립니다. E2는 급수 이상인데, 쿠쿠에서는 같은 E2가 히터 점검입니다.',
    links: [
      { label: 'SK매직과 쿠쿠의 E4·E2 비교표', href: DISHWASHER },
      { label: 'AU·E2·E4에서 다시 켜기까지 기다리는 시간', href: `${RESTART}#section-1` },
    ],
    entries: {
      'dishwasher-e4': { label: 'E4의 뜻을 모델별로 비교한 표', href: `${DISHWASHER}#section-0` },
      'dishwasher-e2': { label: 'E2가 급수인 모델과 히터인 모델', href: `${DISHWASHER}#section-1` },
      'dishwasher-e3': { label: 'DWA2900 계열의 E3가 다른 점', href: `${DISHWASHER}#section-2` },
      'dishwasher-au': { label: '다시 켜도 되는 코드의 조건', href: `${RESTART}#section-1` },
    },
  },
  Cuckoo: {
    finding: '쿠쿠 설명서 다섯 종을 대조하니 E4는 모두 누수 점검이었고, 히터 점검인 E2는 네 종에만 있었습니다. CDW-A0611TS·TW 코드표에는 E2 줄이 없습니다.',
    links: [
      { label: '쿠쿠와 SK매직의 E4·E2 비교표', href: DISHWASHER },
      { label: 'E4·E6·E7에서 다시 켜지 않고 연락하는 순서', href: `${RESTART}#section-4` },
    ],
    entries: {
      'dishwasher-e4': { label: 'E4의 뜻을 모델별로 비교한 표', href: `${DISHWASHER}#section-0` },
      'dishwasher-e2': { label: 'E2가 히터인 모델과 급수인 모델', href: `${DISHWASHER}#section-1` },
      'dishwasher-e3': { label: '쿠쿠 E3와 SK매직 E3의 차이', href: `${DISHWASHER}#section-2` },
    },
  },
  Samsung: {
    finding: '세탁기에 같은 5C가 떠도 여는 곳이 다릅니다. WF24A9500KE는 제품 앞쪽 뚜껑부터, WD25DB8995BZ는 세제함 앞 뚜껑부터 엽니다.',
    links: [
      { label: '세탁기 4C·5C·UE·dC·LC 해설', href: WASHER },
      { label: '건조기 TC5에서 2~3분 기다리는 조건', href: `${RESTART}#section-3` },
    ],
    entries: {
      'washer-5c': { label: '5C가 떴을 때 두 모델에서 여는 순서', href: `${WASHER}#section-2` },
      'dryer-tc5': { label: '기다렸다 켜는 코드의 조건', href: `${RESTART}#section-3` },
      'dryer-hc': { label: 'TC5와 HC에서 할 일이 다른 점', href: `${RESTART}#section-3` },
    },
  },
  LG: {
    finding: 'LG 냉장고는 문서끼리 말이 다릅니다. T873MEE111·S834MWW1D 설명서는 버튼이 듣지 않고 코드가 뜨면 전원을 끄지 말라고 하고, 공용 안내는 CO·CF·dH에서 플러그를 5분쯤 뽑아 두라고 합니다.',
    links: [{ label: '설명서와 공용 안내가 엇갈릴 때 무엇을 따를지', href: `${RESTART}#section-5` }],
    entries: {
      'refrigerator-cf': LG_CONFLICT,
      'refrigerator-co': LG_CONFLICT,
      'refrigerator-dh': LG_CONFLICT,
    },
  },
  Navien: {
    finding: '나비엔은 Er03과 E594·E615에서 전기코드를 뽑았다 꽂으라고 합니다. 다만 Er03은 가스가 들어오는지와 중간밸브부터 확인해야 하고, 봉인된 계량기 밸브는 직접 풀면 안 됩니다.',
    links: [{ label: '다시 켜기 전에 확인할 것', href: `${RESTART}#section-2` }],
    entries: {
      'gas-boiler-er03-e3-e003': { label: '다시 켜기 전에 확인할 것', href: `${RESTART}#section-2` },
      'gas-boiler-e594-e615': { label: '전기코드를 다시 꽂아도 되는 조건', href: `${RESTART}#section-1` },
    },
  },
};

/** 코드를 읽기 전에 먼저 볼 중단 조건. 허브 제목 바로 아래에 접지 않고 둔다 */
const DISHWASHER_STOP = '물이 새면 다시 켜지 마세요. 손이나 플러그·콘센트 주변이 젖었으면 만지지 말고 물러나 연락하고, 모두 말랐을 때만 전원을 끄고 플러그를 뽑으세요.';

const CATEGORY_STOPS: Record<string, string> = {
  식기세척기: DISHWASHER_STOP,
  정수기: DISHWASHER_STOP,
  냉장고: '가스 냄새가 나거나 누출이 의심되면 냉장고와 플러그를 만지지 말고 창문을 연 뒤 밖에서 연락하세요. 가스가 샐 우려가 없는데 이상한 소리·냄새·연기가 나면 손과 전원 주변이 모두 말랐을 때만 전원을 차단하고 연락하세요.',
  세탁기: '제품 밑면이 물에 잠겼으면 사용을 멈추고, 젖은 플러그·콘센트를 만지지 말고 물러나 연락하세요.',
  건조기: '이상한 소리·냄새·연기가 나면 사용을 멈추세요. 손과 플러그·콘센트 주변이 모두 말랐을 때만 전원을 차단하고 연락하세요.',
  에어컨: '같은 표시가 반복되면 초기화를 거듭하지 말고 서비스를 요청하세요. 차단기 내부와 배선에는 손대지 마세요.',
  로봇청소기: '손이나 플러그·콘센트 주변이 젖었으면 만지지 말고 물러나 연락하세요.',
};

const BRAND_STOPS: Record<string, string> = {
  Kiturami: '97·E297이 뜨거나 가스 냄새가 나면 전기·전화·불을 쓰지 말고, 손이 닿는 가스밸브를 잠그고 창문을 연 뒤 밖에서 가스회사나 1588-9000에 연락하세요.',
  Navien: '가스 냄새가 나거나 경보가 울리면 전기·전화·불을 쓰지 말고, 손이 닿는 가스밸브를 잠그고 창문을 연 뒤 밖에서 가스회사나 119에 연락하세요.',
};

export function getHubStopConditions(brand: string, categories: string[]): { text: string; categories: string[]; link?: { label: string; href: string } }[] {
  if (BRAND_STOPS[brand]) return [{ text: BRAND_STOPS[brand], categories, ...(brand === 'Kiturami' ? { link: { label: '97 가스 경보 때 할 일', href: '#gas-boiler-97' } } : {}) }];
  const merged = new Map<string, string[]>();
  for (const category of categories) {
    const text = CATEGORY_STOPS[category];
    if (text) merged.set(text, [...(merged.get(text) ?? []), category]);
  }
  return [...merged].map(([text, names]) => ({ text, categories: names }));
}
