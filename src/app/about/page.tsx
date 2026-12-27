import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_NAME, SITE_AUTHOR, CONTACT_EMAIL } from '@/lib/constants';
import { CORRECTIONS } from '@/lib/data/editorial/corrections';

export const metadata: Metadata = {
  title: '소개',
  description: '살림랩이 가전 화면의 코드와 제품에 적힌 숫자를 읽는 방법, 작성자와 정정 기록을 소개합니다.',
  alternates: { canonical: '/about' },
};

// 정정 당시의 기록과 현재 공개 안내의 적용 범위를 함께 설명한다.
const publishedCorrections = CORRECTIONS.filter((entry) => entry.href.startsWith('/error-codes'));
const updatedExplanations: Record<string, string> = {
  'SK매직 식기세척기 E1': '당시 확인한 DWA2800·2810·2820의 급수 표시로 판단해 이 제품 목록에서 뺐습니다. 이후 DWA2900·2910·2920·2930에서도 E1이 급수 표시임을 확인했습니다.',
  'SK매직 식기세척기 DWA-81R0D F3': '설명서는 F3을 F1~F9 기능 이상으로 묶습니다. 손과 플러그·콘센트 주변이 모두 말랐을 때만 전원을 끄고 플러그를 뽑은 뒤 중간밸브를 잠그고 문의하세요. 거품 과다는 모델 표기가 없는 FAQ에만 나와 이 모델의 원인으로 단정할 수 없습니다.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[720px] space-y-12 px-5 py-12">
      <header>
        <h1 className="text-[34px] leading-tight font-bold md:text-5xl">{SITE_NAME} 소개</h1>
        <p className="mt-5 text-xl">살림랩은 가전 화면에 뜬 코드와 제품에 적힌 숫자를 제조사 설명서와 정부 고시에 비춰 읽는 곳입니다.</p>
        <p className="mt-4"><Link href="/error-codes">에러코드 찾기</Link>에서 내 모델의 안내를 찾을 수 있습니다. <Link href="/blog">표시 해설</Link>에서는 같은 코드의 뜻이 달라지는 이유와 숫자를 잰 조건을 살펴봅니다.</p>
      </header>
      <section className="space-y-3">
        <h2 className="text-2xl font-bold">어떻게 대조하나요?</h2>
        <p>귀뚜라미 보일러에 98이 떴다고 해 볼까요. 자가진단매뉴얼 25개를 펼쳐 보니 98이 실린 제품군은 여섯 개였습니다.</p>
        <p>거꾸로IN과 거꾸로IIHi는 물 부족, 거꾸로 IoT 콘덴싱은 과열 안전장치 작동을 뜻합니다. 거꾸로 NEW콘덴싱·콘덴싱·하이핀에는 과열과 지진감지가 함께 나옵니다.</p>
        <p>그래서 코드 옆에 제품군 이름과 원문 링크를 붙입니다. <Link href="/blog/kiturami-codes-by-product">귀뚜라미 보일러 코드 해설</Link>에서 제품군별로 대조한 표와 출처를 볼 수 있습니다.</p>
      </section>
      <section id="operator" className="space-y-3">
        <h2 className="text-2xl font-bold">누가 쓰나요?</h2>
        <p>필명 {SITE_AUTHOR}로 글을 쓰는 개발자 한 사람이 작성하고 검수합니다. 가전 관련 자격증이나 업계 경력은 없습니다. 살림랩은 제조사나 공인 서비스센터가 아닙니다.</p>
        <p>여기서 다룬 제품을 직접 써 본 적은 없고 계측기로 측정한 적도 없습니다. 공개 자료에서 찾은 값과 그 값으로 계산한 결과를 구분해 적습니다.</p>
        <p>자료를 찾고 초안을 쓰고 원문과 대조할 때 생성형 AI 도구를 함께 씁니다. 무엇을 싣고 고칠지는 {SITE_AUTHOR}가 정합니다.</p>
        <p id="commerce">일부 화면에 Google AdSense 광고 스크립트가 있습니다. 광고와 편집은 분리합니다. <Link href="/editorial-policy">편집 원칙</Link>에 출처를 고르고 오류를 바로잡는 기준을 적었습니다.</p>
      </section>
      <section id="corrections" className="space-y-3">
        <h2 className="text-2xl font-bold">고친 기록</h2>
        <p>안내가 어떻게 달라졌는지 확인할 수 있도록 이전 내용과 고친 근거를 함께 남깁니다.</p>
        <details>
          <summary className="cursor-pointer py-2 font-bold">정정 기록 {publishedCorrections.length}건 보기</summary>
          <ul className="divide-y divide-hair">
            {publishedCorrections.map((entry) => (
              <li key={entry.commit + entry.subject} className="space-y-2 py-5">
                <h3 className="font-bold">{entry.subject}</h3>
                <time className="text-sm text-sub" dateTime={entry.date}>{entry.date}</time>
                <dl>
                  <dt className="font-bold">{entry.kind === 'ours' ? '이전 안내' : '제조사 문서'}</dt>
                  <dd>{entry.was}</dd>
                  <dt className="mt-2 font-bold">고친 내용</dt>
                  <dd>{updatedExplanations[entry.subject] ?? entry.now}</dd>
                </dl>
                <Link className="inline-block" href={entry.href}>현재 안내 확인</Link>
              </li>
            ))}
          </ul>
        </details>
      </section>
      <section className="space-y-3">
        <h2 className="text-2xl font-bold">문의</h2>
        <p>오류를 발견하면 페이지 주소와 모델명, 대조할 원문을 <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>로 보내 주세요. 수리 접수나 긴급 상담은 받지 않습니다.</p>
        <p><Link href="/contact">문의 안내</Link> · <Link href="/privacy">개인정보처리방침</Link></p>
      </section>
    </div>
  );
}
