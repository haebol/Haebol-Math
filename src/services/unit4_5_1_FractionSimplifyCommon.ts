/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { gwaWa } from '../utils/koreanJosa';
import { gcd, lcm } from './unit2_5_1_DivisorsMultiples';

/* ==========================================================================
   해볼누적연산 | 5학년 1학기 4단원 [약분과 통분] 전용 독립 모듈
   - 1~6단계 (기본 10문항, 2×5 그리드):
     * [1~2번] 선수학습: 2단원 최대공약수·최소공배수 예열
     * [3~4번] 선수학습: 곱셈·나눗셈 / 동치분수 기초
     * [5~6번] 누적복습: 직전 단계 크기가 같은 분수·약분·통분 누적
     * [7~10번] 오늘목표: 4단원 당일 목표
   - 7~9단계 (종합 9문항, 3×3 그리드):
     * ⑦ [종합] 약분·기약분수 집중
     * ⑧ [종합] 통분 집중
     * ⑨ [종합] 4단원 약분과 통분 총괄
   ========================================================================== */

export const Unit_5_1_4_Data = {
  unitId: '5-1-4',
  unitTitle: '4. 약분과 통분',
  levels: [
    { id: 1, title: '① 크기가 같은 분수 (곱셈)', isComp: false },
    { id: 2, title: '② 크기가 같은 분수 (나눗셈)', isComp: false },
    { id: 3, title: '③ 약분하기와 기약분수', isComp: false },
    { id: 4, title: '④ 통분하기 (분모의 곱)', isComp: false },
    { id: 5, title: '⑤ 통분하기 (최소공배수)', isComp: false },
    { id: 6, title: '⑥ 분수의 크기 비교 (이분모·소수)', isComp: false },
    { id: 7, title: '⑦ [종합] 약분·기약분수 집중', isComp: true },
    { id: 8, title: '⑧ [종합] 통분 집중', isComp: true },
    { id: 9, title: '⑨ [종합] 4단원 약분과 통분 총괄', isComp: true },
  ],
};

export const UNIT_5_1_4_STEPS: TargetAnalysis[] = Unit_5_1_4_Data.levels.map((lvl) => ({
  id: `unit_5_1_4_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 5104,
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
  prerequisiteDescription: '최대공약수·최소공배수(1~2번), 크기가 같은 분수·약분 누적(3~6번)',
  prerequisiteRule: {
    stage4Type: `unit_5_1_4_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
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

// 기약분수 기본 풀
const BASE_IRREDUCIBLE: readonly [number, number][] = [
  [1, 2], [1, 3], [2, 3], [1, 4], [3, 4],
  [1, 5], [2, 5], [3, 5], [4, 5], [1, 6],
  [5, 6], [2, 7], [3, 7], [4, 7], [3, 8],
  [5, 8], [2, 9], [4, 9],
];

// 서로소 분모 쌍 (분모의 곱으로 통분)
const COPRIME_DENOM_PAIRS: readonly [number, number][] = [
  [2, 3], [2, 5], [2, 7], [3, 4], [3, 5],
  [3, 7], [3, 8], [4, 5], [4, 7], [4, 9],
  [5, 6], [5, 7],
];

// 공약수가 있는 분모 쌍 (최소공배수로 통분)
const COMMON_DENOM_PAIRS: readonly [number, number][] = [
  [4, 6], [4, 10], [6, 8], [6, 9], [6, 10],
  [6, 15], [8, 12], [9, 12], [10, 15], [12, 16],
  [12, 18], [4, 8], [3, 6], [5, 10], [6, 12],
];

interface RawUnit514Question {
  q: string;
  ansStr: string;
  type: 'multiplication' | 'division';
}

function pickProperNumerator(den: number): number {
  const candidates: number[] = [];
  for (let n = 1; n < den; n++) {
    if (gcd(n, den) === 1) candidates.push(n);
  }
  return pick(candidates);
}

function generateSlot1_2(slotNo: number): RawUnit514Question {
  if (slotNo === 1) {
    const [a, b] = pick([[8, 12], [12, 18], [15, 20], [16, 24], [18, 27], [14, 21], [20, 30]] as const);
    return {
      q: `${a}${gwaWa(a)} ${b}의 최대공약수를 구하세요.`,
      ansStr: String(gcd(a, b)),
      type: 'division',
    };
  }
  const [a, b] = pick([[4, 6], [6, 8], [6, 9], [8, 12], [4, 10], [6, 10], [9, 12]] as const);
  return {
    q: `${a}${gwaWa(a)} ${b}의 최소공배수를 구하세요.`,
    ansStr: String(lcm(a, b)),
    type: 'multiplication',
  };
}

function generateSlot3_4(slotNo: number): RawUnit514Question {
  const [n, d] = pick(BASE_IRREDUCIBLE.slice(0, 11));
  const k = randInt(2, 5);
  if (slotNo === 3) {
    return {
      q: `${n}/${d} = [  ]/${d * k}`,
      ansStr: String(n * k),
      type: 'multiplication',
    };
  }
  return {
    q: `${n * k}/${d * k} = [  ]/${d}`,
    ansStr: String(n),
    type: 'division',
  };
}

function generateSlot5_6(slotNo: number, levelId: number): RawUnit514Question {
  if (levelId <= 3) {
    return generateSlot3_4(slotNo === 5 ? 3 : 4);
  }
  if (slotNo === 5) {
    const [n, d] = pick(BASE_IRREDUCIBLE);
    const k = pick([2, 3, 4, 5]);
    return {
      q: `기약분수로 약분하기\n${n * k}/${d * k} =`,
      ansStr: `${n}/${d}`,
      type: 'division',
    };
  }
  const [d1, d2] = pick(COPRIME_DENOM_PAIRS.slice(0, 8));
  const n1 = pickProperNumerator(d1);
  const n2 = pickProperNumerator(d2);
  const common = d1 * d2;
  return {
    q: `${n1}/${d1}, ${n2}/${d2}를 통분하면 [  ]/${common}, [  ]/${common}`,
    ansStr: `${n1 * d2}, ${n2 * d1}`,
    type: 'multiplication',
  };
}

function generateTargetQuestion(levelId: number, qIndex: number): RawUnit514Question {
  switch (levelId) {
    // ① 크기가 같은 분수 만들기 (곱셈)
    case 1: {
      const [n, d] = pick(BASE_IRREDUCIBLE);
      const k = randInt(2, 6);
      return {
        q: `${n}/${d} = [  ]/${d * k}`,
        ansStr: String(n * k),
        type: 'multiplication',
      };
    }

    // ② 크기가 같은 분수 만들기 (나눗셈)
    case 2: {
      const [n, d] = pick(BASE_IRREDUCIBLE);
      const k = randInt(2, 6);
      return {
        q: `${n * k}/${d * k} = [  ]/${d}`,
        ansStr: String(n),
        type: 'division',
      };
    }

    // ③ 약분하기와 기약분수
    case 3: {
      const [n, d] = pick(BASE_IRREDUCIBLE);
      const k = pick([2, 3, 4, 5, 6]);
      return {
        q: `기약분수로 약분하기\n${n * k}/${d * k} =`,
        ansStr: `${n}/${d}`,
        type: 'division',
      };
    }

    // ④ 통분하기 (분모의 곱)
    case 4: {
      const [d1, d2] = pick(COPRIME_DENOM_PAIRS);
      const n1 = pickProperNumerator(d1);
      const n2 = pickProperNumerator(d2);
      const common = d1 * d2;
      if (qIndex === 7 || qIndex === 8) {
        return {
          q: `${n1}/${d1}, ${n2}/${d2} → [  ]/${common}, [  ]/${common}`,
          ansStr: `${n1 * d2}, ${n2 * d1}`,
          type: 'multiplication',
        };
      }
      return {
        q: `분모의 곱으로 통분하기\n${n1}/${d1}, ${n2}/${d2} =`,
        ansStr: `${n1 * d2}/${common}, ${n2 * d1}/${common}`,
        type: 'multiplication',
      };
    }

    // ⑤ 통분하기 (최소공배수)
    case 5: {
      const [d1, d2] = pick(COMMON_DENOM_PAIRS);
      const n1 = pickProperNumerator(d1);
      const n2 = pickProperNumerator(d2);
      const common = lcm(d1, d2);
      const m1 = common / d1;
      const m2 = common / d2;
      if (qIndex === 7 || qIndex === 8) {
        return {
          q: `${n1}/${d1}, ${n2}/${d2} → [  ]/${common}, [  ]/${common}`,
          ansStr: `${n1 * m1}, ${n2 * m2}`,
          type: 'multiplication',
        };
      }
      return {
        q: `최소공배수로 통분하기\n${n1}/${d1}, ${n2}/${d2} =`,
        ansStr: `${n1 * m1}/${common}, ${n2 * m2}/${common}`,
        type: 'multiplication',
      };
    }

    // ⑥ 분수의 크기 비교 (이분모 · 분수와 소수)
    case 6: {
      if (qIndex === 10) {
        // 분수와 소수 크기 비교
        const pool: readonly [string, number, string, number][] = [
          ['1/2', 0.5, '0.4', 0.4],
          ['3/5', 0.6, '0.7', 0.7],
          ['3/4', 0.75, '0.7', 0.7],
          ['2/5', 0.4, '0.45', 0.45],
          ['4/5', 0.8, '0.75', 0.75],
          ['1/4', 0.25, '0.3', 0.3],
          ['7/10', 0.7, '0.68', 0.68],
          ['3/4', 0.75, '0.8', 0.8],
        ];
        const [fracStr, fracVal, decStr, decVal] = pick(pool);
        const sym = fracVal > decVal ? '>' : fracVal < decVal ? '<' : '=';
        return {
          q: `${fracStr} ○ ${decStr}`,
          ansStr: sym,
          type: 'division',
        };
      }
      const [d1, d2] = pick([...COPRIME_DENOM_PAIRS.slice(0, 8), ...COMMON_DENOM_PAIRS.slice(0, 7)]);
      const n1 = pickProperNumerator(d1);
      let n2 = pickProperNumerator(d2);
      if (n1 * d2 === n2 * d1) {
        n2 = n2 < d2 - 1 ? n2 + 1 : Math.max(1, n2 - 1);
      }
      const sym = n1 * d2 > n2 * d1 ? '>' : n1 * d2 < n2 * d1 ? '<' : '=';
      return {
        q: `${n1}/${d1} ○ ${n2}/${d2}`,
        ansStr: sym,
        type: 'division',
      };
    }

    default:
      return {
        q: `기약분수로 약분하기\n6/8 =`,
        ansStr: '3/4',
        type: 'division',
      };
  }
}

function generateComprehensive9(levelId: number): Problem[] {
  const problems: Problem[] = [];
  let subPool: number[] = [];
  let stageTitle = '';

  if (levelId === 7) {
    stageTitle = '약분·기약분수 집중';
    subPool = [1, 2, 3, 2, 3, 3, 3, 3, 3];
  } else if (levelId === 8) {
    stageTitle = '통분 집중';
    subPool = [4, 5, 4, 5, 5, 4, 5, 6, 6];
  } else {
    stageTitle = '4단원 총괄';
    subPool = [1, 2, 3, 3, 4, 5, 5, 6, 6];
  }

  const seen = new Set<string>();
  subPool.forEach((lvl, idx) => {
    const no = idx + 1;
    const qIdx = lvl === 6 && no === 9 ? 10 : ((no - 1) % 4) + 7;
    let raw = generateTargetQuestion(lvl, qIdx);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateTargetQuestion(lvl, qIdx);
    }
    seen.add(raw.q);

    problems.push({
      id: no,
      stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
      stageName: `[${no}번] ${stageTitle}`,
      stageSubtitle: Unit_5_1_4_Data.levels.find(l => l.id === lvl)?.title || '4단원 종합',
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

export function generateUnit_5_1_4_Problems(targetIdOrNumber: string | number): Problem[] {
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
      stageName: '① 2단원 선수',
      stageSubtitle: i === 1 ? '최대공약수 예열' : '최소공배수 예열',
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
      stageName: '② 선수 분수',
      stageSubtitle: i === 3 ? '곱셈으로 같은 분수' : '나눗셈으로 같은 분수',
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
      stageSubtitle: levelId <= 3 ? '크기가 같은 분수 복습' : '기약분수·통분 누적',
      stageColor: 'indigo',
      type: raw.type,
      format: 'horizontal',
      displayStr: raw.q,
      questionText: raw.q,
      answerStr: raw.ansStr,
    });
  }

  const currentLevel = Unit_5_1_4_Data.levels.find(l => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '약분과 통분';

  for (let i = 7; i <= 10; i++) {
    let raw = generateTargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateTargetQuestion(levelId, i);
    }
    seen.add(raw.q);
    problems.push({
      id: i,
      stage: (i <= 8 ? 4 : 5) as ProblemStage,
      stageName: i <= 8 ? '④ 오늘 약분·통분' : '⑤ 오늘 약분·통분',
      stageSubtitle: currentTitle,
      stageColor: 'emerald',
      type: raw.type,
      format: 'horizontal',
      displayStr: raw.q,
      questionText: raw.q,
      answerStr: raw.ansStr,
    });
  }

  return problems;
}
