/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage, MathVisualSpec } from '../types/math';
import { eunNeun } from '../utils/koreanJosa';

/* ==========================================================================
   해볼수학 | 초등 2학년 1학기 4단원 [길이 재기] (cm 기초 · 눈금자 · 어림)
   - unitId: 2104
   - 1~5차시 (기본 10문항, 2x5 그리드):
     * 1~2번 [선수학습]: 두 수의 차 (끝 눈금 − 시작 눈금 직결 뺄셈)
     * 3~4번 [선수학습]: 두 수의 합 (cm 길이 합치기 직결 덧셈)
     * 5~6번 [누적복습]: 직전 차시 누적 복습
     * 7~10번 [오늘목표]: 해당 차시 핵심 길이 재기 4문항
   - 6~8차시 ([종합] 9문항, 3x3 그리드):
     * 6차시: [종합] 자로 길이 재기 · 중간 눈금
     * 7차시: [종합] 길이 어림하기와 크기 비교 · 합과 차
     * 8차시: [종합] 4단원 길이 재기 전체
   ========================================================================== */

export const UNIT_2_1_4_LEVELS = [
  {
    id: 1,
    title: '① 여러 가지 단위로 길이 재기',
    shortLabel: '여러 가지 단위로 재기',
    example: '클립 6개 길이 vs 클립 4개 길이',
  },
  {
    id: 2,
    title: '② 1 cm 알아보기 · 0에서 시작하는 자 읽기',
    shortLabel: '0에서 시작하는 자 읽기',
    example: '눈금 0 → 7까지 = 7 cm',
  },
  {
    id: 3,
    title: '③ 자의 중간 눈금에서 시작해 길이 재기',
    shortLabel: '중간 눈금에서 길이 재기',
    example: '눈금 2 → 7까지 = 5 cm',
  },
  {
    id: 4,
    title: '④ 어림하고 약 몇 cm인지 나타내기',
    shortLabel: '약 몇 cm 어림하기',
    example: '눈금 6에 가까운 길이 → 약 6 cm',
  },
  {
    id: 5,
    title: '⑤ 길이의 크기 비교와 합·차 (cm)',
    shortLabel: 'cm 비교와 합·차',
    example: '8 cm + 5 cm = 13 cm, 15 cm − 7 cm = 8 cm',
  },
  {
    id: 6,
    title: '⑥ [종합] 자로 길이 재기 · 중간 눈금',
    shortLabel: '[종합] 자로 길이 재기',
    example: '임의 단위 · 0 시작 자 · 중간 눈금 자 읽기',
  },
  {
    id: 7,
    title: '⑦ [종합] 길이 어림하기와 크기 비교 · 합과 차',
    shortLabel: '[종합] 길이 어림·비교·합차',
    example: '약 몇 cm 어림하기 + cm 길이 비교와 합·차',
  },
  {
    id: 8,
    title: '⑧ [종합] 4단원 길이 재기 전체',
    shortLabel: '[종합] 4단원 길이 재기 전체',
    example: '임의 단위 · 눈금자 · 어림 · cm 합차 종합',
  },
] as const;

export const UNIT_2_1_4_STEPS: TargetAnalysis[] = UNIT_2_1_4_LEVELS.map((lvl) => ({
  id: `unit_2_1_4_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 2104,
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.shortLabel,
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.example,
  prerequisiteDescription:
    '끝 눈금−시작 눈금 대비 뺄셈(1~2번), 길이 합 대비 덧셈(3~4번), 직전 차시 누적 복습(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_2_1_4_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.shortLabel,
    subtractionBorrowing: false,
  },
}));

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeTextProblem(
  id: number,
  stage: ProblemStage,
  stageName: string,
  stageSubtitle: string,
  questionText: string,
  answerStr: string,
  extra?: Partial<Problem>
): Problem {
  return {
    id,
    stage,
    stageName,
    stageSubtitle,
    stageColor: stage <= 2 ? 'amber' : stage === 3 ? 'indigo' : 'emerald',
    type: extra?.type ?? 'wordProblem',
    format: extra?.format ?? 'horizontal',
    questionText,
    displayStr: extra?.displayStr ?? questionText,
    answerStr,
    ...extra,
  };
}

// --------------------------------------------------------------------------
// 선수학습 1~2번: 끝 눈금 − 시작 눈금 대비 한·두 자리 뺄셈
// --------------------------------------------------------------------------
function makePrereqSub(id: number, used: Set<string>): Problem {
  let a = 9;
  let b = 3;
  for (let t = 0; t < 30; t++) {
    if (id === 1) {
      a = randInt(5, 10);
      b = randInt(1, a - 2);
    } else {
      a = randInt(11, 18);
      b = randInt(2, 9);
    }
    const key = `sub_${a}_${b}`;
    if (!used.has(key)) {
      used.add(key);
      break;
    }
  }
  const ans = a - b;
  return {
    id,
    stage: 1,
    stageName: '선수학습',
    stageSubtitle: '눈금 차 구하기 기초 뺄셈',
    stageColor: 'amber',
    type: 'subtraction',
    format: 'horizontal',
    num1: a,
    num2: b,
    answer: ans,
    displayStr: `${a} − ${b} =`,
    horizontalExpr: `${a} − ${b} =`,
    answerStr: `${ans}`,
  };
}

// --------------------------------------------------------------------------
// 선수학습 3~4번: 길이 합치기 대비 덧셈
// --------------------------------------------------------------------------
function makePrereqAdd(id: number, used: Set<string>): Problem {
  let a = 6;
  let b = 5;
  for (let t = 0; t < 30; t++) {
    if (id === 3) {
      a = randInt(4, 9);
      b = randInt(3, 9);
    } else {
      a = randInt(11, 24);
      b = randInt(5, 14);
    }
    const key = `add_${a}_${b}`;
    if (!used.has(key)) {
      used.add(key);
      break;
    }
  }
  const ans = a + b;
  return {
    id,
    stage: 2,
    stageName: '선수학습',
    stageSubtitle: '길이 합치기 기초 덧셈',
    stageColor: 'amber',
    type: 'addition',
    format: 'horizontal',
    num1: a,
    num2: b,
    answer: ans,
    displayStr: `${a} + ${b} =`,
    horizontalExpr: `${a} + ${b} =`,
    answerStr: `${ans}`,
  };
}

// --------------------------------------------------------------------------
// 차시별 핵심 문항 빌더
// --------------------------------------------------------------------------

/** Step 1: 여러 가지 단위로 길이 재기 (임의 단위 비교·단위 크기와 횟수) */
function makeStep1Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const pool: Array<{ q: string; a: string; sub: string }> = [
    {
      sub: '임의 단위로 재기',
      q: '연필의 길이는 클립 6개와 같고, 크레파스는 클립 4개와 같습니다.\n연필이 크레파스보다 클립 몇 개만큼 더 긴가요?',
      a: '2개',
    },
    {
      sub: '임의 단위로 재기',
      q: '지우개는 단추 3개 길이, 풀은 단추 7개 길이입니다.\n풀은 지우개보다 단추 몇 개만큼 더 긴가요?',
      a: '4개',
    },
    {
      sub: '임의 단위로 재기',
      q: '수첩의 길이는 칫솔 2개와 같고, 칫솔 1개는 블록 5개와 같습니다.\n수첩은 블록 몇 개 길이와 같나요?',
      a: '10개',
    },
    {
      sub: '임의 단위로 재기',
      q: '색연필은 클립 5개 길이, 자는 클립 8개 길이입니다.\n색연필과 자를 이어 붙이면 클립 몇 개 길이인가요?',
      a: '13개',
    },
    {
      sub: '단위 크기와 횟수',
      q: '같은 책상을 클립으로 재면 12번, 연필로 재면 3번입니다.\n클립과 연필 중 길이가 더 긴 단위는 무엇인가요?',
      a: '연필',
    },
    {
      sub: '단위 크기와 횟수',
      q: '같은 필통을 지우개로 재면 5번, 바둑돌로 재면 9번입니다.\n지우개와 바둑돌 중 길이가 더 짧은 단위는 무엇인가요?',
      a: '바둑돌',
    },
    {
      sub: '임의 단위로 재기',
      q: '끈의 길이를 뼘으로 쟀더니 민수는 4뼘, 서연이는 5뼘이었습니다.\n민수와 서연이 중 한 뼘이 더 긴 사람은 누구인가요?',
      a: '민수',
    },
    {
      sub: '임의 단위로 재기',
      q: '리본을 블록으로 쟀더니 9개 길이였습니다.\n블록 3개 길이만큼 자르면 남은 리본은 블록 몇 개 길이인가요?',
      a: '6개',
    },
  ];
  return shuffle(pool)
    .slice(0, count)
    .map((item, idx) =>
      makeTextProblem(startId + idx, stage, stageName, item.sub, item.q, item.a)
    );
}

/** Step 2: 0에서 시작하는 cm 자 읽기 */
function makeStep2Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const objects = ['연필', '크레파스', '지우개', '색연필', '막대', '리본', '종이띠'];
  const lengths = shuffle([3, 4, 5, 6, 7, 8, 9]).slice(0, count);
  return lengths.map((cm, idx) => {
    const obj = objects[idx % objects.length];
    const visual: MathVisualSpec = {
      kind: 'ruler',
      totalMm: cm * 10,
      startCm: 0,
      endCm: cm,
      cmOnly: true,
    };
    return makeTextProblem(
      startId + idx,
      stage,
      stageName,
      '0에서 시작하는 자 읽기',
      `${obj}의 길이는 몇 cm인가요?`,
      `${cm} cm`,
      {
        displayStr: `${obj} 길이 (0 → ${cm} cm)`,
        mathVisual: visual,
      }
    );
  });
}

/** Step 3: 자의 중간 눈금에서 시작해 길이 재기 */
function makeStep3Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const pairs = shuffle([
    { s: 1, e: 5 },
    { s: 1, e: 7 },
    { s: 2, e: 6 },
    { s: 2, e: 8 },
    { s: 2, e: 9 },
    { s: 3, e: 7 },
    { s: 3, e: 9 },
    { s: 4, e: 9 },
    { s: 4, e: 10 },
    { s: 3, e: 8 },
  ]).slice(0, count);
  const objects = ['색연필', '연필', '풀', '막대', '크레파스', '종이띠'];

  return pairs.map((p, idx) => {
    const len = p.e - p.s;
    const obj = objects[idx % objects.length];
    const visual: MathVisualSpec = {
      kind: 'ruler',
      totalMm: len * 10,
      startCm: p.s,
      endCm: p.e,
      cmOnly: true,
    };
    return makeTextProblem(
      startId + idx,
      stage,
      stageName,
      '중간 눈금에서 길이 재기',
      `${obj}의 길이는 몇 cm인가요?`,
      `${len} cm`,
      {
        displayStr: `눈금 ${p.s} → ${p.e} (${len} cm)`,
        mathVisual: visual,
      }
    );
  });
}

/** Step 4: 어림하고 약 몇 cm인지 나타내기 */
function makeStep4Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  // Visual near-integer ruler readings (e.g., 4.2 cm → 약 4 cm, 5.8 cm → 약 6 cm)
  const visualCases = shuffle([
    { mm: 38, ans: '약 4 cm', label: '클립' },
    { mm: 42, ans: '약 4 cm', label: '지우개' },
    { mm: 48, ans: '약 5 cm', label: '열쇠' },
    { mm: 52, ans: '약 5 cm', label: '풀' },
    { mm: 58, ans: '약 6 cm', label: '크레파스' },
    { mm: 62, ans: '약 6 cm', label: '색연필' },
    { mm: 68, ans: '약 7 cm', label: '연필' },
    { mm: 72, ans: '약 7 cm', label: '칫솔 머리' },
    { mm: 78, ans: '약 8 cm', label: '막대' },
  ]);

  const estimateCases = shuffle([
    {
      q: '어느 길이가 가장 알맞을까요? (㉠ 1 cm   ㉡ 15 cm)\n새 연필 한 자루의 길이 → [   ]',
      a: '㉡',
    },
    {
      q: '어느 길이가 가장 알맞을까요? (㉠ 1 cm   ㉡ 20 cm)\n손톱의 너비 → [   ]',
      a: '㉠',
    },
    {
      q: '어느 길이가 가장 알맞을까요? (㉠ 5 cm   ㉡ 25 cm)\n수학 교과서의 긴 쪽 길이 → [   ]',
      a: '㉡',
    },
    {
      q: '어느 길이가 가장 알맞을까요? (㉠ 4 cm   ㉡ 40 cm)\n지우개의 길이 → [   ]',
      a: '㉠',
    },
    {
      q: '어느 길이가 가장 알맞을까요? (㉠ 2 cm   ㉡ 18 cm)\n어린이 숟가락의 길이 → [   ]',
      a: '㉡',
    },
  ]);

  const items: Problem[] = [];
  const visCount = count <= 2 ? count : Math.min(3, count - 1);
  for (let i = 0; i < visCount; i++) {
    const v = visualCases[i % visualCases.length];
    items.push(
      makeTextProblem(
        startId + items.length,
        stage,
        stageName,
        '약 몇 cm 읽기',
        `${v.label}의 길이는 약 몇 cm인가요?`,
        v.ans,
        {
          displayStr: `${v.label} 어림 (${v.ans})`,
          mathVisual: {
            kind: 'ruler',
            totalMm: v.mm,
            startCm: 0,
            endCm: v.mm / 10,
            cmOnly: true,
          },
        }
      )
    );
  }
  for (let i = 0; items.length < count; i++) {
    const e = estimateCases[i % estimateCases.length];
    items.push(
      makeTextProblem(
        startId + items.length,
        stage,
        stageName,
        '실생활 길이 어림',
        e.q,
        e.a
      )
    );
  }
  return items;
}

/** Step 5: cm 길이의 크기 비교와 합·차 */
function makeStep5Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const used = new Set<string>();
  const items: Problem[] = [];

  for (let i = 0; i < count; i++) {
    const mode = i % 3;
    if (mode === 0) {
      // cm 합
      let a = 8;
      let b = 6;
      for (let t = 0; t < 20; t++) {
        a = randInt(5, 28);
        b = randInt(4, 19);
        if (!used.has(`sum_${a}_${b}`)) {
          used.add(`sum_${a}_${b}`);
          break;
        }
      }
      const sum = a + b;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '길이의 합 (cm)',
          `${a} cm + ${b} cm = [   ] cm`,
          `${sum} cm`
        )
      );
    } else if (mode === 1) {
      // cm 차
      let a = 18;
      let b = 9;
      for (let t = 0; t < 20; t++) {
        a = randInt(12, 35);
        b = randInt(4, a - 3);
        if (!used.has(`diff_${a}_${b}`)) {
          used.add(`diff_${a}_${b}`);
          break;
        }
      }
      const diff = a - b;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '길이의 차 (cm)',
          `${a} cm − ${b} cm = [   ] cm`,
          `${diff} cm`
        )
      );
    } else {
      // 길이 비교 (문장제)
      const a = randInt(9, 24);
      let b = randInt(6, 22);
      if (b === a) b = a + 3;
      const diff = Math.abs(a - b);
      const longer = a > b ? '빨간 끈' : '파란 끈';
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '길이 비교하기',
          `빨간 끈은 ${a} cm, 파란 끈은 ${b} cm입니다.\n어느 끈이 몇 cm 더 긴가요?`,
          `${longer}, ${diff} cm`
        )
      );
    }
  }
  return items;
}

// --------------------------------------------------------------------------
// 메인 생성기
// --------------------------------------------------------------------------
export function generateUnit_2_1_4_Problems(stepId: string): Problem[] {
  const match = stepId.match(/step(\d+)$/);
  const stepNum = match ? parseInt(match[1], 10) : 1;
  const used = new Set<string>();

  // 6차시 [종합] 자로 길이 재기 · 중간 눈금 (3x3, 9문항)
  if (stepNum === 6) {
    const p1 = makeStep1Items(1, 1, 5, '종합');
    const p2to5 = makeStep2Items(4, 2, 5, '종합');
    const p6to9 = makeStep3Items(4, 6, 5, '종합');
    return [...p1, ...p2to5, ...p6to9].map((p, idx) => ({ ...p, id: idx + 1 }));
  }

  // 7차시 [종합] 길이 어림하기와 크기 비교 · 합과 차 (3x3, 9문항)
  if (stepNum === 7) {
    const p1to4 = makeStep4Items(4, 1, 5, '종합');
    const p5to9 = makeStep5Items(5, 5, 5, '종합');
    return [...p1to4, ...p5to9].map((p, idx) => ({ ...p, id: idx + 1 }));
  }

  // 8차시 [종합] 4단원 길이 재기 전체 (3x3, 9문항)
  if (stepNum >= 8) {
    const p1 = makeStep1Items(1, 1, 5, '종합');
    const p2to3 = makeStep2Items(2, 2, 5, '종합');
    const p4to5 = makeStep3Items(2, 4, 5, '종합');
    const p6to7 = makeStep4Items(2, 6, 5, '종합');
    const p8to9 = makeStep5Items(2, 8, 5, '종합');
    return [...p1, ...p2to3, ...p4to5, ...p6to7, ...p8to9].map((p, idx) => ({
      ...p,
      id: idx + 1,
    }));
  }

  // 1~5차시 (2x5, 10문항: 선수 4 + 누적복습 2 + 오늘목표 4)
  const p1 = makePrereqSub(1, used);
  const p2 = makePrereqSub(2, used);
  const p3 = makePrereqAdd(3, used);
  const p4 = makePrereqAdd(4, used);

  let review: Problem[];
  if (stepNum === 1) {
    // 1차시 누적복습: 두 수 비교·차 (길이 비교 감각 예열)
    const a1 = randInt(12, 25);
    const b1 = randInt(5, a1 - 3);
    const a2 = randInt(15, 30);
    const b2 = randInt(6, a2 - 4);
    review = [
      makeTextProblem(
        5,
        3,
        '누적복습',
        '수의 크기 차',
        `${a1}${eunNeun(a1)} ${b1}보다 얼마만큼 더 큰가요?`,
        `${a1 - b1}`
      ),
      makeTextProblem(
        6,
        3,
        '누적복습',
        '수의 크기 차',
        `${b2}보다 ${a2 - b2}만큼 더 큰 수는 얼마인가요?`,
        `${a2}`
      ),
    ];
  } else if (stepNum === 2) {
    review = makeStep1Items(2, 5, 3, '누적복습');
  } else if (stepNum === 3) {
    review = makeStep2Items(2, 5, 3, '누적복습');
  } else if (stepNum === 4) {
    review = makeStep3Items(2, 5, 3, '누적복습');
  } else {
    review = makeStep4Items(2, 5, 3, '누적복습');
  }

  let targets: Problem[];
  if (stepNum === 1) {
    targets = makeStep1Items(4, 7, 5, '오늘목표');
  } else if (stepNum === 2) {
    targets = makeStep2Items(4, 7, 5, '오늘목표');
  } else if (stepNum === 3) {
    targets = makeStep3Items(4, 7, 5, '오늘목표');
  } else if (stepNum === 4) {
    targets = makeStep4Items(4, 7, 5, '오늘목표');
  } else {
    targets = makeStep5Items(4, 7, 5, '오늘목표');
  }

  return [p1, p2, p3, p4, ...review, ...targets].map((p, idx) => ({
    ...p,
    id: idx + 1,
  }));
}
