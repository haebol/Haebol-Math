/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';

/* ==========================================================================
   해볼수학 | 초등 4학년 1학기 2단원 [각도] (예각·직각·둔각 · 각도기 · 합과 차 · 삼각형/사각형)
   - unitId: 4102
   - 1~6차시 (기본 10문항, 2x5 그리드):
     * 1~2번 [선수학습]: 180 − □ 및 두 수의 합 (일직선·삼각형 180° 직결)
     * 3~4번 [선수학습]: 360 − □ 및 세 수의 합 (사각형 360° 직결)
     * 5~6번 [누적복습]: 직전 차시 누적 복습 (1차시는 3-1 직각·직각삼각형 복습)
     * 7~10번 [오늘목표]: 해당 차시 핵심 각도 문항 4문항
   - 7~9차시 ([종합] 9문항, 3x3 그리드):
     * 7차시: [종합] 각도기 읽기와 예각·직각·둔각
     * 8차시: [종합] 각도의 합·차와 삼각형·사각형
     * 9차시: [종합] 2단원 각도 전체 (각도기·합차·삼각형·사각형)
   ========================================================================== */

export const UNIT_4_1_2_LEVELS = [
  {
    id: 1,
    title: '① 각의 크기 비교와 예각 · 직각 · 둔각',
    shortLabel: '예각 · 직각 · 둔각',
    example: '45° → 예각, 90° → 직각, 130° → 둔각',
  },
  {
    id: 2,
    title: '② 각도기로 각의 크기 재기 (오른쪽 0° 눈금)',
    shortLabel: '각도기 읽기 (오른쪽 0°)',
    example: '안쪽 눈금 0°부터 읽어 각도 구하기',
  },
  {
    id: 3,
    title: '③ 각도기 안쪽 · 바깥쪽 눈금 읽기 (왼쪽 0° 포함)',
    shortLabel: '각도기 양쪽 눈금 읽기',
    example: '기준선 0°에 맞춰 안쪽·바깥쪽 눈금 읽기',
  },
  {
    id: 4,
    title: '④ 각도의 합과 차 · 일직선(180°) 위의 각',
    shortLabel: '각도의 합과 차 · 180°',
    example: '65° + 75° = 140°, 180° − 125° = 55°',
  },
  {
    id: 5,
    title: '⑤ 삼각형의 세 각의 크기의 합 (180°)',
    shortLabel: '삼각형 세 각의 합 180°',
    example: '180° − (65° + 55°) = 60°',
  },
  {
    id: 6,
    title: '⑥ 사각형의 네 각의 크기의 합 (360°)',
    shortLabel: '사각형 네 각의 합 360°',
    example: '360° − (90° + 90° + 115°) = 65°',
  },
  {
    id: 7,
    title: '⑦ [종합] 각도기 읽기와 예각·직각·둔각',
    shortLabel: '[종합] 각도기·예각·둔각',
    example: '예각·직각·둔각 분류 + 안쪽·바깥쪽 각도기 읽기',
  },
  {
    id: 8,
    title: '⑧ [종합] 각도의 합·차와 삼각형·사각형',
    shortLabel: '[종합] 각도 합차·삼각형·사각형',
    example: '일직선 180° · 삼각형 세 각 180° · 사각형 네 각 360°',
  },
  {
    id: 9,
    title: '⑨ [종합] 2단원 각도 전체 (각도기·합차·도형)',
    shortLabel: '[종합] 2단원 각도 전체',
    example: '각도기 · 일직선 · 삼각형 180° · 사각형 360°',
  },
] as const;

export const UNIT_4_1_2_STEPS: TargetAnalysis[] = UNIT_4_1_2_LEVELS.map((lvl) => ({
  id: `unit_4_1_2_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 4102,
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.shortLabel,
  dividendDigits: 3,
  dividendForm: 'threeDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.example,
  prerequisiteDescription:
    '180 기준 덧뺄셈(1~2번), 360 기준 덧뺄셈(3~4번), 직전 차시 누적 복습(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_4_1_2_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.shortLabel,
    subtractionBorrowing: true,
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
// 선수학습 1~2번: 180° 기준 덧셈·뺄셈 (일직선·삼각형 세 각의 합 직결)
// --------------------------------------------------------------------------
function makePrereq180(id: number): Problem {
  if (id === 1) {
    const a = randInt(4, 13) * 10 + (Math.random() < 0.5 ? 0 : 5);
    const ans = 180 - a;
    return {
      id,
      stage: 1,
      stageName: '선수학습',
      stageSubtitle: '180° 대비 뺄셈',
      stageColor: 'amber',
      type: 'subtraction',
      format: 'horizontal',
      num1: 180,
      num2: a,
      answer: ans,
      displayStr: `180 − ${a} =`,
      horizontalExpr: `180 − ${a} =`,
      answerStr: `${ans}`,
    };
  }
  const a = randInt(4, 8) * 10 + (Math.random() < 0.5 ? 0 : 5);
  const b = randInt(3, 8) * 10 + (Math.random() < 0.5 ? 0 : 5);
  const ans = a + b;
  return {
    id,
    stage: 1,
    stageName: '선수학습',
    stageSubtitle: '두 각의 합 기초 덧셈',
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
// 선수학습 3~4번: 360° 기준 뺄셈·세 수의 합 (사각형 네 각의 합 직결)
// --------------------------------------------------------------------------
function makePrereq360(id: number): Problem {
  if (id === 3) {
    const a = randInt(20, 31) * 10 + (Math.random() < 0.5 ? 0 : 5);
    const ans = 360 - a;
    return {
      id,
      stage: 2,
      stageName: '선수학습',
      stageSubtitle: '360° 대비 뺄셈',
      stageColor: 'amber',
      type: 'subtraction',
      format: 'horizontal',
      num1: 360,
      num2: a,
      answer: ans,
      displayStr: `360 − ${a} =`,
      horizontalExpr: `360 − ${a} =`,
      answerStr: `${ans}`,
    };
  }
  const a = randInt(7, 11) * 10;
  const b = randInt(6, 10) * 10;
  const c = randInt(5, 9) * 10 + (Math.random() < 0.5 ? 0 : 5);
  const ans = a + b + c;
  return makeTextProblem(
    id,
    2,
    '선수학습',
    '세 각의 합 기초 덧셈',
    `${a} + ${b} + ${c} =`,
    `${ans}`,
    { type: 'addition', horizontalExpr: `${a} + ${b} + ${c} =` }
  );
}

// --------------------------------------------------------------------------
// 차시별 핵심 문항 빌더
// --------------------------------------------------------------------------

/** Step 1: 예각 · 직각 · 둔각 분류 */
function makeStep1Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const visualPool = shuffle([
    { deg: 35, ans: '예각' },
    { deg: 55, ans: '예각' },
    { deg: 70, ans: '예각' },
    { deg: 90, ans: '직각' },
    { deg: 120, ans: '둔각' },
    { deg: 135, ans: '둔각' },
    { deg: 150, ans: '둔각' },
  ]);
  const numPool = shuffle([
    { deg: 25, ans: '예각' },
    { deg: 85, ans: '예각' },
    { deg: 90, ans: '직각' },
    { deg: 95, ans: '둔각' },
    { deg: 145, ans: '둔각' },
    { deg: 170, ans: '둔각' },
  ]);

  const items: Problem[] = [];
  for (let i = 0; i < count; i++) {
    if (i % 2 === 0) {
      const v = visualPool[Math.floor(i / 2) % visualPool.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '그림 보고 예각·직각·둔각',
          '그림의 각은 예각, 직각, 둔각 중 어느 것인가요?',
          v.ans,
          {
            displayStr: `${v.deg}° (${v.ans}) 분류`,
            mathVisual: {
              kind: 'angle-figure',
              variant: 'single',
              angleDeg: v.deg,
            },
          }
        )
      );
    } else {
      const n = numPool[Math.floor(i / 2) % numPool.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '각도 보고 예각·직각·둔각',
          `${n.deg}°는 예각, 직각, 둔각 중 어느 것인가요?`,
          n.ans
        )
      );
    }
  }
  return items;
}

/** Step 2: 각도기 읽기 (오른쪽 0° 기준선 — 안쪽 눈금) */
function makeStep2Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const degs = shuffle([30, 40, 50, 60, 70, 75, 80, 100, 110, 120, 130, 140, 150]).slice(0, count);
  return degs.map((deg, idx) =>
    makeTextProblem(
      startId + idx,
      stage,
      stageName,
      '각도기 읽기 (오른쪽 0°)',
      '각도기를 보고 각의 크기를 쓰세요.',
      `${deg}°`,
      {
        displayStr: `각도기 읽기 (${deg}°)`,
        mathVisual: {
          kind: 'protractor',
          angleDeg: deg,
          direction: 'right',
        },
      }
    )
  );
}

/** Step 3: 각도기 양쪽 눈금 읽기 (왼쪽 0° 바깥쪽 눈금 중심) */
function makeStep3Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const degs = shuffle([25, 35, 45, 55, 65, 75, 115, 125, 135, 145, 155]).slice(0, count);
  return degs.map((deg, idx) => {
    const dir: 'left' | 'right' = idx % 3 === 2 ? 'right' : 'left';
    return makeTextProblem(
      startId + idx,
      stage,
      stageName,
      dir === 'left' ? '각도기 읽기 (왼쪽 0°)' : '각도기 읽기 (오른쪽 0°)',
      '기준선이 0°인 눈금을 따라 각의 크기를 쓰세요.',
      `${deg}°`,
      {
        displayStr: `각도기 ${dir === 'left' ? '왼쪽' : '오른쪽'} (${deg}°)`,
        mathVisual: {
          kind: 'protractor',
          angleDeg: deg,
          direction: dir,
        },
      }
    );
  });
}

/** Step 4: 각도의 합과 차 + 일직선(180°) 위 두 각 */
function makeStep4Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const straightCases = shuffle([
    { left: 125, right: 55, missing: 'right' as const },
    { left: 110, right: 70, missing: 'right' as const },
    { left: 135, right: 45, missing: 'left' as const },
    { left: 140, right: 40, missing: 'left' as const },
    { left: 115, right: 65, missing: 'right' as const },
    { left: 130, right: 50, missing: 'left' as const },
  ]);

  const items: Problem[] = [];
  for (let i = 0; i < count; i++) {
    if (i % 3 === 0) {
      // 각도의 합
      const a = randInt(4, 10) * 10 + (Math.random() < 0.5 ? 0 : 5);
      const b = randInt(3, 7) * 10 + (Math.random() < 0.5 ? 0 : 5);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '각도의 합',
          `${a}° + ${b}° = [   ]°`,
          `${a + b}°`
        )
      );
    } else if (i % 3 === 1) {
      // 각도의 차
      const a = randInt(10, 16) * 10 + (Math.random() < 0.5 ? 0 : 5);
      const b = randInt(3, 8) * 10 + (Math.random() < 0.5 ? 0 : 5);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '각도의 차',
          `${a}° − ${b}° = [   ]°`,
          `${a - b}°`
        )
      );
    } else {
      // 일직선 180° 위 빈칸 각
      const sc = straightCases[i % straightCases.length];
      const ans = sc.missing === 'left' ? sc.left : sc.right;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '일직선(180°) 위의 각',
          '□ 안에 알맞은 각도를 구하세요.',
          `${ans}°`,
          {
            displayStr: `180° − ${180 - ans}° = ${ans}°`,
            mathVisual: {
              kind: 'angle-figure',
              variant: 'straight-split',
              leftDeg: sc.left,
              rightDeg: sc.right,
              missingSide: sc.missing,
            },
          }
        )
      );
    }
  }
  return items;
}

/** Step 5: 삼각형 세 각의 크기의 합 (180°) */
function makeStep5Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const pool = shuffle([
    { angles: [60, 70, null] as Array<number | null>, ans: 50 },
    { angles: [55, 65, null] as Array<number | null>, ans: 60 },
    { angles: [90, 35, null] as Array<number | null>, ans: 55 },
    { angles: [90, 40, null] as Array<number | null>, ans: 50 },
    { angles: [45, null, 80] as Array<number | null>, ans: 55 },
    { angles: [null, 50, 75] as Array<number | null>, ans: 55 },
    { angles: [90, 25, null] as Array<number | null>, ans: 65 },
    { angles: [70, 45, null] as Array<number | null>, ans: 65 },
    { angles: [35, 85, null] as Array<number | null>, ans: 60 },
  ]).slice(0, count);

  return pool.map((item, idx) =>
    makeTextProblem(
      startId + idx,
      stage,
      stageName,
      '삼각형 세 각의 합 (180°)',
      '삼각형에서 □ 안에 알맞은 각도를 구하세요.',
      `${item.ans}°`,
      {
        displayStr: `삼각형 빈칸 각 (${item.ans}°)`,
        mathVisual: {
          kind: 'angle-figure',
          variant: 'triangle-angles',
          angles: item.angles,
        },
      }
    )
  );
}

/** Step 6: 사각형 네 각의 크기의 합 (360°) */
function makeStep6Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const pool = shuffle([
    { angles: [90, 110, null, 90] as Array<number | null>, ans: 70 },
    { angles: [90, 65, null, 90] as Array<number | null>, ans: 115 },
    { angles: [90, 75, null, 90] as Array<number | null>, ans: 105 },
    { angles: [80, 95, 110, null] as Array<number | null>, ans: 75 },
    { angles: [75, 105, null, 85] as Array<number | null>, ans: 95 },
    { angles: [100, 85, 95, null] as Array<number | null>, ans: 80 },
    { angles: [90, 125, null, 90] as Array<number | null>, ans: 55 },
    { angles: [70, 115, 85, null] as Array<number | null>, ans: 90 },
  ]).slice(0, count);

  return pool.map((item, idx) =>
    makeTextProblem(
      startId + idx,
      stage,
      stageName,
      '사각형 네 각의 합 (360°)',
      '사각형에서 □ 안에 알맞은 각도를 구하세요.',
      `${item.ans}°`,
      {
        displayStr: `사각형 빈칸 각 (${item.ans}°)`,
        mathVisual: {
          kind: 'angle-figure',
          variant: 'quad-angles',
          angles: item.angles,
        },
      }
    )
  );
}

// --------------------------------------------------------------------------
// 메인 생성기
// --------------------------------------------------------------------------
export function generateUnit_4_1_2_Problems(stepId: string): Problem[] {
  const match = stepId.match(/step(\d+)$/);
  const stepNum = match ? parseInt(match[1], 10) : 1;

  // 7차시 [종합] 각도기 읽기와 예각·직각·둔각 (3x3, 9문항)
  if (stepNum === 7) {
    const p1to3 = makeStep1Items(3, 1, 5, '종합');
    const p4to6 = makeStep2Items(3, 4, 5, '종합');
    const p7to9 = makeStep3Items(3, 7, 5, '종합');
    return [...p1to3, ...p4to6, ...p7to9].map((p, idx) => ({
      ...p,
      id: idx + 1,
    }));
  }

  // 8차시 [종합] 각도의 합·차와 삼각형·사각형 (3x3, 9문항)
  if (stepNum === 8) {
    const p1to3 = makeStep4Items(3, 1, 5, '종합');
    const p4to6 = makeStep5Items(3, 4, 5, '종합');
    const p7to9 = makeStep6Items(3, 7, 5, '종합');
    return [...p1to3, ...p4to6, ...p7to9].map((p, idx) => ({
      ...p,
      id: idx + 1,
    }));
  }

  // 9차시 [종합] 2단원 각도 전체 (3x3, 9문항)
  if (stepNum >= 9) {
    const p1 = makeStep1Items(1, 1, 5, '종합');
    const p2 = makeStep2Items(1, 2, 5, '종합');
    const p3 = makeStep3Items(1, 3, 5, '종합');
    const p4to5 = makeStep4Items(2, 4, 5, '종합');
    const p6to7 = makeStep5Items(2, 6, 5, '종합');
    const p8to9 = makeStep6Items(2, 8, 5, '종합');
    return [...p1, ...p2, ...p3, ...p4to5, ...p6to7, ...p8to9].map((p, idx) => ({
      ...p,
      id: idx + 1,
    }));
  }

  // 1~6차시 (2x5, 10문항: 선수 4 + 누적복습 2 + 오늘목표 4)
  const p1 = makePrereq180(1);
  const p2 = makePrereq180(2);
  const p3 = makePrereq360(3);
  const p4 = makePrereq360(4);

  let review: Problem[];
  if (stepNum === 1) {
    // 1차시 누적복습: 3-1 직각·직사각형 기초 복습
    review = [
      makeTextProblem(
        5,
        3,
        '누적복습',
        '3-1 직각의 크기',
        '직각의 크기는 몇 도(°)인가요?',
        '90°'
      ),
      makeTextProblem(
        6,
        3,
        '누적복습',
        '3-1 직사각형과 직각',
        '직사각형에는 직각이 모두 몇 개 있나요?',
        '4개'
      ),
    ];
  } else if (stepNum === 2) {
    review = makeStep1Items(2, 5, 3, '누적복습');
  } else if (stepNum === 3) {
    review = makeStep2Items(2, 5, 3, '누적복습');
  } else if (stepNum === 4) {
    review = makeStep3Items(2, 5, 3, '누적복습');
  } else if (stepNum === 5) {
    review = makeStep4Items(2, 5, 3, '누적복습');
  } else {
    review = makeStep5Items(2, 5, 3, '누적복습');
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
  } else if (stepNum === 5) {
    targets = makeStep5Items(4, 7, 5, '오늘목표');
  } else {
    targets = makeStep6Items(4, 7, 5, '오늘목표');
  }

  return [p1, p2, p3, p4, ...review, ...targets].map((p, idx) => ({
    ...p,
    id: idx + 1,
  }));
}
