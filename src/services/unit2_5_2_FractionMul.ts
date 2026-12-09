/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { gwaWa } from '../utils/koreanJosa';
import { gcd } from './unit2_5_1_DivisorsMultiples';

/* ==========================================================================
   해볼누적연산 | 5학년 2학기 2단원 [분수의 곱셈] 전용 독립 모듈
   - 모든 정답은 기약분수 + 자연수/대분수로 자동 정규화
   - 1~6단계 (기본 10문항, 2×5 그리드):
     * [1~2번] 선수학습: 기약분수 약분 / 대분수→가분수 변환
     * [3~4번] 선수학습: 5-1 이분모 분수 덧셈·뺄셈 예열
     * [5~6번] 누적복습: 직전 단계 분수 곱셈 누적
     * [7~10번] 오늘목표: 2단원 분수의 곱셈
   - 7~9단계 (종합 9문항, 3×3 그리드):
     * ⑦ [종합] 분수 × 자연수 집중
     * ⑧ [종합] 분수 × 분수 집중
     * ⑨ [종합] 2단원 분수의 곱셈 총괄
   ========================================================================== */

export const Unit_5_2_2_Data = {
  unitId: '5-2-2',
  unitTitle: '2. 분수의 곱셈',
  levels: [
    {
      id: 1,
      title: '① (진분수) × (자연수)',
      description: '분자에 자연수를 곱하고 약분하여 기약분수 또는 대분수로 나타냅니다.',
      example: '2/3 × 4 = 2와 2/3',
      isComp: false,
    },
    {
      id: 2,
      title: '② (대분수) × (자연수)',
      description: '대분수를 가분수로 바꾸거나 자연수·진분수 부분으로 나누어 자연수를 곱합니다.',
      example: '1과 2/5 × 3 = 4와 1/5',
      isComp: false,
    },
    {
      id: 3,
      title: '③ (자연수) × (진분수)',
      description: '자연수의 분수 배 의미를 이해하고 약분하여 계산합니다.',
      example: '6 × 3/4 = 4와 1/2',
      isComp: false,
    },
    {
      id: 4,
      title: '④ (자연수) × (대분수)',
      description: '대분수를 가분수로 고치거나 분배하여 자연수 × 대분수를 계산합니다.',
      example: '4 × 1과 3/8 = 5와 1/2',
      isComp: false,
    },
    {
      id: 5,
      title: '⑤ (진분수) × (진분수)',
      description: '분모는 분모끼리, 분자는 분자끼리 곱하며 계산 과정에서 미리 약분합니다.',
      example: '3/4 × 2/5 = 3/10',
      isComp: false,
    },
    {
      id: 6,
      title: '⑥ (대분수) × (대분수) · 세 분수의 곱셈',
      description: '대분수를 가분수로 바꾼 곱셈과 세 분수의 연쇄 약분 곱셈을 익힙니다.',
      example: '1과 1/2 × 1과 1/3 = 2',
      isComp: false,
    },
    {
      id: 7,
      title: '⑦ [종합] 분수 × 자연수',
      description: '진분수·대분수와 자연수의 곱셈 전 유형 9문항을 종합 점검합니다.',
      example: '분수 × 자연수, 자연수 × 분수 종합 (9문항)',
      isComp: true,
    },
    {
      id: 8,
      title: '⑧ [종합] 분수 × 분수',
      description: '진분수 × 진분수의 곱셈 9문항을 종합 점검합니다.',
      example: '진분수 × 진분수 종합 (9문항)',
      isComp: true,
    },
    {
      id: 10,
      title: '⑨ [종합] 대분수 × 대분수',
      description: '대분수를 가분수로 고쳐 계산하는 대분수 × 대분수 9문항을 종합 점검합니다.',
      example: '1과 1/2 × 1과 1/3 종합 (9문항)',
      isComp: true,
    },
    {
      id: 11,
      title: '⑩ [종합] 세 분수의 곱셈',
      description: '세 분수의 곱셈과 연쇄 약분 9문항을 종합 점검합니다.',
      example: '2/3 × 3/4 × 4/5 종합 (9문항)',
      isComp: true,
    },
    {
      id: 9,
      title: '⑪ [종합] 2단원 분수의 곱셈 총괄',
      description: '5학년 2학기 2단원 분수의 곱셈 전 유형 9문항을 총괄 점검합니다.',
      example: '1~6단계 분수 곱셈 총괄 (9문항)',
      isComp: true,
    },
  ],
};

export const UNIT_5_2_2_STEPS: TargetAnalysis[] = Unit_5_2_2_Data.levels.map((lvl) => ({
  id: `unit_5_2_2_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 5202,
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^[①-⑮\d.]+\s*/, ''),
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.description,
  example: lvl.example,
  prerequisiteDescription: '약분·가분수 변환(1~2번), 대분수 변환·단위분수×자연수(3~4번), 직전 분수 곱셈 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_5_2_2_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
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
  if (num === 0) return String(whole);
  if (whole === 0) return `${num}/${den}`;
  return `${whole}${gwaWa(whole)} ${num}/${den}`;
}

export function formatSimplifiedFraction(num: number, den: number): string {
  if (num === 0) return '0';
  const g = gcd(num, den);
  const sn = num / g;
  const sd = den / g;
  if (sn % sd === 0) return String(sn / sd);
  if (sn > sd) {
    return fmtMixed(Math.floor(sn / sd), sn % sd, sd);
  }
  return `${sn}/${sd}`;
}

const PROPER_FRACS: readonly [number, number][] = [
  [1, 2], [1, 3], [2, 3], [1, 4], [3, 4],
  [1, 5], [2, 5], [3, 5], [4, 5], [1, 6],
  [5, 6], [2, 7], [3, 7], [3, 8], [5, 8],
  [2, 9], [4, 9], [5, 9], [3, 10], [7, 10],
];

interface RawUnit522Question {
  q: string;
  ansStr: string;
}

function generateSlot1_2(slotNo: number): RawUnit522Question {
  if (slotNo === 1) {
    const [n, d] = pick(PROPER_FRACS.slice(0, 11));
    const k = pick([2, 3, 4]);
    return {
      q: `기약분수로 약분하기\n${n * k}/${d * k} =`,
      ansStr: `${n}/${d}`,
    };
  }
  const [n, d] = pick(PROPER_FRACS.slice(0, 11));
  const w = randInt(1, 3);
  return {
    q: `가분수로 바꾸기\n${fmtMixed(w, n, d)} =`,
    ansStr: `${w * d + n}/${d}`,
  };
}

function generateSlot3_4(slotNo: number): RawUnit522Question {
  if (slotNo === 3) {
    // 곱셈 결과 정리 필수 선수: 가분수 → 대분수 변환
    const [n, d] = pick(PROPER_FRACS.slice(0, 11));
    const w = randInt(1, 3);
    const num = w * d + n;
    return {
      q: `대분수로 바꾸기\n${num}/${d} =`,
      ansStr: fmtMixed(w, n, d),
    };
  }
  // 동수누가 곱셈 감각: (단위분수) × (자연수) (진분수 범위, 통분 혼동 차단)
  const candidates: readonly [number, number][] = [
    [2, 5],
    [3, 5],
    [4, 5],
    [2, 7],
    [3, 7],
    [4, 7],
    [5, 7],
    [3, 8],
    [5, 8],
    [2, 9],
    [4, 9],
    [5, 9],
  ];
  const [k, d] = pick(candidates);
  return {
    q: `1/${d} × ${k} =`,
    ansStr: `${k}/${d}`,
  };
}

function generateSlot5_6(slotNo: number, levelId: number): RawUnit522Question {
  if (levelId <= 1) {
    // 1차시 누적복습: 약분·단위분수×자연수 감각 연결 (이분모 덧뺄셈 배제)
    if (slotNo === 5) {
      const [n, d] = pick(PROPER_FRACS.slice(0, 11));
      const k = pick([2, 3, 4, 5]);
      return {
        q: `기약분수로 약분하기\n${n * k}/${d * k} =`,
        ansStr: `${n}/${d}`,
      };
    }
    const [k, d] = pick([
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [3, 7],
      [5, 8],
      [4, 9],
    ] as const);
    return {
      q: `1/${d} × ${k} =`,
      ansStr: `${k}/${d}`,
    };
  }
  if (levelId === 2) return generateTargetQuestion(1, 7);
  if (levelId === 3) return generateTargetQuestion(slotNo === 5 ? 1 : 2, 7);
  if (levelId === 4) return generateTargetQuestion(slotNo === 5 ? 2 : 3, 7);
  if (levelId === 5) return generateTargetQuestion(slotNo === 5 ? 3 : 4, 7);
  return generateTargetQuestion(slotNo === 5 ? 4 : 5, 7);
}

function generateTargetQuestion(levelId: number, qIndex: number): RawUnit522Question {
  switch (levelId) {
    // ① (진분수) × (자연수)
    case 1: {
      const [n, d] = pick(PROPER_FRACS);
      const nat = randInt(2, 9);
      return {
        q: `${n}/${d} × ${nat} =`,
        ansStr: formatSimplifiedFraction(n * nat, d),
      };
    }

    // ② (대분수) × (자연수)
    case 2: {
      const [n, d] = pick(PROPER_FRACS.slice(0, 15));
      const w = randInt(1, 3);
      const nat = randInt(2, 6);
      return {
        q: `${fmtMixed(w, n, d)} × ${nat} =`,
        ansStr: formatSimplifiedFraction((w * d + n) * nat, d),
      };
    }

    // ③ (자연수) × (진분수)
    case 3: {
      const [n, d] = pick(PROPER_FRACS);
      const nat = randInt(2, 12);
      return {
        q: `${nat} × ${n}/${d} =`,
        ansStr: formatSimplifiedFraction(nat * n, d),
      };
    }

    // ④ (자연수) × (대분수)
    case 4: {
      const [n, d] = pick(PROPER_FRACS.slice(0, 15));
      const w = randInt(1, 3);
      const nat = randInt(2, 6);
      return {
        q: `${nat} × ${fmtMixed(w, n, d)} =`,
        ansStr: formatSimplifiedFraction(nat * (w * d + n), d),
      };
    }

    // ⑤ (진분수) × (진분수) — 약분 후 분모가 36 이하인 초등 적정 수준 유지
    case 5: {
      for (let t = 0; t < 30; t++) {
        const [n1, d1] = pick(PROPER_FRACS.slice(0, 16));
        const [n2, d2] = pick(PROPER_FRACS.slice(0, 16));
        const num = n1 * n2;
        const den = d1 * d2;
        const g = gcd(num, den);
        if (den / g <= 36) {
          return {
            q: `${n1}/${d1} × ${n2}/${d2} =`,
            ansStr: formatSimplifiedFraction(num, den),
          };
        }
      }
      return { q: '3/4 × 2/5 =', ansStr: '3/10' };
    }

    // ⑥ (대분수) × (대분수) · 세 분수의 곱셈 — 중간 약분 유도, 결과 분모 36 이하
    case 6: {
      if (qIndex === 10) {
        for (let t = 0; t < 40; t++) {
          const [n1, d1] = pick(PROPER_FRACS.slice(0, 11));
          const [n2, d2] = pick(PROPER_FRACS.slice(0, 11));
          const [n3, d3] = pick(PROPER_FRACS.slice(0, 11));
          const num = n1 * n2 * n3;
          const den = d1 * d2 * d3;
          const g = gcd(num, den);
          if (g > 1 && den / g <= 36) {
            return {
              q: `${n1}/${d1} × ${n2}/${d2} × ${n3}/${d3} =`,
              ansStr: formatSimplifiedFraction(num, den),
            };
          }
        }
        return { q: '2/3 × 3/4 × 4/5 =', ansStr: '2/5' };
      }
      for (let t = 0; t < 40; t++) {
        const [n1, d1] = pick(PROPER_FRACS.slice(0, 11));
        const [n2, d2] = pick(PROPER_FRACS.slice(0, 11));
        const w1 = randInt(1, 2);
        const w2 = randInt(1, 2);
        const num = (w1 * d1 + n1) * (w2 * d2 + n2);
        const den = d1 * d2;
        const g = gcd(num, den);
        if (den / g <= 30) {
          return {
            q: `${fmtMixed(w1, n1, d1)} × ${fmtMixed(w2, n2, d2)} =`,
            ansStr: formatSimplifiedFraction(num, den),
          };
        }
      }
      return { q: '1과 1/2 × 1과 1/3 =', ansStr: '2' };
    }

    default:
      return { q: '2/3 × 4 =', ansStr: '2와 2/3' };
  }
}

function generateProperByProperQuestion(requireReduction = false): RawUnit522Question {
  for (let t = 0; t < 50; t++) {
    const [n1, d1] = pick(PROPER_FRACS.slice(0, 18));
    const [n2, d2] = pick(PROPER_FRACS.slice(0, 18));
    const num = n1 * n2;
    const den = d1 * d2;
    const g = gcd(num, den);
    if (requireReduction && g <= 1) continue;
    if (den / g <= 36) {
      return {
        q: `${n1}/${d1} × ${n2}/${d2} =`,
        ansStr: formatSimplifiedFraction(num, den),
      };
    }
  }
  return { q: '3/4 × 2/5 =', ansStr: '3/10' };
}

function generateMixedByMixedQuestion(requireReduction = false): RawUnit522Question {
  for (let t = 0; t < 60; t++) {
    const [n1, d1] = pick(PROPER_FRACS.slice(0, 13));
    const [n2, d2] = pick(PROPER_FRACS.slice(0, 13));
    const w1 = randInt(1, 3);
    const w2 = randInt(1, 2);
    const num = (w1 * d1 + n1) * (w2 * d2 + n2);
    const den = d1 * d2;
    const g = gcd(num, den);
    if (requireReduction && g <= 1) continue;
    if (den / g <= 30) {
      return {
        q: `${fmtMixed(w1, n1, d1)} × ${fmtMixed(w2, n2, d2)} =`,
        ansStr: formatSimplifiedFraction(num, den),
      };
    }
  }
  return { q: '1과 1/2 × 1과 1/3 =', ansStr: '2' };
}

function generateThreeFractionsQuestion(): RawUnit522Question {
  for (let t = 0; t < 60; t++) {
    const [n1, d1] = pick(PROPER_FRACS.slice(0, 15));
    const [n2, d2] = pick(PROPER_FRACS.slice(0, 15));
    const [n3, d3] = pick(PROPER_FRACS.slice(0, 15));
    const num = n1 * n2 * n3;
    const den = d1 * d2 * d3;
    const g = gcd(num, den);
    if (g > 1 && den / g <= 36) {
      return {
        q: `${n1}/${d1} × ${n2}/${d2} × ${n3}/${d3} =`,
        ansStr: formatSimplifiedFraction(num, den),
      };
    }
  }
  return { q: '2/3 × 3/4 × 4/5 =', ansStr: '2/5' };
}

function generateComprehensive9(levelId: number): Problem[] {
  const problems: Problem[] = [];
  let subPool: number[] = [];
  let stageTitle = '';

  if (levelId === 7) {
    stageTitle = '분수 × 자연수';
    subPool = [4, 1, 2, 3, 1, 2, 3, 2, 4];
  } else if (levelId === 8) {
    stageTitle = '분수 × 분수';
    // 진분수 × 진분수 전용 (대분수 곱셈 및 세 분수의 곱셈 배제)
    subPool = [5, 5, 5, 5, 5, 5, 5, 5, 5];
  } else if (levelId === 10) {
    stageTitle = '대분수 × 대분수';
    subPool = [6, 6, 6, 6, 6, 6, 6, 6, 6];
  } else if (levelId === 11) {
    stageTitle = '세 분수의 곱셈';
    subPool = [6, 6, 6, 6, 6, 6, 6, 6, 6];
  } else {
    stageTitle = '2단원 분수 곱셈 총괄';
    subPool = [6, 1, 2, 3, 4, 5, 5, 6, 6];
  }

  const seen = new Set<string>();
  subPool.forEach((lvl, idx) => {
    const no = idx + 1;
    const makeRaw = (): RawUnit522Question => {
      if (levelId === 8) {
        return generateProperByProperQuestion(no === 1 || no % 3 === 1);
      }
      if (levelId === 10) {
        return generateMixedByMixedQuestion(no === 1 || no % 2 === 1);
      }
      if (levelId === 11) {
        return generateThreeFractionsQuestion();
      }
      // 9번 총괄: 1번·9번은 세 분수의 곱셈, 나머지 6단계 슬롯은 대분수×대분수
      const qIdx = lvl === 6 && (no === 1 || no === 9) ? 10 : ((no - 1) % 4) + 7;
      return generateTargetQuestion(lvl, qIdx);
    };

    let raw = makeRaw();
    for (let attempt = 0; attempt < 40 && seen.has(raw.q); attempt++) {
      raw = makeRaw();
    }
    seen.add(raw.q);

    problems.push({
      id: no,
      stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
      stageName: stageTitle,
      stageSubtitle:
        levelId === 8
          ? '(진분수) × (진분수)'
          : levelId === 10
          ? '(대분수) × (대분수)'
          : levelId === 11
          ? '세 분수의 곱셈'
          : Unit_5_2_2_Data.levels.find(l => l.id === lvl)?.title || '2단원 종합',
      stageColor: 'amber',
      type: 'multiplication',
      format: 'horizontal',
      displayStr: raw.q,
      questionText: raw.q,
      answerStr: raw.ansStr,
    });
  });

  return problems;
}

export function generateUnit_5_2_2_Problems(targetIdOrNumber: string | number): Problem[] {
  let levelId = 1;
  if (typeof targetIdOrNumber === 'number') {
    levelId = targetIdOrNumber;
  } else {
    const match = targetIdOrNumber.match(/step(\d+)/);
    if (match) levelId = parseInt(match[1], 10);
  }
  if (levelId < 1 || levelId > 11) levelId = 1;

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
      stageSubtitle: i === 1 ? '기약분수 약분' : '가분수 변환',
      stageColor: 'stone',
      type: 'multiplication',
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
      stageName: '② 곱셈 선수',
      stageSubtitle: i === 3 ? '대분수 변환' : '단위분수 × 자연수',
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
      stageSubtitle: levelId <= 1 ? '약분·단위분수 곱셈 복습' : '직전 분수 곱셈 누적',
      stageColor: 'indigo',
      type: 'multiplication',
      format: 'horizontal',
      displayStr: raw.q,
      questionText: raw.q,
      answerStr: raw.ansStr,
    });
  }

  const currentLevel = Unit_5_2_2_Data.levels.find(l => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '분수의 곱셈';

  for (let i = 7; i <= 10; i++) {
    let raw = generateTargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateTargetQuestion(levelId, i);
    }
    seen.add(raw.q);
    problems.push({
      id: i,
      stage: (i <= 8 ? 4 : 5) as ProblemStage,
      stageName: i <= 8 ? '④ 오늘 분수 곱셈' : '⑤ 오늘 분수 곱셈',
      stageSubtitle: currentTitle,
      stageColor: 'emerald',
      type: 'multiplication',
      format: 'horizontal',
      displayStr: raw.q,
      questionText: raw.q,
      answerStr: raw.ansStr,
    });
  }

  return problems;
}
