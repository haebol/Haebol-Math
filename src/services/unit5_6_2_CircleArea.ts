/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { UnitPedagogyGuide } from './blog/types';
import { makeSpecialBase, makeSpecialTarget, pickUnique } from './specials/shared';

/* ==========================================================================
   해볼수학 | 초등 6학년 2학기 5단원 [원의 넓이] (독립 대기 모듈 · 미연동)
   - unitId: 6205
   - 1~6차시 (기본 10문항, 2x5 그리드):
     * 1~2번 [선수학습]: 소수 곱셈(원주 공식 직결) 및 같은 수 두 번 곱하기(r × r)
     * 3~4번 [선수학습]: 원주율 나눗셈(원주 역산 직결) 및 r × r × 원주율 세 수 곱셈
     * 5~6번 [누적복습]: 직전 차시 핵심 2문항 (1차시는 지름↔반지름 · 정사각형 넓이 복습)
     * 7~10번 [오늘목표]: 해당 차시 핵심 원주·원의 넓이 4문항
   - [특화] (2x4, 8문항): 지름↔반지름 혼동 · 원주 vs 원의 넓이 · 도넛/반원 함정
   - 7~9차시 ([종합] 9문항, 3x3 그리드):
     * 7차시: [종합] 원주율 · 원주 구하기 · 지름과 반지름 역산
     * 8차시: [종합] 원의 넓이 구하기와 도넛 · 반원 활용
     * 9차시: [종합] 5단원 원의 넓이 전체
   ========================================================================== */

export const UNIT_6_2_5_LEVELS = [
  {
    id: 1,
    title: '① 원주와 원주율',
    shortLabel: '원주와 원주율',
    example: '원주 ÷ 지름 = 원주율 (약 3.14)',
  },
  {
    id: 2,
    title: '② 원주 구하기',
    shortLabel: '원주 구하기',
    example: '지름 10 cm, 원주율 3.14 → 원주 31.4 cm',
  },
  {
    id: 3,
    title: '③ 지름 · 반지름 구하기',
    shortLabel: '지름·반지름 구하기',
    example: '원주 31.4 cm, 원주율 3.14 → 지름 10 cm, 반지름 5 cm',
  },
  {
    id: 4,
    title: '④ 원의 넓이 어림하기',
    shortLabel: '원의 넓이 어림',
    example: '안쪽 정사각형 < 원의 넓이 < 바깥쪽 정사각형',
  },
  {
    id: 5,
    title: '⑤ 원의 넓이 구하기',
    shortLabel: '원의 넓이 구하기',
    example: '반지름 5 cm, 원주율 3.14 → 5 × 5 × 3.14 = 78.5 cm²',
  },
  {
    id: 6,
    title: '⑥ 여러 가지 원의 넓이',
    shortLabel: '여러 가지 원의 넓이',
    example: '큰 원 − 작은 원, 반원(÷2), 정사각형 − 원',
  },
  {
    id: 7,
    title: '⑦ [종합] 원주 구하기',
    shortLabel: '[종합] 원주 구하기',
    example: '원주 구하기(1~2열) + 지름·반지름 역산(3열)',
  },
  {
    id: 8,
    title: '⑧ [종합] 원의 넓이',
    shortLabel: '[종합] 원의 넓이',
    example: '원의 넓이 구하기(1~2열) + 반지름·지름 역산(3열)',
  },
  {
    id: 9,
    title: '⑨ [종합] 5단원 원의 넓이',
    shortLabel: '[종합] 5단원 원의 넓이',
    example: '원주 구하기(1열) + 원의 넓이 구하기(2~3열)',
  },
] as const;

export const UNIT_6_2_5_STEPS: TargetAnalysis[] = UNIT_6_2_5_LEVELS.map(lvl => ({
  id: `unit_6_2_5_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 6205,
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
    '원주·제곱수 곱셈(1~2번), 원주율 나눗셈·세 수의 곱셈(3~4번), 직전 차시 누적 복습(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_6_2_5_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.shortLabel,
    subtractionBorrowing: false,
  },
}));

export const UNIT_6_2_5_SPECIAL_TARGET: TargetAnalysis = makeSpecialTarget(
  'unit_6_2_5_special',
  6205,
  7,
  '[특화] 원주 · 넓이 함정',
  '[특화] 원주·넓이 함정',
  '지름이 주어졌을 때 그대로 제곱하는 실수 차단, 같은 원에서 원주(cm)와 넓이(cm²) 구분, 원주→반지름 역산(÷2), 도넛 모양(R²−r²) 및 반지름 2배 변화 집중 훈련',
  '지름→반지름 변환, 원주 vs 넓이, 도넛 색칠 넓이, 반지름 2배 → 원주 2배·넓이 4배'
);

export const UNIT_6_2_5_BLOG_GUIDE: UnitPedagogyGuide = {
  summary:
    '원주와 지름의 일정한 비율인 원주율 개념에서 출발해 원주 구하기, 원주로 지름·반지름 역산하기, 원의 넓이 어림과 공식 유도, 도넛·반원·색칠한 부분의 넓이 활용까지 초등 측정 영역을 최종 완성하는 단원입니다.',
  prereqChain:
    '소수 곱셈·제곱수(r×r)(1~2번), 원주율 나눗셈·세 수의 곱셈(r×r×원주율)(3~4번), 직전 차시 원주·넓이 복습(5~6번)을 한 장에 연결해 소수 계산 부담과 공식 혼동을 동시에 줄입니다.',
  cumulativeFeatureNote:
    '원의 넓이 단원은 3.1이나 3.14 같은 소수 계산 자체보다도 지름과 반지름을 구분하지 못해 지름을 그대로 두 번 곱하거나, 원주(지름×원주율)와 넓이(반지름×반지름×원주율) 공식을 섞어 쓰는 오개념이 가장 잦습니다. 앞부분 선수학습에서 소수 곱셈·나눗셈을 먼저 워밍업한 뒤 도형 그림으로 바로 연결했습니다.',
  drillFeatureNote:
    '원주율 이해 → 원주 구하기 → 지름·반지름 역산 → 어림·공식 유도 → 원의 넓이 → 도넛·반원·색칠한 부분 활용까지 차시별로 세분화해 약한 유형만 집중 반복할 수 있습니다.',
  flowSummary:
    '원주율 이해 → 원주 구하기 → 지름·반지름 역산 → 원의 넓이 어림·유도 → 원의 넓이 계산 → 도넛·반원·색칠 활용 → [특화] → [종합]',
  hardSpots: [
    '지름이 주어진 문제에서 반지름으로 나누지 않고 (지름 × 지름 × 원주율)로 넓이를 잘못 계산하는 최빈 실수',
    '원주(지름 × 원주율, 단위 cm)와 원의 넓이(반지름 × 반지름 × 원주율, 단위 cm²)의 공식과 단위를 서로 뒤바꾸는 혼동',
    '도넛 모양 넓이를 (큰 반지름 − 작은 반지름)² × 원주율로 잘못 풀거나, 원주로 반지름을 구할 때 ÷ 2를 빼먹는 오류',
  ],
  questioningTips: [
    '"문제를 읽자마자 숫자 옆에 지름인지 반지름인지부터 동그라미 표시해 보자. 넓이를 구할 때 필요한 건 늘 반지름이야!"',
    '"도넛 모양 넓이는 큰 원 전체에서 가운데 구멍(작은 원)을 쏙 빼는 거야. 반지름을 먼저 빼면 안 돼!"',
  ],
  coachingTips: [
    '원의 넓이 계산은 3.14를 곱하기 전에 (반지름 × 반지름)을 먼저 정수로 만들어 두고, 큰 원 − 작은 원도 (큰 반지름² − 작은 반지름²) × 원주율로 묶어 계산하면 소수 곱셈 실수가 확 줄어듭니다.',
    '같은 원에서 원주와 넓이를 나란히 비교하고 지름·반지름 함정을 점검하는 [특화] 학습지로 단원 마무리를 꼭 확인해 주세요.',
  ],
  tags: [
    '#초6수학',
    '#6학년2학기수학',
    '#원의넓이',
    '#원주율',
    '#원주구하기',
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

/** 부동소수점 오차 제거 후 깔끔한 소수 문자열 반환 */
function fmtDec(val: number): string {
  const rounded = Math.round(val * 100) / 100;
  return Number.isInteger(rounded) ? `${rounded}` : `${rounded}`;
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

// ============================================================================
// 잉크 절약형 원 도형 SVG 빌더 (customSvg로 기존 파일 수정 없이 즉시 렌더링)
// ============================================================================

/** 기본 원 SVG (반지름 또는 지름 표시) */
function buildCircleSvg(params: {
  mode: 'radius' | 'diameter';
  label: string;
  subLabel?: string;
  large?: boolean;
}): string {
  const { mode, label, subLabel, large = false } = params;
  if (large) {
    const cx = 78;
    const cy = 60;
    const r = 52;
    const vh = subLabel ? 138 : 120;
    const hPx = subLabel ? 120 : 114;

    const lineSvg =
      mode === 'radius'
        ? `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#1D4ED8" stroke-width="2.1" />
           <text x="${cx + r / 2}" y="${cy - 8}" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1D4ED8" paint-order="stroke" stroke="#F8FBFF" stroke-width="3.5" stroke-linejoin="round">${label}</text>`
        : `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#DC2626" stroke-width="2.1" />
           <text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="13.5" font-weight="700" fill="#DC2626" paint-order="stroke" stroke="#F8FBFF" stroke-width="3.5" stroke-linejoin="round">${label}</text>`;

    const noteSvg = subLabel
      ? `<text x="${cx}" y="131" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">${subLabel}</text>`
      : '';

    return `<svg data-centered="true" viewBox="0 0 156 ${vh}" style="height:${hPx}px;width:auto;max-width:100%" xmlns="http://www.w3.org/2000/svg" aria-label="원 도형">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#F8FBFF" stroke="#1E293B" stroke-width="2" />
      ${lineSvg}
      <circle cx="${cx}" cy="${cy}" r="3" fill="#1E293B" />
      ${noteSvg}
    </svg>`;
  }

  const cx = 64;
  const cy = 46;
  const r = 34;

  const lineSvg =
    mode === 'radius'
      ? `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#1D4ED8" stroke-width="1.8" />
         <text x="${cx + r / 2}" y="${cy - 6}" text-anchor="middle" font-size="11" font-weight="700" fill="#1D4ED8">${label}</text>`
      : `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#DC2626" stroke-width="1.8" />
         <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">${label}</text>`;

  const noteSvg = subLabel
    ? `<text x="116" y="49" text-anchor="start" font-size="10.5" font-weight="700" fill="#334155">${subLabel}</text>`
    : '';

  return `<svg viewBox="0 0 ${subLabel ? 196 : 128} 92" style="height:70px;width:auto" xmlns="http://www.w3.org/2000/svg" aria-label="원 도형">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#F8FBFF" stroke="#1E293B" stroke-width="1.7" />
    <circle cx="${cx}" cy="${cy}" r="2.5" fill="#1E293B" />
    ${lineSvg}
    ${noteSvg}
  </svg>`;
}

/** 원 안·밖 정사각형 어림 SVG */
function buildEstimateSquareCircleSvg(radiusLabel: string): string {
  const cx = 64;
  const cy = 47;
  const r = 34;
  return `<svg viewBox="0 0 132 94" style="height:72px;width:auto" xmlns="http://www.w3.org/2000/svg" aria-label="원 안팎 정사각형">
    <rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" fill="#F8FAFC" stroke="#1E293B" stroke-width="1.4" />
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#EBF3FE" stroke="#1D4ED8" stroke-width="1.6" />
    <polygon points="${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}" fill="#FFFFFF" stroke="#475569" stroke-width="1.3" stroke-dasharray="3 2" />
    <line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#DC2626" stroke-width="1.6" />
    <circle cx="${cx}" cy="${cy}" r="2.2" fill="#1E293B" />
    <text x="${cx + r / 2}" y="${cy - 5}" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">${radiusLabel}</text>
  </svg>`;
}

/** 도넛 모양(동심원) 색칠 SVG */
function buildDonutSvg(outerLabel: string, innerLabel: string): string {
  const cx = 62;
  const cy = 46;
  const rOut = 35;
  const rIn = 18;
  return `<svg viewBox="0 0 184 92" style="height:70px;width:auto" xmlns="http://www.w3.org/2000/svg" aria-label="도넛 모양 원">
    <circle cx="${cx}" cy="${cy}" r="${rOut}" fill="#DCE8F8" stroke="#1E293B" stroke-width="1.6" />
    <circle cx="${cx}" cy="${cy}" r="${rIn}" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.4" />
    <circle cx="${cx}" cy="${cy}" r="2.2" fill="#1E293B" />
    <line x1="${cx}" y1="${cy}" x2="${cx + rOut}" y2="${cy}" stroke="#1D4ED8" stroke-width="1.5" />
    <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - rIn}" stroke="#DC2626" stroke-width="1.5" />
    <text x="110" y="38" font-size="10.5" font-weight="700" fill="#1D4ED8">큰 반지름 ${outerLabel}</text>
    <text x="110" y="57" font-size="10.5" font-weight="700" fill="#DC2626">작은 반지름 ${innerLabel}</text>
  </svg>`;
}

/** 반원 SVG */
function buildSemicircleSvg(mode: 'radius' | 'diameter', label: string): string {
  const cx = 68;
  const cy = 62;
  const r = 38;
  const measureLine =
    mode === 'radius'
      ? `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#1D4ED8" stroke-width="2" />
         <circle cx="${cx}" cy="${cy}" r="2.5" fill="#1E293B" />
         <text x="${cx + r / 2}" y="${cy + 15}" text-anchor="middle" font-size="11" font-weight="700" fill="#1D4ED8">${label}</text>`
      : `<text x="${cx}" y="${cy + 15}" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">${label}</text>`;

  return `<svg viewBox="0 0 136 86" style="height:68px;width:auto" xmlns="http://www.w3.org/2000/svg" aria-label="반원">
    <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z" fill="#DCE8F8" stroke="#1E293B" stroke-width="1.6" />
    ${measureLine}
  </svg>`;
}

/** 정사각형에서 원을 뺀 색칠 부분 SVG */
function buildSquareMinusCircleSvg(sideLabel: string): string {
  const x0 = 32;
  const y0 = 12;
  const side = 62;
  const cx = x0 + side / 2;
  const cy = y0 + side / 2;
  return `<svg viewBox="0 0 144 92" style="height:70px;width:auto" xmlns="http://www.w3.org/2000/svg" aria-label="정사각형 빼기 원">
    <rect x="${x0}" y="${y0}" width="${side}" height="${side}" fill="#DCE8F8" stroke="#1E293B" stroke-width="1.6" />
    <circle cx="${cx}" cy="${cy}" r="${side / 2}" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5" />
    <text x="${cx}" y="${y0 + side + 14}" text-anchor="middle" font-size="11" font-weight="700" fill="#1E293B">${sideLabel}</text>
  </svg>`;
}

// --------------------------------------------------------------------------
// 선수학습 1~2번: 소수 곱셈(원주 공식 예열) & 같은 수 두 번 곱하기(r × r)
// --------------------------------------------------------------------------
function makePrereq12(id: number): Problem {
  if (id === 1) {
    const d = pickUnique([4, 5, 6, 8, 10, 12, 15, 20], 1)[0];
    const pi = pickUnique([3.1, 3.14], 1)[0];
    const expr = `${d} × ${pi} =`;
    return makeTextProblem(id, 1, '선수학습', '원주 공식 소수 곱셈', expr, fmtDec(d * pi), {
      type: 'multiplication',
      format: 'horizontal',
      horizontalExpr: expr,
    });
  }
  const r = randInt(4, 12);
  const expr = `${r} × ${r} =`;
  return makeTextProblem(id, 1, '선수학습', '반지름 × 반지름 제곱', expr, `${r * r}`, {
    type: 'multiplication',
    format: 'horizontal',
    horizontalExpr: expr,
  });
}

// --------------------------------------------------------------------------
// 선수학습 3~4번: 원주율 나눗셈(역산 예열) & r × r × 원주율 예열
// --------------------------------------------------------------------------
function makePrereq34(id: number): Problem {
  if (id === 3) {
    const d = pickUnique([4, 5, 6, 8, 10, 12, 15], 1)[0];
    const pi = pickUnique([3.1, 3.14], 1)[0];
    const circ = fmtDec(d * pi);
    const expr = `${circ} ÷ ${pi} =`;
    return makeTextProblem(id, 2, '선수학습', '원주율 나눗셈 예열', expr, `${d}`, {
      type: 'division',
      format: 'horizontal',
      horizontalExpr: expr,
    });
  }
  const r = pickUnique([3, 4, 5, 6, 10], 1)[0];
  const pi = pickUnique([3, 3.1], 1)[0];
  const expr = `${r} × ${r} × ${pi} =`;
  return makeTextProblem(id, 2, '선수학습', '원의 넓이 공식 예열', expr, fmtDec(r * r * pi), {
    type: 'multiplication',
    format: 'horizontal',
    horizontalExpr: expr,
  });
}

// --------------------------------------------------------------------------
// 차시별 핵심 문항 빌더
// --------------------------------------------------------------------------

/** Step 1: 원주와 지름의 관계 · 원주율 이해하기 */
function makeStep1Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const ratioCases = shuffle([
    { d: 10, pi: 3.14 },
    { d: 20, pi: 3.14 },
    { d: 5, pi: 3.14 },
    { d: 10, pi: 3.1 },
    { d: 20, pi: 3.1 },
    { d: 8, pi: 3.1 },
  ]);
  const rCases = shuffle([4, 6, 7, 9, 11, 13]);
  const items: Problem[] = [];

  for (let i = 0; i < count; i++) {
    const m = i % 3;
    if (m === 0) {
      const c = ratioCases[Math.floor(i / 3) % ratioCases.length];
      const circ = fmtDec(c.d * c.pi);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '원주 ÷ 지름 = 원주율',
          `지름이 ${c.d} cm이고 원주가 ${circ} cm인 원에서 (원주) ÷ (지름)을 계산하면 원주율은 얼마인가요?`,
          `${c.pi}`,
          { acceptedAnswers: [`${c.pi}`] }
        )
      );
    } else if (m === 1) {
      const r = rCases[Math.floor(i / 3) % rCases.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '지름과 반지름 관계',
          `반지름이 ${r} cm인 원의 지름은 [  ] cm입니다.`,
          `${r * 2}`,
          {
            type: 'text-quiz',
            customSvg: buildCircleSvg({ mode: 'radius', label: `${r} cm` }),
            acceptedAnswers: [`${r * 2}`, `${r * 2} cm`],
          }
        )
      );
    } else {
      const conceptIdx = Math.floor(i / 3) % 2;
      if (conceptIdx === 0) {
        items.push(
          makeTextProblem(
            startId + i,
            stage,
            stageName,
            '원주율의 성질',
            '원의 크기가 커지거나 작아져도 지름에 대한 원주의 비율(원주율)은 항상 [  ]합니다. (일정 / 변)',
            '일정',
            { type: 'text-quiz', acceptedAnswers: ['일정', '일정합니다'] }
          )
        );
      } else {
        items.push(
          makeTextProblem(
            startId + i,
            stage,
            stageName,
            '원주와 지름 크기 비교',
            '원주는 지름의 약 3.14배이므로, 원주는 지름의 3배보다 [  ]고 4배보다 작습니다. (크 / 작)',
            '크',
            { type: 'text-quiz', acceptedAnswers: ['크', '크고', '크다'] }
          )
        );
      }
    }
  }
  return items;
}

/** Step 2: 원주 구하기 (지름 × 원주율) */
function makeStep2Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string,
  largeSvg = false
): Problem[] {
  const diamCases = shuffle([
    { d: 6, pi: 3.14 },
    { d: 8, pi: 3.14 },
    { d: 10, pi: 3.14 },
    { d: 12, pi: 3.1 },
    { d: 15, pi: 3.1 },
    { d: 20, pi: 3.14 },
  ]);
  const radCases = shuffle([
    { r: 4, pi: 3.14 },
    { r: 5, pi: 3.14 },
    { r: 6, pi: 3.1 },
    { r: 7, pi: 3.1 },
    { r: 10, pi: 3.14 },
    { r: 8, pi: 3 },
  ]);
  const items: Problem[] = [];

  for (let i = 0; i < count; i++) {
    if (i % 2 === 0) {
      const c = diamCases[Math.floor(i / 2) % diamCases.length];
      const circ = fmtDec(c.d * c.pi);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '지름으로 원주 구하기',
          `원주율이 ${c.pi}일 때, 원의 원주는 몇 cm인가요?`,
          `${circ} cm`,
          {
            displayStr: `지름 ${c.d} cm, 원주율 ${c.pi} → 원주`,
            customSvg: buildCircleSvg({
              mode: 'diameter',
              label: `지름 ${c.d} cm`,
              subLabel: `원주율: ${c.pi}`,
              large: largeSvg,
            }),
            acceptedAnswers: [circ, `${circ} cm`],
          }
        )
      );
    } else {
      const c = radCases[Math.floor(i / 2) % radCases.length];
      const circ = fmtDec(c.r * 2 * c.pi);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '반지름으로 원주 구하기',
          `원주율이 ${c.pi}일 때, 원의 원주는 몇 cm인가요?`,
          `${circ} cm`,
          {
            displayStr: `반지름 ${c.r} cm, 원주율 ${c.pi} → 원주`,
            customSvg: buildCircleSvg({
              mode: 'radius',
              label: `${c.r} cm`,
              subLabel: `원주율: ${c.pi}`,
              large: largeSvg,
            }),
            acceptedAnswers: [circ, `${circ} cm`],
          }
        )
      );
    }
  }
  return items;
}

/** Step 3: 원주로 지름 · 반지름 구하기 (원주 ÷ 원주율) */
function makeStep3Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const diamRevCases = shuffle([
    { d: 6, pi: 3.14 },
    { d: 8, pi: 3.14 },
    { d: 10, pi: 3.14 },
    { d: 12, pi: 3.1 },
    { d: 14, pi: 3.1 },
    { d: 15, pi: 3.14 },
  ]);
  const radRevCases = shuffle([
    { r: 3, pi: 3.14 },
    { r: 4, pi: 3.14 },
    { r: 5, pi: 3.14 },
    { r: 6, pi: 3.1 },
    { r: 7, pi: 3.1 },
    { r: 10, pi: 3.14 },
  ]);
  const items: Problem[] = [];

  for (let i = 0; i < count; i++) {
    if (i % 2 === 0) {
      const c = diamRevCases[Math.floor(i / 2) % diamRevCases.length];
      const circ = fmtDec(c.d * c.pi);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '원주로 지름 구하기',
          `원주가 ${circ} cm인 원의 지름은 몇 cm인가요? (원주율: ${c.pi})`,
          `${c.d} cm`,
          {
            displayStr: `원주 ${circ} cm → 지름`,
            customSvg: buildCircleSvg({
              mode: 'diameter',
              label: '□ cm',
              subLabel: `원주 ${circ} cm`,
            }),
            acceptedAnswers: [`${c.d}`, `${c.d} cm`],
          }
        )
      );
    } else {
      const c = radRevCases[Math.floor(i / 2) % radRevCases.length];
      const circ = fmtDec(c.r * 2 * c.pi);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '원주로 반지름 구하기',
          `원주가 ${circ} cm인 원의 반지름은 몇 cm인가요? (원주율: ${c.pi})`,
          `${c.r} cm`,
          {
            displayStr: `원주 ${circ} cm → 반지름`,
            customSvg: buildCircleSvg({
              mode: 'radius',
              label: '□ cm',
              subLabel: `원주 ${circ} cm`,
            }),
            acceptedAnswers: [`${c.r}`, `${c.r} cm`],
          }
        )
      );
    }
  }
  return items;
}

/** Step 4: 원의 넓이 어림하기와 공식 유도 */
function makeStep4Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const estRadii = shuffle([4, 5, 6, 7, 8, 10]);
  const rectCases = shuffle([
    { r: 5, pi: 3.14 },
    { r: 6, pi: 3.1 },
    { r: 10, pi: 3.14 },
    { r: 8, pi: 3.1 },
  ]);
  const items: Problem[] = [];

  for (let i = 0; i < count; i++) {
    const m = i % 3;
    if (m === 0) {
      const r = estRadii[Math.floor(i / 3) % estRadii.length];
      const inner = 2 * r * r;
      const outer = 4 * r * r;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '정사각형으로 원의 넓이 어림',
          `반지름이 ${r} cm인 원의 넓이는 안쪽 정사각형 넓이 [  ] cm²보다 크고, 바깥쪽 정사각형 넓이 [  ] cm²보다 작습니다.`,
          `${inner}, ${outer}`,
          {
            type: 'text-quiz',
            customSvg: buildEstimateSquareCircleSvg(`${r} cm`),
          }
        )
      );
    } else if (m === 1) {
      const c = rectCases[Math.floor(i / 3) % rectCases.length];
      const halfCirc = fmtDec(c.r * c.pi);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '잘라 붙인 직사각형의 가로·세로',
          `반지름이 ${c.r} cm인 원을 잘게 잘라 직사각형 모양으로 이어 붙였습니다. 이 직사각형의 가로는 [  ] cm, 세로는 [  ] cm입니다. (원주율: ${c.pi})`,
          `${halfCirc}, ${c.r}`,
          { type: 'text-quiz' }
        )
      );
    } else {
      const r = estRadii[(Math.floor(i / 3) + 2) % estRadii.length];
      const outer = 4 * r * r;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '바깥 정사각형 넓이 어림',
          `반지름이 ${r} cm인 원을 꼭 맞게 둘러싼 바깥쪽 정사각형의 넓이는 몇 cm²인가요?`,
          `${outer} cm²`,
          {
            customSvg: buildEstimateSquareCircleSvg(`${r} cm`),
            acceptedAnswers: [`${outer}`, `${outer} cm²`],
          }
        )
      );
    }
  }
  return items;
}

/** Step 5: 원의 넓이 구하기 (반지름 × 반지름 × 원주율) */
function makeStep5Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string,
  largeSvg = false
): Problem[] {
  const radCases = shuffle([
    { r: 3, pi: 3.14 },
    { r: 4, pi: 3.14 },
    { r: 5, pi: 3.14 },
    { r: 6, pi: 3.1 },
    { r: 7, pi: 3.1 },
    { r: 10, pi: 3.14 },
  ]);
  const diamCases = shuffle([
    { d: 6, pi: 3.14 },
    { d: 8, pi: 3.14 },
    { d: 10, pi: 3.14 },
    { d: 12, pi: 3.1 },
    { d: 14, pi: 3.1 },
    { d: 20, pi: 3.14 },
  ]);
  const items: Problem[] = [];

  for (let i = 0; i < count; i++) {
    if (i % 2 === 0) {
      const c = radCases[Math.floor(i / 2) % radCases.length];
      const area = fmtDec(c.r * c.r * c.pi);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '반지름으로 원의 넓이 구하기',
          `원주율이 ${c.pi}일 때, 원의 넓이는 몇 cm²인가요?`,
          `${area} cm²`,
          {
            displayStr: `반지름 ${c.r} cm, 원주율 ${c.pi} → 원의 넓이`,
            customSvg: buildCircleSvg({
              mode: 'radius',
              label: `${c.r} cm`,
              subLabel: `원주율: ${c.pi}`,
              large: largeSvg,
            }),
            acceptedAnswers: [area, `${area} cm²`],
          }
        )
      );
    } else {
      const c = diamCases[Math.floor(i / 2) % diamCases.length];
      const r = c.d / 2;
      const area = fmtDec(r * r * c.pi);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '지름으로 원의 넓이 구하기',
          `원주율이 ${c.pi}일 때, 원의 넓이는 몇 cm²인가요? (지름 주의)`,
          `${area} cm²`,
          {
            displayStr: `지름 ${c.d} cm, 원주율 ${c.pi} → 원의 넓이`,
            customSvg: buildCircleSvg({
              mode: 'diameter',
              label: `지름 ${c.d} cm`,
              subLabel: `원주율: ${c.pi}`,
              large: largeSvg,
            }),
            acceptedAnswers: [area, `${area} cm²`],
          }
        )
      );
    }
  }
  return items;
}

/** Step 6: 여러 가지 원의 넓이 활용 (도넛 모양 · 반원 · 정사각형 − 원) */
function makeStep6Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const donutCases = shuffle([
    { R: 6, r: 4, pi: 3.14 },
    { R: 5, r: 3, pi: 3.14 },
    { R: 8, r: 6, pi: 3.1 },
    { R: 10, r: 6, pi: 3.14 },
  ]);
  const semiCases = shuffle([
    { r: 4, pi: 3.14 },
    { r: 6, pi: 3.14 },
    { r: 8, pi: 3.1 },
    { r: 10, pi: 3.14 },
  ]);
  const sqCases = shuffle([
    { side: 10, pi: 3.14 },
    { side: 8, pi: 3.14 },
    { side: 12, pi: 3.1 },
    { side: 20, pi: 3.14 },
  ]);
  const items: Problem[] = [];

  for (let i = 0; i < count; i++) {
    const m = i % 3;
    if (m === 0) {
      const c = donutCases[Math.floor(i / 3) % donutCases.length];
      const area = fmtDec((c.R * c.R - c.r * c.r) * c.pi);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '도넛 모양 색칠한 넓이',
          `색칠한 부분의 넓이는 몇 cm²인가요? (원주율: ${c.pi})`,
          `${area} cm²`,
          {
            displayStr: `도넛 넓이 (R=${c.R}, r=${c.r}, π=${c.pi})`,
            customSvg: buildDonutSvg(`${c.R} cm`, `${c.r} cm`),
            acceptedAnswers: [area, `${area} cm²`],
          }
        )
      );
    } else if (m === 1) {
      const c = semiCases[Math.floor(i / 3) % semiCases.length];
      const area = fmtDec((c.r * c.r * c.pi) / 2);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '반원의 넓이',
          `반원의 넓이는 몇 cm²인가요? (원주율: ${c.pi})`,
          `${area} cm²`,
          {
            displayStr: `반원 넓이 (반지름 ${c.r} cm, π=${c.pi})`,
            customSvg: buildSemicircleSvg('radius', `반지름 ${c.r} cm`),
            acceptedAnswers: [area, `${area} cm²`],
          }
        )
      );
    } else {
      const c = sqCases[Math.floor(i / 3) % sqCases.length];
      const r = c.side / 2;
      const area = fmtDec(c.side * c.side - r * r * c.pi);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '정사각형 − 원 색칠 넓이',
          `정사각형 안에 원이 꼭 맞게 들어가 있습니다. 색칠한 부분의 넓이는 몇 cm²인가요? (원주율: ${c.pi})`,
          `${area} cm²`,
          {
            displayStr: `정사각형(${c.side}cm) − 원 넓이`,
            customSvg: buildSquareMinusCircleSvg(`${c.side} cm`),
            acceptedAnswers: [area, `${area} cm²`],
          }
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

/** 3×3 그리드 열 기준 배치: col1(1·4·7번), col2(2·5·8번), col3(3·6·9번) */
function arrange3Cols(col1: Problem[], col2: Problem[], col3: Problem[]): Problem[] {
  const ordered: Problem[] = [];
  for (let row = 0; row < 3; row++) {
    ordered.push(col1[row], col2[row], col3[row]);
  }
  return ordered.map((p, idx) => ({ ...p, id: idx + 1 }));
}

/** 종합1(원주): 1열 지름→원주, 2열 반지름→원주, 3열 원주→지름·반지름 역산 (중복 없음) */
function makeComp1Circumference9(): Problem[] {
  const usedKeys = new Set<string>();
  const keyOf = (d: number, pi: number) => `${d}_${pi}`;

  const diamPool = shuffle([
    { d: 6, pi: 3.14 },
    { d: 8, pi: 3.14 },
    { d: 10, pi: 3.14 },
    { d: 12, pi: 3.1 },
    { d: 14, pi: 3.1 },
    { d: 15, pi: 3.14 },
    { d: 20, pi: 3.14 },
    { d: 9, pi: 3.1 },
  ]);
  const col1Cases: { d: number; pi: number }[] = [];
  for (const c of diamPool) {
    if (col1Cases.length >= 3) break;
    usedKeys.add(keyOf(c.d, c.pi));
    col1Cases.push(c);
  }

  const radPool = shuffle([
    { r: 3, pi: 3.14 },
    { r: 4, pi: 3.14 },
    { r: 5, pi: 3.14 },
    { r: 6, pi: 3.1 },
    { r: 7, pi: 3.1 },
    { r: 8, pi: 3.14 },
    { r: 9, pi: 3.1 },
    { r: 10, pi: 3.14 },
  ]);
  const col2Cases: { r: number; pi: number }[] = [];
  for (const c of radPool) {
    if (col2Cases.length >= 3) break;
    if (usedKeys.has(keyOf(c.r * 2, c.pi))) continue;
    usedKeys.add(keyOf(c.r * 2, c.pi));
    col2Cases.push(c);
  }

  const revPool = shuffle([
    { r: 3, pi: 3.1 },
    { r: 4, pi: 3.1 },
    { r: 5, pi: 3.1 },
    { r: 6, pi: 3.14 },
    { r: 7, pi: 3.14 },
    { r: 8, pi: 3.1 },
    { r: 9, pi: 3.14 },
    { r: 10, pi: 3.1 },
    { r: 12, pi: 3.1 },
    { r: 15, pi: 3.1 },
  ]);
  const col3Cases: { r: number; pi: number }[] = [];
  for (const c of revPool) {
    if (col3Cases.length >= 3) break;
    if (usedKeys.has(keyOf(c.r * 2, c.pi))) continue;
    usedKeys.add(keyOf(c.r * 2, c.pi));
    col3Cases.push(c);
  }

  const col1 = col1Cases.map((c, i) => {
    const circ = fmtDec(c.d * c.pi);
    return makeTextProblem(
      i + 1,
      5,
      '종합평가',
      '지름으로 원주 구하기',
      `원주율이 ${c.pi}일 때, 원의 원주는 몇 cm인가요?`,
      `${circ} cm`,
      {
        displayStr: `지름 ${c.d} cm, 원주율 ${c.pi} → 원주`,
        customSvg: buildCircleSvg({
          mode: 'diameter',
          label: `지름 ${c.d} cm`,
          subLabel: `원주율: ${c.pi}`,
          large: true,
        }),
        acceptedAnswers: [circ, `${circ} cm`],
      }
    );
  });

  const col2 = col2Cases.map((c, i) => {
    const circ = fmtDec(c.r * 2 * c.pi);
    return makeTextProblem(
      i + 1,
      5,
      '종합평가',
      '반지름으로 원주 구하기',
      `원주율이 ${c.pi}일 때, 원의 원주는 몇 cm인가요?`,
      `${circ} cm`,
      {
        displayStr: `반지름 ${c.r} cm, 원주율 ${c.pi} → 원주`,
        customSvg: buildCircleSvg({
          mode: 'radius',
          label: `${c.r} cm`,
          subLabel: `원주율: ${c.pi}`,
          large: true,
        }),
        acceptedAnswers: [circ, `${circ} cm`],
      }
    );
  });

  const askModes: ('diameter' | 'radius')[] = ['diameter', 'radius', 'diameter'];
  const col3 = col3Cases.map((c, i) => {
    const mode = askModes[i];
    const d = c.r * 2;
    const circ = fmtDec(d * c.pi);
    if (mode === 'diameter') {
      return makeTextProblem(
        i + 1,
        5,
        '종합평가',
        '원주로 지름 역산',
        `원주가 ${circ} cm인 원의 지름은 몇 cm인가요? (원주율: ${c.pi})`,
        `${d} cm`,
        {
          displayStr: `원주 ${circ} cm → 지름`,
          customSvg: buildCircleSvg({
            mode: 'diameter',
            label: '□ cm',
            subLabel: `원주 ${circ} cm`,
            large: true,
          }),
          acceptedAnswers: [`${d}`, `${d} cm`],
        }
      );
    }
    return makeTextProblem(
      i + 1,
      5,
      '종합평가',
      '원주로 반지름 역산',
      `원주가 ${circ} cm인 원의 반지름은 몇 cm인가요? (원주율: ${c.pi})`,
      `${c.r} cm`,
      {
        displayStr: `원주 ${circ} cm → 반지름`,
        customSvg: buildCircleSvg({
          mode: 'radius',
          label: '□ cm',
          subLabel: `원주 ${circ} cm`,
          large: true,
        }),
        acceptedAnswers: [`${c.r}`, `${c.r} cm`],
      }
    );
  });

  return arrange3Cols(col1, col2, col3);
}

/** 종합2(원의 넓이): 1열 반지름→넓이, 2열 지름→넓이, 3열 넓이→반지름·지름 역산 (중복 없음) */
function makeComp2CircleArea9(): Problem[] {
  const usedKeys = new Set<string>();
  const keyOf = (r: number, pi: number) => `${r}_${pi}`;

  const radPool = shuffle([
    { r: 3, pi: 3.14 },
    { r: 4, pi: 3.14 },
    { r: 5, pi: 3.14 },
    { r: 6, pi: 3.1 },
    { r: 7, pi: 3.1 },
    { r: 8, pi: 3.1 },
    { r: 10, pi: 3.14 },
  ]);
  const col1Cases: { r: number; pi: number }[] = [];
  for (const c of radPool) {
    if (col1Cases.length >= 3) break;
    usedKeys.add(keyOf(c.r, c.pi));
    col1Cases.push(c);
  }

  const diamPool = shuffle([
    { d: 6, pi: 3.14 },
    { d: 8, pi: 3.14 },
    { d: 10, pi: 3.14 },
    { d: 12, pi: 3.1 },
    { d: 14, pi: 3.1 },
    { d: 16, pi: 3.1 },
    { d: 20, pi: 3.14 },
  ]);
  const col2Cases: { d: number; pi: number }[] = [];
  for (const c of diamPool) {
    if (col2Cases.length >= 3) break;
    if (usedKeys.has(keyOf(c.d / 2, c.pi))) continue;
    usedKeys.add(keyOf(c.d / 2, c.pi));
    col2Cases.push(c);
  }

  // 완전제곱수로 정수 반지름·지름이 딱 떨어지는 넓이 역산 풀
  const revPool = shuffle([
    { r: 3, pi: 3 },
    { r: 4, pi: 3 },
    { r: 5, pi: 3 },
    { r: 6, pi: 3 },
    { r: 7, pi: 3 },
    { r: 8, pi: 3 },
    { r: 4, pi: 3.1 },
    { r: 5, pi: 3.1 },
    { r: 10, pi: 3.1 },
    { r: 2, pi: 3.14 },
    { r: 5, pi: 3.14 },
    { r: 10, pi: 3.14 },
  ]);
  const col3Cases: { r: number; pi: number }[] = [];
  for (const c of revPool) {
    if (col3Cases.length >= 3) break;
    if (usedKeys.has(keyOf(c.r, c.pi))) continue;
    usedKeys.add(keyOf(c.r, c.pi));
    col3Cases.push(c);
  }

  const col1 = col1Cases.map((c, i) => {
    const area = fmtDec(c.r * c.r * c.pi);
    return makeTextProblem(
      i + 1,
      5,
      '종합평가',
      '반지름으로 원의 넓이 구하기',
      `원주율이 ${c.pi}일 때, 원의 넓이는 몇 cm²인가요?`,
      `${area} cm²`,
      {
        displayStr: `반지름 ${c.r} cm, 원주율 ${c.pi} → 원의 넓이`,
        customSvg: buildCircleSvg({
          mode: 'radius',
          label: `${c.r} cm`,
          subLabel: `원주율: ${c.pi}`,
          large: true,
        }),
        acceptedAnswers: [area, `${area} cm²`],
      }
    );
  });

  const col2 = col2Cases.map((c, i) => {
    const r = c.d / 2;
    const area = fmtDec(r * r * c.pi);
    return makeTextProblem(
      i + 1,
      5,
      '종합평가',
      '지름으로 원의 넓이 구하기',
      `원주율이 ${c.pi}일 때, 원의 넓이는 몇 cm²인가요?`,
      `${area} cm²`,
      {
        displayStr: `지름 ${c.d} cm, 원주율 ${c.pi} → 원의 넓이`,
        customSvg: buildCircleSvg({
          mode: 'diameter',
          label: `지름 ${c.d} cm`,
          subLabel: `원주율: ${c.pi}`,
          large: true,
        }),
        acceptedAnswers: [area, `${area} cm²`],
      }
    );
  });

  const askModes: ('radius' | 'diameter')[] = ['radius', 'diameter', 'radius'];
  const col3 = col3Cases.map((c, i) => {
    const mode = askModes[i];
    const area = fmtDec(c.r * c.r * c.pi);
    if (mode === 'radius') {
      return makeTextProblem(
        i + 1,
        5,
        '종합평가',
        '넓이로 반지름 역산',
        `넓이가 ${area} cm²인 원의 반지름은 몇 cm인가요? (원주율: ${c.pi})`,
        `${c.r} cm`,
        {
          displayStr: `넓이 ${area} cm² → 반지름`,
          customSvg: buildCircleSvg({
            mode: 'radius',
            label: '□ cm',
            subLabel: `넓이 ${area} cm²`,
            large: true,
          }),
          acceptedAnswers: [`${c.r}`, `${c.r} cm`],
        }
      );
    }
    const d = c.r * 2;
    return makeTextProblem(
      i + 1,
      5,
      '종합평가',
      '넓이로 지름 역산',
      `넓이가 ${area} cm²인 원의 지름은 몇 cm인가요? (원주율: ${c.pi})`,
      `${d} cm`,
      {
        displayStr: `넓이 ${area} cm² → 지름`,
        customSvg: buildCircleSvg({
          mode: 'diameter',
          label: '□ cm',
          subLabel: `넓이 ${area} cm²`,
          large: true,
        }),
        acceptedAnswers: [`${d}`, `${d} cm`],
      }
    );
  });

  return arrange3Cols(col1, col2, col3);
}

export function generateUnit_6_2_5_Problems(stepId: string): Problem[] {
  const m = stepId.match(/step(\d+)/);
  const stepNo = m ? parseInt(m[1], 10) : 1;

  // 7차시 [종합]: 원주 구하기 (1~2열 원주 구하기, 3열 지름·반지름 역산)
  if (stepNo === 7) {
    return makeComp1Circumference9();
  }

  // 8차시 [종합]: 원의 넓이 (1~2열 원의 넓이 구하기, 3열 반지름·지름 역산)
  if (stepNo === 8) {
    return makeComp2CircleArea9();
  }

  // 9차시 [종합]: 5단원 원의 넓이 (1열 원주 구하기, 2~3열 원의 넓이 구하기)
  if (stepNo >= 9) {
    const col1 = makeStep2Items(3, 1, 5, '단원종합', true);
    const areaItems = makeStep5Items(6, 1, 5, '단원종합', true);
    return arrange3Cols(col1, areaItems.slice(0, 3), areaItems.slice(3, 6));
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
    const d = pickUnique([8, 10, 12, 14, 16, 18], 1)[0];
    const side = randInt(5, 12);
    review = [
      makeTextProblem(
        5,
        3,
        '누적복습',
        '지름과 반지름 복습',
        `지름이 ${d} cm인 원의 반지름은 [  ] cm입니다.`,
        `${d / 2}`,
        { type: 'text-quiz', acceptedAnswers: [`${d / 2}`, `${d / 2} cm`] }
      ),
      makeTextProblem(
        6,
        3,
        '누적복습',
        '정사각형 넓이 복습',
        `한 변의 길이가 ${side} cm인 정사각형의 넓이는 몇 cm²인가요?`,
        `${side * side} cm²`,
        { acceptedAnswers: [`${side * side}`, `${side * side} cm²`] }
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
 * [특화] 6-2 5단원 오개념 집중 8문항 (2x4) — 연동 시 specials/g5_6.ts에서 바로 호출 가능
 */
export function generateUnit_6_2_5_SpecialProblems(): Problem[] {
  const base = makeSpecialBase;
  const pair = pickUnique(
    [
      { d: 10, pi: 3.14 },
      { d: 8, pi: 3.14 },
      { d: 12, pi: 3.1 },
    ],
    1
  )[0];
  const pairR = pair.d / 2;
  const pairCirc = fmtDec(pair.d * pair.pi);
  const pairArea = fmtDec(pairR * pairR * pair.pi);

  const radForCirc = pickUnique([4, 6, 7], 1)[0];
  const revForRad = pickUnique([4, 5, 6], 1)[0];
  const donut = pickUnique(
    [
      { R: 6, r: 4, pi: 3.14 },
      { R: 5, r: 3, pi: 3.14 },
      { R: 10, r: 8, pi: 3.1 },
    ],
    1
  )[0];
  const semiD = pickUnique([8, 12, 20], 1)[0];
  const semiR = semiD / 2;

  return [
    base(1, '지름 → 원주 vs 넓이 구분', {
      questionText: `원주율이 ${pair.pi}일 때, 원의 원주는 몇 cm인가요? (단위 cm 주의)`,
      displayStr: `지름 ${pair.d} cm 원의 원주`,
      answerStr: `${pairCirc} cm`,
      customSvg: buildCircleSvg({
        mode: 'diameter',
        label: `지름 ${pair.d} cm`,
        subLabel: `원주율: ${pair.pi}`,
      }),
    }),
    base(2, '지름 → 넓이 함정 (반지름 변환)', {
      questionText: `같은 원의 넓이는 몇 cm²인가요? (지름을 반지름으로 먼저 바꾸기!)`,
      displayStr: `지름 ${pair.d} cm 원의 넓이`,
      answerStr: `${pairArea} cm²`,
      customSvg: buildCircleSvg({
        mode: 'diameter',
        label: `지름 ${pair.d} cm`,
        subLabel: `원주율: ${pair.pi}`,
      }),
    }),
    base(3, '반지름 → 원주 (×2 누락 함정)', {
      questionText: `반지름이 ${radForCirc} cm인 원의 원주는 몇 cm인가요? (원주율: 3.14)`,
      displayStr: `반지름 ${radForCirc} cm 원의 원주`,
      answerStr: `${fmtDec(radForCirc * 2 * 3.14)} cm`,
      customSvg: buildCircleSvg({
        mode: 'radius',
        label: `${radForCirc} cm`,
        subLabel: '원주율: 3.14',
      }),
    }),
    base(4, '원주 → 반지름 역산 (÷2 누락 함정)', {
      questionText: `원주가 ${fmtDec(revForRad * 2 * 3.14)} cm인 원의\n지름은 [  ] cm, 반지름은 [  ] cm입니다. (원주율: 3.14)`,
      displayStr: `원주 ${fmtDec(revForRad * 2 * 3.14)} cm → 지름·반지름`,
      answerStr: `${revForRad * 2}, ${revForRad}`,
    }),
    base(5, '원주와 원의 넓이 동시 비교', {
      questionText:
        '반지름이 5 cm인 원의\n원주는 [  ] cm, 넓이는 [  ] cm²입니다. (원주율: 3.14)',
      displayStr: '반지름 5 cm 원주·넓이 비교',
      answerStr: '31.4, 78.5',
    }),
    base(6, '도넛 모양 넓이 (R²−r² 함정)', {
      questionText: `색칠한 도넛 모양의 넓이는 몇 cm²인가요? (원주율: ${donut.pi})`,
      displayStr: `도넛 넓이 (R=${donut.R}, r=${donut.r})`,
      answerStr: `${fmtDec((donut.R * donut.R - donut.r * donut.r) * donut.pi)} cm²`,
      customSvg: buildDonutSvg(`${donut.R} cm`, `${donut.r} cm`),
    }),
    base(7, '지름이 주어진 반원의 넓이', {
      questionText: `지름이 ${semiD} cm인 반원의 넓이는 몇 cm²인가요? (원주율: 3.14)`,
      displayStr: `지름 ${semiD} cm 반원 넓이`,
      answerStr: `${fmtDec((semiR * semiR * 3.14) / 2)} cm²`,
      customSvg: buildSemicircleSvg('diameter', `지름 ${semiD} cm`),
    }),
    base(8, '반지름 2배 변화 함정', {
      questionText:
        '원의 반지름이 2배가 되면\n원주는 [  ]배, 넓이는 [  ]배가 됩니다.',
      displayStr: '반지름 2배 → 원주·넓이 배수',
      answerStr: '2, 4',
    }),
  ];
}
