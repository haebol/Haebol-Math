/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, ProblemStage, TargetAnalysis } from '../types/math';

export interface SimpleLevelDef {
  id: number;
  title: string;
  shortLabel: string;
  example: string;
}

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

export function buildTargetSteps(
  prefix: string,
  unitId: number,
  levels: readonly SimpleLevelDef[],
  prereqDesc: string
): TargetAnalysis[] {
  return levels.map(lvl => ({
    id: `${prefix}step${String(lvl.id).padStart(2, '0')}`,
    unitId,
    chapterNumber: lvl.id,
    title: lvl.title,
    shortLabel: lvl.shortLabel,
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: lvl.title,
    example: lvl.example,
    prerequisiteDescription: prereqDesc,
    prerequisiteRule: {
      stage4Type: `${prefix}step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
      stage4Description: lvl.shortLabel,
      subtractionBorrowing: false,
    },
  }));
}

export function makeQuiz(
  id: number,
  stage: ProblemStage,
  stageName: string,
  stageSubtitle: string,
  questionText: string,
  answerStr: string,
  extra?: Partial<Problem>
): Problem {
  return {
    id,
    stage,
    stageName,
    stageSubtitle,
    stageColor: stage <= 2 ? 'amber' : stage === 3 ? 'indigo' : 'emerald',
    type: extra?.type ?? 'text-quiz',
    format: extra?.format ?? 'text',
    questionText,
    displayStr: extra?.displayStr ?? questionText,
    answerStr,
    acceptedAnswers: extra?.acceptedAnswers ?? [answerStr],
    ...extra,
  };
}

export function makeHorizOp(
  id: number,
  stage: ProblemStage,
  stageName: string,
  stageSubtitle: string,
  a: number,
  op: '+' | '-' | '×' | '÷',
  b: number
): Problem {
  const ans =
    op === '+' ? a + b : op === '-' ? a - b : op === '×' ? a * b : Math.floor(a / b);
  const symbol = op === '-' ? '−' : op;
  const expr = `${a} ${symbol} ${b} =`;
  return {
    id,
    stage,
    stageName,
    stageSubtitle,
    stageColor: stage <= 2 ? 'amber' : stage === 3 ? 'indigo' : 'emerald',
    type:
      op === '+'
        ? 'addition'
        : op === '-'
        ? 'subtraction'
        : op === '×'
        ? 'multiplication'
        : 'division',
    format: 'horizontal',
    num1: a,
    num2: b,
    answer: ans,
    horizontalExpr: expr,
    questionText: expr,
    displayStr: expr,
    answerStr: String(ans),
    acceptedAnswers: [String(ans)],
  };
}

export function parseStepNo(stepId: string): number {
  const m = stepId.match(/step(\d+)/);
  return m ? parseInt(m[1], 10) : 1;
}

export function reindexProblems(list: Problem[]): Problem[] {
  return list.map((p, idx) => ({ ...p, id: idx + 1 }));
}

/**
 * Generates up to `count` distinct items from a generator callback.
 * Advances the effective index on collision retries so pool-based generators
 * immediately explore unseen items rather than repeating the same slot.
 */
export function generateUniqueItems(
  count: number,
  factory: (slotIdx: number, attempt: number) => Problem
): Problem[] {
  const result: Problem[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < count; i++) {
    let chosen: Problem | null = null;
    for (let att = 0; att < 40; att++) {
      const cand = factory(i + att, att);
      const key = `${cand.questionText ?? cand.displayStr}__${cand.answerStr}__${JSON.stringify(
        cand.mathVisual ?? null
      )}`;
      if (!seen.has(key)) {
        seen.add(key);
        chosen = cand;
        break;
      }
      chosen = cand;
    }
    if (chosen) result.push(chosen);
  }
  return result;
}

/**
 * Builds Q5~Q6 (누적복습) and Q7~Q10 (오늘목표) without cross-stage duplicates on step 1.
 */
export function splitReviewAndTarget(
  makeTarget: (stepNo: number, count: number, stage: ProblemStage, stageName: string) => Problem[],
  stepNo: number
): Problem[] {
  if (stepNo === 1) {
    const combined = makeTarget(1, 6, 5, '오늘목표');
    return combined.map((p, idx) =>
      idx < 2
        ? { ...p, stage: 3 as ProblemStage, stageName: '누적복습', stageColor: 'indigo' }
        : { ...p, stage: 5 as ProblemStage, stageName: '오늘목표', stageColor: 'emerald' }
    );
  }
  return [
    ...makeTarget(stepNo - 1, 2, 3, '누적복습'),
    ...makeTarget(stepNo, 4, 5, '오늘목표'),
  ];
}

/**
 * Converts a 1~9999 integer to exact Korean Sino-Korean reading (예: 3045 -> "삼천사십오").
 */
export function toKorean4Digit(n: number): string {
  if (n === 0) return '영';
  const digits = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const th = Math.floor(n / 1000);
  const hu = Math.floor((n % 1000) / 100);
  const te = Math.floor((n % 100) / 10);
  const on = n % 10;
  let out = '';
  if (th > 0) out += (th === 1 ? '' : digits[th]) + '천';
  if (hu > 0) out += (hu === 1 ? '' : digits[hu]) + '백';
  if (te > 0) out += (te === 1 ? '' : digits[te]) + '십';
  if (on > 0) out += digits[on];
  return out;
}

/**
 * Native Korean counting words for 1~9 (하나~아홉).
 */
export const NATIVE_KOREAN_1_TO_9: Record<number, string> = {
  1: '하나',
  2: '둘',
  3: '셋',
  4: '넷',
  5: '다섯',
  6: '여섯',
  7: '일곱',
  8: '여덟',
  9: '아홉',
};

export const SINO_KOREAN_1_TO_9: Record<number, string> = {
  1: '일',
  2: '이',
  3: '삼',
  4: '사',
  5: '오',
  6: '육',
  7: '칠',
  8: '팔',
  9: '구',
};

export const NATIVE_TENS: Record<number, string> = {
  10: '열',
  20: '스물',
  30: '서른',
  40: '마흔',
  50: '쉰',
  60: '예순',
  70: '일흔',
  80: '여든',
  90: '아흔',
};

export function toNativeKorean2Digit(n: number): string {
  if (n <= 9) return NATIVE_KOREAN_1_TO_9[n] ?? String(n);
  const t = Math.floor(n / 10) * 10;
  const o = n % 10;
  return `${NATIVE_TENS[t] ?? ''}${o > 0 ? NATIVE_KOREAN_1_TO_9[o] : ''}`;
}
