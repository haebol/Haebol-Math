/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage, MathVisualSpec } from '../types/math';

/* ==========================================================================
   해볼누적연산 | 3학년 1학기 2단원 [평면도형] 전용 모듈
   - 1~6단계 (일반 10문항):
     * 1~2번: 3단원(나눗셈) 대비 구구단 (2~9단)
     * 3~4번: 올림/내림 없는 (세 자리 수) + (세 자리 수), (세 자리 수) − (세 자리 수)
     * 5~6번: 올림/내림 있는 (세 자리 수) + (세 자리 수), (세 자리 수) − (세 자리 수)
     * 7~10번: 2단원 도형 당일 목표 (단원마무리 기반 텍스트·단답형 퀴즈)
   - 7단계 (종합 9문항 3x3 그리드):
     * 2단원 평면도형 핵심 개념 및 성질 총괄 종합
   ========================================================================== */

// 2단원 단원 메타데이터 등록
export const Unit2PlaneFiguresData = {
  unitId: '3-1-2',
  unitTitle: '2. 평면도형',
  levels: [
    { id: 1, title: '선의 종류 (선분, 반직선, 직선)' },
    { id: 2, title: '각 알아보기 (꼭짓점과 변)' },
    { id: 3, title: '직각 알아보기' },
    { id: 4, title: '직각삼각형 알아보기' },
    { id: 5, title: '직사각형 알아보기' },
    { id: 6, title: '정사각형 알아보기' },
    { id: 7, title: '[종합] 평면도형 총괄' },
  ],
};

export const UNIT2_3_1_STEPS: TargetAnalysis[] = Unit2PlaneFiguresData.levels.map((lvl) => ({
  id: `unit2_3_1_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 102, // 3-1 2단원 고유 번호
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^\d+\.\s*/, ''),
  dividendDigits: 3,
  dividendForm: 'threeDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription: '3단원 대비 구구단(1~2번), 세 자리 수 연산(3~6번), 2단원 도형 개념(7~10번)',
  prerequisiteRule: {
    stage4Type: `unit2_3_1_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: false,
  },
}));

// 난수 유틸 함수
function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// --------------------------------------------------------------------------
// 1~2번 슬롯: 3단원 나눗셈을 향해 가는 2~9단 구구단
// --------------------------------------------------------------------------
export function generateUnit2Slot1_2(slotNo: number) {
  const a = getRandomInt(2, 9);
  const b = getRandomInt(2, 9);
  return {
    q: `${a} × ${b} =`,
    ans: a * b,
    num1: a,
    num2: b,
    op: '×' as const,
    type: 'multiplication' as const,
    format: 'horizontal' as const,
    desc: '3단원 대비 2~9단 구구단',
  };
}

// --------------------------------------------------------------------------
// 3~4번 슬롯: 올림/내림 없는 세 자리 수 덧셈·뺄셈
// --------------------------------------------------------------------------
export function generateUnit2Slot3_4(slotNo: number) {
  if (slotNo === 3) {
    // 3번: 받아올림 없는 세 자리 수 덧셈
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
      op: '+' as const,
      type: 'addition' as const,
      format: 'vertical' as const,
      desc: '받아올림 없는 세 자리 수 덧셈',
    };
  } else {
    // 4번: 받아내림 없는 세 자리 수 뺄셈
    const h1 = getRandomInt(4, 8), h2 = getRandomInt(1, h1 - 1);
    const t1 = getRandomInt(3, 8), t2 = getRandomInt(1, t1 - 1);
    const o1 = getRandomInt(3, 8), o2 = getRandomInt(1, o1 - 1);
    const n1 = h1 * 100 + t1 * 10 + o1;
    const n2 = h2 * 100 + t2 * 10 + o2;
    return {
      q: `${n1} − ${n2} =`,
      ans: n1 - n2,
      num1: n1,
      num2: n2,
      op: '-' as const,
      type: 'subtraction' as const,
      format: 'vertical' as const,
      desc: '받아내림 없는 세 자리 수 뺄셈',
    };
  }
}

// --------------------------------------------------------------------------
// 5~6번 슬롯: 올림/내림 있는 세 자리 수 덧셈·뺄셈 (1단원 누적)
// --------------------------------------------------------------------------
export function generateUnit2Slot5_6(slotNo: number) {
  if (slotNo === 5) {
    // 5번: 받아올림 있는 세 자리 수 덧셈 (1~2회 받아올림)
    const o1 = getRandomInt(4, 9), o2 = getRandomInt(10 - o1, 9);
    const t1 = getRandomInt(3, 8), t2 = getRandomInt(1, 6);
    const h1 = getRandomInt(1, 4), h2 = getRandomInt(1, 4);
    const n1 = h1 * 100 + t1 * 10 + o1;
    const n2 = h2 * 100 + t2 * 10 + o2;
    return {
      q: `${n1} + ${n2} =`,
      ans: n1 + n2,
      num1: n1,
      num2: n2,
      op: '+' as const,
      type: 'addition' as const,
      format: 'vertical' as const,
      desc: '받아올림 있는 세 자리 수 덧셈',
    };
  } else {
    // 6번: 받아내림 있는 세 자리 수 뺄셈 (십의 자리 또는 백의 자리)
    const o1 = getRandomInt(1, 4), o2 = getRandomInt(o1 + 2, 9);
    const t1 = getRandomInt(3, 8), t2 = getRandomInt(1, t1 - 1);
    const h1 = getRandomInt(4, 8), h2 = getRandomInt(1, h1 - 1);
    const n1 = h1 * 100 + t1 * 10 + o1;
    const n2 = h2 * 100 + t2 * 10 + o2;
    return {
      q: `${n1} − ${n2} =`,
      ans: n1 - n2,
      num1: n1,
      num2: n2,
      op: '-' as const,
      type: 'subtraction' as const,
      format: 'vertical' as const,
      desc: '받아내림 있는 세 자리 수 뺄셈',
    };
  }
}

// --------------------------------------------------------------------------
// 7~10번 슬롯: 2단원 당일 도형 개념 및 교과서 단원마무리 기반 퀴즈 (도형 그림 포함)
// --------------------------------------------------------------------------
export function generateUnit2TargetQuestion(
  levelId: number,
  qIndex: number
): { q: string; ans: string; mathVisual?: MathVisualSpec } {
  const letters = [
    { p1: 'ㄱ', p2: 'ㄴ', p3: 'ㄷ' },
    { p1: 'ㄷ', p2: 'ㄹ', p3: 'ㅁ' },
    { p1: 'ㅁ', p2: 'ㅂ', p3: 'ㅅ' },
  ];
  const set = letters[getRandomInt(0, letters.length - 1)];

  switch (levelId) {
    // 1단계: 선의 종류 (단원마무리 1번 유형)
    case 1: {
      const qPool: { q: string; ans: string; mathVisual?: MathVisualSpec }[] = [
        {
          q: `두 점을 곧게 이은 선은 무엇일까요?`,
          ans: '선분',
          mathVisual: { kind: 'plane-figure', figure: 'segment', labels: ['ㄱ', 'ㄴ'] },
        },
        {
          q: `점 ${set.p1}에서 시작하여 점 ${set.p2} 쪽으로 끝없이 늘인 곧은 선은?`,
          ans: `반직선 ${set.p1}${set.p2}`,
          mathVisual: { kind: 'plane-figure', figure: 'ray', labels: [set.p1, set.p2] },
        },
        {
          q: `선분을 양쪽으로 끝없이 늘인 곧은 선은 무엇일까요?`,
          ans: '직선',
          mathVisual: { kind: 'plane-figure', figure: 'line', labels: ['ㄱ', 'ㄴ'] },
        },
        {
          q: `점 ${set.p1}과 점 ${set.p2}을 이은 선분은 '선분 ${set.p1}${set.p2}' 또는 '선분 [    ]'입니다.`,
          ans: `${set.p2}${set.p1}`,
          mathVisual: { kind: 'plane-figure', figure: 'segment', labels: [set.p1, set.p2] },
        },
      ];
      return qPool[qIndex - 7] || qPool[0];
    }

    // 2단계: 각 알아보기 (단원마무리 2번 유형)
    case 2: {
      const qPool: { q: string; ans: string; mathVisual?: MathVisualSpec }[] = [
        {
          q: `한 점에서 그은 두 반직선으로 이루어진 도형은?`,
          ans: '각',
          mathVisual: { kind: 'plane-figure', figure: 'angle', labels: ['ㄱ', 'ㄴ', 'ㄷ'] },
        },
        {
          q: `각 ${set.p1}${set.p2}${set.p3}에서 꼭짓점은 점 [    ]입니다.`,
          ans: set.p2,
          mathVisual: { kind: 'plane-figure', figure: 'angle', labels: [set.p1, set.p2, set.p3] },
        },
        {
          q: `각 ${set.p1}${set.p2}${set.p3}의 변 2개는 '변 ${set.p2}${set.p1}'과 '변 [    ]'입니다.`,
          ans: `${set.p2}${set.p3}`,
          mathVisual: { kind: 'plane-figure', figure: 'angle', labels: [set.p1, set.p2, set.p3] },
        },
        {
          q: `한 각에서 꼭짓점은 몇 개일까요?`,
          ans: '1개',
          mathVisual: { kind: 'plane-figure', figure: 'angle', labels: ['ㄱ', 'ㄴ', 'ㄷ'] },
        },
      ];
      return qPool[qIndex - 7] || qPool[0];
    }

    // 3단계: 직각 알아보기 (단원마무리 3번 유형)
    case 3: {
      const qPool: { q: string; ans: string; mathVisual?: MathVisualSpec }[] = [
        {
          q: `종이를 반듯하게 두 번 접었을 때 생기는 각은?`,
          ans: '직각',
          mathVisual: { kind: 'plane-figure', figure: 'right-angle' },
        },
        {
          q: `직각을 찾을 때 가장 편리한 도구는 [  삼각자 / 줄자  ]입니다.`,
          ans: '삼각자',
          mathVisual: { kind: 'plane-figure', figure: 'right-triangle' },
        },
        {
          q: `삼각자에서 직각은 모두 몇 개일까요?`,
          ans: '1개',
          mathVisual: { kind: 'plane-figure', figure: 'right-triangle' },
        },
        {
          q: `시계의 두 바늘이 3시를 가리킬 때 이루는 각은?`,
          ans: '직각',
          mathVisual: { kind: 'clock', hour: 3, minute: 0 },
        },
      ];
      return qPool[qIndex - 7] || qPool[0];
    }

    // 4단계: 직각삼각형 알아보기
    case 4: {
      const qPool: { q: string; ans: string; mathVisual?: MathVisualSpec }[] = [
        {
          q: `한 각이 직각인 삼각형을 무엇이라고 할까요?`,
          ans: '직각삼각형',
          mathVisual: { kind: 'plane-figure', figure: 'right-triangle' },
        },
        {
          q: `직각삼각형에서 직각은 몇 개일까요?`,
          ans: '1개',
          mathVisual: { kind: 'plane-figure', figure: 'right-triangle' },
        },
        {
          q: `직각삼각형의 변은 [    ]개, 꼭짓점은 [    ]개입니다.`,
          ans: '3, 3',
          mathVisual: { kind: 'plane-figure', figure: 'right-triangle' },
        },
        {
          q: `삼각형에서 직각이 2개일 수 [ 있다 / 없다 ].`,
          ans: '없다',
          mathVisual: { kind: 'plane-figure', figure: 'right-triangle' },
        },
      ];
      return qPool[qIndex - 7] || qPool[0];
    }

    // 5단계: 직사각형 알아보기 (단원마무리 4번 유형)
    case 5: {
      const qPool: { q: string; ans: string; mathVisual?: MathVisualSpec }[] = [
        {
          q: `네 각이 모두 직각인 사각형을 무엇이라고 할까요?`,
          ans: '직사각형',
          mathVisual: { kind: 'plane-figure', figure: 'rectangle' },
        },
        {
          q: `직사각형에서 직각은 모두 몇 개일까요?`,
          ans: '4개',
          mathVisual: { kind: 'plane-figure', figure: 'rectangle' },
        },
        {
          q: `직사각형은 마주 보는 두 변의 길이가 서로 [ 같습니다 / 다릅니다 ].`,
          ans: '같습니다',
          mathVisual: { kind: 'plane-figure', figure: 'rect-sides', sideA: 6, sideB: 4 },
        },
        {
          q: `네 각이 직각이고 변이 4개인 도형은 직사각형이 [ 맞다 / 아니다 ].`,
          ans: '맞다',
          mathVisual: { kind: 'plane-figure', figure: 'rectangle' },
        },
      ];
      return qPool[qIndex - 7] || qPool[0];
    }

    // 6단계: 정사각형 알아보기 (단원마무리 4번 유형)
    case 6: {
      const len = getRandomInt(3, 8);
      const qPool: { q: string; ans: string; mathVisual?: MathVisualSpec }[] = [
        {
          q: `네 각이 모두 직각이고 네 변의 길이가 모두 같은 사각형은?`,
          ans: '정사각형',
          mathVisual: { kind: 'plane-figure', figure: 'square' },
        },
        {
          q: `정사각형에서 직각은 모두 몇 개일까요?`,
          ans: '4개',
          mathVisual: { kind: 'plane-figure', figure: 'square' },
        },
        {
          q: `한 변의 길이가 ${len} cm인 정사각형의 네 변의 길이의 합은?`,
          ans: `${len * 4} cm`,
          mathVisual: { kind: 'plane-figure', figure: 'square-sides', sideA: len },
        },
        {
          q: `네 변의 길이만 같고 직각이 없으면 정사각형이 [ 맞다 / 아니다 ].`,
          ans: '아니다',
          mathVisual: { kind: 'plane-figure', figure: 'square' },
        },
      ];
      return qPool[qIndex - 7] || qPool[0];
    }

    default:
      return { q: '직각은 몇 개일까요?', ans: '1개' };
  }
}

// --------------------------------------------------------------------------
// 7단계: 2단원 총괄 종합 생성기 (3x3 그리드 전용 9문항)
// --------------------------------------------------------------------------
export function generateUnit2Comprehensive9(): Array<{
  no: number;
  q: string;
  ans: string;
  mathVisual?: MathVisualSpec;
}> {
  const letterSets = [
    { p1: 'ㄱ', p2: 'ㄴ', p3: 'ㄷ' },
    { p1: 'ㄷ', p2: 'ㄹ', p3: 'ㅁ' },
    { p1: 'ㅁ', p2: 'ㅂ', p3: 'ㅅ' },
  ];
  const raySet = letterSets[getRandomInt(0, letterSets.length - 1)];
  const angleSet = letterSets[getRandomInt(0, letterSets.length - 1)];
  const sqLen = getRandomInt(3, 9);
  return [
    { no: 1, q: '두 점을 곧게 이은 선은?', ans: '선분', mathVisual: { kind: 'plane-figure', figure: 'segment', labels: ['ㄱ', 'ㄴ'] } },
    { no: 2, q: `점 ${raySet.p1}에서 시작하여 점 ${raySet.p2} 쪽으로 끝없이 늘인 곧은 선은?`, ans: `반직선 ${raySet.p1}${raySet.p2}`, mathVisual: { kind: 'plane-figure', figure: 'ray', labels: [raySet.p1, raySet.p2] } },
    { no: 3, q: '선분을 양쪽으로 끝없이 늘인 곧은 선은?', ans: '직선', mathVisual: { kind: 'plane-figure', figure: 'line', labels: ['ㄱ', 'ㄴ'] } },
    { no: 4, q: `각 ${angleSet.p1}${angleSet.p2}${angleSet.p3}에서 꼭짓점은 점 [    ]입니다.`, ans: angleSet.p2, mathVisual: { kind: 'plane-figure', figure: 'angle', labels: [angleSet.p1, angleSet.p2, angleSet.p3] } },
    { no: 5, q: '종이를 반듯하게 두 번 접었을 때 생기는 각은?', ans: '직각', mathVisual: { kind: 'plane-figure', figure: 'right-angle' } },
    { no: 6, q: '직각이 1개 있는 삼각형을 무엇이라고 할까요?', ans: '직각삼각형', mathVisual: { kind: 'plane-figure', figure: 'right-triangle' } },
    { no: 7, q: '네 각이 모두 직각인 사각형은?', ans: '직사각형', mathVisual: { kind: 'plane-figure', figure: 'rectangle' } },
    { no: 8, q: '네 각이 모두 직각이고 네 변의 길이가 모두 같은 사각형은?', ans: '정사각형', mathVisual: { kind: 'plane-figure', figure: 'square' } },
    { no: 9, q: `한 변이 ${sqLen} cm인 정사각형의 네 변의 길이의 합은?`, ans: `${sqLen * 4} cm`, mathVisual: { kind: 'plane-figure', figure: 'square-sides', sideA: sqLen } },
  ];
}

// --------------------------------------------------------------------------
// Problem 객체 반환 함수 (WorksheetView 및 App에서 사용)
// --------------------------------------------------------------------------
export function generateUnit2PlaneFiguresProblems(targetId: string): Problem[] {
  const match = targetId.match(/unit2_3_1_step(\d+)/);
  const levelId = match ? parseInt(match[1], 10) : 1;

  // 7단계: 3x3 그리드 9문항 총괄 종합
  if (levelId === 7) {
    const rawList = generateUnit2Comprehensive9();
    return rawList.map((item, idx) => {
      const probNo = idx + 1;
      return {
        id: probNo,
        stage: 5,
        stageName: '종합 퀴즈',
        stageSubtitle: '평면도형 핵심 총괄',
        stageColor: 'emerald',
        type: 'text-quiz',
        format: 'text',
        questionText: item.q,
        displayStr: item.q,
        answerStr: item.ans,
        acceptedAnswers: [item.ans, item.ans.replace(/\s+/g, '')],
        mathVisual: item.mathVisual,
      };
    });
  }

  // 1~6단계: 10문항 2x5 그리드
  const problems: Problem[] = [];

  // [1~2번] 2학년 기초 도형 선수 (변·꼭짓점·삼각형/사각형 구분)
  const grade2ShapePool = [
    { q: '삼각형의 변은 모두 [   ]개입니다.', ans: '3', accepted: ['3', '3개'] },
    { q: '사각형의 꼭짓점은 모두 [   ]개입니다.', ans: '4', accepted: ['4', '4개'] },
    { q: '변이 3개, 꼭짓점이 3개인 도형은 [   ]입니다.', ans: '삼각형', accepted: ['삼각형'] },
    { q: '변이 4개, 꼭짓점이 4개인 도형은 [   ]입니다.', ans: '사각형', accepted: ['사각형'] },
    { q: '삼각형의 꼭짓점은 모두 [   ]개입니다.', ans: '3', accepted: ['3', '3개'] },
    { q: '사각형의 변은 모두 [   ]개입니다.', ans: '4', accepted: ['4', '4개'] },
  ].sort(() => Math.random() - 0.5);

  for (let i = 1; i <= 2; i++) {
    const item = grade2ShapePool[i - 1];
    problems.push({
      id: i,
      stage: 1,
      stageName: '① 도형 선수',
      stageSubtitle: '2학년 평면도형 기초 (변·꼭짓점)',
      stageColor: 'amber',
      type: 'text-quiz',
      format: 'text',
      questionText: item.q,
      displayStr: item.q,
      answerStr: item.ans,
      acceptedAnswers: item.accepted,
    });
  }

  // [3~4번] 직전 1단원 핵심 연산 감각 유지 (올림/내림 없는 세 자리 수 덧셈·뺄셈)
  for (let i = 3; i <= 4; i++) {
    const raw = generateUnit2Slot3_4(i);
    problems.push({
      id: i,
      stage: 2,
      stageName: '② 연산 유지',
      stageSubtitle: raw.desc,
      stageColor: 'sky',
      type: raw.type,
      format: raw.format,
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: `${raw.num1} ${raw.op} ${raw.num2}`,
      answerStr: `${raw.ans}`,
    });
  }

  // [5~6번] 직전 차시 평면도형 누적 복습 (1차시만 1단원 올림/내림 세 자리 연산 유지)
  if (levelId <= 1) {
    for (let i = 5; i <= 6; i++) {
      const raw = generateUnit2Slot5_6(i);
      problems.push({
        id: i,
        stage: 3,
        stageName: '③ 1단원 누적',
        stageSubtitle: raw.desc,
        stageColor: 'indigo',
        type: raw.type,
        format: raw.format,
        num1: raw.num1,
        num2: raw.num2,
        answer: raw.ans,
        displayStr: `${raw.num1} ${raw.op} ${raw.num2}`,
        answerStr: `${raw.ans}`,
      });
    }
  } else {
    for (let i = 5; i <= 6; i++) {
      const raw = generateUnit2TargetQuestion(levelId - 1, i + 2);
      problems.push({
        id: i,
        stage: 3,
        stageName: '③ 직전 복습',
        stageSubtitle: '직전 차시 도형 개념 복습',
        stageColor: 'indigo',
        type: 'text-quiz',
        format: 'text',
        questionText: raw.q,
        displayStr: raw.q,
        answerStr: raw.ans,
        acceptedAnswers: [raw.ans, raw.ans.replace(/\s+/g, '')],
        mathVisual: raw.mathVisual,
      });
    }
  }

  // [7~10번] 2단원 도형 당일 목표 (단원마무리 기반 텍스트·단답형 퀴즈)
  for (let i = 7; i <= 10; i++) {
    const raw = generateUnit2TargetQuestion(levelId, i);
    const stageNo = (i <= 8 ? 4 : 5) as ProblemStage;
    problems.push({
      id: i,
      stage: stageNo,
      stageName: i <= 8 ? '④ 도형 개념' : '⑤ 도형 개념',
      stageSubtitle: '2단원 도형 개념 퀴즈',
      stageColor: 'rose',
      type: 'text-quiz',
      format: 'text',
      questionText: raw.q,
      displayStr: raw.q,
      answerStr: raw.ans,
      acceptedAnswers: [raw.ans, raw.ans.replace(/\s+/g, '')],
      mathVisual: raw.mathVisual,
    });
  }

  return problems;
}
