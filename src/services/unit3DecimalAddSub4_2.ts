/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  DecimalVerticalMath,
  FractionVisualSpec,
  MathVisualSpec,
  Problem,
  TargetAnalysis,
} from '../types/math';
import { eulReul, gwaWa } from '../utils/koreanJosa';


export interface Unit3_4_2_Level {
  id: number;
  targetId: string;
  title: string;
  shortLabel: string;
  description: string;
  example: string;
  isComprehensive?: boolean;
}

export const UNIT3_4_2_DATA: Unit3_4_2_Level[] = [
  {
    id: 1,
    targetId: 'unit3_4_2_step01',
    title: '① 소수 두 자리 수 알아보기',
    shortLabel: '소수 두 자리 수',
    description: '0.01의 개수와 자릿값을 이해하고 1/100을 소수 두 자리 수로 나타냅니다.',
    example: '0.01이 37개 → 0.37, 1과 0.25 → 1.25',
  },
  {
    id: 2,
    targetId: 'unit3_4_2_step02',
    title: '② 소수 세 자리 수와 크기 비교',
    shortLabel: '소수 세 자리 · 크기 비교',
    description: '0.001의 자릿값을 익히고 자릿수가 같거나 다른 소수의 크기를 비교합니다.',
    example: '0.001이 245개 → 0.245, 1.4 ○ 1.38',
  },
  {
    id: 3,
    targetId: 'unit3_4_2_step03',
    title: '③ 소수 사이의 관계 (10배·1/10)',
    shortLabel: '소수의 10배 · 1/10',
    description: '소수를 10배·100배하거나 1/10·1/100로 줄일 때 소수점의 이동 규칙을 익힙니다.',
    example: '0.35의 10배 = 3.5, 4.2의 1/10 = 0.42',
  },
  {
    id: 4,
    targetId: 'unit3_4_2_step04',
    title: '④ 소수 한 자리 수의 덧셈',
    shortLabel: '소수 한 자리 덧셈',
    description: '0.1의 개수를 모아 받아올림이 없거나 있는 소수 한 자리 수의 덧셈을 익힙니다.',
    example: '0.4 + 0.3 = 0.7, 1.7 + 0.8 = 2.5',
  },
  {
    id: 5,
    targetId: 'unit3_4_2_step05',
    title: '⑤ 소수 두 자리 수의 덧셈',
    shortLabel: '소수 두 자리 덧셈',
    description: '소수점 자리를 맞추어 세로셈·가로셈으로 소수 두 자리 수의 덧셈을 계산합니다.',
    example: '1.24 + 0.53 = 1.77, 1.45 + 0.35 = 1.8',
  },
  {
    id: 6,
    targetId: 'unit3_4_2_step06',
    title: '⑥ 자릿수가 다른 소수의 덧셈',
    shortLabel: '자릿수 다른 소수 덧셈',
    description: '소수 한 자리와 두 자리, 자연수와 소수의 소수점 자리를 맞추어 더합니다.',
    example: '1.4 + 0.25 = 1.65, 3 + 0.65 = 3.65',
  },
  {
    id: 7,
    targetId: 'unit3_4_2_step07',
    title: '⑦ 소수 한 자리 수의 뺄셈',
    shortLabel: '소수 한 자리 뺄셈',
    description: '받아내림이 없거나 있는 소수 한 자리 수의 뺄셈과 자연수 − 소수를 익힙니다.',
    example: '0.8 − 0.3 = 0.5, 2.3 − 0.7 = 1.6',
  },
  {
    id: 8,
    targetId: 'unit3_4_2_step08',
    title: '⑧ 소수 두 자리 수의 뺄셈',
    shortLabel: '소수 두 자리 뺄셈',
    description: '소수점 자리를 맞추어 받아내림이 있는 소수 두 자리 수의 뺄셈을 계산합니다.',
    example: '3.42 − 1.67 = 1.75, 2.54 − 1.24 = 1.3',
  },
  {
    id: 9,
    targetId: 'unit3_4_2_step09',
    title: '⑨ 자릿수가 다른 소수의 뺄셈',
    shortLabel: '자릿수 다른 소수 뺄셈',
    description: '소수 한 자리 − 소수 두 자리, 자연수 − 소수 두 자리의 받아내림 뺄셈을 익힙니다.',
    example: '2.4 − 1.25 = 1.15, 4 − 1.36 = 2.64',
  },
  {
    id: 10,
    targetId: 'unit3_4_2_step10',
    title: '⑩ [종합] 소수의 자릿값 · 크기 비교 · 10배와 1/10',
    shortLabel: '[종합] 소수 자릿값·크기 비교',
    description: '소수 두·세 자리 수 자릿값, 크기 비교, 10배·1/10 관계 전 유형 9문항을 종합 점검합니다.',
    example: '1~3단계 종합 (9문항)',
    isComprehensive: true,
  },
  {
    id: 11,
    targetId: 'unit3_4_2_step11',
    title: '⑪ [종합] 소수의 덧셈',
    shortLabel: '[종합] 소수의 덧셈',
    description: '소수 한 자리·두 자리·자릿수가 다른 소수의 덧셈 전 유형 9문항을 종합 점검합니다.',
    example: '4~6단계 종합 (9문항)',
    isComprehensive: true,
  },
  {
    id: 12,
    targetId: 'unit3_4_2_step12',
    title: '⑫ [종합] 소수의 뺄셈',
    shortLabel: '[종합] 소수의 뺄셈',
    description: '소수 한 자리·두 자리·자릿수가 다른 소수의 뺄셈 전 유형 9문항을 종합 점검합니다.',
    example: '7~9단계 종합 (9문항)',
    isComprehensive: true,
  },
  {
    id: 14,
    targetId: 'unit3_4_2_step14',
    title: '⑬ [종합] 자릿수가 다른 소수 덧·뺄셈 집중',
    shortLabel: '[종합] 자릿수 다른 소수 덧·뺄셈',
    description: '소수점 자리를 정확히 맞추어야 하는 자릿수가 다른 소수의 덧셈과 뺄셈 9문항을 집중 점검합니다.',
    example: '1.4 + 0.25, 2.4 − 1.25, 4 − 1.36 집중 (9문항)',
    isComprehensive: true,
  },
  {
    id: 13,
    targetId: 'unit3_4_2_step13',
    title: '⑭ [종합] 3단원 소수의 덧셈과 뺄셈',
    shortLabel: '[종합] 3단원 총괄',
    description: '4학년 2학기 3단원 소수의 덧셈과 뺄셈 9개 핵심 차시를 1문제씩 총괄 점검합니다.',
    example: '1~9단계 전 유형 종합 (9문항)',
    isComprehensive: true,
  },
];

export const UNIT3_4_2_STEPS: TargetAnalysis[] = UNIT3_4_2_DATA.map((lvl) => ({
  id: lvl.targetId,
  unitId: 4203,
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.shortLabel,
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: lvl.id >= 7 ? 'exists' : 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.description,
  example: lvl.example,
  prerequisiteDescription:
    '3-1 소수 기초·기초 덧뺄셈(1~2번)과 4-2 1단원 분수 덧뺄셈 누적복습(3~4번)을 거쳐 오늘의 소수 연산으로 이어집니다.',
  prerequisiteRule: {
    stage4Type: 'single_digit_div',
    stage4Description: lvl.shortLabel,
    subtractionBorrowing: lvl.id >= 7,
  },
}));

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Formats an exact scaled integer into a clean decimal string (never suffers float drift).
 * Strips trailing fractional zeros cleanly (e.g., 180 with places=2 -> "1.8", 200 -> "2").
 */
export function formatExactDecimal(scaledInt: number, places: 1 | 2 | 3): string {
  const factor = places === 1 ? 10 : places === 2 ? 100 : 1000;
  const intPart = Math.floor(scaledInt / factor);
  const rem = scaledInt % factor;
  if (rem === 0) return `${intPart}`;
  const fracRaw = String(rem).padStart(places, '0').replace(/0+$/, '');
  return `${intPart}.${fracRaw}`;
}

/** Formats exact fixed-place operand string when exact trailing digit is desired (e.g. "1.24") */
function formatFixedDecimal(scaledInt: number, places: 1 | 2 | 3): string {
  const factor = places === 1 ? 10 : places === 2 ? 100 : 1000;
  const intPart = Math.floor(scaledInt / factor);
  const rem = scaledInt % factor;
  const fracRaw = String(rem).padStart(places, '0');
  return `${intPart}.${fracRaw}`;
}

interface RawDecimalItem {
  q: string;
  a: string;
  accepted?: string[];
  decimalMath?: DecimalVerticalMath;
  fractionVisual?: FractionVisualSpec;
  mathVisual?: MathVisualSpec;
}

/**
 * Generates one target problem for Step 1~9 of 4-2 Unit 3 (소수의 덧셈과 뺄셈).
 */
function buildDecimalStepProblem(
  levelId: number,
  options: { withVisual?: boolean; preferVertical?: boolean } = {}
): RawDecimalItem {
  const { withVisual = false, preferVertical = false } = options;

  switch (levelId) {
    // 1단계: 소수 두 자리 수 알아보기
    case 1: {
      if (withVisual) {
        const tenths = randInt(1, 8);
        const hundredths = randInt(1, 9);
        const total = tenths * 10 + hundredths;
        const ans = formatExactDecimal(total, 2);
        return {
          q: `색칠한 부분을 소수로 나타내면 [   ]`,
          a: ans,
          mathVisual: {
            kind: 'decimal-hundred-grid',
            filledHundredths: total,
          },
        };
      }
      const pattern = randInt(1, 3);
      if (pattern === 1) {
        // 0.01이 n개
        const n = pick([
          randInt(11, 99),
          randInt(101, 299),
        ]);
        const safeN = n % 10 === 0 ? n + randInt(1, 9) : n;
        const ans = formatExactDecimal(safeN, 2);
        return {
          q: `0.01이 ${safeN}개이면 [   ]`,
          a: ans,
        };
      }
      if (pattern === 2) {
        // 1이 a개, 0.1이 b개, 0.01이 c개
        const a = randInt(1, 5);
        const b = pick([0, randInt(1, 9)]);
        const c = randInt(1, 9);
        const ans = formatExactDecimal(a * 100 + b * 10 + c, 2);
        return {
          q: `1이 ${a}개, 0.1이 ${b}개, 0.01이 ${c}개이면 [   ]`,
          a: ans,
        };
      }
      // 분수 ↔ 소수 두 자리 수
      const num = randInt(3, 97);
      const safeNum = num % 10 === 0 ? num + 3 : num;
      const ans = formatExactDecimal(safeNum, 2);
      return {
        q: `${safeNum}/100 = [   ]`,
        a: ans,
      };
    }

    // 2단계: 소수 세 자리 수와 소수의 크기 비교
    case 2: {
      const isCompare = Math.random() < 0.55;
      if (isCompare) {
        // 자릿수가 같거나 다른 소수 크기 비교 (핵심 오개념: 1.4 vs 1.38)
        const mode = randInt(1, 3);
        let v1 = 0;
        let v2 = 0;
        let s1 = '';
        let s2 = '';
        if (mode === 1) {
          // 1.4 vs 1.38 (자릿수가 짧은 쪽이 큰 대표 함정)
          const w = randInt(0, 4);
          const t1 = randInt(2, 8);
          const t2 = t1 - 1;
          const h2 = randInt(1, 9);
          const swap = Math.random() < 0.5;
          v1 = w * 1000 + t1 * 100;
          v2 = w * 1000 + t2 * 100 + h2 * 10;
          s1 = formatFixedDecimal(w * 10 + t1, 1);
          s2 = formatFixedDecimal(w * 100 + t2 * 10 + h2, 2);
          if (swap) {
            [v1, v2] = [v2, v1];
            [s1, s2] = [s2, s1];
          }
        } else if (mode === 2) {
          // 2.05 vs 2.5 (소수 첫째 자리 0 비교)
          const w = randInt(0, 5);
          const d = randInt(1, 9);
          const swap = Math.random() < 0.5;
          v1 = w * 1000 + d * 10;
          v2 = w * 1000 + d * 100;
          s1 = formatFixedDecimal(w * 100 + d, 2);
          s2 = formatFixedDecimal(w * 10 + d, 1);
          if (swap) {
            [v1, v2] = [v2, v1];
            [s1, s2] = [s2, s1];
          }
        } else {
          // 세 자리 소수끼리 비교
          const w = randInt(0, 3);
          const t = randInt(1, 8);
          const h1 = randInt(1, 8);
          let h2 = randInt(1, 8);
          while (h2 === h1) h2 = randInt(1, 8);
          const th1 = randInt(1, 9);
          const th2 = randInt(1, 9);
          v1 = w * 1000 + t * 100 + h1 * 10 + th1;
          v2 = w * 1000 + t * 100 + h2 * 10 + th2;
          s1 = formatFixedDecimal(v1, 3);
          s2 = formatFixedDecimal(v2, 3);
        }
        return {
          q: `${s1} ○ ${s2}`,
          a: v1 > v2 ? '>' : '<',
        };
      }
      // 소수 세 자리 수 표현
      const subType = randInt(1, 2);
      if (subType === 1) {
        const n = randInt(105, 989);
        const safeN = n % 10 === 0 ? n + randInt(1, 9) : n;
        const ans = formatExactDecimal(safeN, 3);
        return {
          q: `0.001이 ${safeN}개이면 [   ]`,
          a: ans,
        };
      }
      const w = randInt(0, 3);
      const t = randInt(0, 9);
      const h = randInt(0, 9);
      const th = randInt(1, 9);
      const total = w * 1000 + t * 100 + h * 10 + th;
      const ans = formatExactDecimal(total, 3);
      if (w === 0) {
        return {
          q: `${total}/1000 = [   ]`,
          a: ans,
        };
      }
      return {
        q: `${w}${gwaWa(w)} 0.${t}${h}${th} = [   ]`,
        a: ans,
      };
    }

    // 3단계: 소수 사이의 관계 (10배, 100배, 1/10, 1/100)
    case 3: {
      const mode = randInt(1, 4);
      if (mode === 1) {
        // 10배
        const base = randInt(12, 89);
        const safeBase = base % 10 === 0 ? base + 3 : base;
        const src = formatExactDecimal(safeBase, 2);
        const ans = formatExactDecimal(safeBase * 10, 2);
        return {
          q: `${src}의 10배 =`,
          a: ans,
        };
      }
      if (mode === 2) {
        // 100배
        const base = randInt(11, 98);
        const safeBase = base % 10 === 0 ? base + 4 : base;
        const useThree = Math.random() < 0.45;
        if (useThree) {
          const v = randInt(15, 495);
          const safeV = v % 10 === 0 ? v + 2 : v;
          return {
            q: `${formatExactDecimal(safeV, 3)}의 100배 =`,
            a: formatExactDecimal(safeV * 100, 3),
          };
        }
        return {
          q: `${formatExactDecimal(safeBase, 2)}의 100배 =`,
          a: formatExactDecimal(safeBase * 100, 2),
        };
      }
      if (mode === 3) {
        // 1/10
        const base = randInt(12, 95);
        const safeBase = base % 10 === 0 ? base + 5 : base;
        const src = formatExactDecimal(safeBase, 1);
        const ans = formatExactDecimal(safeBase, 2);
        return {
          q: `${src}의 1/10 =`,
          a: ans,
        };
      }
      // 1/100
      const base = randInt(12, 89);
      const safeBase = base % 10 === 0 ? base + 7 : base;
      const src = Math.random() < 0.5 ? `${safeBase}` : formatExactDecimal(safeBase, 1);
      const ans =
        src.includes('.') ? formatExactDecimal(safeBase, 3) : formatExactDecimal(safeBase, 2);
      return {
        q: `${src}의 1/100 =`,
        a: ans,
      };
    }

    // 4단계: 소수 한 자리 수의 덧셈 (올림X·올림O)
    case 4: {
      if (withVisual) {
        const carry = Math.random() < 0.5;
        const n1 = carry ? randInt(4, 8) : randInt(2, 6);
        const n2 = carry ? randInt(10 - n1 + 1, 9) : randInt(1, 9 - n1);
        const s1 = formatFixedDecimal(n1, 1);
        const s2 = formatFixedDecimal(n2, 1);
        const ans = formatExactDecimal(n1 + n2, 1);
        return {
          q: `${s1} + ${s2} =`,
          a: ans,
          fractionVisual: {
            kind: 'fraction-add-bars',
            denom: 10,
            totalCount: n1 + n2 > 10 ? 20 : 10,
            filledCount: n1 + n2,
            num1: n1,
            num2: n2,
          },
        };
      }
      const carry = Math.random() < 0.6;
      const w1 = randInt(0, 4);
      const w2 = randInt(0, 3);
      const t1 = carry ? randInt(3, 9) : randInt(1, 7);
      const t2 = carry ? randInt(Math.max(1, 10 - t1), 9) : randInt(1, 9 - t1);
      const v1 = w1 * 10 + t1;
      const v2 = w2 * 10 + t2;
      const s1 = formatFixedDecimal(v1, 1);
      const s2 = formatFixedDecimal(v2, 1);
      const ans = formatExactDecimal(v1 + v2, 1);
      return {
        q: `${s1} + ${s2} =`,
        a: ans,
        decimalMath: preferVertical
          ? { op: '+', topStr: s1, bottomStr: s2, ansStr: ans }
          : undefined,
      };
    }

    // 5단계: 소수 두 자리 수의 덧셈 (소수점 자리 맞춤)
    case 5: {
      const endZero = Math.random() < 0.2;
      const w1 = randInt(0, 4);
      const w2 = randInt(0, 3);
      const t1 = randInt(1, 8);
      const t2 = randInt(1, 8);
      const h1 = randInt(1, 9);
      const h2 = endZero ? 10 - h1 : randInt(1, 9);
      const v1 = w1 * 100 + t1 * 10 + h1;
      const v2 = w2 * 100 + t2 * 10 + h2;
      const s1 = formatFixedDecimal(v1, 2);
      const s2 = formatFixedDecimal(v2, 2);
      const ans = formatExactDecimal(v1 + v2, 2);
      return {
        q: `${s1} + ${s2} =`,
        a: ans,
        decimalMath: preferVertical
          ? { op: '+', topStr: s1, bottomStr: s2, ansStr: ans }
          : undefined,
      };
    }

    // 6단계: 자릿수가 다른 소수의 덧셈 (소수 한 자리 + 소수 두 자리 / 자연수 + 소수)
    case 6: {
      const wholeMode = Math.random() < 0.25;
      if (wholeMode) {
        const w1 = randInt(1, 5);
        const w2 = randInt(0, 2);
        const t2 = randInt(1, 9);
        const h2 = randInt(1, 9);
        const v1 = w1 * 100;
        const v2 = w2 * 100 + t2 * 10 + h2;
        const s1 = `${w1}`;
        const s2 = formatFixedDecimal(v2, 2);
        const ans = formatExactDecimal(v1 + v2, 2);
        return {
          q: `${s1} + ${s2} =`,
          a: ans,
          decimalMath: preferVertical
            ? { op: '+', topStr: s1, bottomStr: s2, ansStr: ans }
            : undefined,
        };
      }
      const w1 = randInt(0, 4);
      const w2 = randInt(0, 3);
      const t1 = randInt(1, 9);
      const t2 = randInt(1, 9);
      const h2 = randInt(1, 9);
      const v1 = w1 * 100 + t1 * 10;
      const v2 = w2 * 100 + t2 * 10 + h2;
      const s1Raw = formatFixedDecimal(w1 * 10 + t1, 1);
      const s2Raw = formatFixedDecimal(v2, 2);
      const swap = Math.random() < 0.4;
      const topS = swap ? s2Raw : s1Raw;
      const botS = swap ? s1Raw : s2Raw;
      const ans = formatExactDecimal(v1 + v2, 2);
      return {
        q: `${topS} + ${botS} =`,
        a: ans,
        decimalMath: preferVertical
          ? { op: '+', topStr: topS, bottomStr: botS, ansStr: ans }
          : undefined,
      };
    }

    // 7단계: 소수 한 자리 수의 뺄셈 (내림X·내림O, 자연수 − 소수 한 자리 포함)
    case 7: {
      if (withVisual) {
        const borrow = Math.random() < 0.5;
        const total = borrow ? randInt(11, 16) : randInt(5, 9);
        const sub = borrow ? randInt(total - 9, 8) : randInt(1, total - 2);
        const s1 = formatFixedDecimal(total, 1);
        const s2 = formatFixedDecimal(sub, 1);
        const ans = formatExactDecimal(total - sub, 1);
        return {
          q: `${s1} − ${s2} =`,
          a: ans,
          fractionVisual: {
            kind: 'fraction-sub-bars',
            denom: 10,
            totalCount: total > 10 ? 20 : 10,
            filledCount: total,
            num1: total,
            subtractCount: sub,
          },
        };
      }
      const mode = randInt(1, 3);
      if (mode === 1) {
        // 자연수 − 소수 한 자리 (예: 3 − 0.4, 4 − 1.7)
        const w1 = randInt(1, 5);
        const w2 = randInt(0, w1 - 1);
        const t2 = randInt(1, 9);
        const v1 = w1 * 10;
        const v2 = w2 * 10 + t2;
        const s1 = `${w1}`;
        const s2 = formatFixedDecimal(v2, 1);
        const ans = formatExactDecimal(v1 - v2, 1);
        return {
          q: `${s1} − ${s2} =`,
          a: ans,
          decimalMath: preferVertical
            ? { op: '-', topStr: s1, bottomStr: s2, ansStr: ans }
            : undefined,
        };
      }
      if (mode === 2) {
        // 받아내림 없음
        const w2 = randInt(0, 3);
        const w1 = randInt(w2, w2 + 3);
        const t1 = randInt(3, 9);
        const t2 = randInt(1, t1 - 1);
        const v1 = w1 * 10 + t1;
        const v2 = w2 * 10 + t2;
        const s1 = formatFixedDecimal(v1, 1);
        const s2 = formatFixedDecimal(v2, 1);
        const ans = formatExactDecimal(v1 - v2, 1);
        return {
          q: `${s1} − ${s2} =`,
          a: ans,
          decimalMath: preferVertical
            ? { op: '-', topStr: s1, bottomStr: s2, ansStr: ans }
            : undefined,
        };
      }
      // 받아내림 있음
      const w2 = randInt(0, 3);
      const w1 = randInt(w2 + 1, w2 + 4);
      const t1 = randInt(1, 7);
      const t2 = randInt(t1 + 1, 9);
      const v1 = w1 * 10 + t1;
      const v2 = w2 * 10 + t2;
      const s1 = formatFixedDecimal(v1, 1);
      const s2 = formatFixedDecimal(v2, 1);
      const ans = formatExactDecimal(v1 - v2, 1);
      return {
        q: `${s1} − ${s2} =`,
        a: ans,
        decimalMath: preferVertical
          ? { op: '-', topStr: s1, bottomStr: s2, ansStr: ans }
          : undefined,
      };
    }

    // 8단계: 소수 두 자리 수의 뺄셈 (소수점 자리 맞춤, 내림X·내림O, 끝자리 0 생략)
    case 8: {
      const endZero = Math.random() < 0.2;
      const borrow = !endZero && Math.random() < 0.65;
      const w2 = randInt(0, 3);
      const w1 = borrow ? randInt(w2 + 1, w2 + 4) : randInt(w2, w2 + 3);
      let t1 = randInt(1, 8);
      let t2 = randInt(1, 8);
      let h1 = randInt(1, 8);
      let h2 = randInt(1, 8);

      if (endZero) {
        t1 = randInt(3, 9);
        t2 = randInt(1, t1 - 1);
        h1 = randInt(1, 9);
        h2 = h1;
      } else if (borrow) {
        h1 = randInt(1, 7);
        h2 = randInt(h1 + 1, 9);
        t1 = randInt(1, 8);
        t2 = randInt(1, 8);
      } else {
        t1 = randInt(2, 9);
        t2 = randInt(1, t1);
        h1 = randInt(2, 9);
        h2 = randInt(1, h1 - 1);
      }

      const v1 = w1 * 100 + t1 * 10 + h1;
      const v2 = w2 * 100 + t2 * 10 + h2;
      if (v1 <= v2) {
        const safeV1 = v2 + 135;
        const s1 = formatFixedDecimal(safeV1, 2);
        const s2 = formatFixedDecimal(v2, 2);
        const ans = formatExactDecimal(safeV1 - v2, 2);
        return {
          q: `${s1} − ${s2} =`,
          a: ans,
          decimalMath: preferVertical
            ? { op: '-', topStr: s1, bottomStr: s2, ansStr: ans }
            : undefined,
        };
      }
      const s1 = formatFixedDecimal(v1, 2);
      const s2 = formatFixedDecimal(v2, 2);
      const ans = formatExactDecimal(v1 - v2, 2);
      return {
        q: `${s1} − ${s2} =`,
        a: ans,
        decimalMath: preferVertical
          ? { op: '-', topStr: s1, bottomStr: s2, ansStr: ans }
          : undefined,
      };
    }

    // 9단계: 자릿수가 다른 소수의 뺄셈 (소수 한 자리 − 소수 두 자리 / 자연수 − 소수 두 자리)
    case 9:
    default: {
      const mode = randInt(1, 3);
      if (mode === 1) {
        // 자연수 − 소수 두 자리 (예: 4 − 1.36)
        const w1 = randInt(1, 6);
        const w2 = randInt(0, w1 - 1);
        const t2 = randInt(0, 9);
        const h2 = randInt(1, 9);
        const v1 = w1 * 100;
        const v2 = w2 * 100 + t2 * 10 + h2;
        const s1 = `${w1}`;
        const s2 = formatFixedDecimal(v2, 2);
        const ans = formatExactDecimal(v1 - v2, 2);
        return {
          q: `${s1} − ${s2} =`,
          a: ans,
          decimalMath: preferVertical
            ? { op: '-', topStr: s1, bottomStr: s2, ansStr: ans }
            : undefined,
        };
      }
      if (mode === 2) {
        // 소수 한 자리 − 소수 두 자리 (예: 2.4 − 1.25, 3.2 − 0.48)
        const w2 = randInt(0, 3);
        const w1 = randInt(w2 + 1, w2 + 4);
        const t1 = randInt(1, 9);
        const t2 = randInt(1, 9);
        const h2 = randInt(1, 9);
        const v1 = w1 * 100 + t1 * 10;
        const v2 = w2 * 100 + t2 * 10 + h2;
        const s1 = formatFixedDecimal(w1 * 10 + t1, 1);
        const s2 = formatFixedDecimal(v2, 2);
        const ans = formatExactDecimal(v1 - v2, 2);
        return {
          q: `${s1} − ${s2} =`,
          a: ans,
          decimalMath: preferVertical
            ? { op: '-', topStr: s1, bottomStr: s2, ansStr: ans }
            : undefined,
        };
      }
      // 소수 두 자리 − 소수 한 자리 (받아내림 포함, 예: 3.24 − 1.7)
      const w2 = randInt(0, 3);
      const w1 = randInt(w2 + 1, w2 + 4);
      const t1 = randInt(1, 6);
      const t2 = randInt(t1 + 1, 9);
      const h1 = randInt(1, 9);
      const v1 = w1 * 100 + t1 * 10 + h1;
      const v2 = w2 * 100 + t2 * 10;
      const s1 = formatFixedDecimal(v1, 2);
      const s2 = formatFixedDecimal(w2 * 10 + t2, 1);
      const ans = formatExactDecimal(v1 - v2, 2);
      return {
        q: `${s1} − ${s2} =`,
        a: ans,
        decimalMath: preferVertical
          ? { op: '-', topStr: s1, bottomStr: s2, ansStr: ans }
          : undefined,
      };
    }
  }
}

function makeDecimalProblem(
  id: number,
  stage: 1 | 2 | 3 | 4 | 5,
  stageName: string,
  stageSubtitle: string,
  stageColor: Problem['stageColor'],
  item: RawDecimalItem
): Problem {
  if (item.decimalMath) {
    return {
      id,
      stage,
      stageName,
      stageSubtitle,
      stageColor,
      type: item.decimalMath.op === '+' ? 'addition' : 'subtraction',
      format: 'vertical',
      decimalMath: item.decimalMath,
      displayStr: item.q,
      answerStr: item.a,
    };
  }
  return {
    id,
    stage,
    stageName,
    stageSubtitle,
    stageColor,
    type: 'text-quiz',
    format: 'text',
    questionText: item.q,
    displayStr: item.q,
    answerStr: item.a,
    acceptedAnswers: item.accepted,
    fractionVisual: item.fractionVisual,
    mathVisual: item.mathVisual,
  };
}

/**
 * Generates 1~4번 [선수학습]:
 * - 1~2번: 3-1 소수 기초 / 자연수 덧뺄셈 예열
 * - 3~4번: 4-2 1단원 분수의 덧셈과 뺄셈 누적복습 (약분 없음!)
 */
function buildPrerequisites(levelId: number, usedKeys: Set<string>): Problem[] {
  const result: Problem[] = [];

  // 1번: 3-1 소수 기초 또는 자연수 받아올림·받아내림 예열
  if (levelId <= 3) {
    const k = randInt(2, 9);
    const q = `0.1이 ${k}개이면 [   ]`;
    usedKeys.add(q);
    result.push(
      makeDecimalProblem(1, 1, '선수학습', '3-1 소수 기초', 'amber', {
        q,
        a: `0.${k}`,
      })
    );
  } else if (levelId <= 6) {
    // 덧셈 대비 두 자리 자연수 덧셈 (받아올림)
    const a = randInt(16, 48);
    const b = randInt(15, 49);
    const q = `${a} + ${b} =`;
    usedKeys.add(q);
    result.push(
      makeDecimalProblem(1, 1, '선수학습', '자연수 덧셈 예열', 'amber', {
        q,
        a: `${a + b}`,
      })
    );
  } else {
    // 뺄셈 대비 두 자리 자연수 받아내림 뺄셈
    const tens1 = randInt(4, 8);
    const ones1 = randInt(1, 6);
    const tens2 = randInt(1, tens1 - 1);
    const ones2 = randInt(ones1 + 1, 9);
    const a = tens1 * 10 + ones1;
    const b = tens2 * 10 + ones2;
    const q = `${a} − ${b} =`;
    usedKeys.add(q);
    result.push(
      makeDecimalProblem(1, 1, '선수학습', '자연수 받아내림 예열', 'amber', {
        q,
        a: `${a - b}`,
      })
    );
  }

  // 2번: 소수↔분수(1/10) 또는 1 = 0.1×10 / 0.1 = 0.01×10 관계
  if (levelId === 1 || levelId === 2) {
    const n = randInt(2, 9);
    const q = `${n}/10 = [   ]`;
    usedKeys.add(q);
    result.push(
      makeDecimalProblem(2, 1, '선수학습', '분수와 소수 관계', 'amber', {
        q,
        a: `0.${n}`,
      })
    );
  } else if (levelId === 3) {
    const q = Math.random() < 0.5 ? `1은 0.1이 [   ]개` : `0.1은 0.01이 [   ]개`;
    usedKeys.add(q);
    result.push(
      makeDecimalProblem(2, 1, '선수학습', '소수 자릿값 관계', 'amber', {
        q,
        a: '10',
      })
    );
  } else {
    const w = randInt(1, 4);
    const d = randInt(1, 9);
    const q = `${w}${gwaWa(w)} 0.${d}이면 [   ]`;
    usedKeys.add(q);
    result.push(
      makeDecimalProblem(2, 1, '선수학습', '소수 자릿값 복습', 'amber', {
        q,
        a: `${w}.${d}`,
      })
    );
  }

  // 3번: 소수 자릿값 묶음 또는 자릿수 다른 자연수 덧뺄셈 (소수점 자릿수 다를 때 0 채우기 대비)
  if (levelId <= 3) {
    let k = randInt(12, 89);
    if (k % 10 === 0) k += 3;
    const q = `0.01이 ${k}개이면 [   ]`;
    usedKeys.add(q);
    result.push(
      makeDecimalProblem(3, 2, '선수학습', '0.01 묶음 자릿값', 'emerald', {
        q,
        a: `0.${k}`,
      })
    );
  } else if (levelId <= 6) {
    // 자릿수 다른 자연수 덧셈 (받아올림 포함, 자릿값 맞추기 예열)
    const a = randInt(15, 78);
    const b = randInt(3, 9);
    const q = `${a} + ${b} =`;
    usedKeys.add(q);
    result.push(
      makeDecimalProblem(3, 2, '선수학습', '자릿값 맞춤 덧셈', 'emerald', {
        q,
        a: `${a + b}`,
      })
    );
  } else {
    // 자릿수 다른 자연수 뺄셈 (받아내림 포함, 자릿값 맞추기 예열)
    const tens = randInt(2, 8);
    const ones = randInt(0, 5);
    const a = tens * 10 + ones;
    const b = randInt(ones + 2, 9);
    const q = `${a} − ${b} =`;
    usedKeys.add(q);
    result.push(
      makeDecimalProblem(3, 2, '선수학습', '자릿값 맞춤 뺄셈', 'emerald', {
        q,
        a: `${a - b}`,
      })
    );
  }

  // 4번: 소수 자릿값 역변환(0.1 / 0.01 개수 세기) — 소수 덧뺄셈 단위 감각 직결
  if (levelId <= 3) {
    const w = randInt(1, 5);
    const h = randInt(1, 9);
    const q = `${w}${gwaWa(w)} 0.0${h}이면 [   ]`;
    usedKeys.add(q);
    result.push(
      makeDecimalProblem(4, 2, '선수학습', '소수 두 자리 조합', 'emerald', {
        q,
        a: `${w}.0${h}`,
      })
    );
  } else if (levelId === 4 || levelId === 7) {
    const w = randInt(1, 5);
    const t = randInt(1, 9);
    const q = `${w}.${t}은 0.1이 [   ]개`;
    usedKeys.add(q);
    result.push(
      makeDecimalProblem(4, 2, '선수학습', '0.1 단위 개수', 'emerald', {
        q,
        a: `${w * 10 + t}`,
      })
    );
  } else {
    const w = randInt(0, 3);
    const t = randInt(1, 9);
    const h = randInt(1, 9);
    const q = `${w}.${t}${h}은 0.01이 [   ]개`;
    usedKeys.add(q);
    result.push(
      makeDecimalProblem(4, 2, '선수학습', '0.01 단위 개수', 'emerald', {
        q,
        a: `${w * 100 + t * 10 + h}`,
      })
    );
  }

  return result;
}

function generateUniqueDecimalItem(
  levelId: number,
  usedKeys: Set<string>,
  options: { withVisual?: boolean; preferVertical?: boolean } = {}
): RawDecimalItem {
  for (let attempt = 0; attempt < 50; attempt++) {
    const cand = buildDecimalStepProblem(levelId, options);
    if (!usedKeys.has(cand.q)) {
      usedKeys.add(cand.q);
      return cand;
    }
  }
  const fallback = buildDecimalStepProblem(levelId, options);
  usedKeys.add(fallback.q);
  return fallback;
}

function buildHardestDecimalAdd(preferVertical: boolean): RawDecimalItem {
  // 자릿수가 다른 소수 덧셈 + 소수 첫째 자리·일의 자리 연속 받아올림 (예: 6.8 + 4.75 = 11.55)
  const w1 = randInt(4, 7);
  const w2 = randInt(Math.max(3, 9 - w1), 6);
  const t1 = randInt(5, 9);
  const t2 = randInt(Math.max(2, 10 - t1), 9);
  const h2 = randInt(2, 9);
  const v1 = w1 * 100 + t1 * 10;
  const v2 = w2 * 100 + t2 * 10 + h2;
  const s1 = formatFixedDecimal(w1 * 10 + t1, 1);
  const s2 = formatFixedDecimal(v2, 2);
  const ans = formatExactDecimal(v1 + v2, 2);
  return {
    q: `${s1} + ${s2} =`,
    a: ans,
    decimalMath: preferVertical
      ? { op: '+', topStr: s1, bottomStr: s2, ansStr: ans }
      : undefined,
  };
}

function buildHardestDecimalSub(preferVertical: boolean): RawDecimalItem {
  // 자릿수가 다른 소수 뺄셈 + 끝자리 0 채우기 연속 받아내림 (예: 5.2 − 1.68 = 3.52)
  const w2 = randInt(1, 3);
  const w1 = randInt(w2 + 2, w2 + 5);
  const t1 = randInt(1, 6);
  const t2 = randInt(t1 + 1, 9);
  const h2 = randInt(3, 9);
  const v1 = w1 * 100 + t1 * 10;
  const v2 = w2 * 100 + t2 * 10 + h2;
  const s1 = formatFixedDecimal(w1 * 10 + t1, 1);
  const s2 = formatFixedDecimal(v2, 2);
  const ans = formatExactDecimal(v1 - v2, 2);
  return {
    q: `${s1} − ${s2} =`,
    a: ans,
    decimalMath: preferVertical
      ? { op: '-', topStr: s1, bottomStr: s2, ansStr: ans }
      : undefined,
  };
}

function generateUniqueCustomDecimal(
  usedKeys: Set<string>,
  factory: () => RawDecimalItem
): RawDecimalItem {
  for (let attempt = 0; attempt < 50; attempt++) {
    const cand = factory();
    if (!usedKeys.has(cand.q)) {
      usedKeys.add(cand.q);
      return cand;
    }
  }
  const fallback = factory();
  usedKeys.add(fallback.q);
  return fallback;
}

/**
 * Generates 9-problem 3x3 comprehensive worksheets (Steps 10, 11, 12, 13, 14).
 */
function generateComprehensive(levelId: number): Problem[] {
  const usedKeys = new Set<string>();

  // 순수 소수 덧·뺄셈 종합(11, 12, 14차시): 1·2열 세로셈, 3열 가로셈, 1번 최고난도 예시 + 하단(7번) 재풀이
  if (levelId === 11 || levelId === 12 || levelId === 14) {
    type PlanKind = 'hardAdd' | 'hardSub' | 4 | 5 | 6 | 7 | 8 | 9;
    const plan: PlanKind[] =
      levelId === 11
        ? ['hardAdd', 5, 4, 4, 5, 6, 'hardAdd', 6, 5]
        : levelId === 12
        ? ['hardSub', 8, 7, 7, 8, 9, 'hardSub', 9, 8]
        : ['hardSub', 'hardAdd', 6, 9, 6, 9, 'hardSub', 'hardAdd', 6];

    return plan.map((slot, idx) => {
      const no = idx + 1;
      const preferVertical = no % 3 !== 0;
      let item: RawDecimalItem;
      let stepNum: number;

      if (slot === 'hardAdd') {
        stepNum = 6;
        item = generateUniqueCustomDecimal(usedKeys, () =>
          buildHardestDecimalAdd(preferVertical)
        );
      } else if (slot === 'hardSub') {
        stepNum = 9;
        item = generateUniqueCustomDecimal(usedKeys, () =>
          buildHardestDecimalSub(preferVertical)
        );
      } else {
        stepNum = slot;
        item = generateUniqueDecimalItem(stepNum, usedKeys, {
          withVisual: false,
          preferVertical,
        });
      }

      const lvlInfo = UNIT3_4_2_DATA[stepNum - 1];
      if (!preferVertical) {
        const isAdd = item.q.includes('+');
        return {
          id: no,
          stage: 5,
          stageName: '종합',
          stageSubtitle: lvlInfo?.shortLabel || '소수의 덧셈과 뺄셈',
          stageColor: 'rose',
          type: isAdd ? 'addition' : 'subtraction',
          format: 'horizontal',
          horizontalExpr: item.q,
          displayStr: item.q,
          answerStr: item.a,
        };
      }

      return makeDecimalProblem(
        no,
        5,
        '종합',
        lvlInfo?.shortLabel || '소수의 덧셈과 뺄셈',
        'rose',
        item
      );
    });
  }

  // 10차시 ([종합] 소수 자릿값, 5쪽):
  // - 1열 (1·4·7번, 3문항): 소수 자릿값 구성 (1번 예시: 분모 100 분수 → 소수 두 자리 수, 4번: 0.01 묶음, 7번: 자연수+소수 합)
  // - 2·3열 (2·3·5·6·8·9번, 6문항): 소수점 이동 계산 (10배, 100배, 1/10, 1/100) — 모든 문항 발문 + [   ] 답안 네모 박스 완비
  if (levelId === 10) {
    const buildPlaceValueColItem = (slotIdx: 0 | 1 | 2): RawDecimalItem => {
      if (slotIdx === 0) {
        // 1번 예시풀이: 분모가 100인 분수 → 소수 두 자리 수
        const num = pick([17, 23, 34, 37, 46, 53, 64, 72, 85, 93]);
        return {
          q: `분수 ${num}/100${eulReul(num)} 소수로 나타내면 [   ]입니다.`,
          a: formatExactDecimal(num, 2),
        };
      }
      if (slotIdx === 1) {
        // 4번: 0.01이 N개 (예: 0.01이 132개이면 [   ]입니다.)
        const n = pick([114, 127, 132, 146, 158, 163, 175, 189, 214, 236, 248, 273]);
        return {
          q: `0.01이 ${n}개이면 [   ]입니다.`,
          a: formatExactDecimal(n, 2),
        };
      }
      // 7번: 자연수와 소수 세 자리 수 합 (예: 3과 0.084를 합한 수는 [   ]입니다.)
      const w = randInt(1, 6);
      const h = randInt(1, 9);
      const th = randInt(1, 9);
      return {
        q: `${w}${gwaWa(w)} 0.0${h}${th}${eulReul(th)} 합한 수는 [   ]입니다.`,
        a: `${w}.0${h}${th}`,
      };
    };

    const buildDecimalShiftItem = (mode: 'x10' | 'x100' | 'd10' | 'd100'): RawDecimalItem => {
      if (mode === 'x10') {
        const useOver1 = Math.random() < 0.45;
        const base = useOver1 ? randInt(112, 489) : randInt(12, 97);
        const safeBase = base % 10 === 0 ? base + 3 : base;
        const src = formatExactDecimal(safeBase, 2);
        const ans = formatExactDecimal(safeBase * 10, 2);
        return {
          q: `${src}의 10배는 [   ]입니다.`,
          a: ans,
        };
      }
      if (mode === 'x100') {
        const useThree = Math.random() < 0.5;
        if (useThree) {
          const v = randInt(14, 487);
          const safeV = v % 10 === 0 ? v + 3 : v;
          return {
            q: `${formatExactDecimal(safeV, 3)}의 100배는 [   ]입니다.`,
            a: formatExactDecimal(safeV * 100, 3),
          };
        }
        const base = randInt(12, 96);
        const safeBase = base % 10 === 0 ? base + 4 : base;
        return {
          q: `${formatExactDecimal(base === safeBase ? base : safeBase, 2)}의 100배는 [   ]입니다.`,
          a: formatExactDecimal(safeBase * 100, 2),
        };
      }
      if (mode === 'd10') {
        const useTwoPlace = Math.random() < 0.4;
        if (useTwoPlace) {
          const base = randInt(12, 89);
          const safeBase = base % 10 === 0 ? base + 6 : base;
          return {
            q: `${formatExactDecimal(safeBase, 2)}의 1/10은 [   ]입니다.`,
            a: formatExactDecimal(safeBase, 3),
          };
        }
        const base = randInt(12, 96);
        const safeBase = base % 10 === 0 ? base + 5 : base;
        return {
          q: `${formatExactDecimal(safeBase, 1)}의 1/10은 [   ]입니다.`,
          a: formatExactDecimal(safeBase, 2),
        };
      }
      // d100
      const base = randInt(12, 89);
      const safeBase = base % 10 === 0 ? base + 7 : base;
      const fromDecimal = Math.random() < 0.55;
      const src = fromDecimal ? formatExactDecimal(safeBase, 1) : `${safeBase}`;
      const ans = fromDecimal
        ? formatExactDecimal(safeBase, 3)
        : formatExactDecimal(safeBase, 2);
      return {
        q: `${src}의 1/100은 [   ]입니다.`,
        a: ans,
      };
    };

    const shiftModes = shuffle<'x10' | 'x100' | 'd10' | 'd100'>([
      'x10',
      'x100',
      'd10',
      'd100',
      pick(['x10', 'x100']),
      pick(['d10', 'd100']),
    ]);

    let col1Cursor = 0;
    let shiftCursor = 0;

    return Array.from({ length: 9 }, (_, idx) => {
      const no = idx + 1;
      const isCol1 = no % 3 === 1; // 1, 4, 7번 (1열)
      if (isCol1) {
        const cIdx = col1Cursor as 0 | 1 | 2;
        col1Cursor++;
        const item = generateUniqueCustomDecimal(usedKeys, () => buildPlaceValueColItem(cIdx));
        return makeDecimalProblem(no, 5, '종합', '소수 자릿값 구성', 'rose', item);
      }
      const mode = shiftModes[shiftCursor++];
      const item = generateUniqueCustomDecimal(usedKeys, () => buildDecimalShiftItem(mode));
      return makeDecimalProblem(no, 5, '종합', '소수점 이동 계산', 'rose', item);
    });
  }

  // 3단원 총괄 (1번 예시=최고난도 9단계, 2~8번 핵심유형, 9번 학생 재풀이)
  const sequence: number[] = [9, ...shuffle([2, 3, 4, 5, 6, 7, 8]), 9];

  const verticalSteps = new Set([5, 6, 8, 9]);
  return sequence.map((stepNum, idx) => {
    const lvlInfo = UNIT3_4_2_DATA[stepNum - 1];
    const preferVertical = verticalSteps.has(stepNum) && idx % 2 === 0;
    const item = generateUniqueDecimalItem(stepNum, usedKeys, {
      withVisual: false,
      preferVertical,
    });
    return makeDecimalProblem(
      idx + 1,
      5,
      '종합',
      lvlInfo?.shortLabel || '소수의 덧셈과 뺄셈',
      'rose',
      item
    );
  });
}

/**
 * Main Generator for Grade 4 Semester 2 Unit 3 (소수의 덧셈과 뺄셈)
 */
export function generateUnit3_4_2_Problems(targetId: string): Problem[] {
  const lvl = UNIT3_4_2_DATA.find((d) => d.targetId === targetId) || UNIT3_4_2_DATA[0];

  if (lvl.isComprehensive) {
    return generateComprehensive(lvl.id);
  }

  const usedKeys = new Set<string>();
  const problems: Problem[] = [];

  // 1~4번 [선수학습] (1~2번 소수·기초셈, 3~4번 4-2 1단원 분수 누적복습)
  problems.push(...buildPrerequisites(lvl.id, usedKeys));

  // 5~6번 [누적복습]
  if (lvl.id === 1) {
    // 1단계 누적복습: 3-1 소수 한 자리 크기 비교 & 자릿값
    const w = randInt(1, 4);
    const t1 = randInt(1, 8);
    let t2 = randInt(1, 9);
    while (t2 === t1) t2 = randInt(1, 9);
    const q5 = `${w}.${t1} ○ ${w}.${t2}`;
    usedKeys.add(q5);
    problems.push(
      makeDecimalProblem(5, 3, '누적복습', '소수 한 자리 비교', 'sky', {
        q: q5,
        a: t1 > t2 ? '>' : '<',
      })
    );

    const w6 = randInt(2, 6);
    const t6 = randInt(1, 9);
    const q6 = `0.1이 ${w6 * 10 + t6}개이면 [   ]`;
    usedKeys.add(q6);
    problems.push(
      makeDecimalProblem(6, 3, '누적복습', '소수 한 자리 자릿값', 'sky', {
        q: q6,
        a: `${w6}.${t6}`,
      })
    );
  } else {
    const prevStep = lvl.id - 1;
    const prevInfo = UNIT3_4_2_DATA[prevStep - 1];
    for (let i = 0; i < 2; i++) {
      const item = generateUniqueDecimalItem(prevStep, usedKeys, {
        withVisual: false,
        preferVertical: false,
      });
      problems.push(
        makeDecimalProblem(
          5 + i,
          3,
          '누적복습',
          prevInfo?.shortLabel || '직전 단계 복습',
          'sky',
          item
        )
      );
    }
  }

  // 7~10번 [오늘목표]
  const visualSteps = new Set([1, 4, 7]);
  const verticalSteps = new Set([5, 6, 8, 9]);
  for (let i = 0; i < 4; i++) {
    const useVisual = i === 0 && visualSteps.has(lvl.id);
    // 5·6·8·9단계: 7~8번은 소수점 자리 맞춤 세로셈, 9~10번은 가로셈으로 균형 훈련
    const preferVertical = verticalSteps.has(lvl.id) && i < 2;
    const item = generateUniqueDecimalItem(lvl.id, usedKeys, {
      withVisual: useVisual,
      preferVertical,
    });
    problems.push(
      makeDecimalProblem(
        7 + i,
        i < 2 ? 4 : 5,
        '오늘목표',
        lvl.shortLabel,
        i < 2 ? 'indigo' : 'rose',
        item
      )
    );
  }

  return problems;
}
