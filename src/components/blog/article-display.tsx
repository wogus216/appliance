import { Fragment } from 'react';
import { LabelPlate, SegmentDisplay, SourceMark, type PlateItem } from '@/components/display';
import { CODE_BLOG_SLUGS, LABEL_BLOG_SLUGS } from '@/lib/site-scope';

export const articleGroups = [
  { title: '화면에 뜬 코드', slugs: CODE_BLOG_SLUGS },
  { title: '제품에 적힌 숫자', slugs: LABEL_BLOG_SLUGS },
];

type ArticleSlug = (typeof CODE_BLOG_SLUGS | typeof LABEL_BLOG_SLUGS)[number];
type Preview = {
  conclusion: string;
  documents: string;
} & ({ code: string; model: string } | { plate: PlateItem[] });

const previews: Record<ArticleSlug, Preview> = {
  'restart-after-error-code': {
    code: 'TC5', model: '삼성 건조기 TC5',
    conclusion: '위험 신호가 없고 내 모델의 설명서가 안내할 때만 한 번 다시 켜세요.',
    documents: '쿠쿠·삼성·LG 등 7개사 설명서와 서비스 안내',
  },
  'kiturami-codes-by-product': {
    code: '98', model: '귀뚜라미 보일러 98',
    conclusion: '98은 거꾸로IN에서 물 부족, 거꾸로 IoT 콘덴싱에서 과열 안전장치 작동을 뜻합니다.',
    documents: '귀뚜라미 25개 제품군 자가진단매뉴얼과 제품 설명서',
  },
  'dishwasher-codes-cuckoo-skmagic': {
    code: 'E4', model: '식기세척기 E4',
    conclusion: '쿠쿠의 E4는 누수 점검이고 SK매직의 E4는 모델에 따라 뜻이 달라집니다.',
    documents: '쿠쿠 식기세척기 설명서와 SK매직 설명서·FAQ',
  },
  'samsung-washer-check-codes': {
    code: '5C', model: '삼성 세탁기 5C',
    conclusion: '같은 5C도 WF24와 WD25에서 잔수 호스를 찾는 순서가 다릅니다.',
    documents: '삼성전자서비스 코드표와 WF24A9500KE·WD25DB8995BZ 설명서',
  },
  'dehumidifier-liters-measurement': {
    // DN2 설명서 인쇄 29쪽 규격표의 단위는 ℓ다.
    plate: [{ label: '하루 제습량', value: '16', unit: ' ℓ', quoted: true }, { label: '물통 만수', value: '4.5', unit: ' ℓ', quoted: true }],
    conclusion: '하루 16L가 일정하게 모이면 4.5L 물통은 6시간 45분 만에 찹니다.',
    documents: '위닉스 DN2 설명서와 한국에너지공단 신고 자료, 효율관리기자재 운용규정',
  },
  'fridge-monthly-kwh-measurement': {
    plate: [{ label: '삼성 RF85 월간 소비전력량', value: '43.0', unit: ' kWh/월', quoted: true }],
    conclusion: '월 43kWh를 고시의 계수와 월평균 일수로 차례로 나누면 하루 약 0.884kWh입니다.',
    documents: '삼성·LG 사양표와 한국에너지공단 신고확인서, 효율관리기자재 운용규정',
  },
  'air-purifier-area-numbers': {
    plate: [{ label: '샤오미 유효 청정 면적', value: '28~48', unit: '㎡', quoted: true }],
    conclusion: '48㎡는 제조사 범위의 상한이고 국내 신고 네 건은 42.5~45.5㎡입니다.',
    documents: '샤오미 스마트 공기청정기 4 사양과 한국에너지공단 신고 네 건',
  },
  'robot-vacuum-suction-numbers': {
    plate: [
      { label: 'LG R5 소비전력', value: '30', unit: 'W' },
      { label: '삼성 해외형 최대 흡입력', value: '30', unit: ' W', quoted: true },
    ],
    conclusion: '30W는 LG R5에서 소비전력, 삼성 제트봇 AI 해외형에서 최대 흡입력입니다.',
    documents: 'LG·삼성 사양표와 로보락 두 모델의 시험 각주',
  },
  'dishwasher-water-per-person': {
    plate: [{ label: '12인용 일반세척', value: '16.4', unit: 'L' }, { label: '6인용 표준코스', value: '8.3', unit: 'L' }],
    conclusion: '설명서의 물 사용량을 정격 용량으로 나누면 1인당 약 1.37L와 1.38L입니다.',
    documents: 'SK매직 터치온·쿠쿠 식탁형 설명서와 효율관리기자재 운용규정',
  },
};

export function articlePreview(slug: string): Preview {
  return previews[slug as ArticleSlug];
}

export function ArticleDisplay({ preview, compact = false }: { preview: Preview; compact?: boolean }) {
  if ('code' in preview) {
    return (
      <div className="flex items-center gap-4 lg:flex-col lg:gap-2">
        <SegmentDisplay text={preview.code} size={compact ? 'sm' : 'lg'} />
        <span className="text-sm">{preview.model}</span>
      </div>
    );
  }
  return <LabelPlate items={preview.plate} size={compact ? 'md' : 'lg'} />;
}

// research/evidence/2026-12-27/blog-new-posts-source-check.md의 원문 발췌와 일치하는 인용만 표시한다.
const quotations: Record<string, readonly string[]> = {
  'kiturami-codes-by-product': ['과열 안전장치', '보일러 내에 물이 부족할 경우 표시되는 기능입니다.', '과열 안전장치가 작동된 경우입니다.'],
  'dishwasher-codes-cuckoo-skmagic': ['누수 점검', '누수 및 기능점검', '히터 저온 점검'],
  'restart-after-error-code': ['전원을 끄지 말고 바로', '2 ~ 3 분간 기다려 주세요', '전원을 켜고 다시 시작하세요'],
};

export function hasSourceMark(slug: string) {
  const preview = articlePreview(slug);
  return Boolean(quotations[slug]) || ('plate' in preview && preview.plate.some((item) => item.quoted));
}

export function articleText(slug: string, text: string) {
  if (!quotations[slug] || !text.includes('「')) return text;
  return text.split(/(「[^「」]+」)/g).map((part, i) =>
    i % 2 && quotations[slug].includes(part.slice(1, -1))
      ? <Fragment key={i}>「<SourceMark>{part.slice(1, -1)}</SourceMark>」</Fragment>
      : part,
  );
}
