/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { UnitPedagogyGuide } from './blog/types';
import { makeSpecialBase, makeSpecialTarget, pickUnique } from './specials/shared';

/* ==========================================================================
   해볼수학 | 초등 6학년 1학기 6단원 [직육면체의 부피와 겉넓이] (독립 대기 모듈 · 미연동)
   - unitId: 6106
   - 1~6차시 (기본 10문항, 2x5 그리드):
     * 1~2번 [선수학습]: 세 수의 곱셈(부피 공식 직결) 및 한 면 넓이 곱셈
     * 3~4번 [선수학습]: (a + b + c) × 2 및 a × a × 6 혼합계산 (겉넓이 공식 직결)
     * 5~6번 [누적복습]: 직전 차시 핵심 2문항 (1차시는 직사각형 넓이·1 m = 100 cm 복습)
     * 7~10번 [오늘목표]: 해당 차시 핵심 부피·겉넓이 4문항
   - [특화] (2x4, 8문항): 부피(cm³) vs 겉넓이(cm²) · m³ 0개수 · 5면 상자 함정
   - 7~9차시 ([종합] 9문항, 3x3 그리드):
     * 7차시: [종합] 직육면체·정육면체의 부피와 단위(cm³·m³)
     * 8차시: [종합] 정육면체·직육면체의 겉넓이
     * 9차시: [종합] 6단원 직육면체의 부피와 겉넓이 전체
   ========================================================================== */

export const UNIT_6_1_6_LEVELS = [
  {
    id: 1,
    title: '① 부피의 단위 (cm³)와 직육면체·정육면체의 부피',
    shortLabel: '부피 단위(cm³)·직육면체 부피',
    example: '가로 5 cm × 세로 4 cm × 높이 3 cm = 60 cm³',
  },
  {
    id: 2,
    title: '② 부피의 큰 단위 (m³)와 cm³ ↔ m³ 단위 변환',
    shortLabel: '부피 큰 단위(m³)·단위 변환',
    example: '1 m³ = 1000000 cm³, 3 m × 2 m × 4 m = 24 m³',
  },
  {
    id: 3,
    title: '③ 직육면체의 부피 활용 (모서리 역산 · 단위 통일)',
    shortLabel: '부피 활용·모서리 역산',
    example: '부피 120 cm³, 가로 6 cm, 세로 4 cm → 높이 5 cm',
  },
  {
    id: 4,
    title: '④ 정육면체의 겉넓이 (한 면의 넓이 × 6)',
    shortLabel: '정육면체의 겉넓이',
    example: '한 모서리 5 cm → 5 × 5 × 6 = 150 cm²',
  },
  {
    id: 5,
    title: '⑤ 직육면체의 겉넓이 (서로 다른 세 면의 합 × 2)',
    shortLabel: '직육면체의 겉넓이',
    example: '(6×4 + 4×3 + 6×3) × 2 = 108 cm²',
  },
  {
    id: 6,
    title: '⑥ 직육면체·정육면체의 부피와 겉넓이 비교·활용',
    shortLabel: '부피와 겉넓이 비교·활용',
    example: '뚜껑 없는 상자(5면), 부피(cm³) vs 겉넓이(cm²) 비교',
  },
  {
    id: 7,
    title: '⑦ [종합] 직육면체 · 정육면체의 부피와 단위(cm³·m³)',
    shortLabel: '[종합] 부피와 단위(cm³·m³)',
    example: '부피 공식 + m³↔cm³ 변환 + 모서리 역산',
  },
  {
    id: 8,
    title: '⑧ [종합] 정육면체 · 직육면체의 겉넓이',
    shortLabel: '[종합] 정육면체·직육면체 겉넓이',
    example: '정육면체(×6) + 직육면체(세 면 합×2) + 뚜껑 없는 상자',
  },
  {
    id: 9,
    title: '⑨ [종합] 6단원 직육면체의 부피와 겉넓이 전체',
    shortLabel: '[종합] 부피와 겉넓이 전체',
    example: '부피·단위 변환·정육면체/직육면체 겉넓이 총정리',
  },
] as const;

export const UNIT_6_1_6_STEPS: TargetAnalysis[] = UNIT_6_1_6_LEVELS.map(lvl => ({
  id: `unit_6_1_6_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 6106,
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
    '세 수의 곱셈·한 면 넓이(1~2번), 겉넓이 공식 직결 혼합계산(3~4번), 직전 차시 누적 복습(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_6_1_6_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.shortLabel,
    subtractionBorrowing: false,
  },
}));

export const UNIT_6_1_6_SPECIAL_TARGET: TargetAnalysis = makeSpecialTarget(
  'unit_6_1_6_special',
  6106,
  7,
  '[특화] 부피(cm³) vs 겉넓이(cm²) · m³ 0개수 · 5면 상자 함정',
  '[특화] 부피·겉넓이·m³ 함정',
  '같은 입체도형에서 부피(cm³)와 겉넓이(cm²) 구분, 1 m³ = 1000000 cm³ 0개수 함정, m·cm 단위 통일, 뚜껑 없는 5면 상자 및 모서리 2배 변화 집중 훈련',
  '부피 vs 겉넓이, 3 m³ = 3000000 cm³, 뚜껑 없는 상자 겉넓이'
);

export const UNIT_6_1_6_BLOG_GUIDE: UnitPedagogyGuide = {
  summary:
    '부피의 단위(cm³·m³)와 직육면체·정육면체의 부피 구하기에서 출발해 전개도 기반 겉넓이 공식과 실생활 활용까지 초등 입체 측정을 완성하는 단원입니다.',
  prereqChain:
    '세 수의 곱셈·한 면 넓이(1~2번), (a+b+c)×2·한 면×6 혼합계산(3~4번), 직전 차시 부피·겉넓이 복습(5~6번)을 한 장에 연결해 계산 실수와 공식 혼동을 줄입니다.',
  cumulativeFeatureNote:
    '직육면체의 부피와 겉넓이 단원은 공식을 외우고도 부피(cm³)와 겉넓이(cm²) 단위를 뒤바꾸거나, 1 m³ = 1000000 cm³의 0 개수를 틀리는 오답이 가장 잦습니다. 앞부분 선수학습에서 세 수의 곱셈과 겉넓이 혼합계산을 예열한 뒤 입체 그림으로 바로 연결하도록 설계했습니다.',
  drillFeatureNote:
    '부피 단위(cm³) → 큰 단위(m³) → 모서리 역산 → 정육면체 겉넓이 → 직육면체 겉넓이 → 비교·활용까지 차시별로 쪼개어 헷갈리는 공식만 집중 반복할 수 있습니다.',
  flowSummary:
    '부피(cm³) → 큰 단위(m³)·변환 → 부피 활용·역산 → 정육면체 겉넓이 → 직육면체 겉넓이 → 부피·겉넓이 비교 → [특화] → [종합]',
  hardSpots: [
    '1 m = 100 cm와 헷갈려 1 m³를 100 cm³ 또는 10000 cm³로 잘못 적는 부피 단위(100×100×100 = 1000000, 0이 6개) 변환 실수',
    '직육면체 겉넓이를 구할 때 서로 다른 세 면의 합에 마지막 × 2를 빼먹거나, 반대로 부피(가로×세로×높이)와 공식을 뒤섞는 오류',
    '부피 단위(cm³, m³)와 겉넓이 단위(cm², m²)의 지수(³, ²)를 거꾸로 적거나 뚜껑 없는 상자(5면)를 6면으로 계산하는 실수',
  ],
  questioningTips: [
    '"부피는 상자 안을 채우는 공간(가로×세로×높이, 세 번 곱하니까 cm³!), 겉넓이는 상자 겉을 싸는 포장지(6개 면의 넓이 합, cm²!)야."',
    '"1 m³는 가로·세로·높이가 모두 100 cm니까 100 × 100 × 100! 0이 모두 몇 개 붙을까?"',
  ],
  coachingTips: [
    '직육면체 겉넓이는 "앞면 + 옆면 + 밑면" 세 넓이를 먼저 가로로 적어 더한 뒤 마지막에 ( ) × 2를 붙이는 습관을 들이면 누락 실수가 크게 줄어듭니다.',
    '같은 직육면체에서 부피와 겉넓이를 나란히 비교하고 뚜껑 없는 상자(5면)를 연습하는 [특화] 학습지로 마무리 점검을 꼭 해 주세요.',
  ],
  tags: [
    '#초6수학',
    '#6학년1학기수학',
    '#직육면체의부피와겉넓이',
    '#부피구하기',
    '#겉넓이구하기',
  ],
};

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
    format: extra?.format ?? 'text',
    questionText,
    displayStr: extra?.displayStr ?? questionText,
    answerStr,
    ...extra,
  };
}

/**
 * 잉크 절약형 직육면체/정육면체 입체 SVG 빌더 (customSvg로 기존 파일 수정 없이 즉시 렌더링)
 */
function buildCuboidSvg(params: {
  wLabel: string;
  dLabel: string;
  hLabel: string;
  isCube?: boolean;
  openTop?: boolean;
}): string {
  const { wLabel, dLabel, hLabel, isCube = false, openTop = false } = params;
  const frontW = isCube ? 62 : 84;
  const frontH = isCube ? 54 : 46;
  const dx = isCube ? 24 : 28;
  const dy = isCube ? 18 : 18;
  const x0 = 26;
  const y0 = 26;

  // Front face corners
  const flt = `${x0},${y0}`;
  const frt = `${x0 + frontW},${y0}`;
  const frb = `${x0 + frontW},${y0 + frontH}`;
  const flb = `${x0},${y0 + frontH}`;
  // Back face corners (shifted +dx, -dy)
  const blt = `${x0 + dx},${y0 - dy}`;
  const brt = `${x0 + frontW + dx},${y0 - dy}`;
  const brb = `${x0 + frontW + dx},${y0 + frontH - dy}`;
  const blb = `${x0 + dx},${y0 + frontH - dy}`;

  const topFill = openTop ? '#FFFFFF' : '#EBF3FE';
  const topDash = openTop ? 'stroke-dasharray="3 2"' : '';

  return `<svg viewBox="0 0 186 98" style="height:72px;width:auto" xmlns="http://www.w3.org/2000/svg" aria-label="입체도형">
    <polygon points="${flt} ${blt} ${brt} ${frt}" fill="${topFill}" stroke="#1E293B" stroke-width="1.5" stroke-linejoin="round" ${topDash} />
    <polygon points="${frt} ${brt} ${brb} ${frb}" fill="#DCE8F8" stroke="#1E293B" stroke-width="1.5" stroke-linejoin="round" />
    <polygon points="${flt} ${frt} ${frb} ${flb}" fill="#F8FBFF" stroke="#1E293B" stroke-width="1.6" stroke-linejoin="round" />
    <line x1="${x0 + dx}" y1="${y0 - dy}" x2="${x0 + dx}" y2="${y0 + frontH - dy}" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2.5" />
    <line x1="${x0}" y1="${y0 + frontH}" x2="${x0 + dx}" y2="${y0 + frontH - dy}" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2.5" />
    <line x1="${x0 + dx}" y1="${y0 + frontH - dy}" x2="${x0 + frontW + dx}" y2="${y0 + frontH - dy}" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2.5" />
    <text x="${x0 + frontW / 2}" y="${y0 + frontH + 15}" text-anchor="middle" font-size="11" font-weight="700" fill="#1E293B">${wLabel}</text>
    <text x="${x0 + frontW + dx / 2 + 12}" y="${y0 + frontH - dy / 2 + 11}" text-anchor="start" font-size="10.5" font-weight="700" fill="#1D4ED8">${dLabel}</text>
    <text x="${x0 + frontW + dx + 7}" y="${y0 + frontH / 2 - dy / 2 + 4}" text-anchor="start" font-size="11" font-weight="700" fill="#1E293B">${hLabel}</text>
  </svg>`;
}

// --------------------------------------------------------------------------
// 선수학습 1~2번: 세 수의 곱셈 (부피 공식 직결) & 한 면 넓이 곱셈
// --------------------------------------------------------------------------
function makePrereq12(id: number): Problem {
  if (id === 1) {
    const a = randInt(3, 8);
    const b = randInt(2, 6);
    const c = randInt(2, 5);
    const expr = `${a} × ${b} × ${c} =`;
    return makeTextProblem(id, 1, '선수학습', '세 수의 곱셈', expr, `${a * b * c}`, {
      type: 'multiplication',
      format: 'horizontal',
      horizontalExpr: expr,
    });
  }
  const a = randInt(6, 15);
  const b = randInt(4, 12);
  const expr = `${a} × ${b} =`;
  return makeTextProblem(id, 1, '선수학습', '한 면 넓이 곱셈', expr, `${a * b}`, {
    type: 'multiplication',
    format: 'horizontal',
    horizontalExpr: expr,
  });
}

// --------------------------------------------------------------------------
// 선수학습 3~4번: 겉넓이 공식 직결 혼합계산
// --------------------------------------------------------------------------
function makePrereq34(id: number): Problem {
  if (id === 3) {
    const a = randInt(8, 24);
    const b = randInt(6, 18);
    const c = randInt(6, 20);
    const expr = `(${a} + ${b} + ${c}) × 2 =`;
    return makeTextProblem(id, 2, '선수학습', '직육면체 겉넓이 예열', expr, `${(a + b + c) * 2}`, {
      type: 'multiplication',
      format: 'horizontal',
      horizontalExpr: expr,
    });
  }
  const s = randInt(3, 9);
  const expr = `${s} × ${s} × 6 =`;
  return makeTextProblem(id, 2, '선수학습', '정육면체 겉넓이 예열', expr, `${s * s * 6}`, {
    type: 'multiplication',
    format: 'horizontal',
    horizontalExpr: expr,
  });
}

// --------------------------------------------------------------------------
// 차시별 핵심 문항 빌더
// --------------------------------------------------------------------------

/** Step 1: 부피의 단위(cm³)와 직육면체·정육면체의 부피 */
function makeStep1Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const cuboids = shuffle([
    { w: 5, d: 4, h: 3 },
    { w: 6, d: 3, h: 4 },
    { w: 7, d: 4, h: 5 },
    { w: 8, d: 3, h: 5 },
    { w: 9, d: 4, h: 2 },
  ]);
  const cubes = shuffle([3, 4, 5, 6, 7]);
  const items: Problem[] = [];

  for (let i = 0; i < count; i++) {
    const m = i % 3;
    if (m === 0) {
      const c = cuboids[Math.floor(i / 3) % cuboids.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '직육면체의 부피',
          '직육면체의 부피는 몇 cm³인가요?',
          `${c.w * c.d * c.h} cm³`,
          {
            displayStr: `직육면체 부피 (${c.w}×${c.d}×${c.h})`,
            customSvg: buildCuboidSvg({
              wLabel: `${c.w} cm`,
              dLabel: `${c.d} cm`,
              hLabel: `${c.h} cm`,
            }),
            acceptedAnswers: [`${c.w * c.d * c.h}`, `${c.w * c.d * c.h} cm³`],
          }
        )
      );
    } else if (m === 1) {
      const s = cubes[Math.floor(i / 3) % cubes.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '정육면체의 부피',
          '정육면체의 부피는 몇 cm³인가요?',
          `${s * s * s} cm³`,
          {
            displayStr: `정육면체 부피 (${s}×${s}×${s})`,
            customSvg: buildCuboidSvg({
              wLabel: `${s} cm`,
              dLabel: `${s} cm`,
              hLabel: `${s} cm`,
              isCube: true,
            }),
            acceptedAnswers: [`${s * s * s}`, `${s * s * s} cm³`],
          }
        )
      );
    } else {
      const c = cuboids[(Math.floor(i / 3) + 2) % cuboids.length];
      const vol = c.w * c.d * c.h;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '쌓기나무로 부피 구하기',
          `부피가 1 cm³인 쌓기나무를 가로 ${c.w}개, 세로 ${c.d}개, 높이 ${c.h}층으로 쌓았습니다. 전체 부피는 몇 cm³인가요?`,
          `${vol} cm³`,
          { acceptedAnswers: [`${vol}`, `${vol} cm³`] }
        )
      );
    }
  }
  return items;
}

/** Step 2: 부피의 큰 단위(m³)와 cm³ ↔ m³ 단위 변환 */
function makeStep2Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const convToCm = shuffle([2, 3, 4, 5, 7]);
  const convToM = shuffle([2, 3, 5, 6, 8]);
  const mCuboids = shuffle([
    { w: 4, d: 3, h: 2 },
    { w: 5, d: 2, h: 3 },
    { w: 6, d: 3, h: 2 },
    { w: 5, d: 4, h: 3 },
  ]);
  const items: Problem[] = [];

  for (let i = 0; i < count; i++) {
    const m = i % 3;
    if (m === 0) {
      const n = convToCm[Math.floor(i / 3) % convToCm.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          'm³ → cm³ 변환',
          `${n} m³ = [  ] cm³`,
          `${n * 1000000}`,
          {
            type: 'text-quiz',
            acceptedAnswers: [`${n * 1000000}`, `${n * 1000000} cm³`],
          }
        )
      );
    } else if (m === 1) {
      const n = convToM[Math.floor(i / 3) % convToM.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          'cm³ → m³ 변환',
          `${n * 1000000} cm³ = [  ] m³`,
          `${n}`,
          {
            type: 'text-quiz',
            acceptedAnswers: [`${n}`, `${n} m³`],
          }
        )
      );
    } else {
      const c = mCuboids[Math.floor(i / 3) % mCuboids.length];
      const vol = c.w * c.d * c.h;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          'm³ 직육면체 부피',
          '직육면체의 부피는 몇 m³인가요?',
          `${vol} m³`,
          {
            displayStr: `직육면체 부피 (${c.w}m×${c.d}m×${c.h}m)`,
            customSvg: buildCuboidSvg({
              wLabel: `${c.w} m`,
              dLabel: `${c.d} m`,
              hLabel: `${c.h} m`,
            }),
            acceptedAnswers: [`${vol}`, `${vol} m³`],
          }
        )
      );
    }
  }
  return items;
}

/** Step 3: 직육면체의 부피 활용 (모서리 역산 · 단위 통일) */
function makeStep3Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const revCases = shuffle([
    { w: 6, d: 4, h: 5 },
    { w: 8, d: 5, h: 3 },
    { w: 7, d: 4, h: 6 },
    { w: 9, d: 5, h: 4 },
  ]);
  const mixUnitCases = shuffle([
    { wM: 2, dCm: 50, hCm: 40, volCm3: 400000 },
    { wM: 1, dCm: 60, hCm: 50, volCm3: 300000 },
    { wM: 3, dCm: 40, hCm: 50, volCm3: 600000 },
    { wM: 2, dCm: 40, hCm: 25, volCm3: 200000 },
  ]);
  const items: Problem[] = [];

  for (let i = 0; i < count; i++) {
    const m = i % 3;
    if (m === 0) {
      const r = revCases[Math.floor(i / 3) % revCases.length];
      const vol = r.w * r.d * r.h;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '부피로 높이 역산',
          `부피가 ${vol} cm³인 직육면체의 높이(□)는 몇 cm인가요?`,
          `${r.h} cm`,
          {
            displayStr: `부피 ${vol} cm³ 높이 역산`,
            customSvg: buildCuboidSvg({
              wLabel: `${r.w} cm`,
              dLabel: `${r.d} cm`,
              hLabel: '□ cm',
            }),
            acceptedAnswers: [`${r.h}`, `${r.h} cm`],
          }
        )
      );
    } else if (m === 1) {
      const u = mixUnitCases[Math.floor(i / 3) % mixUnitCases.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '단위 통일 후 부피',
          `가로가 ${u.wM} m, 세로가 ${u.dCm} cm, 높이가 ${u.hCm} cm인 직육면체의 부피는 몇 cm³인가요?`,
          `${u.volCm3} cm³`,
          { acceptedAnswers: [`${u.volCm3}`, `${u.volCm3} cm³`] }
        )
      );
    } else {
      const r = revCases[(Math.floor(i / 3) + 1) % revCases.length];
      const baseArea = r.w * r.d;
      const vol = baseArea * r.h;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '밑면 넓이 × 높이',
          `밑면의 넓이가 ${baseArea} cm²이고 높이가 ${r.h} cm인 직육면체의 부피는 몇 cm³인가요?`,
          `${vol} cm³`,
          { acceptedAnswers: [`${vol}`, `${vol} cm³`] }
        )
      );
    }
  }
  return items;
}

/** Step 4: 정육면체의 겉넓이 (한 면의 넓이 × 6) */
function makeStep4Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const sides = shuffle([3, 4, 5, 6, 7, 8, 9]);
  const items: Problem[] = [];

  for (let i = 0; i < count; i++) {
    const s = sides[i % sides.length];
    const area = s * s * 6;
    if (i % 3 === 0 || i % 3 === 1) {
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '정육면체의 겉넓이',
          '정육면체의 겉넓이는 몇 cm²인가요?',
          `${area} cm²`,
          {
            displayStr: `정육면체 겉넓이 (한 모서리 ${s} cm)`,
            customSvg: buildCuboidSvg({
              wLabel: `${s} cm`,
              dLabel: `${s} cm`,
              hLabel: `${s} cm`,
              isCube: true,
            }),
            acceptedAnswers: [`${area}`, `${area} cm²`],
          }
        )
      );
    } else {
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '겉넓이로 한 모서리 역산',
          `겉넓이가 ${area} cm²인 정육면체의 한 모서리의 길이는 몇 cm인가요?`,
          `${s} cm`,
          { acceptedAnswers: [`${s}`, `${s} cm`] }
        )
      );
    }
  }
  return items;
}

/** Step 5: 직육면체의 겉넓이 (서로 다른 세 면의 합 × 2) */
function makeStep5Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const cuboids = shuffle([
    { w: 6, d: 4, h: 3 },
    { w: 5, d: 3, h: 4 },
    { w: 7, d: 4, h: 2 },
    { w: 8, d: 5, h: 3 },
    { w: 6, d: 5, h: 4 },
    { w: 9, d: 4, h: 3 },
  ]);
  const items: Problem[] = [];

  for (let i = 0; i < count; i++) {
    const c = cuboids[i % cuboids.length];
    const area = (c.w * c.d + c.d * c.h + c.w * c.h) * 2;
    if (i % 2 === 0) {
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '직육면체의 겉넓이',
          '직육면체의 겉넓이는 몇 cm²인가요?',
          `${area} cm²`,
          {
            displayStr: `직육면체 겉넓이 (${c.w}, ${c.d}, ${c.h})`,
            customSvg: buildCuboidSvg({
              wLabel: `${c.w} cm`,
              dLabel: `${c.d} cm`,
              hLabel: `${c.h} cm`,
            }),
            acceptedAnswers: [`${area}`, `${area} cm²`],
          }
        )
      );
    } else {
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '직육면체의 겉넓이(문장제)',
          `가로 ${c.w} cm, 세로 ${c.d} cm, 높이 ${c.h} cm인 직육면체 상자를 빈틈없이 포장하려 합니다. 필요한 포장지 넓이는 최소 몇 cm²인가요?`,
          `${area} cm²`,
          { acceptedAnswers: [`${area}`, `${area} cm²`] }
        )
      );
    }
  }
  return items;
}

/** Step 6: 부피와 겉넓이 비교·활용 (뚜껑 없는 5면 상자, 모서리 2배 변화 등) */
function makeStep6Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const openBoxes = shuffle([
    { w: 6, d: 4, h: 3 },
    { w: 8, d: 5, h: 4 },
    { w: 7, d: 5, h: 3 },
    { w: 10, d: 4, h: 3 },
  ]);
  const cmpCuboids = shuffle([
    { w: 5, d: 4, h: 2 },
    { w: 6, d: 3, h: 3 },
    { w: 4, d: 4, h: 5 },
  ]);
  const items: Problem[] = [];

  for (let i = 0; i < count; i++) {
    const m = i % 3;
    if (m === 0) {
      // 뚜껑(윗면)이 없는 상자 겉넓이 = 밑면 1개 + 옆면 4개
      const b = openBoxes[Math.floor(i / 3) % openBoxes.length];
      const openArea = b.w * b.d + (b.w * b.h + b.d * b.h) * 2;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '뚜껑 없는 상자 겉넓이',
          '윗면(뚜껑)이 없는 직육면체 상자의 겉넓이는 몇 cm²인가요?',
          `${openArea} cm²`,
          {
            displayStr: `뚜껑 없는 상자 (${b.w}, ${b.d}, ${b.h})`,
            customSvg: buildCuboidSvg({
              wLabel: `${b.w} cm`,
              dLabel: `${b.d} cm`,
              hLabel: `${b.h} cm`,
              openTop: true,
            }),
            acceptedAnswers: [`${openArea}`, `${openArea} cm²`],
          }
        )
      );
    } else if (m === 1) {
      const c = cmpCuboids[Math.floor(i / 3) % cmpCuboids.length];
      const vol = c.w * c.d * c.h;
      const area = (c.w * c.d + c.d * c.h + c.w * c.h) * 2;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '부피와 겉넓이 함께 구하기',
          `가로 ${c.w} cm, 세로 ${c.d} cm, 높이 ${c.h} cm인 직육면체의 부피는 [  ] cm³, 겉넓이는 [  ] cm²입니다.`,
          `${vol}, ${area}`,
          { type: 'text-quiz' }
        )
      );
    } else {
      const askVolume = i % 2 === 0;
      const mult = askVolume ? 8 : 4;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '모서리 2배 변화',
          `정육면체의 한 모서리의 길이가 2배가 되면 ${
            askVolume ? '부피' : '겉넓이'
          }는 처음의 [  ]배가 됩니다.`,
          `${mult}`,
          { type: 'text-quiz', acceptedAnswers: [`${mult}`, `${mult}배`] }
        )
      );
    }
  }
  return items;
}

function makeItemsForStep(
  stepNo: number,
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  switch (stepNo) {
    case 1:
      return makeStep1Items(count, startId, stage, stageName);
    case 2:
      return makeStep2Items(count, startId, stage, stageName);
    case 3:
      return makeStep3Items(count, startId, stage, stageName);
    case 4:
      return makeStep4Items(count, startId, stage, stageName);
    case 5:
      return makeStep5Items(count, startId, stage, stageName);
    case 6:
    default:
      return makeStep6Items(count, startId, stage, stageName);
  }
}

export function generateUnit_6_1_6_Problems(stepId: string): Problem[] {
  const m = stepId.match(/step(\d+)/);
  const stepNo = m ? parseInt(m[1], 10) : 1;

  // 7차시 [종합]: 직육면체·정육면체의 부피와 단위(cm³·m³) (3x3, 9문항)
  if (stepNo === 7) {
    const list: Problem[] = [
      ...makeStep1Items(3, 1, 5, '종합평가'),
      ...makeStep2Items(3, 4, 5, '종합평가'),
      ...makeStep3Items(3, 7, 5, '종합평가'),
    ];
    return list.map((p, idx) => ({ ...p, id: idx + 1 }));
  }

  // 8차시 [종합]: 정육면체·직육면체의 겉넓이 (3x3, 9문항)
  if (stepNo === 8) {
    const list: Problem[] = [
      ...makeStep4Items(3, 1, 5, '종합평가'),
      ...makeStep5Items(3, 4, 5, '종합평가'),
      ...makeStep6Items(3, 7, 5, '종합평가'),
    ];
    return list.map((p, idx) => ({ ...p, id: idx + 1 }));
  }

  // 9차시 [종합]: 6단원 직육면체의 부피와 겉넓이 전체 (3x3, 9문항)
  if (stepNo >= 9) {
    const list: Problem[] = [
      ...makeStep1Items(1, 1, 5, '단원종합'),
      ...makeStep2Items(1, 2, 5, '단원종합'),
      ...makeStep3Items(1, 3, 5, '단원종합'),
      ...makeStep4Items(2, 4, 5, '단원종합'),
      ...makeStep5Items(2, 6, 5, '단원종합'),
      ...makeStep6Items(2, 8, 5, '단원종합'),
    ];
    return list.map((p, idx) => ({ ...p, id: idx + 1 }));
  }

  // 1~6차시 기본 10문항 (2x5)
  const prereq: Problem[] = [
    makePrereq12(1),
    makePrereq12(2),
    makePrereq34(3),
    makePrereq34(4),
  ];

  // 5~6번 누적복습
  let review: Problem[];
  if (stepNo === 1) {
    const w = randInt(5, 11);
    const h = randInt(4, 9);
    const meters = randInt(2, 6);
    review = [
      makeTextProblem(
        5,
        3,
        '누적복습',
        '직사각형 넓이 복습',
        `가로가 ${w} cm, 세로가 ${h} cm인 직사각형의 넓이는 몇 cm²인가요?`,
        `${w * h} cm²`,
        { acceptedAnswers: [`${w * h}`, `${w * h} cm²`] }
      ),
      makeTextProblem(
        6,
        3,
        '누적복습',
        '길이 단위 복습',
        `${meters} m = [  ] cm`,
        `${meters * 100}`,
        { type: 'text-quiz', acceptedAnswers: [`${meters * 100}`, `${meters * 100} cm`] }
      ),
    ];
  } else {
    review = makeItemsForStep(stepNo - 1, 2, 5, 3, '누적복습');
  }

  // 7~10번 오늘목표
  const target = makeItemsForStep(stepNo, 4, 7, 5, '오늘목표');

  return [...prereq, ...review, ...target].map((p, idx) => ({ ...p, id: idx + 1 }));
}

/**
 * [특화] 6-1 6단원 오개념 집중 8문항 (2x4) — 연동 시 specials/g5_6.ts에서 바로 호출 가능
 */
export function generateUnit_6_1_6_SpecialProblems(): Problem[] {
  const base = makeSpecialBase;
  const pair = pickUnique(
    [
      { w: 6, d: 4, h: 3 },
      { w: 5, d: 4, h: 2 },
      { w: 7, d: 3, h: 4 },
    ],
    1
  )[0];
  const cubeS = pickUnique([4, 5, 6], 1)[0];
  const mVal = pickUnique([2, 3, 4, 5], 1)[0];
  const openBox = pickUnique(
    [
      { w: 8, d: 5, h: 3 },
      { w: 6, d: 5, h: 4 },
      { w: 9, d: 4, h: 3 },
    ],
    1
  )[0];
  const rev = pickUnique(
    [
      { w: 6, d: 5, h: 4 },
      { w: 8, d: 4, h: 3 },
      { w: 7, d: 5, h: 3 },
    ],
    1
  )[0];

  const pairVol = pair.w * pair.d * pair.h;
  const pairArea = (pair.w * pair.d + pair.d * pair.h + pair.w * pair.h) * 2;
  const openArea = openBox.w * openBox.d + (openBox.w * openBox.h + openBox.d * openBox.h) * 2;

  return [
    base(1, '부피 vs 겉넓이 구분', {
      questionText: '직육면체의 부피는 몇 cm³인가요? (단위 cm³ 주의)',
      displayStr: `직육면체 부피 (${pair.w}×${pair.d}×${pair.h})`,
      answerStr: `${pairVol} cm³`,
      customSvg: buildCuboidSvg({
        wLabel: `${pair.w} cm`,
        dLabel: `${pair.d} cm`,
        hLabel: `${pair.h} cm`,
      }),
    }),
    base(2, '부피 vs 겉넓이 구분', {
      questionText: '같은 직육면체의 겉넓이는 몇 cm²인가요? (단위 cm² 주의)',
      displayStr: `직육면체 겉넓이 (${pair.w}, ${pair.d}, ${pair.h})`,
      answerStr: `${pairArea} cm²`,
      customSvg: buildCuboidSvg({
        wLabel: `${pair.w} cm`,
        dLabel: `${pair.d} cm`,
        hLabel: `${pair.h} cm`,
      }),
    }),
    base(3, '정육면체 부피·겉넓이 함정', {
      questionText: `한 모서리가 ${cubeS} cm인 정육면체의\n부피는 [  ] cm³, 겉넓이는 [  ] cm²입니다.`,
      displayStr: `정육면체(${cubeS}cm) 부피·겉넓이`,
      answerStr: `${cubeS * cubeS * cubeS}, ${cubeS * cubeS * 6}`,
    }),
    base(4, 'm³ ↔ cm³ 0개수 함정', {
      questionText: `1 m³ = 1000000 cm³입니다.\n${mVal} m³ = [  ] cm³`,
      displayStr: `${mVal} m³ → cm³`,
      answerStr: `${mVal * 1000000}`,
    }),
    base(5, 'm·cm 단위 통일 함정', {
      questionText: '가로 2 m, 세로 50 cm, 높이 30 cm인 직육면체의 부피는 몇 cm³인가요?',
      displayStr: '가로 2 m, 세로 50 cm, 높이 30 cm 부피',
      answerStr: '300000 cm³',
    }),
    base(6, '뚜껑 없는 상자 (5면 함정)', {
      questionText: '윗면(뚜껑)이 없는 상자의 겉넓이는 몇 cm²인가요?',
      displayStr: `뚜껑 없는 상자 (${openBox.w}, ${openBox.d}, ${openBox.h})`,
      answerStr: `${openArea} cm²`,
      customSvg: buildCuboidSvg({
        wLabel: `${openBox.w} cm`,
        dLabel: `${openBox.d} cm`,
        hLabel: `${openBox.h} cm`,
        openTop: true,
      }),
    }),
    base(7, '부피로 높이 역산', {
      questionText: `부피가 ${rev.w * rev.d * rev.h} cm³이고 가로 ${rev.w} cm, 세로 ${rev.d} cm인 직육면체의 높이는 몇 cm인가요?`,
      displayStr: `부피 ${rev.w * rev.d * rev.h} cm³ 높이 역산`,
      answerStr: `${rev.h} cm`,
    }),
    base(8, '모서리 2배 변화 함정', {
      questionText:
        '정육면체의 한 모서리가 2배가 되면\n겉넓이는 [  ]배, 부피는 [  ]배가 됩니다.',
      displayStr: '정육면체 모서리 2배 → 겉넓이·부피 배수',
      answerStr: '4, 8',
    }),
  ];
}
