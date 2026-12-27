export const SKMAGIC_E4_PATH = '/error-codes/SKMagic/dishwasher/e4';

export function skMagicDishwasherFaqUrl(id: string): string {
  return `https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=${id}`;
}

// 제목과 본문의 적용 범위가 다른 DWA2900은 별도로 안내한다. 모델명 접두사로 범위를 넓히지 않는다.
export const SKMAGIC_E4_MODEL_GROUPS = [
  {
    anchor: 'dwa29',
    models: ['DWA2910', 'DWA2920', 'DWA2930'],
    faqId: 'FAQ210104033077',
    summary: '세제 거품 과다·누수, 또는 세척수·헹굼수 가열 불량',
    stopCondition: '물이 새거나 E4가 반복되면 다시 가동하지 말고 공식 서비스에 문의하세요.',
  },
  {
    anchor: 'dwa2900',
    models: ['DWA2900'],
    faqId: 'FAQ210104033077',
    summary: 'FAQ 제목과 연결 제품에는 DWA2900이 있지만 본문의 적용 모델 목록에는 없습니다. 조치 전에 1600-1661에 확인하세요.',
    stopCondition: '확인 전에는 다시 가동하지 말고 사용을 보류하세요.',
  },
  {
    anchor: 'dwa28',
    models: ['DWA2800', 'DWA2810', 'DWA2820'],
    faqId: 'FAQ261028039815',
    summary: '수동 급수 때 물 넘침',
    stopCondition: '본체 아래로 물이 나왔거나 E4가 반복되면 다시 가동하지 말고 공식 서비스에 문의하세요.',
  },
] as const;

export const SKMAGIC_E4_FAQ_CHECKED_AT = '2026-11-29';
