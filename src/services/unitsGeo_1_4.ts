/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, ProblemStage, TargetAnalysis } from '../types/math';
import { eulReul } from '../utils/koreanJosa';
import {
  buildTargetSteps,
  generateUniqueItems,
  makeHorizOp,
  makeQuiz,
  parseStepNo,
  pick,
  randInt,
  reindexProblems,
  shuffle,
  splitReviewAndTarget,
} from './unitBuilderShared';

/* ============================================================================
   1-1 2단원. 여러 가지 모양 (unit_1_1_2_step01..05, unitId: 1102)
   ============================================================================ */
export const UNIT_1_1_2_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_1_1_2_',
  1102,
  [
    { id: 1, title: '① 상자 모양(직육면체) 찾기', shortLabel: '상자 모양', example: '뾰족한 부분과 평평한 면이 있는 상자 모양' },
    { id: 2, title: '② 둥근기둥 모양(원기둥) 찾기', shortLabel: '둥근기둥 모양', example: '평평한 면도 있고 둥근 부분도 있는 모양' },
    { id: 3, title: '③ 공 모양(구) 찾기와 구르기 성질', shortLabel: '공 모양', example: '어느 쪽으로나 잘 굴러가는 공 모양' },
    { id: 4, title: '④ 세 가지 모양의 성질 비교와 개수 세기', shortLabel: '모양 성질 비교', example: '잘 쌓이는 모양, 잘 굴러가는 모양' },
    { id: 5, title: '⑤ [종합] 여러 가지 모양 전체', shortLabel: '[종합] 여러 가지 모양', example: '상자 · 둥근기둥 · 공 모양 구분 총정리' },
  ],
  '9까지의 수 세기, 주변 물건 모양 관찰, 직전 차시 누적 복습'
);

function make112Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  const galleryItems = [
    { label: '가', type: 'box' as const, name: '상자 모양' },
    { label: '나', type: 'cylinder' as const, name: '둥근기둥 모양' },
    { label: '다', type: 'sphere' as const, name: '공 모양' },
  ];

  return generateUniqueItems(count, idx => {
    const order = shuffle(galleryItems).map((it, i) => ({
      ...it,
      label: ['가', '나', '다'][i],
    }));

    if (stepNo === 1) {
      const boxItem = order.find(o => o.type === 'box')!;
      const boxVisualQs = [
        '그림에서 상자 모양은 어느 것일까요?',
        '그림에서 뾰족한 부분이 있는 상자 모양은 어느 것일까요?',
        '그림에서 평평한 면으로만 둘러싸인 모양은 어느 것일까요?',
      ];
      const boxRealQs = [
        { q: '다음 중 상자 모양과 같은 학용품에 O 하세요.', ans: '지우개', choices: ['지우개', '딱풀', '구슬'] },
        { q: '다음 중 상자 모양과 같은 물건에 O 하세요.', ans: '주사위', choices: ['주사위', '음료수 캔', '축구공'] },
        { q: '다음 중 위로 잘 쌓을 수 있는 상자 모양 물건에 O 하세요.', ans: '우유갑', choices: ['우유갑', '휴지심', '농구공'] },
        { q: '다음 중 뾰족한 부분이 있는 상자 모양 물건에 O 하세요.', ans: '필통', choices: ['필통', '종이컵', '탁구공'] },
      ];
      if (idx % 2 === 0) {
        return makeQuiz(idx + 1, stage, stageName, '상자 모양 찾기', boxVisualQs[Math.floor(idx / 2) % boxVisualQs.length], boxItem.label, {
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: order },
        });
      }
      const r = boxRealQs[Math.floor(idx / 2) % boxRealQs.length];
      return makeQuiz(idx + 1, stage, stageName, '실생활 상자 모양', r.q, r.ans, { choiceItems: shuffle(r.choices) });
    }
    if (stepNo === 2) {
      const cyl = order.find(o => o.type === 'cylinder')!;
      const cylVisualQs = [
        '그림에서 둥근기둥 모양은 어느 것일까요?',
        '그림에서 평평한 면과 둥근 부분이 모두 있는 모양은 어느 것일까요?',
      ];
      const cylRealQs = [
        { q: '다음 중 둥근기둥 모양과 같은 물건에 O 하세요.', ans: '딱풀', choices: ['지우개', '딱풀', '구슬'] },
        { q: '다음 중 눕히면 잘 굴러가는 둥근기둥 모양 물건에 O 하세요.', ans: '음료수 캔', choices: ['주사위', '음료수 캔', '축구공'] },
        { q: '다음 중 둥근기둥 모양과 닮은 생활용품에 O 하세요.', ans: '휴지심', choices: ['우유갑', '휴지심', '농구공'] },
        { q: '다음 중 세워 쌓을 수 있는 둥근기둥 모양 물건에 O 하세요.', ans: '종이컵', choices: ['필통', '종이컵', '탁구공'] },
      ];
      if (idx % 2 === 0) {
        return makeQuiz(idx + 1, stage, stageName, '둥근기둥 모양 찾기', cylVisualQs[Math.floor(idx / 2) % cylVisualQs.length], cyl.label, {
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: order },
        });
      }
      const r = cylRealQs[Math.floor(idx / 2) % cylRealQs.length];
      return makeQuiz(idx + 1, stage, stageName, '실생활 둥근기둥 모양', r.q, r.ans, { choiceItems: shuffle(r.choices) });
    }
    if (stepNo === 3) {
      const sph = order.find(o => o.type === 'sphere')!;
      const sphVisualQs = [
        '그림에서 어느 쪽으로나 잘 굴러가는 공 모양은 어느 것일까요?',
        '그림에서 평평한 면이 하나도 없는 공 모양은 어느 것일까요?',
      ];
      const sphRealQs = [
        { q: '다음 중 공 모양과 같은 물건에 O 하세요.', ans: '축구공', choices: ['주사위', '음료수 캔', '축구공'] },
        { q: '다음 중 어느 쪽으로나 잘 굴러가는 공 모양 물건에 O 하세요.', ans: '구슬', choices: ['지우개', '딱풀', '구슬'] },
        { q: '다음 중 공 모양과 같은 운동 기구에 O 하세요.', ans: '농구공', choices: ['우유갑', '휴지심', '농구공'] },
        { q: '다음 중 뾰족한 곳이 없는 공 모양 물건에 O 하세요.', ans: '탁구공', choices: ['필통', '종이컵', '탁구공'] },
      ];
      if (idx % 2 === 0) {
        return makeQuiz(idx + 1, stage, stageName, '공 모양 찾기', sphVisualQs[Math.floor(idx / 2) % sphVisualQs.length], sph.label, {
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: order },
        });
      }
      const r = sphRealQs[Math.floor(idx / 2) % sphRealQs.length];
      return makeQuiz(idx + 1, stage, stageName, '실생활 공 모양', r.q, r.ans, { choiceItems: shuffle(r.choices) });
    }
    // stepNo === 4: 성질 비교
    const prompts = [
      { q: '뾰족한 부분이 있고 평평한 면으로만 둘러싸여 잘 쌓을 수 있는 모양은 어느 것일까요?', ans: order.find(o => o.type === 'box')!.label },
      { q: '평평한 부분과 둥근 부분이 모두 있어서 눕히면 잘 굴러가는 모양은 어느 것일까요?', ans: order.find(o => o.type === 'cylinder')!.label },
      { q: '평평한 부분이 하나도 없어서 위로 쌓기 어려운 모양은 어느 것일까요?', ans: order.find(o => o.type === 'sphere')!.label },
      { q: '둥근 부분이 있어서 굴릴 수 있는 모양을 모두 찾으세요.', ans: order.filter(o => o.type !== 'box').map(o => o.label).join(', ') },
    ];
    const p = prompts[idx % prompts.length];
    return makeQuiz(idx + 1, stage, stageName, '입체 모양 성질', p.q, p.ans, {
      mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: order },
    });
  });
}

export function generateUnit_1_1_2_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo >= 5) {
    return reindexProblems([
      ...make112Target(1, 2, 5, '단원종합'),
      ...make112Target(2, 2, 5, '단원종합'),
      ...make112Target(3, 2, 5, '단원종합'),
      ...make112Target(4, 3, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const n = randInt(2, 8);
    return idx < 2
      ? makeQuiz(idx + 1, 1, '선수학습', '수 세기 복습', '점을 세어 숫자로 쓰세요.', `${n}`, {
          mathVisual: { kind: 'ten-frame', total: n },
        })
      : makeQuiz(idx + 1, 2, '선수학습', '크기 비교 복습', `${n}  ○  ${n === 8 ? 5 : n + 1}`, n === 8 ? '>' : '<');
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make112Target, stepNo)]);
}

/* ============================================================================
   1-2 3단원. 여러 가지 모양 (unit_1_2_3_step01..05, unitId: 1203)
   ============================================================================ */
export const UNIT_1_2_3_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_1_2_3_',
  1203,
  [
    { id: 1, title: '① 네모(□) 모양 찾기', shortLabel: '네모 모양', example: '곧은 선 4개, 뾰족한 곳 4개 → 네모' },
    { id: 2, title: '② 세모(△) 모양 찾기', shortLabel: '세모 모양', example: '곧은 선 3개, 뾰족한 곳 3개 → 세모' },
    { id: 3, title: '③ 동그라미(○) 모양 찾기', shortLabel: '동그라미 모양', example: '굽은 선으로 둘러싸인 동그라미' },
    { id: 4, title: '④ 평면 모양의 특징 비교와 분류', shortLabel: '평면 모양 비교', example: '곧은 선·굽은 선 구분, 모양 개수 세기' },
    { id: 5, title: '⑤ [종합] 여러 가지 모양 전체', shortLabel: '[종합] 여러 가지 모양', example: '네모 · 세모 · 동그라미 구분 총정리' },
  ],
  '입체 모양(1-1), 두 자리 덧셈·뺄셈 기초, 직전 차시 누적 복습'
);

function make123Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  const baseShapes = [
    { label: '가', type: 'square' as const, name: '네모' },
    { label: '나', type: 'triangle' as const, name: '세모' },
    { label: '다', type: 'circle' as const, name: '동그라미' },
    { label: '라', type: 'rect' as const, name: '네모' },
  ];

  return generateUniqueItems(count, idx => {
    const order = shuffle(baseShapes).map((s, i) => ({ ...s, label: ['가', '나', '다', '라'][i] }));
    if (stepNo === 1) {
      const sqs = order.filter(s => s.name === '네모').map(s => s.label);
      const textQs = [
        { q: '네모 모양은 곧은 선이 [  ]개, 뾰족한 곳이 [  ]개입니다.', ans: '4, 4' },
        { q: '상자 모양의 평평한 면을 본뜨면 어떤 모양이 나올까요?', ans: '네모', choices: ['네모', '세모', '동그라미'] },
        { q: '다음 중 네모 모양과 같은 물건에 O 하세요.', ans: '칠판', choices: ['칠판', '동전', '삼각자'] },
        { q: '곧은 선 4개로 둘러싸여 있고 뾰족한 곳이 4개인 모양은 [  ]입니다.', ans: '네모', choices: ['네모', '세모', '동그라미'] },
      ];
      if (idx % 2 === 0) {
        const visualPrompts = [
          '그림에서 네모 모양을 모두 찾아 쓰세요.',
          '그림에서 곧은 선이 4개인 네모 모양을 모두 찾아 쓰세요.',
          '그림에서 뾰족한 곳이 4개인 모양을 모두 찾아 쓰세요.',
        ];
        return makeQuiz(idx + 1, stage, stageName, '네모 모양 찾기', visualPrompts[Math.floor(idx / 2) % visualPrompts.length], sqs.join(', '), {
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: order },
        });
      }
      const t = textQs[Math.floor(idx / 2) % textQs.length];
      return makeQuiz(idx + 1, stage, stageName, '네모 특징', t.q, t.ans, { choiceItems: t.choices });
    }
    if (stepNo === 2) {
      const tri = order.find(s => s.name === '세모')!;
      const textQs = [
        { q: '세모 모양은 곧은 선이 [  ]개, 뾰족한 곳이 [  ]개입니다.', ans: '3, 3' },
        { q: '다음 중 세모 모양과 같은 물건에 O 하세요.', ans: '삼각자', choices: ['삼각자', '교과서', '시계'] },
        { q: '곧은 선 3개로 둘러싸인 모양은 [  ]입니다.', ans: '세모', choices: ['네모', '세모', '동그라미'] },
      ];
      if (idx % 2 === 0) {
        const vQs = ['그림에서 세모 모양은 어느 것일까요?', '그림에서 뾰족한 곳이 3개인 모양은 어느 것일까요?'];
        return makeQuiz(idx + 1, stage, stageName, '세모 모양 찾기', vQs[Math.floor(idx / 2) % vQs.length], tri.label, {
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: order },
        });
      }
      const t = textQs[Math.floor(idx / 2) % textQs.length];
      return makeQuiz(idx + 1, stage, stageName, '세모 특징', t.q, t.ans, { choiceItems: t.choices });
    }
    if (stepNo === 3) {
      const cir = order.find(s => s.name === '동그라미')!;
      const textQs = [
        { q: '둥근기둥 모양의 평평한 면을 본뜨면 어떤 모양이 나올까요?', ans: '동그라미', choices: ['네모', '세모', '동그라미'] },
        { q: '다음 중 동그라미 모양과 같은 물건에 O 하세요.', ans: '동전', choices: ['동전', '공책', '옷걸이'] },
        { q: '곧은 선이 없고 둥근 선으로만 이루어진 모양은 [  ]입니다.', ans: '동그라미', choices: ['네모', '세모', '동그라미'] },
      ];
      if (idx % 2 === 0) {
        const vQs = [
          '그림에서 뾰족한 곳이 없는 동그라미 모양은 어느 것일까요?',
          '그림에서 둥근 선으로 둘러싸인 모양은 어느 것일까요?',
        ];
        return makeQuiz(idx + 1, stage, stageName, '동그라미 모양 찾기', vQs[Math.floor(idx / 2) % vQs.length], cir.label, {
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: order },
        });
      }
      const t = textQs[Math.floor(idx / 2) % textQs.length];
      return makeQuiz(idx + 1, stage, stageName, '동그라미 특징', t.q, t.ans, { choiceItems: t.choices });
    }
    // stepNo === 4: 평면 모양 특징 비교
    const prompts = [
      { q: '곧은 선으로만 둘러싸인 모양은 모두 몇 개일까요?', ans: '3개', acc: ['3', '3개'] },
      { q: '뾰족한 곳이 3개인 모양은 어느 것일까요?', ans: order.find(s => s.name === '세모')!.label, acc: [order.find(s => s.name === '세모')!.label] },
      { q: '굽은 선으로 둘러싸인 모양은 어느 것일까요?', ans: order.find(s => s.name === '동그라미')!.label, acc: [order.find(s => s.name === '동그라미')!.label] },
      { q: '상자 모양의 평평한 면을 본떠서 그릴 수 있는 모양을 모두 찾으세요.', ans: order.filter(s => s.name === '네모').map(s => s.label).join(', '), acc: [order.filter(s => s.name === '네모').map(s => s.label).join(', ')] },
    ];
    const p = prompts[idx % prompts.length];
    return makeQuiz(idx + 1, stage, stageName, '평면 모양 비교', p.q, p.ans, {
      acceptedAnswers: p.acc,
      mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: order },
    });
  });
}

export function generateUnit_1_2_3_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo >= 5) {
    return reindexProblems([
      ...make123Target(1, 2, 5, '단원종합'),
      ...make123Target(2, 2, 5, '단원종합'),
      ...make123Target(3, 2, 5, '단원종합'),
      ...make123Target(4, 3, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = randInt(11, 35);
    const b = randInt(2, 8);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '두 자리 덧셈', a, '+', b)
      : makeHorizOp(idx + 1, 2, '선수학습', '두 자리 뺄셈', a + 10, '-', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make123Target, stepNo)]);
}

/* ============================================================================
   2-1 2단원. 여러 가지 도형 (unit_2_1_2_step01..06, unitId: 2102)
   ============================================================================ */
export const UNIT_2_1_2_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_2_1_2_',
  2102,
  [
    { id: 1, title: '① 원 알아보기', shortLabel: '원', example: '어느 방향에서 보아도 똑같이 동그란 도형' },
    { id: 2, title: '② 삼각형과 변·꼭짓점', shortLabel: '삼각형', example: '변 3개, 꼭짓점 3개' },
    { id: 3, title: '③ 사각형과 변·꼭짓점', shortLabel: '사각형', example: '변 4개, 꼭짓점 4개' },
    { id: 4, title: '④ 오각형과 육각형 알아보기', shortLabel: '오각형·육각형', example: '변 5개→오각형, 변 6개→육각형' },
    { id: 5, title: '⑤ 쌓기나무 개수 세기', shortLabel: '쌓기나무', example: '위에서 본 모양에 적힌 수로 전체 개수 구하기' },
    { id: 6, title: '⑥ [종합] 여러 가지 도형 전체', shortLabel: '[종합] 여러 가지 도형', example: '원 · 삼각형 · 사각형 · 오각형 · 육각형 · 쌓기나무' },
  ],
  '네모·세모·동그라미(1-2), 세 자리 수 덧뺄셈 기초, 직전 차시 누적 복습'
);

function make212Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  const shapesPool = [
    { label: '가', type: 'circle' as const, name: '원', sides: 0 },
    { label: '나', type: 'triangle' as const, name: '삼각형', sides: 3 },
    { label: '다', type: 'square' as const, name: '사각형', sides: 4 },
    { label: '라', type: 'pentagon' as const, name: '오각형', sides: 5 },
    { label: '마', type: 'hexagon' as const, name: '육각형', sides: 6 },
  ];

  return generateUniqueItems(count, idx => {
    const order = shuffle(shapesPool).slice(0, 4).map((s, i) => ({ ...s, label: ['가', '나', '다', '라'][i] }));
    if (stepNo === 1) {
      const withCircle = order.some(o => o.type === 'circle')
        ? order
        : [{ ...shapesPool[0], label: '가' }, ...order.slice(1)];
      const c = withCircle.find(o => o.type === 'circle')!;
      const textQs = [
        { q: '원은 곧은 선이 없고 [  ] 선으로 둘러싸인 도형입니다.', ans: '굽은', choices: ['곧은', '굽은', '뾰족한'] },
        { q: '어느 방향에서 보아도 똑같이 동그랗고 뾰족한 곳이 없는 도형은 [  ]입니다.', ans: '원', choices: ['원', '삼각형', '사각형'] },
        { q: '원의 꼭짓점은 모두 [  ]개입니다.', ans: '0' },
        { q: '크고 작은 원을 그릴 때에는 변이 없는 [  ] 선으로 이어 그립니다.', ans: '굽은', choices: ['곧은', '굽은'] },
      ];
      if (idx % 2 === 0) {
        const vQs = [
          '다음 도형 중 원은 어느 것일까요?',
          '다음 도형 중 곧은 선이 하나도 없는 원은 어느 것일까요?',
          '다음 도형 중 뾰족한 꼭짓점이 없는 도형은 어느 것일까요?',
        ];
        return makeQuiz(idx + 1, stage, stageName, '원 찾기', vQs[Math.floor(idx / 2) % vQs.length], c.label, {
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: withCircle },
        });
      }
      const t = textQs[Math.floor(idx / 2) % textQs.length];
      return makeQuiz(idx + 1, stage, stageName, '원의 특징', t.q, t.ans, { choiceItems: t.choices });
    }
    if (stepNo === 2) {
      const n = randInt(2, 6);
      if (idx % 3 === 0) {
        return makeQuiz(idx + 1, stage, stageName, '삼각형 변 세기', `삼각형 ${n}개의 변은 모두 몇 개일까요?`, `${n * 3}개`, {
          acceptedAnswers: [`${n * 3}`, `${n * 3}개`],
          mathVisual: { kind: 'shape-2d-set', variant: 'regular-polygon', polySides: 3 },
        });
      }
      if (idx % 3 === 1) {
        return makeQuiz(idx + 1, stage, stageName, '삼각형 꼭짓점 세기', `삼각형 ${n}개의 꼭짓점은 모두 몇 개일까요?`, `${n * 3}개`, {
          acceptedAnswers: [`${n * 3}`, `${n * 3}개`],
        });
      }
      const triQs = [
        { q: '삼각형은 변이 [  ]개, 꼭짓점이 [  ]개입니다.', ans: '3, 3' },
        { q: '곧은 선 3개로 둘러싸인 도형은 [  ]입니다.', ans: '삼각형' },
      ];
      const t = triQs[Math.floor(idx / 3) % triQs.length];
      return makeQuiz(idx + 1, stage, stageName, '삼각형 구성', t.q, t.ans);
    }
    if (stepNo === 3) {
      const n = randInt(2, 6);
      if (idx % 3 === 0) {
        return makeQuiz(idx + 1, stage, stageName, '사각형 꼭짓점 세기', `사각형 ${n}개의 꼭짓점은 모두 몇 개일까요?`, `${n * 4}개`, {
          acceptedAnswers: [`${n * 4}`, `${n * 4}개`],
          mathVisual: { kind: 'shape-2d-set', variant: 'regular-polygon', polySides: 4 },
        });
      }
      if (idx % 3 === 1) {
        return makeQuiz(idx + 1, stage, stageName, '사각형 변 세기', `사각형 ${n}개의 변은 모두 몇 개일까요?`, `${n * 4}개`, {
          acceptedAnswers: [`${n * 4}`, `${n * 4}개`],
        });
      }
      const sqQs = [
        { q: '변이 4개이고 꼭짓점이 4개인 도형은 [  ]입니다.', ans: '사각형' },
        { q: '사각형의 변의 수와 꼭짓점의 수의 합은 [  ]입니다.', ans: '8' },
      ];
      const t = sqQs[Math.floor(idx / 3) % sqQs.length];
      return makeQuiz(idx + 1, stage, stageName, '사각형 구성', t.q, t.ans);
    }
    if (stepNo === 4) {
      const isHex = idx % 2 === 1;
      const sides = isHex ? 6 : 5;
      const name = isHex ? '육각형' : '오각형';
      return idx % 3 === 0
        ? makeQuiz(idx + 1, stage, stageName, '다각형 이름', '다음 도형의 이름을 쓰세요.', name, {
            mathVisual: { kind: 'shape-2d-set', variant: 'regular-polygon', polySides: sides as 5 | 6 },
          })
        : makeQuiz(idx + 1, stage, stageName, '변과 꼭짓점 합', `${name}의 변의 수와 꼭짓점의 수의 합은 [  ]입니다.`, `${sides * 2}`);
    }
    // stepNo === 5: 쌓기나무 개수 세기
    const g = [
      [randInt(1, 3), randInt(0, 2)],
      [randInt(1, 2), randInt(1, 3)],
    ];
    const total = g.flat().reduce((a, b) => a + b, 0);
    return makeQuiz(idx + 1, stage, stageName, '쌓기나무 개수', '위에서 본 모양에 쌓기나무의 개수를 적었습니다. 쌓기나무는 모두 몇 개일까요?', `${total}개`, {
      acceptedAnswers: [`${total}`, `${total}개`],
      mathVisual: { kind: 'cube-grid-top', grid: g, showFrontArrow: true },
    });
  });
}

export function generateUnit_2_1_2_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo >= 6) {
    return reindexProblems([
      ...make212Target(1, 1, 5, '단원종합'),
      ...make212Target(2, 2, 5, '단원종합'),
      ...make212Target(3, 2, 5, '단원종합'),
      ...make212Target(4, 2, 5, '단원종합'),
      ...make212Target(5, 2, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = randInt(15, 55);
    const b = randInt(12, 34);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '두 자리 덧셈', a, '+', b)
      : makeHorizOp(idx + 1, 2, '선수학습', '두 자리 뺄셈', a + 20, '-', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make212Target, stepNo)]);
}

/* ============================================================================
   4-1 4단원. 평면도형의 이동 (unit_4_1_4_step01..06, unitId: 4104)
   ============================================================================ */
export const UNIT_4_1_4_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_4_1_4_',
  4104,
  [
    { id: 1, title: '① 평면도형 밀기 (위·아래·왼쪽·오른쪽)', shortLabel: '도형 밀기', example: '밀어도 도형의 모양과 방향은 변하지 않음' },
    { id: 2, title: '② 평면도형 뒤집기 (좌우·상하)', shortLabel: '도형 뒤집기', example: '오른쪽으로 뒤집으면 왼쪽과 오른쪽이 바뀜' },
    { id: 3, title: '③ 평면도형 돌리기 (90°·180°·270°)', shortLabel: '도형 돌리기', example: '시계 방향 90° = 반시계 방향 270°' },
    { id: 4, title: '④ 뒤집고 돌리기 (복합 이동)', shortLabel: '뒤집고 돌리기', example: '두 번 뒤집으면 처음 모양, 90°씩 4번 돌리면 제자리' },
    { id: 5, title: '⑤ 무늬 꾸미기와 이동 규칙 찾기', shortLabel: '무늬 꾸미기', example: '밀기·뒤집기·돌리기 규칙 판별' },
    { id: 6, title: '⑥ [종합] 평면도형의 이동 전체', shortLabel: '[종합] 평면도형의 이동', example: '밀기 · 뒤집기 · 돌리기 총정리' },
  ],
  '직각과 각도(90°·180°·270°·360°), 직전 차시 누적 복습'
);

function make414Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      const slideQs = [
        {
          q: '도형을 오른쪽으로 밀었을 때 변하는 것은 무엇일까요?',
          ans: '위치',
          choices: ['위치', '모양', '크기', '방향'],
          vis: true,
        },
        {
          q: '도형을 아래쪽으로 밀어도 변하지 않는 것을 모두 고르면 모양, 크기, [  ]입니다.',
          ans: '방향',
          choices: ['방향', '위치'],
          vis: false,
        },
        {
          q: '글자 「ㄱ」을 오른쪽으로 밀면 어떤 모양이 될까요?',
          ans: 'ㄱ',
          choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
          vis: false,
        },
        {
          q: '글자 「ㄴ」을 위쪽으로 4칸 밀면 어떤 모양이 될까요?',
          ans: 'ㄴ',
          choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
          vis: false,
        },
        {
          q: '도형을 왼쪽으로 3칸 밀었다가 오른쪽으로 3칸 밀면 처음 위치와 [  ].',
          ans: '같습니다',
          choices: ['같습니다', '다릅니다'],
          vis: true,
        },
        {
          q: '모양과 방향은 그대로 두고 자리만 옮기는 이동 방법은 [  ]입니다.',
          ans: '밀기',
          choices: ['밀기', '뒤집기', '돌리기'],
          vis: false,
        },
      ];
      const item = slideQs[idx % slideQs.length];
      return makeQuiz(idx + 1, stage, stageName, '도형 밀기', item.q, item.ans, {
        choiceItems: item.choices,
        mathVisual: item.vis
          ? { kind: 'shape-2d-set', variant: 'grid-transform', transformOp: 'slide-right' }
          : undefined,
      });
    }
    if (stepNo === 2) {
      const cases = [
        { q: '도형을 오른쪽으로 뒤집으면 [  ]과 오른쪽이 서로 바뀝니다.', ans: '왼쪽', op: 'flip-h' as const },
        { q: '도형을 아래쪽으로 뒤집으면 위쪽과 [  ]이 서로 바뀝니다.', ans: '아래쪽', op: 'flip-v' as const },
        { q: '도형을 오른쪽으로 2번 연속 뒤집으면 처음 모양과 [  ].', ans: '같습니다', op: 'flip-h' as const, choices: ['같습니다', '다릅니다'] },
        { q: '숫자 「3」을 위쪽으로 뒤집으면 처음 모양과 [  ].', ans: '같습니다', op: 'flip-v' as const, choices: ['같습니다', '다릅니다'] },
      ];
      const c = cases[idx % cases.length];
      return makeQuiz(idx + 1, stage, stageName, '도형 뒤집기', c.q, c.ans, {
        choiceItems: c.choices,
        mathVisual: { kind: 'shape-2d-set', variant: 'grid-transform', transformOp: c.op },
      });
    }
    if (stepNo === 3) {
      const pairs = [
        { cw: 90, ccw: 270 },
        { cw: 180, ccw: 180 },
        { cw: 270, ccw: 90 },
      ];
      const p = pairs[idx % pairs.length];
      return idx % 2 === 0
        ? makeQuiz(
            idx + 1,
            stage,
            stageName,
            '돌리기 같은 각도',
            `도형을 시계 방향으로 ${p.cw}° 돌린 모양은 시계 반대 방향으로 [  ]° 돌린 모양과 같습니다.`,
            `${p.ccw}`,
            { mathVisual: { kind: 'shape-2d-set', variant: 'grid-transform', transformOp: p.cw === 180 ? 'rotate-180' : 'rotate-90-cw' } }
          )
        : makeQuiz(
            idx + 1,
            stage,
            stageName,
            '360° 돌리기',
            `도형을 시계 방향으로 90°씩 ${idx % 4 === 1 ? 4 : 2}번 돌리면 총 [  ]° 돌린 것과 같습니다.`,
            `${idx % 4 === 1 ? 360 : 180}`
          );
    }
    if (stepNo === 4) {
      const qList = [
        { q: '도형을 시계 방향으로 90° 돌린 뒤 다시 시계 방향으로 90° 돌리면 총 [  ]° 돌린 것과 같습니다.', ans: '180' },
        { q: '도형을 시계 방향으로 270° 돌린 뒤 다시 시계 방향으로 90° 돌리면 처음 모양과 [  ].', ans: '같습니다', choices: ['같습니다', '다릅니다'] },
        { q: '도형을 오른쪽으로 뒤집고 다시 아래쪽으로 뒤집으면 시계 방향으로 [  ]° 돌린 모양과 같습니다.', ans: '180' },
        { q: '도형을 왼쪽으로 뒤집고 다시 왼쪽으로 뒤집으면 처음 모양과 [  ].', ans: '같습니다', choices: ['같습니다', '다릅니다'] },
      ];
      const c = qList[idx % qList.length];
      return makeQuiz(idx + 1, stage, stageName, '복합 이동', c.q, c.ans, { choiceItems: c.choices });
    }
    // stepNo === 5: 무늬 꾸미기 규칙
    const qList = [
      { q: '모양과 방향이 모두 똑같은 도형이 반복되어 배열되어 있다면 어떤 이동 규칙을 사용한 것일까요?', ans: '밀기', choices: ['밀기', '뒤집기', '돌리기'] },
      { q: '거울에 비춘 것처럼 좌우가 반대로 번갈아 나타나는 무늬는 어떤 이동 규칙을 사용한 것일까요?', ans: '뒤집기', choices: ['밀기', '뒤집기', '돌리기'] },
      { q: '한 점을 중심으로 90°씩 돌아가며 4개가 모인 바람개비 무늬는 어떤 이동 규칙을 사용한 것일까요?', ans: '돌리기', choices: ['밀기', '뒤집기', '돌리기'] },
      { q: '시계 방향으로 90° 돌리기를 3번 반복한 것은 시계 반대 방향으로 [  ]° 돌린 것과 같습니다.', ans: '90' },
    ];
    const c = qList[idx % qList.length];
    return makeQuiz(idx + 1, stage, stageName, '무늬 규칙 찾기', c.q, c.ans, { choiceItems: c.choices });
  });
}

export function generateUnit_4_1_4_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo >= 6) {
    return reindexProblems([
      ...make414Target(1, 2, 5, '단원종합'),
      ...make414Target(2, 2, 5, '단원종합'),
      ...make414Target(3, 2, 5, '단원종합'),
      ...make414Target(4, 2, 5, '단원종합'),
      ...make414Target(5, 1, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    if (idx < 2) {
      const a = pick([90, 180, 270]);
      return makeQuiz(idx + 1, 1, '선수학습', '각도 덧뺄셈', `360° − ${a}° = [  ]°`, `${360 - a}`);
    }
    const a = randInt(12, 35);
    const b = randInt(3, 9);
    return makeHorizOp(idx + 1, 2, '선수학습', '곱셈 유지', a, '×', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make414Target, stepNo)]);
}

/* ============================================================================
   4-2 2단원. 삼각형 (unit_4_2_2_step01..06, unitId: 4202)
   ============================================================================ */
export const UNIT_4_2_2_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_4_2_2_',
  4202,
  [
    { id: 1, title: '① 이등변삼각형의 성질 (변의 길이)', shortLabel: '이등변삼각형 변', example: '두 변의 길이가 같은 삼각형' },
    { id: 2, title: '② 이등변삼각형의 각도 구하기', shortLabel: '이등변삼각형 각도', example: '두 밑각의 크기가 같다 (합 180°)' },
    { id: 3, title: '③ 정삼각형의 성질 (세 변·60°)', shortLabel: '정삼각형', example: '세 변 같고 한 각은 항상 60°' },
    { id: 4, title: '④ 예각삼각형 · 직각삼각형 · 둔각삼각형', shortLabel: '각에 따른 분류', example: '세 각의 크기로 삼각형 이름 찾기' },
    { id: 5, title: '⑤ 변과 각의 성질 종합 활용', shortLabel: '삼각형 성질 활용', example: '둘레·각도 조건으로 삼각형 판별' },
    { id: 7, title: '⑥ [종합] 이등변·정삼각형 변의 길이와 각도 계산', shortLabel: '[종합] 삼각형 변·각도 계산', example: '이등변·정삼각형 변의 길이·둘레와 각도 계산 집중' },
    { id: 6, title: '⑦ [종합] 2단원 삼각형 전체', shortLabel: '[종합] 삼각형 전체', example: '이등변 · 정삼각형 · 예각/직각/둔각 총정리' },
  ],
  '삼각형 세 각의 합(180°), 예각·직각·둔각 구분, 직전 차시 누적 복습'
);

function make422Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      const leg = randInt(5, 14);
      const base = randInt(4, 10);
      if (idx % 2 === 0) {
        return makeQuiz(idx + 1, stage, stageName, '이등변삼각형 변 구하기', '이등변삼각형에서 □ 안에 알맞은 길이를 쓰세요.', `${leg} cm`, {
          acceptedAnswers: [`${leg}`, `${leg}cm`, `${leg} cm`],
          mathVisual: { kind: 'shape-2d-set', variant: 'triangle-props', triType: 'isosceles', sideLabels: [`${leg} cm`, '□ cm', `${base} cm`] },
        });
      }
      const perim = leg * 2 + base;
      return makeQuiz(idx + 1, stage, stageName, '이등변삼각형 둘레', `두 변의 길이가 각각 ${leg} cm이고 나머지 한 변이 ${base} cm인 이등변삼각형의 둘레는 [  ] cm입니다.`, `${perim}`, {
        mathVisual: { kind: 'shape-2d-set', variant: 'triangle-props', triType: 'isosceles', sideLabels: [`${leg} cm`, `${leg} cm`, `${base} cm`] },
      });
    }
    if (stepNo === 2) {
      const top = pick([40, 50, 70, 80, 100, 110, 120]);
      const baseAngle = (180 - top) / 2;
      if (idx % 2 === 0) {
        return makeQuiz(idx + 1, stage, stageName, '이등변삼각형 밑각 구하기', `이등변삼각형에서 꼭지각이 ${top}°일 때, 한 밑각은 [  ]°입니다.`, `${baseAngle}`, {
          acceptedAnswers: [`${baseAngle}`, `${baseAngle}°`],
          mathVisual: { kind: 'shape-2d-set', variant: 'triangle-props', triType: 'isosceles', triWide: top >= 100, angleLabels: [`${top}°`, '□°', ''] },
        });
      }
      return makeQuiz(idx + 1, stage, stageName, '이등변삼각형 꼭지각', `이등변삼각형에서 한 밑각이 ${baseAngle}°일 때, 꼭지각은 [  ]°입니다.`, `${top}`, {
        acceptedAnswers: [`${top}`, `${top}°`],
        mathVisual: { kind: 'shape-2d-set', variant: 'triangle-props', triType: 'isosceles', triWide: top >= 100, angleLabels: ['□°', `${baseAngle}°`, ''] },
      });
    }
    if (stepNo === 3) {
      const s = randInt(4, 15);
      if (idx % 3 === 0) {
        return makeQuiz(idx + 1, stage, stageName, '정삼각형 둘레', `한 변이 ${s} cm인 정삼각형의 세 변의 길이의 합은 [  ] cm입니다.`, `${s * 3}`, {
          mathVisual: { kind: 'shape-2d-set', variant: 'triangle-props', triType: 'equilateral', sideLabels: [`${s} cm`, `${s} cm`, `${s} cm`] },
        });
      }
      if (idx % 3 === 1) {
        return makeQuiz(idx + 1, stage, stageName, '정삼각형 한 변', `세 변의 길이의 합이 ${s * 3} cm인 정삼각형의 한 변의 길이는 [  ] cm입니다.`, `${s}`, {
          mathVisual: { kind: 'shape-2d-set', variant: 'triangle-props', triType: 'equilateral', sideLabels: ['□ cm', '□ cm', '□ cm'] },
        });
      }
      return makeQuiz(idx + 1, stage, stageName, '정삼각형 한 각', '정삼각형의 한 각의 크기는 언제나 [  ]°입니다.', '60', {
        mathVisual: { kind: 'shape-2d-set', variant: 'triangle-props', triType: 'equilateral', angleLabels: ['□°', '', ''] },
      });
    }
    if (stepNo === 4) {
      const cases = [
        { a1: 50, a2: 60, a3: 70, ans: '예각삼각형', t: 'acute' as const },
        { a1: 35, a2: 55, a3: 90, ans: '직각삼각형', t: 'right' as const },
        { a1: 30, a2: 40, a3: 110, ans: '둔각삼각형', t: 'obtuse' as const },
        { a1: 45, a2: 45, a3: 90, ans: '직각삼각형', t: 'right' as const },
        { a1: 25, a2: 35, a3: 120, ans: '둔각삼각형', t: 'obtuse' as const },
        { a1: 65, a2: 55, a3: 60, ans: '예각삼각형', t: 'acute' as const },
      ];
      const c = cases[idx % cases.length];
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '각에 따른 삼각형 분류',
        `세 각이 ${c.a1}°, ${c.a2}°, ${c.a3}°인 삼각형은 어떤 삼각형일까요?`,
        c.ans,
        {
          choiceItems: ['예각삼각형', '직각삼각형', '둔각삼각형'],
          mathVisual: { kind: 'shape-2d-set', variant: 'triangle-props', triType: c.t },
        }
      );
    }
    // stepNo === 5: 종합 활용
    const a1 = pick([30, 40, 45, 50, 60]);
    const a2 = pick([30, 40, 45, 50, 60]);
    const a3 = 180 - a1 - a2;
    const ans = a3 > 90 ? '둔각삼각형' : a3 === 90 ? '직각삼각형' : '예각삼각형';
    const triKind = a3 > 90 ? 'obtuse' : a3 === 90 ? 'right' : 'acute';
    return makeQuiz(
      idx + 1,
      stage,
      stageName,
      '나머지 각으로 삼각형 판별',
      `두 각이 ${a1}°, ${a2}°인 삼각형은 각의 크기에 따라 어떤 삼각형일까요?`,
      ans,
      {
        choiceItems: ['예각삼각형', '직각삼각형', '둔각삼각형'],
        mathVisual: { kind: 'shape-2d-set', variant: 'triangle-props', triType: triKind, angleLabels: ['', `${a1}°`, `${a2}°`] },
      }
    );
  });
}

export function generateUnit_4_2_2_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 7) {
    // [종합] 2단원 삼각형 (방학연산 4쪽): 9문항 전체 '이등변삼각형의 각도 구하기' 1가지 유형 통일
    // - 1번 예시풀이: 꼭지각 → 밑각 구하기 ((180° − 꼭지각) ÷ 2)
    // - 2~9번: 꼭지각 → 밑각(4문항) + 밑각 → 꼭지각(4문항) 혼합, 9개 모두 서로 다른 각도, SVG 필수
    const topPool = [40, 50, 70, 80, 90, 100, 110, 120, 130];
    for (let i = topPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [topPool[i], topPool[j]] = [topPool[j], topPool[i]];
    }
    const chosenTops = topPool.slice(0, 9);
    // 1번은 반드시 'find-base'(꼭지각→밑각), 2~9번은 find-base 4개 + find-top 4개 혼합
    const restModes: Array<'find-base' | 'find-top'> = [
      'find-top',
      'find-base',
      'find-top',
      'find-base',
      'find-top',
      'find-base',
      'find-top',
      'find-base',
    ];
    const modes: Array<'find-base' | 'find-top'> = ['find-base', ...restModes];

    return reindexProblems(
      chosenTops.map((top, idx) => {
        const baseAngle = (180 - top) / 2;
        const mode = modes[idx];
        if (mode === 'find-base') {
          return makeQuiz(
            idx + 1,
            5,
            '단원종합',
            '이등변삼각형 밑각 구하기',
            '이등변삼각형입니다.',
            `${baseAngle}`,
            {
              acceptedAnswers: [`${baseAngle}`, `${baseAngle}°`],
              answerTemplate: { slots: [{ answer: `${baseAngle}`, unit: '°' }] },
              mathVisual: {
                kind: 'shape-2d-set',
                variant: 'triangle-props',
                triType: 'isosceles',
                triWide: top >= 100,
                angleLabels: [`${top}°`, '□°', ''],
              },
            }
          );
        }
        return makeQuiz(
          idx + 1,
          5,
          '단원종합',
          '이등변삼각형 꼭지각 구하기',
          '이등변삼각형입니다.',
          `${top}`,
          {
            acceptedAnswers: [`${top}`, `${top}°`],
            answerTemplate: { slots: [{ answer: `${top}`, unit: '°' }] },
            mathVisual: {
              kind: 'shape-2d-set',
              variant: 'triangle-props',
              triType: 'isosceles',
              triWide: top >= 100,
              angleLabels: ['□°', `${baseAngle}°`, ''],
            },
          }
        );
      })
    );
  }
  if (stepNo >= 6) {
    return reindexProblems([
      ...make422Target(1, 2, 5, '단원종합'),
      ...make422Target(2, 2, 5, '단원종합'),
      ...make422Target(3, 2, 5, '단원종합'),
      ...make422Target(4, 2, 5, '단원종합'),
      ...make422Target(5, 1, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = pick([35, 45, 55, 65, 75]);
    const b = pick([40, 50, 60, 70]);
    return idx < 2
      ? makeQuiz(idx + 1, 1, '선수학습', '삼각형 세 각의 합', `삼각형의 두 각이 ${a}°, ${b}°일 때 나머지 한 각은 [  ]°입니다.`, `${180 - a - b}`)
      : makeHorizOp(idx + 1, 2, '선수학습', '각도 뺄셈', 180, '-', a);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make422Target, stepNo)]);
}

/* ============================================================================
   4-2 4단원. 사각형 (unit_4_2_4_step01..07, unitId: 4204)
   ============================================================================ */
export const UNIT_4_2_4_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_4_2_4_',
  4204,
  [
    { id: 1, title: '① 수직과 수선 알아보기', shortLabel: '수직과 수선', example: '두 직선이 만나 직각(90°)을 이룰 때 수직' },
    { id: 2, title: '② 평행과 평행선 사이의 거리', shortLabel: '평행과 평행선 거리', example: '평행선 사이의 가장 짧은 수선 길이' },
    { id: 3, title: '③ 사다리꼴 알아보기', shortLabel: '사다리꼴', example: '평행한 변이 한 쌍이라도 있는 사각형' },
    { id: 4, title: '④ 평행사변형의 성질 (변·각)', shortLabel: '평행사변형', example: '마주 보는 변의 길이·각의 크기가 같다' },
    { id: 5, title: '⑤ 마름모의 성질 (네 변·대각선)', shortLabel: '마름모', example: '네 변의 길이가 모두 같은 사각형' },
    { id: 6, title: '⑥ 여러 가지 사각형의 포함 관계', shortLabel: '사각형 관계', example: '정사각형은 직사각형·마름모·평행사변형·사다리꼴' },
    { id: 7, title: '⑦ [종합] 수직·수선과 평행·평행선 거리', shortLabel: '[종합] 수직·평행', example: '수직과 수선 · 평행과 평행선 사이의 거리 집중 점검' },
    { id: 8, title: '⑧ [종합] 사다리꼴·평행사변형·마름모와 사각형 관계', shortLabel: '[종합] 여러 가지 사각형', example: '사다리꼴 · 평행사변형 · 마름모 성질과 포함 관계' },
    { id: 9, title: '⑨ [종합] 4단원 사각형 전체', shortLabel: '[종합] 사각형 전체', example: '수직·평행·사다리꼴·평행사변형·마름모 총정리' },
  ],
  '사각형 네 각의 합(360°), 직사각형·정사각형 성질, 직전 차시 누적 복습'
);

function make424Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      const perpQs = [
        {
          q: '두 직선 가와 나가 만나서 이루는 각이 [  ]°일 때 두 직선은 서로 수직이라고 합니다.',
          ans: '90',
          vis: true,
        },
        {
          q: '두 직선이 서로 수직으로 만날 때, 한 직선을 다른 직선에 대한 [  ]이라고 합니다.',
          ans: '수선',
          choices: ['수선', '평행선', '대각선'],
          vis: false,
        },
        {
          q: '서로 수직으로 만나는 두 직선이 이루는 직각은 모두 [  ]개입니다.',
          ans: '4',
          vis: true,
        },
        {
          q: '한 직선 위의 한 점을 지나고 그 직선에 수직인 수선은 모두 [  ]개 그을 수 있습니다.',
          ans: '1',
          vis: false,
        },
        {
          q: '삼각자나 각도기에서 [  ]° 부분을 대면 주어진 직선에 수선을 정확히 그을 수 있습니다.',
          ans: '90',
          vis: false,
        },
        {
          q: '직사각형에서 이웃하는 두 변은 서로 [  ]으로 만납니다.',
          ans: '수직',
          choices: ['수직', '평행', '대칭'],
          vis: false,
        },
      ];
      const item = perpQs[idx % perpQs.length];
      return makeQuiz(idx + 1, stage, stageName, '수직과 수선', item.q, item.ans, {
        choiceItems: item.choices,
        mathVisual: item.vis
          ? { kind: 'shape-2d-set', variant: 'quad-props', quadType: 'perpendicular' }
          : undefined,
      });
    }
    if (stepNo === 2) {
      const dist = randInt(3, 12);
      const paraTextQs = [
        { q: '한 직선에 수직인 두 직선을 그었을 때, 이 두 직선은 서로 만나지 않고 [  ]합니다.', ans: '평행', choices: ['평행', '수직', '합동'] },
        { q: '평행한 두 직선을 끝없이 늘려도 두 직선은 서로 만날까요?', ans: '아니오', choices: ['예', '아니오'] },
        { q: '평행선 사이의 거리는 평행선 위의 어느 점에서 수선을 그어 재어도 언제나 [  ].', ans: '같습니다', choices: ['같습니다', '다릅니다'] },
      ];
      if (idx % 2 === 0) {
        return makeQuiz(idx + 1, stage, stageName, '평행선 사이의 거리', `평행선 사이의 가장 짧은 선분(수선)의 길이가 ${dist} cm일 때 평행선 사이의 거리는 [  ] cm입니다.`, `${dist}`, {
          mathVisual: { kind: 'shape-2d-set', variant: 'quad-props', quadType: 'parallel', sideLabels: [`${dist} cm`] },
        });
      }
      const t = paraTextQs[Math.floor(idx / 2) % paraTextQs.length];
      return makeQuiz(idx + 1, stage, stageName, '평행의 성질', t.q, t.ans, { choiceItems: t.choices });
    }
    if (stepNo === 3) {
      const trapQs = [
        {
          q: '평행한 변이 한 쌍이라도 있는 사각형을 [  ]이라고 합니다.',
          ans: '사다리꼴',
          vis: true,
        },
        {
          q: '평행사변형과 직사각형은 모두 사다리꼴이라고 할 수 있나요?',
          ans: '예',
          choices: ['예', '아니오'],
          vis: false,
        },
        {
          q: '사다리꼴이 되려면 서로 평행한 변이 적어도 [  ]쌍 있어야 합니다.',
          ans: '1',
          vis: true,
        },
        {
          q: '정사각형은 평행한 변이 두 쌍 있으므로 사다리꼴이라고 할 수 있나요?',
          ans: '예',
          choices: ['예', '아니오'],
          vis: false,
        },
      ];
      const item = trapQs[idx % trapQs.length];
      return makeQuiz(idx + 1, stage, stageName, '사다리꼴 이해', item.q, item.ans, {
        choiceItems: item.choices,
        mathVisual: item.vis
          ? { kind: 'shape-2d-set', variant: 'quad-props', quadType: 'trapezoid' }
          : undefined,
      });
    }
    if (stepNo === 4) {
      const a = randInt(6, 15);
      const b = randInt(4, 10);
      const ang = pick([55, 60, 65, 70, 75, 80]);
      if (idx % 2 === 0) {
        return makeQuiz(idx + 1, stage, stageName, '평행사변형 변 구하기', '평행사변형에서 □ 안에 알맞은 길이를 쓰세요.', `${a} cm`, {
          acceptedAnswers: [`${a}`, `${a}cm`, `${a} cm`],
          mathVisual: { kind: 'shape-2d-set', variant: 'quad-props', quadType: 'parallelogram', sideLabels: [`${a} cm`, `${b} cm`, '□ cm', `${b} cm`] },
        });
      }
      return makeQuiz(idx + 1, stage, stageName, '평행사변형 이웃 각', `평행사변형에서 한 각이 ${ang}°일 때 이웃한 다른 각의 크기는 [  ]°입니다.`, `${180 - ang}`, {
        mathVisual: { kind: 'shape-2d-set', variant: 'quad-props', quadType: 'parallelogram', angleLabels: [`${ang}°`, `${ang}°`] },
      });
    }
    if (stepNo === 5) {
      const s = randInt(5, 14);
      const ang = pick([50, 60, 70, 80]);
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '마름모 둘레', `한 변의 길이가 ${s} cm인 마름모의 네 변의 길이의 합은 [  ] cm입니다.`, `${s * 4}`, {
            mathVisual: { kind: 'shape-2d-set', variant: 'quad-props', quadType: 'rhombus', sideLabels: [`${s} cm`, '', '', ''] },
          })
        : makeQuiz(idx + 1, stage, stageName, '마름모 각도', `마름모에서 한 각이 ${ang}°일 때 이웃한 각의 크기는 [  ]°입니다.`, `${180 - ang}`, {
            mathVisual: { kind: 'shape-2d-set', variant: 'quad-props', quadType: 'rhombus', angleLabels: [`${ang}°`, '', '□°', ''] },
          });
    }
    // stepNo === 6: 사각형 포함 관계
    const qList = [
      { q: '네 변의 길이가 모두 같고 네 각이 모두 직각인 사각형은 [  ]입니다.', ans: '정사각형' },
      { q: '네 변의 길이가 모두 같은 사각형은 [  ]입니다.', ans: '마름모', choices: ['마름모', '사다리꼴', '직사각형'] },
      { q: '마주 보는 두 쌍의 변이 서로 평행한 사각형은 [  ]입니다.', ans: '평행사변형', choices: ['평행사변형', '사다리꼴', '삼각형'] },
      { q: '정사각형은 마름모이자 직사각형이라고 할 수 있나요?', ans: '예', choices: ['예', '아니오'] },
    ];
    const c = qList[idx % qList.length];
    return makeQuiz(idx + 1, stage, stageName, '사각형 관계', c.q, c.ans, { choiceItems: c.choices });
  });
}

export function generateUnit_4_2_4_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 7) {
    return reindexProblems([
      ...make424Target(1, 4, 5, '종합평가'),
      ...make424Target(2, 5, 5, '종합평가'),
    ]);
  }
  if (stepNo === 8) {
    // [종합] 4단원 사각형 (방학연산 9쪽):
    // - 1열 (1·4·7번, 3문항): 평행사변형·마름모 변의 길이 구하기 (1번 예시: 둘레 36 cm 마름모 한 변 = 9 cm)
    // - 2·3열 (2·3·5·6·8·9번, 6문항): 평행사변형·마름모 각도 계산 (마주 보는 각 같음 / 이웃한 두 각 합 180°)
    // - 모든 문항에 같은 변 표시 + 각도 라벨이 명시된 도형 SVG 필수
    const acutePool = [45, 50, 55, 60, 65, 70, 75, 80, 85];
    for (let i = acutePool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [acutePool[i], acutePool[j]] = [acutePool[j], acutePool[i]];
    }
    const [a1, a2, a3, a4, a5, a6] = acutePool;
    const obt1 = 180 - a5;
    const obt2 = 180 - a6;

    const pTop = randInt(8, 15);
    const pSide = randInt(4, Math.min(9, pTop - 2));
    const askTop = Math.random() < 0.5;
    let p2Top = randInt(8, 14);
    if (p2Top === pTop) p2Top = pTop >= 14 ? 8 : pTop + 1;
    const p2Side = randInt(4, Math.min(8, p2Top - 2));
    const p2Perim = (p2Top + p2Side) * 2;

    const pAns = askTop ? `${pTop}` : `${pSide}`;

    const q1 = makeQuiz(
      1,
      5,
      '단원종합',
      '마름모 변의 길이',
      '둘레가 36 cm인 마름모입니다.',
      '9',
      {
        acceptedAnswers: ['9', '9cm', '9 cm'],
        answerTemplate: { slots: [{ answer: '9', unit: 'cm' }] },
        mathVisual: {
          kind: 'shape-2d-set',
          variant: 'quad-props',
          quadType: 'rhombus',
          sideLabels: ['□ cm', '', '', ''],
        },
      }
    );

    const q2 = makeQuiz(
      2,
      5,
      '단원종합',
      '평행사변형 이웃한 각',
      '평행사변형입니다.',
      `${180 - a1}`,
      {
        acceptedAnswers: [`${180 - a1}`, `${180 - a1}°`],
        answerTemplate: { slots: [{ answer: `${180 - a1}`, unit: '°' }] },
        mathVisual: {
          kind: 'shape-2d-set',
          variant: 'quad-props',
          quadType: 'parallelogram',
          angleLabels: [`${a1}°`, '', '□°', ''],
        },
      }
    );

    const q3 = makeQuiz(
      3,
      5,
      '단원종합',
      '마름모 마주 보는 각',
      '마름모입니다.',
      `${a2}`,
      {
        acceptedAnswers: [`${a2}`, `${a2}°`],
        answerTemplate: { slots: [{ answer: `${a2}`, unit: '°' }] },
        mathVisual: {
          kind: 'shape-2d-set',
          variant: 'quad-props',
          quadType: 'rhombus',
          angleLabels: [`${a2}°`, '□°', '', ''],
        },
      }
    );

    const q4 = makeQuiz(
      4,
      5,
      '단원종합',
      '평행사변형 변의 길이',
      '평행사변형입니다.',
      pAns,
      {
        acceptedAnswers: [pAns, `${pAns}cm`, `${pAns} cm`],
        answerTemplate: { slots: [{ answer: pAns, unit: 'cm' }] },
        mathVisual: {
          kind: 'shape-2d-set',
          variant: 'quad-props',
          quadType: 'parallelogram',
          sideLabels: askTop
            ? [`${pTop} cm`, `${pSide} cm`, '□ cm', `${pSide} cm`]
            : [`${pTop} cm`, '□ cm', `${pTop} cm`, `${pSide} cm`],
        },
      }
    );

    const q5 = makeQuiz(
      5,
      5,
      '단원종합',
      '마름모 이웃한 각',
      '마름모입니다.',
      `${180 - a3}`,
      {
        acceptedAnswers: [`${180 - a3}`, `${180 - a3}°`],
        answerTemplate: { slots: [{ answer: `${180 - a3}`, unit: '°' }] },
        mathVisual: {
          kind: 'shape-2d-set',
          variant: 'quad-props',
          quadType: 'rhombus',
          angleLabels: [`${a3}°`, '', '□°', ''],
        },
      }
    );

    const q6 = makeQuiz(
      6,
      5,
      '단원종합',
      '평행사변형 마주 보는 각',
      '평행사변형입니다.',
      `${a4}`,
      {
        acceptedAnswers: [`${a4}`, `${a4}°`],
        answerTemplate: { slots: [{ answer: `${a4}`, unit: '°' }] },
        mathVisual: {
          kind: 'shape-2d-set',
          variant: 'quad-props',
          quadType: 'parallelogram',
          angleLabels: [`${a4}°`, '□°', '', ''],
        },
      }
    );

    const q7 = makeQuiz(
      7,
      5,
      '단원종합',
      '평행사변형 둘레와 변의 길이',
      `둘레가 ${p2Perim} cm인 평행사변형입니다.`,
      `${p2Side}`,
      {
        acceptedAnswers: [`${p2Side}`, `${p2Side}cm`, `${p2Side} cm`],
        answerTemplate: { slots: [{ answer: `${p2Side}`, unit: 'cm' }] },
        mathVisual: {
          kind: 'shape-2d-set',
          variant: 'quad-props',
          quadType: 'parallelogram',
          sideLabels: [`${p2Top} cm`, '□ cm', '', ''],
        },
      }
    );

    const q8 = makeQuiz(
      8,
      5,
      '단원종합',
      '평행사변형 이웃한 각',
      '평행사변형입니다.',
      `${a5}`,
      {
        acceptedAnswers: [`${a5}`, `${a5}°`],
        answerTemplate: { slots: [{ answer: `${a5}`, unit: '°' }] },
        mathVisual: {
          kind: 'shape-2d-set',
          variant: 'quad-props',
          quadType: 'parallelogram',
          angleLabels: ['□°', '', `${obt1}°`, ''],
        },
      }
    );

    const q9 = makeQuiz(
      9,
      5,
      '단원종합',
      '마름모 이웃한 각',
      '마름모입니다.',
      `${a6}`,
      {
        acceptedAnswers: [`${a6}`, `${a6}°`],
        answerTemplate: { slots: [{ answer: `${a6}`, unit: '°' }] },
        mathVisual: {
          kind: 'shape-2d-set',
          variant: 'quad-props',
          quadType: 'rhombus',
          angleLabels: ['□°', '', `${obt2}°`, ''],
        },
      }
    );

    return reindexProblems([q1, q2, q3, q4, q5, q6, q7, q8, q9]);
  }
  if (stepNo >= 9) {
    return reindexProblems([
      ...make424Target(1, 1, 5, '단원종합'),
      ...make424Target(2, 1, 5, '단원종합'),
      ...make424Target(3, 1, 5, '단원종합'),
      ...make424Target(4, 2, 5, '단원종합'),
      ...make424Target(5, 2, 5, '단원종합'),
      ...make424Target(6, 2, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = pick([60, 70, 80, 110, 120]);
    return idx < 2
      ? makeQuiz(idx + 1, 1, '선수학습', '평각(180°) 보각', `180° − ${a}° = [  ]°`, `${180 - a}`)
      : makeHorizOp(idx + 1, 2, '선수학습', '네 변 둘레 곱셈', randInt(5, 18), '×', 4);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make424Target, stepNo)]);
}

/* ============================================================================
   4-2 6단원. 다각형 (unit_4_2_6_step01..06, unitId: 4206)
   ============================================================================ */
export const UNIT_4_2_6_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_4_2_6_',
  4206,
  [
    { id: 1, title: '① 다각형의 뜻과 이름 (오~팔각형)', shortLabel: '다각형 이름', example: '선분으로만 둘러싸인 도형, 변의 수 = 꼭짓점의 수' },
    { id: 2, title: '② 정다각형의 성질과 둘레', shortLabel: '정다각형', example: '정오각형 한 변 7 cm → 둘레 35 cm' },
    { id: 3, title: '③ 대각선의 뜻과 개수 구하기', shortLabel: '대각선 개수', example: '사각형 2개, 오각형 5개, 육각형 9개' },
    { id: 4, title: '④ 사각형 대각선의 성질 비교', shortLabel: '사각형 대각선', example: '마름모·정사각형은 대각선이 수직으로 만남' },
    { id: 5, title: '⑤ 다각형 내각의 합과 모양 만들기', shortLabel: '다각형 활용', example: '오각형을 삼각형 3개로 나누면 각의 합 540°' },
    { id: 7, title: '⑥ [종합] 정다각형 둘레 · 대각선 개수 계산', shortLabel: '[종합] 정다각형 둘레·대각선', example: '정다각형 둘레·한 변·대각선 개수·각의 합 계산 집중' },
    { id: 6, title: '⑦ [종합] 6단원 다각형 전체', shortLabel: '[종합] 다각형 전체', example: '다각형 · 정다각형 · 대각선 총정리' },
  ],
  '삼각형·사각형의 성질, 곱셈과 나눗셈, 직전 차시 누적 복습'
);

function make426Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  const polys: Array<{ sides: 3 | 4 | 5 | 6 | 8; name: string }> = [
    { sides: 5, name: '오각형' },
    { sides: 6, name: '육각형' },
    { sides: 8, name: '팔각형' },
  ];

  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      const polyTextQs = [
        { q: '다음 중 선분으로만 둘러싸이지 않아 다각형이 아닌 것에 O 하세요.', ans: '원', choices: ['삼각형', '오각형', '원', '육각형'] },
        { q: '선분 7개로 둘러싸인 다각형의 이름은 [  ]입니다.', ans: '칠각형' },
        { q: '팔각형의 꼭짓점은 모두 [  ]개입니다.', ans: '8' },
      ];
      if (idx % 2 === 0) {
        const p = polys[Math.floor(idx / 2) % polys.length];
        return makeQuiz(idx + 1, stage, stageName, '다각형 이름', `선분 ${p.sides}개로 둘러싸인 다각형은 [  ]입니다.`, p.name, {
          mathVisual: { kind: 'shape-2d-set', variant: 'regular-polygon', polySides: p.sides },
        });
      }
      const t = polyTextQs[Math.floor(idx / 2) % polyTextQs.length];
      return makeQuiz(idx + 1, stage, stageName, '다각형 조건', t.q, t.ans, { choiceItems: t.choices });
    }
    if (stepNo === 2) {
      const p = polys[idx % polys.length];
      const side = randInt(4, 12);
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '정다각형 둘레', `한 변의 길이가 ${side} cm인 정${p.name}의 둘레는 [  ] cm입니다.`, `${side * p.sides}`, {
            mathVisual: { kind: 'shape-2d-set', variant: 'regular-polygon', polySides: p.sides, showEqualTicks: true, polySideLabel: `${side} cm` },
          })
        : makeQuiz(idx + 1, stage, stageName, '정다각형 한 변', `둘레가 ${side * p.sides} cm인 정${p.name}의 한 변의 길이는 [  ] cm입니다.`, `${side}`, {
            mathVisual: { kind: 'shape-2d-set', variant: 'regular-polygon', polySides: p.sides, showEqualTicks: true, polySideLabel: '□ cm' },
          });
    }
    if (stepNo === 3) {
      const diagPolys: Array<{ sides: 4 | 5 | 6 | 8; name: string; diag: number }> = [
        { sides: 4, name: '사각형', diag: 2 },
        { sides: 5, name: '오각형', diag: 5 },
        { sides: 6, name: '육각형', diag: 9 },
        { sides: 8, name: '팔각형', diag: 20 },
      ];
      const dp = diagPolys[idx % diagPolys.length];
      return makeQuiz(idx + 1, stage, stageName, '대각선 개수', `${dp.name}에 그을 수 있는 대각선은 모두 [  ]개입니다.`, `${dp.diag}`, {
        mathVisual: { kind: 'shape-2d-set', variant: 'regular-polygon', polySides: dp.sides, showDiagonals: dp.sides <= 6 },
      });
    }
    if (stepNo === 4) {
      const qList = [
        { q: '두 대각선이 서로 수직으로 만나는 사각형을 모두 고르세요.', ans: '마름모, 정사각형', choices: ['직사각형', '마름모', '평행사변형', '정사각형'] },
        { q: '두 대각선의 길이가 항상 같은 사각형을 모두 고르세요.', ans: '직사각형, 정사각형', choices: ['직사각형', '마름모', '사다리꼴', '정사각형'] },
        { q: '한 꼭짓점에서 그을 수 있는 대각선이 0개인 다각형은 [  ]입니다.', ans: '삼각형' },
        { q: '두 대각선이 서로를 똑같이 둘로 나누며 수직이고 길이도 같은 사각형은 [  ]입니다.', ans: '정사각형' },
      ];
      const c = qList[idx % qList.length];
      return makeQuiz(idx + 1, stage, stageName, '사각형 대각선 성질', c.q, c.ans, { choiceItems: c.choices });
    }
    // stepNo === 5: 다각형 내각의 합
    const p = pick([
      { sides: 5 as const, name: '오각형', tris: 3, sum: 540 },
      { sides: 6 as const, name: '육각형', tris: 4, sum: 720 },
      { sides: 7 as const, name: '칠각형', tris: 5, sum: 900 },
    ]);
    return idx % 2 === 0
      ? makeQuiz(idx + 1, stage, stageName, '삼각형으로 나누기', `${p.name}${eulReul(p.name)} 한 꼭짓점에서 대각선을 그어 나누면 삼각형이 [  ]개 생깁니다.`, `${p.tris}`, {
          mathVisual: { kind: 'shape-2d-set', variant: 'regular-polygon', polySides: p.sides, showDiagonalsFromOneVertex: true },
        })
      : makeQuiz(idx + 1, stage, stageName, '다각형 각의 합', `${p.name}의 모든 각의 크기의 합은 [  ]°입니다.`, `${p.sum}`, {
          mathVisual: { kind: 'shape-2d-set', variant: 'regular-polygon', polySides: p.sides, showDiagonalsFromOneVertex: true },
        });
  });
}

export function generateUnit_4_2_6_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 7) {
    // [종합] 6단원 다각형 (방학연산 10쪽):
    // - 1열 (1·4·7번, 3문항): 정다각형 둘레 → 한 변의 길이 구하기 (1번 예시: 둘레 20 cm 정오각형 → 4 cm)
    // - 2열 (2·5·8번, 3문항): 정다각형 한 변의 길이 → 둘레 구하기
    // - 3열 (3·6·9번, 3문항): 한 꼭짓점에서 그을 수 있는 대각선의 개수 구하기 (사각형~팔각형, n − 3)
    const sideChoices = [4, 5, 6, 7, 8, 9, 11, 12];
    for (let i = sideChoices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [sideChoices[i], sideChoices[j]] = [sideChoices[j], sideChoices[i]];
    }
    const s1 = 4; // 1번 예시풀이: 둘레 20 cm 정오각형 → 한 변 4 cm
    const remainingSides = sideChoices.filter(s => s !== s1);
    const [s2, s3, p1, p2, p3] = remainingSides;

    const col1Items: Array<{ sides: 5 | 6 | 8; name: string; sideLen: number }> = [
      { sides: 5, name: '정오각형', sideLen: s1 },
      { sides: 6, name: '정육각형', sideLen: s2 },
      { sides: 8, name: '정팔각형', sideLen: s3 },
    ];

    const col2Polys: Array<{ sides: 5 | 6 | 7 | 8; name: string }> = [
      { sides: 5, name: '정오각형' },
      { sides: 6, name: '정육각형' },
      { sides: 7, name: '정칠각형' },
      { sides: 8, name: '정팔각형' },
    ];
    for (let i = col2Polys.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [col2Polys[i], col2Polys[j]] = [col2Polys[j], col2Polys[i]];
    }
    const col2Items = [
      { ...col2Polys[0], sideLen: p1 },
      { ...col2Polys[1], sideLen: p2 },
      { ...col2Polys[2], sideLen: p3 },
    ];

    const diagPool: Array<{ sides: 4 | 5 | 6 | 7 | 8; label: string }> = [
      { sides: 4, label: '사각형' },
      { sides: 5, label: '오각형' },
      { sides: 6, label: '육각형' },
      { sides: 7, label: '칠각형' },
      { sides: 8, label: '팔각형' },
    ];
    for (let i = diagPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [diagPool[i], diagPool[j]] = [diagPool[j], diagPool[i]];
    }
    const col3Items = diagPool.slice(0, 3);

    let c1Idx = 0;
    let c2Idx = 0;
    let c3Idx = 0;

    return reindexProblems(
      Array.from({ length: 9 }, (_, idx) => {
        const no = idx + 1;
        const col = ((no - 1) % 3) + 1; // 1열(1·4·7), 2열(2·5·8), 3열(3·6·9)
        if (col === 1) {
          const item = col1Items[c1Idx++];
          const perim = item.sideLen * item.sides;
          return makeQuiz(
            no,
            5,
            '단원종합',
            '정다각형 한 변의 길이',
            `둘레가 ${perim} cm인 ${item.name}의 한 변의 길이는 [  ] cm입니다.`,
            `${item.sideLen}`,
            {
              acceptedAnswers: [`${item.sideLen}`, `${item.sideLen}cm`, `${item.sideLen} cm`],
              mathVisual: {
                kind: 'shape-2d-set',
                variant: 'regular-polygon',
                polySides: item.sides,
                showEqualTicks: true,
                polySideLabel: '□ cm',
              },
            }
          );
        }
        if (col === 2) {
          const item = col2Items[c2Idx++];
          const perim = item.sideLen * item.sides;
          return makeQuiz(
            no,
            5,
            '단원종합',
            '정다각형 둘레 구하기',
            `한 변의 길이가 ${item.sideLen} cm인 ${item.name}의 둘레는 [  ] cm입니다.`,
            `${perim}`,
            {
              acceptedAnswers: [`${perim}`, `${perim}cm`, `${perim} cm`],
              mathVisual: {
                kind: 'shape-2d-set',
                variant: 'regular-polygon',
                polySides: item.sides,
                showEqualTicks: true,
                polySideLabel: `${item.sideLen} cm`,
              },
            }
          );
        }
        const dp = col3Items[c3Idx++];
        const ans = dp.sides - 3;
        return makeQuiz(
          no,
          5,
          '단원종합',
          '한 꼭짓점 대각선 개수',
          `${dp.label}의 한 꼭짓점에서 그을 수 있는 대각선은 [  ]개입니다.`,
          `${ans}`,
          {
            mathVisual: {
              kind: 'shape-2d-set',
              variant: 'regular-polygon',
              polySides: dp.sides,
              showDiagonalsFromOneVertex: true,
            },
          }
        );
      })
    );
  }
  if (stepNo >= 6) {
    return reindexProblems([
      ...make426Target(1, 2, 5, '단원종합'),
      ...make426Target(2, 2, 5, '단원종합'),
      ...make426Target(3, 2, 5, '단원종합'),
      ...make426Target(4, 2, 5, '단원종합'),
      ...make426Target(5, 1, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = randInt(4, 15);
    const b = pick([5, 6, 8]);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '정다각형 둘레 곱셈', a, '×', b)
      : makeHorizOp(idx + 1, 2, '선수학습', '나눗셈 기초', a * b, '÷', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make426Target, stepNo)]);
}
