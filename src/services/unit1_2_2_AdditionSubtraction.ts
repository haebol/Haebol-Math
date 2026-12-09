/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { gwaWa } from '../utils/koreanJosa';

/* ==========================================================================
   해볼누적연산 | 1학년 2학기 2단원 [덧셈과 뺄셈(1)] 전용 독립 모듈
   - 1~8단계 (기본 10문항, 2x5 그리드):
     * [1~2번]: 1-1 3단원 9 이하 덧뺄셈 감각 예열
     * [3~4번]: 1-2 1단원 100까지의 수 (몇십, 1 큰 수/작은 수) 누적 복습
     * [5~6번]: 10 가르기·모으기 감각 유지
     * [7~10번]: 2단원 당일 목표 (받아올림/내림 없는 두 자리 연산)
   - 9~11단계 (종합 9문항, 3x3 그리드):
     * 9단계: [종합 1] 올림 없는 두 자리 덧셈 종합
     * 10단계: [종합 2] 내림 없는 두 자리 뺄셈 종합
     * 11단계: [종합 3] 2단원 총괄 종합
   ========================================================================== */

export const Unit_1_2_2_Data = {
  unitId: '1-2-2',
  unitTitle: '2. 덧셈과 뺄셈(1)',
  levels: [
    { id: 1, title: '① (몇십) + (몇십)', isComp: false },
    { id: 2, title: '② (몇십몇) + (몇) (올림 없음)', isComp: false },
    { id: 3, title: '③ (몇십몇) + (몇십) (올림 없음)', isComp: false },
    { id: 4, title: '④ (몇십몇) + (몇십몇) (올림 없음)', isComp: false },
    { id: 5, title: '⑤ (몇십) − (몇십)', isComp: false },
    { id: 6, title: '⑥ (몇십몇) − (몇) (내림 없음)', isComp: false },
    { id: 7, title: '⑦ (몇십몇) − (몇십) (내림 없음)', isComp: false },
    { id: 8, title: '⑧ (몇십몇) − (몇십몇) (내림 없음)', isComp: false },
    { id: 9, title: '⑨ [종합] 덧셈(1)', isComp: true },
    { id: 10, title: '⑩ [종합] 뺄셈(1)', isComp: true },
    { id: 11, title: '⑪ [종합] 2단원 총괄', isComp: true },
  ],
};

export const UNIT_1_2_2_STEPS: TargetAnalysis[] = Unit_1_2_2_Data.levels.map((lvl) => ({
  id: `unit_1_2_2_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 1202, // 1학년 2학기 2단원 고유 번호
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
  prerequisiteDescription: '한 자리 덧뺄셈(1~2번), 100까지의 수(3~4번), 10 가르기(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_1_2_2_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: false,
  },
}));

export function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 1~2번 슬롯: 한 자리 덧뺄셈 예열
export function generateUnit2Slot1_2(slotNo: number): { q: string; ans: number; num1: number; num2: number } {
  if (slotNo === 1) {
    const a = getRandomInt(2, 5);
    const b = getRandomInt(1, 4);
    return { q: `${a} + ${b} =`, ans: a + b, num1: a, num2: b };
  } else {
    const a = getRandomInt(5, 9);
    const b = getRandomInt(1, 4);
    return { q: `${a} − ${b} =`, ans: a - b, num1: a, num2: b };
  }
}

// 3~4번 슬롯: 십의 자리·일의 자리 자릿값 조합 예열 (올림·내림 없는 두 자리 덧뺄셈 직결)
export function generateUnit2Slot3_4(slotNo: number): { q: string; ans: number; num1: number; num2: number } {
  const tens = getRandomInt(2, 8);
  const ones = getRandomInt(1, 9);
  if (slotNo === 3) {
    return { q: `10이 ${tens}개, 1이 ${ones}개이면 [   ]`, ans: tens * 10 + ones, num1: tens * 10, num2: ones };
  } else {
    return { q: `${tens * 10} + ${ones} =`, ans: tens * 10 + ones, num1: tens * 10, num2: ones };
  }
}

// 5~6번 슬롯: 10 가르기 누적 복습
export function generateUnit2Slot5_6(_slotNo: number): { q: string; ans: number } {
  const p1 = getRandomInt(1, 9);
  return { q: `10을 가르면 ${p1}${gwaWa(p1)} [      ]`, ans: 10 - p1 };
}

export interface Unit2RawQuestion {
  q: string;
  ans: number;
  num1: number;
  num2: number;
  type: 'addition' | 'subtraction';
}

// 7~10번 슬롯: 2단원 당일 목표 생성기
export function generateUnit2TargetQuestion(levelId: number, _qIndex?: number): Unit2RawQuestion {
  switch (levelId) {
    // ① (몇십) + (몇십)
    case 1: {
      const a = getRandomInt(1, 4) * 10;
      const b = getRandomInt(1, 5) * 10;
      return { q: `${a} + ${b} =`, ans: a + b, num1: a, num2: b, type: 'addition' };
    }

    // ② (몇십몇) + (몇) (받아올림 없음)
    case 2: {
      const t = getRandomInt(2, 7) * 10;
      const o1 = getRandomInt(1, 5);
      const o2 = getRandomInt(1, 9 - o1);
      const n1 = t + o1;
      return { q: `${n1} + ${o2} =`, ans: n1 + o2, num1: n1, num2: o2, type: 'addition' };
    }

    // ③ (몇십몇) + (몇십) (받아올림 없음)
    case 3: {
      const t1 = getRandomInt(1, 4) * 10;
      const o = getRandomInt(1, 9);
      const t2 = getRandomInt(1, 4) * 10;
      const n1 = t1 + o;
      return { q: `${n1} + ${t2} =`, ans: n1 + t2, num1: n1, num2: t2, type: 'addition' };
    }

    // ④ (몇십몇) + (몇십몇) (받아올림 없음)
    case 4: {
      const t1 = getRandomInt(1, 4), o1 = getRandomInt(1, 5);
      const t2 = getRandomInt(1, 4), o2 = getRandomInt(1, 9 - o1);
      const n1 = t1 * 10 + o1, n2 = t2 * 10 + o2;
      return { q: `${n1} + ${n2} =`, ans: n1 + n2, num1: n1, num2: n2, type: 'addition' };
    }

    // ⑤ (몇십) − (몇십)
    case 5: {
      const a = getRandomInt(3, 9) * 10;
      const b = getRandomInt(1, a / 10 - 1) * 10;
      return { q: `${a} − ${b} =`, ans: a - b, num1: a, num2: b, type: 'subtraction' };
    }

    // ⑥ (몇십몇) − (몇) (받아내림 없음)
    case 6: {
      const t = getRandomInt(2, 8) * 10;
      const o1 = getRandomInt(3, 9);
      const o2 = getRandomInt(1, o1);
      const n1 = t + o1;
      return { q: `${n1} − ${o2} =`, ans: n1 - o2, num1: n1, num2: o2, type: 'subtraction' };
    }

    // ⑦ (몇십몇) − (몇십) (받아내림 없음)
    case 7: {
      const t1 = getRandomInt(3, 8) * 10;
      const o = getRandomInt(1, 9);
      const t2 = getRandomInt(1, t1 / 10 - 1) * 10;
      const n1 = t1 + o;
      return { q: `${n1} − ${t2} =`, ans: n1 - t2, num1: n1, num2: t2, type: 'subtraction' };
    }

    // ⑧ (몇십몇) − (몇십몇) (받아내림 없음)
    case 8: {
      const t1 = getRandomInt(3, 8), o1 = getRandomInt(3, 9);
      const t2 = getRandomInt(1, t1 - 1), o2 = getRandomInt(1, o1);
      const n1 = t1 * 10 + o1, n2 = t2 * 10 + o2;
      return { q: `${n1} − ${n2} =`, ans: n1 - n2, num1: n1, num2: n2, type: 'subtraction' };
    }

    default:
      return { q: '20 + 30 =', ans: 50, num1: 20, num2: 30, type: 'addition' };
  }
}

// 9~11단계: 종합 9문항 생성기 (3x3 그리드: 1·2열 세로셈, 3열 가로셈 / 1번 최고 난이도 예시 + 하단 동일 난이도 연습)
export function generateUnit2Comprehensive9(levelId: number): Problem[] {
  const problems: Problem[] = [];
  let subPool: number[] = [];
  let stageTitle = '';

  if (levelId === 9) {
    // 덧셈 종합: 1번·7번 최고 난이도 (몇십몇)+(몇십몇), 3·6·9번 가로셈
    stageTitle = '두 자리 덧셈 종합';
    subPool = [4, 2, 1, 3, 4, 2, 4, 3, 4];
  } else if (levelId === 10) {
    // 뺄셈 종합: 1번·7번 최고 난이도 (몇십몇)-(몇십몇), 3·6·9번 가로셈
    stageTitle = '두 자리 뺄셈 종합';
    subPool = [8, 6, 5, 7, 8, 6, 8, 7, 8];
  } else {
    // 2단원 총괄 종합: 1번·7번 최고 난이도 (몇십몇)-(몇십몇), 2번·8번 (몇십몇)+(몇십몇), 3·6·9번 가로셈
    stageTitle = '2단원 덧셈·뺄셈 총괄';
    subPool = [8, 4, 1, 6, 2, 5, 8, 4, 7];
  }

  const makeHardLevel4 = (): Unit2RawQuestion => {
    const t1 = getRandomInt(3, 5);
    const t2 = getRandomInt(Math.max(2, 7 - t1), 9 - t1);
    const o1 = getRandomInt(3, 6);
    const o2 = getRandomInt(Math.max(2, 7 - o1), 9 - o1);
    const n1 = t1 * 10 + o1;
    const n2 = t2 * 10 + o2;
    return { q: `${n1} + ${n2} =`, ans: n1 + n2, num1: n1, num2: n2, type: 'addition' };
  };

  const makeHardLevel8 = (): Unit2RawQuestion => {
    const t1 = getRandomInt(6, 9);
    const t2 = getRandomInt(2, t1 - 2);
    const o1 = getRandomInt(6, 9);
    const o2 = getRandomInt(2, o1 - 1);
    const n1 = t1 * 10 + o1;
    const n2 = t2 * 10 + o2;
    return { q: `${n1} − ${n2} =`, ans: n1 - n2, num1: n1, num2: n2, type: 'subtraction' };
  };

  const seen = new Set<string>();
  subPool.forEach((lvl, idx) => {
    const no = idx + 1;
    const isCol3 = no % 3 === 0;
    const forceHard = no === 1 || no === 7 || (levelId === 11 && (no === 2 || no === 8));
    const gen = () => {
      if (forceHard && lvl === 4) return makeHardLevel4();
      if (forceHard && lvl === 8) return makeHardLevel8();
      return generateUnit2TargetQuestion(lvl, no + 6);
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
      stageSubtitle: Unit_1_2_2_Data.levels.find(l => l.id === lvl)?.title || '2단원 종합',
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

// 2단원 통합 빌더 함수
export function generateUnit_1_2_2_Problems(targetIdOrNumber: string | number): Problem[] {
  let levelId = 1;
  if (typeof targetIdOrNumber === 'number') {
    levelId = targetIdOrNumber;
  } else {
    const match = targetIdOrNumber.match(/step(\d+)/);
    if (match) {
      levelId = parseInt(match[1], 10);
    }
  }
  if (levelId < 1 || levelId > 11) levelId = 1;

  if (levelId >= 9) return generateUnit2Comprehensive9(levelId);

  const problems: Problem[] = [];

  // [1~2번] 1-1 3단원 9 이하 덧뺄셈 감각 예열
  for (let i = 1; i <= 2; i++) {
    const raw = generateUnit2Slot1_2(i);
    problems.push({
      id: i,
      stage: 1 as ProblemStage,
      stageName: '① 선수 기초',
      stageSubtitle: i === 1 ? '한 자리 수 덧셈 예열' : '한 자리 수 뺄셈 예열',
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

  // [3~4번] 십·일 자릿값 조합 예열
  for (let i = 3; i <= 4; i++) {
    const raw = generateUnit2Slot3_4(i);
    problems.push({
      id: i,
      stage: 2 as ProblemStage,
      stageName: '② 자릿값 선수',
      stageSubtitle: i === 3 ? '10과 1 자릿값 조합' : '몇십 + 몇 조합',
      stageColor: 'sky',
      type: i === 3 ? 'wordProblem' : 'addition',
      format: 'horizontal',
      horizontalExpr: i === 4 ? raw.q : undefined,
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  }

  // [5~6번] 직전 차시 두 자리 덧뺄셈 누적 복습 (1차시만 자릿값·몇십+몇 복습)
  const seenReview = new Set<string>(problems.map(p => p.displayStr || ''));
  if (levelId <= 1) {
    for (let i = 5; i <= 6; i++) {
      let raw = generateUnit2Slot3_4(i === 5 ? 3 : 4);
      for (let attempt = 0; attempt < 25 && seenReview.has(raw.q); attempt++) {
        raw = generateUnit2Slot3_4(i === 5 ? 3 : 4);
      }
      seenReview.add(raw.q);
      problems.push({
        id: i,
        stage: 3 as ProblemStage,
        stageName: '③ 누적 복습',
        stageSubtitle: i === 5 ? '자릿값 조합 복습' : '몇십 + 몇 복습',
        stageColor: 'indigo',
        type: i === 5 ? 'wordProblem' : 'addition',
        format: 'horizontal',
        horizontalExpr: i === 6 ? raw.q : undefined,
        num1: raw.num1,
        num2: raw.num2,
        answer: raw.ans,
        displayStr: raw.q,
        answerStr: String(raw.ans),
      });
    }
  } else {
    for (let i = 5; i <= 6; i++) {
      let raw = generateUnit2TargetQuestion(levelId - 1, i + 2);
      for (let attempt = 0; attempt < 25 && seenReview.has(raw.q); attempt++) {
        raw = generateUnit2TargetQuestion(levelId - 1, i + 2);
      }
      seenReview.add(raw.q);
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

  // [7~10번] 2단원 당일 목표 (받아올림/내림 없는 두 자리 연산: 7~8번 가로식, 9~10번 세로식)
  // 7, 8번: 가로식 (horizontal)
  // 9, 10번: 세로식 (vertical)
  const currentLevel = Unit_1_2_2_Data.levels.find(l => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '오늘의 덧셈과 뺄셈';
  const seenTargets = new Set<string>();
  for (let i = 7; i <= 10; i++) {
    let raw = generateUnit2TargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seenTargets.has(raw.q); attempt++) {
      raw = generateUnit2TargetQuestion(levelId, i);
    }
    seenTargets.add(raw.q);
    const stageNo = (i <= 8 ? 4 : 5) as ProblemStage;
    const isVertical = (i === 9 || i === 10);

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
