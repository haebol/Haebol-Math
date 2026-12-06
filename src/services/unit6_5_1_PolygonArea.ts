/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';

/* ==========================================================================
   해볼수학 | 초등 5학년 1학기 6단원 [다각형의 둘레와 넓이]
   - unitId: 5106
   - 1~6차시 (기본 10문항, 2x5 그리드):
     * 1~2번 [선수학습]: (a + b) × 2 및 (a × b) ÷ 2 혼합 계산 (둘레·삼각형/마름모 직결)
     * 3~4번 [선수학습]: 두 자리 곱셈 및 (a + b) × c ÷ 2 (직사각형·사다리꼴 직결)
     * 5~6번 [누적복습]: 직전 차시 누적 복습 (1차시는 1 m = 100 cm · 변의 성질 복습)
     * 7~10번 [오늘목표]: 해당 차시 핵심 다각형 둘레/넓이 4문항
   - 7~9차시 ([종합] 9문항, 3x3 그리드):
     * 7차시: [종합] 둘레 · 넓이 단위 · 평행사변형 · 삼각형
     * 8차시: [종합] 마름모와 사다리꼴의 넓이
     * 9차시: [종합] 6단원 다각형의 둘레와 넓이 전체
   ========================================================================== */

export const UNIT_5_1_6_LEVELS = [
  {
    id: 1,
    title: '① 정다각형과 사각형의 둘레',
    shortLabel: '다각형의 둘레',
    example: '정오각형 한 변 7 cm → 둘레 35 cm',
  },
  {
    id: 2,
    title: '② 넓이의 단위 (cm²·m²·km²)와 직사각형·정사각형의 넓이',
    shortLabel: '넓이 단위 · 직사각형 넓이',
    example: '3 m² = 30000 cm², 가로 8 cm × 세로 5 cm = 40 cm²',
  },
  {
    id: 3,
    title: '③ 평행사변형의 넓이 (밑변 × 높이)',
    shortLabel: '평행사변형의 넓이',
    example: '밑변 9 cm × 높이 6 cm = 54 cm²',
  },
  {
    id: 4,
    title: '④ 삼각형의 넓이 (밑변 × 높이 ÷ 2)',
    shortLabel: '삼각형의 넓이',
    example: '밑변 10 cm × 높이 7 cm ÷ 2 = 35 cm²',
  },
  {
    id: 5,
    title: '⑤ 마름모의 넓이 (대각선 × 대각선 ÷ 2)',
    shortLabel: '마름모의 넓이',
    example: '8 cm × 6 cm ÷ 2 = 24 cm²',
  },
  {
    id: 6,
    title: '⑥ 사다리꼴의 넓이 ((윗변+아랫변) × 높이 ÷ 2)',
    shortLabel: '사다리꼴의 넓이',
    example: '(5 + 9) × 6 ÷ 2 = 42 cm²',
  },
  {
    id: 7,
    title: '⑦ [종합] 둘레 · 넓이 단위 · 평행사변형 · 삼각형',
    shortLabel: '[종합] 둘레·단위·평행·삼각',
    example: '둘레 + cm²/m²/km² 변환 + 평행사변형·삼각형 넓이',
  },
  {
    id: 8,
    title: '⑧ [종합] 마름모와 사다리꼴의 넓이',
    shortLabel: '[종합] 마름모·사다리꼴 넓이',
    example: '대각선×대각선÷2 · (윗변+아랫변)×높이÷2 집중',
  },
  {
    id: 9,
    title: '⑨ [종합] 6단원 다각형의 둘레와 넓이 전체',
    shortLabel: '[종합] 다각형 둘레와 넓이 전체',
    example: '정다각형·직사각형·평행사변형·삼각형·마름모·사다리꼴 총정리',
  },
] as const;

export const UNIT_5_1_6_STEPS: TargetAnalysis[] = UNIT_5_1_6_LEVELS.map((lvl) => ({
  id: `unit_5_1_6_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 5106,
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
    '둘레·삼각형 공식 직결 혼합계산(1~2번), 사다리꼴·넓이 공식 직결 곱셈(3~4번), 직전 차시 누적 복습(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_5_1_6_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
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
// 선수학습 1~2번: (a + b) × 2 (둘레 직결) & a × b ÷ 2 (삼각형·마름모 직결)
// --------------------------------------------------------------------------
function makePrereqFormula12(id: number): Problem {
  if (id === 1) {
    const a = randInt(5, 14);
    const b = randInt(3, 11);
    const ans = (a + b) * 2;
    const expr = `(${a} + ${b}) × 2 =`;
    return makeTextProblem(id, 1, '선수학습', '둘레 공식 혼합계산', expr, `${ans}`, {
      type: 'multiplication',
      horizontalExpr: expr,
    });
  }
  const even = randInt(3, 8) * 2;
  const odd = randInt(3, 11);
  const ans = (even * odd) / 2;
  const expr = `${even} × ${odd} ÷ 2 =`;
  return makeTextProblem(id, 1, '선수학습', '삼각형·마름모 공식 예열', expr, `${ans}`, {
    type: 'division',
    horizontalExpr: expr,
  });
}

// --------------------------------------------------------------------------
// 선수학습 3~4번: 두 자리 × 한/두 자리 곱셈 & (a + b) × c ÷ 2 (사다리꼴 직결)
// --------------------------------------------------------------------------
function makePrereqFormula34(id: number): Problem {
  if (id === 3) {
    const a = randInt(7, 16);
    const b = randInt(5, 12);
    const ans = a * b;
    return {
      id,
      stage: 2,
      stageName: '선수학습',
      stageSubtitle: '넓이 기초 곱셈',
      stageColor: 'amber',
      type: 'multiplication',
      format: 'horizontal',
      num1: a,
      num2: b,
      answer: ans,
      displayStr: `${a} × ${b} =`,
      horizontalExpr: `${a} × ${b} =`,
      answerStr: `${ans}`,
    };
  }
  const a = randInt(3, 8);
  const b = randInt(5, 11);
  const c = (a + b) % 2 === 0 ? randInt(4, 9) : randInt(2, 5) * 2;
  const ans = ((a + b) * c) / 2;
  const expr = `(${a} + ${b}) × ${c} ÷ 2 =`;
  return makeTextProblem(id, 2, '선수학습', '사다리꼴 공식 예열', expr, `${ans}`, {
    type: 'division',
    horizontalExpr: expr,
  });
}

// --------------------------------------------------------------------------
// 차시별 핵심 문항 빌더
// --------------------------------------------------------------------------

/** Step 1: 정다각형과 사각형의 둘레 */
function makeStep1Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const regPolys = shuffle([
    { name: '정삼각형', sides: 3, s: randInt(5, 13) },
    { name: '정오각형', sides: 5, s: randInt(4, 11) },
    { name: '정육각형', sides: 6, s: randInt(4, 10) },
    { name: '정팔각형', sides: 8, s: randInt(3, 9) },
  ]);
  const rectPairs = shuffle([
    { w: 9, h: 5 },
    { w: 12, h: 7 },
    { w: 14, h: 6 },
    { w: 11, h: 8 },
  ]);
  const sqSides = shuffle([6, 7, 9, 11, 13]);

  const items: Problem[] = [];
  for (let i = 0; i < count; i++) {
    const m = i % 3;
    if (m === 0) {
      const rp = regPolys[Math.floor(i / 3) % regPolys.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '정다각형의 둘레',
          `한 변의 길이가 ${rp.s} cm인 ${rp.name}의 둘레는 몇 cm인가요?`,
          `${rp.s * rp.sides} cm`
        )
      );
    } else if (m === 1) {
      const rc = rectPairs[Math.floor(i / 3) % rectPairs.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '직사각형의 둘레',
          '직사각형의 둘레는 몇 cm인가요?',
          `${(rc.w + rc.h) * 2} cm`,
          {
            displayStr: `직사각형 둘레 (${rc.w}, ${rc.h})`,
            mathVisual: { kind: 'polygon-area', shape: 'rect', a: rc.w, b: rc.h, ask: 'perimeter' },
          }
        )
      );
    } else {
      const s = sqSides[Math.floor(i / 3) % sqSides.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '정사각형의 둘레',
          '정사각형의 둘레는 몇 cm인가요?',
          `${s * 4} cm`,
          {
            displayStr: `정사각형 둘레 (${s} cm)`,
            mathVisual: { kind: 'polygon-area', shape: 'square', a: s, ask: 'perimeter' },
          }
        )
      );
    }
  }
  return items;
}

/** Step 2: 넓이의 단위(cm²·m²·km²)와 직사각형·정사각형의 넓이 */
function makeStep2Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const unitConvs = shuffle([
    { q: '2 m² = [   ] cm²', a: '20000 cm²' },
    { q: '5 m² = [   ] cm²', a: '50000 cm²' },
    { q: '40000 cm² = [   ] m²', a: '4 m²' },
    { q: '70000 cm² = [   ] m²', a: '7 m²' },
    { q: '3 km² = [   ] m²', a: '3000000 m²' },
    { q: '6000000 m² = [   ] km²', a: '6 km²' },
  ]);
  const rects = shuffle([
    { w: 9, h: 6, u: 'cm' as const },
    { w: 12, h: 7, u: 'cm' as const },
    { w: 8, h: 5, u: 'm' as const },
    { w: 14, h: 6, u: 'cm' as const },
  ]);
  const sqs = shuffle([7, 8, 9, 11, 12]);

  const items: Problem[] = [];
  for (let i = 0; i < count; i++) {
    const m = i % 3;
    if (m === 0) {
      const rc = rects[Math.floor(i / 3) % rects.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '직사각형의 넓이',
          `직사각형의 넓이는 몇 ${rc.u}²인가요?`,
          `${rc.w * rc.h} ${rc.u}²`,
          {
            displayStr: `직사각형 넓이 (${rc.w} × ${rc.h})`,
            mathVisual: { kind: 'polygon-area', shape: 'rect', a: rc.w, b: rc.h, unit: rc.u },
          }
        )
      );
    } else if (m === 1) {
      const uc = unitConvs[Math.floor(i / 3) % unitConvs.length];
      items.push(
        makeTextProblem(startId + i, stage, stageName, '넓이의 단위 변환', uc.q, uc.a)
      );
    } else {
      const s = sqs[Math.floor(i / 3) % sqs.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '정사각형의 넓이',
          '정사각형의 넓이는 몇 cm²인가요?',
          `${s * s} cm²`,
          {
            displayStr: `정사각형 넓이 (${s} × ${s})`,
            mathVisual: { kind: 'polygon-area', shape: 'square', a: s },
          }
        )
      );
    }
  }
  return items;
}

/** Step 3: 평행사변형의 넓이 (밑변 × 높이) */
function makeStep3Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const pairs = shuffle([
    { a: 8, b: 5 },
    { a: 9, b: 6 },
    { a: 11, b: 7 },
    { a: 12, b: 5 },
    { a: 7, b: 8 },
    { a: 14, b: 6 },
    { a: 10, b: 9 },
  ]).slice(0, count);

  return pairs.map((p, idx) =>
    makeTextProblem(
      startId + idx,
      stage,
      stageName,
      '평행사변형의 넓이',
      '평행사변형의 넓이는 몇 cm²인가요?',
      `${p.a * p.b} cm²`,
      {
        displayStr: `평행사변형 (${p.a} × ${p.b})`,
        mathVisual: { kind: 'polygon-area', shape: 'parallelogram', a: p.a, b: p.b },
      }
    )
  );
}

/** Step 4: 삼각형의 넓이 (밑변 × 높이 ÷ 2) */
function makeStep4Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const pairs = shuffle([
    { a: 10, b: 6 },
    { a: 8, b: 7 },
    { a: 12, b: 5 },
    { a: 9, b: 8 },
    { a: 14, b: 7 },
    { a: 11, b: 6 },
    { a: 16, b: 5 },
    { a: 10, b: 9 },
  ]).slice(0, count);

  return pairs.map((p, idx) =>
    makeTextProblem(
      startId + idx,
      stage,
      stageName,
      '삼각형의 넓이',
      '삼각형의 넓이는 몇 cm²인가요?',
      `${(p.a * p.b) / 2} cm²`,
      {
        displayStr: `삼각형 (${p.a} × ${p.b} ÷ 2)`,
        mathVisual: { kind: 'polygon-area', shape: 'triangle', a: p.a, b: p.b },
      }
    )
  );
}

/** Step 5: 마름모의 넓이 (한 대각선 × 다른 대각선 ÷ 2) */
function makeStep5Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const pairs = shuffle([
    { a: 8, b: 6 },
    { a: 10, b: 7 },
    { a: 12, b: 5 },
    { a: 14, b: 8 },
    { a: 9, b: 6 },
    { a: 12, b: 9 },
    { a: 16, b: 7 },
  ]).slice(0, count);

  return pairs.map((p, idx) =>
    makeTextProblem(
      startId + idx,
      stage,
      stageName,
      '마름모의 넓이',
      '마름모의 넓이는 몇 cm²인가요?',
      `${(p.a * p.b) / 2} cm²`,
      {
        displayStr: `마름모 (${p.a} × ${p.b} ÷ 2)`,
        mathVisual: { kind: 'polygon-area', shape: 'rhombus', a: p.a, b: p.b },
      }
    )
  );
}

/** Step 6: 사다리꼴의 넓이 ((윗변 + 아랫변) × 높이 ÷ 2) */
function makeStep6Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const cases = shuffle([
    { top: 4, a: 8, b: 5 },
    { top: 5, a: 9, b: 6 },
    { top: 6, a: 10, b: 7 },
    { top: 3, a: 9, b: 8 },
    { top: 5, a: 11, b: 4 },
    { top: 7, a: 11, b: 6 },
    { top: 4, a: 10, b: 9 },
  ]).slice(0, count);

  return cases.map((c, idx) =>
    makeTextProblem(
      startId + idx,
      stage,
      stageName,
      '사다리꼴의 넓이',
      '사다리꼴의 넓이는 몇 cm²인가요?',
      `${((c.top + c.a) * c.b) / 2} cm²`,
      {
        displayStr: `사다리꼴 ((${c.top}+${c.a})×${c.b}÷2)`,
        mathVisual: {
          kind: 'polygon-area',
          shape: 'trapezoid',
          top: c.top,
          a: c.a,
          b: c.b,
        },
      }
    )
  );
}

// --------------------------------------------------------------------------
// 메인 생성기
// --------------------------------------------------------------------------
export function generateUnit_5_1_6_Problems(stepId: string): Problem[] {
  const match = stepId.match(/step(\d+)$/);
  const stepNum = match ? parseInt(match[1], 10) : 1;

  // 7차시 [종합] 둘레 · 넓이 단위 · 평행사변형 · 삼각형 (3x3, 9문항)
  if (stepNum === 7) {
    const p1to2 = makeStep1Items(2, 1, 5, '종합');
    const p3to4 = makeStep2Items(2, 3, 5, '종합');
    const p5to6 = makeStep3Items(2, 5, 5, '종합');
    const p7to9 = makeStep4Items(3, 7, 5, '종합');
    return [...p1to2, ...p3to4, ...p5to6, ...p7to9].map((p, idx) => ({
      ...p,
      id: idx + 1,
    }));
  }

  // 8차시 [종합] 마름모와 사다리꼴의 넓이 (3x3, 9문항)
  if (stepNum === 8) {
    const p1to4 = makeStep5Items(4, 1, 5, '종합');
    const p5to9 = makeStep6Items(5, 5, 5, '종합');
    return [...p1to4, ...p5to9].map((p, idx) => ({
      ...p,
      id: idx + 1,
    }));
  }

  // 9차시 [종합] 6단원 다각형의 둘레와 넓이 전체 (3x3, 9문항)
  if (stepNum >= 9) {
    const p1 = makeStep1Items(1, 1, 5, '종합');
    const p2to3 = makeStep2Items(2, 2, 5, '종합');
    const p4 = makeStep3Items(1, 4, 5, '종합');
    const p5to6 = makeStep4Items(2, 5, 5, '종합');
    const p7 = makeStep5Items(1, 7, 5, '종합');
    const p8to9 = makeStep6Items(2, 8, 5, '종합');
    return [...p1, ...p2to3, ...p4, ...p5to6, ...p7, ...p8to9].map((p, idx) => ({
      ...p,
      id: idx + 1,
    }));
  }

  // 1~6차시 (2x5, 10문항: 선수 4 + 누적복습 2 + 오늘목표 4)
  const p1 = makePrereqFormula12(1);
  const p2 = makePrereqFormula12(2);
  const p3 = makePrereqFormula34(3);
  const p4 = makePrereqFormula34(4);

  let review: Problem[];
  if (stepNum === 1) {
    const m = randInt(2, 7);
    const s = randInt(4, 9);
    review = [
      makeTextProblem(
        5,
        3,
        '누적복습',
        '길이 단위 변환',
        `${m} m = [   ] cm`,
        `${m * 100} cm`
      ),
      makeTextProblem(
        6,
        3,
        '누적복습',
        '정사각형의 성질',
        `한 변이 ${s} cm인 정사각형의 네 변의 길이는 모두 몇 cm인가요?`,
        `${s * 4} cm`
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
