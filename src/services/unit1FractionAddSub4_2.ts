/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FractionVisualSpec, Problem, TargetAnalysis } from '../types/math';
import { gwaWa, iGa } from '../utils/koreanJosa';

export interface Unit1_4_2_Level {
  id: number;
  targetId: string;
  title: string;
  shortLabel: string;
  description: string;
  example: string;
  isComprehensive?: boolean;
}

export const UNIT1_4_2_DATA: Unit1_4_2_Level[] = [
  {
    id: 1,
    targetId: 'unit1_4_2_step01',
    title: '① 진분수의 덧셈 (합이 1 미만)',
    shortLabel: '진분수 덧셈 (합<1)',
    description: '분모가 같은 두 진분수의 합이 1보다 작은 덧셈을 분자끼리 더하는 원리로 익힙니다.',
    example: '2/5 + 1/5 = 3/5',
  },
  {
    id: 2,
    targetId: 'unit1_4_2_step02',
    title: '② 진분수의 덧셈 (받아올림 · 대분수)',
    shortLabel: '진분수 덧셈 (받아올림)',
    description: '분모가 같은 진분수를 더해 가분수가 될 때 대분수로 바꾸어 나타내는 계산을 익힙니다.',
    example: '3/5 + 4/5 = 1과 2/5',
  },
  {
    id: 3,
    targetId: 'unit1_4_2_step03',
    title: '③ 대분수의 덧셈 (받아올림 없음)',
    shortLabel: '대분수 덧셈 (올림X)',
    description: '자연수는 자연수끼리, 진분수는 진분수끼리 더하는 받아올림 없는 대분수 덧셈을 익힙니다.',
    example: '1과 2/5 + 2와 1/5 = 3과 3/5',
  },
  {
    id: 4,
    targetId: 'unit1_4_2_step04',
    title: '④ 대분수의 덧셈 (받아올림 있음)',
    shortLabel: '대분수 덧셈 (올림O)',
    description: '진분수끼리의 합이 가분수가 될 때 자연수로 1 받아올림하는 대분수 덧셈을 익힙니다.',
    example: '1과 3/5 + 2와 4/5 = 4와 2/5',
  },
  {
    id: 5,
    targetId: 'unit1_4_2_step05',
    title: '⑤ 진분수의 뺄셈',
    shortLabel: '진분수 뺄셈',
    description: '분모가 같은 진분수의 뺄셈을 단위분수의 개수 차이로 이해하고 계산합니다.',
    example: '5/7 − 2/7 = 3/7',
  },
  {
    id: 6,
    targetId: 'unit1_4_2_step06',
    title: '⑥ 대분수의 뺄셈 (받아내림 없음)',
    shortLabel: '대분수 뺄셈 (내림X)',
    description: '자연수는 자연수끼리, 분수는 분수끼리 빼는 받아내림 없는 대분수 뺄셈을 익힙니다.',
    example: '3과 4/5 − 1과 2/5 = 2와 2/5',
  },
  {
    id: 7,
    targetId: 'unit1_4_2_step07',
    title: '⑦ (자연수) − (진분수)',
    shortLabel: '(자연수) − (진분수)',
    description: '자연수에서 1을 분모와 같은 가분수로 바꾸어 진분수를 빼는 계산을 익힙니다.',
    example: '1 − 2/5 = 3/5, 3 − 2/5 = 2와 3/5',
  },
  {
    id: 8,
    targetId: 'unit1_4_2_step08',
    title: '⑧ (자연수) − (대분수)',
    shortLabel: '(자연수) − (대분수)',
    description: '자연수에서 1을 가분수로 받아내림하여 대분수를 빼는 계산을 익힙니다.',
    example: '4 − 1과 2/5 = 2와 3/5',
  },
  {
    id: 9,
    targetId: 'unit1_4_2_step09',
    title: '⑨ 대분수의 뺄셈 (받아내림 있음)',
    shortLabel: '대분수 뺄셈 (내림O)',
    description: '분수끼리 뺄 수 없을 때 자연수에서 1을 받아내림하여 계산하는 대분수 뺄셈을 익힙니다.',
    example: '3과 1/5 − 1과 4/5 = 1과 2/5',
  },
  {
    id: 10,
    targetId: 'unit1_4_2_step10',
    title: '⑩ [종합] 분수의 덧셈',
    shortLabel: '[종합] 분수의 덧셈',
    description: '진분수의 덧셈부터 받아올림이 있는 대분수의 덧셈까지 전 유형 9문항을 종합 점검합니다.',
    example: '분수 덧셈 4단계 종합 (9문항)',
    isComprehensive: true,
  },
  {
    id: 11,
    targetId: 'unit1_4_2_step11',
    title: '⑪ [종합] 분수의 뺄셈',
    shortLabel: '[종합] 분수의 뺄셈',
    description: '진분수 뺄셈, 받아내림 없는·있는 대분수 뺄셈 등 분수끼리의 뺄셈 전 유형 9문항을 종합 점검합니다.',
    example: '분수끼리의 뺄셈 종합 (9문항)',
    isComprehensive: true,
  },
  {
    id: 13,
    targetId: 'unit1_4_2_step13',
    title: '⑫ [종합] 자연수 − 분수',
    shortLabel: '[종합] 자연수−분수',
    description: '자연수에서 진분수와 대분수를 빼는 계산만 집중적으로 훈련하는 9문항 종합입니다.',
    example: '1 − 2/5, 3 − 2/5, 4 − 1과 2/5 집중 (9문항)',
    isComprehensive: true,
  },
  {
    id: 12,
    targetId: 'unit1_4_2_step12',
    title: '⑬ [종합] 1단원 분수의 덧셈과 뺄셈',
    shortLabel: '[종합] 1단원 총괄',
    description: '4학년 2학기 1단원 분수의 덧셈과 뺄셈 9개 핵심 차시를 1문제씩 모두 점검하는 총괄 평가입니다.',
    example: '1~9단계 전 유형 종합 (9문항)',
    isComprehensive: true,
  },
];

export const UNIT1_4_2_STEPS: TargetAnalysis[] = UNIT1_4_2_DATA.map((lvl) => ({
  id: lvl.targetId,
  unitId: 4201,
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
    '한 자리 기초셈·자연수 1의 분수 표현·3-2 가분수↔대분수 변환을 1~4번에 배치해 4-2 분수 덧뺄셈으로 자연스럽게 연결합니다.',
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
 * Formats a mixed fraction with natural Korean josa (과/와).
 * Never simplifies/reduces fractions (약분 is Grade 5-1).
 */
export function formatMixed4_2(whole: number, num: number, denom: number): string {
  return `${whole}${gwaWa(whole)} ${num}/${denom}`;
}

function makeMixedAcceptedAnswers(whole: number, num: number, denom: number): string[] {
  const primary = formatMixed4_2(whole, num, denom);
  return [primary, `${whole}과 ${num}/${denom}`, `${whole}와 ${num}/${denom}`, `${whole} ${num}/${denom}`];
}

interface RawQuizItem {
  q: string;
  a: string;
  accepted?: string[];
  visual?: FractionVisualSpec;
}

const DENOMS_STD = [3, 4, 5, 6, 7, 8, 9, 10] as const;
const DENOMS_VISUAL = [3, 4, 5, 6, 7, 8] as const;

/**
 * Generates one target problem for Step 1~9 of 4-2 Unit 1.
 * Strict curriculum rule: NEVER reduce/simplify fractions (keep original denominator).
 */
function buildStepProblem(levelId: number, withVisual: boolean = false): RawQuizItem {
  switch (levelId) {
    // 1단계: 진분수의 덧셈 (합이 1 미만)
    case 1: {
      const d = withVisual ? pick([4, 5, 6, 7, 8]) : pick([4, 5, 6, 7, 8, 9, 10]);
      const n1 = randInt(1, d - 2);
      const n2 = randInt(1, d - 1 - n1);
      const sum = n1 + n2;
      return {
        q: `${n1}/${d} + ${n2}/${d} =`,
        a: `${sum}/${d}`,
        visual: withVisual
          ? {
              kind: 'fraction-add-bars',
              denom: d,
              totalCount: d,
              filledCount: sum,
              num1: n1,
              num2: n2,
            }
          : undefined,
      };
    }

    // 2단계: 진분수의 덧셈 (받아올림 · 대분수로 나타내기)
    case 2: {
      const d = withVisual ? pick(DENOMS_VISUAL) : pick(DENOMS_STD);
      const n1 = randInt(2, d - 1);
      const minN2 = Math.max(2, d - n1 + 1);
      const n2 = randInt(Math.min(minN2, d - 1), d - 1);
      const sum = n1 + n2;
      const rem = sum - d;
      return {
        q: `${n1}/${d} + ${n2}/${d} =`,
        a: formatMixed4_2(1, rem, d),
        accepted: makeMixedAcceptedAnswers(1, rem, d),
        visual: withVisual
          ? {
              kind: 'fraction-add-bars',
              denom: d,
              totalCount: d * 2,
              filledCount: sum,
              num1: n1,
              num2: n2,
            }
          : undefined,
      };
    }

    // 3단계: 대분수의 덧셈 (받아올림 없음)
    case 3: {
      const d = pick([4, 5, 6, 7, 8, 9, 10]);
      const w1 = randInt(1, 4);
      const w2 = randInt(1, 4);
      const n1 = randInt(1, d - 2);
      const n2 = randInt(1, d - 1 - n1);
      const ansW = w1 + w2;
      const ansN = n1 + n2;
      return {
        q: `${formatMixed4_2(w1, n1, d)} + ${formatMixed4_2(w2, n2, d)} =`,
        a: formatMixed4_2(ansW, ansN, d),
        accepted: makeMixedAcceptedAnswers(ansW, ansN, d),
      };
    }

    // 4단계: 대분수의 덧셈 (받아올림 있음)
    case 4: {
      const d = pick(DENOMS_STD);
      const w1 = randInt(1, 4);
      const w2 = randInt(1, 4);
      const n1 = randInt(2, d - 1);
      const minN2 = Math.max(2, d - n1 + 1);
      const n2 = randInt(Math.min(minN2, d - 1), d - 1);
      const ansW = w1 + w2 + 1;
      const ansN = n1 + n2 - d;
      return {
        q: `${formatMixed4_2(w1, n1, d)} + ${formatMixed4_2(w2, n2, d)} =`,
        a: formatMixed4_2(ansW, ansN, d),
        accepted: makeMixedAcceptedAnswers(ansW, ansN, d),
      };
    }

    // 5단계: 진분수의 뺄셈
    case 5: {
      const d = withVisual ? pick([4, 5, 6, 7, 8]) : pick([4, 5, 6, 7, 8, 9, 10]);
      const n1 = randInt(2, d - 1);
      const n2 = randInt(1, n1 - 1);
      const diff = n1 - n2;
      return {
        q: `${n1}/${d} − ${n2}/${d} =`,
        a: `${diff}/${d}`,
        visual: withVisual
          ? {
              kind: 'fraction-sub-bars',
              denom: d,
              totalCount: d,
              filledCount: n1,
              num1: n1,
              subtractCount: n2,
            }
          : undefined,
      };
    }

    // 6단계: 대분수의 뺄셈 (받아내림 없음)
    case 6: {
      const d = pick([4, 5, 6, 7, 8, 9, 10]);
      const n1 = randInt(2, d - 1);
      const n2 = randInt(1, n1 - 1);
      const sameWhole = Math.random() < 0.2;
      const w2 = randInt(1, 4);
      const w1 = sameWhole ? w2 : randInt(w2 + 1, Math.min(7, w2 + 4));
      const ansW = w1 - w2;
      const ansN = n1 - n2;
      const ansStr = ansW === 0 ? `${ansN}/${d}` : formatMixed4_2(ansW, ansN, d);
      return {
        q: `${formatMixed4_2(w1, n1, d)} − ${formatMixed4_2(w2, n2, d)} =`,
        a: ansStr,
        accepted: ansW === 0 ? [ansStr] : makeMixedAcceptedAnswers(ansW, ansN, d),
      };
    }

    // 7단계: (자연수) − (진분수)
    case 7: {
      const d = withVisual ? pick(DENOMS_VISUAL) : pick(DENOMS_STD);
      const w = withVisual
        ? pick([1, 2])
        : Math.random() < 0.35
        ? 1
        : randInt(2, 5);
      const n = randInt(1, d - 1);
      const ansW = w - 1;
      const ansN = d - n;
      const ansStr = ansW === 0 ? `${ansN}/${d}` : formatMixed4_2(ansW, ansN, d);
      return {
        q: `${w} − ${n}/${d} =`,
        a: ansStr,
        accepted: ansW === 0 ? [ansStr] : makeMixedAcceptedAnswers(ansW, ansN, d),
        visual: withVisual
          ? {
              kind: 'fraction-sub-bars',
              denom: d,
              totalCount: w * d,
              filledCount: w * d,
              num1: w * d,
              subtractCount: n,
            }
          : undefined,
      };
    }

    // 8단계: (자연수) − (대분수)
    case 8: {
      const d = pick(DENOMS_STD);
      const zeroRemWhole = Math.random() < 0.25;
      const w2 = randInt(1, 4);
      const w1 = zeroRemWhole ? w2 + 1 : randInt(w2 + 2, Math.min(7, w2 + 4));
      const n2 = randInt(1, d - 1);
      const ansW = w1 - 1 - w2;
      const ansN = d - n2;
      const ansStr = ansW === 0 ? `${ansN}/${d}` : formatMixed4_2(ansW, ansN, d);
      return {
        q: `${w1} − ${formatMixed4_2(w2, n2, d)} =`,
        a: ansStr,
        accepted: ansW === 0 ? [ansStr] : makeMixedAcceptedAnswers(ansW, ansN, d),
      };
    }

    // 9단계: 대분수의 뺄셈 (받아내림 있음)
    case 9:
    default: {
      const d = pick(DENOMS_STD);
      const n1 = randInt(1, d - 2);
      const n2 = randInt(n1 + 1, d - 1);
      const minusProper = Math.random() < 0.2;
      if (minusProper) {
        const w1 = randInt(2, 5);
        const ansW = w1 - 1;
        const ansN = d + n1 - n2;
        return {
          q: `${formatMixed4_2(w1, n1, d)} − ${n2}/${d} =`,
          a: formatMixed4_2(ansW, ansN, d),
          accepted: makeMixedAcceptedAnswers(ansW, ansN, d),
        };
      }
      const w2 = randInt(1, 4);
      const zeroRemWhole = Math.random() < 0.22;
      const w1 = zeroRemWhole ? w2 + 1 : randInt(w2 + 2, Math.min(7, w2 + 4));
      const ansW = w1 - 1 - w2;
      const ansN = d + n1 - n2;
      const ansStr = ansW === 0 ? `${ansN}/${d}` : formatMixed4_2(ansW, ansN, d);
      return {
        q: `${formatMixed4_2(w1, n1, d)} − ${formatMixed4_2(w2, n2, d)} =`,
        a: ansStr,
        accepted: ansW === 0 ? [ansStr] : makeMixedAcceptedAnswers(ansW, ansN, d),
      };
    }
  }
}

function makeTextProblem(
  id: number,
  stage: 1 | 2 | 3 | 4 | 5,
  stageName: string,
  stageSubtitle: string,
  stageColor: Problem['stageColor'],
  item: RawQuizItem
): Problem {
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
    fractionVisual: item.visual,
  };
}

/**
 * Generates 4 prerequisite warm-up problems (1~4번 [선수학습])
 * tailored to addition, non-borrowing subtraction, or borrowing subtraction.
 */
function buildPrerequisites(levelId: number, usedKeys: Set<string>): Problem[] {
  const result: Problem[] = [];

  // 1번: 한 자리 기초 덧셈/뺄셈 (받아올림·받아내림 맞춤, 2~10번과 동일한 좌측 상단 정렬)
  if (levelId <= 4) {
    const needCarry = levelId === 2 || levelId === 4;
    let a = 3;
    let b = 4;
    if (needCarry) {
      a = randInt(4, 8);
      b = randInt(Math.max(2, 10 - a + 1), 9);
    } else {
      a = randInt(2, 6);
      b = randInt(1, 9 - a);
    }
    const q = `${a} + ${b} =`;
    usedKeys.add(q);
    result.push(
      makeTextProblem(1, 1, '선수학습', needCarry ? '받아올림 기초 덧셈' : '기초 덧셈', 'amber', {
        q,
        a: `${a + b}`,
      })
    );
  } else if (levelId <= 6) {
    const a = randInt(5, 9);
    const b = randInt(1, a - 1);
    const q = `${a} − ${b} =`;
    usedKeys.add(q);
    result.push(
      makeTextProblem(1, 1, '선수학습', '기초 뺄셈', 'amber', {
        q,
        a: `${a - b}`,
      })
    );
  } else {
    // 7~9단계: 받아내림 대비 (십몇 − 몇)
    const a = randInt(11, 17);
    const minB = Math.max(4, a - 9);
    const b = randInt(minB, 9);
    const q = `${a} − ${b} =`;
    usedKeys.add(q);
    result.push(
      makeTextProblem(1, 1, '선수학습', '받아내림 기초 뺄셈', 'amber', {
        q,
        a: `${a - b}`,
      })
    );
  }

  // 2번: 1의 가분수 표현 / 분수 크기 비교 / 자연수 1 받아내림
  if (levelId <= 4) {
    const d = pick([3, 4, 5, 6, 7, 8, 9]);
    const item: RawQuizItem = {
      q: `1 = [ ]/${d}`,
      a: `${d}`,
    };
    usedKeys.add(item.q);
    result.push(makeTextProblem(2, 1, '선수학습', '1의 가분수 표현', 'amber', item));
  } else if (levelId <= 6) {
    const d = pick([4, 5, 6, 7, 8, 9]);
    const n1 = randInt(1, d - 1);
    let n2 = randInt(1, d - 1);
    while (n2 === n1) n2 = randInt(1, d - 1);
    const q =
      levelId === 6
        ? `${formatMixed4_2(randInt(1, 3), n1, d)} ○ ${formatMixed4_2(randInt(1, 3), n2, d)}`
        : `${n1}/${d} ○ ${n2}/${d}`;
    let a = n1 > n2 ? '>' : '<';
    if (levelId === 6) {
      const m = q.match(/^(\d+)[과와] (\d+)\/\d+ ○ (\d+)[과와] (\d+)\/\d+$/);
      if (m) {
        const left = Number(m[1]) * d + Number(m[2]);
        const right = Number(m[3]) * d + Number(m[4]);
        a = left > right ? '>' : left < right ? '<' : '=';
      }
    }
    usedKeys.add(q);
    result.push(makeTextProblem(2, 1, '선수학습', '분수 크기 비교', 'amber', { q, a }));
  } else if (levelId === 7 || levelId === 8) {
    const d = pick([3, 4, 5, 6, 7, 8, 9]);
    const w = levelId === 7 && Math.random() < 0.35 ? 1 : randInt(2, 5);
    const q =
      w === 1
        ? `1 = [ ]/${d}`
        : `${w} = ${w - 1}${gwaWa(w - 1)} [ ]/${d}`;
    usedKeys.add(q);
    result.push(
      makeTextProblem(2, 1, '선수학습', '자연수 1 받아내림', 'amber', {
        q,
        a: `${d}`,
      })
    );
  } else {
    // 9단계: 대분수에서 자연수 1 받아내림 (예: 3과 1/5 = 2와 [ 6 ]/5)
    const d = pick([3, 4, 5, 6, 7, 8, 9]);
    const w = randInt(2, 5);
    const n = randInt(1, d - 2);
    const q = `${formatMixed4_2(w, n, d)} = ${w - 1}${gwaWa(w - 1)} [ ]/${d}`;
    usedKeys.add(q);
    result.push(
      makeTextProblem(2, 1, '선수학습', '대분수 1 받아내림', 'amber', {
        q,
        a: `${d + n}`,
      })
    );
  }

  // 3번: 3-2 4단원 복습 — 가분수 → 대분수
  {
    const d = pick([3, 4, 5, 6, 7, 8]);
    const w = randInt(1, 3);
    const r = randInt(1, d - 1);
    const num = w * d + r;
    const item: RawQuizItem = {
      q: `대분수로 바꾸기\n${num}/${d} =`,
      a: formatMixed4_2(w, r, d),
      accepted: makeMixedAcceptedAnswers(w, r, d),
    };
    usedKeys.add(item.q);
    result.push(makeTextProblem(3, 2, '선수학습', '가분수 → 대분수', 'emerald', item));
  }

  // 4번: 3-2 4단원 복습 — 대분수 → 가분수
  {
    const d = pick([3, 4, 5, 6, 7, 8]);
    const w = randInt(1, 3);
    const r = randInt(1, d - 1);
    const num = w * d + r;
    const item: RawQuizItem = {
      q: `가분수로 바꾸기\n${formatMixed4_2(w, r, d)} =`,
      a: `${num}/${d}`,
    };
    usedKeys.add(item.q);
    result.push(makeTextProblem(4, 2, '선수학습', '대분수 → 가분수', 'emerald', item));
  }

  return result;
}

function generateUniqueStepItem(
  levelId: number,
  usedKeys: Set<string>,
  withVisual: boolean = false
): RawQuizItem {
  for (let attempt = 0; attempt < 50; attempt++) {
    const candidate = buildStepProblem(levelId, withVisual);
    if (!usedKeys.has(candidate.q)) {
      usedKeys.add(candidate.q);
      return candidate;
    }
  }
  const fallback = buildStepProblem(levelId, withVisual);
  usedKeys.add(fallback.q);
  return fallback;
}

/**
 * Generates 9-problem 3x3 comprehensive worksheets (Steps 10, 11, 13, 12).
 */
function buildFractionOnlySubVariant(
  variant:
    | 'proper-proper'
    | 'mixed-proper-noborrow'
    | 'mixed-mixed-noborrow'
    | 'mixed-proper-borrow'
    | 'mixed-mixed-borrow'
): { item: RawQuizItem; subtitle: string } {
  if (variant === 'proper-proper') {
    return { item: buildStepProblem(5, false), subtitle: '진분수 뺄셈' };
  }
  if (variant === 'mixed-proper-noborrow') {
    const d = pick([4, 5, 6, 7, 8, 9, 10]);
    const w1 = randInt(1, 5);
    const n1 = randInt(2, d - 1);
    const n2 = randInt(1, n1 - 1);
    const ansN = n1 - n2;
    return {
      item: {
        q: `${formatMixed4_2(w1, n1, d)} − ${n2}/${d} =`,
        a: formatMixed4_2(w1, ansN, d),
        accepted: makeMixedAcceptedAnswers(w1, ansN, d),
      },
      subtitle: '대분수 − 진분수 (내림X)',
    };
  }
  if (variant === 'mixed-mixed-noborrow') {
    return { item: buildStepProblem(6, false), subtitle: '대분수 뺄셈 (내림X)' };
  }
  if (variant === 'mixed-proper-borrow') {
    const d = pick(DENOMS_STD);
    const w1 = randInt(2, 6);
    const n1 = randInt(1, d - 2);
    const n2 = randInt(n1 + 1, d - 1);
    const ansW = w1 - 1;
    const ansN = d + n1 - n2;
    return {
      item: {
        q: `${formatMixed4_2(w1, n1, d)} − ${n2}/${d} =`,
        a: formatMixed4_2(ansW, ansN, d),
        accepted: makeMixedAcceptedAnswers(ansW, ansN, d),
      },
      subtitle: '대분수 − 진분수 (내림O)',
    };
  }
  // mixed-mixed-borrow
  const d = pick(DENOMS_STD);
  const n1 = randInt(1, d - 2);
  const n2 = randInt(n1 + 1, d - 1);
  const w2 = randInt(1, 4);
  const zeroRemWhole = Math.random() < 0.25;
  const w1 = zeroRemWhole ? w2 + 1 : randInt(w2 + 2, Math.min(7, w2 + 4));
  const ansW = w1 - 1 - w2;
  const ansN = d + n1 - n2;
  const ansStr = ansW === 0 ? `${ansN}/${d}` : formatMixed4_2(ansW, ansN, d);
  return {
    item: {
      q: `${formatMixed4_2(w1, n1, d)} − ${formatMixed4_2(w2, n2, d)} =`,
      a: ansStr,
      accepted: ansW === 0 ? [ansStr] : makeMixedAcceptedAnswers(ansW, ansN, d),
    },
    subtitle: '대분수 뺄셈 (내림O)',
  };
}

function generateComprehensive(levelId: number): Problem[] {
  const usedKeys = new Set<string>();

  if (levelId === 11) {
    // [종합] 분수의 뺄셈: 자연수 − 분수 제외, 분수끼리의 뺄셈 전 유형 다양하게 구성 (1번 예시=대분수−대분수 받아내림O)
    const variants: Array<
      | 'proper-proper'
      | 'mixed-proper-noborrow'
      | 'mixed-mixed-noborrow'
      | 'mixed-proper-borrow'
      | 'mixed-mixed-borrow'
    > = [
      'mixed-mixed-borrow',
      'proper-proper',
      'proper-proper',
      'mixed-proper-noborrow',
      'mixed-mixed-noborrow',
      'mixed-mixed-noborrow',
      'mixed-proper-borrow',
      'mixed-mixed-borrow',
      'mixed-mixed-borrow',
    ];
    return variants.map((variant, idx) => {
      let chosen = buildFractionOnlySubVariant(variant);
      for (let attempt = 0; attempt < 50; attempt++) {
        if (!usedKeys.has(chosen.item.q)) break;
        chosen = buildFractionOnlySubVariant(variant);
      }
      usedKeys.add(chosen.item.q);
      return makeTextProblem(idx + 1, 5, '종합', chosen.subtitle, 'rose', chosen.item);
    });
  }

  let sequence: number[];

  if (levelId === 10) {
    // 분수의 덧셈 종합 (1~4단계, 1번 예시=최고난도 4단계, 8~9번 학생 재풀이)
    sequence = [4, 1, 1, 2, 2, 3, 3, 4, 4];
  } else if (levelId === 13) {
    // [종합] 자연수 − 분수: 오직 (자연수) − (진분수) [7] & (자연수) − (대분수) [8]로만 구성 (1번 예시=자연수−대분수)
    sequence = [8, 7, 7, 8, 7, 8, 7, 8, 8];
  } else {
    // 1단원 총괄 (1번 예시=최고난도 9단계, 2~8번 핵심유형, 9번 학생 재풀이)
    sequence = [9, ...shuffle([2, 3, 4, 5, 6, 7, 8]), 9];
  }

  return sequence.map((stepNum, idx) => {
    const lvlInfo = UNIT1_4_2_DATA[stepNum - 1];
    const item = generateUniqueStepItem(stepNum, usedKeys, false);
    return makeTextProblem(
      idx + 1,
      5,
      '종합',
      lvlInfo?.shortLabel || '분수의 덧셈과 뺄셈',
      'rose',
      item
    );
  });
}

/**
 * Main Generator for Grade 4 Semester 2 Unit 1 (분수의 덧셈과 뺄셈)
 */
export function generateUnit1_4_2_Problems(targetId: string): Problem[] {
  const lvl = UNIT1_4_2_DATA.find((d) => d.targetId === targetId) || UNIT1_4_2_DATA[0];

  if (lvl.isComprehensive) {
    return generateComprehensive(lvl.id);
  }

  const usedKeys = new Set<string>();
  const problems: Problem[] = [];

  // 1~4번 [선수학습]
  problems.push(...buildPrerequisites(lvl.id, usedKeys));

  // 5~6번 [누적복습]
  if (lvl.id === 1) {
    // 1단계 누적복습: 단위분수 개수로 분수 덧셈 감각 잇기
    const d1 = pick([5, 6, 7, 8, 9]);
    const a1 = randInt(1, Math.floor((d1 - 1) / 2));
    const b1 = randInt(1, d1 - 1 - a1);
    const q5 = `1/${d1}${iGa(1)} ${a1}개와 ${b1}개이면 모두 몇인가요?`;
    usedKeys.add(q5);
    problems.push(
      makeTextProblem(5, 3, '누적복습', '단위분수 모으기', 'sky', {
        q: q5,
        a: `${a1 + b1}/${d1}`,
      })
    );

    const d2 = pick([4, 5, 6, 7, 8].filter((x) => x !== d1));
    const b2 = randInt(1, d2 - 2);
    const q6 = `1/${d2} + ${b2}/${d2} =`;
    usedKeys.add(q6);
    problems.push(
      makeTextProblem(6, 3, '누적복습', '단위분수 덧셈', 'sky', {
        q: q6,
        a: `${1 + b2}/${d2}`,
      })
    );
  } else {
    const prevStep = lvl.id - 1;
    const prevInfo = UNIT1_4_2_DATA[prevStep - 1];
    for (let i = 0; i < 2; i++) {
      const item = generateUniqueStepItem(prevStep, usedKeys, false);
      problems.push(
        makeTextProblem(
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

  // 7~10번 [오늘목표] (7번 슬롯: 1·2·5·7단계에 흑백 인쇄용 분수 막대 도식 배치)
  const visualSteps = new Set([1, 2, 5, 7]);
  for (let i = 0; i < 4; i++) {
    const useVisual = i === 0 && visualSteps.has(lvl.id);
    const item = generateUniqueStepItem(lvl.id, usedKeys, useVisual);
    problems.push(
      makeTextProblem(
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
