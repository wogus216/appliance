/**
 * 코드의 뜻을 적은 제조사 원문 한 줄. 허브에서 노란 표시로 보여준다.
 *
 * research/evidence의 quotes에 같은 허브·코드로 남아 있는 문장을 글자 그대로 잘라 쓴다
 * (source-quotes.test.ts가 대조한다). 요약하거나 맞춤법을 고치지 않는다. 뜻을 적은 원문 인용이
 * 기록에 없는 코드(귀뚜라미 01·95·E508, 쿠쿠 E1, 하이얼 F25 등)는 비워 둔다.
 */
export type SourceQuote = {
  text: string;
  /** 어느 문서의 말인지. 여러 제품군이 묶인 항목은 인용한 제품군을 밝힌다 */
  where: string;
  lang?: 'en';
};

/** 키는 `브랜드/허브 앵커` */
export const ERROR_CODE_SOURCE_QUOTES: Record<string, SourceQuote[]> = {
  'Kiturami/gas-boiler-04-05': [{ text: '과열 센서가 단선 되었을 때 또는 지진감지 센서가 작동된 상태입니다.', where: '거꾸로IN 자가진단 표의 05' }],
  'Kiturami/gas-boiler-06': [{ text: '보일러내 송ㆍ배풍기 회전수가 감지되지 않는 경우 입니다.', where: '거꾸로IN 자가진단 표' }],
  'Kiturami/gas-boiler-08': [{ text: '실내온도 조절기 연결배선이 너무 길거나(10m이상) 고압선, 전화선과의 접촉으로 일어날 수 있는 현상 입니다.', where: '거꾸로IN 자가진단 표' }],
  'Kiturami/gas-boiler-10': [
    { text: '보일러내 센서부에 이상이 생긴 경우 입니다.', where: '거꾸로 IN AD 자가진단 표' },
    { text: '배풍기 회전수 낮은 경우', where: '거꾸로 IN AD 설명서 28쪽' },
  ],
  'Kiturami/gas-boiler-10-2': [{ text: '보일러 내 송풍기 회전수 이상일 때 일어나는 에러코드입니다.', where: '거꾸로 IoT 콘덴싱 자가진단 표' }],
  'Kiturami/gas-boiler-21': [{ text: '지진감지센서가 작동된 상태 입니다. (지진발생시 작동)', where: '거꾸로 IN AD 자가진단 표' }],
  'Kiturami/gas-boiler-97': [{ text: '가스배관 내에서 가스가 누설되고 있음을 표시하고 있는 것', where: '4번 타는 자가진단 표' }],
  'Kiturami/gas-boiler-98': [{ text: '보일러 내에 물이 부족할 경우 표시되는 기능입니다.', where: '거꾸로IN 자가진단 표' }],
  'Kiturami/gas-boiler-98-2': [
    { text: '과열 안전장치가 작동된 경우입니다.', where: '거꾸로 IoT 콘덴싱 자가진단 표' },
    { text: 'E98 배기가스온도 이상', where: '거꾸로 IoT 콘덴싱 설명서 27쪽' },
  ],
  'Kiturami/gas-boiler-98-3': [{ text: '배기과열안전장치 또는 지진감지센서가 작동된 상태입니다.', where: '거꾸로 NEW콘덴싱 자가진단 표' }],
  'Kiturami/gas-boiler-e106': [{ text: '보일러 내 송풍기 회전수가 감지되지 않아 일어나는 에러코드입니다.', where: 'AST 콘덴싱 설명서 25쪽' }],
  'Kiturami/gas-boiler-e107-e110': [{ text: '보일러 내 송풍기 회전수 이상일 때 일어나는 에러코드입니다.', where: 'AST 콘덴싱 자가진단 표' }],
  'Kiturami/gas-boiler-e204-e214-e224-e234': [{ text: '보일러 내 센서부에 이상이 생겨 일어나는 에러코드입니다.', where: 'AST 콘덴싱 설명서 25쪽' }],
  'Kiturami/gas-boiler-e491': [{ text: '저수위가 연속 5분 이상 시 일어날 수 있는 에러코드 입니다.', where: 'AST 콘덴싱 자가진단 표' }],
  'Navien/gas-boiler-er03-e3-e003': [{ text: '점화(연소)가 되지 않아 발생되는 불착화 현상입니다.', where: '경동나비엔 자가진단 가이드' }],
  'Navien/gas-boiler-er26-e026': [{ text: '보일러 버너에 이상이 감지되어 발생되는 현상입니다.', where: '경동나비엔 자가진단 가이드' }],
  'Navien/gas-boiler-er28-e228': [{ text: '보일러 본체나 배관에서 누수로 인해 잦은 물 보충이 되는 경우 발생되는 현상입니다.', where: '경동나비엔 자가진단 가이드' }],
  'Navien/gas-boiler-er29-e255': [{ text: '삼방밸브(사용자 목적에 따라난방 및 온수에 열원을 공급하는 부품)에 이상이 감지되어 나타나는 현상입니다.', where: '경동나비엔 자가진단 가이드' }],
  'Navien/gas-boiler-er407-e407-er07-er08': [{ text: '온수(물) 온도를 감지하는 온도센서에 이상이 발생되는 현상입니다.', where: '경동나비엔 자가진단 가이드' }],
  'Navien/gas-boiler-er50-e250': [{ text: '보일러 내부 난방수가 0도 이하로 감지된 경우 발생되는 현상입니다.', where: '경동나비엔 자가진단 가이드' }],
  'Navien/gas-boiler-er51-e351': [{ text: '보일러에 물이 부족한 상태에서 5분 이내 물보충이 안되는 경우 발생되는 현상입니다.', where: '경동나비엔 자가진단 가이드' }],
  'SKMagic/dishwasher-au': [{ text: '[AU] 문구는 도어 문열림이 정상적으로 작동되지 않아 발생하는 에러 표시입니다.', where: 'SK매직 공식 FAQ' }],
  'SKMagic/dishwasher-dr': [{ text: "' dr '표시가 없어져야 문이 완전히 닫힌 상태가 됩니다.", where: 'DWA19R0P 공용 설명서' }],
  'SKMagic/dishwasher-e2': [{ text: '급수 이상입니다.', where: '터치온 설명서 자가 진단하기' }],
  'SKMagic/dishwasher-e3': [{ text: '배수 이상입니다.', where: '터치온 설명서 자가 진단하기' }],
  'SKMagic/dishwasher-f1': [{ text: '기능 이상입니다.', where: '터치온 설명서 자가 진단하기' }],
  'SKMagic/dishwasher-f3': [{ text: '기능 이상입니다.', where: '터치온 설명서 자가 진단하기' }],
  'SKMagic/dishwasher-f5': [{ text: '식기 세척기 전용세제를 사용하지 않을 경우에 거품에 의한 F5 이상 현상 표시가 발생할 수 있습니다.', where: '터치온 설명서 자가 진단하기' }],
  'SKMagic/dishwasher-f9': [{ text: '기능 이상입니다.', where: '터치온 설명서 자가 진단하기' }],
  'SKMagic/dishwasher-ts-to': [{ text: '온도 감지 이상입니다.', where: '터치온 설명서 자가 진단하기' }],
  'SKMagic/water-purifier-f-01': [{ text: '누수 에러', where: 'SK매직 공식 FAQ' }],
  'Cuckoo/dishwasher-e2': [{ text: '히터 저온 점검', where: 'CDW-CS0620T·CS0610T·BD06 설명서' }],
  'Cuckoo/dishwasher-e3': [{ text: '히터점검', where: 'CDW-A0611T 설명서 25쪽' }],
  'Cuckoo/dishwasher-e4': [{ text: '누수 및 기능점검', where: 'CDW-A0611T 설명서 25쪽' }],
  'Cuckoo/dishwasher-e6-e7': [{ text: '온도센서 점검', where: 'CDW-A0611T 설명서 25쪽' }],
  'Cuckoo/dishwasher-ed': [{ text: 'PBA 점검', where: 'CDW-A0611T 설명서 25쪽' }],
  'Roborock/robot-vacuum-error-2': [{ text: 'Bumper stuck.', where: 'S7 설명서 38쪽', lang: 'en' }],
  'Roborock/robot-vacuum-error-4-2': [{ text: 'Cliff sensor error.', where: 'S7 설명서 38쪽', lang: 'en' }],
  'Roborock/robot-vacuum-error-13': [{ text: 'Charging contacts are not properly connected.', where: '로보락 공식 문제 해결 문서', lang: 'en' }],
  'Samsung/air-conditioner-e101': [{ text: '실내기와 실외기가 서로 통신을 못하고 있을 때 나타나는 표시입니다.', where: '삼성전자서비스 점검 코드표' }],
  'Samsung/air-conditioner-e422': [{ text: '실외기에 설치된 냉매 유량을 조절하는 전동변(에어컨가스 흐름을 조절하는 밸브) 이상이 발생한 경우 나타나는 표시입니다.', where: '삼성전자서비스 점검 코드표' }],
  'Samsung/air-conditioner-e458': [{ text: '실외기에 장착된 송풍 팬이 제대로 회전을 하지 못하는 경우 나타나는 표시입니다.', where: '삼성전자서비스 점검 코드표' }],
  'Samsung/air-conditioner-e464': [{ text: '실외기 압축기에서 과전류 발생이 감지되었을 때 압축기를 정지시키고 나타내는 표시입니다.', where: '삼성전자서비스 점검 코드표' }],
  'Samsung/washer-5c': [{ text: '배수 필터가 막히면 화면에 "5C" 점검 문자가 발생됩니다.', where: 'WD25DB8995BZ 설명서 63쪽' }],
  'Samsung/dryer-9c2': [{ text: '저전압 감지', where: 'DV17A9720BV 설명서 81쪽' }],
  'Samsung/dryer-hc': [{ text: '압축기 과열', where: 'DV17A9720BV 설명서 81쪽' }],
  'Samsung/dryer-tc5': [{ text: '압축기 온도 센서 문제', where: 'DV17A9720BV 설명서 81쪽' }],
  'LG/refrigerator-cf': [{ text: '기계실 팬 모터이상 에러코드', where: 'LG전자 서비스 공용 안내' }],
  'LG/refrigerator-co': [{ text: '메인보드와 디스플레이(표시창) PCB 간에 통신이 안될 경우 표시창에 CO 표시가 나타납니다.', where: 'LG전자 서비스 공용 안내' }],
};

export function getSourceQuotes(brand: string, anchorId: string): SourceQuote[] {
  return ERROR_CODE_SOURCE_QUOTES[`${brand}/${anchorId}`] ?? [];
}
