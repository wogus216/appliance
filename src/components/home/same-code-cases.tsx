import Link from 'next/link';
import { CodeBranch, CodeBranches, SegmentDisplay, SourceMark, SourceMarkNote } from '@/components/display';
import { CODE_BLOG_SLUGS } from '@/lib/site-scope';
import type { BlogPost } from '@/types/blog';
import { SKMAGIC_E4_PATH, skMagicDishwasherFaqUrl } from '@/lib/data/error-codes/skmagic-e4';

/**
 * 같은 표시가 제품에 따라 갈라지는 두 사례.
 *
 * 노란 문장은 원문과 글자까지 같은 것만 칠했다.
 * - 98: research/evidence/2026-10-29/error-actions/boilers.md 65~66행, 2026-12-27/blog-new-posts-source-check.md 36행
 *   (콘덴싱·하이핀은 문장이 조금 달라 NEW콘덴싱만 인용한다)
 * - E4: 2026-10-29/error-actions/skmagic-cuckoo-roborock.json, legacy-cards.json. DWA2800은 요약이라 칠하지 않는다
 */
type Branch = { scope: string; meaning?: string; quote?: string; action?: string; source: string; sourceHref: string; href?: string; linkLabel?: string };
type Case = { id: string; code: string; tab: string; heading: string; branches: Branch[]; /** 이 표시를 더 다룬 글. 공개 목록에 있을 때만 잇는다 */ postSlug: (typeof CODE_BLOG_SLUGS)[number] };

const CASES: Case[] = [
  {
    id: 'case-98',
    code: '98',
    tab: '98 보일러',
    heading: '같은 귀뚜라미 보일러, 같은 98',
    postSlug: 'kiturami-codes-by-product',
    branches: [
      {
        scope: '거꾸로IN, 거꾸로IIHi', meaning: '물 부족', quote: '보일러 내에 물이 부족할 경우 표시되는 기능입니다.', action: '직수 밸브가 열려 있는지 봅니다.',
        source: '귀뚜라미 자가진단', sourceHref: 'https://krb.co.kr/self/359', href: '/error-codes/Kiturami#gas-boiler-98', linkLabel: '물 부족 98 확인 순서',
      },
      {
        scope: '거꾸로 IoT 콘덴싱', meaning: '과열 안전장치 작동', quote: '과열 안전장치가 작동된 경우입니다.', action: '계속 뜨면 가동을 멈추고 문의합니다.',
        source: '귀뚜라미 자가진단', sourceHref: 'https://krb.co.kr/self/10762', href: '/error-codes/Kiturami#gas-boiler-98-2', linkLabel: '과열 98 확인 순서',
      },
      {
        scope: '거꾸로 NEW콘덴싱', meaning: '과열 또는 지진 감지', quote: '배기과열안전장치 또는 지진감지센서가 작동된 상태입니다.', action: '원문에 할 일이 없습니다. 다시 켜서 시험하지 말고 문의합니다.',
        source: '귀뚜라미 자가진단', sourceHref: 'https://krb.co.kr/self/349', href: '/error-codes/Kiturami#gas-boiler-98-3', linkLabel: '과열·지진 98 확인 순서',
      },
    ],
  },
  {
    id: 'case-e4',
    code: 'E4',
    tab: 'E4 식기세척기',
    heading: '식기세척기 네 모델, 같은 E4',
    postSlug: 'dishwasher-codes-cuckoo-skmagic',
    branches: [
      {
        scope: '쿠쿠 CDW-A0611TS', quote: '누수 및 기능점검', action: '손이나 플러그·콘센트 주변이 젖었다면 만지지 말고 물러나 연락합니다. 모두 말랐을 때만 전원을 끄고 급수밸브를 잠근 뒤 접수합니다.',
        source: '공용 설명서 25쪽', sourceHref: 'https://www.cuckoo.co.kr/upload_cuckoo/_bo_rep/manual/200424%3Dz0383-0082a0%20rev.1_cdw-a0611t.pdf', href: '/error-codes/Cuckoo/dishwasher/e4', linkLabel: '쿠쿠 E4 확인 순서',
      },
      {
        scope: 'SK매직 DWA2910', meaning: '거품 과다·누수, 또는', quote: '세척수 및 헹굼수 가열이 안될 경우 발생됩니다.',
        source: 'SK매직 공식 FAQ', sourceHref: skMagicDishwasherFaqUrl('FAQ210104033077'), href: `${SKMAGIC_E4_PATH}#dwa29`, linkLabel: 'DWA2910 E4 확인 순서',
      },
      {
        scope: 'SK매직 DWA2800', meaning: '수동 급수 때 물 넘침',
        source: 'SK매직 공식 FAQ', sourceHref: skMagicDishwasherFaqUrl('FAQ261028039815'), href: `${SKMAGIC_E4_PATH}#dwa28`, linkLabel: 'DWA2800 E4 확인 순서',
      },
      {
        scope: 'SK매직 DWA-81R0D', meaning: '설명서와 공식 FAQ에서 뜻을 찾지 못함', action: '다른 모델의 조치를 쓰지 말고 문의합니다.',
        source: 'DWA-81R0D 설명서', sourceHref: 'https://m.manual.skmagic.com/2019/model/DWA/DWA81R0D00SL/Manual.htm', href: `${SKMAGIC_E4_PATH}#dwa81`, linkLabel: 'DWA-81R0D 안내',
      },
    ],
  },
];

// 두 사례 모두 HTML에 있고, 고른 쪽만 보인다. JavaScript 없이 라디오 버튼과 :has()로 바꾼다.
const SHOW: Record<string, string> = {
  'case-98': 'group-has-[#case-e4:checked]:hidden',
  'case-e4': 'hidden group-has-[#case-e4:checked]:block',
};

/** posts: 공개된 글. 비공개로 돌린 글로는 잇지 않는다. */
export function SameCodeCases({ posts }: { posts: BlogPost[] }) {
  return (
    <section aria-label="같은 표시, 다른 뜻" className="group grid bg-steel lg:grid-cols-2">
      <fieldset className="flex min-w-0 flex-col bg-ink px-5 pt-3 pb-8 text-lit lg:pt-6 lg:pr-12 lg:pb-12 lg:pl-[max(1.25rem,calc((100vw-1120px)/2))]">
        <legend className="sr-only">사례 고르기</legend>
        <div className="mb-6 flex max-w-[400px] gap-7 lg:mb-8">
          {CASES.map((item, index) => (
            <label key={item.id} className="flex min-h-11 flex-1 cursor-pointer items-center border-b-[3px] border-sub text-[#c3c8cf] has-checked:border-lit has-checked:font-bold has-checked:text-lit has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-mark">
              <input type="radio" name="same-code-case" id={item.id} defaultChecked={index === 0} className="sr-only" />
              {item.tab}
            </label>
          ))}
        </div>
        {CASES.map((item) => (
          <div key={item.id} className={`w-[190px] lg:w-[320px] ${SHOW[item.id]}`}>
            <SegmentDisplay text={item.code} framed={false} label={`표시창 예시, ${item.code}`} className="h-auto w-full" />
          </div>
        ))}
      </fieldset>

      <div className="px-5 pb-9 lg:max-w-[600px] lg:py-10 lg:pl-9">
        {CASES.map((item) => (
          <div key={item.id} className={SHOW[item.id]}>
            <CodeBranches heading={item.heading}>
              {item.branches.map((branch) => (
                <CodeBranch key={branch.scope} scope={branch.scope}>
                  <p>
                    {branch.meaning && <>{branch.meaning}{branch.quote && !branch.meaning.endsWith('또는') ? '. ' : ' '}</>}
                    {branch.quote && <SourceMark>{branch.quote}</SourceMark>}
                  </p>
                  {branch.action && <p>{branch.action}</p>}
                  <p className="text-sm text-sub">
                    {branch.href && <><Link href={branch.href} className="text-ink">{branch.linkLabel}</Link>, </>}
                    원문 <a href={branch.sourceHref} target="_blank" rel="noopener noreferrer">{branch.source}</a>
                  </p>
                </CodeBranch>
              ))}
            </CodeBranches>
            {posts.filter((post) => post.slug === item.postSlug).map((post) => (
              <p key={post.slug} className="mt-6"><Link href={`/blog/${post.slug}`} className="font-bold">{post.title}</Link></p>
            ))}
          </div>
        ))}
        <div className="mt-7"><SourceMarkNote>나머지는 살림랩이 풀어 썼습니다. 표시창 그림은 예시입니다.</SourceMarkNote></div>
      </div>
    </section>
  );
}
