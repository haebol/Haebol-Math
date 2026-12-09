/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';

/* ==========================================================================
   해볼누적연산 | 3학년 1학기 4단원 [곱셈] 전용 모듈
   - 1~5단계 (일반 10문항, 2x5 그리드):
     * 1~2번: 선수 연산 (곱셈구구 2~9단)
     * 3~4번: 3단원 누적 복습 (가로나눗셈만 배치)
     * 5~6번: 1단원 누적 복습 (올림 계산 대비 받아올림 있는 덧셈만 배치)
     * 7~10번: 4단원 당일 목표 (두×한 정밀 조건부 곱셈)
   - 6~8단계 (종합 9문항, 3x3 그리드):
     * 6단계: 두×한 · 올림 없거나 한 번 종합
     * 7단계: 두×한 · 올림 여러 번 종합
     * 8단계: 4단원 곱셈 종합
   ========================================================================== */

// 4단원 단원 메타데이터 등록
export const Unit4MultiplicationData = {
  unitId: '3-1-4',
  unitTitle: '4. 곱셈',
  levels: [
    { id: 1, title: '① 몇십 × 몇' },
    { id: 2, title: '② 두×한 · 올림 없음' },
    { id: 3, title: '③ 두×한 · 십의 자리 올림' },
    { id: 4, title: '④ 두×한 · 일의 자리 올림' },
    { id: 5, title: '⑤ 두×한 · 올림 여러 번' },
    { id: 6, title: '⑥ [종합] 두×한 · 올림 없거나 한 번' },
    { id: 7, title: '⑦ [종합] 두×한 · 올림 여러 번' },
    { id: 8, title: '⑧ [종합] 4단원 곱셈' },
  ],
};

export const UNIT4_3_1_STEPS: TargetAnalysis[] = Unit4MultiplicationData.levels.map((lvl) => ({
  id: `unit4_3_1_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 104, // 3-1 4단원 고유 번호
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
  prerequisiteDescription: '선수 구구단(1~2번), 가로나눗셈 누적(3~4번), 올림 덧셈 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit4_3_1_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: false,
  },
}));

// 난수 유틸 함수
export function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// --------------------------------------------------------------------------
// 1~2번 슬롯: 선수 기초 연산 (한 자리 곱셈구구)
// --------------------------------------------------------------------------
export function generateUnit4Slot1_2(slotNo: number): { q: string; ans: number; a: number; b: number } {
  const a = getRandomInt(2, 9);
  const b = getRandomInt(2, 9);
  return { q: `${a} × ${b} =`, ans: a * b, a, b };
}

// --------------------------------------------------------------------------
// 3~4번 슬롯: 직전 3단원 가로나눗셈 누적 복습 (가로식 전담)
// --------------------------------------------------------------------------
export function generateUnit4Slot3_4(slotNo: number): { q: string; ans: number; dividend: number; divisor: number } {
  const divisor = getRandomInt(2, 9);
  const quotient = getRandomInt(2, 9);
  const dividend = divisor * quotient;
  return { q: `${dividend} ÷ ${divisor} =`, ans: quotient, dividend, divisor };
}

// --------------------------------------------------------------------------
// 5~6번 슬롯: 1단원 받아올림 있는 덧셈 누적 복습 (올림 계산 뇌근육 예열)
// --------------------------------------------------------------------------
export function generateUnit4Slot5_6(slotNo: number): { q: string; ans: number; n1: number; n2: number } {
  if (slotNo === 5) {
    // 5번: (두 자리 수) + (한 자리 수) 일의 자리 받아올림
    const tens = getRandomInt(2, 7);
    const o1 = getRandomInt(4, 9);
    const o2 = getRandomInt(10 - o1 + 1, 9);
    const n1 = tens * 10 + o1;
    return { q: `${n1} + ${o2} =`, ans: n1 + o2, n1, n2: o2 };
  } else {
    // 6번: (세 자리 수) + (세 자리 수) 받아올림 1~2회
    const h1 = getRandomInt(1, 4), h2 = getRandomInt(1, 4);
    const t1 = getRandomInt(4, 8), t2 = getRandomInt(2, 5);
    const o1 = getRandomInt(5, 9), o2 = getRandomInt(10 - o1, 9);
    const n1 = h1 * 100 + t1 * 10 + o1;
    const n2 = h2 * 100 + t2 * 10 + o2;
    return { q: `${n1} + ${n2} =`, ans: n1 + n2, n1, n2 };
  }
}

// --------------------------------------------------------------------------
// 7~10번 슬롯: 4단원 당일 곱셈 목표 정밀 생성기
// --------------------------------------------------------------------------
export function generateUnit4TargetQuestion(levelId: number): { q: string; ans: number; num: number; mult: number; desc?: string } {
  switch (levelId) {
    case 1: {
      // ① 몇십 × 몇 (예: 20 × 3, 70 × 4)
      const tens = getRandomInt(2, 9);
      const mult = getRandomInt(2, 9);
      const num = tens * 10;
      return { q: `${num} × ${mult} =`, ans: num * mult, num, mult, desc: '몇십 × 몇' };
    }

    case 2: {
      // ② 두×한 · 올림 없음 (일의 자리 곱 < 10, 십의 자리 곱 < 10)
      const mult = getRandomInt(2, 4);
      const t = getRandomInt(1, Math.floor(9 / mult));
      const o = getRandomInt(1, Math.floor(9 / mult));
      const num = t * 10 + o;
      return { q: `${num} × ${mult} =`, ans: num * mult, num, mult, desc: '두×한 · 올림 없음' };
    }

    case 3: {
      // ③ 두×한 · 십의 자리 올림 (일의 자리 곱 < 10, 십의 자리 곱 >= 10)
      const mult = getRandomInt(2, 5);
      const o = getRandomInt(1, Math.floor(9 / mult)); // 일의 자리 올림 없음
      const t = getRandomInt(Math.ceil(10 / mult), 9); // 십의 자리 올림 발생
      const num = t * 10 + o;
      return { q: `${num} × ${mult} =`, ans: num * mult, num, mult, desc: '두×한 · 십의 자리 올림' };
    }

    case 4: {
      // ④ 두×한 · 일의 자리 올림 (일의 자리 곱 >= 10, 십의 자리 곱 + 올림수 < 10)
      // 주로 한 자리 곱이 2~4일 때 발생 (예: 14 × 4 = 56, 28 × 3 = 84)
      const mult = getRandomInt(2, 4);
      const o = getRandomInt(Math.ceil(10 / mult), 9);
      const carry = Math.floor((o * mult) / 10);
      const maxTens = Math.floor((9 - carry) / mult);
      const t = getRandomInt(1, Math.max(1, maxTens));
      const num = t * 10 + o;
      return { q: `${num} × ${mult} =`, ans: num * mult, num, mult, desc: '두×한 · 일의 자리 올림' };
    }

    case 5: {
      // ⑤ 두×한 · 올림 여러 번 (일의 자리 곱 >= 10, 십의 자리 곱 + 올림수 >= 10)
      const mult = getRandomInt(3, 9);
      const o = getRandomInt(Math.ceil(10 / mult), 9); // 일의 자리 올림 필수
      const carry = Math.floor((o * mult) / 10);
      const minTens = Math.max(1, Math.ceil((10 - carry) / mult)); // 십의 자리 올림 필수
      const t = getRandomInt(minTens, 9);
      const num = t * 10 + o;
      return { q: `${num} × ${mult} =`, ans: num * mult, num, mult, desc: '두×한 · 올림 여러 번' };
    }

    default:
      return { q: '20 × 3 =', ans: 60, num: 20, mult: 3, desc: '몇십 × 몇' };
  }
}

// --------------------------------------------------------------------------
// 6~8단계: 종합 9문항 생성기 (3x3 그리드: 1·2열 세로셈, 3열 가로셈 / 1번 최고 난이도 예시 + 하단 7번 동일 난이도 연습)
// --------------------------------------------------------------------------
export function generateUnit4Comprehensive9(levelId: number): Array<{ no: number; q: string; ans: number; num: number; mult: number; type: string; desc?: string }> {
  const items: Array<{ no: number; q: string; ans: number; num: number; mult: number; type: string; desc?: string }> = [];
  const seen = new Set<string>();

  const makeHardLevel5 = () => {
    const mult = getRandomInt(6, 9);
    const o = getRandomInt(4, 9);
    const carry = Math.floor((o * mult) / 10);
    const minTens = Math.max(4, Math.ceil((10 - carry) / mult));
    const t = getRandomInt(minTens, 9);
    const num = t * 10 + o;
    return { q: `${num} × ${mult} =`, ans: num * mult, num, mult, desc: '두×한 · 올림 여러 번' };
  };

  const pickUnique = (lvl: number, forceHard = false) => {
    const gen = () => (forceHard && lvl === 5 ? makeHardLevel5() : generateUnit4TargetQuestion(lvl));
    let raw = gen();
    for (let att = 0; att < 50 && seen.has(`${raw.num}x${raw.mult}`); att++) {
      raw = gen();
    }
    seen.add(`${raw.num}x${raw.mult}`);
    return raw;
  };

  if (levelId === 6) {
    // ⑥ 두×한 · 올림 없거나 한 번 종합 (1·7번 세 자리 곱 나오는 십의 자리 올림)
    const levelPool = [3, 4, 1, 2, 4, 2, 3, 4, 1];
    levelPool.forEach((lvl, idx) => {
      items.push({ no: idx + 1, ...pickUnique(lvl), type: 'comp_easy' });
    });
  } else if (levelId === 7) {
    // ⑦ 두×한 · 올림 여러 번 종합 (1·7번 큰 수 6~9단 올림 여러 번)
    for (let i = 1; i <= 9; i++) {
      items.push({ no: i, ...pickUnique(5, i === 1 || i === 7), type: 'comp_hard' });
    }
  } else {
    // ⑧ 4단원 곱셈 종합 (1·7번 올림 여러 번 최고 난이도)
    const levelPool = [5, 4, 1, 3, 5, 2, 5, 4, 3];
    levelPool.forEach((lvl, idx) => {
      const no = idx + 1;
      items.push({ no, ...pickUnique(lvl, no === 1 || no === 7), type: 'comp_all' });
    });
  }

  return items;
}

// --------------------------------------------------------------------------
// 4단원 학습지 Problem[] 생성기 (WorksheetView 및 App 연동)
// --------------------------------------------------------------------------
export function generateUnit4MultiplicationProblems(targetId: string): Problem[] {
  const levelNumber = parseInt(targetId.replace('unit4_3_1_step', ''), 10) || 1;

  // 6~8단계: 3x3 그리드 9문항 (1·2열 세로셈, 3열 가로셈)
  if (levelNumber >= 6) {
    const rawItems = generateUnit4Comprehensive9(levelNumber);
    const subtitle =
      levelNumber === 6
        ? '두×한 · 올림 없거나 한 번 종합'
        : levelNumber === 7
        ? '두×한 · 올림 여러 번 종합'
        : '4단원 곱셈 종합';

    return rawItems.map((item) => ({
      id: item.no,
      stage: 5 as ProblemStage,
      stageName: '곱셈 종합',
      stageSubtitle: item.desc || subtitle,
      stageColor: 'rose',
      type: 'multiplication',
      format: item.no % 3 === 0 ? 'horizontal' : 'vertical',
      num1: item.num,
      num2: item.mult,
      answer: item.ans,
      displayStr: `${item.num} × ${item.mult}`,
      answerStr: `${item.ans}`,
    }));
  }

  // 1~5단계: 2x5 그리드 10문항
  const problems: Problem[] = [];

  // [1~2번] 선수 기초 연산 (한 자리 곱셈구구 가로셈)
  const seenGugudan = new Set<string>();
  for (let i = 1; i <= 2; i++) {
    let raw = generateUnit4Slot1_2(i);
    for (let att = 0; att < 25 && seenGugudan.has(`${raw.a}x${raw.b}`); att++) {
      raw = generateUnit4Slot1_2(i);
    }
    seenGugudan.add(`${raw.a}x${raw.b}`);
    problems.push({
      id: i,
      stage: 1 as ProblemStage,
      stageName: '① 선수 연산',
      stageSubtitle: '곱셈구구 2~9단',
      stageColor: 'amber',
      type: 'multiplication',
      format: 'horizontal',
      num1: raw.a,
      num2: raw.b,
      answer: raw.ans,
      displayStr: `${raw.a} × ${raw.b}`,
      answerStr: `${raw.ans}`,
    });
  }

  // [3~4번] 세로 곱셈 직결 필수 선수: 3번 곱하고 올림수 더하기(a×b+c), 4번 몇십×몇
  {
    const a = getRandomInt(2, 9);
    const b = getRandomInt(2, 9);
    const carry = getRandomInt(1, 7);
    const ans = a * b + carry;
    problems.push({
      id: 3,
      stage: 2 as ProblemStage,
      stageName: '② 곱셈 선수',
      stageSubtitle: '곱하고 올림수 더하기 (a×b+c)',
      stageColor: 'sky',
      type: 'multiplication',
      format: 'horizontal',
      horizontalExpr: `${a} × ${b} + ${carry} =`,
      answer: ans,
      displayStr: `${a} × ${b} + ${carry} =`,
      answerStr: `${ans}`,
    });
  }
  {
    const tens = getRandomInt(2, 9) * 10;
    const mult = getRandomInt(2, 9);
    problems.push({
      id: 4,
      stage: 2 as ProblemStage,
      stageName: '② 곱셈 선수',
      stageSubtitle: '몇십 × 몇 (십의 자리 곱셈)',
      stageColor: 'sky',
      type: 'multiplication',
      format: 'horizontal',
      num1: tens,
      num2: mult,
      answer: tens * mult,
      displayStr: `${tens} × ${mult} =`,
      answerStr: `${tens * mult}`,
    });
  }

  // [5~6번] 직전 차시 곱셈 누적 복습 (1차시만 올림수 더하기 / 두+한 받아올림 예열)
  if (levelNumber <= 1) {
    for (let i = 5; i <= 6; i++) {
      const a = getRandomInt(3, 9);
      const b = getRandomInt(2, 9);
      const carry = getRandomInt(1, 6);
      const ans = a * b + carry;
      problems.push({
        id: i,
        stage: 3 as ProblemStage,
        stageName: '③ 누적 복습',
        stageSubtitle: '곱하고 올림수 더하기 복습',
        stageColor: 'indigo',
        type: 'multiplication',
        format: 'horizontal',
        horizontalExpr: `${a} × ${b} + ${carry} =`,
        answer: ans,
        displayStr: `${a} × ${b} + ${carry} =`,
        answerStr: `${ans}`,
      });
    }
  } else {
    const seenPrevMul = new Set<string>();
    for (let i = 5; i <= 6; i++) {
      let raw = generateUnit4TargetQuestion(levelNumber - 1);
      for (let att = 0; att < 25 && seenPrevMul.has(`${raw.num}x${raw.mult}`); att++) {
        raw = generateUnit4TargetQuestion(levelNumber - 1);
      }
      seenPrevMul.add(`${raw.num}x${raw.mult}`);
      problems.push({
        id: i,
        stage: 3 as ProblemStage,
        stageName: '③ 직전 복습',
        stageSubtitle: raw.desc || '직전 차시 곱셈 복습',
        stageColor: 'indigo',
        type: 'multiplication',
        format: 'vertical',
        num1: raw.num,
        num2: raw.mult,
        answer: raw.ans,
        displayStr: `${raw.num} × ${raw.mult}`,
        answerStr: `${raw.ans}`,
      });
    }
  }

  // [7~10번] 4단원 당일 곱셈 목표 집중 (두×한 세로셈)
  const currentTitle = Unit4MultiplicationData.levels.find(l => l.id === levelNumber)?.title || '오늘 곱셈 목표';
  const seenTargets = new Set<string>();
  for (let i = 7; i <= 10; i++) {
    let raw = generateUnit4TargetQuestion(levelNumber);
    for (let att = 0; att < 30 && seenTargets.has(`${raw.num}x${raw.mult}`); att++) {
      raw = generateUnit4TargetQuestion(levelNumber);
    }
    seenTargets.add(`${raw.num}x${raw.mult}`);
    const stageNo = (i <= 8 ? 4 : 5) as ProblemStage;
    problems.push({
      id: i,
      stage: stageNo,
      stageName: i <= 8 ? '④ 오늘 곱셈' : '⑤ 오늘 곱셈',
      stageSubtitle: raw.desc || currentTitle,
      stageColor: 'rose',
      type: 'multiplication',
      format: 'vertical',
      num1: raw.num,
      num2: raw.mult,
      answer: raw.ans,
      displayStr: `${raw.num} × ${raw.mult}`,
      answerStr: `${raw.ans}`,
    });
  }

  return problems;
}
