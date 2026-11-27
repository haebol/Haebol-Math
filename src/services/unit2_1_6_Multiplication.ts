/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage, MathVisualSpec } from '../types/math';

/* ==========================================================================
   해볼누적연산 | 2학년 1학기 6단원 [곱셈] 전용 독립 모듈
   - 1~3단계 (기본 10문항, 2x5 그리드):
     * [1~2번]: 뛰어 세기 및 묶음 감각 예열 (2씩, 5씩)
     * [3~4번]: 3단원 두 자리 덧셈 누적 복습
     * [5~6번]: 덧셈 동수누가 기초 누적 복습
     * [7~10번]: 6단원 당일 목표 (묶어 세기, 몇 배, 곱셈 기호 × 도입, 가로셈 중심)
   - 4단계 (종합 9문항, 3x3 그리드):
     * 4단계: [종합] 6단원 곱셈 기초 총괄 종합 (가로셈 중심)
   ========================================================================== */

export const Unit_2_1_6_Data = {
  unitId: '2-1-6',
  unitTitle: '6. 곱셈',
  levels: [
    { id: 1, title: '① 묶어 세기와 몇의 몇 배' },
    { id: 2, title: '② 곱셈식 알아보기 (× 기호)' },
    { id: 3, title: '③ 덧셈식과 곱셈식의 관계' },
    { id: 4, title: '④ [종합] 6단원 곱셈 기초', isComp: true },
  ],
};

export const UNIT_2_1_6_STEPS: TargetAnalysis[] = Unit_2_1_6_Data.levels.map(lvl => ({
  id: `unit_2_1_6_step${String(lvl.id).padStart(2, '0')}`,
  grade: 2,
  term: 1,
  unitId: 2106,
  unitName: Unit_2_1_6_Data.unitTitle,
  chapterNumber: lvl.id,
  title: `${lvl.title}`,
  shortLabel: lvl.title.replace(/^[①-④]\s*/, ''),
  dividendDigits: 1,
  dividendForm: 'singleDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription: '뛰어 세기(1~2번), 두 자리 덧셈(3~4번), 동수누가 덧셈(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_2_1_6_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: false,
  },
}));

export function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 1~2번 슬롯: 뛰어 세기 예열
export function generateUnit216Slot1_2(slotNo: number): { q: string; ans: number } {
  if (slotNo === 1) {
    const step = 2;
    const start = getRandomInt(2, 4) * 2;
    return { q: `${start}, ${start + step}, [      ] (2씩 뛰어 세기)`, ans: start + step * 2 };
  } else {
    const step = 5;
    const start = getRandomInt(1, 3) * 5;
    return { q: `${start}, ${start + step}, [      ] (5씩 뛰어 세기)`, ans: start + step * 2 };
  }
}

// 3~4번 슬롯: 3단원 두 자리 덧셈 누적 복습
export function generateUnit216Slot3_4(_slotNo: number): { q: string; ans: number; num1: number; num2: number } {
  const t = getRandomInt(2, 5) * 10;
  const o1 = getRandomInt(3, 7);
  const o2 = getRandomInt(10 - o1, 8);
  const n = t + o1;
  return { q: `${n} + ${o2} =`, ans: n + o2, num1: n, num2: o2 };
}

// 5~6번 슬롯: 같은 수 두 번/세 번 더하기 예열
export function generateUnit216Slot5_6(slotNo: number): { q: string; ans: number; num1: number; count: number } {
  const n = getRandomInt(2, 5);
  return slotNo === 5
    ? { q: `${n} + ${n} =`, ans: n * 2, num1: n, count: 2 }
    : { q: `${n} + ${n} + ${n} =`, ans: n * 3, num1: n, count: 3 };
}

export interface Unit6RawQuestion {
  q: string;
  ans: number;
  num1: number;
  num2: number;
  type: 'multiplication' | 'wordProblem' | 'addition';
  isVerticalCandidate: boolean;
  mathVisual?: MathVisualSpec;
}

// 7~10번 슬롯: 6단원 당일 목표 생성기 (2-1 교육과정에 맞춰 세로셈 없이 가로식·그림 중심)
export function generateUnit216TargetQuestion(levelId: number, qIndex: number): Unit6RawQuestion {
  switch (levelId) {
    // ① 묶어 세기와 몇의 몇 배 (× 기호 도입 전 단계이므로 묶음·몇 배 표현만 사용)
    case 1: {
      const a = getRandomInt(2, 5);
      const b = getRandomInt(2, 5);
      if (qIndex === 7) {
        return {
          q: `${a}개씩 ${b}묶음은 모두 몇 개인가요?`,
          ans: a * b,
          num1: a,
          num2: b,
          type: 'wordProblem',
          isVerticalCandidate: false,
          mathVisual: { kind: 'grouped-items', groups: b, perGroup: a, shape: 'apple' },
        };
      } else if (qIndex === 8) {
        return {
          q: `${a}의 ${b}배는 얼마인가요?`,
          ans: a * b,
          num1: a,
          num2: b,
          type: 'wordProblem',
          isVerticalCandidate: false,
          mathVisual: { kind: 'grouped-items', groups: b, perGroup: a, shape: 'circle' },
        };
      } else if (qIndex === 9) {
        return {
          q: `${a}개씩 ${b}묶음은 모두 몇 개인가요?`,
          ans: a * b,
          num1: a,
          num2: b,
          type: 'wordProblem',
          isVerticalCandidate: false,
          mathVisual: { kind: 'grouped-items', groups: b, perGroup: a, shape: 'star' },
        };
      } else {
        return {
          q: `${a}의 ${b}배는 얼마인가요?`,
          ans: a * b,
          num1: a,
          num2: b,
          type: 'wordProblem',
          isVerticalCandidate: false,
          mathVisual: { kind: 'grouped-items', groups: b, perGroup: a, shape: 'candy' },
        };
      }
    }

    // ② 곱셈식 알아보기 (× 기호 도입 — 동수누가로 확인 가능한 2~5 범위, 가로셈)
    case 2: {
      const a = getRandomInt(2, 5);
      const b = getRandomInt(2, 5);
      if (qIndex === 7) {
        return {
          q: `${a}의 ${b}배를 곱셈식으로 쓰면 [      ] × ${b}`,
          ans: a,
          num1: a,
          num2: b,
          type: 'wordProblem',
          isVerticalCandidate: false,
        };
      } else if (qIndex === 8) {
        return {
          q: `${a}개씩 ${b}묶음을 곱셈식으로 쓰면 ${a} × [      ]`,
          ans: b,
          num1: a,
          num2: b,
          type: 'wordProblem',
          isVerticalCandidate: false,
          mathVisual: { kind: 'grouped-items', groups: b, perGroup: a, shape: 'circle' },
        };
      } else if (qIndex === 9) {
        return {
          q: `${a} × ${b} =`,
          ans: a * b,
          num1: a,
          num2: b,
          type: 'multiplication',
          isVerticalCandidate: false,
          mathVisual: { kind: 'grouped-items', groups: b, perGroup: a, shape: 'apple' },
        };
      } else {
        return {
          q: `${a} × ${b} =`,
          ans: a * b,
          num1: a,
          num2: b,
          type: 'multiplication',
          isVerticalCandidate: false,
        };
      }
    }

    // ③ 덧셈식과 곱셈식의 관계 (동수누가 ↔ 곱셈 변환, 가로셈)
    case 3: {
      const a = getRandomInt(2, 5);
      const count = getRandomInt(2, 5);
      const addExpr = Array(count).fill(a).join(' + ');

      if (qIndex === 7) {
        return {
          q: `${addExpr} = ${a} × [      ]`,
          ans: count,
          num1: a,
          num2: count,
          type: 'wordProblem',
          isVerticalCandidate: false,
        };
      } else if (qIndex === 8) {
        return {
          q: `${a} × ${count} = ${addExpr} = [      ]`,
          ans: a * count,
          num1: a,
          num2: count,
          type: 'wordProblem',
          isVerticalCandidate: false,
        };
      } else if (qIndex === 9) {
        return {
          q: `${addExpr} = [      ] × ${count}`,
          ans: a,
          num1: a,
          num2: count,
          type: 'wordProblem',
          isVerticalCandidate: false,
        };
      } else {
        return {
          q: `${a} × ${count} =`,
          ans: a * count,
          num1: a,
          num2: count,
          type: 'multiplication',
          isVerticalCandidate: false,
        };
      }
    }

    default:
      return {
        q: '3 × 4 =',
        ans: 12,
        num1: 3,
        num2: 4,
        type: 'multiplication',
        isVerticalCandidate: false,
      };
  }
}

// 4단계: 6단원 곱셈 기초 총괄 종합 (3x3 그리드 9문항, 2-1 수준 가로셈·묶음 중심)
export function generateUnit216Comprehensive9(): Problem[] {
  const problems: Problem[] = [];
  const seen = new Set<string>();

  const buildItem = (no: number): Problem => {
    if (no === 1) {
      const a = getRandomInt(2, 5);
      const b = getRandomInt(2, 5);
      return {
        id: no,
        stage: 1 as ProblemStage,
        stageName: '[1번] 묶어 세기',
        stageSubtitle: '몇씩 몇 묶음',
        stageColor: 'amber',
        type: 'wordProblem',
        format: 'horizontal',
        num1: a,
        num2: b,
        answer: a * b,
        displayStr: `${a}개씩 ${b}묶음은 모두 몇 개인가요?`,
        answerStr: String(a * b),
        mathVisual: { kind: 'grouped-items', groups: b, perGroup: a, shape: 'apple' },
      };
    } else if (no === 2) {
      const a = getRandomInt(2, 5);
      const b = getRandomInt(2, 5);
      return {
        id: no,
        stage: 1 as ProblemStage,
        stageName: '[2번] 곱셈식 쓰기',
        stageSubtitle: '묶음을 곱셈식으로',
        stageColor: 'amber',
        type: 'wordProblem',
        format: 'horizontal',
        num1: a,
        num2: b,
        answer: b,
        displayStr: `${a}개씩 ${b}묶음을 곱셈식으로 쓰면 ${a} × [      ]`,
        answerStr: String(b),
      };
    } else if (no === 3) {
      const a = getRandomInt(2, 5);
      const b = getRandomInt(2, 5);
      return {
        id: no,
        stage: 2 as ProblemStage,
        stageName: '[3번] 몇의 몇 배',
        stageSubtitle: '몇 배의 개념',
        stageColor: 'amber',
        type: 'wordProblem',
        format: 'horizontal',
        num1: a,
        num2: b,
        answer: a * b,
        displayStr: `${a}의 ${b}배는 얼마인가요?`,
        answerStr: String(a * b),
        mathVisual: { kind: 'grouped-items', groups: b, perGroup: a, shape: 'circle' },
      };
    } else if (no === 4) {
      const a = getRandomInt(2, 5);
      const b = getRandomInt(2, 5);
      return {
        id: no,
        stage: 2 as ProblemStage,
        stageName: '[4번] 몇 배와 곱셈식',
        stageSubtitle: '곱셈 기호 × 이해',
        stageColor: 'amber',
        type: 'wordProblem',
        format: 'horizontal',
        num1: a,
        num2: b,
        answer: a,
        displayStr: `${a}의 ${b}배를 곱셈식으로 쓰면 [      ] × ${b}`,
        answerStr: String(a),
      };
    } else if (no === 5) {
      const a = getRandomInt(2, 5);
      const count = getRandomInt(3, 5);
      const addExpr = Array(count).fill(a).join(' + ');
      return {
        id: no,
        stage: 3 as ProblemStage,
        stageName: '[5번] 덧셈식과 곱셈식',
        stageSubtitle: '동수누가 변환',
        stageColor: 'amber',
        type: 'wordProblem',
        format: 'horizontal',
        num1: a,
        num2: count,
        answer: count,
        displayStr: `${addExpr} = ${a} × [      ]`,
        answerStr: String(count),
      };
    } else if (no === 6) {
      const a = getRandomInt(2, 5);
      const count = getRandomInt(2, 4);
      const addExpr = Array(count).fill(a).join(' + ');
      return {
        id: no,
        stage: 3 as ProblemStage,
        stageName: '[6번] 덧셈으로 곱셈 풀기',
        stageSubtitle: '덧셈과 곱셈 연결',
        stageColor: 'amber',
        type: 'wordProblem',
        format: 'horizontal',
        num1: a,
        num2: count,
        answer: a * count,
        displayStr: `${a} × ${count} = ${addExpr} = [      ]`,
        answerStr: String(a * count),
      };
    } else if (no === 7) {
      const a = getRandomInt(2, 5);
      const b = getRandomInt(2, 5);
      return {
        id: no,
        stage: 4 as ProblemStage,
        stageName: '[7번] 곱셈 가로셈',
        stageSubtitle: '기초 곱셈식 계산',
        stageColor: 'amber',
        type: 'multiplication',
        format: 'horizontal',
        num1: a,
        num2: b,
        answer: a * b,
        displayStr: `${a} × ${b} =`,
        answerStr: String(a * b),
      };
    } else if (no === 8) {
      const a = getRandomInt(2, 5);
      const count = getRandomInt(3, 5);
      const addExpr = Array(count).fill(a).join(' + ');
      return {
        id: no,
        stage: 4 as ProblemStage,
        stageName: '[8번] 덧셈식 → 곱셈식',
        stageSubtitle: '동수누가 변환',
        stageColor: 'amber',
        type: 'wordProblem',
        format: 'horizontal',
        num1: a,
        num2: count,
        answer: a,
        displayStr: `${addExpr} = [      ] × ${count}`,
        answerStr: String(a),
      };
    } else {
      const a = getRandomInt(2, 5);
      const b = getRandomInt(2, 5);
      return {
        id: no,
        stage: 5 as ProblemStage,
        stageName: '[9번] 6단원 총괄',
        stageSubtitle: '곱셈 완성',
        stageColor: 'amber',
        type: 'multiplication',
        format: 'horizontal',
        num1: a,
        num2: b,
        answer: a * b,
        displayStr: `${a} × ${b} =`,
        answerStr: String(a * b),
      };
    }
  };

  for (let no = 1; no <= 9; no++) {
    let probItem = buildItem(no);
    for (let attempt = 0; attempt < 30 && seen.has(probItem.displayStr); attempt++) {
      probItem = buildItem(no);
    }
    seen.add(probItem.displayStr);
    problems.push(probItem);
  }

  return problems;
}

// 6단원 통합 빌더 함수
export function generateUnit_2_1_6_Problems(targetIdOrNumber: string | number): Problem[] {
  let levelId = 1;
  if (typeof targetIdOrNumber === 'number') {
    levelId = targetIdOrNumber;
  } else {
    const match = targetIdOrNumber.match(/step(\d+)/);
    if (match) {
      levelId = parseInt(match[1], 10);
    }
  }
  if (levelId < 1 || levelId > 4) levelId = 1;

  // 4단계: 3x3 그리드 9문항
  if (levelId === 4) {
    return generateUnit216Comprehensive9();
  }

  const problems: Problem[] = [];

  // [1~2번] 뛰어 세기 예열
  for (let i = 1; i <= 2; i++) {
    const raw = generateUnit216Slot1_2(i);
    problems.push({
      id: i,
      stage: 1 as ProblemStage,
      stageName: '① 선수 기초',
      stageSubtitle: i === 1 ? '2씩 뛰어 세기' : '5씩 뛰어 세기',
      stageColor: 'emerald',
      type: 'wordProblem',
      format: 'horizontal',
      num1: i,
      num2: 1,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  }

  // [3~4번] 3단원 두 자리 덧셈 누적 복습
  const seenReview = new Set<string>();
  for (let i = 3; i <= 4; i++) {
    let raw = generateUnit216Slot3_4(i);
    for (let attempt = 0; attempt < 25 && seenReview.has(raw.q); attempt++) {
      raw = generateUnit216Slot3_4(i);
    }
    seenReview.add(raw.q);
    problems.push({
      id: i,
      stage: 2 as ProblemStage,
      stageName: '② 3단원 누적',
      stageSubtitle: '두 자리 덧셈 감각 유지',
      stageColor: 'sky',
      type: 'addition',
      format: 'horizontal',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  }

  // [5~6번] 덧셈 동수누가 기초 누적 복습
  for (let i = 5; i <= 6; i++) {
    const raw = generateUnit216Slot5_6(i);
    problems.push({
      id: i,
      stage: 3 as ProblemStage,
      stageName: '③ 동수누가 누적',
      stageSubtitle: i === 5 ? '같은 수 두 번 더하기' : '같은 수 세 번 더하기',
      stageColor: 'indigo',
      type: 'addition',
      format: 'horizontal',
      num1: raw.num1,
      num2: raw.count,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  }

  // [7~10번] 6단원 당일 목표 (2-1 교육과정: 가로식·그림 중심)
  const currentLevel = Unit_2_1_6_Data.levels.find(l => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '오늘의 곱셈';
  const seenTargets = new Set<string>();
  for (let i = 7; i <= 10; i++) {
    let raw = generateUnit216TargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seenTargets.has(raw.q); attempt++) {
      raw = generateUnit216TargetQuestion(levelId, i);
    }
    seenTargets.add(raw.q);
    const stageNo = (i <= 8 ? 4 : 5) as ProblemStage;

    problems.push({
      id: i,
      stage: stageNo,
      stageName: i <= 8 ? '④ 오늘 곱셈' : '⑤ 오늘 곱셈',
      stageSubtitle: currentTitle,
      stageColor: 'amber',
      type: raw.type,
      format: 'horizontal',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
      mathVisual: raw.mathVisual,
    });
  }

  return problems;
}
