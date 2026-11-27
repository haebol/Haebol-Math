/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { formatScaledDecimal } from './unit4_5_2_DecimalMul';

/* ==========================================================================
   해볼누적연산 | 6학년 2학기 2단원 [소수의 나눗셈 — (소수)÷(소수)] 독립 모듈
   - 정수 역산으로 정확한 유한소수 몫 보장 (반올림 단계는 경계 .x5 제외)
   - 1~6단계 (기본 10문항, 2×5 그리드):
     * [1~2번] 선수학습: 자연수 나눗셈 예열
     * [3~4번] 선수학습: 6-1 (소수)÷(자연수) 예열
     * [5~6번] 누적복습: 직전 단계 (소수)÷(소수) 누적
     * [7~10번] 오늘목표: 2단원 (소수)÷(소수)
   - 7~9단계 (종합 9문항, 3×3 그리드):
     * ⑦ [종합] 같은 자릿수·자연수 ÷ 소수 집중
     * ⑧ [종합] 다른 자릿수·소수 몫 집중
     * ⑨ [종합] 2단원 소수의 나눗셈 총괄
   ========================================================================== */

export const Unit_6_2_2_Data = {
  unitId: '6-2-2',
  unitTitle: '2. 소수의 나눗셈',
  levels: [
    { id: 1, title: '① (소수 한 자리) ÷ (소수 한 자리)', isComp: false },
    { id: 2, title: '② (소수 두 자리) ÷ (소수 두 자리)', isComp: false },
    { id: 3, title: '③ 자릿수가 다른 (소수) ÷ (소수)', isComp: false },
    { id: 4, title: '④ (자연수) ÷ (소수)', isComp: false },
    { id: 5, title: '⑤ 몫이 소수인 (소수) ÷ (소수)', isComp: false },
    { id: 6, title: '⑥ 몫을 반올림하여 나타내기', isComp: false },
    { id: 7, title: '⑦ [종합] 같은 자릿수·자연수 ÷ 소수 집중', isComp: true },
    { id: 8, title: '⑧ [종합] 다른 자릿수·소수 몫 집중', isComp: true },
    { id: 9, title: '⑨ [종합] 2단원 소수의 나눗셈 총괄', isComp: true },
  ],
};

export const UNIT_6_2_2_STEPS: TargetAnalysis[] = Unit_6_2_2_Data.levels.map((lvl) => ({
  id: `unit_6_2_2_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 6202,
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
  prerequisiteDescription: '자연수 나눗셈(1~2번), 6-1 (소수)÷(자연수)(3~4번), 직전 (소수)÷(소수) 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_6_2_2_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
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

interface RawUnit622Question {
  q: string;
  ansStr: string;
  num1?: number;
  num2?: number;
  ansNum?: number;
}

function generateSlot1_2(slotNo: number): RawUnit622Question {
  if (slotNo === 1) {
    const d = randInt(4, 9);
    const q = randInt(12, 29);
    return {
      q: `${d * q} ÷ ${d} =`,
      ansStr: String(q),
      num1: d * q,
      num2: d,
      ansNum: q,
    };
  }
  const d = randInt(12, 19);
  const q = randInt(3, 9);
  return {
    q: `${d * q} ÷ ${d} =`,
    ansStr: String(q),
    num1: d * q,
    num2: d,
    ansNum: q,
  };
}

function generateSlot3_4(slotNo: number): RawUnit622Question {
  if (slotNo === 3) {
    for (let tries = 0; tries < 40; tries++) {
      const d = randInt(2, 7);
      const q = randInt(11, 35);
      if (q % 10 !== 0 && (d * q) % 10 !== 0) {
        return {
          q: `${formatScaledDecimal(d * q, 1)} ÷ ${d} =`,
          ansStr: formatScaledDecimal(q, 1),
        };
      }
    }
    return { q: '4.8 ÷ 4 =', ansStr: '1.2' };
  }
  for (let tries = 0; tries < 40; tries++) {
    const d = randInt(2, 6);
    const q = randInt(112, 245);
    if (q % 10 !== 0 && (d * q) % 10 !== 0) {
      return {
        q: `${formatScaledDecimal(d * q, 2)} ÷ ${d} =`,
        ansStr: formatScaledDecimal(q, 2),
      };
    }
  }
  return { q: '6.48 ÷ 3 =', ansStr: '2.16' };
}

function generateSlot5_6(slotNo: number, levelId: number): RawUnit622Question {
  if (levelId <= 1) return generateSlot3_4(slotNo === 5 ? 3 : 4);
  if (levelId === 2) return generateTargetQuestion(1, 7);
  if (levelId === 3) return generateTargetQuestion(slotNo === 5 ? 1 : 2, 7);
  if (levelId === 4) return generateTargetQuestion(slotNo === 5 ? 2 : 3, 7);
  if (levelId === 5) return generateTargetQuestion(slotNo === 5 ? 3 : 4, 7);
  return generateTargetQuestion(slotNo === 5 ? 4 : 5, 7);
}

function generateTargetQuestion(levelId: number, _qIndex: number): RawUnit622Question {
  switch (levelId) {
    // ① (소수 한 자리) ÷ (소수 한 자리)
    case 1: {
      for (let tries = 0; tries < 50; tries++) {
        const d = randInt(2, 18);
        const q = randInt(3, 12);
        const dividend = d * q;
        if (d % 10 !== 0 && dividend % 10 !== 0) {
          return {
            q: `${formatScaledDecimal(dividend, 1)} ÷ ${formatScaledDecimal(d, 1)} =`,
            ansStr: String(q),
          };
        }
      }
      return { q: '4.8 ÷ 0.6 =', ansStr: '8' };
    }

    // ② (소수 두 자리) ÷ (소수 두 자리)
    case 2: {
      for (let tries = 0; tries < 50; tries++) {
        const d = randInt(12, 48);
        const q = randInt(3, 15);
        const dividend = d * q;
        if (d % 10 !== 0 && dividend % 10 !== 0) {
          return {
            q: `${formatScaledDecimal(dividend, 2)} ÷ ${formatScaledDecimal(d, 2)} =`,
            ansStr: String(q),
          };
        }
      }
      return { q: '1.44 ÷ 0.12 =', ansStr: '12' };
    }

    // ③ 자릿수가 다른 (소수) ÷ (소수)
    case 3: {
      if (Math.random() < 0.5) {
        // (소수 한 자리) ÷ (소수 두 자리) -> 10의 배수 몫
        const pool: readonly [number, number, number][] = [
          [45, 15, 30], [36, 12, 30], [64, 16, 40], [72, 18, 40],
          [75, 25, 30], [48, 12, 40], [84, 14, 60], [56, 14, 40],
          [96, 24, 40], [63, 21, 30], [54, 18, 30], [42, 14, 30],
        ];
        const [a1, b2, q] = pick(pool);
        return {
          q: `${formatScaledDecimal(a1, 1)} ÷ ${formatScaledDecimal(b2, 2)} =`,
          ansStr: String(q),
        };
      }
      // (소수 두 자리) ÷ (소수 한 자리) -> 소수 한 자리 몫
      for (let tries = 0; tries < 50; tries++) {
        const d1 = randInt(3, 18);
        const q1 = randInt(12, 58);
        const dividend2 = d1 * q1;
        if (d1 % 10 !== 0 && q1 % 10 !== 0 && dividend2 % 10 !== 0) {
          return {
            q: `${formatScaledDecimal(dividend2, 2)} ÷ ${formatScaledDecimal(d1, 1)} =`,
            ansStr: formatScaledDecimal(q1, 1),
          };
        }
      }
      return { q: '6.24 ÷ 1.2 =', ansStr: '5.2' };
    }

    // ④ (자연수) ÷ (소수)
    case 4: {
      const pool: readonly [number, string, string][] = [
        [6, '0.4', '15'], [9, '1.5', '6'], [8, '0.5', '16'], [12, '0.8', '15'],
        [7, '0.25', '28'], [9, '0.75', '12'], [14, '0.35', '40'], [15, '1.2', '12.5'],
        [6, '1.2', '5'], [18, '1.5', '12'], [10, '0.4', '25'], [14, '0.7', '20'],
        [15, '0.6', '25'], [21, '1.4', '15'], [12, '1.5', '8'], [16, '0.8', '20'],
      ];
      const [nat, divStr, ans] = pick(pool);
      return {
        q: `${nat} ÷ ${divStr} =`,
        ansStr: ans,
      };
    }

    // ⑤ 몫이 소수인 (소수) ÷ (소수)
    case 5: {
      for (let tries = 0; tries < 50; tries++) {
        const d1 = randInt(4, 19);
        const q1 = randInt(11, 49);
        const dividend2 = d1 * q1;
        if (d1 % 10 !== 0 && q1 % 10 !== 0 && dividend2 % 10 !== 0) {
          return {
            q: `${formatScaledDecimal(dividend2, 2)} ÷ ${formatScaledDecimal(d1, 1)} =`,
            ansStr: formatScaledDecimal(q1, 1),
          };
        }
      }
      return { q: '4.32 ÷ 1.2 =', ansStr: '3.6' };
    }

    // ⑥ 몫을 반올림하여 나타내기 (소수 첫째 자리까지)
    case 6: {
      for (let tries = 0; tries < 60; tries++) {
        const d = pick([3, 6, 7, 9, 11, 13, 14, 17]);
        const a = randInt(13, 68);
        if (a % 10 === 0 || d % 10 === 0 || a % d === 0) continue;
        const val = a / d;
        const hundredthsDigit = Math.floor(val * 100) % 10;
        if (hundredthsDigit === 5) continue; // 모호한 경계 회피
        return {
          q: `소수 첫째 자리까지 반올림\n${formatScaledDecimal(a, 1)} ÷ ${formatScaledDecimal(d, 1)} =`,
          ansStr: val.toFixed(1),
        };
      }
      return {
        q: `소수 첫째 자리까지 반올림\n3.4 ÷ 0.7 =`,
        ansStr: '4.9',
      };
    }

    default:
      return { q: '4.8 ÷ 0.6 =', ansStr: '8' };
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
    stageTitle = '같은 자릿수·자연수 ÷ 소수 집중';
    subPool = [1, 2, 4, 1, 2, 4, 2, 4, 1];
  } else if (levelId === 8) {
    stageTitle = '다른 자릿수·소수 몫 집중';
    subPool = [3, 5, 6, 3, 5, 3, 5, 6, 5];
  } else {
    stageTitle = '2단원 소수 나눗셈 총괄';
    subPool = [1, 2, 3, 4, 5, 6, 3, 5, 6];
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
      stageSubtitle: Unit_6_2_2_Data.levels.find(l => l.id === lvl)?.title || '2단원 종합',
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

export function generateUnit_6_2_2_Problems(targetIdOrNumber: string | number): Problem[] {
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
    problems.push({
      id: i,
      stage: 2 as ProblemStage,
      stageName: '② 6-1 선수',
      stageSubtitle: '(소수)÷(자연수) 예열',
      stageColor: 'sky',
      type: 'division',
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
    problems.push({
      id: i,
      stage: 3 as ProblemStage,
      stageName: '③ 누적 복습',
      stageSubtitle: levelId <= 1 ? '(소수)÷(자연수) 복습' : '직전 (소수)÷(소수) 누적',
      stageColor: 'indigo',
      type: 'division',
      format: 'horizontal',
      horizontalExpr: raw.q,
      displayStr: raw.q,
      answerStr: raw.ansStr,
    });
  }

  const currentLevel = Unit_6_2_2_Data.levels.find(l => l.id === levelId);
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
