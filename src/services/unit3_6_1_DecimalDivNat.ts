/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { formatScaledDecimal } from './unit4_5_2_DecimalMul';

/* ==========================================================================
   해볼누적연산 | 6학년 1학기 3단원 [소수의 나눗셈 — (소수)÷(자연수)] 독립 모듈
   - 모든 문항은 유한소수 몫 × 제수 역산으로 생성해 소수점 오차 0% 보장
   - 1~6단계 (기본 10문항, 2×5 그리드):
     * [1~2번] 선수학습: 자연수 나눗셈 예열
     * [3~4번] 선수학습: 5-2 소수의 곱셈 예열
     * [5~6번] 누적복습: 직전 단계 (소수)÷(자연수) 누적
     * [7~10번] 오늘목표: 3단원 (소수)÷(자연수)
   - 7~9단계 (종합 9문항, 3×3 그리드):
     * ⑦ [종합] (소수)÷(자연수) 기본 집중
     * ⑧ [종합] 0 내려쓰기·중간 0 몫 집중
     * ⑨ [종합] 3단원 소수의 나눗셈 총괄
   ========================================================================== */

export const Unit_6_1_3_Data = {
  unitId: '6-1-3',
  unitTitle: '3. 소수의 나눗셈',
  levels: [
    { id: 1, title: '① (소수 한 자리) ÷ (자연수)', isComp: false },
    { id: 2, title: '② (소수 두 자리) ÷ (자연수)', isComp: false },
    { id: 3, title: '③ 몫이 1보다 작은 (소수) ÷ (자연수)', isComp: false },
    { id: 4, title: '④ 소수점 아래 0을 내려 계산하기', isComp: false },
    { id: 5, title: '⑤ 몫의 소수 첫째 자리에 0이 있는 나눗셈', isComp: false },
    { id: 6, title: '⑥ (자연수) ÷ (자연수)의 몫을 소수로', isComp: false },
    { id: 7, title: '⑦ [종합] (소수) ÷ (자연수) 기본 집중', isComp: true },
    { id: 8, title: '⑧ [종합] 0 내려쓰기·중간 0 몫 집중', isComp: true },
    { id: 9, title: '⑨ [종합] 3단원 소수의 나눗셈 총괄', isComp: true },
  ],
};

export const UNIT_6_1_3_STEPS: TargetAnalysis[] = Unit_6_1_3_Data.levels.map((lvl) => ({
  id: `unit_6_1_3_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 6103,
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^[①-⑨\d.]+\s*/, ''),
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: lvl.id === 5,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription: '자연수 나눗셈(1~2번), 소수 곱셈(3~4번), 직전 소수 나눗셈 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_6_1_3_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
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

interface RawUnit613Question {
  q: string;
  ansStr: string;
  type: 'division' | 'multiplication';
  num1?: number;
  num2?: number;
  ansNum?: number;
}

function generateSlot1_2(slotNo: number): RawUnit613Question {
  if (slotNo === 1) {
    // 두 자리 ÷ 한 자리 (나누어떨어지는 기초 나눗셈)
    const d = randInt(2, 8);
    const q = randInt(12, 29);
    return {
      q: `${d * q} ÷ ${d} =`,
      ansStr: String(q),
      type: 'division',
      num1: d * q,
      num2: d,
      ansNum: q,
    };
  }
  // 몫의 중간에 0이 들어가는 기초 자연수 나눗셈 (6-1 3단원 몫의 0 자리 대비)
  const d = randInt(2, 6);
  const hundreds = randInt(1, 3);
  const ones = randInt(1, 4);
  const q = hundreds * 100 + ones;
  return {
    q: `${d * q} ÷ ${d} =`,
    ansStr: String(q),
    type: 'division',
    num1: d * q,
    num2: d,
    ansNum: q,
  };
}

function generateSlot3_4(slotNo: number): RawUnit613Question {
  if (slotNo === 3) {
    // ÷10, ÷100 소수점 왼쪽 이동 (자연수 나눗셈 → 소수 나눗셈 연결 핵심)
    const div100 = Math.random() < 0.5;
    if (!div100) {
      let n = randInt(12, 89);
      if (n % 10 === 0) n += 3;
      return {
        q: `${n} ÷ 10 =`,
        ansStr: formatScaledDecimal(n, 1),
        type: 'division',
      };
    }
    let n = randInt(112, 489);
    if (n % 10 === 0) n += 4;
    return {
      q: `${n} ÷ 100 =`,
      ansStr: formatScaledDecimal(n, 2),
      type: 'division',
    };
  }
  // 분수(10분의 몇, 100분의 몇) → 소수 변환 (분수 변환 풀이법 직결)
  const useHundredth = Math.random() < 0.55;
  if (!useHundredth) {
    let n = randInt(11, 79);
    if (n % 10 === 0) n += 3;
    return {
      q: `소수로 나타내기\n${n}/10 =`,
      ansStr: formatScaledDecimal(n, 1),
      type: 'division',
    };
  }
  const smallZero = Math.random() < 0.4;
  const n = smallZero ? randInt(2, 9) : (() => {
    let v = randInt(12, 95);
    if (v % 10 === 0) v += 4;
    return v;
  })();
  return {
    q: `소수로 나타내기\n${n}/100 =`,
    ansStr: formatScaledDecimal(n, 2),
    type: 'division',
  };
}

function generateSlot5_6(slotNo: number, levelId: number): RawUnit613Question {
  if (levelId <= 1) {
    // 1차시 누적복습: ÷10·÷100 소수점 이동 및 소수 변환 연결
    return generateSlot3_4(slotNo === 5 ? 3 : 4);
  }
  if (levelId === 2) return generateTargetQuestion(1, 7);
  if (levelId === 3) return generateTargetQuestion(slotNo === 5 ? 1 : 2, 7);
  if (levelId === 4) return generateTargetQuestion(slotNo === 5 ? 2 : 3, 7);
  if (levelId === 5) return generateTargetQuestion(slotNo === 5 ? 3 : 4, 7);
  return generateTargetQuestion(slotNo === 5 ? 4 : 5, 7);
}

function generateTargetQuestion(levelId: number, _qIndex: number): RawUnit613Question {
  switch (levelId) {
    // ① (소수 한 자리) ÷ (자연수)
    case 1: {
      for (let tries = 0; tries < 50; tries++) {
        const d = randInt(2, 8);
        const q = randInt(11, 39);
        const dividend = d * q;
        if (q % 10 !== 0 && dividend % 10 !== 0) {
          return {
            q: `${formatScaledDecimal(dividend, 1)} ÷ ${d} =`,
            ansStr: formatScaledDecimal(q, 1),
            type: 'division',
          };
        }
      }
      return { q: '4.8 ÷ 4 =', ansStr: '1.2', type: 'division' };
    }

    // ② (소수 두 자리) ÷ (자연수)
    case 2: {
      for (let tries = 0; tries < 50; tries++) {
        const d = randInt(2, 7);
        const q = randInt(112, 348);
        const dividend = d * q;
        if (q % 10 !== 0 && Math.floor((q % 100) / 10) !== 0 && dividend % 10 !== 0) {
          return {
            q: `${formatScaledDecimal(dividend, 2)} ÷ ${d} =`,
            ansStr: formatScaledDecimal(q, 2),
            type: 'division',
          };
        }
      }
      return { q: '6.48 ÷ 3 =', ansStr: '2.16', type: 'division' };
    }

    // ③ 몫이 1보다 작은 (소수) ÷ (자연수)
    case 3: {
      for (let tries = 0; tries < 50; tries++) {
        const d = randInt(3, 9);
        const useTwoDec = Math.random() < 0.5;
        if (!useTwoDec) {
          const q = randInt(2, 9);
          const dividend = d * q;
          if (dividend % 10 !== 0) {
            return {
              q: `${formatScaledDecimal(dividend, 1)} ÷ ${d} =`,
              ansStr: formatScaledDecimal(q, 1),
              type: 'division',
            };
          }
        } else {
          const q = randInt(12, 89);
          const dividend = d * q;
          if (q % 10 !== 0 && dividend % 10 !== 0) {
            return {
              q: `${formatScaledDecimal(dividend, 2)} ÷ ${d} =`,
              ansStr: formatScaledDecimal(q, 2),
              type: 'division',
            };
          }
        }
      }
      return { q: '1.8 ÷ 3 =', ansStr: '0.6', type: 'division' };
    }

    // ④ 소수점 아래 0을 내려 계산하는 나눗셈 (피제수는 소수 한 자리, 몫은 소수 두 자리)
    case 4: {
      for (let tries = 0; tries < 50; tries++) {
        const d = pick([2, 4, 5]);
        if (d === 2) {
          const q = randInt(10, 45) * 10 + 5; // ends in 5 at scale 2 -> *2 ends in 10 -> clean scale 1 dividend
          const divScale1 = (q * 2) / 10;
          if (divScale1 % 10 !== 0) {
            return {
              q: `${formatScaledDecimal(divScale1, 1)} ÷ 2 =`,
              ansStr: formatScaledDecimal(q, 2),
              type: 'division',
            };
          }
        } else if (d === 4) {
          const q = randInt(5, 35) * 10 + 5; // *4 ends in 20 -> divisible by 10 -> scale 1 dividend
          const divScale1 = (q * 4) / 10;
          if (divScale1 % 10 !== 0) {
            return {
              q: `${formatScaledDecimal(divScale1, 1)} ÷ 4 =`,
              ansStr: formatScaledDecimal(q, 2),
              type: 'division',
            };
          }
        } else {
          const last = pick([2, 4, 6, 8]);
          const q = randInt(10, 35) * 10 + last; // *5 ends in 0 -> scale 1 dividend
          const divScale1 = (q * 5) / 10;
          if (divScale1 % 10 !== 0) {
            return {
              q: `${formatScaledDecimal(divScale1, 1)} ÷ 5 =`,
              ansStr: formatScaledDecimal(q, 2),
              type: 'division',
            };
          }
        }
      }
      return { q: '3.5 ÷ 2 =', ansStr: '1.75', type: 'division' };
    }

    // ⑤ 몫의 소수 첫째 자리에 0이 있는 나눗셈 (예: 6.12 ÷ 3 = 2.04)
    case 5: {
      for (let tries = 0; tries < 50; tries++) {
        const d = randInt(2, 7);
        const whole = randInt(1, 4);
        const hund = randInt(1, 9);
        const q = whole * 100 + hund; // e.g., 204 -> 2.04
        const dividend = q * d;
        if (dividend % 10 !== 0) {
          return {
            q: `${formatScaledDecimal(dividend, 2)} ÷ ${d} =`,
            ansStr: formatScaledDecimal(q, 2),
            type: 'division',
          };
        }
      }
      return { q: '6.12 ÷ 3 =', ansStr: '2.04', type: 'division' };
    }

    // ⑥ (자연수) ÷ (자연수)의 몫을 소수로 나타내기
    case 6: {
      const pool: readonly [number, number, string][] = [
        [3, 2, '1.5'], [5, 2, '2.5'], [7, 2, '3.5'], [9, 2, '4.5'],
        [1, 4, '0.25'], [3, 4, '0.75'], [5, 4, '1.25'], [7, 4, '1.75'], [9, 4, '2.25'],
        [2, 5, '0.4'], [3, 5, '0.6'], [4, 5, '0.8'], [7, 5, '1.4'], [9, 5, '1.8'], [12, 5, '2.4'],
        [1, 8, '0.125'], [3, 8, '0.375'], [5, 8, '0.625'], [7, 8, '0.875'],
      ];
      const [n, d, ans] = pick(pool);
      return {
        q: `몫을 소수로 나타내기\n${n} ÷ ${d} =`,
        ansStr: ans,
        type: 'division',
      };
    }

    default:
      return { q: '4.8 ÷ 4 =', ansStr: '1.2', type: 'division' };
  }
}

function buildDecimalDivVertical(
  expr: string,
  ansStr: string
): { op: '÷'; topStr: string; bottomStr: string; ansStr: string } | undefined {
  const lines = expr
    .trim()
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean);
  const eqLine = lines[lines.length - 1] || '';
  const m = eqLine.match(/^([\d.]+)\s*÷\s*([\d.]+)\s*=?$/);
  if (!m) return undefined;
  return {
    op: '÷',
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
    stageTitle = '(소수) ÷ (자연수) 기본 집중';
    subPool = [1, 2, 3, 1, 2, 3, 2, 3, 6];
  } else if (levelId === 8) {
    stageTitle = '0 내려쓰기·중간 0 몫 집중';
    subPool = [4, 5, 6, 4, 5, 4, 5, 6, 5];
  } else {
    stageTitle = '3단원 소수 나눗셈 총괄';
    subPool = [1, 2, 3, 4, 5, 6, 4, 5, 6];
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

    const hasNewline = raw.q.includes('\n');
    const decimalMath = buildDecimalDivVertical(raw.q, raw.ansStr);
    problems.push({
      id: no,
      stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
      stageName: `[${no}번] ${stageTitle}`,
      stageSubtitle: Unit_6_1_3_Data.levels.find(l => l.id === lvl)?.title || '3단원 종합',
      stageColor: 'amber',
      type: 'division',
      format: decimalMath ? 'vertical' : 'horizontal',
      decimalMath,
      horizontalExpr: hasNewline ? undefined : raw.q,
      displayStr: raw.q,
      questionText: hasNewline ? raw.q : undefined,
      answerStr: raw.ansStr,
    });
  });

  return problems;
}

export function generateUnit_6_1_3_Problems(targetIdOrNumber: string | number): Problem[] {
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
      stageSubtitle: '자연수 나눗셈 예열',
      stageColor: 'stone',
      type: 'division',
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
    const hasNewline34 = raw.q.includes('\n');
    problems.push({
      id: i,
      stage: 2 as ProblemStage,
      stageName: '② 소수점 이동',
      stageSubtitle: i === 3 ? '÷10 · ÷100 소수점 이동' : '분수 → 소수 변환',
      stageColor: 'sky',
      type: 'division',
      format: 'horizontal',
      horizontalExpr: hasNewline34 ? undefined : raw.q,
      displayStr: raw.q,
      questionText: hasNewline34 ? raw.q : undefined,
      answerStr: raw.ansStr,
    });
  }

  for (let i = 5; i <= 6; i++) {
    let raw = generateSlot5_6(i, levelId);
    for (let attempt = 0; attempt < 25 && seen.has(raw.q); attempt++) {
      raw = generateSlot5_6(i, levelId);
    }
    seen.add(raw.q);
    const hasNewline56 = raw.q.includes('\n');
    problems.push({
      id: i,
      stage: 3 as ProblemStage,
      stageName: '③ 누적 복습',
      stageSubtitle: levelId <= 1 ? '소수점 이동·변환 복습' : '직전 소수 나눗셈 누적',
      stageColor: 'indigo',
      type: raw.type,
      format: 'horizontal',
      horizontalExpr: hasNewline56 ? undefined : raw.q,
      displayStr: raw.q,
      questionText: hasNewline56 ? raw.q : undefined,
      answerStr: raw.ansStr,
    });
  }

  const currentLevel = Unit_6_1_3_Data.levels.find(l => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '소수의 나눗셈';

  for (let i = 7; i <= 10; i++) {
    let raw = generateTargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateTargetQuestion(levelId, i);
    }
    seen.add(raw.q);
    const hasNewline = raw.q.includes('\n');
    const decimalMath = buildDecimalDivVertical(raw.q, raw.ansStr);
    problems.push({
      id: i,
      stage: (i <= 8 ? 4 : 5) as ProblemStage,
      stageName: i <= 8 ? '④ 오늘 소수 나눗셈' : '⑤ 오늘 소수 나눗셈',
      stageSubtitle: currentTitle,
      stageColor: 'emerald',
      type: 'division',
      format: decimalMath ? 'vertical' : 'horizontal',
      decimalMath,
      horizontalExpr: hasNewline ? undefined : raw.q,
      displayStr: raw.q,
      questionText: hasNewline ? raw.q : undefined,
      answerStr: raw.ansStr,
    });
  }

  return problems;
}
