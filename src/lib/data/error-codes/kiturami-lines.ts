// 귀뚜라미 가스보일러 25개 제품군의 번호별 뜻(검색용).
//
// 허브는 여섯 제품군만 카드로 다룬다. 나머지 열아홉 제품군과 허브에 없는 번호를 검색해도 다른 제품군의 안내가
// 나오지 않도록, 공식 자가진단 페이지(krb.co.kr/self/{id})의 행을 제품군과 번호로 옮겼다.
// 원문: research/evidence/2026-12-27/kiturami-25/rows-by-product.json. 짧은 문장은 살림랩이 줄인 것이고,
// 「살림랩은」으로 시작하는 문장은 원문에 없는 살림랩 기준이다.
// 허브 카드가 이미 다루는 제품군과 번호의 짝은 여기 싣지 않는다(lookup.ts가 둘을 합치고, 테스트가 겹침을 막는다).

const KRB_LINE_NAMES = {
  192: '거꾸로 IN AD',
  348: '거꾸로 저녹스',
  349: '거꾸로 NEW콘덴싱',
  350: '저녹스 AST',
  351: '거꾸로 콘덴싱',
  352: '4번 타는',
  354: '4번타는 ECO',
  355: '트윈알파 N',
  356: '트윈알파',
  358: '거꾸로 하이핀',
  359: '거꾸로IN',
  360: '거꾸로IIHi',
  361: '바닥형 거꾸로타는',
  362: '고급빌라형',
  10759: 'AST 콘덴싱',
  10762: '거꾸로 IoT 콘덴싱',
  26588: '거꾸로 IN L10',
  26589: '트윈알파 eco L11',
  26590: '빌라형 거꾸로 콘덴싱',
  26591: '거꾸로 콘덴싱 프리미엄',
  26605: '거꾸로 NEW 콘덴싱 P10',
  26609: '거꾸로 NEW 콘덴싱 L10',
  26612: '거꾸로 ECO 콘덴싱 L20',
  26614: '거꾸로 ECO 콘덴싱 S20',
  26615: '거꾸로 ECO 콘덴싱',
} as const;

export type KituramiLineId = keyof typeof KRB_LINE_NAMES;

export const KITURAMI_LINES = Object.entries(KRB_LINE_NAMES).map(([id, name]) => ({
  id: Number(id) as KituramiLineId,
  name,
  url: `https://krb.co.kr/self/${id}`,
}));

export const KITURAMI_GUIDE_PATH = '/blog/kiturami-codes-by-product';

/** 글의 절 번호. 1 두 자리 표, 3 E 세 자리 표, 4 공통 번호 표, 5 「50 경보」. 없으면 글에 표가 없는 번호라 원문으로 보낸다. */
type Section = 1 | 3 | 4 | 5;

export type KituramiLineRow = {
  code: string;
  lines: KituramiLineId[];
  description: string;
  action: string;
  section?: Section;
};

const STOP_AND_CALL = '가동을 멈추고 1588-9000에 연락하세요.';
const GAS = '전기·전화·불을 쓰지 말고, 손이 닿는 가스밸브를 잠그고 창문을 연 뒤 밖에서 가스회사나 1588-9000에 연락하세요.';
const REFILL = '직수배관 밸브가 닫혀 있는지 확인하고 자동 보충을 기다리세요. 물이 차지 않으면 1588-9000에 연락하세요.';
const REFILL_MANUAL =
  '물을 자동으로 채우는 방식인지 설명서에서 먼저 확인하세요. 대기 차단식은 설명서 순서대로 물보충 밸브를 열어 직접 채웁니다.';
const WATER_OFF = '단수인지 확인하세요. 물이 나오는데도 풀리지 않으면 1588-9000에 연락하세요.';
const COOL_DOWN = '순환펌프가 난방수를 식히는 동안 기다리고, 풀리지 않으면 1588-9000에 연락하세요.';
const QUAKE_OR_HEAT = `지진이나 흔들림이 있었다면 몸의 안전부터 챙기세요. 과열이라면 ${COOL_DOWN}`;
const FLUE = '연통은 안전한 곳에서 눈으로만 보고, 가동을 멈춘 뒤 1588-9000에 연락하세요.';
const RESTART = '가스 냄새와 가스 경보가 모두 없을 때만 가스밸브를 확인하고 한 번 재가동하세요. 하나라도 있거나 확인할 수 없다면 점화하지 말고 97과 똑같이 행동하세요.';
const RESTART_E = RESTART.replace('97과', 'E297과');
const REPLUG = '손과 플러그·콘센트 주변이 모두 말랐을 때만 전원 코드를 뺐다가 다시 꽂으세요. 누수가 있거나 젖었으면 만지지 말고 1588-9000에 연락하세요.';
const QUAKE = '몸의 안전부터 챙기세요. 다시 켜는 방법은 원문에 없으니 1588-9000에 문의하세요.';
const DRAIN = '응축수 배출구에서 물이 잘 빠지는지 보세요. 계속되면 가동을 멈추고 1588-9000에 연락하세요.';
const MANIFOLD = '난방분배기 밸브가 모두 잠겨 있지 않은지 확인하세요. 계속되면 1588-9000에 연락하세요.';
const TRIAL_RUN = '물이 제대로 채워지는지, 배관에 누수가 없는지 확인하세요. 풀리지 않으면 1588-9000에 연락하세요.';
const PIPE_LEAK = '분배기와 난방배관에서 물이 새는지 눈으로 보세요. 젖은 곳이 있으면 전원 코드를 만지지 말고 1588-9000에 연락하세요.';

export const KITURAMI_LINE_ROWS: KituramiLineRow[] = [
  // 두 자리 번호
  { code: '01 / 02 / 03', lines: [348, 349, 350, 351, 354, 355, 356, 358, 361, 362, 26590, 26591], section: 4,
    description: '점화 실패 또는 점화 직후 안전차단', action: RESTART },
  { code: '04', lines: [348, 349, 350, 351, 354, 355, 356, 358, 361, 362, 26590, 26591],
    description: '센서부 이상(수온센서로 적은 제품군이 많음)', action: STOP_AND_CALL },
  { code: '05', lines: [348, 349], section: 1, description: '과열센서 이상', action: STOP_AND_CALL },
  { code: '05', lines: [351, 354, 26590, 26591], section: 1, description: '과열센서 단선·단락', action: '계속 풀리지 않으면 1588-9000에 연락하세요.' },
  { code: '05', lines: [358], section: 1, description: '센서부 이상', action: STOP_AND_CALL },
  { code: '05', lines: [361, 362], section: 1, description: '과열센서 단선, 지진감지 또는 연통 풍압',
    action: '바람이 셌는지, 흔들림이 있었는지 적어 두고 1588-9000에 연락하세요.' },
  { code: '06', lines: [348, 349, 350, 351, 354, 355, 356, 358], section: 4, description: '송·배풍기 회전수가 감지되지 않음', action: STOP_AND_CALL },
  { code: '06', lines: [361, 362], section: 4, description: '배풍기 회전수가 낮거나 높음', action: FLUE },
  { code: '06 / E110', lines: [26590, 26591], section: 4, description: '송풍기 회전수 이상', action: STOP_AND_CALL },
  { code: '07', lines: [348, 349], description: '배풍기 회전수 높음', action: FLUE },
  { code: '07', lines: [350, 351, 354, 355, 356, 358, 361, 362, 26590, 26591], description: '송·배풍기 회전수가 낮거나 높음', action: FLUE },
  { code: '08', lines: [348, 349, 350, 351, 354, 355, 356, 358, 361, 362, 26590, 26591], description: '실내 온도조절기 연결 배선 이상',
    action: '배선을 직접 빼거나 잇지 말고, 최근 전기·인테리어 공사가 있었는지 함께 알려 1588-9000에 연락하세요.' },
  { code: '10', lines: [348, 349], section: 1, description: '배풍기 회전수 낮음', action: FLUE },
  { code: '10', lines: [350, 355], section: 1, description: '배풍기 회전수가 낮거나 높음', action: FLUE },
  { code: '11', lines: [192], description: '과열센서 단선', action: '계속 풀리지 않으면 1588-9000에 연락하세요.' },
  { code: '11', lines: [355], description: '배풍기 회전수가 낮거나 높음', action: FLUE },
  { code: '14', lines: [348, 349, 351, 352, 354, 26590, 26591], description: '출탕센서 이상', action: STOP_AND_CALL },
  { code: '14', lines: [350, 355, 356, 358, 10762], description: '센서부 이상', action: STOP_AND_CALL },
  { code: '15 / 16', lines: [26590, 26591], description: '배기 센서부 이상', action: STOP_AND_CALL },
  { code: '21', lines: [348], description: '지진감지센서 작동', action: QUAKE },
  { code: '21', lines: [26590, 26591], description: '지진감지센서 작동', action: `몸의 안전부터 챙기고, 보일러는 ${STOP_AND_CALL}` },
  { code: '22', lines: [349, 26590, 26591], description: '응축수 배출 불량', action: STOP_AND_CALL },
  { code: '22', lines: [10762], description: '응축수 배출 불량',
    action: '응축수 배수구 끝에서 물이 잘 빠지는지 보세요. 계속되면 가동을 멈추고 1588-9000에 연락하세요.' },
  { code: '23', lines: [26590, 26591], description: '급기·배기 라인 막힘',
    action: '원문은 이물질 제거를 안내합니다. 살림랩은 연통을 직접 분리하지 말고 가동을 멈춘 뒤 1588-9000에 맡길 것을 권합니다.' },
  { code: '24', lines: [352, 354], description: '축열센서 이상', action: STOP_AND_CALL },
  { code: '24', lines: [350, 355, 356], description: '센서부 이상', action: STOP_AND_CALL },
  { code: '32', lines: [10762], description: '믹싱밸브 영점이 확인되지 않음', action: `계속되면 ${STOP_AND_CALL}` },
  { code: '32 / 33', lines: [26590, 26591], description: '믹싱밸브 이상', action: '계속되면 1588-9000에 연락하세요.' },
  { code: '34', lines: [348], section: 1, description: '환수센서 이상', action: STOP_AND_CALL },
  { code: '34', lines: [350], section: 1, description: '센서부 이상', action: STOP_AND_CALL },
  { code: '34', lines: [351], section: 1, description: '응축수 배출 불량', action: '응축수 트랩을 열지 말고, 가동을 멈춘 뒤 1588-9000에 연락하세요.' },
  { code: '34', lines: [352, 354], section: 1, description: '직수센서 이상, 06·07 동시 차단 또는 응축수 배출 불량',
    action: '응축수 트랩을 열지 말고, 가동을 멈춘 뒤 1588-9000에 연락하세요.' },
  { code: '34', lines: [355, 356], section: 1, description: '수온센서부 이상', action: STOP_AND_CALL },
  { code: '39', lines: [26590, 26591], description: '동파 방지 중 수온센서가 1도 이하로 감지됨',
    action: '원문에는 할 일이 없습니다. 살림랩은 번호와 제품군 이름을 알려 1588-9000에 문의할 것을 권합니다.' },
  { code: '43', lines: [350], description: '시운전 모드가 2시간 연속으로 진행됨', action: TRIAL_RUN },
  { code: '50', lines: [350, 355], section: 5, description: '97번 설명에 섞여 있는 경보 번호. 가스 안전 경보로 다룸', action: GAS },
  { code: '60 / 67', lines: [26590, 26591], description: '제어부(MCU) 자체 이상', action: '계속되면 1588-9000에 연락하세요.' },
  { code: '91', lines: [348, 349, 350, 351, 352, 354, 355, 356, 358, 10762], description: '물이 모자란 상태가 5분 이상 이어짐', action: WATER_OFF },
  { code: '92', lines: [10762], description: '보일러 내부 누수', action: '젖은 전원 주변을 만지지 말고 가동을 멈춘 뒤 1588-9000에 연락하세요.' },
  { code: '93 / 94', lines: [192], description: '물 부족', action: REFILL },
  { code: '94 / 95', lines: [348, 349], section: 4, description: '물 부족(94는 저수위센서 이상, 95는 저수위 감지)', action: REFILL },
  { code: '94 / 95', lines: [350, 355], section: 4, description: '물 부족', action: REFILL_MANUAL },
  { code: '94', lines: [10762], description: '물 부족', action: REFILL },
  { code: '94', lines: [26590, 26591], description: '물이 모자란 상태가 5분 이상 이어짐', action: WATER_OFF },
  { code: '95', lines: [351, 358, 361, 362, 26590, 26591], section: 4, description: '물 부족', action: REFILL },
  { code: '95', lines: [354, 356], section: 4, description: '물 부족', action: REFILL_MANUAL },
  { code: '96', lines: [351, 361, 362, 26590, 26591], section: 4, description: '과열 안전장치 작동', action: COOL_DOWN },
  { code: '96', lines: [354, 356, 358], section: 4, description: '과열 안전장치 작동 또는 지진감지', action: QUAKE_OR_HEAT },
  { code: '96 / 99', lines: [348, 349], section: 4, description: '과열 안전장치 작동(99는 수온센서 과열 감지)', action: COOL_DOWN },
  { code: '96 / 99', lines: [350, 355], section: 4, description: '과열 안전장치 작동 또는 지진감지', action: QUAKE_OR_HEAT },
  { code: '99', lines: [10762], description: '과열 안전장치 작동', action: COOL_DOWN },
  { code: '97', lines: [351, 354], section: 4, description: '가스 누설 경보', action: GAS },
  { code: '97', lines: [348, 349, 350, 355, 356, 358, 361, 362], section: 4, description: '가스 안전 경보(원문은 공기량 부족·역풍)', action: GAS },
  { code: '97', lines: [26590, 26591], section: 4, description: '가스 누설 또는 역풍으로 배기가스 유입', action: GAS },

  // E 세 자리 번호
  { code: 'E001 / E002 / E003', lines: [26588, 26589, 26605, 26609, 26612, 26614, 26615], section: 4,
    description: '점화 실패 또는 점화 직후 안전차단', action: RESTART_E },
  { code: 'E106', lines: [26588, 26589, 26605, 26609, 26612, 26614, 26615], section: 4, description: '송풍기 회전수가 감지되지 않음', action: STOP_AND_CALL },
  { code: 'E107 / E110', lines: [26588, 26589, 26605, 26615], section: 3, description: '송풍기 회전수 이상', action: STOP_AND_CALL },
  { code: 'E107 / E622', lines: [26609], section: 3, description: '연통 막힘 또는 응축수 배출 불량',
    action: '연통이 찌그러지거나 막혔는지, 응축수가 잘 빠지는지 눈으로만 보세요. 계속되면 1588-9000에 연락하세요.' },
  { code: 'E107 / E622', lines: [26612], section: 3, description: '송풍기 회전수 이상',
    action: '가동을 먼저 멈추고 응축수 배출구에서 물이 잘 빠지는지 보세요. 계속되면 1588-9000에 연락하세요.' },
  { code: 'E107 / E622', lines: [26614], section: 3, description: '송풍기 회전수 이상', action: STOP_AND_CALL },
  { code: 'E622', lines: [26605, 26615], section: 3, description: '응축수 배출 불량', action: DRAIN },
  { code: 'E204 / E205', lines: [26588], description: '센서부 이상', action: STOP_AND_CALL },
  { code: 'E204 / E205 / E214', lines: [26605], description: '센서부 이상', action: STOP_AND_CALL },
  { code: 'E204 / E214 / E234', lines: [26589], description: '센서부 이상', action: STOP_AND_CALL },
  { code: 'E204 / E214 / E215 / E234', lines: [26609, 26612, 26614], description: '센서부 이상', action: STOP_AND_CALL },
  { code: 'E204 / E214 / E224 / E234', lines: [26615], description: '센서부 이상', action: STOP_AND_CALL },
  { code: 'E212', lines: [26589, 26605, 26614, 26615], description: '난방분배기 밸브 확인', action: MANIFOLD },
  { code: 'E212 / E313', lines: [26609, 26612], description: '난방 라인 막힘·순환 불량', action: MANIFOLD },
  { code: 'E294', lines: [26588, 26589, 26605, 26609, 26612, 26614, 26615], section: 3, description: '물 부족', action: REPLUG },
  { code: 'E491 / E495', lines: [26588, 26589, 26605, 26609, 26612, 26614, 26615], section: 4, description: '물 부족',
    action: `단수인지, 직수밸브가 열려 있는지 확인하세요. 그다음 ${REPLUG}` },
  { code: 'E492', lines: [26609], description: '난방배관 누수(설치 초기 공기빼기 때도 표시될 수 있음)', action: PIPE_LEAK },
  { code: 'E492', lines: [26612, 26614], description: '난방배관 누수', action: PIPE_LEAK },
  { code: 'E297', lines: [26588, 26589, 26605, 26609, 26612, 26614, 26615], section: 4, description: '가스 누설 또는 역풍으로 배기가스 유입', action: GAS },
  { code: 'E396 / E398 / E399', lines: [26588, 26605], section: 4, description: '과열 안전장치 작동', action: COOL_DOWN },
  { code: 'E396 / E399', lines: [26589, 26614, 26615], section: 4, description: '과열 안전장치 작동', action: COOL_DOWN },
  { code: 'E316 / E396 / E399', lines: [26609, 26612], section: 4, description: '과열 안전장치 작동', action: COOL_DOWN },
  { code: 'E508', lines: [26588, 26589, 26605, 26609, 26612, 26614, 26615], description: '통신 이상', action: STOP_AND_CALL },
  { code: 'E621 / E495', lines: [26588, 26589, 26605, 26609, 26612, 26614], section: 5, description: '지진감지센서 작동', action: QUAKE },
  { code: 'E621', lines: [26615], description: '지진감지센서 작동', action: QUAKE },
  { code: 'E632', lines: [26605, 26609], description: '믹싱밸브 이상', action: STOP_AND_CALL },
  { code: 'E646', lines: [26588, 26605, 26609], description: '가스밸브(비례제어) 이상',
    action: '1588-9000에 연락하세요. 가스 냄새가 나면 E297과 똑같이 행동하세요.' },
  { code: 'E740', lines: [26588, 26605, 26609, 26612, 26614], description: '컨트롤러 딥스위치 설정 오류',
    action: '원문은 딥스위치 위치 확인을 안내합니다. 살림랩은 덮개를 열지 말고 1588-9000에 맡길 것을 권합니다.' },
  { code: 'E743', lines: [26589, 26612, 26614, 26615], description: '시운전 모드가 2시간 연속으로 진행됨', action: TRIAL_RUN },
  { code: 'E743', lines: [26609], description: '시운전 2시간 안에 물 부족이 5분 이상 이어짐', action: TRIAL_RUN },
  { code: 'E760', lines: [26609], description: '컨트롤 이상', action: '1588-9000에 연락하세요.' },
];
