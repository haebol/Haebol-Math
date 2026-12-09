/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage, MathVisualSpec } from '../types/math';

/* ==========================================================================
   해볼누적연산 | 1학년 2학기 6단원 [덧셈과 뺄셈(3)] 전용 독립 모듈
   - 2022 개정 초등 수학 1-2 6단원 핵심:
     받아올림이 있는 (몇) + (몇), 받아내림이 있는 (십몇) − (몇)
   - 1~6단계 (기본 10문항, 2×5 그리드):
     * [1~2번] 선수학습: 4단원 10 만들기 빈칸 / 10에서 빼기
     * [3~4번] 선수학습: 4단원 세 수의 덧셈·뺄셈 (10 모아 더하기 포함)
     * [5~6번] 누적복습: 덧셈 단계는 4단원 10 만들어 세 수 더하기, 뺄셈 단계는 앞 단계 받아올림 덧셈
     * [7~10번] 오늘목표: 6단원 당일 목표 (원리 단계는 10칸 모형 힌트 + 분할식, 연산 단계는 가로·세로 1:1)
   - 7~9단계 (종합 9문항, 3×3 그리드):
     * ⑦ [종합] 받아올림 덧셈 집중
     * ⑧ [종합] 받아내림 뺄셈 집중
     * ⑨ [종합] 6단원 덧셈·뺄셈(3) 총괄
   ========================================================================== */

export const Unit_1_2_6_Data = {
  unitId: '1-2-6',
  unitTitle: '6. 덧셈과 뺄셈(3)',
  levels: [
    {
      id: 1,
      title: '① 10을 만들어 더하기 (원리)',
      description: '10의 짝꿍수(보수)로 뒷 수를 갈라 10을 만든 뒤 더하는 원리를 익힙니다.',
      example: '8 + 5 = 8 + 2 + 3 = 13',
      isComp: false,
    },
    {
      id: 2,
      title: '② 받아올림이 있는 (몇) + (몇) (8·9 중심)',
      description: '앞 수가 8 또는 9인 받아올림 덧셈을 10을 만들어 빠르게 계산합니다.',
      example: '9 + 4 = 13, 8 + 6 = 14',
      isComp: false,
    },
    {
      id: 3,
      title: '③ 받아올림이 있는 (몇) + (몇) (전체)',
      description: '합이 11~18인 모든 받아올림 (몇) + (몇) 덧셈을 능숙하게 계산합니다.',
      example: '7 + 5 = 12, 6 + 8 = 14',
      isComp: false,
    },
    {
      id: 4,
      title: '④ 10을 이용하여 빼기 (원리)',
      description: '빼는 수를 갈라 먼저 10을 만든 뒤 나머지를 빼는 받아내림 원리를 익힙니다.',
      example: '13 − 5 = 13 − 3 − 2 = 8',
      isComp: false,
    },
    {
      id: 5,
      title: '⑤ 받아내림이 있는 (십몇) − (몇) (11~14)',
      description: '11~14에서 한 자리 수를 빼는 받아내림 뺄셈을 집중 연습합니다.',
      example: '12 − 5 = 7, 14 − 8 = 6',
      isComp: false,
    },
    {
      id: 6,
      title: '⑥ 받아내림이 있는 (십몇) − (몇) (전체)',
      description: '11~18에서 한 자리 수를 빼는 모든 받아내림 뺄셈을 능숙하게 계산합니다.',
      example: '15 − 7 = 8, 17 − 9 = 8',
      isComp: false,
    },
    {
      id: 7,
      title: '⑦ [종합] 받아올림 덧셈 집중',
      description: '합이 11~18인 받아올림 덧셈 전 유형 9문항을 종합 점검합니다.',
      example: '받아올림 (몇) + (몇) 종합 (9문항)',
      isComp: true,
    },
    {
      id: 8,
      title: '⑧ [종합] 받아내림 뺄셈 집중',
      description: '11~18에서 빼는 받아내림 뺄셈 전 유형 9문항을 종합 점검합니다.',
      example: '받아내림 (십몇) − (몇) 종합 (9문항)',
      isComp: true,
    },
    {
      id: 9,
      title: '⑨ [종합] 6단원 총괄',
      description: '1학년 2학기 6단원 받아올림 덧셈과 받아내림 뺄셈을 통합 점검합니다.',
      example: '받아올림 덧셈 · 받아내림 뺄셈 총괄 (9문항)',
      isComp: true,
    },
  ],
};

export const UNIT_1_2_6_STEPS: TargetAnalysis[] = Unit_1_2_6_Data.levels.map((lvl) => ({
  id: `unit_1_2_6_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 1206,
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^[①-⑨\d.]+\s*/, ''),
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: lvl.id >= 4 ? 'exists' : 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.description,
  example: lvl.example,
  prerequisiteDescription: '10 보수(1~2번), 4단원 세 수 계산(3~4번), 직전 단원·단계 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_1_2_6_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: lvl.id >= 4,
  },
}));

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 1~2번 슬롯: 4단원 핵심 10 보수 예열
function generateUnit6Slot1_2(slotNo: number): {
  q: string;
  ans: number;
  num1: number;
  num2: number;
  type: 'addition' | 'subtraction';
} {
  const n = randInt(1, 9);
  if (slotNo === 1) {
    return {
      q: `${n} + [      ] = 10`,
      ans: 10 - n,
      num1: n,
      num2: 10 - n,
      type: 'addition',
    };
  }
  return {
    q: `10 − ${n} =`,
    ans: 10 - n,
    num1: 10,
    num2: n,
    type: 'subtraction',
  };
}

// 3~4번 슬롯: 4단원 세 수의 덧셈·뺄셈 누적
function generateUnit6Slot3_4(slotNo: number): {
  q: string;
  ans: number;
  type: 'addition' | 'subtraction';
} {
  if (slotNo === 3) {
    const a = randInt(2, 8);
    const b = 10 - a;
    const c = randInt(1, 8);
    return {
      q: `${a} + ${b} + ${c} =`,
      ans: 10 + c,
      type: 'addition',
    };
  }
  const ones = randInt(1, 6);
  const n1 = 10 + ones;
  const c = randInt(1, 7);
  return {
    q: `${n1} − ${ones} − ${c} =`,
    ans: 10 - c,
    type: 'subtraction',
  };
}

// 5~6번 슬롯: 누적 복습
// - 1~3단계(덧셈 파트): 4단원 10 모아 세 수 더하기 / 2단원 두 자리 덧셈
// - 4~6단계(뺄셈 파트): 앞 단계에서 배운 받아올림 (몇)+(몇)
function generateUnit6Slot5_6(
  slotNo: number,
  levelId: number
): {
  q: string;
  ans: number;
  num1: number;
  num2: number;
  type: 'addition' | 'subtraction';
  isThreeNum: boolean;
} {
  if (levelId <= 3) {
    if (slotNo === 5) {
      const a = randInt(3, 8);
      const b = 10 - a;
      const c = randInt(2, 7);
      return {
        q: `${a} + ${b} + ${c} =`,
        ans: 10 + c,
        num1: 10,
        num2: c,
        type: 'addition',
        isThreeNum: true,
      };
    }
    const n1 = randInt(2, 6) * 10 + randInt(1, 4);
    const n2 = randInt(1, 5);
    return {
      q: `${n1} + ${n2} =`,
      ans: n1 + n2,
      num1: n1,
      num2: n2,
      type: 'addition',
      isThreeNum: false,
    };
  }

  // 4~6단계: 받아올림 (몇) + (몇) 누적 복습
  const a = randInt(5, 9);
  const b = randInt(11 - a, 9);
  return {
    q: `${a} + ${b} =`,
    ans: a + b,
    num1: a,
    num2: b,
    type: 'addition',
    isThreeNum: false,
  };
}

export interface Unit126RawQuestion {
  q: string;
  ans: number;
  num1: number;
  num2: number;
  type: 'addition' | 'subtraction';
  isVerticalCandidate: boolean;
  mathVisual?: MathVisualSpec;
}

// 7~10번 슬롯: 6단원 당일 목표 생성기
export function generateUnit126TargetQuestion(
  levelId: number,
  qIndex: number
): Unit126RawQuestion {
  switch (levelId) {
    // ① 10을 만들어 더하기 (원리): 7~8번 10칸 틀(4종 아이콘) 힌트, 9~10번 10 만들기 분할식
    case 1: {
      const a = randInt(6, 9);
      const b = randInt(11 - a, 9);
      const need = 10 - a;
      const rest = b - need;
      if (qIndex === 7 || qIndex === 8) {
        return {
          q: `${a} + ${b} =`,
          ans: a + b,
          num1: a,
          num2: b,
          type: 'addition',
          isVerticalCandidate: false,
          mathVisual: { kind: 'ten-frame', total: a, secondCount: b, mode: 'add' },
        };
      }
      return {
        q: `${a} + ${need} + ${rest} =`,
        ans: a + b,
        num1: a,
        num2: b,
        type: 'addition',
        isVerticalCandidate: false,
      };
    }

    // ② 올림이 있는 (몇) + (몇) — 앞 수 8·9 중심
    case 2: {
      const a = randInt(8, 9);
      const b = randInt(11 - a, 9);
      return {
        q: `${a} + ${b} =`,
        ans: a + b,
        num1: a,
        num2: b,
        type: 'addition',
        isVerticalCandidate: true,
      };
    }

    // ③ 받아올림이 있는 (몇) + (몇) — 전체 (합 11~18)
    case 3: {
      const a = randInt(2, 9);
      const b = randInt(Math.max(2, 11 - a), 9);
      return {
        q: `${a} + ${b} =`,
        ans: a + b,
        num1: a,
        num2: b,
        type: 'addition',
        isVerticalCandidate: true,
      };
    }

    // ④ 10을 이용하여 빼기 (원리): 7~8번 10칸 틀 X표 힌트, 9~10번 10 만들기 분할식
    case 4: {
      const ones = randInt(1, 6);
      const n1 = 10 + ones;
      const n2 = randInt(ones + 1, 9);
      const rest = n2 - ones;
      if (qIndex === 7 || qIndex === 8) {
        return {
          q: `${n1} − ${n2} =`,
          ans: n1 - n2,
          num1: n1,
          num2: n2,
          type: 'subtraction',
          isVerticalCandidate: false,
          mathVisual: { kind: 'ten-frame', total: n1, crossedOut: n2, mode: 'sub' },
        };
      }
      return {
        q: `${n1} − ${ones} − ${rest} =`,
        ans: n1 - n2,
        num1: n1,
        num2: n2,
        type: 'subtraction',
        isVerticalCandidate: false,
      };
    }

    // ⑤ 내림이 있는 (십몇) − (몇) — 11~14에서 빼기
    case 5: {
      const ones = randInt(1, 4);
      const n1 = 10 + ones;
      const n2 = randInt(ones + 1, 9);
      return {
        q: `${n1} − ${n2} =`,
        ans: n1 - n2,
        num1: n1,
        num2: n2,
        type: 'subtraction',
        isVerticalCandidate: true,
      };
    }

    // ⑥ 내림이 있는 (십몇) − (몇) — 11~18 전체
    case 6: {
      const ones = randInt(1, 8);
      const n1 = 10 + ones;
      const n2 = randInt(ones + 1, 9);
      return {
        q: `${n1} − ${n2} =`,
        ans: n1 - n2,
        num1: n1,
        num2: n2,
        type: 'subtraction',
        isVerticalCandidate: true,
      };
    }

    default:
      return {
        q: '8 + 5 =',
        ans: 13,
        num1: 8,
        num2: 5,
        type: 'addition',
        isVerticalCandidate: true,
      };
  }
}

// 7~9단계: 종합 9문항 생성기 (3×3 그리드: 1·2열 세로셈, 3열 가로셈 / 1번 최고 난이도 예시 + 하단 동일 난이도 연습)
function generateUnit6Comprehensive9(levelId: number): Problem[] {
  const problems: Problem[] = [];
  let subPool: number[] = [];
  let stageTitle = '';

  if (levelId === 7) {
    stageTitle = '받아올림 덧셈 집중';
    subPool = [3, 2, 3, 2, 3, 2, 3, 3, 3];
  } else if (levelId === 8) {
    stageTitle = '받아내림 뺄셈 집중';
    subPool = [6, 5, 6, 5, 6, 5, 6, 6, 6];
  } else {
    stageTitle = '6단원 총괄';
    subPool = [6, 3, 2, 5, 3, 6, 6, 3, 5];
  }

  const makeHardCarryAdd = (): Unit126RawQuestion => {
    const a = randInt(6, 8);
    let b = randInt(Math.max(6, 14 - a), 9);
    if (a === b && b < 9) b++;
    return {
      q: `${a} + ${b} =`,
      ans: a + b,
      num1: a,
      num2: b,
      type: 'addition',
      isVerticalCandidate: true,
    };
  };

  const makeHardBorrowSub = (): Unit126RawQuestion => {
    const n1 = randInt(15, 17);
    const n2 = randInt(7, 9);
    return {
      q: `${n1} − ${n2} =`,
      ans: n1 - n2,
      num1: n1,
      num2: n2,
      type: 'subtraction',
      isVerticalCandidate: true,
    };
  };

  const seen = new Set<string>();
  subPool.forEach((lvl, idx) => {
    const no = idx + 1;
    const isCol3 = no % 3 === 0;
    const forceHard = no === 1 || no === 7 || (levelId === 9 && (no === 2 || no === 8));
    const qIdx = ((no - 1) % 4) + 7;
    const gen = () => {
      if (forceHard && lvl === 3) return makeHardCarryAdd();
      if (forceHard && lvl === 6) return makeHardBorrowSub();
      return generateUnit126TargetQuestion(lvl, qIdx);
    };
    let raw = gen();
    for (let attempt = 0; attempt < 50 && seen.has(raw.q); attempt++) {
      raw = gen();
    }
    seen.add(raw.q);

    problems.push({
      id: no,
      stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
      stageName: stageTitle,
      stageSubtitle: Unit_1_2_6_Data.levels.find(l => l.id === lvl)?.title || '6단원 종합',
      stageColor: 'amber',
      type: raw.type,
      format: isCol3 ? 'horizontal' : 'vertical',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  });

  return problems;
}

// 6단원 통합 빌더 함수
export function generateUnit_1_2_6_Problems(targetIdOrNumber: string | number): Problem[] {
  let levelId = 1;
  if (typeof targetIdOrNumber === 'number') {
    levelId = targetIdOrNumber;
  } else {
    const match = targetIdOrNumber.match(/step(\d+)/);
    if (match) {
      levelId = parseInt(match[1], 10);
    }
  }
  if (levelId < 1 || levelId > 9) levelId = 1;

  if (levelId >= 7) return generateUnit6Comprehensive9(levelId);

  const problems: Problem[] = [];
  const seen = new Set<string>();

  // [1~2번] 선수학습: 4단원 10 보수 예열
  for (let i = 1; i <= 2; i++) {
    let raw = generateUnit6Slot1_2(i);
    for (let attempt = 0; attempt < 20 && seen.has(raw.q); attempt++) {
      raw = generateUnit6Slot1_2(i);
    }
    seen.add(raw.q);
    problems.push({
      id: i,
      stage: 1 as ProblemStage,
      stageName: '① 선수 기초',
      stageSubtitle: i === 1 ? '10 만들기 빈칸' : '10에서 빼기 예열',
      stageColor: 'stone',
      type: raw.type,
      format: 'horizontal',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  }

  // [3~4번] 선수학습: 4단원 세 수 계산 (10 모아 더하기·빼기)
  for (let i = 3; i <= 4; i++) {
    let raw = generateUnit6Slot3_4(i);
    for (let attempt = 0; attempt < 25 && seen.has(raw.q); attempt++) {
      raw = generateUnit6Slot3_4(i);
    }
    seen.add(raw.q);
    problems.push({
      id: i,
      stage: 2 as ProblemStage,
      stageName: '② 4단원 선수',
      stageSubtitle: i === 3 ? '10 만들어 세 수 더하기' : '10 만들어 세 수 빼기',
      stageColor: 'sky',
      type: raw.type,
      format: 'horizontal',
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  }

  // [5~6번] 누적복습
  for (let i = 5; i <= 6; i++) {
    let raw = generateUnit6Slot5_6(i, levelId);
    for (let attempt = 0; attempt < 25 && seen.has(raw.q); attempt++) {
      raw = generateUnit6Slot5_6(i, levelId);
    }
    seen.add(raw.q);
    problems.push({
      id: i,
      stage: 3 as ProblemStage,
      stageName: '③ 누적 복습',
      stageSubtitle:
        levelId <= 3 ? '4단원·2단원 덧셈 복습' : '받아올림 (몇) + (몇) 누적',
      stageColor: 'indigo',
      type: raw.type,
      format: 'horizontal',
      num1: raw.isThreeNum ? undefined : raw.num1,
      num2: raw.isThreeNum ? undefined : raw.num2,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  }

  // [7~10번] 6단원 당일 목표 (7~8번 가로식/도식, 9~10번 세로식 가능 문항은 세로식)
  const currentLevel = Unit_1_2_6_Data.levels.find(l => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '오늘의 덧셈과 뺄셈';

  for (let i = 7; i <= 10; i++) {
    let raw = generateUnit126TargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateUnit126TargetQuestion(levelId, i);
    }
    seen.add(raw.q);

    const stageNo = (i <= 8 ? 4 : 5) as ProblemStage;
    // 상단 1~6번 가로셈 · 하단 7~10번(오늘목표) 세로셈 (1·4차시 원리 도식·3수 분할식은 가로 유지)
    const isVertical = raw.isVerticalCandidate;

    problems.push({
      id: i,
      stage: stageNo,
      stageName: i <= 8 ? '④ 오늘 덧셈·뺄셈' : '⑤ 오늘 덧셈·뺄셈',
      stageSubtitle: currentTitle,
      stageColor: 'emerald',
      type: raw.type,
      format: isVertical ? 'vertical' : 'horizontal',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
      mathVisual: isVertical ? undefined : raw.mathVisual,
    });
  }

  return problems;
}
