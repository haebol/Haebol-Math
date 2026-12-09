/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, ProblemStage, TargetAnalysis } from '../types/math';
import {
  buildTargetSteps,
  generateUniqueItems,
  makeHorizOp,
  makeQuiz,
  parseStepNo,
  pick,
  randInt,
  reindexProblems,
  splitReviewAndTarget,
} from './unitBuilderShared';

/* ============================================================================
   5-2 3단원. 합동과 대칭 (unit_5_2_3_step01..06, unitId: 5203)
   ============================================================================ */
export const UNIT_5_2_3_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_5_2_3_',
  5203,
  [
    { id: 1, title: '① 도형의 합동과 대응점·대응변·대응각', shortLabel: '도형의 합동', example: '완전히 포개어지는 두 도형은 대응변·대응각이 같음' },
    { id: 2, title: '② 합동인 도형에서 변과 각 구하기', shortLabel: '합동 변·각 구하기', example: '합동인 삼각형의 대응각과 둘레 구하기' },
    { id: 3, title: '③ 선대칭도형과 대칭축의 개수', shortLabel: '선대칭도형', example: '정삼각형 3개, 정사각형 4개, 직사각형 2개' },
    { id: 4, title: '④ 선대칭도형의 성질 (대응변·수직이등분)', shortLabel: '선대칭 성질', example: '대칭축에서 대응점까지의 거리가 같다' },
    { id: 5, title: '⑤ 점대칭도형과 대칭의 중심 성질', shortLabel: '점대칭도형', example: '180° 돌렸을 때 완전히 겹치는 도형' },
    { id: 6, title: '⑥ [종합] 도형의 합동과 대응변·대응각', shortLabel: '[종합] 도형의 합동', example: '합동의 뜻 · 대응점·대응변·대응각 · 둘레와 각도 구하기' },
    { id: 7, title: '⑦ [종합] 선대칭도형과 점대칭도형', shortLabel: '[종합] 선대칭·점대칭', example: '대칭축 개수 · 선대칭 성질 · 점대칭도형(180° 회전)' },
    { id: 8, title: '⑧ [종합] 3단원 합동과 대칭 전체', shortLabel: '[종합] 합동과 대칭 전체', example: '합동 · 선대칭 · 점대칭 총정리' },
  ],
  '평면도형의 이동, 삼각형·사각형의 성질, 직전 차시 누적 복습'
);

function make523Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      const qs = [
        { q: '모양과 크기가 같아서 포개었을 때 완전히 겹치는 두 도형을 서로 [  ]이라고 합니다.', ans: '합동' },
        { q: '서로 합동인 두 도형에서 포개었을 때 겹치는 점을 [  ]이라고 합니다.', ans: '대응점' },
        { q: '서로 합동인 두 도형에서 포개었을 때 겹치는 변을 [  ]이라고 합니다.', ans: '대응변' },
        { q: '서로 합동인 두 도형은 대응변의 길이와 [  ]의 크기가 각각 같습니다.', ans: '대응각' },
        { q: '넓이가 같은 두 직사각형은 언제나 서로 합동일까요?', ans: '아니오', choices: ['예', '아니오'] },
        { q: '한 변의 길이가 같은 두 정사각형은 언제나 서로 합동일까요?', ans: '예', choices: ['예', '아니오'] },
      ];
      const c = qs[idx % qs.length];
      return makeQuiz(idx + 1, stage, stageName, '합동의 뜻', c.q, c.ans, { choiceItems: c.choices });
    }
    if (stepNo === 2) {
      const a = randInt(5, 12);
      const b = randInt(6, 13);
      const cSide = randInt(4, 9);
      const ang1 = pick([45, 50, 55, 65]);
      const ang2 = pick([55, 60, 70]);
      return idx % 2 === 0
        ? makeQuiz(
            idx + 1,
            stage,
            stageName,
            '합동 삼각형 둘레',
            `서로 합동인 두 삼각형이 있습니다. 한 삼각형의 세 변이 ${a} cm, ${b} cm, ${cSide} cm일 때 다른 삼각형의 둘레는 [  ] cm입니다.`,
            `${a + b + cSide}`
          )
        : makeQuiz(
            idx + 1,
            stage,
            stageName,
            '합동 삼각형 대응각',
            `서로 합동인 두 삼각형에서 한 삼각형의 두 각이 ${ang1}°, ${ang2}°일 때 다른 삼각형의 나머지 한 각은 [  ]°입니다.`,
            `${180 - ang1 - ang2}`
          );
    }
    if (stepNo === 3) {
      const axes = [
        { name: '정삼각형', count: 3 },
        { name: '정사각형', count: 4 },
        { name: '직사각형', count: 2 },
        { name: '마름모', count: 2 },
        { name: '정오각형', count: 5 },
        { name: '정육각형', count: 6 },
        { name: '이등변삼각형(정삼각형 아님)', count: 1 },
      ];
      const item = axes[idx % axes.length];
      return makeQuiz(idx + 1, stage, stageName, '대칭축 개수', `${item.name}의 대칭축은 모두 [  ]개입니다.`, `${item.count}`, {
        mathVisual: { kind: 'shape-2d-set', variant: 'symmetry', symMode: 'line' },
      });
    }
    if (stepNo === 4) {
      const side = randInt(5, 14);
      const dist = randInt(3, 9);
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '선대칭 대응변', '선대칭도형에서 빨간 점선이 대칭축일 때 □의 길이는 몇 cm일까요?', `${side} cm`, {
            acceptedAnswers: [`${side}`, `${side}cm`, `${side} cm`],
            mathVisual: { kind: 'shape-2d-set', variant: 'symmetry', symMode: 'line', symLabels: { left: `${side} cm`, right: '□ cm' } },
          })
        : makeQuiz(
            idx + 1,
            stage,
            stageName,
            '선대칭 수직이등분',
            `선대칭도형에서 한 점과 대칭축 사이의 거리가 ${dist} cm일 때, 그 점과 대응점 사이의 거리는 [  ] cm입니다.`,
            `${dist * 2}`
          );
    }
    // stepNo === 5: 점대칭도형
    const side = randInt(6, 15);
    const qs = [
      {
        q: '점대칭도형에서 대칭의 중심 O를 기준으로 도형을 [  ]° 돌리면 처음 도형과 완전히 겹칩니다.',
        ans: '180',
        vis: { kind: 'shape-2d-set' as const, variant: 'symmetry' as const, symMode: 'point' as const },
      },
      {
        q: '점대칭도형에서 □ 안에 알맞은 대응변의 길이는 몇 cm일까요?',
        ans: `${side} cm`,
        acc: [`${side}`, `${side}cm`, `${side} cm`],
        vis: { kind: 'shape-2d-set' as const, variant: 'symmetry' as const, symMode: 'point' as const, symLabels: { top: `${side} cm`, bottom: '□ cm' } },
      },
      {
        q: '다음 중 선대칭도형은 아니지만 점대칭도형인 것은 무엇일까요?',
        ans: '평행사변형',
        choices: ['평행사변형', '정삼각형', '이등변삼각형', '정오각형'],
      },
      {
        q: `점대칭도형에서 한 점과 대칭의 중심까지의 거리가 ${side} cm이면 그 대응점까지의 거리도 [  ] cm입니다.`,
        ans: `${side}`,
      },
    ];
    const c = qs[idx % qs.length];
    return makeQuiz(idx + 1, stage, stageName, '점대칭도형 성질', c.q, c.ans, {
      acceptedAnswers: c.acc,
      choiceItems: c.choices,
      mathVisual: c.vis,
    });
  });
}

export function generateUnit_5_2_3_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 6) {
    return reindexProblems([
      ...make523Target(1, 4, 5, '종합평가'),
      ...make523Target(2, 5, 5, '종합평가'),
    ]);
  }
  if (stepNo === 7) {
    return reindexProblems([
      ...make523Target(3, 3, 5, '종합평가'),
      ...make523Target(4, 3, 5, '종합평가'),
      ...make523Target(5, 3, 5, '종합평가'),
    ]);
  }
  if (stepNo >= 8) {
    return reindexProblems([
      ...make523Target(1, 1, 5, '단원종합'),
      ...make523Target(2, 2, 5, '단원종합'),
      ...make523Target(3, 2, 5, '단원종합'),
      ...make523Target(4, 2, 5, '단원종합'),
      ...make523Target(5, 2, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = randInt(5, 18);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '2배 거리 계산', a, '×', 2)
      : makeQuiz(idx + 1, 2, '선수학습', '삼각형 각도 복습', `180° − ${a * 4}° = [  ]°`, `${180 - a * 4}`);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make523Target, stepNo)]);
}

/* ============================================================================
   5-2 5단원. 직육면체 (unit_5_2_5_step01..06, unitId: 5205)
   ============================================================================ */
export const UNIT_5_2_5_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_5_2_5_',
  5205,
  [
    { id: 1, title: '① 직육면체와 정육면체의 구성요소', shortLabel: '구성요소 (면·모서리·꼭짓점)', example: '면 6개, 모서리 12개, 꼭짓점 8개' },
    { id: 2, title: '② 직육면체·정육면체 모서리 길이의 합', shortLabel: '모서리 길이 합', example: '(가로 + 세로 + 높이) × 4' },
    { id: 3, title: '③ 직육면체에서 평행한 면과 수직인 면', shortLabel: '면의 위치 관계', example: '한 면에 평행한 면 1개, 수직인 면 4개' },
    { id: 4, title: '④ 직육면체 겨냥도 (보이는·보이지 않는 모서리)', shortLabel: '겨냥도', example: '보이는 모서리 9개(실선), 안 보이는 모서리 3개(점선)' },
    { id: 5, title: '⑤ 직육면체·정육면체 전개도 이해하기', shortLabel: '전개도', example: '접었을 때 마주 보는 면, 전개도 둘레' },
    { id: 7, title: '⑥ [종합] 직육면체 · 정육면체 모서리 길이의 합', shortLabel: '[종합] 모서리 길이의 합', example: '(가로+세로+높이)×4, 정육면체 12×모서리, 역산 집중' },
    { id: 6, title: '⑦ [종합] 5단원 직육면체 전체', shortLabel: '[종합] 직육면체 전체', example: '구성요소 · 모서리 합 · 평행/수직 · 겨냥도 · 전개도' },
  ],
  '직사각형·정사각형 성질, 혼합 계산, 직전 차시 누적 복습'
);

function make525Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      const qs = [
        { q: '직육면체는 면이 [  ]개, 모서리가 [  ]개, 꼭짓점이 [  ]개입니다.', ans: '6, 12, 8', sh: 'box' as const },
        { q: '정사각형 6개로 둘러싸인 입체도형을 [  ]라고 합니다.', ans: '정육면체', sh: 'cube' as const },
        { q: '직육면체에서 모양과 크기가 같은 면은 최대 [  ]쌍입니다.', ans: '3', sh: 'box' as const },
        { q: '정육면체의 모든 모서리의 길이는 서로 같습니다. 정육면체의 모서리는 모두 [  ]개입니다.', ans: '12', sh: 'cube' as const },
        { q: '직육면체에서 면과 면이 만나서 이루는 선분을 [  ]라고 합니다.', ans: '모서리', sh: 'box' as const },
        { q: '직육면체에서 모서리와 모서리가 만나는 점을 [  ]이라고 합니다.', ans: '꼭짓점', sh: 'box' as const },
      ];
      const c = qs[idx % qs.length];
      return makeQuiz(idx + 1, stage, stageName, '직육면체 구성요소', c.q, c.ans, {
        mathVisual: { kind: 'solid-3d', shape: c.sh },
      });
    }
    if (stepNo === 2) {
      if (idx % 2 === 0) {
        const w = randInt(4, 10);
        const d = randInt(3, 8);
        const h = randInt(3, 7);
        const ans = (w + d + h) * 4;
        return makeQuiz(idx + 1, stage, stageName, '직육면체 모서리 합', '직육면체의 모든 모서리의 길이의 합은 몇 cm일까요?', `${ans} cm`, {
          acceptedAnswers: [`${ans}`, `${ans}cm`, `${ans} cm`],
          mathVisual: { kind: 'solid-3d', shape: 'box', enlarged: true, labels: { w: `${w} cm`, d: `${d} cm`, h: `${h} cm` } },
        });
      }
      const s = randInt(4, 11);
      return makeQuiz(idx + 1, stage, stageName, '정육면체 모서리 합', '정육면체의 모든 모서리의 길이의 합은 몇 cm일까요?', `${s * 12} cm`, {
        acceptedAnswers: [`${s * 12}`, `${s * 12}cm`, `${s * 12} cm`],
        mathVisual: { kind: 'solid-3d', shape: 'cube', enlarged: true, labels: { w: `${s} cm` } },
      });
    }
    if (stepNo === 3) {
      const qs = [
        { q: '직육면체에서 한 면과 평행한 면(마주 보는 면)은 모두 [  ]개입니다.', ans: '1' },
        { q: '직육면체에서 한 면과 수직으로 만나는 면은 모두 [  ]개입니다.', ans: '4' },
        { q: '직육면체에서 서로 평행한 면은 모두 [  ]쌍입니다.', ans: '3' },
        { q: '직육면체에서 한 모서리와 평행한 다른 모서리는 모두 [  ]개입니다.', ans: '3' },
      ];
      const c = qs[idx % qs.length];
      return makeQuiz(idx + 1, stage, stageName, '면의 평행과 수직', c.q, c.ans, {
        mathVisual: { kind: 'solid-3d', shape: 'box' },
      });
    }
    if (stepNo === 4) {
      const qs = [
        { q: '직육면체의 겨냥도에서 보이는 모서리는 실선으로 [  ]개 그립니다.', ans: '9' },
        { q: '직육면체의 겨냥도에서 보이지 않는 모서리는 점선으로 [  ]개 그립니다.', ans: '3' },
        { q: '직육면체의 겨냥도에서 보이지 않는 꼭짓점은 [  ]개입니다.', ans: '1' },
        { q: '직육면체의 겨냥도에서 한 꼭짓점에 모이는 모서리는 모두 [  ]개입니다.', ans: '3' },
      ];
      const c = qs[idx % qs.length];
      return makeQuiz(idx + 1, stage, stageName, '겨냥도', c.q, c.ans, {
        mathVisual: { kind: 'solid-3d', shape: 'box' },
      });
    }
    // stepNo === 5: 전개도
    const s = randInt(3, 8);
    const qs = [
      { q: `한 모서리가 ${s} cm인 정육면체의 전개도를 펼쳤을 때, 바깥쪽 둘레의 길이는 [  ] cm입니다.\n(정육면체 전개도의 바깥쪽 변은 항상 14개입니다.)`, ans: `${s * 14}` },
      { q: '직육면체의 전개도에서 잘리지 않고 접히는 선은 [  ]선으로 그립니다.', ans: '점', choices: ['실', '점'] },
      { q: '정육면체의 전개도에서 접었을 때 마주 보는 두 면의 숫자의 합이 7이 되도록 주사위를 만들었습니다. 2와 마주 보는 면의 수는 [  ]입니다.', ans: '5' },
      { q: '정육면체 전개도의 6개 면 중 한 면을 밑면으로 정하면, 접었을 때 옆면이 되는 면은 [  ]개입니다.', ans: '4' },
    ];
    const c = qs[idx % qs.length];
    return makeQuiz(idx + 1, stage, stageName, '전개도 이해', c.q, c.ans, { choiceItems: c.choices });
  });
}

export function generateUnit_5_2_5_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 7) {
    const items = generateUniqueItems(9, idx => {
      if (idx < 4) {
        const w = randInt(4, 12);
        const d = randInt(3, 9);
        const h = randInt(3, 8);
        const ans = (w + d + h) * 4;
        return makeQuiz(idx + 1, 5, '단원종합', '직육면체 모서리 합', '직육면체의 모든 모서리의 길이의 합은 몇 cm일까요?', `${ans} cm`, {
          acceptedAnswers: [`${ans}`, `${ans}cm`, `${ans} cm`],
          mathVisual: { kind: 'solid-3d', shape: 'box', enlarged: true, labels: { w: `${w} cm`, d: `${d} cm`, h: `${h} cm` } },
        });
      }
      if (idx < 7) {
        const s = randInt(4, 13);
        if (idx === 6) {
          return makeQuiz(idx + 1, 5, '단원종합', '정육면체 한 모서리', `모든 모서리의 합이 ${s * 12} cm인 정육면체의 한 모서리는 몇 cm일까요?`, `${s} cm`, {
            acceptedAnswers: [`${s}`, `${s}cm`, `${s} cm`],
            mathVisual: { kind: 'solid-3d', shape: 'cube', enlarged: true, labels: { w: '? cm' } },
          });
        }
        return makeQuiz(idx + 1, 5, '단원종합', '정육면체 모서리 합', '정육면체의 모든 모서리의 길이의 합은 몇 cm일까요?', `${s * 12} cm`, {
          acceptedAnswers: [`${s * 12}`, `${s * 12}cm`, `${s * 12} cm`],
          mathVisual: { kind: 'solid-3d', shape: 'cube', enlarged: true, labels: { w: `${s} cm` } },
        });
      }
      const w = randInt(5, 11);
      const d = randInt(3, 8);
      const h = randInt(3, 9);
      const total = (w + d + h) * 4;
      return makeQuiz(
        idx + 1,
        5,
        '단원종합',
        '직육면체 높이 역산',
        `모든 모서리의 합이 ${total} cm인 직육면체의 높이는 몇 cm일까요?`,
        `${h} cm`,
        {
          acceptedAnswers: [`${h}`, `${h}cm`, `${h} cm`],
          mathVisual: { kind: 'solid-3d', shape: 'box', enlarged: true, labels: { w: `${w} cm`, d: `${d} cm`, h: '? cm' } },
        }
      );
    });
    return reindexProblems(items);
  }
  if (stepNo >= 6) {
    return reindexProblems([
      ...make525Target(1, 2, 5, '단원종합'),
      ...make525Target(2, 2, 5, '단원종합'),
      ...make525Target(3, 2, 5, '단원종합'),
      ...make525Target(4, 1, 5, '단원종합'),
      ...make525Target(5, 2, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = randInt(4, 12);
    const b = randInt(3, 9);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '직사각형 넓이 예열', a, '×', b)
      : makeQuiz(idx + 1, 2, '선수학습', '혼합 계산 예열', `(${a} + ${b}) × 4 =`, `${(a + b) * 4}`);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make525Target, stepNo)]);
}

/* ============================================================================
   6-1 2단원. 각기둥과 각뿔 (unit_6_1_2_step01..06, unitId: 6102)
   ============================================================================ */
export const UNIT_6_1_2_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_6_1_2_',
  6102,
  [
    { id: 1, title: '① 각기둥의 뜻과 이름 (삼~육각기둥)', shortLabel: '각기둥 이름', example: '밑면의 모양으로 삼각기둥·오각기둥 등 결정' },
    { id: 2, title: '② 각기둥의 면·모서리·꼭짓점의 수', shortLabel: '각기둥 구성요소', example: 'n각기둥: 면 n+2, 모서리 3n, 꼭짓점 2n' },
    { id: 3, title: '③ 각기둥의 전개도 이해하기', shortLabel: '각기둥 전개도', example: '옆면의 모양은 모두 직사각형, 밑면은 합동 2개' },
    { id: 4, title: '④ 각뿔의 뜻과 이름 (삼~육각뿔)', shortLabel: '각뿔 이름', example: '밑면 1개(다각형), 옆면은 모두 삼각형' },
    { id: 5, title: '⑤ 각뿔의 면·모서리·꼭짓점의 수', shortLabel: '각뿔 구성요소', example: 'n각뿔: 면 n+1, 모서리 2n, 꼭짓점 n+1' },
    { id: 6, title: '⑥ [종합] 각기둥의 이름·구성요소·전개도', shortLabel: '[종합] 각기둥 종합', example: '각기둥 이름 · 면·모서리·꼭짓점 · 전개도 집중 점검' },
    { id: 7, title: '⑦ [종합] 각뿔의 이름과 구성요소', shortLabel: '[종합] 각뿔 종합', example: '각뿔 이름 · 옆면 삼각형 · 면·모서리·꼭짓점 역추론' },
    { id: 9, title: '⑧ [종합] 각기둥 · 각뿔 면·모서리·꼭짓점 개수 계산', shortLabel: '[종합] 면·모서리·꼭짓점 계산', example: 'n각기둥(n+2, 3n, 2n) · n각뿔(n+1, 2n, n+1) 공식 계산' },
    { id: 8, title: '⑨ [종합] 2단원 각기둥과 각뿔 전체', shortLabel: '[종합] 각기둥·각뿔 전체', example: '각기둥 · 각뿔 이름 · 면/모서리/꼭짓점 역추론 총정리' },
  ],
  '직육면체(5-2), 다각형의 이름, 직전 차시 누적 복습'
);

function make612Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  const bases: Array<{ n: 3 | 4 | 5 | 6; poly: string; prism: string; pyramid: string }> = [
    { n: 3, poly: '삼각형', prism: '삼각기둥', pyramid: '삼각뿔' },
    { n: 4, poly: '사각형', prism: '사각기둥', pyramid: '사각뿔' },
    { n: 5, poly: '오각형', prism: '오각기둥', pyramid: '오각뿔' },
    { n: 6, poly: '육각형', prism: '육각기둥', pyramid: '육각뿔' },
  ];

  return generateUniqueItems(count, idx => {
    const b = bases[idx % bases.length];
    if (stepNo === 1) {
      const slot = idx % 6;
      if (slot < 4) {
        const pb = bases[slot];
        return makeQuiz(idx + 1, stage, stageName, '각기둥 이름', `밑면이 ${pb.poly}인 각기둥의 이름은 [  ]입니다.`, pb.prism, {
          mathVisual: { kind: 'solid-3d', shape: 'prism', baseSides: pb.n },
        });
      }
      if (slot === 4) {
        return makeQuiz(idx + 1, stage, stageName, '각기둥 옆면 모양', '모든 각기둥의 옆면의 모양은 [  ]입니다.', '직사각형', {
          choiceItems: ['직사각형', '삼각형', '사다리꼴'],
        });
      }
      return makeQuiz(idx + 1, stage, stageName, '각기둥 밑면 개수', '모든 각기둥에서 서로 평행하고 합동인 밑면은 [  ]개입니다.', '2', {
        choiceItems: ['1', '2', '3'],
      });
    }
    if (stepNo === 2) {
      const askType = idx % 3;
      if (askType === 0) {
        return makeQuiz(idx + 1, stage, stageName, '각기둥 면의 수', `${b.prism}의 면은 모두 [  ]개입니다.`, `${b.n + 2}`, {
          mathVisual: { kind: 'solid-3d', shape: 'prism', baseSides: b.n },
        });
      }
      if (askType === 1) {
        return makeQuiz(idx + 1, stage, stageName, '각기둥 모서리 수', `${b.prism}의 모서리는 모두 [  ]개입니다.`, `${b.n * 3}`);
      }
      return makeQuiz(idx + 1, stage, stageName, '각기둥 꼭짓점 수', `꼭짓점이 ${b.n * 2}개인 각기둥은 [  ]입니다.`, b.prism);
    }
    if (stepNo === 3) {
      const s = randInt(3, 8);
      const b3 = bases[Math.floor(idx / 2) % bases.length];
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '각기둥 전개도', `${b3.prism}의 전개도에서 밑면은 [  ]개, 옆면인 직사각형은 [  ]개입니다.`, `2, ${b3.n}`)
        : makeQuiz(
            idx + 1,
            stage,
            stageName,
            '전개도 옆면 가로 합',
            `밑면이 한 변 ${s} cm인 정${b3.poly}인 ${b3.prism}의 전개도에서, 모든 옆면의 가로 길이의 합은 [  ] cm입니다.`,
            `${s * b3.n}`
          );
    }
    if (stepNo === 4) {
      const slot = idx % 6;
      if (slot < 4) {
        const pb = bases[slot];
        return makeQuiz(idx + 1, stage, stageName, '각뿔 이름', `밑면이 ${pb.poly}인 각뿔의 이름은 [  ]입니다.`, pb.pyramid, {
          mathVisual: { kind: 'solid-3d', shape: 'pyramid', baseSides: pb.n },
        });
      }
      if (slot === 4) {
        return makeQuiz(idx + 1, stage, stageName, '각뿔 옆면 모양', '모든 각뿔의 옆면의 모양은 [  ]입니다.', '삼각형', {
          choiceItems: ['삼각형', '직사각형', '오각형'],
        });
      }
      return makeQuiz(idx + 1, stage, stageName, '각뿔 밑면 개수', '모든 각뿔에서 다각형 모양의 밑면은 [  ]개입니다.', '1', {
        choiceItems: ['1', '2', '3'],
      });
    }
    // stepNo === 5: 각뿔 면·모서리·꼭짓점
    const askType = idx % 3;
    if (askType === 0) {
      return makeQuiz(idx + 1, stage, stageName, '각뿔 면의 수', `${b.pyramid}의 면은 모두 [  ]개입니다.`, `${b.n + 1}`, {
        mathVisual: { kind: 'solid-3d', shape: 'pyramid', baseSides: b.n },
      });
    }
    if (askType === 1) {
      return makeQuiz(idx + 1, stage, stageName, '각뿔 모서리 수', `${b.pyramid}의 모서리는 모두 [  ]개입니다.`, `${b.n * 2}`);
    }
    return makeQuiz(idx + 1, stage, stageName, '각뿔 역추론', `모서리가 ${b.n * 2}개인 각뿔은 [  ]입니다.`, b.pyramid);
  });
}

export function generateUnit_6_1_2_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 6) {
    return reindexProblems([
      ...make612Target(1, 3, 5, '종합평가'),
      ...make612Target(2, 3, 5, '종합평가'),
      ...make612Target(3, 3, 5, '종합평가'),
    ]);
  }
  if (stepNo === 7) {
    return reindexProblems([
      ...make612Target(4, 4, 5, '종합평가'),
      ...make612Target(5, 5, 5, '종합평가'),
    ]);
  }
  if (stepNo === 9) {
    const combo = generateUniqueItems(1, idx => {
      const pairs = [
        { p: '오각기둥', pEdge: 15, y: '육각뿔', yEdge: 12 },
        { p: '육각기둥', pEdge: 18, y: '오각뿔', yEdge: 10 },
        { p: '사각기둥', pEdge: 12, y: '육각뿔', yEdge: 12 },
      ];
      const c = pairs[idx % pairs.length];
      return makeQuiz(
        idx + 1,
        5,
        '단원종합',
        '모서리 개수 합산',
        `${c.p}의 모서리 수와 ${c.y}의 모서리 수의 합은 [  ]개입니다.`,
        `${c.pEdge + c.yEdge}`
      );
    });
    return reindexProblems([
      ...make612Target(2, 4, 5, '단원종합'),
      ...make612Target(5, 4, 5, '단원종합'),
      ...combo,
    ]);
  }
  if (stepNo >= 8) {
    return reindexProblems([
      ...make612Target(1, 1, 5, '단원종합'),
      ...make612Target(2, 2, 5, '단원종합'),
      ...make612Target(3, 2, 5, '단원종합'),
      ...make612Target(4, 2, 5, '단원종합'),
      ...make612Target(5, 2, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const n = pick([3, 4, 5, 6, 7]);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '배수 계산 예열', n, '×', 3)
      : makeHorizOp(idx + 1, 2, '선수학습', '2배 계산 예열', n, '×', 2);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make612Target, stepNo)]);
}

/* ============================================================================
   6-2 3단원. 공간과 입체 (unit_6_2_3_step01..06, unitId: 6203)
   ============================================================================ */
export const UNIT_6_2_3_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_6_2_3_',
  6203,
  [
    { id: 1, title: '① 위에서 본 모양에 수 쓰기 (전체 개수)', shortLabel: '위에서 본 수 합계', example: '각 자리에 쌓인 개수를 더해 전체 개수 구하기' },
    { id: 2, title: '② 앞에서 본 모양의 높이 파악하기', shortLabel: '앞에서 본 모양', example: '각 세로줄(열)의 최댓값이 앞에서 보이는 높이' },
    { id: 3, title: '③ 옆에서 본 모양의 높이 파악하기', shortLabel: '옆에서 본 모양', example: '각 가로줄(행)의 최댓값이 옆에서 보이는 높이' },
    { id: 4, title: '④ 층별로 나타낸 모양으로 개수 구하기', shortLabel: '층별 모양 개수', example: '1층·2층·3층 쌓기나무 수 합산' },
    { id: 5, title: '⑤ 쌓기나무의 가장 많은 개수 · 가장 적은 개수', shortLabel: '최대·최소 개수', example: '위·앞·옆 모양으로 가능한 최대/최소 개수 추론' },
    { id: 6, title: '⑥ [종합] 3단원 공간과 입체 전체', shortLabel: '[종합] 공간과 입체', example: '위·앞·옆 모양 · 층별 개수 · 최대/최소 총정리' },
  ],
  '쌓기나무 기초(2-1), 직육면체 겨냥도(5-2), 직전 차시 누적 복습'
);

function make623Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    const g = [
      [randInt(1, 3), randInt(0, 3), randInt(1, 2)],
      [randInt(1, 2), randInt(1, 3), randInt(0, 2)],
    ];
    const total = g.flat().reduce((a, b) => a + b, 0);

    if (stepNo === 1) {
      return makeQuiz(idx + 1, stage, stageName, '위에서 본 모양 합계', '위에서 본 모양에 쌓기나무의 개수를 적었습니다. 쌓기나무는 모두 몇 개일까요?', `${total}개`, {
        acceptedAnswers: [`${total}`, `${total}개`],
        mathVisual: { kind: 'cube-grid-top', grid: g, showFrontArrow: true },
      });
    }
    if (stepNo === 2) {
      const colMax = [0, 1, 2].map(c => Math.max(g[0][c], g[1][c]));
      const visibleFront = colMax.reduce((a, b) => a + b, 0);
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '앞에서 본 정사각형 수', '이 쌓기나무를 앞에서 보았을 때 보이는 정사각형 면은 모두 몇 개일까요?', `${visibleFront}개`, {
            acceptedAnswers: [`${visibleFront}`, `${visibleFront}개`],
            mathVisual: { kind: 'cube-grid-top', grid: g, showFrontArrow: true },
          })
        : makeQuiz(idx + 1, stage, stageName, '앞에서 본 최대 층수', '이 쌓기나무를 앞에서 보았을 때 가운데 줄의 높이는 몇 층일까요?', `${colMax[1]}층`, {
            acceptedAnswers: [`${colMax[1]}`, `${colMax[1]}층`],
            mathVisual: { kind: 'cube-grid-top', grid: g, showFrontArrow: true },
          });
    }
    if (stepNo === 3) {
      const rowMax = g.map(r => Math.max(...r));
      const visibleSide = rowMax.reduce((a, b) => a + b, 0);
      return makeQuiz(idx + 1, stage, stageName, '옆에서 본 모양', '이 쌓기나무를 오른쪽 옆에서 보았을 때 보이는 정사각형 면은 모두 몇 개일까요?', `${visibleSide}개`, {
        acceptedAnswers: [`${visibleSide}`, `${visibleSide}개`],
        mathVisual: { kind: 'cube-grid-top', grid: g, showFrontArrow: true },
      });
    }
    if (stepNo === 4) {
      const f1 = g.flat().filter(v => v >= 1).length;
      const f2 = g.flat().filter(v => v >= 2).length;
      const f3 = g.flat().filter(v => v >= 3).length;
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '층별 합산', `쌓기나무가 1층에 ${f1}개, 2층에 ${f2}개, 3층에 ${f3}개 놓여 있습니다. 쌓기나무는 모두 몇 개일까요?`, `${f1 + f2 + f3}개`, {
            acceptedAnswers: [`${f1 + f2 + f3}`, `${f1 + f2 + f3}개`],
          })
        : makeQuiz(idx + 1, stage, stageName, '2층 이상 개수', '위에서 본 모양을 보고 2층에 놓인 쌓기나무는 모두 몇 개인지 구하세요.', `${f2}개`, {
            acceptedAnswers: [`${f2}`, `${f2}개`],
            mathVisual: { kind: 'cube-grid-top', grid: g, showFrontArrow: true },
          });
    }
    // stepNo === 5: 최대/최소 추론
    const a = randInt(2, 4);
    const b = randInt(1, 3);
    const askMax = idx % 2 === 0;
    // 2x2 grid (all 4 cells >= 1) with front heights [a, b]: max = 2a + 2b, min = (a + 1) + (b + 1) = a + b + 2
    const maxCount = a * 2 + b * 2;
    const minCount = a + b + 2;
    return makeQuiz(
      idx + 1,
      stage,
      stageName,
      askMax ? '최대 쌓기나무 개수' : '최소 쌓기나무 개수',
      `2×2 바닥 4칸에 모두 쌓기나무가 놓여 있고, 앞에서 본 높이가 왼쪽 ${a}층·오른쪽 ${b}층일 때 가능한 전체 쌓기나무의 가장 ${askMax ? '많은' : '적은'} 개수는 몇 개일까요?`,
      `${askMax ? maxCount : minCount}개`,
      { acceptedAnswers: [`${askMax ? maxCount : minCount}`, `${askMax ? maxCount : minCount}개`] }
    );
  });
}

export function generateUnit_6_2_3_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo >= 6) {
    // 1~2열(1,2,4,5,7,8번): 위에서 본 모양 합계 / 3열(3,6,9번): 앞에서 본 모양
    const topItems = make623Target(1, 6, 5, '단원종합');
    const frontItems = make623Target(2, 3, 5, '단원종합');
    return reindexProblems([
      topItems[0], topItems[3], frontItems[0],
      topItems[1], topItems[4], frontItems[1],
      topItems[2], topItems[5], frontItems[2],
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = randInt(2, 6);
    const b = randInt(2, 6);
    const c = randInt(2, 5);
    return idx < 2
      ? makeQuiz(idx + 1, 1, '선수학습', '세 수 덧셈 예열', `${a} + ${b} + ${c} =`, `${a + b + c}`)
      : makeHorizOp(idx + 1, 2, '선수학습', '직육면체 부피 예열', a * b, '×', c);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make623Target, stepNo)]);
}

/* ============================================================================
   6-2 6단원. 원기둥, 원뿔, 구 (unit_6_2_6_step01..06, unitId: 6206)
   ============================================================================ */
export const UNIT_6_2_6_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_6_2_6_',
  6206,
  [
    { id: 1, title: '① 원기둥의 구성요소 (밑면·옆면·높이)', shortLabel: '원기둥 구성요소', example: '서로 평행하고 합동인 원 2개, 옆면은 굽은 면' },
    { id: 2, title: '② 원기둥의 전개도 (옆면의 가로·세로)', shortLabel: '원기둥 전개도', example: '옆면 가로 = 밑면의 원주, 세로 = 원기둥의 높이' },
    { id: 3, title: '③ 원뿔의 구성요소 (꼭짓점·모선·높이)', shortLabel: '원뿔 구성요소', example: '원뿔의 꼭짓점, 모선, 밑면 1개' },
    { id: 4, title: '④ 구의 구성요소 (구의 중심·반지름·지름)', shortLabel: '구의 구성요소', example: '어느 방향에서 보아도 원 모양' },
    { id: 5, title: '⑤ 회전체와 원기둥·원뿔·구 비교', shortLabel: '회전체와 비교', example: '직사각형 회전→원기둥, 직각삼각형→원뿔, 반원→구' },
    { id: 6, title: '⑥ [종합] 원기둥의 구성요소와 전개도', shortLabel: '[종합] 원기둥·전개도', example: '원기둥 밑면·옆면·높이 · 전개도 가로와 옆면 넓이' },
    { id: 7, title: '⑦ [종합] 원뿔 · 구 · 회전체 비교', shortLabel: '[종합] 원뿔·구·회전체', example: '원뿔 모선·높이 · 구의 반지름·지름 · 회전체 비교' },
    { id: 9, title: '⑧ [종합] 원기둥 전개도 계산', shortLabel: '[종합] 원기둥 전개도 계산', example: '옆면 가로 구하기(1열) + 옆면 넓이 구하기(2~3열)' },
    { id: 8, title: '⑨ [종합] 6단원 원기둥, 원뿔, 구 전체', shortLabel: '[종합] 원기둥·원뿔·구 전체', example: '원기둥 전개도 옆면 가로(1열) + 옆면 넓이(2~3열)' },
  ],
  '원주와 지름의 관계(6-2 5단원), 원의 반지름·지름, 직전 차시 누적 복습'
);

function make626Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      const r = randInt(3, 9);
      const h = randInt(6, 15);
      if (idx % 2 === 0) {
        return makeQuiz(idx + 1, stage, stageName, '원기둥 밑면 지름', `밑면의 반지름이 ${r} cm, 높이가 ${h} cm인 원기둥의 밑면 지름은 [  ] cm입니다.`, `${r * 2}`, {
          mathVisual: { kind: 'solid-3d', shape: 'cylinder', labels: { r: `${r} cm`, h: `${h} cm` } },
        });
      }
      const cylQs = [
        { q: '원기둥에서 서로 평행하고 합동인 두 원 모양의 면을 [  ]이라고 합니다.', ans: '밑면', choices: ['밑면', '옆면', '모선'] },
        { q: '원기둥에서 두 밑면과 만나는 굽은 면을 [  ]이라고 합니다.', ans: '옆면', choices: ['밑면', '옆면', '모선'] },
        { q: '원기둥에서 두 밑면에 수직인 선분의 길이를 원기둥의 [  ]라고 합니다.', ans: '높이', choices: ['높이', '지름', '반지름'] },
      ];
      const cq = cylQs[Math.floor(idx / 2) % cylQs.length];
      return makeQuiz(idx + 1, stage, stageName, '원기둥 특징', cq.q, cq.ans, {
        choiceItems: cq.choices,
        mathVisual: { kind: 'solid-3d', shape: 'cylinder' },
      });
    }
    if (stepNo === 2) {
      const r = randInt(2, 7);
      const h = randInt(5, 12);
      const width = r * 2 * 3; // 원주율 3 적용 깔끔한 정수 계산
      return idx % 2 === 0
        ? makeQuiz(
            idx + 1,
            stage,
            stageName,
            '원기둥 전개도 옆면 가로',
            `전개도 옆면의 가로 길이는? (원주율: 3)`,
            `${width} cm`,
            {
              displayStr: `반지름 ${r} cm, 높이 ${h} cm 원기둥 옆면 가로`,
              acceptedAnswers: [`${width}`, `${width}cm`, `${width} cm`],
              mathVisual: {
                kind: 'solid-3d',
                shape: 'cylinder',
                enlarged: true,
                labels: { r: `${r} cm`, h: `${h} cm` },
              },
            }
          )
        : makeQuiz(
            idx + 1,
            stage,
            stageName,
            '원기둥 전개도 옆면 넓이',
            `전개도 옆면의 넓이는? (원주율: 3)`,
            `${width * h} cm²`,
            {
              displayStr: `지름 ${r * 2} cm, 높이 ${h} cm 원기둥 옆면 넓이`,
              acceptedAnswers: [`${width * h}`, `${width * h}cm²`, `${width * h} cm²`],
              mathVisual: {
                kind: 'solid-3d',
                shape: 'cylinder',
                enlarged: true,
                labels: { dia: `${r * 2} cm`, h: `${h} cm` },
              },
            }
          );
    }
    if (stepNo === 3) {
      const r = randInt(3, 8);
      const h = randInt(4, 10);
      const slant = h + 2;
      if (idx % 2 === 0) {
        const coneQs = [
          { q: '원뿔의 꼭짓점과 밑면인 원의 둘레의 한 점을 이은 선분을 [  ]이라고 합니다.', ans: '모선', choices: ['모선', '높이', '지름'] },
          { q: '원뿔의 꼭짓점에서 밑면에 수직인 선분의 길이를 원뿔의 [  ]라고 합니다.', ans: '높이', choices: ['높이', '모선', '반지름'] },
          { q: '원뿔에서 평평한 원 모양의 밑면은 [  ]개입니다.', ans: '1', choices: ['1', '2', '3'] },
        ];
        const cq = coneQs[Math.floor(idx / 2) % coneQs.length];
        return makeQuiz(idx + 1, stage, stageName, '원뿔 구성요소', cq.q, cq.ans, {
          choiceItems: cq.choices,
          mathVisual: { kind: 'solid-3d', shape: 'cone', labels: { h: `${h} cm`, slant: `${slant} cm`, r: `${r} cm` } },
        });
      }
      return makeQuiz(idx + 1, stage, stageName, '원뿔 앞면 삼각형', `밑면의 반지름이 ${r} cm인 원뿔을 앞에서 본 이등변삼각형의 밑변의 길이는 [  ] cm입니다.`, `${r * 2}`, {
        mathVisual: { kind: 'solid-3d', shape: 'cone', labels: { r: `${r} cm`, h: `${h} cm` } },
      });
    }
    if (stepNo === 4) {
      const r = randInt(4, 12);
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '구의 지름', `반지름이 ${r} cm인 구의 지름은 [  ] cm입니다.`, `${r * 2}`, {
            mathVisual: { kind: 'solid-3d', shape: 'sphere', labels: { r: `${r} cm` } },
          })
        : makeQuiz(idx + 1, stage, stageName, '구의 반지름', `지름이 ${r * 2} cm인 구의 반지름은 [  ] cm입니다.`, `${r}`, {
            mathVisual: { kind: 'solid-3d', shape: 'sphere', labels: { dia: `${r * 2} cm` } },
          });
    }
    // stepNo === 5: 회전체 & 비교
    const qs = [
      { q: '직사각형 모양의 종이를 한 변을 축으로 1바퀴 돌려서 만든 입체도형은 [  ]입니다.', ans: '원기둥', choices: ['원기둥', '원뿔', '구'] },
      { q: '직각삼각형 모양의 종이를 직각을 낀 한 변을 축으로 1바퀴 돌려서 만든 입체도형은 [  ]입니다.', ans: '원뿔', choices: ['원기둥', '원뿔', '구'] },
      { q: '반원 모양의 종이를 지름을 축으로 1바퀴 돌려서 만든 입체도형은 [  ]입니다.', ans: '구', choices: ['원기둥', '원뿔', '구'] },
      { q: '원기둥, 원뿔, 구 중 위·앞·옆 어느 방향에서 보아도 모양이 모두 원으로 같은 입체도형은 [  ]입니다.', ans: '구', choices: ['원기둥', '원뿔', '구'] },
    ];
    const c = qs[idx % qs.length];
    return makeQuiz(idx + 1, stage, stageName, '회전체와 비교', c.q, c.ans, { choiceItems: c.choices });
  });
}

export function generateUnit_6_2_6_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  const arrangeCols = (c1: Problem[], c2: Problem[], c3: Problem[]) =>
    reindexProblems([c1[0], c2[0], c3[0], c1[1], c2[1], c3[1], c1[2], c2[2], c3[2]]);

  // ⑥ [종합] 원기둥의 구성요소(1열) + 원기둥의 전개도(2~3열)
  if (stepNo === 6) {
    const compItems = make626Target(1, 3, 5, '종합평가');
    const netItems = make626Target(2, 6, 5, '종합평가');
    return arrangeCols(compItems, netItems.slice(0, 3), netItems.slice(3, 6));
  }
  // ⑦ [종합] 원뿔·구 구성요소(1~2열) + 회전체 비교(3열)
  if (stepNo === 7) {
    return arrangeCols(
      make626Target(3, 3, 5, '종합평가'),
      make626Target(4, 3, 5, '종합평가'),
      make626Target(5, 3, 5, '종합평가')
    );
  }
  // ⑧·⑨ [종합] 원기둥 전개도 계산 (2유형 압축):
  // - 1열(1·4·7번): 전개도 옆면의 가로 길이 구하기(cm)
  // - 2·3열(2·3·5·6·8·9번): 전개도 옆면의 넓이 구하기(cm²)
  // - 9문항 전체에 확대 원기둥 SVG + 반지름(또는 지름)·높이 라벨 필수 배치
  if (stepNo === 9 || stepNo >= 8) {
    const usedPairs = new Set<string>();
    const pairs: Problem[] = [];
    for (let idx = 0; idx < 9; idx++) {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      let r = randInt(2, 8);
      let h = randInt(4, 12);
      for (let attempt = 0; attempt < 40; attempt++) {
        r = randInt(2, 8);
        h = randInt(4, 12);
        const key = `${r}-${h}`;
        if (!usedPairs.has(key)) {
          usedPairs.add(key);
          break;
        }
      }
      const d = r * 2;
      const width = d * 3;
      // 1번(예시풀이)은 반지름으로 고정하고, 나머지는 반지름/지름을 균형 있게 배치
      const useDia = idx === 0 ? false : (row + col) % 2 === 1;
      const labels = useDia
        ? { dia: `${d} cm`, h: `${h} cm` }
        : { r: `${r} cm`, h: `${h} cm` };
      const dimDesc = useDia ? `지름 ${d} cm` : `반지름 ${r} cm`;

      if (col === 0) {
        pairs.push(
          makeQuiz(
            idx + 1,
            5,
            '단원종합',
            '전개도 옆면 가로(원주)',
            '전개도 옆면의 가로 길이는? (원주율: 3)',
            `${width} cm`,
            {
              displayStr: `${dimDesc}, 높이 ${h} cm 원기둥 옆면 가로`,
              acceptedAnswers: [`${width}`, `${width}cm`, `${width} cm`],
              mathVisual: {
                kind: 'solid-3d',
                shape: 'cylinder',
                enlarged: true,
                labels,
              },
            }
          )
        );
      } else {
        const area = width * h;
        pairs.push(
          makeQuiz(
            idx + 1,
            5,
            '단원종합',
            '전개도 옆면 넓이',
            '전개도 옆면의 넓이는? (원주율: 3)',
            `${area} cm²`,
            {
              displayStr: `${dimDesc}, 높이 ${h} cm 원기둥 옆면 넓이`,
              acceptedAnswers: [`${area}`, `${area}cm²`, `${area} cm²`],
              mathVisual: {
                kind: 'solid-3d',
                shape: 'cylinder',
                enlarged: true,
                labels,
              },
            }
          )
        );
      }
    }
    return reindexProblems(pairs);
  }
  const prereq = generateUniqueItems(4, idx => {
    const r = randInt(3, 12);
    return idx < 2
      ? makeQuiz(idx + 1, 1, '선수학습', '원주 예열 (원주율 3)', `지름이 ${r * 2} cm인 원의 원주는 [  ] cm입니다. (원주율: 3)`, `${r * 6}`)
      : makeHorizOp(idx + 1, 2, '선수학습', '원의 지름·반지름', r, '×', 2);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make626Target, stepNo)]);
}
