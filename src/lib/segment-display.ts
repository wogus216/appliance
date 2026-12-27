/**
 * 7세그먼트 표시창에 글자를 그리는 규칙.
 *
 * 획 이름은 표준 배치(a 위, b 오른쪽 위, c 오른쪽 아래, d 아래, e 왼쪽 아래, f 왼쪽 위, g 가운데)다.
 * K·M·V·W·X처럼 일곱 획으로 그릴 수 없는 글자는 비슷한 모양을 지어내지 않고 null을 돌려준다 —
 * 부르는 쪽이 일반 글자로 바꿔 보여준다.
 */
const SEGMENTS: Record<string, string> = {
  '0': 'abcdef', '1': 'bc', '2': 'abdeg', '3': 'abcdg', '4': 'bcfg',
  '5': 'acdfg', '6': 'acdefg', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg',
  A: 'abcefg', b: 'cdefg', C: 'adef', c: 'deg', d: 'bcdeg', E: 'adefg', F: 'aefg',
  H: 'bcefg', h: 'cefg', L: 'def', n: 'ceg', O: 'abcdef', o: 'cdeg', P: 'abefg',
  r: 'eg', S: 'acdfg', t: 'defg', U: 'bcdef', u: 'cde', y: 'bcdfg', '-': 'g',
};
// 대문자·소문자 중 한쪽 모양만 있는 글자
const SAME_SHAPE: Record<string, string> = { a: 'A', B: 'b', D: 'd', e: 'E', f: 'F', l: 'L', N: 'n', p: 'P', R: 'r', s: 'S', T: 't', Y: 'y' };

const DIGIT_WIDTH = 60;
const GAP = 16;
export const SEGMENT_HEIGHT = 100;

export type SegmentCell =
  | { kind: 'digit'; x: number; lit: string }
  | { kind: 'colon'; x: number };

export type SegmentLayout = { cells: SegmentCell[]; width: number };

/** 그릴 수 없는 글자가 하나라도 있으면 null */
export function layoutSegments(text: string): SegmentLayout | null {
  const cells: SegmentCell[] = [];
  let x = 0;
  for (const char of text) {
    if (char === ' ') { x += 34; continue; }
    if (char === ':') { cells.push({ kind: 'colon', x }); x += 12 + GAP; continue; }
    const lit = SEGMENTS[char] ?? SEGMENTS[SAME_SHAPE[char] ?? ''];
    if (!lit) return null;
    cells.push({ kind: 'digit', x, lit });
    x += DIGIT_WIDTH + GAP;
  }
  return cells.length ? { cells, width: x - GAP } : null;
}

const INSET = 1.4;
const HALF = 5;

/** 획 하나의 육각형 꼭짓점. 끝을 45도로 깎아 획 사이에 틈을 둔다. */
export function segmentPoints(segment: string, offsetX: number): string {
  const y = { a: 5, g: 50, d: 95 }[segment];
  let points: [number, number][];
  if (y !== undefined) {
    const from = 5 + INSET;
    const to = 55 - INSET;
    points = [[from, y], [from + HALF, y - HALF], [to - HALF, y - HALF], [to, y], [to - HALF, y + HALF], [from + HALF, y + HALF]];
  } else {
    const x = segment === 'f' || segment === 'e' ? 5 : 55;
    const [top, bottom] = segment === 'f' || segment === 'b' ? [5 + INSET, 50 - INSET] : [50 + INSET, 95 - INSET];
    points = [[x, top], [x + HALF, top + HALF], [x + HALF, bottom - HALF], [x, bottom], [x - HALF, bottom - HALF], [x - HALF, top + HALF]];
  }
  return points.map(([px, py]) => `${Math.round((px + offsetX) * 10) / 10},${Math.round(py * 10) / 10}`).join(' ');
}
