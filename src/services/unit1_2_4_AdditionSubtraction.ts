/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage, MathVisualSpec } from '../types/math';

/* ==========================================================================
   해볼누적연산 | 1학년 2학기 4단원 [덧셈과 뺄셈(2)] 전용 독립 모듈
   - 2022 개정 초등 수학 1-2 4단원 핵심:
     세 수의 덧셈·뺄셈, 10이 되는 더하기, 10에서 빼기, 10을 만들어 세 수 더하기
     (받아올림 (몇)+(몇) · 받아내림 (십몇)-(몇)은 6단원 [덧셈과 뺄셈(3)]으로 정통 분리)
   - 1~5단계 (기본 10문항, 2×5 그리드):
     * [1~2번]: 10의 보수 예열 (10 만들기 / 10에서 빼기)
     * [3~4번]: 2단원 올림·내림 없는 두 자리 덧뺄셈 누적 복습
     * [5~6번]: 누적 복습 (1단계는 2단원 두 자리, 2단계 이상은 세 수의 계산)
     * [7~10번]: 4단원 당일 목표
   - 6~8단계 (종합 9문항, 3×3 그리드):
     * ⑥ [종합] 세 수의 덧셈과 뺄셈
     * ⑦ [종합] 10 만들기·10에서 빼기
     * ⑧ [종합] 4단원 총괄
   ========================================================================== */

export const Unit_1_2_4_Data = {
  unitId: '1-2-4',
  unitTitle: '4. 덧셈과 뺄셈(2)',
  levels: [
    { id: 1, title: '① 세 수의 덧셈', isComp: false },
    { id: 2, title: '② 세 수의 뺄셈과 혼합 계산', isComp: false },
    { id: 3, title: '③ 10이 되는 더하기 (10 만들기)', isComp: false },
    { id: 4, title: '④ 10에서 빼기', isComp: false },
    { id: 5, title: '⑤ 10을 만들어 세 수 더하기', isComp: false },
    { id: 6, title: '⑥ [종합] 세 수의 덧셈과 뺄셈', isComp: true },
    { id: 7, title: '⑦ [종합] 10 만들기·10에서 빼기', isComp: true },
    { id: 8, title: '⑧ [종합] 4단원 총괄', isComp: true },
  ],
};

export const UNIT_1_2_4_STEPS: TargetAnalysis[] = Unit_1_2_4_Data.levels.map((lvl) => ({
  id: `unit_1_2_4_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 1204, // 1학년 2학기 4단원 고유 번호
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
  prerequisiteDescription: '10 보수(1~2번), 2단원 두 자리 덧뺄셈(3~4번), 세 수 계산(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_1_2_4_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: false,
  },
}));

export function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 1~2번 슬롯: 10 보수 예열
export function generateUnit4Slot1_2(slotNo: number): {
  q: string;
  ans: number;
  num1: number;
  num2: number;
} {
  const n = getRandomInt(1, 9);
  return slotNo === 1
    ? { q: `${n} + [      ] = 10`, ans: 10 - n, num1: n, num2: 10 - n }
    : { q: `10 − ${n} =`, ans: 10 - n, num1: 10, num2: n };
}

// 3~4번 슬롯: 한 자리 수 가르기 + 10+몇 / 십몇−몇 (10 만들어 더하기·빼기 직결)
export function generateUnit4Slot3_4(slotNo: number): {
  q: string;
  ans: number;
  num1: number;
  num2: number;
} {
  if (slotNo === 3) {
    const whole = getRandomInt(5, 9);
    const part = getRandomInt(1, whole - 1);
    return { q: `${whole} = ${part} + [   ]`, ans: whole - part, num1: whole, num2: part };
  }
  const k = getRandomInt(2, 9);
  if (Math.random() < 0.5) {
    return { q: `10 + ${k} =`, ans: 10 + k, num1: 10, num2: k };
  }
  return { q: `${10 + k} − ${k} =`, ans: 10, num1: 10 + k, num2: k };
}

// 5~6번 슬롯: 누적 복습 (1단계는 2단원 두 자리 덧뺄셈, 2단계부터 세 수 계산 복습)
export function generateUnit4Slot5_6(
  slotNo: number,
  levelId: number = 2
): {
  q: string;
  ans: number;
  num1?: number;
  num2?: number;
  type: 'addition' | 'subtraction';
} {
  if (levelId === 1) {
    if (slotNo === 5) {
      const t1 = getRandomInt(1, 4), o1 = getRandomInt(1, 5);
      const t2 = getRandomInt(1, 4), o2 = getRandomInt(1, 9 - o1);
      const n1 = t1 * 10 + o1, n2 = t2 * 10 + o2;
      return { q: `${n1} + ${n2} =`, ans: n1 + n2, num1: n1, num2: n2, type: 'addition' };
    }
    const t1 = getRandomInt(4, 8), o1 = getRandomInt(4, 9);
    const t2 = getRandomInt(1, t1 - 1), o2 = getRandomInt(1, o1 - 1);
    const n1 = t1 * 10 + o1, n2 = t2 * 10 + o2;
    return { q: `${n1} − ${n2} =`, ans: n1 - n2, num1: n1, num2: n2, type: 'subtraction' };
  }
  if (slotNo === 5) {
    const a = getRandomInt(1, 4);
    const b = getRandomInt(1, 3);
    const c = getRandomInt(1, 2);
    return { q: `${a} + ${b} + ${c} =`, ans: a + b + c, type: 'addition' };
  }
  const a = getRandomInt(6, 9);
  const b = getRandomInt(1, 3);
  const c = getRandomInt(1, Math.min(3, a - b - 1));
  return { q: `${a} − ${b} − ${c} =`, ans: a - b - c, type: 'subtraction' };
}

export interface Unit4RawQuestion {
  q: string;
  ans: number;
  num1: number;
  num2: number;
  type: 'addition' | 'subtraction';
  isVerticalCandidate: boolean;
  mathVisual?: MathVisualSpec;
}

// 7~10번 슬롯: 4단원 당일 목표 생성기
export function generateUnit4TargetQuestion(levelId: number, qIndex: number): Unit4RawQuestion {
  switch (levelId) {
    // ① 세 수의 덧셈 (합 10 이하)
    case 1: {
      const a = getRandomInt(1, 4);
      const b = getRandomInt(1, 3);
      const c = getRandomInt(1, Math.min(4, 10 - a - b));
      return {
        q: `${a} + ${b} + ${c} =`,
        ans: a + b + c,
        num1: a + b,
        num2: c,
        type: 'addition',
        isVerticalCandidate: false,
      };
    }

    // ② 세 수의 뺄셈과 혼합 계산
    case 2: {
      if (qIndex === 7 || qIndex === 8) {
        const a = getRandomInt(6, 9);
        const b = getRandomInt(1, 3);
        const c = getRandomInt(1, Math.min(3, a - b - 1));
        return {
          q: `${a} − ${b} − ${c} =`,
          ans: a - b - c,
          num1: a - b,
          num2: c,
          type: 'subtraction',
          isVerticalCandidate: false,
        };
      }
      if (qIndex === 9) {
        const a = getRandomInt(2, 5);
        const b = getRandomInt(2, 4);
        const c = getRandomInt(1, a + b - 2);
        return {
          q: `${a} + ${b} − ${c} =`,
          ans: a + b - c,
          num1: a + b,
          num2: c,
          type: 'subtraction',
          isVerticalCandidate: false,
        };
      }
      const a = getRandomInt(5, 9);
      const b = getRandomInt(1, a - 2);
      const c = getRandomInt(1, 4);
      return {
        q: `${a} − ${b} + ${c} =`,
        ans: a - b + c,
        num1: a - b,
        num2: c,
        type: 'addition',
        isVerticalCandidate: false,
      };
    }

    // ③ 10이 되는 더하기 (10 만들기 빈칸 — 7~8번 10칸 모형 힌트, 9~10번 순수 빈칸식)
    case 3: {
      const a = getRandomInt(1, 9);
      const b = 10 - a;
      return {
        q: `${a} + [      ] = 10`,
        ans: b,
        num1: a,
        num2: b,
        type: 'addition',
        isVerticalCandidate: false,
        mathVisual:
          qIndex === 7 || qIndex === 8
            ? { kind: 'ten-frame', total: a, mode: 'make10' }
            : undefined,
      };
    }

    // ④ 10에서 빼기 (7~8번 가로식, 9~10번 세로식)
    case 4: {
      const a = getRandomInt(1, 9);
      return {
        q: `10 − ${a} =`,
        ans: 10 - a,
        num1: 10,
        num2: a,
        type: 'subtraction',
        isVerticalCandidate: true,
      };
    }

    // ⑤ 10을 만들어 세 수 더하기 (두 수를 먼저 모아 10 만들기: 예 6 + 4 + 3, 7 + 5 + 3)
    case 5: {
      const a = getRandomInt(2, 8);
      const partner = 10 - a;
      const extra = getRandomInt(1, 8);
      if (qIndex === 7 || qIndex === 8) {
        return {
          q: `${a} + ${partner} + ${extra} =`,
          ans: 10 + extra,
          num1: 10,
          num2: extra,
          type: 'addition',
          isVerticalCandidate: false,
        };
      }
      return {
        q: `${a} + ${extra} + ${partner} =`,
        ans: 10 + extra,
        num1: 10,
        num2: extra,
        type: 'addition',
        isVerticalCandidate: false,
      };
    }

    default:
      return {
        q: '6 + 4 + 3 =',
        ans: 13,
        num1: 10,
        num2: 3,
        type: 'addition',
        isVerticalCandidate: false,
      };
  }
}

// 6~8단계: 종합 9문항 생성기 (3×3 그리드: 7·8단계는 1·2열 세로셈 + 3열 가로셈, 6단계는 세 수의 연산 통일 / 1번 최고 난이도 예시 + 하단 동일 난이도 연습)
export function generateUnit4Comprehensive9(levelId: number): Problem[] {
  const problems: Problem[] = [];
  const seen = new Set<string>();

  const makeMake10AddVertical = (hard: boolean): Unit4RawQuestion => {
    const a = hard ? getRandomInt(6, 8) : getRandomInt(2, 9);
    const b = 10 - a;
    return {
      q: `${a} + ${b} =`,
      ans: 10,
      num1: a,
      num2: b,
      type: 'addition',
      isVerticalCandidate: true,
    };
  };

  const makeSubFrom10Vertical = (hard: boolean): Unit4RawQuestion => {
    const a = hard ? getRandomInt(6, 9) : getRandomInt(1, 9);
    return {
      q: `10 − ${a} =`,
      ans: 10 - a,
      num1: 10,
      num2: a,
      type: 'subtraction',
      isVerticalCandidate: true,
    };
  };

  const makeHardMixed3 = (): Unit4RawQuestion => {
    if (Math.random() < 0.5) {
      const a = getRandomInt(4, 6);
      const b = getRandomInt(3, 5);
      const c = getRandomInt(3, a + b - 2);
      return {
        q: `${a} + ${b} − ${c} =`,
        ans: a + b - c,
        num1: a + b,
        num2: c,
        type: 'subtraction',
        isVerticalCandidate: false,
      };
    }
    const a = getRandomInt(7, 9);
    const b = getRandomInt(3, a - 2);
    const c = getRandomInt(3, 5);
    return {
      q: `${a} − ${b} + ${c} =`,
      ans: a - b + c,
      num1: a - b,
      num2: c,
      type: 'addition',
      isVerticalCandidate: false,
    };
  };

  const make10Sum3NonAdjacent = (): Unit4RawQuestion => {
    const a = getRandomInt(2, 8);
    const partner = 10 - a;
    let extra = getRandomInt(2, 8);
    while (extra === partner) extra = getRandomInt(2, 8);
    return {
      q: `${a} + ${extra} + ${partner} =`,
      ans: 10 + extra,
      num1: 10,
      num2: extra,
      type: 'addition',
      isVerticalCandidate: false,
    };
  };

  if (levelId === 6) {
    // ⑥ [종합] 세 수의 덧셈과 뺄셈: 1번·7번 최고 난이도(덧뺄셈 혼합 세 수), 나머지 세 수 덧셈·뺄셈 골고루
    const subPool = [2, 1, 1, 2, 1, 2, 2, 1, 2];
    subPool.forEach((lvl, idx) => {
      const no = idx + 1;
      const forceHard = no === 1 || no === 7;
      const qIdx = ((no - 1) % 4) + 7;
      const gen = () => (forceHard ? makeHardMixed3() : generateUnit4TargetQuestion(lvl, qIdx));
      let raw = gen();
      for (let attempt = 0; attempt < 50 && seen.has(raw.q); attempt++) {
        raw = gen();
      }
      seen.add(raw.q);

      problems.push({
        id: no,
        stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
        stageName: `[${no}번] 세 수의 덧셈과 뺄셈 종합`,
        stageSubtitle: Unit_1_2_4_Data.levels.find(l => l.id === lvl)?.title || '4단원 종합',
        stageColor: 'amber',
        type: raw.type,
        format: 'horizontal',
        horizontalExpr: raw.q,
        num1: raw.num1,
        num2: raw.num2,
        answer: raw.ans,
        displayStr: raw.q,
        answerStr: String(raw.ans),
      });
    });
    return problems;
  }

  // ⑦ [종합] 10 만들기·10에서 빼기 / ⑧ [종합] 4단원 총괄
  // 1·2열(1,2,4,5,7,8번) = 세로셈 (10에서 빼기 / 합이 10인 덧셈), 3열(3,6,9번) = 가로셈 (10 만들어 세 수 더하기 / 혼합 세 수)
  const stageTitle = levelId === 7 ? '10 만들기·10에서 빼기 종합' : '4단원 총괄';
  for (let no = 1; no <= 9; no++) {
    const isCol3 = no % 3 === 0;
    const forceHard = no === 1 || no === 7;
    const gen = (): { raw: Unit4RawQuestion; lvl: number; useHorizExpr?: boolean } => {
      if (!isCol3) {
        // 1열(1,4,7) = 10에서 빼기(받아내림), 2열(2,5,8) = 합이 10이 되는 더하기(받아올림)
        const isSub = no % 3 === 1;
        return {
          raw: isSub ? makeSubFrom10Vertical(forceHard) : makeMake10AddVertical(no === 2 || no === 8),
          lvl: isSub ? 4 : 3,
        };
      }
      // 3열(3,6,9) = 가로셈
      if (levelId === 7) {
        if (no === 3) {
          const a = getRandomInt(2, 8);
          return {
            raw: {
              q: `${a} + [      ] = 10`,
              ans: 10 - a,
              num1: a,
              num2: 10 - a,
              type: 'addition',
              isVerticalCandidate: false,
            },
            lvl: 3,
          };
        }
        return { raw: make10Sum3NonAdjacent(), lvl: 5, useHorizExpr: true };
      }
      // levelId === 8 총괄 3열: 3번 세 수 덧셈, 6번 10 만들어 세 수 더하기, 9번 세 수 혼합
      if (no === 3) return { raw: generateUnit4TargetQuestion(1, 7), lvl: 1, useHorizExpr: true };
      if (no === 6) return { raw: make10Sum3NonAdjacent(), lvl: 5, useHorizExpr: true };
      return { raw: makeHardMixed3(), lvl: 2, useHorizExpr: true };
    };

    let built = gen();
    for (let attempt = 0; attempt < 50 && seen.has(built.raw.q); attempt++) {
      built = gen();
    }
    seen.add(built.raw.q);

    problems.push({
      id: no,
      stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
      stageName: `[${no}번] ${stageTitle}`,
      stageSubtitle: Unit_1_2_4_Data.levels.find(l => l.id === built.lvl)?.title || '4단원 종합',
      stageColor: 'amber',
      type: built.raw.type,
      format: isCol3 ? 'horizontal' : 'vertical',
      horizontalExpr: isCol3 && built.useHorizExpr ? built.raw.q : undefined,
      num1: built.raw.num1,
      num2: built.raw.num2,
      answer: built.raw.ans,
      displayStr: built.raw.q,
      answerStr: String(built.raw.ans),
    });
  }

  return problems;
}

// 4단원 통합 빌더 함수
export function generateUnit_1_2_4_Problems(targetIdOrNumber: string | number): Problem[] {
  let levelId = 1;
  if (typeof targetIdOrNumber === 'number') {
    levelId = targetIdOrNumber;
  } else {
    const match = targetIdOrNumber.match(/step(\d+)/);
    if (match) {
      levelId = parseInt(match[1], 10);
    }
  }
  if (levelId < 1 || levelId > 8) levelId = 1;

  if (levelId >= 6) return generateUnit4Comprehensive9(levelId);

  const problems: Problem[] = [];

  // [1~2번] 10 보수 예열
  for (let i = 1; i <= 2; i++) {
    const raw = generateUnit4Slot1_2(i);
    problems.push({
      id: i,
      stage: 1 as ProblemStage,
      stageName: '① 선수 기초',
      stageSubtitle: i === 1 ? '10 만들기 빈칸' : '10에서 빼기 예열',
      stageColor: 'stone',
      type: i === 1 ? 'addition' : 'subtraction',
      format: 'horizontal',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  }

  // [3~4번] 한 자리 수 가르기 · 10+몇 / 십몇−몇 (10 만들어 더하기·빼기 직결)
  for (let i = 3; i <= 4; i++) {
    const raw = generateUnit4Slot3_4(i);
    problems.push({
      id: i,
      stage: 2 as ProblemStage,
      stageName: '② 10 만들기 선수',
      stageSubtitle: i === 3 ? '한 자리 수 가르기' : '10과 한 자리 수의 합·차',
      stageColor: 'sky',
      type: raw.q.includes('−') ? 'subtraction' : 'addition',
      format: 'horizontal',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  }

  // [5~6번] 누적 복습 (1단계는 2단원 두 자리 덧뺄셈, 2단계 이상은 세 수의 계산)
  const seenReview = new Set<string>();
  for (let i = 5; i <= 6; i++) {
    let raw = generateUnit4Slot5_6(i, levelId);
    for (let attempt = 0; attempt < 25 && seenReview.has(raw.q); attempt++) {
      raw = generateUnit4Slot5_6(i, levelId);
    }
    seenReview.add(raw.q);
    problems.push({
      id: i,
      stage: 3 as ProblemStage,
      stageName: levelId === 1 ? '③ 2단원 누적' : '③ 세 수 계산 누적',
      stageSubtitle: levelId === 1 ? '올림·내림 없는 두 자리 덧뺄셈' : '세 수의 덧셈·뺄셈 감각 유지',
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

  // [7~10번] 4단원 당일 목표
  const currentLevel = Unit_1_2_4_Data.levels.find(l => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '오늘의 덧셈과 뺄셈';
  const seenTargets = new Set<string>(problems.map(p => p.displayStr));

  for (let i = 7; i <= 10; i++) {
    let raw = generateUnit4TargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seenTargets.has(raw.q); attempt++) {
      raw = generateUnit4TargetQuestion(levelId, i);
    }
    seenTargets.add(raw.q);
    const stageNo = (i <= 8 ? 4 : 5) as ProblemStage;
    const isVertical = (i === 9 || i === 10) && raw.isVerticalCandidate;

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
