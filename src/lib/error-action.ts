export type ActionSafety = '' | 'clear' | 'concern' | 'unknown';
export type ActionOutcome = 'not-tried' | 'repeated' | 'cleared';
/** 코드의 뜻 자체가 이 위험에 해당한다. 설정되면 contact가 원칙이고 예외는 테스트에 이름으로 적는다 */
export type ActionHazard = 'gas' | 'leak' | 'overheat' | 'electric';

export interface ErrorActionModel {
  model: string;
  manualUrl: string;
  manualLabel: string;
  checkedAt: string;
  /** 코드의 뜻을 제조사 FAQ에서 확인했으면 그 주소 */
  faqUrl?: string;
}

export interface ErrorActionGuide {
  id: string;
  brand: string;
  category: string;
  code: string;
  href: string;
  version: string;
  models: ErrorActionModel[];
  /**
   * 'product-line'은 모델 번호 대신 제조사가 코드를 공개한 제품군 단위로 적용한다(보일러).
   * 상담 기록에서 모델명 입력 대신 제품군을 고른다. 기본값은 정확한 모델명.
   */
  modelKind?: 'model' | 'product-line';
  serviceUrl: string;
  observationHint: string;
  /** 브랜드 허브 안의 카드에는 고유 앵커를 쓴다. 상세 안내의 기본값은 action-card. */
  anchor?: string;
  /** 「이럴 때는 멈추고 서비스에 연락」 목록. 허브 정적 HTML에 그대로 싣는다 */
  stopConditions?: string[];
  /** 확인 순서를 보완하는 허브 본문용 주의사항이나 출처 범위. */
  hubNote?: { text: string; sourceUrl?: string };
  hazard?: ActionHazard;
  /** 코드 자체가 가스 누설 경보다(귀뚜라미 97·E297). 상담 기록에서도 답변·제품군과 관계없이 경보 절차만 내보낸다 */
  gasAlarm?: true;
  /**
   * 근거 파일과 그 안의 항목. 테스트가 파일에서 hub·code로 항목을 찾아 모델 범위를 대조한다.
   * 허브 카드는 모두 가진다(2026-10-29, 카드 70/70 — error-action-coverage.test.ts가 검사). 2026-10-27 이전 카드 4개도
   * 원문을 다시 열어 legacy-cards.json에 남겼다. 상담 기록 폼에 넘기는 사본(code-action.tsx)만 페이로드를 줄이려고 뺀다.
   */
  evidence?: { file: string; hub: string; code: string };
  /** 같은 허브에 같은 (카테고리, 코드) 항목이 둘 이상일 때 이 카드가 붙는 항목 */
  hubScope?: { products?: string[]; productLines?: string[] };
  action:
    | { type: 'contact'; title: string; steps: string[] }
    | { type: 'check'; title: string; steps: string[] }
    | { type: 'cold-weather' };
}

export interface ErrorActionInput {
  model: string;
  safety: ActionSafety;
  outcome: ActionOutcome;
  observation: string;
  timing: string;
  tried: string;
  temperature: 'unknown' | 'below-zero' | 'at-least-zero';
}

export interface ErrorActionAdvice {
  kind: 'identify' | 'safety' | 'stop' | 'check' | 'contact' | 'record';
  title: string;
  steps: string[];
}

/**
 * 비교용 표기. 대소문자·공백만 맞추고, 설명서가 계열 이름으로 적은 'Series'는 그 계열 표기와 같게 본다
 * (쿠쿠 'CDW-CS0620T Series' = 'CDW-CS0620T'). 계열 표기 뒤에 글자가 더 붙은 모델명은 일치로 보지 않는다.
 */
export function normalizeActionModel(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toUpperCase().replace(/ SERIES$/, '');
}

/** 용량이나 모델명의 앞부분만으로 설명서 적용을 확정하지 않는다. */
export function matchActionModel(guide: ErrorActionGuide, model: string) {
  const exact = normalizeActionModel(model);
  if (!exact) return undefined;
  return guide.models.find((entry) => normalizeActionModel(entry.model) === exact);
}

/** 화면 표기. '거꾸로IN 가스보일러(제품군)'의 꼬리는 '적용 제품군' 표지와 겹쳐 뺀다. 회사 이름뿐인 나비엔은 품목을 남긴다. */
export function displayActionModel(model: string): string {
  return model.replace(/(?<!경동나비엔)\s*가스보일러\(제품군\)$/, '').replace(/\s*\(제품군\)$/, '');
}

const COLD_WEATHER_STEPS = [
  '외부 온도와 발생 시각을 기록하세요. 해당 설명서는 0℃ 미만에서 F25가 표시될 수 있다고 안내하지만 정상 상태를 확정하는 기준은 아닙니다.',
  '안전 문제가 없을 때 기기를 끄고 10초 뒤 다시 시작하는 것이 해당 모델 설명서의 조치입니다. 외기가 0℃ 이상이거나 표시가 반복되면 사용을 멈추고 서비스를 요청하세요.',
];
const COLD_WEATHER_UNCONFIRMED =
  '외기 온도가 확인되지 않았거나 0℃ 이상이면 저온 때문에 나타난 표시라고 판단할 수 없습니다. 재시작을 보류하고 모델명·표시·운전 모드를 공식 서비스에 전하세요.';

/**
 * 허브 정적 HTML에 싣는 다음 행동. 상담 기록의 분기(getErrorActionAdvice)와 같은 문장을 쓴다.
 * 저온 카드는 외기 조건을 먼저 묻는 흐름이라 확인 순서에 0℃ 기준을 함께 적는다.
 */
export function getStaticActionPlan(guide: ErrorActionGuide): { title: string; steps: string[] } {
  if (guide.action.type === 'cold-weather') {
    return { title: '외기 온도부터 확인하세요', steps: [...COLD_WEATHER_STEPS, COLD_WEATHER_UNCONFIRMED] };
  }
  return { title: guide.action.title, steps: guide.action.steps };
}

const WATER_CATEGORIES = ['식기세척기', '세탁기', '정수기'];

/** 상담 기록의 안전 질문. 가스기기는 가스 냄새·경보를, 물을 쓰는 기기는 누수를 함께 묻는다. */
export function getSafetySubject(guide: Pick<ErrorActionGuide, 'category'>): string {
  if (guide.category === '가스보일러') return '가스 냄새·가스 경보, 타는 냄새·연기, 누수·젖은 전원 부근';
  if (WATER_CATEGORIES.includes(guide.category)) return '누수·바닥의 물·누수감지 표시, 타는 냄새·연기, 젖은 전원 부근';
  return '타는 냄새·연기·젖은 전원 부근';
}

const GAS_STOP_STEPS = [
  '가스 냄새가 나거나 가스 경보가 표시되면 전기 스위치·플러그·휴대전화와 불을 쓰지 마세요. 보일러를 끄거나 다시 켜지도 마세요.',
  '손이 닿는 가스밸브를 잠그고 창문을 연 뒤, 밖으로 나가 가스회사나 119에 연락하세요. 밸브나 창문에 안전하게 갈 수 없으면 바로 나가세요.',
];

const DANGER_WORD = /가스(?!\s*(레인지|기기|밸브|보일러|오븐|공급|요금|계량기)|가?\s*(안\s*들어|끊))|경보|알람|감지기|일산화|(?<!\d)E?\s*(97|297)(?!\d)|사이렌|누수|누출|누설|새는|침수|잠겼?긴?\s*채|흥건|물바다|물난리|물기|축축|홍수|물(이|도)?\s*(많이|조금|계속|자꾸|막|좀|줄줄|뚝뚝|콸콸)?\s*(새|샌|샐|샘|샜|고[여였인임]|흐|흘|떨어|넘|들어[가간갔])|젖|연기|(?<!물)냄새|냄세|탄내|가스내|그을|그슬|(^|[^가-힣])불(이|길|꽃)?\s*(붙|났|나|남|튀|번|보)|화재|스파크|합선|누전|감전|찌릿|펑|폭발|터졌|터짐|녹았|녹음|(플러그|콘센트|전선|코드|기판|본체).{0,8}(탔|탄|탐|뜨거|뜨겁|녹)|(?<!번\s?)타(는|고|버)|탔|어지럽|두통|메스꺼|대피/;
/** 자유 입력에서 놓친 표현이 있어도 조치 앞에는 멈춤 조건이 먼저 보이게 한다. */
function safetyGuardStep(guide: ErrorActionGuide) {
  return `${getSafetySubject(guide)}이 하나라도 있거나 확인할 수 없으면 아래 단계를 하지 말고 물러나 연락하세요.`;
}

/** 「가스 냄새 없음」「누수는 없어요」「연기 안 나요」처럼 한 마디가 통째로 부정일 때만 위험 신호에서 뺀다. */
const DENIED = /^(가스\s*냄새|가스\s*경보|가스\s*누출|경보|타는\s*냄새|탄\s*냄새|냄새|연기|누수|물\s*샘|침수)(은|는|이|가|도)?\s*(전혀\s*)?(없음|없다|없어요|없었음|없습니다|없고|안\s*(남|나요|납니다|난다|나고)|나지\s*않(음|아요|습니다|고))$/;

/**
 * 안전 상태를 '없음'으로 골랐어도 자유 입력에 위험 신호가 있으면 조치를 내보내지 않는다.
 * 문장의 뜻을 다 알 수 없으므로 의심스러우면 멈춘다(「가스 냄새 나서 작동 안 함」을 부정으로 읽지 않는다).
 */
function mentionsDanger(input: ErrorActionInput) {
  return [input.observation, input.timing, input.tried]
    .flatMap((text) => text.split(/[.,;!?\n·/]|(?<=없고|나고|않고)\s/))
    .map((part) => part.trim())
    .some((part) => DANGER_WORD.test(part) && !DENIED.test(part));
}

export function getErrorActionAdvice(guide: ErrorActionGuide, input: ErrorActionInput): ErrorActionAdvice {
  // 안전 문제는 모델 확인보다 먼저 처리하며 재시작 안내를 내보내지 않는다.
  // 가스기기에는 전원 조작을 안내하지 않는다. 97에 '전원을 차단하고'가 나가던 것을 2026-12-27에 고쳤다.
  if (guide.gasAlarm && guide.action.type === 'contact') {
    return { kind: 'stop', title: '전기와 불을 쓰지 말고 밖에서 연락하세요', steps: guide.action.steps };
  }
  if (input.safety === 'concern') {
    return guide.category === '가스보일러' ? {
      kind: 'stop',
      title: '보일러를 조작하지 말고 밖에서 연락하세요',
      steps: [...GAS_STOP_STEPS, '가스 냄새 없이 연기가 나거나 물이 샐 때도 다시 켜지 마세요. 보일러와 젖은 곳에서 물러나 공식 서비스에 상태를 알리고, 불이 보이면 119에 신고하세요.'],
    } : {
      kind: 'stop',
      title: '재시작을 멈추고 점검을 요청하세요',
      steps: [
        '다시 작동시키거나 필터·덮개를 열지 마세요. 손이나 플러그·콘센트 주변이 젖었다면 만지지 말고 물러나 공식 서비스에 상태를 알리세요.',
        '모두 말라 있고 안전하게 닿을 때만 전원을 끄고 플러그를 뽑으세요. 불이나 연기가 계속되면 밖으로 나가 119에 신고하세요.',
      ],
    };
  }
  if (mentionsDanger(input)) {
    return {
      kind: 'safety',
      title: '적은 증상과 안전 상태가 서로 다릅니다',
      steps: [
        ...(guide.category === '가스보일러' ? GAS_STOP_STEPS : []),
        `다시 작동시키지 말고 ${getSafetySubject(guide)}이 있는지 다시 고르세요. 하나라도 있거나 확인할 수 없다면 공식 서비스에 문의하세요.`,
      ],
    };
  }
  if (!matchActionModel(guide, input.model)) {
    const productLine = guide.modelKind === 'product-line';
    return {
      kind: 'identify',
      title: input.model.trim()
        ? `이 ${productLine ? '제품군' : '모델'}에 적용되는 조치는 확인하지 못했습니다`
        : productLine ? '조절기·본체의 제품군 이름을 고르세요' : '명판의 모델명 전체를 입력하세요',
      steps: ['브랜드나 용량만으로 같은 코드의 뜻을 적용하지 마세요. 공식 서비스에 모델과 표시를 알려 해당 설명서를 확인하세요.'],
    };
  }
  if (input.safety !== 'clear') {
    return {
      kind: 'safety',
      title: '안전 상태를 먼저 확인하세요',
      steps: [`${getSafetySubject(guide)}이 있는지 안전한 위치에서 확인하세요. 확인할 수 없다면 다시 작동시키지 말고 공식 서비스에 문의하세요.${guide.category === '가스보일러' ? ' 가스 냄새가 나면 전기와 불을 쓰지 말고 밖에서 전화하세요.' : ''}`],
    };
  }
  if (guide.action.type === 'contact') {
    return {
      kind: 'contact',
      title: guide.action.title,
      steps: guide.action.steps,
    };
  }
  if (input.outcome === 'repeated') {
    return { kind: 'contact', title: '사용을 멈추고 재발 상황을 전달하세요', steps: [`${guide.code} 표시가 반복되면 재시작을 계속하지 말고 모델명·발생 시각·이미 해본 조치를 공식 서비스에 전하세요.${guide.action.type === 'cold-weather' ? ' 당시 외기 온도와 운전 모드도 함께 전하세요.' : ''}`] };
  }
  if (input.outcome === 'cleared') {
    return { kind: 'record', title: '표시가 사라진 시점과 조치를 기록하세요', steps: ['표시가 사라진 것만으로 수리 완료나 정상 상태를 확정할 수 없습니다. 다시 표시되면 사용을 멈추고 기록과 함께 점검을 요청하세요.'] };
  }
  if (guide.action.type === 'check') {
    return { kind: 'check', title: guide.action.title, steps: [safetyGuardStep(guide), ...guide.action.steps] };
  }
  if (input.temperature !== 'below-zero') {
    return {
      kind: 'contact',
      title: input.temperature === 'at-least-zero' ? '외기가 0℃ 이상이면 점검을 요청하세요' : '외기 온도를 확인하거나 서비스에 문의하세요',
      steps: [COLD_WEATHER_UNCONFIRMED],
    };
  }
  return {
    kind: 'check',
    title: '외기 온도와 표시 상황을 확인하세요',
    steps: [safetyGuardStep(guide), ...COLD_WEATHER_STEPS],
  };
}

/** 이미 멈추라고 답했으면 카드의 멈춤 조건을 붙이지 않는다. 가스 위험과 동결 때의 전원 조작 안내가 섞이는 것을 막는다. */
export function showsStopConditions(advice: ErrorActionAdvice) {
  return advice.kind !== 'stop' && advice.kind !== 'safety';
}

const OUTCOME_LABELS: Record<ActionOutcome, string> = {
  'not-tried': '아직 조치 전',
  repeated: '조치 후에도 같은 표시가 나타남',
  cleared: '현재 표시는 사라짐(정상·수리 완료 여부는 미확인)',
};

export function buildErrorActionSummary(guide: ErrorActionGuide, input: ErrorActionInput, siteUrl: string): string {
  const model = matchActionModel(guide, input.model);
  const advice = getErrorActionAdvice(guide, input);
  const value = (text: string) => text.trim() || '미기록';
  const productLine = guide.modelKind === 'product-line';
  return [
    `${guide.brand} ${guide.category} ${guide.code} — 상담 준비 기록`,
    `${productLine ? '제품군(사용자 선택)' : '모델명(사용자 입력)'}: ${value(input.model)}`,
    `설명서 적용: ${model ? model.model + ' 일치' : `미확인 — ${productLine ? '제품군별' : '모델별'} 조치 적용 불가`}`,
    `표시: ${guide.code}`,
    `안전 상태${guide.gasAlarm ? ': 가스 경보 표시로 중단' : `(사용자 확인): ${advice.kind === 'safety' && input.safety === 'clear' ? '없음이라고 골랐지만 증상란에 위험 신호가 적혀 있음 — 재시작 보류' : input.safety === 'clear' ? `${getSafetySubject(guide)} 없음` : input.safety === 'concern' ? '안전 문제 있음 — 재시작 중단' : '미확인 — 재시작 보류'}`}`,
    `증상·주변 상태: ${value(input.observation)}`,
    `발생 시점: ${value(input.timing)}`,
    ...(guide.action.type === 'cold-weather' ? [`발생 시점의 외기 온도: ${input.temperature === 'below-zero' ? '0℃ 미만' : input.temperature === 'at-least-zero' ? '0℃ 이상' : '미확인'}`] : []),
    `이미 해본 조치: ${value(input.tried)}`,
    `조치 후 표시 상태: ${OUTCOME_LABELS[input.outcome]}`,
    '',
    `다음 행동: ${advice.title}`,
    ...advice.steps.map((step) => `- ${step}`),
    '',
    ...(model && showsStopConditions(advice) && guide.stopConditions?.length ? ['이럴 때는 멈추고 연락:', ...guide.stopConditions.map((stop) => `- ${stop}`), ''] : []),
    '상담 때 확인할 것: 추가 사용 가능 여부, 출장·점검 비용, 보증 적용, 필요한 사진·정보',
    '이 기록은 사용자 입력과 설명서 안내를 정리한 것이며 고장 부품·원인·수리 결과를 확정하지 않습니다.',
    ...(model ? [
      `근거: ${model.manualLabel}`,
      `설명서 대조일: ${model.checkedAt}`,
      `공식 설명서: ${model.manualUrl}`,
      ...(model.faqUrl ? [`공식 FAQ: ${model.faqUrl}`] : []),
    ] : []),
    `공식 서비스: ${guide.serviceUrl}`,
    `안내 버전: ${guide.version}`,
    `최신 안내: ${siteUrl}${guide.href}#${guide.anchor ?? 'action-card'}`,
  ].join('\n');
}
