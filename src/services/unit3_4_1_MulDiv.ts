/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';

/* ==========================================================================
   해볼누적연산 | 4학년 1학기 3단원 [곱셈과 나눗셈] 전용 독립 모듈
   - Track 1 (순수 연산 단원) 선수학습 설계:
     * 곱셈 차시(1~3): 1~2번 두×한 / 몇백×몇십 0 붙이기, 3~4번 두×두 / 부분곱 덧셈, 5~6번 직전 곱셈 복습
     * 나눗셈 차시(4~7): 1~2번 몫 어림 곱셈(몇십×몇, 두×한), 3~4번 세로 나눗셈 내림 뺄셈, 5~6번 직전 나눗셈 복습
   - 레이아웃 규칙:
     * 누적연산(2×5): 상단 1~6번 가로셈 · 하단 7~10번 세로셈
     * 종합(3×3): 9문항 전체 세로셈
   ========================================================================== */

export const Unit_4_1_3_Data = {
  unitId: '4-1-3',
  unitTitle: '3. 곱셈과 나눗셈',
  levels: [
    { id: 1, title: '① 세 자리 수 × 몇십', isComp: false },
    { id: 2, title: '② 세 자리 수 × 두 자리 수 (기본)', isComp: false },
    { id: 3, title: '③ 세 자리 수 × 두 자리 수 (올림·중간 0)', isComp: false },
    { id: 4, title: '④ 몇십으로 나누기', isComp: false },
    { id: 5, title: '⑤ (두 자리 수) ÷ (두 자리 수)', isComp: false },
    { id: 6, title: '⑥ (세 자리 수) ÷ (두 자리 수) — 몫 한 자리', isComp: false },
    { id: 7, title: '⑦ (세 자리 수) ÷ (두 자리 수) — 몫 두 자리', isComp: false },
    { id: 8, title: '⑧ [종합] 세 자리 수 × 두 자리 수', isComp: true },
    { id: 9, title: '⑨ [종합] 두 자리 수로 나누기', isComp: true },
    { id: 10, title: '⑩ [종합] 3단원 곱셈과 나눗셈 전체', isComp: true },
  ],
};

export const UNIT_4_1_3_STEPS: TargetAnalysis[] = Unit_4_1_3_Data.levels.map((lvl) => ({
  id: `unit_4_1_3_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 4103,
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^[①-⑩\d.]+\s*/, ''),
  dividendDigits: 3,
  dividendForm: 'threeDigit',
  divisorDigits: 2,
  remainder: lvl.id >= 4 && lvl.id !== 8 ? 'any' : 'none',
  borrowing: 'exists',
  zeroInDividend: lvl.id === 3,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription:
    lvl.id <= 3 || lvl.id === 8
      ? '두×한·몇백×몇십(1~2번), 두×두·부분곱 덧셈(3~4번), 직전 곱셈 누적(5~6번)'
      : '몫 어림 곱셈(1~2번), 받아내림 뺄셈(3~4번), 직전 나눗셈 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_4_1_3_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: lvl.id >= 4,
  },
}));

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

/* -------------------- 곱셈 선수학습 (1~3차시) -------------------- */
function genMulPrereq1_2(stepNo: number, slotNo: number): Raw413Item {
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
  if (stepNo === 1) {
    // 몇백 × 몇십 (0 붙이기 감각)
    const a = randInt(2, 9) * 100;
    const b = randInt(2, 9) * 10;
    return {
      type: 'multiplication',
      num1: a,
      num2: b,
      answer: a * b,
      format: 'horizontal',
      subtitle: '몇백 × 몇십',
    };
  }
  // 세 자리 수 × 한 자리 수 (부분곱 예열)
  const a = randInt(124, 487);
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

function genMulPrereq3_4(slotNo: number): Raw413Item {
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

/* -------------------- 나눗셈 선수학습 (4~7차시) -------------------- */
function genDivPrereq1_2(stepNo: number, slotNo: number): Raw413Item {
  if (stepNo === 4 || slotNo === 1) {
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
  if (stepNo <= 5 || slotNo === 3) {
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

/* -------------------- 차시별 핵심 문항 생성기 -------------------- */
function genStep1Target(format: 'horizontal' | 'vertical'): Raw413Item {
  // 세 자리 수 × 몇십
  const a = randInt(112, 689);
  const b = randInt(2, 9) * 10;
  return {
    type: 'multiplication',
    num1: a,
    num2: b,
    answer: a * b,
    format,
    subtitle: '세 자리 수 × 몇십',
  };
}

function genStep2Target(format: 'horizontal' | 'vertical'): Raw413Item {
  // 세 자리 수 × 두 자리 수 (기본, 올림 적당)
  const h = randInt(1, 4);
  const t = randInt(1, 5);
  const o = randInt(1, 6);
  const a = h * 100 + t * 10 + o;
  const bTens = randInt(1, 4);
  const bOnes = randInt(2, 6);
  const b = bTens * 10 + bOnes;
  return {
    type: 'multiplication',
    num1: a,
    num2: b,
    answer: a * b,
    format,
    subtitle: '세 자리 수 × 두 자리 수',
  };
}

function genStep3Target(format: 'horizontal' | 'vertical', forceMidZero?: boolean): Raw413Item {
  // 세 자리 수 × 두 자리 수 (올림 많음 · 중간 0)
  const useZero = forceMidZero ?? Math.random() < 0.5;
  let a: number;
  if (useZero) {
    a = randInt(2, 8) * 100 + randInt(3, 9); // 예: 307, 608
  } else {
    a = randInt(3, 8) * 100 + randInt(5, 9) * 10 + randInt(5, 9); // 예: 478
  }
  const b = randInt(2, 8) * 10 + randInt(4, 9);
  return {
    type: 'multiplication',
    num1: a,
    num2: b,
    answer: a * b,
    format,
    subtitle: useZero ? '중간 0 있는 곱셈' : '올림 많은 세×두',
  };
}

function genStep4Target(format: 'horizontal' | 'vertical', allowRem: boolean): Raw413Item {
  // 몇십으로 나누기 (예: 180 ÷ 30, 250 ÷ 40)
  const divisor = randInt(2, 9) * 10;
  const quotient = randInt(2, 9);
  const remainder = allowRem ? randInt(1, divisor - 1) : 0;
  // 기초학력 친화: 나머지도 깔끔한 수(예: 10단위 또는 일반 자연수)
  const cleanRem = allowRem ? (Math.random() < 0.5 ? randInt(1, Math.floor((divisor - 10) / 10)) * 10 : randInt(3, divisor - 3)) : 0;
  const finalRem = cleanRem > 0 && cleanRem < divisor ? cleanRem : remainder;
  const dividend = divisor * quotient + finalRem;
  if (dividend >= 1000) {
    const safeQ = Math.floor((950 - finalRem) / divisor);
    const safeDiv = divisor * Math.max(2, safeQ) + finalRem;
    return {
      type: 'division',
      num1: safeDiv,
      num2: divisor,
      answer: Math.floor(safeDiv / divisor),
      remainder: safeDiv % divisor,
      format,
      subtitle: finalRem > 0 ? '몇십으로 나누기 (나머지O)' : '몇십으로 나누기',
    };
  }
  return {
    type: 'division',
    num1: dividend,
    num2: divisor,
    answer: quotient,
    remainder: finalRem,
    format,
    subtitle: finalRem > 0 ? '몇십으로 나누기 (나머지O)' : '몇십으로 나누기',
  };
}

function genStep5Target(format: 'horizontal' | 'vertical', allowRem: boolean): Raw413Item {
  // (두 자리 수) ÷ (두 자리 수)
  for (let tries = 0; tries < 80; tries++) {
    const divisor = randInt(12, 39);
    const maxQ = Math.floor(98 / divisor);
    if (maxQ < 2) continue;
    const quotient = randInt(2, maxQ);
    const rem = allowRem ? randInt(1, Math.min(divisor - 1, 99 - divisor * quotient)) : 0;
    const dividend = divisor * quotient + rem;
    if (dividend >= 30 && dividend <= 99) {
      return {
        type: 'division',
        num1: dividend,
        num2: divisor,
        answer: quotient,
        remainder: rem,
        format,
        subtitle: rem > 0 ? '두÷두 (나머지O)' : '두÷두 (나머지X)',
      };
    }
  }
  return {
    type: 'division',
    num1: allowRem ? 85 : 72,
    num2: allowRem ? 21 : 24,
    answer: allowRem ? 4 : 3,
    remainder: allowRem ? 1 : 0,
    format,
    subtitle: '두 자리 ÷ 두 자리',
  };
}

function genStep6Target(format: 'horizontal' | 'vertical', allowRem: boolean): Raw413Item {
  // (세 자리 수) ÷ (두 자리 수) — 몫 한 자리
  for (let tries = 0; tries < 100; tries++) {
    const divisor = randInt(18, 68);
    const minQ = Math.max(2, Math.ceil(105 / divisor));
    const maxQ = Math.min(9, Math.floor(620 / divisor));
    if (minQ > maxQ) continue;
    const quotient = randInt(minQ, maxQ);
    const rem = allowRem ? randInt(1, divisor - 1) : 0;
    const dividend = divisor * quotient + rem;
    // 앞 두 자리 < 제수 여야 몫이 한 자리
    if (dividend >= 100 && dividend <= 999 && Math.floor(dividend / 10) < divisor) {
      return {
        type: 'division',
        num1: dividend,
        num2: divisor,
        answer: quotient,
        remainder: rem,
        format,
        subtitle: rem > 0 ? '세÷두 몫 한 자리(나머지O)' : '세÷두 몫 한 자리',
      };
    }
  }
  return {
    type: 'division',
    num1: allowRem ? 265 : 252,
    num2: allowRem ? 37 : 36,
    answer: 7,
    remainder: allowRem ? 6 : 0,
    format,
    subtitle: '세÷두 (몫 한 자리)',
  };
}

function genStep7Target(format: 'horizontal' | 'vertical', allowRem: boolean): Raw413Item {
  // (세 자리 수) ÷ (두 자리 수) — 몫 두 자리
  for (let tries = 0; tries < 100; tries++) {
    const divisor = randInt(13, 46);
    const minQ = Math.max(11, Math.ceil(150 / divisor));
    const maxQ = Math.min(48, Math.floor(960 / divisor));
    if (minQ > maxQ) continue;
    const quotient = randInt(minQ, maxQ);
    const rem = allowRem ? randInt(1, divisor - 1) : 0;
    const dividend = divisor * quotient + rem;
    if (dividend >= 150 && dividend <= 999 && Math.floor(dividend / 10) >= divisor) {
      return {
        type: 'division',
        num1: dividend,
        num2: divisor,
        answer: quotient,
        remainder: rem,
        format,
        subtitle: rem > 0 ? '세÷두 몫 두 자리(나머지O)' : '세÷두 몫 두 자리',
      };
    }
  }
  return {
    type: 'division',
    num1: allowRem ? 742 : 576,
    num2: allowRem ? 35 : 24,
    answer: allowRem ? 21 : 24,
    remainder: allowRem ? 7 : 0,
    format,
    subtitle: '세÷두 (몫 두 자리)',
  };
}

function genTargetForStep(
  stepNo: number,
  slotIdx: number,
  format: 'horizontal' | 'vertical'
): Raw413Item {
  switch (stepNo) {
    case 1:
      return genStep1Target(format);
    case 2:
      return genStep2Target(format);
    case 3:
      return genStep3Target(format, slotIdx % 2 === 1);
    case 4:
      return genStep4Target(format, slotIdx % 2 === 1);
    case 5:
      return genStep5Target(format, slotIdx % 2 === 1);
    case 6:
      return genStep6Target(format, slotIdx % 2 === 1);
    case 7:
    default:
      return genStep7Target(format, slotIdx % 2 === 1);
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
  if (stepNo === 4) {
    // 4차시(나눗셈 시작)는 3-2 세÷한 나눗셈 예열 복습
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

  // [종합] 8~10차시: 3×3 (9문항, 전체 세로셈)
  if (stepNo >= 8) {
    const problems: Problem[] = [];
    for (let i = 0; i < 9; i++) {
      let raw: Raw413Item;
      if (stepNo === 8) {
        // 세 자리 수 × 두 자리 수 종합
        const pickStep = i < 2 ? 1 : i < 5 ? 2 : 3;
        raw = uniqueRaw(used, () => genTargetForStep(pickStep, i, 'vertical'));
      } else if (stepNo === 9) {
        // 두 자리 수로 나누기 종합
        const pickStep = i < 2 ? 4 : i < 4 ? 5 : i < 7 ? 6 : 7;
        raw = uniqueRaw(used, () => genTargetForStep(pickStep, i, 'vertical'));
      } else {
        // 3단원 전체 종합 (곱셈 4 + 나눗셈 5)
        const order = [1, 2, 3, 3, 4, 5, 6, 6, 7];
        raw = uniqueRaw(used, () => genTargetForStep(order[i], i, 'vertical'));
      }
      // 3x3 종합 나눗셈은 stage 4로 맞춰 A4 1장 안에 9문항이 안정적으로 수용되도록 함
      problems.push(toProblem(i + 1, 4, '단원 종합', 'rose', raw));
    }
    return problems;
  }

  // 기본 1~7차시: 누적연산 2×5 (1~6번 가로셈 · 7~10번 세로셈)
  const isMulStep = stepNo <= 3;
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
      isMulStep ? genMulPrereq3_4(i) : genDivPrereq3_4(stepNo, i)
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
