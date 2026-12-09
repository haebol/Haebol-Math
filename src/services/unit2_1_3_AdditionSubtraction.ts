/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';

/* ==========================================================================
   해볼누적연산 | 2학년 1학기 3단원 [덧셈과 뺄셈] 전용 독립 모듈
   - 1~8단계 (기본 10문항, 2x5 그리드):
     * [1~2번]: 1-2 4단원 10 보수 및 한 자리 올림/내림 예열
     * [3~4번]: 2-1 1단원 세 자리 수 (뛰어 세기, 자릿값) 누적 복습
     * [5~6번]: 1-2 2단원 올림 없는 두 자리 덧뺄셈 감각 누적 복습
     * [7~10번]: 3단원 당일 목표 (올림/내림 조건별 두 자리 연산, 가로셈 50% 세로셈 50% 1:1 구성)
   - 9~11단계 (종합 9문항, 3x3 그리드):
     * 9단계: [종합 1] 받아올림 있는 두 자리 덧셈 종합
     * 10단계: [종합 2] 받아내림 있는 두 자리 뺄셈 종합
     * 11단계: [종합 3] 3단원 총괄 종합
   ========================================================================== */

export const Unit_2_1_3_Data = {
  unitId: '2-1-3',
  unitTitle: '3. 덧셈과 뺄셈',
  levels: [
    { id: 1, title: '① 일의 자리 올림 (두)+(한)', isComp: false },
    { id: 2, title: '② 일의 자리 올림 (두)+(두)', isComp: false },
    { id: 3, title: '③ 십의 자리 올림 (두)+(두)', isComp: false },
    { id: 4, title: '④ 올림이 두 번 있는 (두)+(두)', isComp: false },
    { id: 5, title: '⑤ 십의 자리 내림 (두)−(한)', isComp: false },
    { id: 6, title: '⑥ 십의 자리 내림 (두)−(두)', isComp: false },
    { id: 7, title: '⑦ 덧뺄셈 관계 및 □ 구하기', isComp: false },
    { id: 8, title: '⑧ 세 수의 계산 (두 자리 혼합)', isComp: false },
    { id: 9, title: '⑨ [종합] 받아올림 덧셈', isComp: true },
    { id: 10, title: '⑩ [종합] 받아내림 뺄셈', isComp: true },
    { id: 12, title: '⑪ [종합] 받아올림 두 번 · 0 받아내림 집중', isComp: true },
    { id: 13, title: '⑫ [종합] 덧뺄셈 관계 · □ 구하기 · 세 수 혼합', isComp: true },
    { id: 11, title: '⑬ [종합] 3단원 총괄', isComp: true },
  ],
};

export const UNIT_2_1_3_STEPS: TargetAnalysis[] = Unit_2_1_3_Data.levels.map((lvl) => ({
  id: `unit_2_1_3_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 2103, // 2학년 1학기 3단원 고유 번호
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^[①-⑮\d.]+\s*/, ''),
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: lvl.id >= 5 && lvl.id <= 6 ? 'exists' : 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription: '10 보수 및 올림·내림(1~2번), 세 자리 수(3~4번), 올림 없는 두 자리 덧뺄셈(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_2_1_3_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: lvl.id >= 5,
  },
}));

export function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 1~2번 슬롯: 10 보수 및 기본 덧뺄셈 예열
export function generateUnit213Slot1_2(slotNo: number): { q: string; ans: number } {
  if (slotNo === 1) {
    const a = getRandomInt(4, 9);
    const b = getRandomInt(11 - a, 9);
    return { q: `${a} + ${b} =`, ans: a + b };
  } else {
    const n = getRandomInt(1, 8);
    const sub = getRandomInt(n + 1, 9);
    return { q: `${10 + n} − ${sub} =`, ans: 10 + n - sub };
  }
}

// 3~4번 슬롯: 1-2 6단원 받아올림 (몇)+(몇) / 받아내림 (십몇)−(몇) 필수 선수 보강
export function generateUnit213Slot3_4(slotNo: number): { q: string; ans: number } {
  if (slotNo === 3) {
    const a = getRandomInt(5, 9);
    const b = getRandomInt(11 - a, 9);
    return { q: `${a} + ${b} =`, ans: a + b };
  } else {
    const n = getRandomInt(1, 7);
    const sub = getRandomInt(n + 2, 9);
    return { q: `${10 + n} − ${sub} =`, ans: 10 + n - sub };
  }
}

// 5~6번 슬롯: 올림/내림 없는 두 자리 연산 누적 복습
export function generateUnit213Slot5_6(slotNo: number): { q: string; ans: number } {
  if (slotNo === 5) {
    const t1 = getRandomInt(2, 5), o1 = getRandomInt(1, 4);
    const t2 = getRandomInt(1, 3), o2 = getRandomInt(1, 4);
    const n1 = t1 * 10 + o1, n2 = t2 * 10 + o2;
    return { q: `${n1} + ${n2} =`, ans: n1 + n2 };
  } else {
    const t1 = getRandomInt(4, 7), o1 = getRandomInt(5, 8);
    const t2 = getRandomInt(1, 3), o2 = getRandomInt(1, 4);
    const n1 = t1 * 10 + o1, n2 = t2 * 10 + o2;
    return { q: `${n1} − ${n2} =`, ans: n1 - n2 };
  }
}

export interface Unit213RawQuestion {
  q: string;
  ans: number;
  num1: number;
  num2: number;
  type: 'addition' | 'subtraction';
  isVerticalCandidate?: boolean;
}

// 7~10번 슬롯: 3단원 당일 목표 연산 생성기 (7~8번 가로식, 9~10번 세로식)
// qIndex: 7, 8 (가로식) / 9, 10 (세로식)
export function generateUnit213TargetQuestion(levelId: number, qIndex: number = 7): Unit213RawQuestion {
  const isVertical = qIndex === 9 || qIndex === 10;

  switch (levelId) {
    // ① 일의 자리 올림 있는 (두 자리) + (한 자리)
    case 1: {
      const t = getRandomInt(1, 7);
      const o1 = getRandomInt(3, 9);
      const o2 = getRandomInt(10 - o1, 9); // 일의 자리 합 >= 10
      const n1 = t * 10 + o1;
      const ans = n1 + o2;
      return {
        q: `${n1} + ${o2} =`,
        ans,
        num1: n1,
        num2: o2,
        type: 'addition',
        isVerticalCandidate: isVertical,
      };
    }

    // ② 일의 자리 올림 있는 (두 자리) + (두 자리) (합 < 100)
    case 2: {
      const t1 = getRandomInt(1, 4);
      const t2 = getRandomInt(1, 4); // t1 + t2 <= 8
      const o1 = getRandomInt(3, 9);
      const o2 = getRandomInt(10 - o1, 9);
      const n1 = t1 * 10 + o1;
      const n2 = t2 * 10 + o2;
      const ans = n1 + n2;
      return {
        q: `${n1} + ${n2} =`,
        ans,
        num1: n1,
        num2: n2,
        type: 'addition',
        isVerticalCandidate: isVertical,
      };
    }

    // ③ 십의 자리 올림 있는 (두 자리) + (두 자리) (일의 자리 올림 없음, 합 >= 100)
    case 3: {
      const t1 = getRandomInt(5, 8);
      const t2 = getRandomInt(10 - t1, 9); // t1 + t2 >= 10
      const o1 = getRandomInt(1, 5);
      const o2 = getRandomInt(1, 9 - o1); // o1 + o2 < 10
      const n1 = t1 * 10 + o1;
      const n2 = t2 * 10 + o2;
      const ans = n1 + n2;
      return {
        q: `${n1} + ${n2} =`,
        ans,
        num1: n1,
        num2: n2,
        type: 'addition',
        isVerticalCandidate: isVertical,
      };
    }

    // ④ 올림이 두 번 있는 (두 자리) + (두 자리) (일의 자리 + 십의 자리 올림, 합 >= 100)
    case 4: {
      const t1 = getRandomInt(4, 8);
      const t2 = getRandomInt(9 - t1, 9); // t1 + t2 + 1 >= 10
      const o1 = getRandomInt(4, 9);
      const o2 = getRandomInt(10 - o1, 9); // o1 + o2 >= 10
      const n1 = t1 * 10 + o1;
      const n2 = t2 * 10 + o2;
      const ans = n1 + n2;
      return {
        q: `${n1} + ${n2} =`,
        ans,
        num1: n1,
        num2: n2,
        type: 'addition',
        isVerticalCandidate: isVertical,
      };
    }

    // ⑤ 십의 자리 내림 있는 (두 자리) − (한 자리)
    case 5: {
      const t = getRandomInt(2, 8);
      const o1 = getRandomInt(0, 6);
      const o2 = getRandomInt(o1 + 2, 9); // o1 < o2 => 받아내림
      const n1 = t * 10 + o1;
      const ans = n1 - o2;
      return {
        q: `${n1} − ${o2} =`,
        ans,
        num1: n1,
        num2: o2,
        type: 'subtraction',
        isVerticalCandidate: isVertical,
      };
    }

    // ⑥ 십의 자리 내림 있는 (두 자리) − (두 자리)
    case 6: {
      const t1 = getRandomInt(3, 8);
      const t2 = getRandomInt(1, t1 - 1);
      const o1 = getRandomInt(0, 6);
      const o2 = getRandomInt(o1 + 2, 9); // o1 < o2 => 받아내림
      const n1 = t1 * 10 + o1;
      const n2 = t2 * 10 + o2;
      const ans = n1 - n2;
      return {
        q: `${n1} − ${n2} =`,
        ans,
        num1: n1,
        num2: n2,
        type: 'subtraction',
        isVerticalCandidate: isVertical,
      };
    }

    // ⑦ 덧뺄셈 관계 및 □ 구하기 (7~10번 모두 □ 빈칸 가로식)
    case 7: {
      if (qIndex === 7) {
        // a + [      ] = c
        const a = getRandomInt(18, 45);
        const diff = getRandomInt(15, 38);
        const c = a + diff;
        return {
          q: `${a} + [      ] = ${c}`,
          ans: diff,
          num1: a,
          num2: diff,
          type: 'addition',
          isVerticalCandidate: false,
        };
      } else if (qIndex === 8) {
        // c − [      ] = b
        const c = getRandomInt(45, 85);
        const diff = getRandomInt(16, 35);
        const b = c - diff;
        return {
          q: `${c} − [      ] = ${b}`,
          ans: diff,
          num1: c,
          num2: diff,
          type: 'subtraction',
          isVerticalCandidate: false,
        };
      } else if (qIndex === 9) {
        // [      ] + b = c
        const a = getRandomInt(15, 42);
        const b = getRandomInt(18, 39);
        const c = a + b;
        return {
          q: `[      ] + ${b} = ${c}`,
          ans: a,
          num1: a,
          num2: b,
          type: 'addition',
          isVerticalCandidate: false,
        };
      } else {
        // [      ] − b = a
        const a = getRandomInt(18, 45);
        const b = getRandomInt(15, 38);
        const c = a + b;
        return {
          q: `[      ] − ${b} = ${a}`,
          ans: c,
          num1: c,
          num2: b,
          type: 'subtraction',
          isVerticalCandidate: false,
        };
      }
    }

    // ⑧ 세 수의 계산 (두 자리 혼합, 7~10번 모두 세 수 가로식)
    case 8: {
      if (qIndex === 7) {
        // a + b + c
        const a = getRandomInt(12, 28);
        const b = getRandomInt(11, 24);
        const c = getRandomInt(10, 22);
        const ans = a + b + c;
        return {
          q: `${a} + ${b} + ${c} =`,
          ans,
          num1: a,
          num2: b,
          type: 'addition',
          isVerticalCandidate: false,
        };
      } else if (qIndex === 8) {
        // a + b − c
        const a = getRandomInt(25, 45);
        const b = getRandomInt(15, 30);
        const c = getRandomInt(12, 28);
        const ans = a + b - c;
        return {
          q: `${a} + ${b} − ${c} =`,
          ans,
          num1: a,
          num2: b,
          type: 'addition',
          isVerticalCandidate: false,
        };
      } else if (qIndex === 9) {
        // a − b + c
        const a = getRandomInt(42, 75);
        const b = getRandomInt(14, 32);
        const c = getRandomInt(12, 28);
        const ans = a - b + c;
        return {
          q: `${a} − ${b} + ${c} =`,
          ans,
          num1: a,
          num2: b,
          type: 'subtraction',
          isVerticalCandidate: false,
        };
      } else {
        // a − b − c
        const a = getRandomInt(62, 95);
        const b = getRandomInt(14, 28);
        const c = getRandomInt(12, Math.min(28, a - b - 10));
        const ans = a - b - c;
        return {
          q: `${a} − ${b} − ${c} =`,
          ans,
          num1: a,
          num2: b,
          type: 'subtraction',
          isVerticalCandidate: false,
        };
      }
    }

    default:
      return {
        q: '25 + 37 =',
        ans: 62,
        num1: 25,
        num2: 37,
        type: 'addition',
        isVerticalCandidate: isVertical,
      };
  }
}

// 9~13단계: 종합 9문항 생성기 (9~12단계: 1·2열 세로셈, 3열 가로셈 / 1번 최고 난이도 예시 + 하단 동일 난이도 연습)
export function generateUnit213Comprehensive9(levelId: number): Problem[] {
  const problems: Problem[] = [];
  const seen = new Set<string>();

  const makeZeroBorrow = (isVertical: boolean): Unit213RawQuestion => {
    const t1 = getRandomInt(5, 9);
    const t2 = getRandomInt(1, t1 - 2);
    const o2 = getRandomInt(3, 9);
    const n1 = t1 * 10;
    const n2 = t2 * 10 + o2;
    return {
      q: `${n1} − ${n2} =`,
      ans: n1 - n2,
      num1: n1,
      num2: n2,
      type: 'subtraction',
      isVerticalCandidate: isVertical,
    };
  };

  const makeHardDoubleCarry = (isVertical: boolean): Unit213RawQuestion => {
    const o1 = getRandomInt(6, 9);
    const o2 = getRandomInt(Math.max(5, 11 - o1), 9);
    const t1 = getRandomInt(5, 9);
    const t2 = getRandomInt(Math.max(4, 10 - t1), 9);
    const n1 = t1 * 10 + o1;
    const n2 = t2 * 10 + o2;
    return {
      q: `${n1} + ${n2} =`,
      ans: n1 + n2,
      num1: n1,
      num2: n2,
      type: 'addition',
      isVerticalCandidate: isVertical,
    };
  };

  if (levelId === 12) {
    // [종합] 받아올림 두 번 · 0 받아내림 집중 (1·2열 세로셈, 3열 가로셈 / 1·7번 0 받아내림, 2·8번 받아올림 두 번)
    const slots: Array<'doubleCarry' | 'zeroBorrow'> = [
      'zeroBorrow', 'doubleCarry', 'doubleCarry',
      'doubleCarry', 'zeroBorrow', 'zeroBorrow',
      'zeroBorrow', 'doubleCarry', 'doubleCarry',
    ];
    slots.forEach((mode, idx) => {
      const no = idx + 1;
      const isCol3 = no % 3 === 0;
      const isVertical = !isCol3;
      const gen = () =>
        mode === 'doubleCarry'
          ? (no === 2 || no === 8 ? makeHardDoubleCarry(isVertical) : generateUnit213TargetQuestion(4, isVertical ? 9 : 7))
          : makeZeroBorrow(isVertical);
      let raw = gen();
      for (let attempt = 0; attempt < 50 && seen.has(raw.q); attempt++) {
        raw = gen();
      }
      seen.add(raw.q);

      problems.push({
        id: no,
        stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
        stageName: `[${no}번] ${mode === 'doubleCarry' ? '받아올림 두 번' : '0 받아내림'}`,
        stageSubtitle: mode === 'doubleCarry' ? '올림이 두 번 있는 (두)+(두)' : '일의 자리가 0인 (몇십)−(두)',
        stageColor: 'amber',
        type: raw.type,
        format: isVertical ? 'vertical' : 'horizontal',
        num1: raw.num1,
        num2: raw.num2,
        answer: raw.ans,
        displayStr: raw.q,
        answerStr: String(raw.ans),
      });
    });
    return problems;
  }

  if (levelId === 13) {
    // [종합] 덧뺄셈 관계 · □ 구하기 · 세 수 혼합 집중 (7, 8단계 - 비순수 연산, 기존 유지)
    const subPool = [7, 7, 7, 7, 7, 8, 8, 8, 8];
    subPool.forEach((lvl, idx) => {
      const no = idx + 1;
      const qIdx = 7 + (idx % 4);
      let raw = generateUnit213TargetQuestion(lvl, qIdx);
      for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
        raw = generateUnit213TargetQuestion(lvl, qIdx);
      }
      seen.add(raw.q);
      problems.push({
        id: no,
        stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
        stageName: `[${no}번] □ 구하기·세 수 혼합`,
        stageSubtitle: Unit_2_1_3_Data.levels.find((l) => l.id === lvl)?.title || '3단원 종합',
        stageColor: 'amber',
        type: raw.type,
        format: 'horizontal',
        num1: raw.num1,
        num2: raw.num2,
        answer: raw.ans,
        displayStr: raw.q,
        answerStr: String(raw.ans),
      });
    });
    return problems;
  }

  let subPool: Array<number | 'zeroBorrow'> = [];
  let stageTitle = '';

  if (levelId === 9) {
    // [종합 1] 받아올림 있는 두 자리 덧셈 종합 (1·7번 올림 2회 최고 난이도)
    stageTitle = '받아올림 덧셈 종합';
    subPool = [4, 2, 1, 3, 4, 2, 4, 3, 4];
  } else if (levelId === 10) {
    // [종합 2] 받아내림 있는 두 자리 뺄셈 종합 (1·7번 0 받아내림 최고 난이도, 순수 뺄셈)
    stageTitle = '받아내림 뺄셈 종합';
    subPool = ['zeroBorrow', 6, 5, 6, 5, 6, 'zeroBorrow', 6, 5];
  } else {
    // [종합 3] 3단원 총괄 종합 (1·7번 0 받아내림, 2·8번 올림 두 번, 3·6·9번 가로셈)
    stageTitle = '3단원 덧셈·뺄셈 총괄';
    subPool = ['zeroBorrow', 4, 2, 5, 3, 6, 'zeroBorrow', 4, 8];
  }

  subPool.forEach((slot, idx) => {
    const no = idx + 1;
    const isCol3 = no % 3 === 0;
    const isVertical = !isCol3;
    const qIdx = isVertical ? (no % 4 === 0 ? 10 : 9) : (no % 4 === 3 ? 8 : 7);
    const gen = (): Unit213RawQuestion => {
      if (slot === 'zeroBorrow') return makeZeroBorrow(isVertical);
      if (slot === 4 && (no === 1 || no === 7 || (levelId === 11 && (no === 2 || no === 8)))) {
        return makeHardDoubleCarry(isVertical);
      }
      return generateUnit213TargetQuestion(slot, qIdx);
    };
    let raw = gen();
    for (let attempt = 0; attempt < 50 && seen.has(raw.q); attempt++) {
      raw = gen();
    }
    seen.add(raw.q);

    problems.push({
      id: no,
      stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
      stageName: `[${no}번] ${stageTitle}`,
      stageSubtitle:
        slot === 'zeroBorrow'
          ? '일의 자리가 0인 (몇십)−(두)'
          : Unit_2_1_3_Data.levels.find((l) => l.id === slot)?.title || '3단원 종합',
      stageColor: 'amber',
      type: raw.type,
      format: isVertical ? 'vertical' : 'horizontal',
      horizontalExpr: isCol3 && slot === 8 ? raw.q : undefined,
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  });

  return problems;
}

// 3단원 통합 빌더 함수
export function generateUnit_2_1_3_Problems(targetIdOrNumber: string | number): Problem[] {
  let levelId = 1;
  if (typeof targetIdOrNumber === 'number') {
    levelId = targetIdOrNumber;
  } else {
    const match = targetIdOrNumber.match(/step(\d+)/);
    if (match) {
      levelId = parseInt(match[1], 10);
    }
  }
  if (levelId < 1 || levelId > 13) levelId = 1;

  if (levelId >= 9) return generateUnit213Comprehensive9(levelId);

  const problems: Problem[] = [];

  // [1~2번] 1-2 4단원 10 보수 및 한 자리 올림/내림 예열
  for (let i = 1; i <= 2; i++) {
    const raw = generateUnit213Slot1_2(i);
    problems.push({
      id: i,
      stage: 1 as ProblemStage,
      stageName: '① 선수 기초',
      stageSubtitle: '10 보수 및 한 자리 올림/내림 예열',
      stageColor: 'rose',
      type: 'wordProblem',
      format: 'horizontal',
      num1: i,
      num2: 1,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  }

  // [3~4번] 1-2 6단원 받아올림·받아내림 한 자리 필수 선수 보강
  const seen34 = new Set<string>(problems.map(p => p.displayStr || ''));
  for (let i = 3; i <= 4; i++) {
    let raw = generateUnit213Slot3_4(i);
    for (let att = 0; att < 25 && seen34.has(raw.q); att++) {
      raw = generateUnit213Slot3_4(i);
    }
    seen34.add(raw.q);
    problems.push({
      id: i,
      stage: 2 as ProblemStage,
      stageName: '② 선수 보강',
      stageSubtitle: i === 3 ? '받아올림 (몇) + (몇)' : '받아내림 (십몇) − (몇)',
      stageColor: 'amber',
      type: i === 3 ? 'addition' : 'subtraction',
      format: 'horizontal',
      horizontalExpr: raw.q,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  }

  // [5~6번] 직전 차시 두 자리 덧뺄셈 누적 복습 (1차시만 올림 없는 두 자리 덧뺄셈 복습)
  if (levelId <= 1) {
    for (let i = 5; i <= 6; i++) {
      const raw = generateUnit213Slot5_6(i);
      problems.push({
        id: i,
        stage: 3 as ProblemStage,
        stageName: '③ 2단원 누적',
        stageSubtitle: '올림 없는 두 자리 덧뺄셈',
        stageColor: 'indigo',
        type: i === 5 ? 'addition' : 'subtraction',
        format: 'horizontal',
        horizontalExpr: raw.q,
        answer: raw.ans,
        displayStr: raw.q,
        answerStr: String(raw.ans),
      });
    }
  } else {
    const seenPrev213 = new Set<string>();
    for (let i = 5; i <= 6; i++) {
      let raw = generateUnit213TargetQuestion(levelId - 1, i + 2);
      for (let att = 0; att < 25 && seenPrev213.has(raw.q); att++) {
        raw = generateUnit213TargetQuestion(levelId - 1, i + 2);
      }
      seenPrev213.add(raw.q);
      problems.push({
        id: i,
        stage: 3 as ProblemStage,
        stageName: '③ 직전 복습',
        stageSubtitle: '직전 차시 두 자리 덧뺄셈',
        stageColor: 'indigo',
        type: raw.type,
        format: 'horizontal',
        num1: raw.num1,
        num2: raw.num2,
        answer: raw.ans,
        displayStr: raw.q,
        answerStr: String(raw.ans),
      });
    }
  }

  // [7~10번] 3단원 당일 목표 (7~8번 가로식, 9~10번 세로식)
  // 7, 8번: 가로셈 (horizontal)
  // 9, 10번: 세로셈 (vertical)
  const currentLevel = Unit_2_1_3_Data.levels.find((l) => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '오늘의 덧셈과 뺄셈';
  const seenTargets = new Set<string>();
  for (let i = 7; i <= 10; i++) {
    let raw = generateUnit213TargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seenTargets.has(raw.q); attempt++) {
      raw = generateUnit213TargetQuestion(levelId, i);
    }
    seenTargets.add(raw.q);
    const isVertical = (i === 9 || i === 10) && (raw.isVerticalCandidate ?? true);
    const stageNo = (i <= 8 ? 4 : 5) as ProblemStage;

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
    });
  }

  return problems;
}
