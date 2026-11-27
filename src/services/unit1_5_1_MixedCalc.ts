/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';

/* ==========================================================================
   해볼누적연산 | 5학년 1학기 1단원 [자연수의 혼합 계산] 전용 독립 모듈
   - Track 1 (순수 연산 단원) 선수학습 설계:
     * [1~2번] 선수학습: 두 자리 덧셈·뺄셈 (받아올림·받아내림)
     * [3~4번] 선수학습: 곱셈구구 & 나누어떨어지는 기초 나눗셈
     * [5~6번] 누적복습: 직전 차시 혼합 계산 복습 (1차시는 세 수 연속 덧·뺄)
     * [7~10번] 오늘목표: 1단원 자연수의 혼합 계산
   - 수학 안전성 보장:
     * 모든 중간 계산 결과가 음수가 되지 않도록 보장
     * 모든 나눗셈은 100% 나누어떨어지도록 보장
   ========================================================================== */

export const Unit_5_1_1_Data = {
  unitId: '5-1-1',
  unitTitle: '1. 자연수의 혼합 계산',
  levels: [
    { id: 1, title: '① 덧셈과 뺄셈이 섞여 있는 식', isComp: false },
    { id: 2, title: '② 곱셈과 나눗셈이 섞여 있는 식', isComp: false },
    { id: 3, title: '③ 덧셈·뺄셈·곱셈이 섞여 있는 식', isComp: false },
    { id: 4, title: '④ 덧셈·뺄셈·나눗셈이 섞여 있는 식', isComp: false },
    { id: 5, title: '⑤ 사칙 혼합 계산 (괄호 없음)', isComp: false },
    { id: 6, title: '⑥ 괄호가 있는 사칙 혼합 계산', isComp: false },
    { id: 7, title: '⑦ [종합] 덧·뺄 / 곱·나 혼합 계산', isComp: true },
    { id: 8, title: '⑧ [종합] 사칙 혼합과 괄호 계산', isComp: true },
    { id: 9, title: '⑨ [종합] 1단원 자연수의 혼합 계산 전체', isComp: true },
  ],
};

export const UNIT_5_1_1_STEPS: TargetAnalysis[] = Unit_5_1_1_Data.levels.map((lvl) => ({
  id: `unit_5_1_1_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 5101,
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^[①-⑨\d.]+\s*/, ''),
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription: '두 자리 덧뺄셈(1~2번), 곱셈·기초 나눗셈(3~4번), 직전 혼합 계산 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_5_1_1_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: true,
  },
}));

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

interface Raw511Item {
  expr: string;
  answer: number;
  subtitle: string;
  type: 'addition' | 'subtraction' | 'multiplication' | 'division';
}

/* -------------------- 1~2번: 두 자리 덧셈·뺄셈 -------------------- */
function genSlot1_2(slotNo: number): Raw511Item {
  if (slotNo === 1) {
    const a = randInt(16, 68);
    const b = randInt(15, 49);
    return {
      expr: `${a} + ${b} =`,
      answer: a + b,
      subtitle: '두 자리 덧셈',
      type: 'addition',
    };
  }
  const b = randInt(14, 48);
  const ans = randInt(12, 47);
  const a = b + ans;
  return {
    expr: `${a} − ${b} =`,
    answer: ans,
    subtitle: '두 자리 뺄셈',
    type: 'subtraction',
  };
}

/* -------------------- 3~4번: 곱셈구구 & 기초 나눗셈 -------------------- */
function genSlot3_4(slotNo: number): Raw511Item {
  if (slotNo === 3) {
    const a = randInt(3, 9);
    const b = randInt(3, 9);
    return {
      expr: `${a} × ${b} =`,
      answer: a * b,
      subtitle: '기초 곱셈',
      type: 'multiplication',
    };
  }
  const d = randInt(3, 9);
  const q = randInt(3, 9);
  return {
    expr: `${d * q} ÷ ${d} =`,
    answer: q,
    subtitle: '기초 나눗셈',
    type: 'division',
  };
}

/* -------------------- 차시별 목표 문항 생성기 -------------------- */
function genStep1(slotIdx: number): Raw511Item {
  // 덧셈과 뺄셈이 섞여 있는 식 (앞에서부터 / 괄호 있음)
  const useParen = slotIdx % 2 === 1;
  if (!useParen) {
    if (Math.random() < 0.5) {
      // a - b + c
      const b = randInt(12, 34);
      const mid = randInt(8, 35);
      const a = b + mid;
      const c = randInt(9, 28);
      return {
        expr: `${a} − ${b} + ${c} =`,
        answer: mid + c,
        subtitle: '앞에서부터 덧·뺄',
        type: 'addition',
      };
    }
    // a + b - c
    const a = randInt(15, 45);
    const b = randInt(12, 35);
    const c = randInt(11, a + b - 5);
    return {
      expr: `${a} + ${b} − ${c} =`,
      answer: a + b - c,
      subtitle: '앞에서부터 덧·뺄',
      type: 'subtraction',
    };
  }
  // 괄호 포함: a - (b + c) 또는 a - (b - c)
  if (Math.random() < 0.55) {
    const b = randInt(9, 24);
    const c = randInt(7, 19);
    const sum = b + c;
    const a = sum + randInt(6, 35);
    return {
      expr: `${a} − (${b} + ${c}) =`,
      answer: a - sum,
      subtitle: '괄호 있는 덧·뺄',
      type: 'subtraction',
    };
  }
  const c = randInt(8, 21);
  const diff = randInt(7, 22);
  const b = c + diff;
  const a = diff + randInt(12, 38);
  return {
    expr: `${a} − (${b} − ${c}) =`,
    answer: a - diff,
    subtitle: '괄호 있는 덧·뺄',
    type: 'subtraction',
  };
}

function genStep2(slotIdx: number): Raw511Item {
  // 곱셈과 나눗셈이 섞여 있는 식 (앞에서부터 / 괄호 있음)
  const useParen = slotIdx % 2 === 1;
  if (!useParen) {
    if (Math.random() < 0.55) {
      // (d * q) ÷ d × c
      const d = randInt(3, 9);
      const q = randInt(3, 9);
      const c = randInt(2, 8);
      return {
        expr: `${d * q} ÷ ${d} × ${c} =`,
        answer: q * c,
        subtitle: '앞에서부터 곱·나',
        type: 'multiplication',
      };
    }
    // a × b ÷ c (exact)
    const c = randInt(2, 8);
    const q = randInt(3, 12);
    const prod = c * q;
    // prod를 a × b로 분해 (2~9 범위)
    const pairs: [number, number][] = [];
    for (let a = 2; a <= 12; a++) {
      if (prod % a === 0) {
        const b = prod / a;
        if (b >= 2 && b <= 9) pairs.push([a, b]);
      }
    }
    if (pairs.length > 0) {
      const [a, b] = pick(pairs);
      return {
        expr: `${a} × ${b} ÷ ${c} =`,
        answer: q,
        subtitle: '앞에서부터 곱·나',
        type: 'division',
      };
    }
    const d = randInt(3, 8);
    const k = randInt(2, 7);
    const m = randInt(2, 6);
    return {
      expr: `${d * k} ÷ ${d} × ${m} =`,
      answer: k * m,
      subtitle: '앞에서부터 곱·나',
      type: 'multiplication',
    };
  }
  // 괄호 있음: a ÷ (b × c) 또는 a × (b ÷ c)
  if (Math.random() < 0.6) {
    const b = randInt(2, 5);
    const c = randInt(2, 4);
    const denom = b * c;
    const ans = randInt(2, 8);
    const a = denom * ans;
    return {
      expr: `${a} ÷ (${b} × ${c}) =`,
      answer: ans,
      subtitle: '괄호 있는 곱·나',
      type: 'division',
    };
  }
  const c = randInt(2, 7);
  const q = randInt(2, 8);
  const a = randInt(3, 9);
  return {
    expr: `${a} × (${c * q} ÷ ${c}) =`,
    answer: a * q,
    subtitle: '괄호 있는 곱·나',
    type: 'multiplication',
  };
}

function genStep3(slotIdx: number): Raw511Item {
  // 덧셈·뺄셈·곱셈이 섞여 있는 식
  const useParen = slotIdx % 2 === 1;
  if (!useParen) {
    const pattern = randInt(0, 2);
    if (pattern === 0) {
      // a + b × c
      const a = randInt(8, 35);
      const b = randInt(3, 9);
      const c = randInt(2, 8);
      return {
        expr: `${a} + ${b} × ${c} =`,
        answer: a + b * c,
        subtitle: '곱셈 먼저 계산',
        type: 'addition',
      };
    }
    if (pattern === 1) {
      // a - b × c
      const b = randInt(3, 8);
      const c = randInt(2, 7);
      const prod = b * c;
      const a = prod + randInt(5, 32);
      return {
        expr: `${a} − ${b} × ${c} =`,
        answer: a - prod,
        subtitle: '곱셈 먼저 계산',
        type: 'subtraction',
      };
    }
    // a × b - c
    const a = randInt(4, 9);
    const b = randInt(4, 9);
    const c = randInt(5, a * b - 4);
    return {
      expr: `${a} × ${b} − ${c} =`,
      answer: a * b - c,
      subtitle: '곱셈 먼저 계산',
      type: 'subtraction',
    };
  }
  // 괄호 있음: (a + b) × c 또는 (a - b) × c
  if (Math.random() < 0.5) {
    const a = randInt(5, 14);
    const b = randInt(4, 12);
    const c = randInt(2, 6);
    return {
      expr: `(${a} + ${b}) × ${c} =`,
      answer: (a + b) * c,
      subtitle: '괄호 먼저 계산',
      type: 'multiplication',
    };
  }
  const diff = randInt(4, 13);
  const b = randInt(5, 18);
  const a = b + diff;
  const c = randInt(2, 7);
  return {
    expr: `${c} × (${a} − ${b}) =`,
    answer: c * diff,
    subtitle: '괄호 먼저 계산',
    type: 'multiplication',
  };
}

function genStep4(slotIdx: number): Raw511Item {
  // 덧셈·뺄셈·나눗셈이 섞여 있는 식
  const useParen = slotIdx % 2 === 1;
  if (!useParen) {
    const d = randInt(3, 9);
    const q = randInt(2, 9);
    const dividend = d * q;
    if (Math.random() < 0.5) {
      const a = randInt(9, 36);
      return {
        expr: `${a} + ${dividend} ÷ ${d} =`,
        answer: a + q,
        subtitle: '나눗셈 먼저 계산',
        type: 'addition',
      };
    }
    const a = q + randInt(8, 35);
    return {
      expr: `${a} − ${dividend} ÷ ${d} =`,
      answer: a - q,
      subtitle: '나눗셈 먼저 계산',
      type: 'subtraction',
    };
  }
  // 괄호 있음: (a + b) ÷ c 또는 (a - b) ÷ c
  const d = randInt(3, 8);
  const q = randInt(3, 11);
  const total = d * q;
  if (Math.random() < 0.5) {
    const a = randInt(5, total - 5);
    const b = total - a;
    return {
      expr: `(${a} + ${b}) ÷ ${d} =`,
      answer: q,
      subtitle: '괄호 먼저 나눗셈',
      type: 'division',
    };
  }
  const b = randInt(6, 24);
  const a = total + b;
  return {
    expr: `(${a} − ${b}) ÷ ${d} =`,
    answer: q,
    subtitle: '괄호 먼저 나눗셈',
    type: 'division',
  };
}

function genStep5(): Raw511Item {
  // 사칙 혼합 계산 (괄호 없음)
  const pattern = randInt(0, 2);
  if (pattern === 0) {
    // a - (d*q) ÷ d + b × c
    const d = randInt(3, 8);
    const q = randInt(2, 8);
    const a = q + randInt(8, 28);
    const b = randInt(2, 7);
    const c = randInt(2, 7);
    return {
      expr: `${a} − ${d * q} ÷ ${d} + ${b} × ${c} =`,
      answer: a - q + b * c,
      subtitle: '곱·나 먼저 사칙혼합',
      type: 'addition',
    };
  }
  if (pattern === 1) {
    // a + b × c - (d*q) ÷ d
    const a = randInt(8, 25);
    const b = randInt(3, 8);
    const c = randInt(2, 6);
    const d = randInt(3, 8);
    const q = randInt(2, Math.min(9, a + b * c - 4));
    return {
      expr: `${a} + ${b} × ${c} − ${d * q} ÷ ${d} =`,
      answer: a + b * c - q,
      subtitle: '곱·나 먼저 사칙혼합',
      type: 'subtraction',
    };
  }
  // a - b × c + (d*q) ÷ d
  const b = randInt(3, 7);
  const c = randInt(2, 6);
  const prod = b * c;
  const a = prod + randInt(6, 24);
  const d = randInt(3, 8);
  const q = randInt(2, 9);
  return {
    expr: `${a} − ${b} × ${c} + ${d * q} ÷ ${d} =`,
    answer: a - prod + q,
    subtitle: '곱·나 먼저 사칙혼합',
    type: 'addition',
  };
}

function genStep6(): Raw511Item {
  // 괄호가 있는 사칙 혼합 계산
  const pattern = randInt(0, 2);
  if (pattern === 0) {
    // a - (x + y) ÷ d × m
    const d = randInt(3, 7);
    const q = randInt(2, 6);
    const sum = d * q;
    const x = randInt(4, sum - 4);
    const y = sum - x;
    const m = randInt(2, 5);
    const subVal = q * m;
    const a = subVal + randInt(6, 26);
    return {
      expr: `${a} − (${x} + ${y}) ÷ ${d} × ${m} =`,
      answer: a - subVal,
      subtitle: '괄호→나→곱→뺄',
      type: 'subtraction',
    };
  }
  if (pattern === 1) {
    // m × (x - y) + (d*q) ÷ d
    const diff = randInt(3, 9);
    const y = randInt(5, 16);
    const x = y + diff;
    const m = randInt(2, 6);
    const d = randInt(3, 8);
    const q = randInt(2, 8);
    return {
      expr: `${m} × (${x} − ${y}) + ${d * q} ÷ ${d} =`,
      answer: m * diff + q,
      subtitle: '괄호→곱·나→덧',
      type: 'addition',
    };
  }
  // a + (x - y) × m - (d*q) ÷ d
  const diff = randInt(3, 8);
  const y = randInt(4, 15);
  const x = y + diff;
  const m = randInt(2, 5);
  const a = randInt(8, 22);
  const d = randInt(3, 7);
  const q = randInt(2, Math.min(8, a + diff * m - 3));
  return {
    expr: `${a} + (${x} − ${y}) × ${m} − ${d * q} ÷ ${d} =`,
    answer: a + diff * m - q,
    subtitle: '괄호 포함 사칙혼합',
    type: 'subtraction',
  };
}

function genTargetForStep(stepNo: number, slotIdx: number): Raw511Item {
  switch (stepNo) {
    case 1:
      return genStep1(slotIdx);
    case 2:
      return genStep2(slotIdx);
    case 3:
      return genStep3(slotIdx);
    case 4:
      return genStep4(slotIdx);
    case 5:
      return genStep5();
    case 6:
    default:
      return genStep6();
  }
}

function genReview5_6(stepNo: number, slotNo: number): Raw511Item {
  if (stepNo === 1) {
    // 1차시 누적복습: 세 수 연속 덧셈 / 연속 뺄셈 예열
    if (slotNo === 5) {
      const a = randInt(11, 28);
      const b = randInt(11, 24);
      const c = randInt(7, 19);
      return {
        expr: `${a} + ${b} + ${c} =`,
        answer: a + b + c,
        subtitle: '세 수의 덧셈',
        type: 'addition',
      };
    }
    const c = randInt(7, 15);
    const b = randInt(8, 18);
    const ans = randInt(6, 24);
    const a = ans + b + c;
    return {
      expr: `${a} − ${b} − ${c} =`,
      answer: ans,
      subtitle: '세 수의 뺄셈',
      type: 'subtraction',
    };
  }
  return genTargetForStep(stepNo - 1, slotNo);
}

function toProblem(
  id: number,
  stage: ProblemStage,
  stageName: string,
  stageColor: string,
  raw: Raw511Item
): Problem {
  return {
    id,
    stage,
    stageName,
    stageSubtitle: raw.subtitle,
    stageColor,
    type: raw.type,
    format: 'horizontal',
    answer: raw.answer,
    displayStr: raw.expr,
    horizontalExpr: raw.expr,
    answerStr: String(raw.answer),
  };
}

function uniqueRaw(used: Set<string>, factory: () => Raw511Item): Raw511Item {
  let chosen = factory();
  for (let i = 0; i < 40; i++) {
    if (!used.has(chosen.expr)) {
      used.add(chosen.expr);
      return chosen;
    }
    chosen = factory();
  }
  used.add(chosen.expr);
  return chosen;
}

export function generateUnit_5_1_1_Problems(stepId: string): Problem[] {
  const match = stepId.match(/step(\d+)$/);
  const stepNo = match ? parseInt(match[1], 10) : 1;
  const used = new Set<string>();

  // [종합] 7~9차시: 3×3 (9문항)
  if (stepNo >= 7) {
    const problems: Problem[] = [];
    for (let i = 0; i < 9; i++) {
      let pickStep: number;
      if (stepNo === 7) {
        pickStep = i < 4 ? 1 : 2;
      } else if (stepNo === 8) {
        pickStep = i < 2 ? 3 : i < 4 ? 4 : i < 6 ? 5 : 6;
      } else {
        const order = [1, 2, 3, 3, 4, 4, 5, 6, 6];
        pickStep = order[i];
      }
      const raw = uniqueRaw(used, () => genTargetForStep(pickStep, i));
      problems.push(toProblem(i + 1, 5, '단원 종합', 'rose', raw));
    }
    return problems;
  }

  // 기본 1~6차시: 2×5 (10문항)
  const problems: Problem[] = [];

  for (let i = 1; i <= 2; i++) {
    const raw = uniqueRaw(used, () => genSlot1_2(i));
    problems.push(toProblem(i, 1, '선수학습', 'sky', raw));
  }

  for (let i = 3; i <= 4; i++) {
    const raw = uniqueRaw(used, () => genSlot3_4(i));
    problems.push(toProblem(i, 2, '선수학습', 'teal', raw));
  }

  for (let i = 5; i <= 6; i++) {
    const raw = uniqueRaw(used, () => genReview5_6(stepNo, i));
    problems.push(toProblem(i, 3, '누적복습', 'amber', raw));
  }

  for (let i = 7; i <= 10; i++) {
    const raw = uniqueRaw(used, () => genTargetForStep(stepNo, i));
    const stage: ProblemStage = i <= 8 ? 4 : 5;
    problems.push(toProblem(i, stage, '오늘목표', 'indigo', raw));
  }

  return problems;
}
