/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { gwaWa } from '../utils/koreanJosa';
import { gcd } from './unit2_5_1_DivisorsMultiples';
import { formatSimplifiedFraction } from './unit2_5_2_FractionMul';

/* ==========================================================================
   해볼누적연산 | 6학년 1학기 1단원 [분수의 나눗셈 — (분수)÷(자연수)] 독립 모듈
   - 모든 정답은 기약분수 + 자연수/대분수로 자동 정규화
   - 1~5단계 (기본 10문항, 2×5 그리드):
     * [1~2번] 선수학습: 기약분수 약분 / 대분수→가분수 변환
     * [3~4번] 선수학습: 5-2 분수의 곱셈 예열
     * [5~6번] 누적복습: 직전 단계 (분수)÷(자연수) 누적
     * [7~10번] 오늘목표: 1단원 (분수)÷(자연수)
   - 6~8단계 (종합 9문항, 3×3 그리드):
     * ⑥ [종합] 진분수·가분수 ÷ 자연수 집중
     * ⑦ [종합] 대분수 ÷ 자연수 집중
     * ⑧ [종합] 1단원 분수의 나눗셈 총괄
   ========================================================================== */

export const Unit_6_1_1_Data = {
  unitId: '6-1-1',
  unitTitle: '1. 분수의 나눗셈',
  levels: [
    { id: 1, title: '① (자연수) ÷ (자연수)의 몫을 분수로', isComp: false },
    { id: 2, title: '② (진분수) ÷ (자연수) (분자가 나누어떨어짐)', isComp: false },
    { id: 3, title: '③ (진분수) ÷ (자연수) (곱셈으로 바꾸기)', isComp: false },
    { id: 4, title: '④ (가분수) ÷ (자연수)', isComp: false },
    { id: 5, title: '⑤ (대분수) ÷ (자연수)', isComp: false },
    { id: 6, title: '⑥ [종합] 진분수·가분수 ÷ 자연수 집중', isComp: true },
    { id: 7, title: '⑦ [종합] 대분수 ÷ 자연수 집중', isComp: true },
    { id: 8, title: '⑧ [종합] 1단원 분수의 나눗셈 총괄', isComp: true },
  ],
};

export const UNIT_6_1_1_STEPS: TargetAnalysis[] = Unit_6_1_1_Data.levels.map((lvl) => ({
  id: `unit_6_1_1_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 6101,
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^[①-⑧\d.]+\s*/, ''),
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription: '약분·가분수 변환(1~2번), 분수의 곱셈(3~4번), 직전 분수 나눗셈 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_6_1_1_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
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
  [2, 5], [3, 5], [4, 5], [5, 6], [2, 7],
  [3, 7], [4, 7], [3, 8], [5, 8], [4, 9],
];

interface RawUnit611Question {
  q: string;
  ansStr: string;
  type: 'division' | 'multiplication';
}

function generateSlot1_2(slotNo: number): RawUnit611Question {
  if (slotNo === 1) {
    const [n, d] = pick(PROPER_FRACS.slice(0, 10));
    const k = pick([2, 3, 4]);
    return {
      q: `기약분수로 약분하기\n${n * k}/${d * k} =`,
      ansStr: `${n}/${d}`,
      type: 'division',
    };
  }
  const [n, d] = pick(PROPER_FRACS.slice(0, 10));
  const w = randInt(1, 3);
  return {
    q: `가분수로 바꾸기\n${fmtMixed(w, n, d)} =`,
    ansStr: `${w * d + n}/${d}`,
    type: 'multiplication',
  };
}

function generateSlot3_4(slotNo: number): RawUnit611Question {
  const [n, d] = pick(PROPER_FRACS.slice(0, 12));
  const k = randInt(2, 6);
  if (slotNo === 3) {
    return {
      q: `${n}/${d} × 1/${k} =`,
      ansStr: formatSimplifiedFraction(n, d * k),
      type: 'multiplication',
    };
  }
  const [n2, d2] = pick(PROPER_FRACS.slice(0, 10));
  return {
    q: `${n}/${d} × ${n2}/${d2} =`,
    ansStr: formatSimplifiedFraction(n * n2, d * d2),
    type: 'multiplication',
  };
}

function generateSlot5_6(slotNo: number, levelId: number): RawUnit611Question {
  if (levelId <= 1) return generateSlot3_4(slotNo === 5 ? 3 : 4);
  if (levelId === 2) return generateTargetQuestion(1, 7);
  if (levelId === 3) return generateTargetQuestion(slotNo === 5 ? 1 : 2, 7);
  if (levelId === 4) return generateTargetQuestion(slotNo === 5 ? 2 : 3, 7);
  return generateTargetQuestion(slotNo === 5 ? 3 : 4, 7);
}

function generateTargetQuestion(levelId: number, qIndex: number): RawUnit611Question {
  switch (levelId) {
    // ① (자연수) ÷ (자연수)의 몫을 분수로 나타내기
    case 1: {
      if (qIndex === 7 || qIndex === 8) {
        const d = randInt(3, 9);
        const n = randInt(1, d - 1);
        return {
          q: `몫을 분수로 나타내기\n${n} ÷ ${d} =`,
          ansStr: formatSimplifiedFraction(n, d),
          type: 'division',
        };
      }
      const d = randInt(2, 8);
      let n = randInt(d + 1, d * 3 - 1);
      if (n % d === 0) n += 1;
      return {
        q: `몫을 대분수로 나타내기\n${n} ÷ ${d} =`,
        ansStr: formatSimplifiedFraction(n, d),
        type: 'division',
      };
    }

    // ② (진분수) ÷ (자연수) — 분자가 자연수의 배수
    case 2: {
      const nat = pick([2, 3, 4]);
      const q = randInt(1, 3);
      const num = nat * q;
      const den = randInt(num + 1, Math.max(num + 3, 11));
      return {
        q: `${num}/${den} ÷ ${nat} =`,
        ansStr: formatSimplifiedFraction(num, den * nat),
        type: 'division',
      };
    }

    // ③ (진분수) ÷ (자연수) — 분자가 나누어떨어지지 않는 경우
    case 3: {
      for (let tries = 0; tries < 40; tries++) {
        const [n, d] = pick(PROPER_FRACS);
        const nat = randInt(2, 7);
        if (n % nat !== 0) {
          return {
            q: `${n}/${d} ÷ ${nat} =`,
            ansStr: formatSimplifiedFraction(n, d * nat),
            type: 'division',
          };
        }
      }
      return { q: '2/3 ÷ 5 =', ansStr: '2/15', type: 'division' };
    }

    // ④ (가분수) ÷ (자연수)
    case 4: {
      const d = pick([3, 4, 5, 6, 7, 8]);
      let n = randInt(d + 1, d * 2 + 3);
      while (n % d === 0 || gcd(n, d) > 1) {
        n++;
      }
      const nat = randInt(2, 6);
      return {
        q: `${n}/${d} ÷ ${nat} =`,
        ansStr: formatSimplifiedFraction(n, d * nat),
        type: 'division',
      };
    }

    // ⑤ (대분수) ÷ (자연수)
    case 5: {
      const [n, d] = pick(PROPER_FRACS.slice(0, 12));
      const w = randInt(1, 3);
      const nat = randInt(2, 6);
      return {
        q: `${fmtMixed(w, n, d)} ÷ ${nat} =`,
        ansStr: formatSimplifiedFraction(w * d + n, d * nat),
        type: 'division',
      };
    }

    default:
      return { q: '3/4 ÷ 2 =', ansStr: '3/8', type: 'division' };
  }
}

function generateComprehensive9(levelId: number): Problem[] {
  const problems: Problem[] = [];
  let subPool: number[] = [];
  let stageTitle = '';

  if (levelId === 6) {
    stageTitle = '진분수·가분수 ÷ 자연수 집중';
    subPool = [4, 1, 2, 3, 2, 3, 4, 3, 4];
  } else if (levelId === 7) {
    stageTitle = '대분수 ÷ 자연수 집중';
    subPool = [5, 4, 5, 4, 5, 5, 5, 5, 5];
  } else {
    stageTitle = '1단원 분수 나눗셈 총괄';
    subPool = [5, 1, 2, 3, 3, 4, 4, 5, 5];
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
      stageSubtitle: Unit_6_1_1_Data.levels.find(l => l.id === lvl)?.title || '1단원 종합',
      stageColor: 'amber',
      type: raw.type,
      format: 'horizontal',
      displayStr: raw.q,
      questionText: raw.q,
      answerStr: raw.ansStr,
    });
  });

  return problems;
}

export function generateUnit_6_1_1_Problems(targetIdOrNumber: string | number): Problem[] {
  let levelId = 1;
  if (typeof targetIdOrNumber === 'number') {
    levelId = targetIdOrNumber;
  } else {
    const match = targetIdOrNumber.match(/step(\d+)/);
    if (match) levelId = parseInt(match[1], 10);
  }
  if (levelId < 1 || levelId > 8) levelId = 1;

  if (levelId >= 6) return generateComprehensive9(levelId);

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
      stageSubtitle: i === 1 ? '기약분수 약분' : '가분수 변환',
      stageColor: 'stone',
      type: raw.type,
      format: 'horizontal',
      displayStr: raw.q,
      questionText: raw.q,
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
      stageName: '② 5-2 선수',
      stageSubtitle: '분수의 곱셈 예열',
      stageColor: 'sky',
      type: 'multiplication',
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
      stageSubtitle: levelId <= 1 ? '분수 곱셈 복습' : '직전 분수 나눗셈 누적',
      stageColor: 'indigo',
      type: raw.type,
      format: 'horizontal',
      displayStr: raw.q,
      questionText: raw.q,
      answerStr: raw.ansStr,
    });
  }

  const currentLevel = Unit_6_1_1_Data.levels.find(l => l.id === levelId);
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
