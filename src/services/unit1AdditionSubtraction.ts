/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';

/* ==========================================================================
   해볼누적연산 | 3학년 1학기 1단원 [덧셈과 뺄셈] 전용 모듈
   - 1~9단계 (일반 10문항):
     * 1~2번: 2학년 복습 (두 자리 수 덧셈/뺄셈, 곱셈구구)
     * 3~6번: 3-1 누적 복습 (직전 연산 단계들 순차 회전)
     * 7~10번: 당일 연산목표 (세 자리 수 정밀 조건부 덧셈/뺄셈)
   - 10~12단계 (종합 9문항 3x3 그리드):
     * 10단계: 세 자리 수 덧셈 종합 (9문항)
     * 11단계: 세 자리 수 뺄셈 종합 (9문항)
     * 12단계: 덧셈과 뺄셈 총괄 종합 (9문항)
   ========================================================================== */

// 1단원 단원 메타데이터 등록
export const Unit1AdditionSubtractionData = {
  unitId: '3-1-1',
  unitTitle: '1. 덧셈과 뺄셈',
  levels: [
    { id: 1, title: '받아올림이 없는 세 자리 수 덧셈' },
    { id: 2, title: '일의 자리에서 받아올림이 있는 덧셈' },
    { id: 3, title: '십의 자리에서 받아올림이 있는 덧셈' },
    { id: 4, title: '받아올림이 두 번 있는 덧셈' },
    { id: 5, title: '받아내림이 없는 세 자리 수 뺄셈' },
    { id: 6, title: '십의 자리에서 받아내림이 있는 뺄셈' },
    { id: 7, title: '백의 자리에서 받아내림이 있는 뺄셈' },
    { id: 8, title: '받아내림이 두 번 있는 뺄셈' },
    { id: 9, title: '0이 포함된 수의 받아내림 뺄셈' },
    { id: 10, title: '[종합] 세 자리 수 덧셈' },
    { id: 11, title: '[종합] 세 자리 수 뺄셈' },
    { id: 12, title: '[종합] 세 자리 수 덧셈과 뺄셈 총괄' }
  ]
};

export const UNIT1_3_1_STEPS: TargetAnalysis[] = Unit1AdditionSubtractionData.levels.map(lvl => ({
  id: `unit1_3_1_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 101, // 3-1 1단원 고유 번호
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^\d+\.\s*/, ''),
  dividendDigits: 3,
  dividendForm: 'threeDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: lvl.id >= 5 && lvl.id <= 9 ? 'exists' : 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription: '기초 예열(1~2번), 기초 연산(3~4번), 직전 차시 복습(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit1_3_1_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: lvl.id >= 5 && lvl.id <= 9,
  },
}));

// 난수 유틸 함수
function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export interface Unit1_3_1_RawQuestion {
  q: string;
  ans: number;
  num1: number;
  num2: number;
  type: 'addition' | 'subtraction' | 'multiplication';
  op: '+' | '-' | '×';
  format: 'vertical' | 'horizontal';
  desc?: string;
}

// --------------------------------------------------------------------------
// 1~2번 슬롯: 받아올림 없는 (한 자리) + (한 자리), 받아내림 없는 (한 자리) − (한 자리)
// --------------------------------------------------------------------------
export function generateUnit1Slot1_2(slotNo: number): Unit1_3_1_RawQuestion {
  if (slotNo === 1) {
    // 1번: 합이 9 이하인 한 자리 수 덧셈 (예: 3 + 4 = 7)
    const a = getRandomInt(1, 7);
    const b = getRandomInt(1, 9 - a);
    return {
      q: `${a} + ${b} =`,
      ans: a + b,
      num1: a,
      num2: b,
      type: 'addition',
      op: '+',
      format: 'horizontal',
      desc: '받아올림 없는 한 자리 수 덧셈',
    };
  } else {
    // 2번: 받아내림 없는 한 자리 수 뺄셈 (예: 8 - 3 = 5)
    const a = getRandomInt(3, 9);
    const b = getRandomInt(1, a - 1);
    return {
      q: `${a} − ${b} =`,
      ans: a - b,
      num1: a,
      num2: b,
      type: 'subtraction',
      op: '-',
      format: 'horizontal',
      desc: '받아내림 없는 한 자리 수 뺄셈',
    };
  }
}

// --------------------------------------------------------------------------
// 3~4번 슬롯: 받아올림 있는 (한 자리) + (한 자리), 받아내림 있는 (십 몇) − (몇)
// --------------------------------------------------------------------------
export function generateUnit1Slot3_4(slotNo: number): Unit1_3_1_RawQuestion {
  if (slotNo === 3) {
    // 3번: 받아올림 있는 덧셈 (합이 11~18)
    const a = getRandomInt(3, 9);
    const b = getRandomInt(10 - a + 1, 9);
    return {
      q: `${a} + ${b} =`,
      ans: a + b,
      num1: a,
      num2: b,
      type: 'addition',
      op: '+',
      format: 'horizontal',
      desc: '받아올림 있는 덧셈 (합이 10 이상)',
    };
  } else {
    // 4번: 받아내림 있는 뺄셈 (11~18에서 빼서 한 자리 수가 되는 연산)
    const ans = getRandomInt(2, 9); // 결과는 한 자리 수
    const b = getRandomInt(10 - ans + 1, 9); // 빼는 수도 한 자리 수
    const a = ans + b; // 11 ~ 18 사이의 십 몇
    return {
      q: `${a} − ${b} =`,
      ans: ans,
      num1: a,
      num2: b,
      type: 'subtraction',
      op: '-',
      format: 'horizontal',
      desc: '받아내림 있는 뺄셈 (십 몇 − 몇)',
    };
  }
}

// --------------------------------------------------------------------------
// 5~6번 슬롯: 직전 차시(levelId - 1) 세 자리 수 연산 집중 복습
// --------------------------------------------------------------------------
export function generateUnit1Slot5_6(levelId: number): Unit1_3_1_RawQuestion {
  if (levelId === 1) {
    // 1단계는 직전 차시가 없으므로 받아올림 없는 세 자리 수 덧셈 기본형 가볍게 연습
    const q = generateUnit1CoreQuestion(1);
    return {
      ...q,
      desc: '세 자리 수 덧셈 기본 연습',
    };
  }
  // 직전 차시의 세 자리 수 핵심 문항 생성
  const q = generateUnit1CoreQuestion(levelId - 1);
  return {
    ...q,
    desc: '직전 차시 연산 집중 복습',
  };
}

// --------------------------------------------------------------------------
// 7~10번 (및 3~6번 복습용): 세 자리 수 단계별 정밀 생성기
// --------------------------------------------------------------------------
export function generateUnit1CoreQuestion(levelId: number): Unit1_3_1_RawQuestion {
  switch (levelId) {
    case 1: {
      // 1단계: 받아올림 없는 덧셈
      const h1 = getRandomInt(1, 6), h2 = getRandomInt(1, 8 - h1);
      const t1 = getRandomInt(1, 6), t2 = getRandomInt(1, 8 - t1);
      const o1 = getRandomInt(1, 6), o2 = getRandomInt(1, 8 - o1);
      const n1 = h1 * 100 + t1 * 10 + o1;
      const n2 = h2 * 100 + t2 * 10 + o2;
      return {
        q: `${n1} + ${n2} =`,
        ans: n1 + n2,
        num1: n1,
        num2: n2,
        type: 'addition',
        op: '+',
        format: 'vertical',
        desc: '받아올림이 없는 덧셈',
      };
    }
    case 2: {
      // 2단계: 일의 자리 받아올림 1번
      const o1 = getRandomInt(4, 9), o2 = getRandomInt(10 - o1, 9);
      const t1 = getRandomInt(1, 5), t2 = getRandomInt(1, 7 - t1); // 십의 자리 올림 방지
      const h1 = getRandomInt(1, 5), h2 = getRandomInt(1, 7 - h1);
      const n1 = h1 * 100 + t1 * 10 + o1;
      const n2 = h2 * 100 + t2 * 10 + o2;
      return {
        q: `${n1} + ${n2} =`,
        ans: n1 + n2,
        num1: n1,
        num2: n2,
        type: 'addition',
        op: '+',
        format: 'vertical',
        desc: '일의 자리 받아올림 덧셈',
      };
    }
    case 3: {
      // 3단계: 십의 자리 받아올림 1번
      const o1 = getRandomInt(1, 5), o2 = getRandomInt(1, 8 - o1); // 일의 자리 올림 없음
      const t1 = getRandomInt(4, 9), t2 = getRandomInt(10 - t1, 9);
      const h1 = getRandomInt(1, 4), h2 = getRandomInt(1, 7 - h1); // 백의 자리 올림 방지
      const n1 = h1 * 100 + t1 * 10 + o1;
      const n2 = h2 * 100 + t2 * 10 + o2;
      return {
        q: `${n1} + ${n2} =`,
        ans: n1 + n2,
        num1: n1,
        num2: n2,
        type: 'addition',
        op: '+',
        format: 'vertical',
        desc: '십의 자리 받아올림 덧셈',
      };
    }
    case 4: {
      // 4단계: 받아올림 2번 (일, 십의 자리 모두)
      const o1 = getRandomInt(5, 9), o2 = getRandomInt(10 - o1, 9);
      const t1 = getRandomInt(5, 9), t2 = getRandomInt(10 - t1, 9);
      const h1 = getRandomInt(1, 4), h2 = getRandomInt(1, 4);
      const n1 = h1 * 100 + t1 * 10 + o1;
      const n2 = h2 * 100 + t2 * 10 + o2;
      return {
        q: `${n1} + ${n2} =`,
        ans: n1 + n2,
        num1: n1,
        num2: n2,
        type: 'addition',
        op: '+',
        format: 'vertical',
        desc: '받아올림 두 번 덧셈',
      };
    }
    case 5: {
      // 5단계: 받아내림 없는 뺄셈
      const h1 = getRandomInt(3, 8), h2 = getRandomInt(1, h1 - 1);
      const t1 = getRandomInt(2, 9), t2 = getRandomInt(1, t1);
      const o1 = getRandomInt(2, 9), o2 = getRandomInt(1, o1);
      const n1 = h1 * 100 + t1 * 10 + o1;
      const n2 = h2 * 100 + t2 * 10 + o2;
      return {
        q: `${n1} − ${n2} =`,
        ans: n1 - n2,
        num1: n1,
        num2: n2,
        type: 'subtraction',
        op: '-',
        format: 'vertical',
        desc: '받아내림이 없는 뺄셈',
      };
    }
    case 6: {
      // 6단계: 십의 자리에서 받아내림 1번 (일의 자리에서 내림 발생)
      const h1 = getRandomInt(3, 8), h2 = getRandomInt(1, h1 - 1);
      const t1 = getRandomInt(3, 8), t2 = getRandomInt(1, t1 - 1); // 십의 자리 여유
      const o1 = getRandomInt(1, 5), o2 = getRandomInt(o1 + 2, 9); // 일의 자리에서 부족
      const n1 = h1 * 100 + t1 * 10 + o1;
      const n2 = h2 * 100 + t2 * 10 + o2;
      return {
        q: `${n1} − ${n2} =`,
        ans: n1 - n2,
        num1: n1,
        num2: n2,
        type: 'subtraction',
        op: '-',
        format: 'vertical',
        desc: '일의 자리 받아내림 뺄셈',
      };
    }
    case 7: {
      // 7단계: 백의 자리에서 받아내림 1번 (십의 자리에서 내림 발생)
      const h1 = getRandomInt(3, 8), h2 = getRandomInt(1, h1 - 1);
      const t1 = getRandomInt(1, 4), t2 = getRandomInt(t1 + 2, 9); // 십의 자리 부족
      const o1 = getRandomInt(3, 9), o2 = getRandomInt(1, o1);     // 일의 자리 내림 없음
      const n1 = h1 * 100 + t1 * 10 + o1;
      const n2 = h2 * 100 + t2 * 10 + o2;
      return {
        q: `${n1} − ${n2} =`,
        ans: n1 - n2,
        num1: n1,
        num2: n2,
        type: 'subtraction',
        op: '-',
        format: 'vertical',
        desc: '십의 자리 받아내림 뺄셈',
      };
    }
    case 8: {
      // 8단계: 받아내림 2번 (십, 백의 자리 연속 내림)
      const h1 = getRandomInt(4, 8), h2 = getRandomInt(1, h1 - 1);
      const t1 = getRandomInt(1, 4), t2 = getRandomInt(t1 + 2, 8); // 십의 자리 부족
      const o1 = getRandomInt(1, 5), o2 = getRandomInt(o1 + 2, 9); // 일의 자리 부족
      const n1 = h1 * 100 + t1 * 10 + o1;
      const n2 = h2 * 100 + t2 * 10 + o2;
      return {
        q: `${n1} − ${n2} =`,
        ans: n1 - n2,
        num1: n1,
        num2: n2,
        type: 'subtraction',
        op: '-',
        format: 'vertical',
        desc: '받아내림 두 번 뺄셈',
      };
    }
    case 9: {
      // 9단계: 0이 포함된 수의 뺄셈 (반드시 0을 거쳐 받아내림이 발생하도록 보장: 예 500 - 234, 603 - 247)
      const h1 = getRandomInt(3, 8);
      const isDoubleZero = Math.random() < 0.5;
      const o1 = isDoubleZero ? 0 : getRandomInt(1, 5);
      const n1 = h1 * 100 + o1;
      const h2 = getRandomInt(1, h1 - 1);
      const t2 = getRandomInt(1, 8);
      const o2 = getRandomInt(o1 + 1, 9); // 일의 자리 받아내림 필수
      const n2 = h2 * 100 + t2 * 10 + o2;
      return {
        q: `${n1} − ${n2} =`,
        ans: n1 - n2,
        num1: n1,
        num2: n2,
        type: 'subtraction',
        op: '-',
        format: 'vertical',
        desc: '0이 포함된 뺄셈',
      };
    }
    default:
      return {
        q: '123 + 456 =',
        ans: 579,
        num1: 123,
        num2: 456,
        type: 'addition',
        op: '+',
        format: 'vertical',
        desc: '세 자리 수 덧셈',
      };
  }
}

// --------------------------------------------------------------------------
// 10~12단계: 종합 총괄 3x3 (9문항: 1·2열 세로셈, 3열 가로셈 / 1번 최고 난이도 예시 + 하단 동일 난이도 연습)
// --------------------------------------------------------------------------
function makeHard3DigitAddAllCarries(): Unit1_3_1_RawQuestion {
  // 일·십·백의 자리 모두 받아올림 발생 (합이 1000 이상 → 예상 자릿수 4자리)
  const o1 = getRandomInt(5, 9), o2 = getRandomInt(10 - o1, 9);
  const t1 = getRandomInt(5, 9), t2 = getRandomInt(10 - t1, 9);
  const h1 = getRandomInt(5, 9), h2 = getRandomInt(10 - h1, 9);
  const n1 = h1 * 100 + t1 * 10 + o1;
  const n2 = h2 * 100 + t2 * 10 + o2;
  return {
    q: `${n1} + ${n2} =`,
    ans: n1 + n2,
    num1: n1,
    num2: n2,
    type: 'addition',
    op: '+',
    format: 'vertical',
    desc: '모든 자리 받아올림 덧셈',
  };
}

function makeHardDoubleZeroBorrow(): Unit1_3_1_RawQuestion {
  // 몇백(십·일 모두 0)에서 받아내림 두 번 연속 발생 (예: 700 - 268)
  const h1 = getRandomInt(4, 9);
  const h2 = getRandomInt(1, h1 - 2);
  const t2 = getRandomInt(2, 8);
  const o2 = getRandomInt(2, 9);
  const n1 = h1 * 100;
  const n2 = h2 * 100 + t2 * 10 + o2;
  return {
    q: `${n1} − ${n2} =`,
    ans: n1 - n2,
    num1: n1,
    num2: n2,
    type: 'subtraction',
    op: '-',
    format: 'vertical',
    desc: '0이 두 개인 연속 받아내림 뺄셈',
  };
}

export function generateUnit1ComprehensiveQuestions(levelId: number): Unit1_3_1_RawQuestion[] {
  const list: Unit1_3_1_RawQuestion[] = [];
  const usedKeys = new Set<string>();

  type SlotSpec = number | 'hardAdd' | 'hardZeroSub';
  let plan: SlotSpec[];
  if (levelId === 10) {
    // 덧셈 종합: 1·7번 모든 자리 받아올림, 3·6·9번 가로셈
    plan = ['hardAdd', 3, 1, 2, 4, 2, 'hardAdd', 4, 3];
  } else if (levelId === 11) {
    // 뺄셈 종합: 1·7번 몇백 0 연속 받아내림, 3·6·9번 가로셈
    plan = ['hardZeroSub', 8, 5, 6, 7, 6, 'hardZeroSub', 8, 9];
  } else {
    // 총괄 종합: 1·7번 0 연속 받아내림, 2·8번 모든 자리 받아올림, 3·6·9번 가로셈
    plan = ['hardZeroSub', 'hardAdd', 2, 6, 4, 7, 'hardZeroSub', 'hardAdd', 8];
  }

  for (let i = 0; i < 9; i++) {
    const slot = plan[i];
    const isCol3 = (i + 1) % 3 === 0;
    const gen = () =>
      slot === 'hardAdd'
        ? makeHard3DigitAddAllCarries()
        : slot === 'hardZeroSub'
        ? makeHardDoubleZeroBorrow()
        : generateUnit1CoreQuestion(slot);

    let q = gen();
    for (let attempts = 0; attempts < 50 && usedKeys.has(`${q.op}_${q.num1}_${q.num2}`); attempts++) {
      q = gen();
    }
    usedKeys.add(`${q.op}_${q.num1}_${q.num2}`);
    list.push({ ...q, format: isCol3 ? 'horizontal' : 'vertical' });
  }

  return list;
}

// --------------------------------------------------------------------------
// 메인 워크시트 생성 진입 함수 (TargetAnalysis 연동)
// --------------------------------------------------------------------------
export function generateUnit1AdditionSubtractionProblems(stepId: string): Problem[] {
  const levelId = parseInt(stepId.replace('unit1_3_1_step', ''), 10) || 1;

  // 10~12단계: 종합 9문항 3x3 그리드 (1·2열 세로셈, 3열 가로셈)
  if (levelId >= 10 && levelId <= 12) {
    const rawList = generateUnit1ComprehensiveQuestions(levelId);
    return rawList.map((item, idx) => {
      const probNo = idx + 1;
      return {
        id: probNo,
        stage: 5,
        stageName: '종합 연산',
        stageSubtitle: item.desc || '세 자리 수 종합',
        stageColor: 'emerald',
        type: item.type,
        format: item.format,
        num1: item.num1,
        num2: item.num2,
        answer: item.ans,
        displayStr: `${item.num1} ${item.op === '-' ? '−' : item.op} ${item.num2}`,
        answerStr: `${item.ans}`,
      };
    });
  }

  // 1~9단계: 10문항 2x5 그리드
  const problems: Problem[] = [];

  // [1~2번] 받아올림/내림 없는 한 자리 수 연산 예열 (가로셈)
  for (let i = 1; i <= 2; i++) {
    const raw = generateUnit1Slot1_2(i);
    problems.push({
      id: i,
      stage: 1,
      stageName: '① 기본 예열',
      stageSubtitle: raw.desc || '한 자리 수 기본 연산',
      stageColor: 'amber',
      type: raw.type,
      format: raw.format,
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: `${raw.ans}`,
    });
  }

  // [3~4번] 받아올림/내림 있는 기초 연산 (합이 10 이상 / 십 몇 - 몇) (가로셈)
  for (let i = 3; i <= 4; i++) {
    const raw = generateUnit1Slot3_4(i);
    problems.push({
      id: i,
      stage: 2,
      stageName: '② 기초 연산',
      stageSubtitle: raw.desc || '받아올림/내림 기초 연산',
      stageColor: 'sky',
      type: raw.type,
      format: raw.format,
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: `${raw.ans}`,
    });
  }

  // [5~6번] 직전 차시(levelId - 1) 세 자리 수 연산 집중 복습 (세로셈)
  const seenKeys = new Set<string>();
  for (let i = 5; i <= 6; i++) {
    let raw = generateUnit1Slot5_6(levelId);
    for (let attempt = 0; attempt < 25 && seenKeys.has(`${raw.num1}_${raw.op}_${raw.num2}`); attempt++) {
      raw = generateUnit1Slot5_6(levelId);
    }
    seenKeys.add(`${raw.num1}_${raw.op}_${raw.num2}`);
    problems.push({
      id: i,
      stage: 3,
      stageName: '③ 직전 복습',
      stageSubtitle: raw.desc || '직전 차시 연산 집중 복습',
      stageColor: 'indigo',
      type: raw.type,
      format: 'vertical',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: `${raw.num1} ${raw.op} ${raw.num2}`,
      answerStr: `${raw.ans}`,
    });
  }

  // [7~10번] 당일 연산목표 (세 자리 수 정밀 조건부 덧셈/뺄셈 세로셈)
  for (let i = 7; i <= 10; i++) {
    let raw = generateUnit1CoreQuestion(levelId);
    for (let attempt = 0; attempt < 25 && seenKeys.has(`${raw.num1}_${raw.op}_${raw.num2}`); attempt++) {
      raw = generateUnit1CoreQuestion(levelId);
    }
    seenKeys.add(`${raw.num1}_${raw.op}_${raw.num2}`);
    const stageNo = (i <= 8 ? 4 : 5) as ProblemStage;
    problems.push({
      id: i,
      stage: stageNo,
      stageName: i <= 8 ? '④ 오늘 목표' : '⑤ 오늘 목표',
      stageSubtitle: raw.desc || '오늘 학습 연산목표',
      stageColor: 'rose',
      type: raw.type,
      format: 'vertical',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: `${raw.num1} ${raw.op} ${raw.num2}`,
      answerStr: `${raw.ans}`,
    });
  }

  return problems;
}
