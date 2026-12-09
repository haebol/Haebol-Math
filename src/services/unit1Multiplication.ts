/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis } from '../types/math';

/**
 * 3학년 2학기 1단원 「곱셈」 10단계 교육과정 정의
 */
export const UNIT1_STEPS: TargetAnalysis[] = [
  {
    id: 'unit1_step01',
    unitId: 1,
    chapterNumber: 1,
    title: '세×한 · 올림 없음',
    shortLabel: '세×한 · 올림 없음',
    dividendDigits: 3,
    dividendForm: 'threeDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '각 자리의 곱이 모두 10보다 작아 올림이 없는 세 자리 수와 한 자리 수의 곱셈입니다.',
    example: '213 × 3 = 639',
    prerequisiteDescription: '기초 구구단과 (두 자리 수) × (한 자리 수)를 다진 후 세 자리 수로 확장합니다.',
    prerequisiteRule: {
      stage4Type: 'basic_twodigit_mul',
      stage4Description: '올림 없는 (두 자리 수) × (한 자리 수) 복습',
      subtractionBorrowing: false,
    },
  },
  {
    id: 'unit1_step02',
    unitId: 1,
    chapterNumber: 2,
    title: '세×한 · 일의 자리 올림',
    shortLabel: '세×한 · 일의 자리 올림',
    dividendDigits: 3,
    dividendForm: 'threeDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '일의 자리 곱에서만 올림이 발생하고 십·백의 자리는 올림이 없는 곱셈입니다.',
    example: '214 × 3 = 642',
    prerequisiteDescription: '01단계 올림 없는 곱셈을 복습하고 일의 자리 올림수 더하기를 연습합니다.',
    prerequisiteRule: {
      stage4Type: 'unit1_step01',
      stage4Description: '01단계 올림 없는 (세 자리 수) × (한 자리 수) 복습',
      subtractionBorrowing: false,
    },
  },
  {
    id: 'unit1_step03',
    unitId: 1,
    chapterNumber: 3,
    title: '세×한 · 십/백의 자리 올림',
    shortLabel: '세×한 · 십/백의 자리 올림',
    dividendDigits: 3,
    dividendForm: 'threeDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '십의 자리 또는 백의 자리에서 올림이 일어나는 (세 자리 수) × (한 자리 수) 곱셈입니다.',
    example: '241 × 3 = 723, 612 × 3 = 1836',
    prerequisiteDescription: '02단계 일의 자리 올림 곱셈을 복습하고 자릿값 올림을 숙달합니다.',
    prerequisiteRule: {
      stage4Type: 'unit1_step02',
      stage4Description: '02단계 일의 자리 올림 (세 자리 수) × (한 자리 수) 복습',
      subtractionBorrowing: false,
    },
  },
  {
    id: 'unit1_step04',
    unitId: 1,
    chapterNumber: 4,
    title: '몇십 × 몇십',
    shortLabel: '몇십 × 몇십',
    dividendDigits: 2,
    dividendForm: 'tens',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: true,
    zeroInQuotient: false,
    description: '일의 자리가 0인 두 자리 수끼리의 곱셈으로, 0의 개수를 활용한 곱셈 원리를 익힙니다.',
    example: '30 × 20 = 600, 40 × 50 = 2000',
    prerequisiteDescription: '03단계 (세 자리 수) × (한 자리 수)를 누적 복습합니다.',
    prerequisiteRule: {
      stage4Type: 'unit1_step03',
      stage4Description: '03단계 십·백의 자리 올림 (세 자리 수) × (한 자리 수) 복습',
      subtractionBorrowing: false,
    },
  },
  {
    id: 'unit1_step05',
    unitId: 1,
    chapterNumber: 5,
    title: '몇십몇 × 몇십',
    shortLabel: '몇십몇 × 몇십',
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '(몇십몇)에 일의 자리가 0인 (몇십)을 곱하는 곱셈입니다.',
    example: '24 × 30 = 720, 36 × 20 = 720',
    prerequisiteDescription: '04단계 (몇십) × (몇십)을 누적 복습합니다.',
    prerequisiteRule: {
      stage4Type: 'unit1_step04',
      stage4Description: '04단계 (몇십) × (몇십) 복습',
      subtractionBorrowing: false,
    },
  },
  {
    id: 'unit1_step06',
    unitId: 1,
    chapterNumber: 6,
    title: '몇 × 몇십몇',
    shortLabel: '몇 × 몇십몇',
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '한 자리 수에 두 자리 수를 곱하는 계산으로 곱셈의 순서와 원리를 익힙니다.',
    example: '4 × 23 = 92, 6 × 35 = 210',
    prerequisiteDescription: '05단계 (몇십몇) × (몇십)을 누적 복습합니다.',
    prerequisiteRule: {
      stage4Type: 'unit1_step05',
      stage4Description: '05단계 (몇십몇) × (몇십) 복습',
      subtractionBorrowing: false,
    },
  },
  {
    id: 'unit1_step07',
    unitId: 1,
    chapterNumber: 7,
    title: '두×두 · 올림 없음',
    shortLabel: '두×두 · 올림 없음',
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '두 자리 수와 두 자리 수의 곱셈 중 각 자리 곱과 덧셈에서 올림이 전혀 없는 기초 곱셈입니다.',
    example: '23 × 12 = 276, 32 × 21 = 672',
    prerequisiteDescription: '06단계 (몇) × (몇십몇)을 누적 복습합니다.',
    prerequisiteRule: {
      stage4Type: 'unit1_step06',
      stage4Description: '06단계 (몇) × (몇십몇) 복습',
      subtractionBorrowing: false,
    },
  },
  {
    id: 'unit1_step08',
    unitId: 1,
    chapterNumber: 8,
    title: '두×두 · 올림 한 번',
    shortLabel: '두×두 · 올림 한 번',
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '(몇십몇) × (몇십몇) 계산 과정에서 올림이 한 번만 일어나는 곱셈입니다.',
    example: '24 × 13 = 312, 35 × 21 = 735',
    prerequisiteDescription: '07단계 올림 없는 두 자리 수 곱셈을 누적 복습합니다.',
    prerequisiteRule: {
      stage4Type: 'unit1_step07',
      stage4Description: '07단계 올림 없는 (몇십몇) × (몇십몇) 복습',
      subtractionBorrowing: false,
    },
  },
  {
    id: 'unit1_step09',
    unitId: 1,
    chapterNumber: 9,
    title: '두×두 · 올림 여러 번',
    shortLabel: '두×두 · 올림 여러 번',
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '부분곱과 덧셈에서 올림이 여러 번 일어나는 두 자리 수 곱셈을 완벽히 정복합니다.',
    example: '47 × 38 = 1786, 56 × 74 = 4144',
    prerequisiteDescription: '08단계 올림 1회 두 자리 수 곱셈을 누적 복습합니다.',
    prerequisiteRule: {
      stage4Type: 'unit1_step08',
      stage4Description: '08단계 올림 1회 (몇십몇) × (몇십몇) 복습',
      subtractionBorrowing: false,
    },
  },
  {
    id: 'unit1_step10',
    unitId: 1,
    chapterNumber: 10,
    title: '[종합] 세×한 곱셈',
    shortLabel: '[종합] 세×한 곱셈',
    dividendDigits: 3,
    dividendForm: 'threeDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '(세 자리 수) × (한 자리 수) 올림 없음, 일의 자리 올림, 십·백의 자리 올림 전 유형(①~③단계)을 골고루 출제하는 9문항 3×3 실전 종합 단계입니다.',
    example: '①~③단계 세×한 전 유형 종합 (9문항)',
    prerequisiteDescription: '세 자리 수와 한 자리 수 곱셈의 전 과정을 종합 점검합니다.',
    prerequisiteRule: {
      stage4Type: 'unit1_step03',
      stage4Description: '세 자리 수 곱셈 종합 점검',
      subtractionBorrowing: false,
    },
  },
  {
    id: 'unit1_step11',
    unitId: 1,
    chapterNumber: 11,
    title: '[종합] 두×두 곱셈',
    shortLabel: '[종합] 두×두 곱셈',
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '(두 자리 수) × (두 자리 수) 및 몇십 곱셈(④~⑨단계) 전 유형을 골고루 출제하는 9문항 3×3 실전 종합 단계입니다.',
    example: '④~⑨단계 두×두 전 유형 종합 (9문항)',
    prerequisiteDescription: '두 자리 수 곱셈의 전 과정을 종합 점검합니다.',
    prerequisiteRule: {
      stage4Type: 'unit1_step09',
      stage4Description: '두 자리 수 곱셈 종합 점검',
      subtractionBorrowing: false,
    },
  },
  {
    id: 'unit1_step12',
    unitId: 1,
    chapterNumber: 12,
    title: '[종합] 1단원 곱셈',
    shortLabel: '[종합] 1단원 곱셈',
    dividendDigits: 3,
    dividendForm: 'threeDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '3-2 1단원 곱셈 전체(①~⑨단계 전 유형)를 골고루 무작위 출제하는 9문항 3×3 총괄 실전 단계입니다.',
    example: '①~⑨단계 곱셈 총괄 종합 (9문항)',
    prerequisiteDescription: '3학년 2학기 1단원 곱셈 전 과정을 완벽히 마스터합니다.',
    prerequisiteRule: {
      stage4Type: 'unit1_step11',
      stage4Description: '1단원 곱셈 전 단원 총괄 평가',
      subtractionBorrowing: false,
    },
  },
];

// Helper: random integer [min, max]
function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Helper: pick random item
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * 01단계: 올림이 없는 (세 자리 수) × (한 자리 수)
 * 예: 213 × 3 = 639
 */
function genStep01Problem(): { num1: number; num2: number; ans: number } {
  const num2 = randInt(2, 4);
  const maxDigit = Math.floor(9 / num2);
  const a = randInt(1, maxDigit);
  const b = randInt(0, maxDigit);
  const c = randInt(1, maxDigit);
  const num1 = a * 100 + b * 10 + c;
  return { num1, num2, ans: num1 * num2 };
}

/**
 * 02단계: 일의 자리에서만 올림이 있는 (세 자리 수) × (한 자리 수)
 * 예: 214 × 3 = 642, 126 × 3 = 378
 */
function genStep02Problem(): { num1: number; num2: number; ans: number } {
  for (let attempt = 0; attempt < 100; attempt++) {
    const num2 = randInt(2, 5);
    const c = randInt(Math.ceil(10 / num2), 9); // c * num2 >= 10
    const carry1 = Math.floor((c * num2) / 10);
    const maxB = Math.floor((9 - carry1) / num2);
    if (maxB < 0) continue;
    const b = randInt(0, maxB); // b * num2 + carry1 < 10 (no tens carry)
    const maxA = Math.floor(9 / num2);
    if (maxA < 1) continue;
    const a = randInt(1, maxA); // a * num2 < 10 (no hundreds carry)

    const num1 = a * 100 + b * 10 + c;
    return { num1, num2, ans: num1 * num2 };
  }
  return { num1: 214, num2: 3, ans: 642 };
}

/**
 * 03단계: 십의 자리 또는 백의 자리에서 올림이 있는 (세 자리 수) × (한 자리 수)
 * 예: 241 × 3 = 723, 612 × 3 = 1836
 */
function genStep03Problem(): { num1: number; num2: number; ans: number } {
  for (let attempt = 0; attempt < 100; attempt++) {
    const num2 = randInt(2, 8);
    const a = randInt(1, 8);
    const b = randInt(1, 9);
    const c = randInt(0, 9);

    const carry1 = Math.floor((c * num2) / 10);
    const tensVal = b * num2 + carry1;
    const carry2 = Math.floor(tensVal / 10);
    const hundredsVal = a * num2 + carry2;

    // Must have carry in tens (carry2 > 0) OR carry in hundreds (hundredsVal >= 10)
    if (carry2 > 0 || hundredsVal >= 10) {
      const num1 = a * 100 + b * 10 + c;
      return { num1, num2, ans: num1 * num2 };
    }
  }
  return { num1: 241, num2: 3, ans: 723 };
}

/**
 * 04단계: (몇십) × (몇십)
 * 예: 30 × 20 = 600, 40 × 50 = 2000
 */
function genStep04Problem(): { num1: number; num2: number; ans: number } {
  const tensArr = [20, 30, 40, 50, 60, 70, 80, 90];
  const num1 = pick(tensArr);
  const num2 = pick(tensArr);
  return { num1, num2, ans: num1 * num2 };
}

/**
 * 05단계: (몇십몇) × (몇십)
 * 예: 24 × 30 = 720, 36 × 20 = 720
 */
function genStep05Problem(): { num1: number; num2: number; ans: number } {
  const tensArr = [20, 30, 40, 50, 60, 70, 80];
  const tens = randInt(1, 8);
  const ones = randInt(1, 9);
  const num1 = tens * 10 + ones;
  const num2 = pick(tensArr);
  return { num1, num2, ans: num1 * num2 };
}

/**
 * 06단계: (몇) × (몇십몇)
 * 예: 4 × 23 = 92, 6 × 35 = 210
 * 세로셈 표기 시 상단에 한 자리 수(몇), 하단에 두 자리 수(몇십몇) 배치
 */
function genStep06Problem(): { num1: number; num2: number; ans: number; displayStr?: string } {
  const single = randInt(2, 9);
  const tens = randInt(1, 7);
  const ones = randInt(1, 9);
  const double = tens * 10 + ones;
  return {
    num1: single,
    num2: double,
    ans: single * double,
    displayStr: `${single} × ${double}`,
  };
}

/**
 * Helper: count total carries in (몇십몇) × (몇십몇)
 */
function countTwodigitMulCarries(num1: number, num2: number): number {
  const a = Math.floor(num1 / 10);
  const b = num1 % 10;
  const c = Math.floor(num2 / 10);
  const d = num2 % 10;

  let carries = 0;

  // Partial product 1: num1 * d
  const p1_ones = b * d;
  const c1 = Math.floor(p1_ones / 10);
  if (c1 > 0) carries++;
  const p1_tens = a * d + c1;
  const c2 = Math.floor(p1_tens / 10);
  if (c2 > 0) carries++;

  // Partial product 2: num1 * c
  const p2_ones = b * c;
  const c3 = Math.floor(p2_ones / 10);
  if (c3 > 0) carries++;
  const p2_tens = a * c + c3;
  const c4 = Math.floor(p2_tens / 10);
  if (c4 > 0) carries++;

  // Addition of partial products: (num1 * d) + (num1 * c * 10)
  const part1 = num1 * d;
  const part2 = num1 * c * 10;
  // check addition carrying
  const add1 = (part1 % 10) + (part2 % 10);
  let addCarry1 = Math.floor(add1 / 10);
  if (addCarry1 > 0) carries++;

  const add2 = Math.floor(part1 / 10) % 10 + Math.floor(part2 / 10) % 10 + addCarry1;
  let addCarry2 = Math.floor(add2 / 10);
  if (addCarry2 > 0) carries++;

  const add3 = Math.floor(part1 / 100) % 10 + Math.floor(part2 / 100) % 10 + addCarry2;
  if (Math.floor(add3 / 10) > 0) carries++;

  return carries;
}

/**
 * 07단계: 올림이 없는 (몇십몇) × (몇십몇)
 * 예: 23 × 12 = 276, 32 × 21 = 672
 */
function genStep07Problem(): { num1: number; num2: number; ans: number } {
  for (let attempt = 0; attempt < 200; attempt++) {
    const a = randInt(1, 4);
    const b = randInt(1, 4);
    const c = randInt(1, 4);
    const d = randInt(1, 4);

    const num1 = a * 10 + b;
    const num2 = c * 10 + d;

    if (countTwodigitMulCarries(num1, num2) === 0) {
      return { num1, num2, ans: num1 * num2 };
    }
  }
  return { num1: 23, num2: 12, ans: 276 };
}

/**
 * 08단계: 올림이 한 번 있는 (몇십몇) × (몇십몇)
 * 예: 35 × 21 = 735, 31 × 24 = 744
 */
function genStep08Problem(): { num1: number; num2: number; ans: number } {
  for (let attempt = 0; attempt < 200; attempt++) {
    const num1 = randInt(12, 65);
    const num2 = randInt(12, 45);
    if (num1 % 10 === 0 || num2 % 10 === 0) continue;

    if (countTwodigitMulCarries(num1, num2) === 1) {
      return { num1, num2, ans: num1 * num2 };
    }
  }
  return { num1: 35, num2: 21, ans: 735 };
}

/**
 * 09단계: 올림이 여러 번 있는 (몇십몇) × (몇십몇)
 * 예: 47 × 38 = 1786, 56 × 74 = 4144
 */
function genStep09Problem(): { num1: number; num2: number; ans: number } {
  for (let attempt = 0; attempt < 200; attempt++) {
    const num1 = randInt(25, 88);
    const num2 = randInt(25, 88);
    if (num1 % 10 === 0 || num2 % 10 === 0) continue;

    if (countTwodigitMulCarries(num1, num2) >= 2) {
      return { num1, num2, ans: num1 * num2 };
    }
  }
  return { num1: 47, num2: 38, ans: 1786 };
}

/**
 * Generate a target problem for any of steps 01 ~ 09
 */
function genTargetProblemByStep(stepIndex: number): { num1: number; num2: number; ans: number; displayStr?: string } {
  switch (stepIndex) {
    case 1: return genStep01Problem();
    case 2: return genStep02Problem();
    case 3: return genStep03Problem();
    case 4: return genStep04Problem();
    case 5: return genStep05Problem();
    case 6: return genStep06Problem();
    case 7: return genStep07Problem();
    case 8: return genStep08Problem();
    case 9: return genStep09Problem();
    default: return genStep01Problem();
  }
}

/**
 * 3-2 1단원 「곱셈」 종합 9문항 전용 생성기 (⑩~⑫단계)
 * 3×3 레이아웃: 1·2열 세로셈, 3열 가로셈 / 1번 최고 난이도 예시 + 하단 동일 난이도 연습
 */
function genHardStep03Problem(): { num1: number; num2: number; ans: number } {
  // 세×한 모든 자리(일·십·백) 받아올림 + 4자리 결과
  for (let attempt = 0; attempt < 200; attempt++) {
    const num2 = randInt(5, 9);
    const o = randInt(4, 9);
    const t = randInt(4, 9);
    const h = randInt(4, 9);
    const c1 = Math.floor((o * num2) / 10);
    const c2 = Math.floor((t * num2 + c1) / 10);
    const c3 = Math.floor((h * num2 + c2) / 10);
    if (c1 >= 2 && c2 >= 2 && c3 >= 2) {
      const num1 = h * 100 + t * 10 + o;
      return { num1, num2, ans: num1 * num2 };
    }
  }
  return { num1: 678, num2: 7, ans: 4746 };
}

function genHardStep09Problem(): { num1: number; num2: number; ans: number } {
  // 두×두 부분곱과 부분곱 덧셈에서 받아올림이 겹치는 최고 난이도 (올림 4회 이상)
  for (let attempt = 0; attempt < 250; attempt++) {
    const num1 = randInt(46, 89);
    const num2 = randInt(46, 89);
    if (num1 % 10 < 4 || num2 % 10 < 4) continue;
    if (countTwodigitMulCarries(num1, num2) >= 4) {
      return { num1, num2, ans: num1 * num2 };
    }
  }
  return { num1: 68, num2: 79, ans: 5372 };
}

export function generateUnit1ComprehensiveProblems(stepNumber: 10 | 11 | 12): Problem[] {
  const problems: Problem[] = [];
  const usedKeys = new Set<string>();

  let stepTypes: number[] = [];
  if (stepNumber === 10) {
    // ⑩ 세×한 곱셈 종합: 1·7번 모든 자리 올림(③), 3·6·9번 가로셈
    stepTypes = [3, 2, 1, 2, 3, 1, 3, 2, 3];
  } else if (stepNumber === 11) {
    // ⑪ 두×두 곱셈 종합: 1·7번 올림 겹치는 두×두(⑨), 3·6·9번 가로셈
    stepTypes = [9, 8, 4, 7, 9, 5, 9, 8, 6];
  } else {
    // ⑫ 1단원 곱셈 종합: 1·7번 올림 겹치는 두×두(⑨), 2·8번 올림 여러 번 세×한(③), 3·6·9번 가로셈
    stepTypes = [9, 3, 4, 7, 8, 5, 9, 3, 6];
  }

  const stepSubtitles: Record<number, string> = {
    1: '세×한 · 올림 없음',
    2: '세×한 · 일의 자리 올림',
    3: '세×한 · 십/백의 자리 올림',
    4: '몇십 × 몇십',
    5: '몇십몇 × 몇십',
    6: '몇 × 몇십몇',
    7: '두×두 · 올림 없음',
    8: '두×두 · 올림 한 번',
    9: '두×두 · 올림 여러 번',
  };

  stepTypes.forEach((st, idx) => {
    const probNo = idx + 1;
    const isCol3 = probNo % 3 === 0;
    const forceHard =
      probNo === 1 || probNo === 7 || (stepNumber === 12 && (probNo === 2 || probNo === 8));
    const gen = () => {
      if (forceHard && st === 9) return genHardStep09Problem();
      if (forceHard && st === 3) return genHardStep03Problem();
      return genTargetProblemByStep(st);
    };

    let pData: { num1: number; num2: number; ans: number; displayStr?: string } | null = null;
    for (let retry = 0; retry < 60; retry++) {
      const candidate = gen();
      const key = `${candidate.num1}_${candidate.num2}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        pData = candidate;
        break;
      }
    }
    if (!pData) {
      pData = gen();
    }

    const subtitle = stepSubtitles[st] || '곱셈 종합';
    const display = pData.displayStr || `${pData.num1} × ${pData.num2}`;

    problems.push({
      id: probNo,
      stage: 5,
      stageName: '곱셈 종합',
      stageSubtitle: subtitle,
      stageColor: 'rose',
      type: 'multiplication',
      format: isCol3 ? 'horizontal' : 'vertical',
      num1: pData.num1,
      num2: pData.num2,
      answer: pData.ans,
      displayStr: display,
      answerStr: `${pData.ans}`,
    });
  });

  return problems;
}

/**
 * 3-2 1단원 「곱셈」 1일 문항 누적연산 생성기
 *
 * [①~⑨단계: 기존 10문항 파이프라인 유지]
 * 1~2번 [구구단 인출]: 당일 곱셈 계산에 필요한 곱셈구구 가로셈 2문제
 * 3번   [받아올림 없는 덧셈]: (두 자리 수) + (한 자리 수) [받아올림 없음 고정]
 * 4번   [받아올림 있는 덧셈]: (두 자리 수) + (한 자리 수) [받아올림 1회 있음 고정]
 * 5~6번 [누적 복습]: 직전 단계 곱셈을 잊지 않도록 누적 복습 세로셈 2문제
 * 7~10번 [오늘의 목표 연산]: 해당 단계의 목표 곱셈 세로셈 4문제
 *
 * [⑩~⑫단계: 신규 종합 9문항 전용 파이프라인]
 * 1~9번 전체 순수 목표 곱셈 세로셈 9문항
 */
export function generateUnit1Problems(stepId: string): Problem[] {
  const stepNumber = parseInt(stepId.replace('unit1_step', ''), 10) || 1;

  // ⑩~⑫단계: 신규 종합 9문항 전용 파이프라인
  if (stepNumber >= 10) {
    return generateUnit1ComprehensiveProblems(stepNumber as 10 | 11 | 12);
  }

  const problems: Problem[] = [];
  const usedKeys = new Set<string>();

  // 1. Generate 7~10번 (오늘의 목표 연산 4문항 세로셈) first to extract relevant multiplication tables
  const targetMaths: Array<{ num1: number; num2: number; ans: number; displayStr?: string }> = [];

  for (let i = 0; i < 4; i++) {
    for (let retry = 0; retry < 50; retry++) {
      const activeStep = stepNumber;
      const tm = genTargetProblemByStep(activeStep);
      const key = `${tm.num1}_${tm.num2}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        targetMaths.push(tm);
        break;
      }
    }
    if (targetMaths.length < i + 1) {
      targetMaths.push(genTargetProblemByStep(stepNumber));
    }
  }

  // 2. 1~2번 [구구단 인출]: 당일 곱셈에 필요한 핵심 구구단 가로셈 2문제
  // Extract single-digit factors or select 2~9 table
  const candidateFactors: number[] = [];
  targetMaths.forEach(t => {
    if (t.num1 >= 2 && t.num1 <= 9) candidateFactors.push(t.num1);
    if (t.num2 >= 2 && t.num2 <= 9) candidateFactors.push(t.num2);
    const ones1 = t.num1 % 10;
    if (ones1 >= 2 && ones1 <= 9) candidateFactors.push(ones1);
    const ones2 = t.num2 % 10;
    if (ones2 >= 2 && ones2 <= 9) candidateFactors.push(ones2);
  });

  const f1 = candidateFactors.length > 0 ? pick(candidateFactors) : randInt(3, 9);
  const altFactors = candidateFactors.filter(x => x !== f1);
  const f2 = altFactors.length > 0 ? pick(altFactors) : randInt(4, 9);

  const mul1_a = f1;
  const mul1_b = randInt(2, 9);
  let mul2_a = f2 || randInt(3, 8);
  let mul2_b = randInt(2, 9);
  for (let att = 0; att < 20 && mul2_a === mul1_a && mul2_b === mul1_b; att++) {
    mul2_a = randInt(3, 9);
    mul2_b = randInt(2, 9);
  }

  problems.push({
    id: 1,
    stage: 1,
    stageName: '① 구구단 인출',
    stageSubtitle: '핵심 구구단 가볍게 인출',
    stageColor: 'amber',
    type: 'multiplication',
    format: 'horizontal',
    num1: mul1_a,
    num2: mul1_b,
    answer: mul1_a * mul1_b,
    displayStr: `${mul1_a} × ${mul1_b}`,
    answerStr: `${mul1_a * mul1_b}`,
  });

  problems.push({
    id: 2,
    stage: 1,
    stageName: '① 구구단 인출',
    stageSubtitle: '핵심 구구단 가볍게 인출',
    stageColor: 'amber',
    type: 'multiplication',
    format: 'horizontal',
    num1: mul2_a,
    num2: mul2_b,
    answer: mul2_a * mul2_b,
    displayStr: `${mul2_a} × ${mul2_b}`,
    answerStr: `${mul2_a * mul2_b}`,
  });

  // 3. 3번 [받아올림 없는 덧셈]: (두 자리 수) + (한 자리 수) [받아올림 없음 고정, 예: 24+3=27, 42+5=47]
  const addNoCarryTens = randInt(1, 8);
  const addNoCarryOnes = randInt(1, 5);
  const addNoCarrySingle = randInt(1, 9 - addNoCarryOnes); // ones + single < 10
  const addNoCarryNum1 = addNoCarryTens * 10 + addNoCarryOnes;
  const addNoCarryAns = addNoCarryNum1 + addNoCarrySingle;

  problems.push({
    id: 3,
    stage: 2,
    stageName: '② 올림수 덧셈',
    stageSubtitle: '받아올림 없는 덧셈',
    stageColor: 'sky',
    type: 'addition',
    format: 'vertical',
    num1: addNoCarryNum1,
    num2: addNoCarrySingle,
    answer: addNoCarryAns,
    hasCarrying: false,
    displayStr: `${addNoCarryNum1} + ${addNoCarrySingle}`,
    answerStr: `${addNoCarryAns}`,
  });

  // 4. 4번 [받아올림 있는 덧셈]: (두 자리 수) + (한 자리 수) [받아올림 1회 있음 고정, 예: 38+5=43, 56+7=63]
  const addCarryTens = randInt(1, 8);
  const addCarryOnes = randInt(4, 9);
  const addCarrySingle = randInt(10 - addCarryOnes, 9); // ones + single >= 10
  const addCarryNum1 = addCarryTens * 10 + addCarryOnes;
  const addCarryAns = addCarryNum1 + addCarrySingle;

  problems.push({
    id: 4,
    stage: 2,
    stageName: '② 올림수 덧셈',
    stageSubtitle: '받아올림 있는 덧셈',
    stageColor: 'sky',
    type: 'addition',
    format: 'vertical',
    num1: addCarryNum1,
    num2: addCarrySingle,
    answer: addCarryAns,
    hasCarrying: true,
    displayStr: `${addCarryNum1} + ${addCarrySingle}`,
    answerStr: `${addCarryAns}`,
  });

  // 5. 5~6번 [누적 복습]: 직전 단계 곱셈을 잊지 않도록 세로셈 2문제
  const reviewMaths: Array<{ num1: number; num2: number; ans: number; displayStr?: string }> = [];
  const reviewStep = stepNumber === 1 ? 0 : stepNumber === 10 ? randInt(1, 8) : stepNumber - 1;

  for (let i = 0; i < 2; i++) {
    let pickedReview: { num1: number; num2: number; ans: number; displayStr?: string } | null = null;
    for (let retry = 0; retry < 40; retry++) {
      let cand: { num1: number; num2: number; ans: number; displayStr?: string };
      if (reviewStep === 0) {
        // 01단계 전: 기초 (두 자리 수) × (한 자리 수)
        const t = randInt(1, 4);
        const o = randInt(1, 4);
        const s = randInt(2, 3);
        const n1 = t * 10 + o;
        cand = { num1: n1, num2: s, ans: n1 * s };
      } else {
        cand = genTargetProblemByStep(reviewStep);
      }
      const key = `${cand.num1}_${cand.num2}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        pickedReview = cand;
        break;
      }
    }
    if (!pickedReview) {
      pickedReview = reviewStep === 0
        ? { num1: 23, num2: 3, ans: 69 }
        : genTargetProblemByStep(reviewStep);
    }
    reviewMaths.push(pickedReview);
  }

  problems.push({
    id: 5,
    stage: 3,
    stageName: '③ 누적 복습',
    stageSubtitle: '직전 단계 곱셈 복습',
    stageColor: 'emerald',
    type: 'multiplication',
    format: 'vertical',
    num1: reviewMaths[0].num1,
    num2: reviewMaths[0].num2,
    answer: reviewMaths[0].ans,
    displayStr: reviewMaths[0].displayStr || `${reviewMaths[0].num1} × ${reviewMaths[0].num2}`,
    answerStr: `${reviewMaths[0].ans}`,
  });

  problems.push({
    id: 6,
    stage: 3,
    stageName: '③ 누적 복습',
    stageSubtitle: '직전 단계 곱셈 복습',
    stageColor: 'emerald',
    type: 'multiplication',
    format: 'vertical',
    num1: reviewMaths[1].num1,
    num2: reviewMaths[1].num2,
    answer: reviewMaths[1].ans,
    displayStr: reviewMaths[1].displayStr || `${reviewMaths[1].num1} × ${reviewMaths[1].num2}`,
    answerStr: `${reviewMaths[1].ans}`,
  });

  // 6. 7~10번 [오늘의 목표 연산 4문항 세로셈]: 7~8번(Row 4), 9~10번(Row 5)
  // 7번
  problems.push({
    id: 7,
    stage: 4,
    stageName: '④ 오늘의 연산',
    stageSubtitle: '오늘 목표 곱셈',
    stageColor: 'rose',
    type: 'multiplication',
    format: 'vertical',
    num1: targetMaths[0].num1,
    num2: targetMaths[0].num2,
    answer: targetMaths[0].ans,
    displayStr: targetMaths[0].displayStr || `${targetMaths[0].num1} × ${targetMaths[0].num2}`,
    answerStr: `${targetMaths[0].ans}`,
  });

  // 8번
  problems.push({
    id: 8,
    stage: 4,
    stageName: '④ 오늘의 연산',
    stageSubtitle: '오늘 목표 곱셈',
    stageColor: 'rose',
    type: 'multiplication',
    format: 'vertical',
    num1: targetMaths[1].num1,
    num2: targetMaths[1].num2,
    answer: targetMaths[1].ans,
    displayStr: targetMaths[1].displayStr || `${targetMaths[1].num1} × ${targetMaths[1].num2}`,
    answerStr: `${targetMaths[1].ans}`,
  });

  // 9번
  problems.push({
    id: 9,
    stage: 5,
    stageName: '⑤ 오늘의 연산',
    stageSubtitle: '오늘 목표 곱셈',
    stageColor: 'rose',
    type: 'multiplication',
    format: 'vertical',
    num1: targetMaths[2].num1,
    num2: targetMaths[2].num2,
    answer: targetMaths[2].ans,
    displayStr: targetMaths[2].displayStr || `${targetMaths[2].num1} × ${targetMaths[2].num2}`,
    answerStr: `${targetMaths[2].ans}`,
  });

  // 10번
  problems.push({
    id: 10,
    stage: 5,
    stageName: '⑤ 오늘의 연산',
    stageSubtitle: '오늘 목표 곱셈',
    stageColor: 'rose',
    type: 'multiplication',
    format: 'vertical',
    num1: targetMaths[3].num1,
    num2: targetMaths[3].num2,
    answer: targetMaths[3].ans,
    displayStr: targetMaths[3].displayStr || `${targetMaths[3].num1} × ${targetMaths[3].num2}`,
    answerStr: `${targetMaths[3].ans}`,
  });

  return problems;
}
