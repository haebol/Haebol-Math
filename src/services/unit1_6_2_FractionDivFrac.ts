/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { gwaWa } from '../utils/koreanJosa';
import { formatSimplifiedFraction } from './unit2_5_2_FractionMul';

/* ==========================================================================
   해볼누적연산 | 6학년 2학기 1단원 [분수의 나눗셈 — (분수)÷(분수)] 독립 모듈
   - 모든 정답은 기약분수 + 자연수/대분수로 자동 정규화
   - 1~6단계 (기본 10문항, 2×5 그리드):
     * [1~2번] 선수학습: 6-1 (분수)÷(자연수) / 가분수 변환
     * [3~4번] 선수학습: 5-2 분수의 곱셈 (역수 곱셈 감각)
     * [5~6번] 누적복습: 직전 단계 (분수)÷(분수) 누적
     * [7~10번] 오늘목표: 1단원 (분수)÷(분수)
   - 7~9단계 (종합 9문항, 3×3 그리드):
     * ⑦ [종합] 진분수·자연수 ÷ 분수 집중
     * ⑧ [종합] 대분수 ÷ 분수 집중
     * ⑨ [종합] 1단원 분수의 나눗셈 총괄
   ========================================================================== */

export const Unit_6_2_1_Data = {
  unitId: '6-2-1',
  unitTitle: '1. 분수의 나눗셈',
  levels: [
    { id: 1, title: '① 분모가 같은 (분수) ÷ (분수) (자연수 몫)', isComp: false },
    { id: 2, title: '② 분모가 같은 (분수) ÷ (분수) (분수 몫)', isComp: false },
    { id: 3, title: '③ 분모가 다른 (진분수) ÷ (진분수)', isComp: false },
    { id: 4, title: '④ (자연수) ÷ (분수)', isComp: false },
    { id: 5, title: '⑤ (대분수) ÷ (진분수)', isComp: false },
    { id: 6, title: '⑥ (대분수) ÷ (대분수)', isComp: false },
    { id: 7, title: '⑦ [종합] 진분수 · 자연수 ÷ 분수', isComp: true },
    { id: 8, title: '⑧ [종합] 대분수 ÷ 분수', isComp: true },
    { id: 9, title: '⑨ [종합] 1단원 분수의 나눗셈', isComp: true },
  ],
};

export const UNIT_6_2_1_STEPS: TargetAnalysis[] = Unit_6_2_1_Data.levels.map((lvl) => ({
  id: `unit_6_2_1_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 6201,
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
  prerequisiteDescription: '6-1 (분수)÷(자연수)(1~2번), 분수 곱셈(3~4번), 직전 (분수)÷(분수) 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_6_2_1_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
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

function fmtMixed(whole: number, num: number, den: number): string {
  return `${whole}${gwaWa(whole)} ${num}/${den}`;
}

const PROPER_FRACS: readonly [number, number][] = [
  [1, 2], [1, 3], [2, 3], [1, 4], [3, 4],
  [2, 5], [3, 5], [4, 5], [1, 6], [5, 6],
  [2, 7], [3, 7], [4, 7], [3, 8], [5, 8],
  [4, 9], [5, 9],
];

interface RawUnit621Question {
  q: string;
  ansStr: string;
  type: 'division' | 'multiplication';
}

function generateSlot1_2(slotNo: number): RawUnit621Question {
  const [n, d] = pick(PROPER_FRACS.slice(0, 12));
  if (slotNo === 1) {
    const nat = randInt(2, 5);
    return {
      q: `${n}/${d} ÷ ${nat} =`,
      ansStr: formatSimplifiedFraction(n, d * nat),
      type: 'division',
    };
  }
  const w = randInt(1, 3);
  return {
    q: `가분수로 바꾸기\n${fmtMixed(w, n, d)} =`,
    ansStr: `${w * d + n}/${d}`,
    type: 'multiplication',
  };
}

function generateSlot3_4(slotNo: number, levelId: number): RawUnit621Question {
  // 1~2차시(분자끼리 나누기·통분 도입): 자연수 나눗셈→분수 표현(a÷b=a/b) & 두 분수 통분
  if (levelId <= 2) {
    if (slotNo === 3) {
      const pairs: readonly [number, number][] = [
        [2, 5],
        [3, 4],
        [3, 5],
        [4, 7],
        [5, 6],
        [5, 8],
        [7, 9],
      ];
      const [a, b] = pick(pairs);
      return {
        q: `분수로 나타내기\n${a} ÷ ${b} =`,
        ansStr: `${a}/${b}`,
        type: 'division',
      };
    }
    const [d1, d2, common] = pick([
      [2, 3, 6],
      [3, 4, 12],
      [4, 6, 12],
      [3, 5, 15],
      [4, 5, 20],
      [6, 8, 24],
    ] as const);
    const n1 = randInt(1, d1 - 1);
    const n2 = randInt(1, d2 - 1);
    return {
      q: `${n1}/${d1}, ${n2}/${d2} → [  ]/${common}, [  ]/${common}`,
      ansStr: `${(n1 * common) / d1}, ${(n2 * common) / d2}`,
      type: 'division',
    };
  }

  const [n1, d1] = pick(PROPER_FRACS.slice(0, 12));
  const [n2, d2] = pick(PROPER_FRACS.slice(0, 12));
  return {
    q: `${n1}/${d1} × ${d2}/${n2} =`,
    ansStr: formatSimplifiedFraction(n1 * d2, d1 * n2),
    type: 'multiplication',
  };
}

function generateSlot5_6(slotNo: number, levelId: number): RawUnit621Question {
  if (levelId <= 1) return generateSlot3_4(slotNo === 5 ? 3 : 4, levelId);
  if (levelId === 2) return generateTargetQuestion(1, 7);
  if (levelId === 3) return generateTargetQuestion(slotNo === 5 ? 1 : 2, 7);
  if (levelId === 4) return generateTargetQuestion(slotNo === 5 ? 2 : 3, 7);
  if (levelId === 5) return generateTargetQuestion(slotNo === 5 ? 3 : 4, 7);
  return generateTargetQuestion(slotNo === 5 ? 4 : 5, 7);
}

function generateTargetQuestion(levelId: number, _qIndex: number): RawUnit621Question {
  switch (levelId) {
    // ① 분모가 같은 (분수) ÷ (분수) — 자연수 몫
    case 1: {
      const den = pick([5, 6, 7, 8, 9, 10, 11, 12]);
      const n2 = pick([1, 2, 3]);
      const maxQ = Math.floor((den - 1) / n2);
      const q = randInt(2, Math.max(2, maxQ));
      const n1 = Math.min(den - 1, n2 * q);
      const actualN2 = n1 % n2 === 0 ? n2 : 1;
      return {
        q: `${n1}/${den} ÷ ${actualN2}/${den} =`,
        ansStr: formatSimplifiedFraction(n1, actualN2),
        type: 'division',
      };
    }

    // ② 분모가 같은 (분수) ÷ (분수) — 분수 몫
    case 2: {
      for (let tries = 0; tries < 40; tries++) {
        const den = pick([5, 6, 7, 8, 9, 10, 11]);
        const n1 = randInt(2, den - 1);
        const n2 = randInt(2, den - 1);
        if (n1 !== n2 && n1 % n2 !== 0) {
          return {
            q: `${n1}/${den} ÷ ${n2}/${den} =`,
            ansStr: formatSimplifiedFraction(n1, n2),
            type: 'division',
          };
        }
      }
      return { q: '5/8 ÷ 3/8 =', ansStr: '1과 2/3', type: 'division' };
    }

    // ③ 분모가 다른 (진분수) ÷ (진분수)
    case 3: {
      for (let tries = 0; tries < 40; tries++) {
        const [n1, d1] = pick(PROPER_FRACS);
        const [n2, d2] = pick(PROPER_FRACS);
        if (d1 !== d2) {
          return {
            q: `${n1}/${d1} ÷ ${n2}/${d2} =`,
            ansStr: formatSimplifiedFraction(n1 * d2, d1 * n2),
            type: 'division',
          };
        }
      }
      return { q: '2/3 ÷ 4/5 =', ansStr: '5/6', type: 'division' };
    }

    // ④ (자연수) ÷ (분수)
    case 4: {
      const nat = randInt(2, 9);
      const [n, d] = pick(PROPER_FRACS.slice(0, 14));
      return {
        q: `${nat} ÷ ${n}/${d} =`,
        ansStr: formatSimplifiedFraction(nat * d, n),
        type: 'division',
      };
    }

    // ⑤ (대분수) ÷ (진분수)
    case 5: {
      const [n1, d1] = pick(PROPER_FRACS.slice(0, 12));
      const [n2, d2] = pick(PROPER_FRACS.slice(0, 12));
      const w1 = randInt(1, 3);
      return {
        q: `${fmtMixed(w1, n1, d1)} ÷ ${n2}/${d2} =`,
        ansStr: formatSimplifiedFraction((w1 * d1 + n1) * d2, d1 * n2),
        type: 'division',
      };
    }

    // ⑥ (대분수) ÷ (대분수)
    case 6: {
      for (let tries = 0; tries < 40; tries++) {
        const [n1, d1] = pick(PROPER_FRACS.slice(0, 10));
        const [n2, d2] = pick(PROPER_FRACS.slice(0, 10));
        const w1 = randInt(1, 3);
        const w2 = randInt(1, 2);
        if (w1 === w2 && n1 === n2 && d1 === d2) continue;
        return {
          q: `${fmtMixed(w1, n1, d1)} ÷ ${fmtMixed(w2, n2, d2)} =`,
          ansStr: formatSimplifiedFraction((w1 * d1 + n1) * d2, d1 * (w2 * d2 + n2)),
          type: 'division',
        };
      }
      return { q: '2과 1/3 ÷ 1과 2/5 =', ansStr: '1과 2/3', type: 'division' };
    }

    default:
      return { q: '2/3 ÷ 4/5 =', ansStr: '5/6', type: 'division' };
  }
}

function generateComprehensive9(levelId: number): Problem[] {
  const problems: Problem[] = [];
  let subPool: number[] = [];
  let stageTitle = '';

  if (levelId === 7) {
    stageTitle = '진분수 · 자연수 ÷ 분수';
    // 1~2열(1,2,4,5,7,8번): (진분수)÷(진분수) / 3열(3,6,9번): (자연수)÷(분수)
    subPool = [3, 3, 4, 3, 3, 4, 3, 3, 4];
  } else if (levelId === 8) {
    stageTitle = '대분수 ÷ 분수';
    // 1~2열(1,2,4,5,7,8번): (대분수)÷(진분수) / 3열(3,6,9번): (대분수)÷(대분수)
    subPool = [5, 5, 6, 5, 5, 6, 5, 5, 6];
  } else {
    stageTitle = '1단원 분수의 나눗셈';
    // 1~2열(1,2,4,5,7,8번): (진분수)÷(진분수) / 3열(3,6,9번): (대분수)÷(대분수)
    subPool = [3, 3, 6, 3, 3, 6, 3, 3, 6];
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

    problems.push({
      id: no,
      stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
      stageName: `[${no}번] ${stageTitle}`,
      stageSubtitle: Unit_6_2_1_Data.levels.find(l => l.id === lvl)?.title || '1단원 종합',
      stageColor: 'amber',
      type: 'division',
      format: 'horizontal',
      displayStr: raw.q,
      questionText: raw.q,
      answerStr: raw.ansStr,
    });
  });

  return problems;
}

export function generateUnit_6_2_1_Problems(targetIdOrNumber: string | number): Problem[] {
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
      stageName: '① 6-1 선수',
      stageSubtitle: i === 1 ? '(분수)÷(자연수) 예열' : '가분수 변환',
      stageColor: 'stone',
      type: raw.type,
      format: 'horizontal',
      displayStr: raw.q,
      questionText: raw.q,
      answerStr: raw.ansStr,
    });
  }

  for (let i = 3; i <= 4; i++) {
    let raw = generateSlot3_4(i, levelId);
    for (let attempt = 0; attempt < 25 && seen.has(raw.q); attempt++) {
      raw = generateSlot3_4(i, levelId);
    }
    seen.add(raw.q);
    problems.push({
      id: i,
      stage: 2 as ProblemStage,
      stageName: levelId <= 2 ? '② 나눗셈 선수' : '② 선수 곱셈',
      stageSubtitle:
        levelId <= 2
          ? i === 3
            ? '자연수 나눗셈 → 분수'
            : '분모 통분 예열'
          : '분수의 곱셈 감각',
      stageColor: 'sky',
      type: raw.type,
      format: 'horizontal',
      displayStr: raw.q,
      questionText: raw.q,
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
      stageSubtitle: levelId <= 1 ? '분수 표현·통분 복습' : '직전 (분수)÷(분수) 누적',
      stageColor: 'indigo',
      type: raw.type,
      format: 'horizontal',
      displayStr: raw.q,
      questionText: raw.q,
      answerStr: raw.ansStr,
    });
  }

  const currentLevel = Unit_6_2_1_Data.levels.find(l => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '분수의 나눗셈';

  for (let i = 7; i <= 10; i++) {
    let raw = generateTargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateTargetQuestion(levelId, i);
    }
    seen.add(raw.q);
    problems.push({
      id: i,
      stage: (i <= 8 ? 4 : 5) as ProblemStage,
      stageName: i <= 8 ? '④ 오늘 분수 나눗셈' : '⑤ 오늘 분수 나눗셈',
      stageSubtitle: currentTitle,
      stageColor: 'emerald',
      type: 'division',
      format: 'horizontal',
      displayStr: raw.q,
      questionText: raw.q,
      answerStr: raw.ansStr,
    });
  }

  return problems;
}
