'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { trackErrorCodeLookup } from '@/lib/analytics';
import { lookupErrorCode, type LookupBrand } from '@/lib/error-code-lookup';

const fieldClass = 'mt-1 block h-12 w-full rounded-sm border border-line bg-white px-3 text-base font-normal';
const linkClass = 'inline-flex min-h-11 items-center font-bold';

type LookupResult = ReturnType<typeof lookupErrorCode>;
type CodeMatch = LookupResult['codeMatches'][number];

function displayCode({ code, matchedAlias }: CodeMatch) {
  return matchedAlias ? `${matchedAlias.code} → ${matchedAlias.token}` : code;
}

function resultLabel(brand: string, entry: CodeMatch, productLine?: string) {
  const { category, productLines, models, matchedAlias } = entry;
  const names = productLines.length ? productLines : models.map((source) => source.model);
  const scope = (productLine ?? names.join(' · ')) + (entry.scopeNote ? ' 공통 안내' : '');
  // 허브의 설명 끝에 붙은 제품군은 링크 앞에 이미 표시한다.
  const description = matchedAlias?.description ?? entry.description
    .replace(` — ${names.join('·')}`, '')
    .replace(` (${names.join('·')})`, '');
  return [`${brand} ${category}`, scope, displayCode(entry), description].filter(Boolean).join(' · ');
}

/** 다른 모델의 안내에는 모델 범위만 적고 뜻과 조치는 싣지 않는다. */
function otherModelLabel(brand: string, { category, productLines, models, code }: CodeMatch) {
  const names = productLines.length ? productLines : models.map((source) => source.model);
  return `${brand} ${category} · ${names.join(' · ')} · ${code}`;
}

function missingText({ knownLine, candidateLines }: LookupResult, code: string, model: string) {
  const scope = knownLine ? `${knownLine.name}의 공식 자가진단 자료` : `이름에 「${model.trim()}」 글자가 들어간 제품군의 공식 자가진단 자료`;
  if (knownLine || candidateLines.length) {
    return `${scope}에서 ${code.trim()} 표시를 찾지 못했습니다. 다른 제품군의 뜻을 대신 쓰지 말고, 제품군 이름과 화면의 표시를 그대로 알려 제조사에 문의하세요.`;
  }
  return '선택한 브랜드에서 해당 코드의 공개 안내를 확인하지 못했습니다. 화면의 표시를 다시 확인하거나 제조사에 문의하세요.';
}

function resultHeading(result: LookupResult, model: string) {
  if (result.otherModelsOnly) {
    return '입력한 모델의 자료에서 이 표시의 조치를 확인하지 못했습니다. 다른 모델의 조치를 적용하지 말고 제조사에 문의하세요. 아래는 다른 모델을 설명한 곳입니다.';
  }
  if (result.candidateLines.length) {
    return `이름에 「${model.trim()}」 글자가 들어간 제품군의 안내입니다. 본체나 설명서에 적힌 이름과 똑같은 줄을 고르세요.`;
  }
  if (result.type === 'product_line') return '제품군 일치 · 세부 모델에 적용되는지는 설명서에서 확인하세요.';
  if (model.trim()) {
    const common = result.codeMatches.some((entry) =>
      entry.scopeNote && (!result.modelCategory || result.modelCategory === entry.category)
    );
    if (common) return '입력한 모델의 자료는 확인하지 못했습니다. 공통 안내의 적용 범위를 먼저 확인하세요.';
    if (!result.modelCategory && result.codeMatches.some((entry) => !entry.models.length)) {
      return '입력한 모델에 해당하는지 확인하지 못했습니다. 다른 제품군의 안내일 수 있으니 적용 범위를 먼저 확인하세요.';
    }
    return '입력한 모델이나 제품군에서 이 표기를 확인하지 못했습니다. 아래는 다른 제품군 또는 모델의 안내입니다.';
  }
  return result.codeMatches.length > 1
    ? '같은 표기로 여러 안내를 찾았습니다. 명판의 제품군과 모델을 확인한 뒤 선택하세요.'
    : '코드 안내를 찾았습니다. 점검 전에 적용 범위를 확인하세요.';
}

/** 사이트에 카드가 없는 번호는 제품군마다 공식 자가진단 페이지를 바로 연다. */
function LineSources({ brand, entry, knownLine }: { brand: LookupBrand; entry: CodeMatch; knownLine?: string }) {
  const sources = (brand.lines ?? []).filter((line) => knownLine ? line.name === knownLine : entry.productLines.includes(line.name));
  if (!sources.length) return null;
  return (
    <p className="pb-2 text-sm text-sub">
      공식 원문{' '}
      {sources.map((line, i) => (
        <span key={line.name}>{i > 0 && ' · '}<a href={line.url} target="_blank" rel="noopener noreferrer">{line.name}</a></span>
      ))}
    </p>
  );
}

export function ModelCodeLookup({ brands }: { brands: LookupBrand[] }) {
  const [query, setQuery] = useState({ brand: '', code: '', model: '' });
  const [result, setResult] = useState<LookupResult | null>(null);
  const brand = brands.find((option) => option.brand === query.brand);

  function update(field: keyof typeof query, value: string) {
    setQuery({ ...query, [field]: value });
    setResult(null);
  }

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!brand) return;
    const next = lookupErrorCode(brand.entries, query.code, query.model, brand.lines);
    setResult(next);
    if (query.code.trim()) trackErrorCodeLookup(next.type);
  }

  return (
    <section id="model-code-lookup" aria-labelledby="lookup-heading" className="scroll-mt-6 pt-5">
      <div>
        <h2 id="lookup-heading" className="text-xl font-bold">모델명과 코드로 찾기</h2>
        <p id="lookup-help" className="mt-1 text-sm text-sub">
          공백과 콜론을 포함해 화면에 뜬 코드를 그대로 입력하세요. 명판의 모델명 전체나 제품군 이름을 함께 입력하면 결과를 좁힐 수 있습니다.
        </p>
        <form onSubmit={search} aria-describedby="lookup-help" className="mt-3 grid grid-cols-2 items-end gap-3 lg:grid-cols-[12rem_12rem_minmax(0,1fr)_auto]">
          <label htmlFor="lookup-brand" className="text-sm font-bold">
            브랜드
            <select id="lookup-brand" required className={fieldClass} value={query.brand} onChange={(event) => update('brand', event.target.value)}>
              <option value="">브랜드 선택</option>
              {brands.map((option) => <option key={option.brand} value={option.brand}>{option.label}</option>)}
            </select>
          </label>
          <label htmlFor="lookup-code" className="text-sm font-bold">
            화면에 뜬 코드
            <input id="lookup-code" type="text" required autoComplete="off" spellCheck={false} maxLength={40} className={fieldClass} value={query.code} onChange={(event) => update('code', event.target.value)} placeholder="예 E4, Error 4" />
          </label>
          <label htmlFor="lookup-model" className="col-span-2 text-sm font-bold lg:col-span-1">
            모델명 또는 제품군 (선택)
            <input id="lookup-model" type="text" autoComplete="off" spellCheck={false} maxLength={80} className={fieldClass} value={query.model} onChange={(event) => update('model', event.target.value)} placeholder="예 CDW-A0611TS, 거꾸로 IN AD" />
          </label>
          <button type="submit" className="col-span-2 h-12 cursor-pointer rounded-sm bg-ink px-7 font-bold text-white hover:underline lg:col-span-1">
            코드 확인
          </button>
        </form>
        <noscript><p className="mt-3 text-sm">검색을 사용하려면 JavaScript를 켜세요. 아래 제품군·브랜드별 목록에서도 코드를 찾을 수 있습니다.</p></noscript>
        <div id="lookup-result" aria-live="polite" aria-atomic="true">
          {result && brand && (
            <div className="mt-5 max-w-[760px] border-t-2 border-ink pt-4">
              {result.type === 'exact_model' ? (
                <>
                  <p className="font-bold">정확한 모델 일치</p>
                  <ul className="mt-2 divide-y divide-hair border-b border-hair">
                    {result.modelMatches.map(({ entry, source }) => (
                      <li key={`${entry.href}-${source.model}-${source.href}`} className="py-2">
                        <p>{brand.label} {entry.category} · {source.model} · {displayCode(entry)}</p>
                        <p>{entry.description}</p>
                        {source.summary && <p className="mt-1">{source.summary}</p>}
                        {source.action && <p className="mt-1">{source.action}</p>}
                        {source.stopCondition && <p className="mt-1 font-bold text-stop">{source.stopCondition}</p>}
                        <Link href={source.href} className={linkClass}>모델별 점검 범위 보기</Link>
                        <p className="text-sm text-sub">
                          <a href={source.manualUrl} target="_blank" rel="noopener noreferrer">{source.manualLabel}</a>
                          {' '}· 자료 확인 <time dateTime={source.checkedAt}>{source.checkedAt}</time>
                        </p>
                      </li>
                    ))}
                  </ul>
                </>
              ) : result.codeMatches.length > 0 ? (
                <>
                  <p className="font-bold">{resultHeading(result, query.model)}</p>
                  <ul className="mt-2 divide-y divide-hair border-b border-hair">
                    {result.codeMatches.map((entry) => (
                      <li key={`${entry.href}-${entry.code}-${entry.productLines.join()}-${entry.models[0]?.model}`}>
                        {entry.href
                          ? <Link href={entry.href} className={linkClass}>{result.otherModelsOnly ? otherModelLabel(brand.label, entry) : resultLabel(brand.label, entry, result.productLine)}</Link>
                          : <p className="pt-2.5 font-bold">{resultLabel(brand.label, entry, result.productLine)}</p>}
                        {entry.action && !result.otherModelsOnly && <p className="pb-2">{entry.action}</p>}
                        {(!entry.href || (result.knownLine && entry.action)) && <LineSources brand={brand} entry={entry} knownLine={result.knownLine?.name} />}
                        {entry.scopeNote && <p className="pb-2 text-sm text-sub">{entry.scopeNote}</p>}
                        {entry.productLines.length > 0 && entry.models.length > 0 && <p className="pb-2 text-sm text-sub">조치 자료를 확인한 모델 {entry.models.map((source) => source.model).join(' · ')}</p>}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <p className="font-bold">{query.code.trim() ? missingText(result, query.code, query.model) : '화면에 뜬 코드를 입력하세요.'}</p>
                  {query.code.trim() && result.knownLine && (
                    <a href={result.knownLine.url} target="_blank" rel="noopener noreferrer" className={`${linkClass} mr-5`}>{result.knownLine.name} 공식 자가진단 페이지</a>
                  )}
                </>
              )}
              {query.code.trim() && result.similarLines.length > 0 && (
                <p className="mt-2 text-sm text-sub">
                  이름이 비슷한 제품군이 있습니다. 본체에 {result.similarLines.map((line) => line.name).join(', ')}처럼 적혀 있다면 그 이름으로 다시 찾으세요.
                </p>
              )}
              {result.modelMatches.length === 0 && query.code.trim() && brand.serviceUrl && (
                <a href={brand.serviceUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>{brand.label} 공식 서비스 안내</a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
