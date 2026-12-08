/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { gwaWa } from '../utils/koreanJosa';
import { gcd, lcm } from './unit2_5_1_DivisorsMultiples';

/* ==========================================================================
   해볼누적연산 | 5학년 1학기 5단원 [분수의 덧셈과 뺄셈 (이분모)] 전용 독립 모듈
   - 모든 정답은 기약분수 + 대분수(가분수일 경우)로 자동 정규화
   - 1~8단계 (기본 10문항, 2×5 그리드):
     * [1~2번] 선수학습: 4단원 기약분수 약분 / 크기가 같은 분수
     * [3~4번] 선수학습: 4-2 동분모 분수 덧셈·뺄셈 예열
     * [5~6번] 누적복습: 직전 단계 통분·이분모 덧셈 누적
     * [7~10번] 오늘목표: 5단원 이분모 분수 덧셈·뺄셈
   - 9~11단계 (종합 9문항, 3×3 그리드):
     * ⑨ [종합] 이분모 덧셈 집중
     * ⑩ [종합] 이분모 뺄셈 집중
     * ⑪ [종합] 5단원 이분모 덧셈·뺄셈 총괄
   ========================================================================== */

export const Unit_5_1_5_Data = {
  unitId: '5-1-5',
  unitTitle: '5. 분수의 덧셈과 뺄셈',
  levels: [
    { id: 1, title: '① 진분수의 덧셈 (합이 1 미만)', isComp: false },
    { id: 2, title: '② 진분수의 덧셈 (받아올림 · 대분수)', isComp: false },
    { id: 3, title: '③ 대분수의 덧셈 (받아올림 없음)', isComp: false },
    { id: 4, title: '④ 대분수의 덧셈 (받아올림 있음)', isComp: false },
    { id: 5, title: '⑤ 진분수의 뺄셈', isComp: false },
    { id: 6, title: '⑥ 대분수의 뺄셈 (받아내림 없음)', isComp: false },
    { id: 7, title: '⑦ 대분수의 뺄셈 (받아내림 있음)', isComp: false },
    { id: 8, title: '⑧ 자연수와 분수의 뺄셈 · 세 분수', isComp: false },
    { id: 9, title: '⑨ [종합] 이분모 덧셈 집중', isComp: true },
    { id: 10, title: '⑩ [종합] 이분모 뺄셈 집중', isComp: true },
    { id: 11, title: '⑪ [종합] 5단원 분수 덧셈·뺄셈 총괄', isComp: true },
  ],
};

export const UNIT_5_1_5_STEPS: TargetAnalysis[] = Unit_5_1_5_Data.levels.map((lvl) => ({
  id: `unit_5_1_5_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 5105,
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^[①-⑪\d.]+\s*/, ''),
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription: '약분·통분 예열(1~2번), 동분모 분수(3~4번), 직전 이분모 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_5_1_5_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: lvl.id >= 5,
  },
}));

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function fmtMixed(whole: number, num: number, den: number): string {
  if (num === 0) return String(whole);
  if (whole === 0) return `${num}/${den}`;
  return `${whole}${gwaWa(whole)} ${num}/${den}`;
}

/**
 * 임의의 분수 (num / den)를 약분 후 자연수 또는 기약 대분수 문자열로 변환
 */
function formatSimplifiedAnswer(num: number, den: number): string {
  if (num === 0) return '0';
  const g = gcd(num, den);
  const sn = num / g;
  const sd = den / g;
  if (sn % sd === 0) return String(sn / sd);
  if (sn > sd) {
    const w = Math.floor(sn / sd);
    const r = sn % sd;
    return fmtMixed(w, r, sd);
  }
  return `${sn}/${sd}`;
}

// 초등 5-1 교과서 범위 이분모 쌍 (공통분모 ≤ 36)
const HETERO_DENOM_PAIRS: readonly [number, number][] = [
  [2, 3], [2, 5], [2, 7], [3, 4], [3, 5], [3, 6], [3, 8],
  [4, 5], [4, 6], [4, 8], [4, 10], [5, 6], [5, 10],
  [6, 8], [6, 9], [6, 10], [8, 12], [9, 12],
];

function pickProperCoprimeNum(den: number): number {
  const cands: number[] = [];
  for (let n = 1; n < den; n++) {
    if (gcd(n, den) === 1) cands.push(n);
  }
  return pick(cands);
}

interface RawUnit515Question {
  q: string;
  ansStr: string;
  type: 'addition' | 'subtraction';
}

function generateSlot1_2(slotNo: number): RawUnit515Question {
  if (slotNo === 1) {
    const base = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [5, 6]] as const);
    const k = pick([2, 3, 4]);
    return {
      q: `기약분수로 약분하기\n${base[0] * k}/${base[1] * k} =`,
      ansStr: `${base[0]}/${base[1]}`,
      type: 'addition',
    };
  }
  const base = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]] as const);
  const k = pick([2, 3, 4]);
  return {
    q: `${base[0]}/${base[1]} = [  ]/${base[1] * k}`,
    ansStr: String(base[0] * k),
    type: 'addition',
  };
}

function generateSlot3_4(slotNo: number, levelId: number): RawUnit515Question {
  // 5~7차시(대분수 덧셈·받아내림 뺄셈): 최소공배수 + 대분수 1 받아내림 핀포인트 예열
  if (levelId >= 5) {
    if (slotNo === 3) {
      const [a, b] = pick([
        [4, 6],
        [6, 8],
        [6, 9],
        [4, 10],
        [6, 10],
        [8, 12],
        [9, 12],
      ] as const);
      return {
        q: `${a}${gwaWa(a)} ${b}의 최소공배수는 [   ]`,
        ansStr: String(lcm(a, b)),
        type: 'addition',
      };
    }
    const d = pick([4, 5, 6, 8, 9, 10, 12]);
    const w = randInt(2, 5);
    const n = randInt(1, d - 2);
    return {
      q: `${fmtMixed(w, n, d)} = ${w - 1}${gwaWa(w - 1)} [  ]/${d}`,
      ansStr: String(d + n),
      type: 'subtraction',
    };
  }

  const d = pick([5, 6, 7, 8, 9, 10]);
  if (slotNo === 3) {
    const n1 = randInt(1, Math.floor(d / 2));
    const n2 = randInt(1, d - n1 - 1);
    return {
      q: `${n1}/${d} + ${n2}/${d} =`,
      ansStr: formatSimplifiedAnswer(n1 + n2, d),
      type: 'addition',
    };
  }
  const n1 = randInt(Math.ceil(d / 2), d - 1);
  const n2 = randInt(1, n1 - 1);
  return {
    q: `${n1}/${d} − ${n2}/${d} =`,
    ansStr: formatSimplifiedAnswer(n1 - n2, d),
    type: 'subtraction',
  };
}

function generateSlot5_6(slotNo: number, levelId: number): RawUnit515Question {
  if (levelId <= 2) {
    const [d1, d2] = pick([[2, 3], [3, 4], [4, 6], [6, 8], [3, 5], [4, 5]] as const);
    const n1 = pickProperCoprimeNum(d1);
    const n2 = pickProperCoprimeNum(d2);
    const common = lcm(d1, d2);
    return {
      q: `${n1}/${d1}, ${n2}/${d2} → [  ]/${common}, [  ]/${common}`,
      ansStr: `${(n1 * common) / d1}, ${(n2 * common) / d2}`,
      type: 'addition',
    };
  }
  if (levelId <= 4) {
    return generateTargetQuestion(slotNo === 5 ? 1 : 2, 7);
  }
  if (levelId <= 6) {
    return generateTargetQuestion(slotNo === 5 ? 2 : 3, 7);
  }
  return generateTargetQuestion(slotNo === 5 ? 5 : 6, 7);
}

function generateTargetQuestion(levelId: number, qIndex: number): RawUnit515Question {
  switch (levelId) {
    // ① 진분수의 덧셈 (합 < 1)
    case 1: {
      for (let tries = 0; tries < 60; tries++) {
        const [d1, d2] = pick(HETERO_DENOM_PAIRS);
        const n1 = pickProperCoprimeNum(d1);
        const n2 = pickProperCoprimeNum(d2);
        const common = lcm(d1, d2);
        const sumN = (n1 * common) / d1 + (n2 * common) / d2;
        if (sumN < common) {
          return {
            q: `${n1}/${d1} + ${n2}/${d2} =`,
            ansStr: formatSimplifiedAnswer(sumN, common),
            type: 'addition',
          };
        }
      }
      return { q: '1/2 + 1/3 =', ansStr: '5/6', type: 'addition' };
    }

    // ② 진분수의 덧셈 (합 > 1, 대분수 변환)
    case 2: {
      for (let tries = 0; tries < 60; tries++) {
        const [d1, d2] = pick(HETERO_DENOM_PAIRS);
        const n1 = pickProperCoprimeNum(d1);
        const n2 = pickProperCoprimeNum(d2);
        const common = lcm(d1, d2);
        const sumN = (n1 * common) / d1 + (n2 * common) / d2;
        if (sumN > common) {
          return {
            q: `${n1}/${d1} + ${n2}/${d2} =`,
            ansStr: formatSimplifiedAnswer(sumN, common),
            type: 'addition',
          };
        }
      }
      return { q: '2/3 + 3/4 =', ansStr: '1과 5/12', type: 'addition' };
    }

    // ③ 대분수의 덧셈 (받아올림 없음)
    case 3: {
      for (let tries = 0; tries < 60; tries++) {
        const [d1, d2] = pick(HETERO_DENOM_PAIRS);
        const n1 = pickProperCoprimeNum(d1);
        const n2 = pickProperCoprimeNum(d2);
        const common = lcm(d1, d2);
        const sumN = (n1 * common) / d1 + (n2 * common) / d2;
        if (sumN < common) {
          const w1 = randInt(1, 3);
          const w2 = randInt(1, 3);
          const totalN = (w1 + w2) * common + sumN;
          return {
            q: `${fmtMixed(w1, n1, d1)} + ${fmtMixed(w2, n2, d2)} =`,
            ansStr: formatSimplifiedAnswer(totalN, common),
            type: 'addition',
          };
        }
      }
      return { q: '1과 1/2 + 2와 1/3 =', ansStr: '3과 5/6', type: 'addition' };
    }

    // ④ 대분수의 덧셈 (받아올림 있음)
    case 4: {
      for (let tries = 0; tries < 60; tries++) {
        const [d1, d2] = pick(HETERO_DENOM_PAIRS);
        const n1 = pickProperCoprimeNum(d1);
        const n2 = pickProperCoprimeNum(d2);
        const common = lcm(d1, d2);
        const sumN = (n1 * common) / d1 + (n2 * common) / d2;
        if (sumN > common) {
          const w1 = randInt(1, 3);
          const w2 = randInt(1, 3);
          const totalN = (w1 + w2) * common + sumN;
          return {
            q: `${fmtMixed(w1, n1, d1)} + ${fmtMixed(w2, n2, d2)} =`,
            ansStr: formatSimplifiedAnswer(totalN, common),
            type: 'addition',
          };
        }
      }
      return { q: '1과 2/3 + 2와 3/4 =', ansStr: '4와 5/12', type: 'addition' };
    }

    // ⑤ 진분수의 뺄셈
    case 5: {
      for (let tries = 0; tries < 60; tries++) {
        const [d1, d2] = pick(HETERO_DENOM_PAIRS);
        const n1 = pickProperCoprimeNum(d1);
        const n2 = pickProperCoprimeNum(d2);
        const common = lcm(d1, d2);
        const v1 = (n1 * common) / d1;
        const v2 = (n2 * common) / d2;
        if (v1 > v2) {
          return {
            q: `${n1}/${d1} − ${n2}/${d2} =`,
            ansStr: formatSimplifiedAnswer(v1 - v2, common),
            type: 'subtraction',
          };
        } else if (v2 > v1) {
          return {
            q: `${n2}/${d2} − ${n1}/${d1} =`,
            ansStr: formatSimplifiedAnswer(v2 - v1, common),
            type: 'subtraction',
          };
        }
      }
      return { q: '3/4 − 1/6 =', ansStr: '7/12', type: 'subtraction' };
    }

    // ⑥ 대분수의 뺄셈 (받아내림 없음)
    case 6: {
      for (let tries = 0; tries < 60; tries++) {
        const [d1, d2] = pick(HETERO_DENOM_PAIRS);
        const n1 = pickProperCoprimeNum(d1);
        const n2 = pickProperCoprimeNum(d2);
        const common = lcm(d1, d2);
        const v1 = (n1 * common) / d1;
        const v2 = (n2 * common) / d2;
        if (v1 !== v2) {
          const [bigN, bigD, smallN, smallD, diffV] =
            v1 > v2 ? [n1, d1, n2, d2, v1 - v2] : [n2, d2, n1, d1, v2 - v1];
          const w2 = randInt(1, 2);
          const w1 = w2 + randInt(1, 3);
          const totalN = (w1 - w2) * common + diffV;
          return {
            q: `${fmtMixed(w1, bigN, bigD)} − ${fmtMixed(w2, smallN, smallD)} =`,
            ansStr: formatSimplifiedAnswer(totalN, common),
            type: 'subtraction',
          };
        }
      }
      return { q: '3과 2/3 − 1과 1/4 =', ansStr: '2과 5/12', type: 'subtraction' };
    }

    // ⑦ 대분수의 뺄셈 (받아내림 있음)
    case 7: {
      for (let tries = 0; tries < 60; tries++) {
        const [d1, d2] = pick(HETERO_DENOM_PAIRS);
        const n1 = pickProperCoprimeNum(d1);
        const n2 = pickProperCoprimeNum(d2);
        const common = lcm(d1, d2);
        const v1 = (n1 * common) / d1;
        const v2 = (n2 * common) / d2;
        if (v1 !== v2) {
          const [smallN, smallD, bigN, bigD] =
            v1 < v2 ? [n1, d1, n2, d2] : [n2, d2, n1, d1];
          const w2 = randInt(1, 2);
          const w1 = w2 + randInt(1, 3);
          const totalN =
            (w1 * common + (smallN * common) / smallD) -
            (w2 * common + (bigN * common) / bigD);
          return {
            q: `${fmtMixed(w1, smallN, smallD)} − ${fmtMixed(w2, bigN, bigD)} =`,
            ansStr: formatSimplifiedAnswer(totalN, common),
            type: 'subtraction',
          };
        }
      }
      return { q: '3과 1/4 − 1과 2/3 =', ansStr: '1과 7/12', type: 'subtraction' };
    }

    // ⑧ 자연수와 분수의 뺄셈 · 세 분수 계산
    case 8: {
      if (qIndex === 7 || qIndex === 8) {
        const d = pick([3, 4, 5, 6, 8]);
        const n = pickProperCoprimeNum(d);
        const w2 = randInt(1, 2);
        const w1 = w2 + randInt(1, 3);
        const totalN = w1 * d - (w2 * d + n);
        return {
          q: `${w1} − ${fmtMixed(w2, n, d)} =`,
          ansStr: formatSimplifiedAnswer(totalN, d),
          type: 'subtraction',
        };
      }
      // 세 분수 혼합 계산 (분모 2, 3, 4, 6 조합 -> 공통분모 12)
      const triples: readonly [[number, number], [number, number], [number, number], '+' | '-'][] = [
        [[1, 2], [1, 3], [1, 4], '-'],
        [[1, 2], [1, 4], [1, 3], '-'],
        [[2, 3], [1, 4], [1, 2], '-'],
        [[3, 4], [1, 6], [1, 3], '-'],
        [[1, 2], [1, 3], [1, 6], '+'],
        [[1, 3], [1, 4], [1, 6], '+'],
        [[1, 2], [1, 4], [1, 6], '+'],
        [[5, 6], [1, 3], [1, 4], '-'],
      ];
      const [f1, f2, f3, op2] = pick(triples);
      const common = lcm(lcm(f1[1], f2[1]), f3[1]);
      const v1 = (f1[0] * common) / f1[1];
      const v2 = (f2[0] * common) / f2[1];
      const v3 = (f3[0] * common) / f3[1];
      const resN = op2 === '+' ? v1 + v2 + v3 : v1 + v2 - v3;
      const opSymbol = op2 === '+' ? '+' : '−';
      return {
        q: `${f1[0]}/${f1[1]} + ${f2[0]}/${f2[1]} ${opSymbol} ${f3[0]}/${f3[1]} =`,
        ansStr: formatSimplifiedAnswer(resN, common),
        type: op2 === '+' ? 'addition' : 'subtraction',
      };
    }

    default:
      return { q: '1/2 + 1/3 =', ansStr: '5/6', type: 'addition' };
  }
}

function generateComprehensive9(levelId: number): Problem[] {
  const problems: Problem[] = [];
  let subPool: number[] = [];
  let stageTitle = '';

  if (levelId === 9) {
    stageTitle = '이분모 덧셈 집중';
    subPool = [4, 1, 2, 3, 2, 3, 4, 4, 4];
  } else if (levelId === 10) {
    stageTitle = '이분모 뺄셈 집중';
    subPool = [8, 5, 6, 7, 8, 6, 7, 7, 8];
  } else {
    stageTitle = '5단원 총괄';
    subPool = [8, 1, 2, 3, 4, 5, 6, 7, 8];
  }

  const seen = new Set<string>();
  subPool.forEach((lvl, idx) => {
    const no = idx + 1;
    // 8단계 최고난도(세 분수 혼합 계산: qIdx >= 9)를 1번 예시풀이와 9번 학생 풀이에 동일 배치
    const qIdx = lvl === 8 && (no === 1 || no === 9) ? 9 : ((no - 1) % 4) + 7;
    let raw = generateTargetQuestion(lvl, qIdx);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateTargetQuestion(lvl, qIdx);
    }
    seen.add(raw.q);

    problems.push({
      id: no,
      stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
      stageName: `[${no}번] ${stageTitle}`,
      stageSubtitle: Unit_5_1_5_Data.levels.find(l => l.id === lvl)?.title || '5단원 종합',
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

export function generateUnit_5_1_5_Problems(targetIdOrNumber: string | number): Problem[] {
  let levelId = 1;
  if (typeof targetIdOrNumber === 'number') {
    levelId = targetIdOrNumber;
  } else {
    const match = targetIdOrNumber.match(/step(\d+)/);
    if (match) levelId = parseInt(match[1], 10);
  }
  if (levelId < 1 || levelId > 11) levelId = 1;

  if (levelId >= 9) return generateComprehensive9(levelId);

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
      stageName: '① 4단원 선수',
      stageSubtitle: i === 1 ? '기약분수 약분 예열' : '크기가 같은 분수 예열',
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
      stageName: levelId >= 5 ? '② 대분수 선수' : '② 동분모 예열',
      stageSubtitle:
        levelId >= 5
          ? i === 3
            ? '최소공배수 구하기'
            : '대분수 자연수 1 받아내림'
          : i === 3
          ? '동분모 분수 덧셈'
          : '동분모 분수 뺄셈',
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
      stageSubtitle: levelId <= 2 ? '통분 누적 복습' : '이분모 분수 누적',
      stageColor: 'indigo',
      type: raw.type,
      format: 'horizontal',
      displayStr: raw.q,
      questionText: raw.q,
      answerStr: raw.ansStr,
    });
  }

  const currentLevel = Unit_5_1_5_Data.levels.find(l => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '분수의 덧셈과 뺄셈';

  for (let i = 7; i <= 10; i++) {
    let raw = generateTargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateTargetQuestion(levelId, i);
    }
    seen.add(raw.q);
    problems.push({
      id: i,
      stage: (i <= 8 ? 4 : 5) as ProblemStage,
      stageName: i <= 8 ? '④ 오늘 분수 연산' : '⑤ 오늘 분수 연산',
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
