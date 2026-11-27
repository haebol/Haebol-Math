/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { eunNeun, gwaWa } from '../utils/koreanJosa';

/* ==========================================================================
   해볼누적연산 | 5학년 1학기 2단원 [약수와 배수] 전용 독립 모듈
   - 약분·통분(4단원)과 이분모 덧셈·뺄셈(5단원)의 필수 선수연산
   - 1~6단계 (기본 10문항, 2×5 그리드):
     * [1~2번] 선수학습: 곱셈구구·나눗셈 예열
     * [3~4번] 선수학습: 두 자리 ÷ 한 자리 나누어떨어지는 나눗셈
     * [5~6번] 누적복습: 곱셈 빈칸·앞 단계 약수/배수 누적
     * [7~10번] 오늘목표: 2단원 당일 목표
   - 7~9단계 (종합 9문항, 3×3 그리드):
     * ⑦ [종합] 약수·최대공약수 집중
     * ⑧ [종합] 배수·최소공배수 집중
     * ⑨ [종합] 2단원 총괄
   ========================================================================== */

export const Unit_5_1_2_Data = {
  unitId: '5-1-2',
  unitTitle: '2. 약수와 배수',
  levels: [
    { id: 1, title: '① 약수 구하기', isComp: false },
    { id: 2, title: '② 배수 구하기', isComp: false },
    { id: 3, title: '③ 약수와 배수의 관계', isComp: false },
    { id: 4, title: '④ 공약수와 최대공약수', isComp: false },
    { id: 5, title: '⑤ 공배수와 최소공배수', isComp: false },
    { id: 6, title: '⑥ 최대공약수·최소공배수 활용', isComp: false },
    { id: 7, title: '⑦ [종합] 약수·최대공약수 집중', isComp: true },
    { id: 8, title: '⑧ [종합] 배수·최소공배수 집중', isComp: true },
    { id: 9, title: '⑨ [종합] 2단원 약수와 배수 총괄', isComp: true },
  ],
};

export const UNIT_5_1_2_STEPS: TargetAnalysis[] = Unit_5_1_2_Data.levels.map((lvl) => ({
  id: `unit_5_1_2_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 5102,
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
  prerequisiteDescription: '곱셈·나눗셈 예열(1~4번), 직전 단계 약수·배수 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_5_1_2_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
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

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

export function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

function getDivisors(n: number): number[] {
  const res: number[] = [];
  for (let i = 1; i <= n; i++) {
    if (n % i === 0) res.push(i);
  }
  return res;
}

const DIVISOR_NUMBERS = [8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30, 32] as const;
const MULTIPLE_BASES = [3, 4, 5, 6, 7, 8, 9, 11, 12, 15] as const;
const GCD_PAIRS: readonly [number, number][] = [
  [8, 12], [10, 15], [12, 16], [12, 18], [12, 20],
  [14, 21], [15, 20], [15, 25], [16, 20], [16, 24],
  [18, 24], [18, 27], [20, 28], [20, 30], [24, 30],
  [24, 36], [28, 35], [30, 45],
];
const LCM_PAIRS: readonly [number, number][] = [
  [3, 4], [3, 5], [4, 6], [4, 10], [4, 14],
  [6, 8], [6, 9], [6, 10], [6, 15], [8, 10],
  [8, 12], [9, 12], [9, 15], [10, 15], [12, 16],
  [12, 18],
];

interface RawUnit512Question {
  q: string;
  ansStr: string;
  ansNum?: number;
  type: 'multiplication' | 'division';
  num1?: number;
  num2?: number;
  choiceItems?: string[];
}

function generateSlot1_2(slotNo: number): RawUnit512Question {
  if (slotNo === 1) {
    const a = randInt(3, 9);
    const b = randInt(3, 9);
    return {
      q: `${a} × ${b} =`,
      ansStr: String(a * b),
      ansNum: a * b,
      type: 'multiplication',
      num1: a,
      num2: b,
    };
  }
  const d = randInt(3, 9);
  const q = randInt(3, 9);
  const n = d * q;
  return {
    q: `${n} ÷ ${d} =`,
    ansStr: String(q),
    ansNum: q,
    type: 'division',
    num1: n,
    num2: d,
  };
}

function generateSlot3_4(slotNo: number): RawUnit512Question {
  if (slotNo === 3) {
    const d = randInt(3, 8);
    const q = randInt(11, 16);
    const n = d * q;
    return {
      q: `${n} ÷ ${d} =`,
      ansStr: String(q),
      ansNum: q,
      type: 'division',
      num1: n,
      num2: d,
    };
  }
  const a = randInt(3, 9);
  const b = randInt(4, 12);
  const prod = a * b;
  return {
    q: `${a} × [      ] = ${prod}`,
    ansStr: String(b),
    ansNum: b,
    type: 'multiplication',
    num1: a,
    num2: b,
  };
}

function generateSlot5_6(slotNo: number, levelId: number): RawUnit512Question {
  if (levelId <= 2) {
    const base = pick([4, 5, 6, 7, 8, 9]);
    if (slotNo === 5) {
      const k = randInt(3, 9);
      return {
        q: `${base * k} ÷ ${base} =`,
        ansStr: String(k),
        ansNum: k,
        type: 'division',
        num1: base * k,
        num2: base,
      };
    }
    const mult = randInt(2, 6);
    return {
      q: `${base} × ${mult} =`,
      ansStr: String(base * mult),
      ansNum: base * mult,
      type: 'multiplication',
      num1: base,
      num2: mult,
    };
  }
  if (slotNo === 5) {
    const n = pick([8, 10, 12, 14, 15, 16, 18, 20]);
    return {
      q: `${n}의 약수를 모두 구하세요.`,
      ansStr: getDivisors(n).join(', '),
      type: 'division',
    };
  }
  const b = pick([3, 4, 5, 6, 7, 8, 9]);
  return {
    q: `${b}의 배수를 작은 수부터 3개 쓰세요.`,
    ansStr: [b, b * 2, b * 3].join(', '),
    type: 'multiplication',
  };
}

function generateTargetQuestion(levelId: number, qIndex: number): RawUnit512Question {
  switch (levelId) {
    // ① 약수 구하기
    case 1: {
      const n = pick(DIVISOR_NUMBERS);
      const divs = getDivisors(n);
      if (qIndex === 10) {
        return {
          q: `${n}의 약수는 모두 몇 개인가요?`,
          ansStr: `${divs.length}개`,
          ansNum: divs.length,
          type: 'division',
        };
      }
      return {
        q: `${n}의 약수를 모두 구하세요.`,
        ansStr: divs.join(', '),
        type: 'division',
      };
    }

    // ② 배수 구하기
    case 2: {
      const b = pick(MULTIPLE_BASES);
      if (qIndex === 9 || qIndex === 10) {
        const limit = b <= 6 ? 30 : 50;
        const mults: number[] = [];
        for (let m = b; m <= limit; m += b) mults.push(m);
        const start = b <= 6 ? 10 : 20;
        const filtered = mults.filter(x => x > start && x < limit);
        if (filtered.length >= 2 && filtered.length <= 5) {
          return {
            q: `${start}보다 크고 ${limit}보다 작은 ${b}의 배수를 모두 쓰세요.`,
            ansStr: filtered.join(', '),
            type: 'multiplication',
          };
        }
      }
      const cnt = 4;
      const list = Array.from({ length: cnt }, (_, idx) => b * (idx + 1));
      return {
        q: `${b}의 배수를 작은 수부터 ${cnt}개 쓰세요.`,
        ansStr: list.join(', '),
        type: 'multiplication',
      };
    }

    // ③ 약수와 배수의 관계
    case 3: {
      const a = randInt(2, 9);
      const b = randInt(2, 9);
      const prod = a * b;
      if (qIndex === 7 || qIndex === 8) {
        return {
          q: `${prod} = ${a} × ${b} 에서 ${a}${gwaWa(a)} ${b}${eunNeun(b)} ${prod}의 [      ] 입니다.`,
          ansStr: '약수',
          type: 'division',
        };
      }
      if (qIndex === 9) {
        return {
          q: `${prod}${eunNeun(prod)} ${a}${gwaWa(a)} ${b}의 [      ] 입니다.`,
          ansStr: '배수',
          type: 'multiplication',
        };
      }
      const targetBase = pick([4, 5, 6, 7, 8, 9]);
      const correct = targetBase * randInt(3, 6);
      const distractors = new Set<number>([correct]);
      while (distractors.size < 4) {
        const cand = randInt(12, 54);
        if (cand % targetBase !== 0) distractors.add(cand);
      }
      const choices = Array.from(distractors).sort((x, y) => x - y).map(String);
      return {
        q: `다음 중 ${targetBase}의 배수에 ○표 하세요.`,
        ansStr: String(correct),
        ansNum: correct,
        type: 'multiplication',
        choiceItems: choices,
      };
    }

    // ④ 공약수와 최대공약수
    case 4: {
      const [a, b] = pick(GCD_PAIRS);
      const g = gcd(a, b);
      const commonDivs = getDivisors(g);
      if (qIndex === 7 || qIndex === 8) {
        return {
          q: `${a}${gwaWa(a)} ${b}의 공약수를 모두 구하세요.`,
          ansStr: commonDivs.join(', '),
          type: 'division',
        };
      }
      return {
        q: `${a}${gwaWa(a)} ${b}의 최대공약수를 구하세요.`,
        ansStr: String(g),
        ansNum: g,
        type: 'division',
      };
    }

    // ⑤ 공배수와 최소공배수
    case 5: {
      const [a, b] = pick(LCM_PAIRS);
      const l = lcm(a, b);
      if (qIndex === 7 || qIndex === 8) {
        return {
          q: `${a}${gwaWa(a)} ${b}의 공배수를 작은 수부터 3개 쓰세요.`,
          ansStr: [l, l * 2, l * 3].join(', '),
          type: 'multiplication',
        };
      }
      return {
        q: `${a}${gwaWa(a)} ${b}의 최소공배수를 구하세요.`,
        ansStr: String(l),
        ansNum: l,
        type: 'multiplication',
      };
    }

    // ⑥ 최대공약수·최소공배수 활용
    case 6: {
      if (qIndex === 7) {
        const [a, b] = pick(GCD_PAIRS);
        const g = gcd(a, b);
        return {
          q: `${a}${gwaWa(a)} ${b}의 최대공약수를 구하세요.`,
          ansStr: String(g),
          ansNum: g,
          type: 'division',
        };
      }
      if (qIndex === 8) {
        const [a, b] = pick(LCM_PAIRS);
        const l = lcm(a, b);
        return {
          q: `${a}${gwaWa(a)} ${b}의 최소공배수를 구하세요.`,
          ansStr: String(l),
          ansNum: l,
          type: 'multiplication',
        };
      }
      if (qIndex === 9) {
        const [a, b] = pick([[12, 18], [16, 24], [18, 27], [20, 30], [15, 25], [12, 20]] as const);
        const g = gcd(a, b);
        return {
          q: `연필 ${a}자루와 지우개 ${b}개를 되도록 많은 학생에게 남김없이 똑같이 나누어 주려고 합니다. 최대 몇 명에게 나누어 줄 수 있나요?`,
          ansStr: `${g}명`,
          ansNum: g,
          type: 'division',
        };
      }
      const [a, b] = pick([[4, 6], [6, 8], [6, 9], [8, 12], [10, 15], [6, 10]] as const);
      const l = lcm(a, b);
      return {
        q: `가 버스는 ${a}분마다, 나 버스는 ${b}분마다 출발합니다. 두 버스가 오전 9시에 동시에 출발했다면 몇 분 뒤에 다시 동시에 출발하나요?`,
        ansStr: `${l}분`,
        ansNum: l,
        type: 'multiplication',
      };
    }

    default: {
      const [a, b] = pick(GCD_PAIRS);
      const g = gcd(a, b);
      return {
        q: `${a}${gwaWa(a)} ${b}의 최대공약수를 구하세요.`,
        ansStr: String(g),
        ansNum: g,
        type: 'division',
      };
    }
  }
}

function generateComprehensive9(levelId: number): Problem[] {
  const problems: Problem[] = [];
  let subPool: number[] = [];
  let stageTitle = '';

  if (levelId === 7) {
    stageTitle = '약수·최대공약수 집중';
    subPool = [1, 4, 4, 1, 4, 4, 3, 4, 6];
  } else if (levelId === 8) {
    stageTitle = '배수·최소공배수 집중';
    subPool = [2, 5, 5, 2, 5, 5, 3, 5, 6];
  } else {
    stageTitle = '2단원 총괄';
    subPool = [1, 2, 3, 4, 5, 4, 5, 6, 6];
  }

  const seen = new Set<string>();
  subPool.forEach((lvl, idx) => {
    const no = idx + 1;
    const qIdx = lvl === 6 ? (levelId === 7 ? 9 : levelId === 8 ? 10 : no % 2 === 0 ? 9 : 10) : ((no - 1) % 4) + 7;
    let raw = generateTargetQuestion(lvl, qIdx);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateTargetQuestion(lvl, qIdx);
    }
    seen.add(raw.q);

    problems.push({
      id: no,
      stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
      stageName: `[${no}번] ${stageTitle}`,
      stageSubtitle: Unit_5_1_2_Data.levels.find(l => l.id === lvl)?.title || '2단원 종합',
      stageColor: 'amber',
      type: raw.type,
      format: 'horizontal',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ansNum,
      displayStr: raw.q,
      questionText: raw.q,
      answerStr: raw.ansStr,
      choiceItems: raw.choiceItems,
    });
  });

  return problems;
}

export function generateUnit_5_1_2_Problems(targetIdOrNumber: string | number): Problem[] {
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
    for (let attempt = 0; attempt < 20 && seen.has(raw.q); attempt++) {
      raw = generateSlot1_2(i);
    }
    seen.add(raw.q);
    problems.push({
      id: i,
      stage: 1 as ProblemStage,
      stageName: '① 선수 기초',
      stageSubtitle: i === 1 ? '곱셈구구 예열' : '기초 나눗셈 예열',
      stageColor: 'stone',
      type: raw.type,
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
    for (let attempt = 0; attempt < 20 && seen.has(raw.q); attempt++) {
      raw = generateSlot3_4(i);
    }
    seen.add(raw.q);
    problems.push({
      id: i,
      stage: 2 as ProblemStage,
      stageName: '② 선수 나눗셈',
      stageSubtitle: i === 3 ? '나누어떨어지는 나눗셈' : '곱셈 빈칸 채우기',
      stageColor: 'sky',
      type: raw.type,
      format: 'horizontal',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ansNum,
      displayStr: raw.q,
      questionText: i === 4 ? raw.q : undefined,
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
      stageSubtitle: levelId <= 2 ? '곱셈·나눗셈 감각' : '약수·배수 누적 복습',
      stageColor: 'indigo',
      type: raw.type,
      format: 'horizontal',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ansNum,
      displayStr: raw.q,
      questionText: levelId > 2 ? raw.q : undefined,
      answerStr: raw.ansStr,
    });
  }

  const currentLevel = Unit_5_1_2_Data.levels.find(l => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '약수와 배수';

  for (let i = 7; i <= 10; i++) {
    let raw = generateTargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateTargetQuestion(levelId, i);
    }
    seen.add(raw.q);
    problems.push({
      id: i,
      stage: (i <= 8 ? 4 : 5) as ProblemStage,
      stageName: i <= 8 ? '④ 오늘 약수·배수' : '⑤ 오늘 약수·배수',
      stageSubtitle: currentTitle,
      stageColor: 'emerald',
      type: raw.type,
      format: 'horizontal',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ansNum,
      displayStr: raw.q,
      questionText: raw.q,
      answerStr: raw.ansStr,
      choiceItems: raw.choiceItems,
    });
  }

  return problems;
}
