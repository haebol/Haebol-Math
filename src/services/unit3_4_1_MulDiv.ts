/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';

/* ==========================================================================
   해볼누적연산 | 4학년 1학기 3단원 [곱셈과 나눗셈] 전용 독립 모듈 (18차시 핀셋 개편)
   - 곱셈 파트 (1~5차시): 몇백×몇십 → 세×몇십 → 세×두(올림 적음) → 세×두(올림 여러 번) → 세×두(중간 0)
   - 나눗셈 파트 (6~14차시): 두÷몇십 → 세÷몇십 → 두÷두(어림 그대로/몫 고치기)
     → 세÷두 몫 한 자리(어림 그대로/몫 고치기) → 세÷두 몫 두 자리(기본/몫 고치기/몫 끝 0)
   - 특화 (15번 슬롯): unit_4_1_3_special (unitCatalog에서 종합 직전 자동 삽입)
   - 종합 (16~18번 슬롯, step15~17): 곱셈 종합 · 나눗셈 종합 · 3단원 전체 종합 (3개)
   - 레이아웃 규칙:
     * 누적연산(2×5): 상단 1~6번 가로셈 · 하단 7~10번 세로셈
     * 종합(3×3): 9문항 전체 세로셈
   ========================================================================== */

export const Unit_4_1_3_Data = {
  unitId: '4-1-3',
  unitTitle: '3. 곱셈과 나눗셈',
  levels: [
    // 곱셈 파트 (5차시)
    { id: 1, title: '몇백 × 몇십', isComp: false },
    { id: 2, title: '세×몇십', isComp: false },
    { id: 3, title: '세×두 · 기본', isComp: false },
    { id: 4, title: '세×두 · 올림 여러 번', isComp: false },
    { id: 5, title: '세×두 · 중간 0', isComp: false },
    // 나눗셈 파트 (9차시)
    { id: 6, title: '두÷몇십', isComp: false },
    { id: 7, title: '세÷몇십', isComp: false },
    { id: 8, title: '두÷두 · 기본', isComp: false },
    { id: 9, title: '두÷두 · 심화', isComp: false },
    { id: 10, title: '세÷두 · 몫 한 자리 · 기본', isComp: false },
    { id: 11, title: '세÷두 · 몫 한 자리 · 심화', isComp: false },
    { id: 12, title: '세÷두 · 몫 두 자리 · 기본', isComp: false },
    { id: 13, title: '세÷두 · 몫 두 자리 · 심화', isComp: false },
    { id: 14, title: '세÷두 · 몫 끝 0', isComp: false },
    // 종합 파트 (3차시)
    { id: 15, title: '[종합] 세 자리 수 × 두 자리 수', isComp: true },
    { id: 16, title: '[종합] 두 자리 수로 나누기', isComp: true },
    { id: 17, title: '[종합] 3단원 곱셈과 나눗셈', isComp: true },
  ],
};

export const UNIT_4_1_3_STEPS: TargetAnalysis[] = Unit_4_1_3_Data.levels.map((lvl) => {
  const isMulStep = lvl.id <= 5 || lvl.id === 15;
  const isDivStep = (lvl.id >= 6 && lvl.id <= 14) || lvl.id === 16 || lvl.id === 17;
  const isTwoDigitDividend = lvl.id === 6 || lvl.id === 8 || lvl.id === 9;
  return {
    id: `unit_4_1_3_step${String(lvl.id).padStart(2, '0')}`,
    unitId: 4103,
    chapterNumber: lvl.id,
    title: lvl.title,
    shortLabel: lvl.title,
    dividendDigits: isTwoDigitDividend ? 2 : 3,
    dividendForm: isTwoDigitDividend ? 'twoDigit' : 'threeDigit',
    divisorDigits: 2,
    remainder: isDivStep ? 'any' : 'none',
    borrowing: lvl.id === 3 ? 'none' : 'exists',
    zeroInDividend: lvl.id === 5,
    zeroInQuotient: lvl.id === 14,
    description: lvl.title,
    example: lvl.title,
    prerequisiteDescription: isMulStep
      ? '두×한·몇백×몇십(1~2번), 두×두·부분곱 덧셈(3~4번), 직전 곱셈 누적(5~6번)'
      : '몫 어림 곱셈(1~2번), 받아내림 뺄셈(3~4번), 직전 나눗셈 누적(5~6번)',
    prerequisiteRule: {
      stage4Type: `unit_4_1_3_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
      stage4Description: lvl.title,
      subtractionBorrowing: isDivStep,
    },
  };
});

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

interface Raw413Item {
  type: 'addition' | 'subtraction' | 'multiplication' | 'division';
  num1: number;
  num2: number;
  answer: number;
  remainder?: number;
  format: 'horizontal' | 'vertical';
  subtitle: string;
}

/* -------------------- 수학 검증 헬퍼 (올림 횟수 · 가몫 어림) -------------------- */

/** 세 자리 수 × 두 자리 수에서 발생하는 총 받아올림 횟수(부분곱 2줄 + 합산 덧셈) */
function countMul3x2Carries(a: number, b: number): number {
  const h = Math.floor(a / 100);
  const t = Math.floor((a % 100) / 10);
  const o = a % 10;
  const bT = Math.floor(b / 10);
  const bO = b % 10;

  let carries = 0;

  // 일의 자리 부분곱 (a × bO)
  const c1 = Math.floor((o * bO) / 10);
  if (c1 > 0) carries++;
  const c2 = Math.floor((t * bO + c1) / 10);
  if (c2 > 0) carries++;
  const c3 = Math.floor((h * bO + c2) / 10);
  if (c3 > 0) carries++;

  // 십의 자리 부분곱 (a × bT)
  const d1 = Math.floor((o * bT) / 10);
  if (d1 > 0) carries++;
  const d2 = Math.floor((t * bT + d1) / 10);
  if (d2 > 0) carries++;
  const d3 = Math.floor((h * bT + d2) / 10);
  if (d3 > 0) carries++;

  // 부분곱 합산 덧셈 (p1 + p2 * 10)
  let p1 = a * bO;
  let p2 = a * bT * 10;
  let addCarry = 0;
  while (p1 > 0 || p2 > 0) {
    const sum = (p1 % 10) + (p2 % 10) + addCarry;
    addCarry = Math.floor(sum / 10);
    if (addCarry > 0) carries++;
    p1 = Math.floor(p1 / 10);
    p2 = Math.floor(p2 / 10);
  }

  return carries;
}

/**
 * 초등 4-1 교과서 반올림 어림 기준 가몫 계산
 * - 나누는 수의 일의 자리가 1~4이면 버림(내림), 5~9이면 올림해 가장 가까운 몇십으로 어림
 */
function estimateDigitQ(val: number, divisor: number): number {
  const ones = divisor % 10;
  const roundedD = (ones >= 5 ? Math.ceil(divisor / 10) : Math.floor(divisor / 10)) * 10;
  const safeD = Math.max(10, roundedD);
  return Math.min(9, Math.max(1, Math.floor(val / safeD)));
}

/* -------------------- 곱셈 선수학습 (1~5차시) -------------------- */
function genMulPrereq1_2(stepNo: number, slotNo: number): Raw413Item {
  if (stepNo === 1) {
    if (slotNo === 1) {
      // 한 자리 × 한 자리 (기본 곱셈구구)
      const a = randInt(2, 9);
      const b = randInt(2, 9);
      return {
        type: 'multiplication',
        num1: a,
        num2: b,
        answer: a * b,
        format: 'horizontal',
        subtitle: '곱셈구구 예열',
      };
    }
    // 몇십 × 몇
    const a = randInt(2, 9) * 10;
    const b = randInt(2, 9);
    return {
      type: 'multiplication',
      num1: a,
      num2: b,
      answer: a * b,
      format: 'horizontal',
      subtitle: '몇십 × 몇',
    };
  }

  if (slotNo === 1) {
    // 두 자리 수 × 한 자리 수
    const a = randInt(23, 89);
    const b = randInt(3, 9);
    return {
      type: 'multiplication',
      num1: a,
      num2: b,
      answer: a * b,
      format: 'horizontal',
      subtitle: '두 자리 × 한 자리',
    };
  }

  // 세 자리 수 × 한 자리 수 (부분곱 예열)
  const a =
    stepNo === 5
      ? randInt(2, 8) * 100 + randInt(2, 9)
      : randInt(124, 487);
  const b = randInt(2, 8);
  return {
    type: 'multiplication',
    num1: a,
    num2: b,
    answer: a * b,
    format: 'horizontal',
    subtitle: '세 자리 × 한 자리',
  };
}

function genMulPrereq3_4(stepNo: number, slotNo: number): Raw413Item {
  if (stepNo === 1) {
    if (slotNo === 3) {
      // 몇십 × 몇십 (3-2 직결 선수)
      const a = randInt(2, 9) * 10;
      const b = randInt(2, 9) * 10;
      return {
        type: 'multiplication',
        num1: a,
        num2: b,
        answer: a * b,
        format: 'horizontal',
        subtitle: '몇십 × 몇십',
      };
    }
    // 몇백 × 몇
    const a = randInt(2, 9) * 100;
    const b = randInt(2, 9);
    return {
      type: 'multiplication',
      num1: a,
      num2: b,
      answer: a * b,
      format: 'horizontal',
      subtitle: '몇백 × 몇',
    };
  }

  if (slotNo === 3) {
    // 두 자리 수 × 두 자리 수 (3-2 직결 선수)
    const a = randInt(14, 48);
    const b = randInt(12, 34);
    return {
      type: 'multiplication',
      num1: a,
      num2: b,
      answer: a * b,
      format: 'horizontal',
      subtitle: '두 자리 × 두 자리',
    };
  }
  // 부분곱 합산용 받아올림 덧셈 (예: 640 + 4800)
  const part1 = randInt(12, 89) * 10 + randInt(1, 9);
  const part2 = randInt(12, 69) * 100;
  return {
    type: 'addition',
    num1: part1,
    num2: part2,
    answer: part1 + part2,
    format: 'horizontal',
    subtitle: '부분곱 합산 덧셈',
  };
}

/* -------------------- 나눗셈 선수학습 (6~14차시) -------------------- */
function genDivPrereq1_2(stepNo: number, slotNo: number): Raw413Item {
  if (stepNo <= 7 || slotNo === 1) {
    // 몇십 × 한 자리 (몫 어림 기본)
    const a = randInt(2, 9) * 10;
    const b = randInt(2, 9);
    return {
      type: 'multiplication',
      num1: a,
      num2: b,
      answer: a * b,
      format: 'horizontal',
      subtitle: '몫 어림 (몇십 × 몇)',
    };
  }
  // 두 자리 수 × 한 자리 수 (두 자리 제수 몫 어림 핵심!)
  const a = randInt(13, 68);
  const b = randInt(2, 8);
  return {
    type: 'multiplication',
    num1: a,
    num2: b,
    answer: a * b,
    format: 'horizontal',
    subtitle: '몫 어림 (두 자리 × 몇)',
  };
}

function genDivPrereq3_4(stepNo: number, slotNo: number): Raw413Item {
  if (stepNo <= 9 || slotNo === 3) {
    // 받아내림 있는 두 자리 − 두 자리 (나눗셈 중간 뺄셈)
    const a = randInt(51, 96);
    const bTens = randInt(2, Math.floor(a / 10) - 1);
    const aOnes = a % 10;
    const bOnes = aOnes < 9 ? randInt(aOnes + 1, 9) : randInt(1, 9);
    const b = bTens * 10 + bOnes;
    if (a > b) {
      return {
        type: 'subtraction',
        num1: a,
        num2: b,
        answer: a - b,
        format: 'horizontal',
        subtitle: '나눗셈 내림 뺄셈',
      };
    }
  }
  // 세 자리 − 세 자리 (나눗셈 나머지 구하기 뺄셈)
  const a = randInt(142, 485);
  const diff = randInt(8, 49);
  const b = a - diff;
  return {
    type: 'subtraction',
    num1: a,
    num2: b,
    answer: diff,
    format: 'horizontal',
    subtitle: '나머지 구하기 뺄셈',
  };
}

/* -------------------- 차시별 핵심 문항 생성기 (1~14차시) -------------------- */

/** 1차시: 몇백 × 몇십 */
function genStep01Target(format: 'horizontal' | 'vertical'): Raw413Item {
  const a = randInt(2, 9) * 100;
  const b = randInt(2, 9) * 10;
  return {
    type: 'multiplication',
    num1: a,
    num2: b,
    answer: a * b,
    format,
    subtitle: '몇백 × 몇십',
  };
}

/** 2차시: 세×몇십 (일의 자리가 0이 아닌 세 자리 수 × 몇십) */
function genStep02Target(format: 'horizontal' | 'vertical'): Raw413Item {
  const h = randInt(1, 8);
  const t = randInt(0, 9);
  const o = randInt(1, 9);
  const a = h * 100 + t * 10 + o;
  const b = randInt(2, 9) * 10;
  return {
    type: 'multiplication',
    num1: a,
    num2: b,
    answer: a * b,
    format,
    subtitle: '세×몇십',
  };
}

/** 3차시: 세×두 · 올림 적음 (받아올림 0~1회 이하, 부분곱 자리 맞추기 적응) */
function genStep03Target(format: 'horizontal' | 'vertical'): Raw413Item {
  for (let tries = 0; tries < 120; tries++) {
    const h = randInt(1, 4);
    const t = randInt(1, 4);
    const o = randInt(1, 4);
    const a = h * 100 + t * 10 + o;
    const bT = randInt(1, 3);
    const bO = randInt(1, 4);
    const b = bT * 10 + bO;
    if (countMul3x2Carries(a, b) <= 1) {
      return {
        type: 'multiplication',
        num1: a,
        num2: b,
        answer: a * b,
        format,
        subtitle: '세×두 · 기본',
      };
    }
  }
  return {
    type: 'multiplication',
    num1: 213,
    num2: 23,
    answer: 213 * 23,
    format,
    subtitle: '세×두 · 기본',
  };
}

/** 4차시: 세×두 · 올림 여러 번 (연속 올림 + 부분곱 합산 올림, 올림 4회 이상) */
function genStep04Target(format: 'horizontal' | 'vertical'): Raw413Item {
  for (let tries = 0; tries < 120; tries++) {
    const h = randInt(2, 8);
    const t = randInt(3, 9);
    const o = randInt(4, 9);
    const a = h * 100 + t * 10 + o;
    const bT = randInt(2, 8);
    const bO = randInt(3, 9);
    const b = bT * 10 + bO;
    if (countMul3x2Carries(a, b) >= 4) {
      return {
        type: 'multiplication',
        num1: a,
        num2: b,
        answer: a * b,
        format,
        subtitle: '세×두 · 올림 여러 번',
      };
    }
  }
  return {
    type: 'multiplication',
    num1: 478,
    num2: 36,
    answer: 478 * 36,
    format,
    subtitle: '세×두 · 올림 여러 번',
  };
}

/** 5차시: 세×두 · 중간 0 (십의 자리가 0인 세 자리 수 × 두 자리 수) */
function genStep05Target(format: 'horizontal' | 'vertical'): Raw413Item {
  const h = randInt(2, 9);
  const o = randInt(2, 9);
  const a = h * 100 + o; // 예: 304, 708
  const bT = randInt(2, 8);
  const bO = randInt(2, 9);
  const b = bT * 10 + bO;
  return {
    type: 'multiplication',
    num1: a,
    num2: b,
    answer: a * b,
    format,
    subtitle: '세×두 · 중간 0',
  };
}

/** 6차시: 두÷몇십 (나머지 X/O 혼합) */
function genStep06Target(format: 'horizontal' | 'vertical', allowRem: boolean): Raw413Item {
  for (let tries = 0; tries < 80; tries++) {
    const divisor = randInt(2, 4) * 10; // 20, 30, 40
    const maxQ = Math.floor(99 / divisor);
    if (maxQ < 2) continue;
    const quotient = randInt(2, maxQ);
    const maxRem = Math.min(divisor - 1, 99 - divisor * quotient);
    if (allowRem && maxRem < 2) continue;
    const rem = allowRem ? randInt(2, maxRem) : 0;
    const dividend = divisor * quotient + rem;
    if (dividend >= 40 && dividend <= 99) {
      return {
        type: 'division',
        num1: dividend,
        num2: divisor,
        answer: quotient,
        remainder: rem,
        format,
        subtitle: rem > 0 ? '두÷몇십 (나머지O)' : '두÷몇십',
      };
    }
  }
  return {
    type: 'division',
    num1: allowRem ? 87 : 80,
    num2: 20,
    answer: 4,
    remainder: allowRem ? 7 : 0,
    format,
    subtitle: '두÷몇십',
  };
}

/** 7차시: 세÷몇십 (몫 한 자리, 나머지 X/O 혼합) */
function genStep07Target(format: 'horizontal' | 'vertical', allowRem: boolean): Raw413Item {
  for (let tries = 0; tries < 100; tries++) {
    const divisor = randInt(2, 9) * 10;
    const minQ = Math.max(2, Math.ceil(120 / divisor));
    const maxQ = Math.min(9, Math.floor(890 / divisor));
    if (minQ > maxQ) continue;
    const quotient = randInt(minQ, maxQ);
    const cleanRem = allowRem
      ? Math.random() < 0.45
        ? randInt(1, Math.max(1, Math.floor((divisor - 10) / 10))) * 10
        : randInt(3, divisor - 3)
      : 0;
    const rem = allowRem && cleanRem > 0 && cleanRem < divisor ? cleanRem : allowRem ? randInt(2, divisor - 2) : 0;
    const dividend = divisor * quotient + rem;
    if (dividend >= 120 && dividend <= 959 && Math.floor(dividend / 10) < divisor) {
      return {
        type: 'division',
        num1: dividend,
        num2: divisor,
        answer: quotient,
        remainder: rem,
        format,
        subtitle: rem > 0 ? '세÷몇십 (나머지O)' : '세÷몇십',
      };
    }
  }
  return {
    type: 'division',
    num1: allowRem ? 265 : 240,
    num2: 40,
    answer: 6,
    remainder: allowRem ? 25 : 0,
    format,
    subtitle: '세÷몇십',
  };
}

/** 8차시: 두÷두 · 어림 그대로 (반올림 어림한 가몫이 바로 맞는 경우) */
function genStep08Target(format: 'horizontal' | 'vertical', allowRem: boolean): Raw413Item {
  for (let tries = 0; tries < 150; tries++) {
    const divisor = randInt(12, 44);
    if (divisor % 10 === 0) continue;
    const maxQ = Math.floor(98 / divisor);
    if (maxQ < 2) continue;
    const quotient = randInt(2, maxQ);
    const maxRem = Math.min(divisor - 1, 99 - divisor * quotient);
    if (allowRem && maxRem < 1) continue;
    const rem = allowRem ? randInt(1, maxRem) : 0;
    const dividend = divisor * quotient + rem;
    if (dividend >= 30 && dividend <= 99 && estimateDigitQ(dividend, divisor) === quotient) {
      return {
        type: 'division',
        num1: dividend,
        num2: divisor,
        answer: quotient,
        remainder: rem,
        format,
        subtitle: '두÷두 · 기본',
      };
    }
  }
  return {
    type: 'division',
    num1: allowRem ? 88 : 84,
    num2: 21,
    answer: 4,
    remainder: allowRem ? 4 : 0,
    format,
    subtitle: '두÷두 · 기본',
  };
}

/** 9차시: 두÷두 · 몫 고치기 (어림한 가몫을 1 줄이거나 1 늘려야 하는 경우) */
function genStep09Target(
  format: 'horizontal' | 'vertical',
  allowRem: boolean,
  preferDirection?: 'down' | 'up'
): Raw413Item {
  const dir = preferDirection ?? (Math.random() < 0.5 ? 'down' : 'up');
  for (let tries = 0; tries < 250; tries++) {
    const divisor = randInt(13, 39);
    if (divisor % 10 === 0) continue;
    const maxQ = Math.floor(98 / divisor);
    if (maxQ < 2) continue;
    const quotient = randInt(2, maxQ);
    const maxRem = Math.min(divisor - 1, 99 - divisor * quotient);
    if (allowRem && maxRem < 1) continue;
    const rem = allowRem ? randInt(1, maxRem) : 0;
    const dividend = divisor * quotient + rem;
    if (dividend < 36 || dividend > 99) continue;
    const estQ = estimateDigitQ(dividend, divisor);
    const matchesDir =
      dir === 'down' ? estQ === quotient + 1 : estQ === quotient - 1;
    if (matchesDir) {
      return {
        type: 'division',
        num1: dividend,
        num2: divisor,
        answer: quotient,
        remainder: rem,
        format,
        subtitle: '두÷두 · 심화',
      };
    }
  }
  // Fallback guaranteed exact ±1 adjustment
  if (dir === 'down') {
    return {
      type: 'division',
      num1: allowRem ? 92 : 72,
      num2: 24,
      answer: 3,
      remainder: allowRem ? 20 : 0,
      format,
      subtitle: '두÷두 · 심화',
    };
  }
  return {
    type: 'division',
    num1: allowRem ? 85 : 81,
    num2: 27,
    answer: 3,
    remainder: allowRem ? 4 : 0,
    format,
    subtitle: '두÷두 · 심화',
  };
}

/** 10차시: 세÷두 · 몫 한 자리 · 어림 그대로 */
function genStep10Target(format: 'horizontal' | 'vertical', allowRem: boolean): Raw413Item {
  for (let tries = 0; tries < 200; tries++) {
    const divisor = randInt(16, 78);
    if (divisor % 10 === 0) continue;
    const minQ = Math.max(2, Math.ceil(105 / divisor));
    const maxQ = Math.min(9, Math.floor(680 / divisor));
    if (minQ > maxQ) continue;
    const quotient = randInt(minQ, maxQ);
    const rem = allowRem ? randInt(1, divisor - 1) : 0;
    const dividend = divisor * quotient + rem;
    if (
      dividend >= 105 &&
      dividend <= 899 &&
      Math.floor(dividend / 10) < divisor &&
      estimateDigitQ(dividend, divisor) === quotient
    ) {
      return {
        type: 'division',
        num1: dividend,
        num2: divisor,
        answer: quotient,
        remainder: rem,
        format,
        subtitle: '세÷두 · 몫 한 자리(기본)',
      };
    }
  }
  return {
    type: 'division',
    num1: allowRem ? 257 : 252,
    num2: 42,
    answer: 6,
    remainder: allowRem ? 5 : 0,
    format,
    subtitle: '세÷두 · 몫 한 자리(기본)',
  };
}

/** 11차시: 세÷두 · 몫 한 자리 · 몫 고치기 (1 줄이기 / 1 늘리기 균형 배치) */
function genStep11Target(
  format: 'horizontal' | 'vertical',
  allowRem: boolean,
  preferDirection?: 'down' | 'up'
): Raw413Item {
  const dir = preferDirection ?? (Math.random() < 0.5 ? 'down' : 'up');
  for (let tries = 0; tries < 300; tries++) {
    const divisor = randInt(16, 78);
    if (divisor % 10 === 0) continue;
    const minQ = Math.max(2, Math.ceil(105 / divisor));
    const maxQ = Math.min(9, Math.floor(720 / divisor));
    if (minQ > maxQ) continue;
    const quotient = randInt(minQ, maxQ);
    const rem = allowRem ? randInt(1, divisor - 1) : 0;
    const dividend = divisor * quotient + rem;
    if (dividend < 105 || dividend > 899 || Math.floor(dividend / 10) >= divisor) continue;
    const estQ = estimateDigitQ(dividend, divisor);
    const matchesDir =
      dir === 'down' ? estQ === quotient + 1 : estQ === quotient - 1;
    if (matchesDir) {
      return {
        type: 'division',
        num1: dividend,
        num2: divisor,
        answer: quotient,
        remainder: rem,
        format,
        subtitle: '세÷두 · 몫 한 자리(심화)',
      };
    }
  }
  if (dir === 'down') {
    return {
      type: 'division',
      num1: allowRem ? 152 : 144,
      num2: 24,
      answer: 6,
      remainder: allowRem ? 8 : 0,
      format,
      subtitle: '세÷두 · 몫 한 자리(심화)',
    };
  }
  return {
    type: 'division',
    num1: allowRem ? 235 : 224,
    num2: 28,
    answer: 8,
    remainder: allowRem ? 11 : 0,
    format,
    subtitle: '세÷두 · 몫 한 자리(심화)',
  };
}

/** 12차시: 세÷두 · 몫 두 자리 · 기본 (십의 자리·일의 자리 모두 어림 그대로) */
function genStep12Target(format: 'horizontal' | 'vertical', allowRem: boolean): Raw413Item {
  for (let tries = 0; tries < 250; tries++) {
    const divisor = randInt(12, 44);
    if (divisor % 10 === 0) continue;
    const minQ = Math.max(11, Math.ceil(150 / divisor));
    const maxQ = Math.min(48, Math.floor(960 / divisor));
    if (minQ > maxQ) continue;
    const quotient = randInt(minQ, maxQ);
    if (quotient % 10 === 0) continue;
    const rem = allowRem ? randInt(1, divisor - 1) : 0;
    const dividend = divisor * quotient + rem;
    if (dividend < 150 || dividend > 989) continue;

    const top2 = Math.floor(dividend / 10);
    if (top2 < divisor) continue;
    const qTens = Math.floor(quotient / 10);
    const qOnes = quotient % 10;
    const step2Val = (top2 - divisor * qTens) * 10 + (dividend % 10);

    if (
      estimateDigitQ(top2, divisor) === qTens &&
      estimateDigitQ(step2Val, divisor) === qOnes
    ) {
      return {
        type: 'division',
        num1: dividend,
        num2: divisor,
        answer: quotient,
        remainder: rem,
        format,
        subtitle: '세÷두 · 몫 두 자리(기본)',
      };
    }
  }
  return {
    type: 'division',
    num1: allowRem ? 685 : 672,
    num2: 32,
    answer: 21,
    remainder: allowRem ? 13 : 0,
    format,
    subtitle: '세÷두 · 몫 두 자리(기본)',
  };
}

/** 13차시: 세÷두 · 몫 두 자리 · 몫 고치기 (두 단계 중 한 단계 이상 가몫 수정 ±1 필요) */
function genStep13Target(format: 'horizontal' | 'vertical', allowRem: boolean): Raw413Item {
  for (let tries = 0; tries < 300; tries++) {
    const divisor = randInt(13, 46);
    if (divisor % 10 === 0) continue;
    const minQ = Math.max(12, Math.ceil(180 / divisor));
    const maxQ = Math.min(48, Math.floor(960 / divisor));
    if (minQ > maxQ) continue;
    const quotient = randInt(minQ, maxQ);
    if (quotient % 10 === 0) continue;
    const rem = allowRem ? randInt(1, divisor - 1) : 0;
    const dividend = divisor * quotient + rem;
    if (dividend < 180 || dividend > 989) continue;

    const top2 = Math.floor(dividend / 10);
    if (top2 < divisor) continue;
    const qTens = Math.floor(quotient / 10);
    const qOnes = quotient % 10;
    const step2Val = (top2 - divisor * qTens) * 10 + (dividend % 10);

    const diffTens = Math.abs(estimateDigitQ(top2, divisor) - qTens);
    const diffOnes = Math.abs(estimateDigitQ(step2Val, divisor) - qOnes);
    if (diffTens <= 1 && diffOnes <= 1 && (diffTens === 1 || diffOnes === 1)) {
      return {
        type: 'division',
        num1: dividend,
        num2: divisor,
        answer: quotient,
        remainder: rem,
        format,
        subtitle: '세÷두 · 몫 두 자리(심화)',
      };
    }
  }
  return {
    type: 'division',
    num1: allowRem ? 854 : 832,
    num2: 26,
    answer: 32,
    remainder: allowRem ? 22 : 0,
    format,
    subtitle: '세÷두 · 몫 두 자리(심화)',
  };
}

/** 14차시: 세÷두 · 몫 끝 0 (몫이 20, 30, 40 등 끝자리가 0인 두 자리 수 — 나머지 X/O 혼합) */
function genStep14Target(format: 'horizontal' | 'vertical', allowRem: boolean): Raw413Item {
  for (let tries = 0; tries < 200; tries++) {
    const divisor = randInt(12, 46);
    if (divisor % 10 === 0) continue;
    const maxQTens = Math.min(4, Math.floor(960 / (divisor * 10)));
    if (maxQTens < 2) continue;
    const qTens = randInt(2, maxQTens);
    const quotient = qTens * 10;
    const rem = allowRem ? randInt(2, divisor - 1) : 0;
    const dividend = divisor * quotient + rem;
    if (dividend >= 240 && dividend <= 999) {
      return {
        type: 'division',
        num1: dividend,
        num2: divisor,
        answer: quotient,
        remainder: rem,
        format,
        subtitle: rem > 0 ? '세÷두 · 몫 끝 0 (나머지O)' : '세÷두 · 몫 끝 0',
      };
    }
  }
  return {
    type: 'division',
    num1: allowRem ? 645 : 630,
    num2: 21,
    answer: 30,
    remainder: allowRem ? 15 : 0,
    format,
    subtitle: '세÷두 · 몫 끝 0',
  };
}

function genTargetForStep(
  stepNo: number,
  slotIdx: number,
  format: 'horizontal' | 'vertical'
): Raw413Item {
  const allowRem = slotIdx % 2 === 1;
  const dir: 'down' | 'up' = slotIdx % 2 === 0 ? 'down' : 'up';
  switch (stepNo) {
    case 1:
      return genStep01Target(format);
    case 2:
      return genStep02Target(format);
    case 3:
      return genStep03Target(format);
    case 4:
      return genStep04Target(format);
    case 5:
      return genStep05Target(format);
    case 6:
      return genStep06Target(format, allowRem);
    case 7:
      return genStep07Target(format, allowRem);
    case 8:
      return genStep08Target(format, allowRem);
    case 9:
      return genStep09Target(format, allowRem, dir);
    case 10:
      return genStep10Target(format, allowRem);
    case 11:
      return genStep11Target(format, allowRem, dir);
    case 12:
      return genStep12Target(format, allowRem);
    case 13:
      return genStep13Target(format, allowRem);
    case 14:
    default:
      return genStep14Target(format, allowRem);
  }
}

function genCumulativeReview5_6(stepNo: number, slotNo: number): Raw413Item {
  if (stepNo === 1) {
    // 1차시는 직전 학기 두×두 (끝자리 0 포함) 예열 복습
    const a = randInt(21, 78);
    const b = slotNo === 5 ? randInt(2, 8) * 10 : randInt(12, 34);
    return {
      type: 'multiplication',
      num1: a,
      num2: b,
      answer: a * b,
      format: 'horizontal',
      subtitle: '두 자리 × 몇십·두 자리',
    };
  }
  if (stepNo === 6) {
    // 6차시(나눗셈 시작)는 3-2 세÷한 나눗셈 예열 복습
    const d = randInt(3, 8);
    const q = randInt(14, 38);
    const rem = slotNo === 6 ? randInt(1, d - 1) : 0;
    const dividend = d * q + rem;
    return {
      type: 'division',
      num1: dividend,
      num2: d,
      answer: q,
      remainder: rem,
      format: 'horizontal',
      subtitle: '이전 나눗셈 복습',
    };
  }
  return genTargetForStep(stepNo - 1, slotNo, 'horizontal');
}

function toProblem(
  id: number,
  stage: ProblemStage,
  stageName: string,
  stageColor: string,
  raw: Raw413Item
): Problem {
  const rem = raw.remainder ?? 0;
  const hasRem = raw.type === 'division' && rem > 0;
  const opSign =
    raw.type === 'addition'
      ? '+'
      : raw.type === 'subtraction'
      ? '−'
      : raw.type === 'multiplication'
      ? '×'
      : '÷';

  const ansStr = hasRem ? `${raw.answer} … ${rem}` : String(raw.answer);
  const expr = `${raw.num1} ${opSign} ${raw.num2} =`;

  return {
    id,
    stage,
    stageName,
    stageSubtitle: raw.subtitle,
    stageColor,
    type: raw.type,
    format: raw.format,
    num1: raw.num1,
    num2: raw.num2,
    answer: raw.answer,
    remainder: rem,
    hasRemainder: hasRem,
    hasBorrowing: raw.type === 'subtraction' || raw.type === 'division',
    displayStr: expr,
    horizontalExpr: raw.format === 'horizontal' ? expr : undefined,
    answerStr: ansStr,
  };
}

function uniqueRaw(
  used: Set<string>,
  factory: () => Raw413Item
): Raw413Item {
  let chosen = factory();
  for (let i = 0; i < 40; i++) {
    const key = `${chosen.type}:${chosen.num1}:${chosen.num2}`;
    if (!used.has(key)) {
      used.add(key);
      return chosen;
    }
    chosen = factory();
  }
  used.add(`${chosen.type}:${chosen.num1}:${chosen.num2}`);
  return chosen;
}

export function generateUnit_4_1_3_Problems(stepId: string): Problem[] {
  const match = stepId.match(/step(\d+)$/);
  const stepNo = match ? parseInt(match[1], 10) : 1;
  const used = new Set<string>();

  // [종합] 15~17차시: 3×3 (9문항)
  if (stepNo >= 15) {
    const problems: Problem[] = [];

    // 15차시([종합] 세 자리 수 × 두 자리 수): 자연수 순수 곱셈 종합 -> 1·2열 세로셈, 3열 가로셈, 1번 최고난도 예시 + 7번 재풀이
    if (stepNo === 15) {
      const genHardestMul3x2 = (format: 'horizontal' | 'vertical'): Raw413Item => {
        for (let tries = 0; tries < 150; tries++) {
          const h = randInt(4, 8);
          const t = randInt(5, 9);
          const o = randInt(5, 9);
          const a = h * 100 + t * 10 + o;
          const bT = randInt(4, 8);
          const bO = randInt(5, 9);
          const b = bT * 10 + bO;
          if (countMul3x2Carries(a, b) >= 5 && a * b >= 10000) {
            return {
              type: 'multiplication',
              num1: a,
              num2: b,
              answer: a * b,
              format,
              subtitle: '세×두 · 연속 올림',
            };
          }
        }
        return {
          type: 'multiplication',
          num1: 678,
          num2: 57,
          answer: 678 * 57,
          format,
          subtitle: '세×두 · 연속 올림',
        };
      };

      // 1·2열(1,2,4,5,7,8번)=세로셈, 3열(3,6,9번)=가로셈 (0=최고난도 3×2 연속올림)
      const mul15Plan = [0, 5, 1, 3, 4, 2, 0, 5, 3];
      for (let i = 0; i < 9; i++) {
        const format: 'horizontal' | 'vertical' = (i + 1) % 3 === 0 ? 'horizontal' : 'vertical';
        const pickStep = mul15Plan[i];
        const raw = uniqueRaw(used, () =>
          pickStep === 0 ? genHardestMul3x2(format) : genTargetForStep(pickStep, i, format)
        );
        problems.push(toProblem(i + 1, 4, '단원 종합', 'rose', raw));
      }
      return problems;
    }

    const divCompOrder = [6, 7, 8, 9, 10, 11, 12, 13, 14];
    const fullCompOrder = [2, 3, 4, 5, 7, 9, 11, 13, 14];
    const order = stepNo === 16 ? divCompOrder : fullCompOrder;

    for (let i = 0; i < 9; i++) {
      const pickStep = order[i];
      const raw = uniqueRaw(used, () => genTargetForStep(pickStep, i, 'vertical'));
      // 3x3 종합 나눗셈은 stage 4로 맞춰 A4 1장 안에 9문항이 안정적으로 수용되도록 함
      problems.push(toProblem(i + 1, 4, '단원 종합', 'rose', raw));
    }
    return problems;
  }

  // 기본 1~14차시: 누적연산 2×5 (1~6번 가로셈 · 7~10번 세로셈)
  const isMulStep = stepNo <= 5;
  const problems: Problem[] = [];

  // 1~2번: 선수학습 A
  for (let i = 1; i <= 2; i++) {
    const raw = uniqueRaw(used, () =>
      isMulStep ? genMulPrereq1_2(stepNo, i) : genDivPrereq1_2(stepNo, i)
    );
    problems.push(toProblem(i, 1, '선수학습', 'sky', raw));
  }

  // 3~4번: 선수학습 B
  for (let i = 3; i <= 4; i++) {
    const raw = uniqueRaw(used, () =>
      isMulStep ? genMulPrereq3_4(stepNo, i) : genDivPrereq3_4(stepNo, i)
    );
    problems.push(toProblem(i, 2, '선수학습', 'teal', raw));
  }

  // 5~6번: 직전 차시 누적 복습
  for (let i = 5; i <= 6; i++) {
    const raw = uniqueRaw(used, () => genCumulativeReview5_6(stepNo, i));
    problems.push(toProblem(i, 3, '누적복습', 'amber', raw));
  }

  // 7~10번: 오늘 목표 (세로셈)
  for (let i = 7; i <= 10; i++) {
    const raw = uniqueRaw(used, () => genTargetForStep(stepNo, i, 'vertical'));
    const stage: ProblemStage = i <= 8 ? 4 : 5;
    problems.push(toProblem(i, stage, '오늘목표', 'indigo', raw));
  }

  return problems;
}
