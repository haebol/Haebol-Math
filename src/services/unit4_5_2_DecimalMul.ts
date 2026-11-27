/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';

/* ==========================================================================
   해볼누적연산 | 5학년 2학기 4단원 [소수의 곱셈] 전용 독립 모듈
   - 모든 소수 연산은 정수 스케일 연산으로 오차 0% 보장
   - 1~6단계 (기본 10문항, 2×5 그리드):
     * [1~2번] 선수학습: 자연수 곱셈 예열
     * [3~4번] 선수학습: 4-2 소수의 덧셈·뺄셈 / 10·100배 소수점 이동
     * [5~6번] 누적복습: 직전 단계 소수의 곱셈 누적
     * [7~10번] 오늘목표: 4단원 소수의 곱셈
   - 7~9단계 (종합 9문항, 3×3 그리드):
     * ⑦ [종합] 소수 × 자연수 집중
     * ⑧ [종합] 소수 × 소수 집중
     * ⑨ [종합] 4단원 소수의 곱셈 총괄
   ========================================================================== */

export const Unit_5_2_4_Data = {
  unitId: '5-2-4',
  unitTitle: '4. 소수의 곱셈',
  levels: [
    { id: 1, title: '① (소수 한 자리) × (자연수)', isComp: false },
    { id: 2, title: '② (소수 두 자리) × (자연수)', isComp: false },
    { id: 3, title: '③ (자연수) × (소수)', isComp: false },
    { id: 4, title: '④ (소수 한 자리) × (소수 한 자리)', isComp: false },
    { id: 5, title: '⑤ (소수 두 자리) × (소수 한 자리)', isComp: false },
    { id: 6, title: '⑥ 곱의 소수점 위치 · 0.1·0.01배', isComp: false },
    { id: 7, title: '⑦ [종합] 소수 × 자연수 집중', isComp: true },
    { id: 8, title: '⑧ [종합] 소수 × 소수 집중', isComp: true },
    { id: 9, title: '⑨ [종합] 4단원 소수의 곱셈 총괄', isComp: true },
  ],
};

export const UNIT_5_2_4_STEPS: TargetAnalysis[] = Unit_5_2_4_Data.levels.map((lvl) => ({
  id: `unit_5_2_4_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 5204,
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
  prerequisiteDescription: '자연수 곱셈(1~2번), 소수 덧뺄셈·자릿값(3~4번), 직전 소수 곱셈 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_5_2_4_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: false,
  },
}));

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * 정수 intVal을 10^scale로 나눈 정확한 소수 문자열 (끝자리 불필요한 0 제거)
 */
export function formatScaledDecimal(intVal: number, scale: number): string {
  if (scale <= 0) return String(intVal);
  const neg = intVal < 0;
  const s = String(Math.abs(intVal)).padStart(scale + 1, '0');
  const intPart = s.slice(0, s.length - scale);
  const fracPart = s.slice(s.length - scale).replace(/0+$/, '');
  const sign = neg ? '−' : '';
  return fracPart ? `${sign}${intPart}.${fracPart}` : `${sign}${intPart}`;
}

function fixedDec(intVal: number, scale: number): string {
  const s = String(Math.abs(intVal)).padStart(scale + 1, '0');
  return `${s.slice(0, s.length - scale)}.${s.slice(s.length - scale)}`;
}

interface RawUnit524Question {
  q: string;
  ansStr: string;
  type: 'multiplication' | 'addition' | 'subtraction';
  num1?: number;
  num2?: number;
  ansNum?: number;
}

function generateSlot1_2(slotNo: number): RawUnit524Question {
  if (slotNo === 1) {
    const a = randInt(12, 39);
    const b = randInt(2, 9);
    return {
      q: `${a} × ${b} =`,
      ansStr: String(a * b),
      type: 'multiplication',
      num1: a,
      num2: b,
      ansNum: a * b,
    };
  }
  const a = randInt(12, 24);
  const b = randInt(11, 15);
  return {
    q: `${a} × ${b} =`,
    ansStr: String(a * b),
    type: 'multiplication',
    num1: a,
    num2: b,
    ansNum: a * b,
  };
}

function generateSlot3_4(slotNo: number): RawUnit524Question {
  if (slotNo === 3) {
    // 10배 · 100배 소수점 오른쪽 이동 (소수 덧뺄셈 간섭 제거)
    const mult = pick([10, 100]);
    if (mult === 10) {
      let dec = randInt(12, 89);
      if (dec % 10 === 0) dec += 3;
      return {
        q: `${fixedDec(dec, 1)} × 10 =`,
        ansStr: String(dec),
        type: 'multiplication',
      };
    }
    let dec = randInt(12, 95);
    if (dec % 10 === 0) dec += 4;
    return {
      q: `${fixedDec(dec, 2)} × 100 =`,
      ansStr: String(dec),
      type: 'multiplication',
    };
  }
  // 0.1배 · 0.01배 소수점 왼쪽 이동 (곱의 소수점 자리 찍기 핵심 선수)
  const useHundredth = Math.random() < 0.5;
  if (!useHundredth) {
    let n = randInt(12, 89);
    if (n % 10 === 0) n += 3;
    return {
      q: `${n} × 0.1 =`,
      ansStr: formatScaledDecimal(n, 1),
      type: 'multiplication',
    };
  }
  let n = randInt(12, 95);
  if (n % 10 === 0) n += 4;
  return {
    q: `${n} × 0.01 =`,
    ansStr: formatScaledDecimal(n, 2),
    type: 'multiplication',
  };
}

function generateSlot5_6(slotNo: number, levelId: number): RawUnit524Question {
  if (levelId <= 1) {
    // 1차시 누적복습: 소수 ↔ 분수(10분의 몇, 100분의 몇) 변환 (소수×자연수 교과서 원리 직결)
    if (slotNo === 5) {
      const n = randInt(2, 9);
      return {
        q: `소수로 나타내기\n${n}/10 =`,
        ansStr: `0.${n}`,
        type: 'multiplication',
      };
    }
    let n = randInt(11, 89);
    if (n % 10 === 0) n += 3;
    return {
      q: `소수로 나타내기\n${n}/100 =`,
      ansStr: formatScaledDecimal(n, 2),
      type: 'multiplication',
    };
  }
  if (levelId === 2) return generateTargetQuestion(1, 7);
  if (levelId === 3) return generateTargetQuestion(slotNo === 5 ? 1 : 2, 7);
  if (levelId === 4) return generateTargetQuestion(slotNo === 5 ? 2 : 3, 7);
  if (levelId === 5) return generateTargetQuestion(slotNo === 5 ? 3 : 4, 7);
  return generateTargetQuestion(slotNo === 5 ? 4 : 5, 7);
}

function generateTargetQuestion(levelId: number, qIndex: number): RawUnit524Question {
  switch (levelId) {
    // ① (소수 한 자리) × (자연수)
    case 1: {
      let a = randInt(3, 49);
      if (a % 10 === 0) a += 3;
      const b = randInt(2, 9);
      return {
        q: `${fixedDec(a, 1)} × ${b} =`,
        ansStr: formatScaledDecimal(a * b, 1),
        type: 'multiplication',
      };
    }

    // ② (소수 두 자리) × (자연수)
    case 2: {
      let a = randInt(12, 349);
      if (a % 10 === 0) a += 4;
      const b = randInt(2, 9);
      return {
        q: `${fixedDec(a, 2)} × ${b} =`,
        ansStr: formatScaledDecimal(a * b, 2),
        type: 'multiplication',
      };
    }

    // ③ (자연수) × (소수)
    case 3: {
      const nat = randInt(2, 15);
      if (qIndex === 7 || qIndex === 8) {
        let d = randInt(2, 29);
        if (d % 10 === 0) d += 3;
        return {
          q: `${nat} × ${fixedDec(d, 1)} =`,
          ansStr: formatScaledDecimal(nat * d, 1),
          type: 'multiplication',
        };
      }
      let d = randInt(12, 149);
      if (d % 10 === 0) d += 5;
      return {
        q: `${nat} × ${fixedDec(d, 2)} =`,
        ansStr: formatScaledDecimal(nat * d, 2),
        type: 'multiplication',
      };
    }

    // ④ (소수 한 자리) × (소수 한 자리)
    case 4: {
      let a = randInt(2, 38);
      let b = randInt(2, 28);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      return {
        q: `${fixedDec(a, 1)} × ${fixedDec(b, 1)} =`,
        ansStr: formatScaledDecimal(a * b, 2),
        type: 'multiplication',
      };
    }

    // ⑤ (소수 두 자리) × (소수 한 자리)
    case 5: {
      let a = randInt(12, 195);
      let b = randInt(2, 24);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 2;
      return {
        q: `${fixedDec(a, 2)} × ${fixedDec(b, 1)} =`,
        ansStr: formatScaledDecimal(a * b, 3),
        type: 'multiplication',
      };
    }

    // ⑥ 곱의 소수점 위치 · 0.1·0.01·10·100배
    case 6: {
      const base = randInt(12, 89);
      if (qIndex === 7 || qIndex === 8) {
        const factor = pick([
          { label: '0.1', scale: 1 },
          { label: '0.01', scale: 2 },
          { label: '0.001', scale: 3 },
        ]);
        return {
          q: `${base} × ${factor.label} =`,
          ansStr: formatScaledDecimal(base, factor.scale),
          type: 'multiplication',
        };
      }
      const d = randInt(12, 95);
      const scaleA = pick([1, 2]);
      const mult = pick([
        { label: '0.1', addScale: 1, mul: 1 },
        { label: '0.01', addScale: 2, mul: 1 },
        { label: '10', addScale: -1, mul: 1 },
        { label: '100', addScale: -2, mul: 1 },
      ]);
      const totalScale = scaleA + mult.addScale;
      const ans =
        totalScale >= 0
          ? formatScaledDecimal(d, totalScale)
          : String(d * Math.pow(10, -totalScale));
      return {
        q: `${fixedDec(d, scaleA)} × ${mult.label} =`,
        ansStr: ans,
        type: 'multiplication',
      };
    }

    default:
      return { q: '1.4 × 3 =', ansStr: '4.2', type: 'multiplication' };
  }
}

function buildDecimalMulVertical(
  expr: string,
  ansStr: string
): { op: '×'; topStr: string; bottomStr: string; ansStr: string } | undefined {
  const m = expr.trim().match(/^([\d.]+)\s*×\s*([\d.]+)\s*=?$/);
  if (!m) return undefined;
  return {
    op: '×',
    topStr: m[1],
    bottomStr: m[2],
    ansStr,
  };
}

function generateComprehensive9(levelId: number): Problem[] {
  const problems: Problem[] = [];
  let subPool: number[] = [];
  let stageTitle = '';

  if (levelId === 7) {
    stageTitle = '소수 × 자연수 집중';
    subPool = [1, 2, 3, 1, 2, 3, 2, 3, 2];
  } else if (levelId === 8) {
    stageTitle = '소수 × 소수 집중';
    subPool = [4, 4, 5, 4, 5, 4, 4, 5, 5];
  } else {
    stageTitle = '4단원 소수 곱셈 총괄';
    subPool = [1, 2, 3, 4, 4, 5, 2, 4, 5];
  }

  const seen = new Set<string>();
  subPool.forEach((lvl, idx) => {
    const no = idx + 1;
    const qIdx = ((no - 1) % 4) + 7;
    let raw = generateTargetQuestion(lvl, qIdx);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateTargetQuestion(lvl, qIdx);
    }
    seen.add(raw.q);

    const decimalMath = buildDecimalMulVertical(raw.q, raw.ansStr);
    problems.push({
      id: no,
      stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
      stageName: `[${no}번] ${stageTitle}`,
      stageSubtitle: Unit_5_2_4_Data.levels.find(l => l.id === lvl)?.title || '4단원 종합',
      stageColor: 'amber',
      type: raw.type,
      format: decimalMath ? 'vertical' : 'horizontal',
      decimalMath,
      horizontalExpr: raw.q,
      displayStr: raw.q,
      answerStr: raw.ansStr,
    });
  });

  return problems;
}

export function generateUnit_5_2_4_Problems(targetIdOrNumber: string | number): Problem[] {
  let levelId = 1;
  if (typeof targetIdOrNumber === 'number') {
    levelId = targetIdOrNumber;
  } else {
    const match = targetIdOrNumber.match(/step(\d+)/);
    if (match) levelId = parseInt(match[1], 10);
  }
  if (levelId < 1 || levelId > 9) levelId = 1;

  if (levelId >= 7) return generateComprehensive9(levelId);

  const problems: Problem[] = [];
  const seen = new Set<string>();

  for (let i = 1; i <= 2; i++) {
    let raw = generateSlot1_2(i);
    for (let attempt = 0; attempt < 25 && seen.has(raw.q); attempt++) {
      raw = generateSlot1_2(i);
    }
    seen.add(raw.q);
    problems.push({
      id: i,
      stage: 1 as ProblemStage,
      stageName: '① 선수 기초',
      stageSubtitle: '자연수 곱셈 예열',
      stageColor: 'stone',
      type: 'multiplication',
      format: 'horizontal',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ansNum,
      displayStr: raw.q,
      answerStr: raw.ansStr,
    });
  }

  for (let i = 3; i <= 4; i++) {
    let raw = generateSlot3_4(i);
    for (let attempt = 0; attempt < 25 && seen.has(raw.q); attempt++) {
      raw = generateSlot3_4(i);
    }
    seen.add(raw.q);
    problems.push({
      id: i,
      stage: 2 as ProblemStage,
      stageName: '② 소수점 이동',
      stageSubtitle: i === 3 ? '10·100배 소수점 이동' : '0.1·0.01배 소수점 이동',
      stageColor: 'sky',
      type: 'multiplication',
      format: 'horizontal',
      horizontalExpr: raw.q,
      displayStr: raw.q,
      answerStr: raw.ansStr,
    });
  }

  for (let i = 5; i <= 6; i++) {
    let raw = generateSlot5_6(i, levelId);
    for (let attempt = 0; attempt < 25 && seen.has(raw.q); attempt++) {
      raw = generateSlot5_6(i, levelId);
    }
    seen.add(raw.q);
    const hasNewline = raw.q.includes('\n');
    problems.push({
      id: i,
      stage: 3 as ProblemStage,
      stageName: '③ 누적 복습',
      stageSubtitle: levelId <= 1 ? '분수 → 소수 변환 복습' : '직전 소수 곱셈 누적',
      stageColor: 'indigo',
      type: 'multiplication',
      format: 'horizontal',
      horizontalExpr: hasNewline ? undefined : raw.q,
      displayStr: raw.q,
      questionText: hasNewline ? raw.q : undefined,
      answerStr: raw.ansStr,
    });
  }

  const currentLevel = Unit_5_2_4_Data.levels.find(l => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '소수의 곱셈';
  // 6차시(0.1·0.01·10·100배 소수점 이동)는 암산형 가로셈 유지, 1~5차시 오늘목표(7~10번)는 세로셈
  const isVerticalStep = levelId <= 5;

  for (let i = 7; i <= 10; i++) {
    let raw = generateTargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateTargetQuestion(levelId, i);
    }
    seen.add(raw.q);
    const decimalMath = isVerticalStep ? buildDecimalMulVertical(raw.q, raw.ansStr) : undefined;
    problems.push({
      id: i,
      stage: (i <= 8 ? 4 : 5) as ProblemStage,
      stageName: i <= 8 ? '④ 오늘 소수 곱셈' : '⑤ 오늘 소수 곱셈',
      stageSubtitle: currentTitle,
      stageColor: 'emerald',
      type: 'multiplication',
      format: decimalMath ? 'vertical' : 'horizontal',
      decimalMath,
      horizontalExpr: raw.q,
      displayStr: raw.q,
      answerStr: raw.ansStr,
    });
  }

  return problems;
}
