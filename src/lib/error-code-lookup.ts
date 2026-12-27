import { normalizeActionModel, type ErrorActionModel } from '@/lib/error-action';

export type LookupModel = Pick<ErrorActionModel, 'model' | 'manualUrl' | 'manualLabel' | 'checkedAt'> & {
  href: string;
  /** 같은 설명서가 적용되는 다른 표기(색상 글자가 붙은 모델명 등). 근거 자료에 적힌 이름만 넣는다. */
  aliases?: string[];
  summary?: string;
  /** 먼저 할 일 한 문장 */
  action?: string;
  stopCondition?: string;
};

type LookupAlias = {
  code: string;
  token: string;
  productLine?: string;
  description?: string;
};

export type LookupEntry = {
  category: string;
  code: string;
  description: string;
  productLines: string[];
  aliases?: LookupAlias[];
  /** 사이트 안의 안내. 없으면 제품군의 공식 원문(LookupBrand.lines)으로 보낸다. */
  href?: string;
  models: LookupModel[];
  /** 허브에 항목이 없는 번호의 먼저 할 일 한 문장 */
  action?: string;
  /** 모델을 밝히지 않은 공통 안내라면 그 사실을 결과에 적는다. */
  scopeNote?: string;
};

/** 원문을 제품군 단위로 전부 확인한 브랜드의 제품군 이름과 공식 페이지 */
export type LookupLine = { name: string; url: string };

export type LookupBrand = {
  brand: string;
  label: string;
  entries: LookupEntry[];
  serviceUrl?: string;
  /** 있으면 아는 제품군의 검색은 그 제품군 안에서만 답한다. */
  lines?: LookupLine[];
};

export const LOOKUP_RESULT_TYPES = ['exact_model', 'product_line', 'common', 'none'] as const;
export type LookupResultType = typeof LOOKUP_RESULT_TYPES[number];

type CodeMatch = LookupEntry & { matchedAlias?: LookupAlias };

const normalizeCode = (code: string) => code.trim().toUpperCase().replace(/\s+/g, ' ').replace(/ *\/ */g, '/');

/** 「에러 4」·「오류 4」처럼 한글을 붙여 적은 입력. 숫자만 적은 코드를 먼저 찾고, 없으면 화면의 Error 4로 찾는다. */
const KOREAN_PREFIX = /^(에러|오류)\s*(코드)?\s*/;

function matchesCode(display: string, query: string) {
  const code = normalizeCode(display);
  // 입력에 있는 구분자는 보존한다. 붙여 쓴 E110만 E1 10과 E110 양쪽의 후보가 된다.
  return code === query || (!query.includes(' ') && code.replaceAll(' ', '') === query);
}

function matchCode(entry: LookupEntry, query: string): CodeMatch | undefined {
  if (matchesCode(entry.code, query) || entry.code.split('/').some((part) => matchesCode(part, query))) {
    return entry;
  }
  const alias = entry.aliases?.find((item) => matchesCode(item.code, query));
  if (!alias) return;
  return {
    ...entry,
    matchedAlias: alias,
    // 한 허브 항목을 공유해도 설명서의 앞자리 표기는 해당 제품군에서만 확인됐다.
    productLines: alias.productLine ? [alias.productLine] : entry.productLines,
  };
}

/** 명판의 CDW-는 빼고 부르는 일이 잦아 양쪽에서 떼고 비교한다. 나머지 글자는 모두 같아야 한다. */
const normalizeModel = (model: string) => normalizeActionModel(model).replace(/^CDW-/, '');

/** 「거꾸로 IN」과 「거꾸로IN 가스보일러」를 같은 이름으로 본다. 품목 이름만 적었으면 그대로 둔다. */
function normalizeLine(line: string) {
  const name = normalizeActionModel(line).replaceAll(' ', '');
  return name.replace(/(가스)?보일러(\(제품군\))?$/, '') || name;
}

/** 적은 낱말이 제품군 이름에 모두 들어 있는가. 「ECO S20」도 「거꾸로 ECO 콘덴싱 S20」을 찾는다. */
function lineNameIncludes(line: string, query: string) {
  const name = normalizeLine(line);
  const words = query.trim().split(/\s+/).map(normalizeLine).filter(Boolean);
  return name.includes(normalizeLine(query)) || (words.length > 1 && words.every((word) => name.includes(word)));
}

export function lookupErrorCode(entries: LookupEntry[], code: string, model: string, lines: LookupLine[] = []) {
  const typed = normalizeCode(code);
  const bare = typed.replace(KOREAN_PREFIX, '');
  const queryCode = bare !== typed && /^\d+$/.test(bare) && !entries.some((entry) => matchCode(entry, bare)) ? `ERROR ${bare}` : bare;
  const queryModel = normalizeModel(model);
  const queryLine = queryModel ? normalizeLine(model) : '';
  let codeMatches: CodeMatch[] = [];
  if (queryCode) {
    for (const entry of entries) {
      const match = matchCode(entry, queryCode);
      if (match) codeMatches.push(match);
    }
  }
  const modelMatches = queryModel ? codeMatches.flatMap((entry) => (
    entry.models
      .filter((source) => [source.model, ...(source.aliases ?? [])].some((name) => normalizeModel(name) === queryModel))
      .map((source) => ({ entry, source }))
  )) : [];

  const matchesLine = (line: string) => normalizeLine(line) === queryLine;
  const knownLine = queryLine ? lines.find((line) => matchesLine(line.name)) : undefined;
  // 「콘덴싱」처럼 이름의 일부만 적었으면 하나로 정하지 않고 그 글자가 들어간 제품군만 남겨 고르게 한다.
  const candidateLines = queryLine.length > 1 && !knownLine
    ? lines.filter((line) => lineNameIncludes(line.name, model)) : [];
  // 아는 제품군이면 다른 제품군의 안내는 남기지 않는다.
  const allowed = knownLine ? [knownLine] : candidateLines;
  if (allowed.length) {
    const names = new Set(allowed.map((line) => line.name));
    codeMatches = codeMatches.filter((entry) => entry.productLines.some((line) => names.has(line)));
    if (!knownLine) {
      codeMatches = codeMatches.map((entry) => ({ ...entry, productLines: entry.productLines.filter((line) => names.has(line)) }));
    }
  }

  const productLine = queryLine ? codeMatches.flatMap((entry) => entry.productLines).find(matchesLine) : undefined;
  const type: LookupResultType = modelMatches.length ? 'exact_model'
    : productLine ? 'product_line' : codeMatches.length ? 'common' : 'none';

  // 다른 코드에서 모델을 확인한 경우에도 같은 품목을 앞에 놓을 뿐, 모델 일치로 올리지 않는다.
  const modelCategory = queryModel && type === 'common' ? entries.find((entry) =>
    entry.models.some((source) => normalizeModel(source.model) === queryModel) || entry.productLines.some(matchesLine)
  )?.category : undefined;
  if (modelCategory) {
    codeMatches.sort((a, b) => Number(b.category === modelCategory) - Number(a.category === modelCategory));
  }

  // 모델을 적었는데 이 표시를 다룬 안내가 모두 다른 모델의 것이면, 화면에서 뜻과 조치를 옮겨 주지 않는다.
  const otherModelsOnly = Boolean(queryModel) && type === 'common' && !allowed.length
    && codeMatches.every((entry) => entry.models.length > 0 && !entry.scopeNote);

  return {
    type,
    otherModelsOnly,
    codeMatches: type === 'product_line' ? codeMatches.filter((entry) => entry.productLines.some(matchesLine)) : codeMatches,
    modelMatches,
    productLine,
    modelCategory,
    knownLine,
    candidateLines,
    /** 이름 끝의 L10·AD까지 읽어야 갈리는 제품군 */
    similarLines: knownLine
      ? lines.filter((line) => line !== knownLine && normalizeLine(line.name).includes(queryLine)) : [],
  };
}
