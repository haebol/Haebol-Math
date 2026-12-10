/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, ProblemStage, TargetAnalysis } from '../types/math';
import { eulReul, iGa } from '../utils/koreanJosa';
import {
  buildTargetSteps,
  generateUniqueItems,
  makeHorizOp,
  makeQuiz,
  NATIVE_KOREAN_1_TO_9,
  parseStepNo,
  pick,
  randInt,
  reindexProblems,
  shuffle,
  SINO_KOREAN_1_TO_9,
  splitReviewAndTarget,
  toKorean4Digit,
  toNativeKorean2Digit,
} from './unitBuilderShared';

/* ============================================================================
   1-1 1단원. 9까지의 수 (unit_1_1_1_step01..06, unitId: 1101)
   ============================================================================ */
export const UNIT_1_1_1_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_1_1_1_',
  1101,
  [
    { id: 1, title: '① 1부터 5까지 세기와 수 쓰기', shortLabel: '1~5 세기', example: '그림을 세어 숫자로 쓰기 (1~5)' },
    { id: 2, title: '② 6부터 9까지 세기와 수 쓰기', shortLabel: '6~9 세기', example: '10칸 틀을 보고 6~9 수 쓰기' },
    { id: 3, title: '③ 순서와 몇째 알아보기', shortLabel: '순서와 몇째', example: '앞에서 셋째, 뒤에서 둘째' },
    { id: 4, title: '④ 1 큰 수, 1 작은 수와 0의 이해', shortLabel: '1 큰 수·1 작은 수·0', example: '5보다 1 큰 수 → 6, 아무것도 없으면 0' },
    { id: 5, title: '⑤ 9까지의 수 크기 비교하기', shortLabel: '크기 비교', example: '7 ○ 5, 가장 큰 수 찾기' },
    { id: 7, title: '⑥ [종합] 1~9 세기와 크기 비교', shortLabel: '[종합] 세기·크기 비교', example: '1~9 개수 세기 · 읽기·쓰기 · 크기 비교 집중' },
    { id: 8, title: '⑦ [종합] 순서(몇째) · 1 큰 수 · 1 작은 수', shortLabel: '[종합] 순서·1 큰/작은 수', example: '앞·뒤 순서 · 1 큰 수 · 1 작은 수 · 0 집중' },
    { id: 6, title: '⑧ [종합] 9까지의 수 전체', shortLabel: '[종합] 9까지의 수', example: '1~9 세기 · 순서 · 0 · 크기 비교 총정리' },
  ],
  '수 세기 기초, 하나씩 대응하여 세기, 직전 차시 누적 복습'
);

function make111Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  const shapes: Array<'apple' | 'star' | 'candy' | 'circle'> = ['apple', 'star', 'candy', 'circle'];
  const shapeNames: Record<string, string> = { apple: '사과', star: '별', candy: '사탕', circle: '동그라미' };

  return generateUniqueItems(count, (idx) => {
    if (stepNo === 1) {
      const n = randInt(1, 5);
      if (idx % 2 === 0) {
        const sh = pick(shapes);
        return makeQuiz(idx + 1, stage, stageName, '1~5 개수 세기', `${shapeNames[sh]}${iGa(shapeNames[sh])} 모두 몇 개일까요?`, `${n}`, {
          acceptedAnswers: [`${n}`, `${n}개`],
          mathVisual: { kind: 'grouped-items', groups: 1, perGroup: n, shape: sh },
        });
      }
      const askNative = idx % 4 === 1;
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '수 읽기·쓰기',
        askNative ? `${NATIVE_KOREAN_1_TO_9[n]}${eulReul(NATIVE_KOREAN_1_TO_9[n])} 숫자로 쓰면 [  ]입니다.` : `${n}${eulReul(n)} 읽으면 '${SINO_KOREAN_1_TO_9[n]}' 또는 '[  ]'입니다.`,
        askNative ? `${n}` : NATIVE_KOREAN_1_TO_9[n]
      );
    }
    if (stepNo === 2) {
      const n = randInt(6, 9);
      if (idx % 2 === 0) {
        return makeQuiz(idx + 1, stage, stageName, '6~9 세기 (10칸 틀)', '점의 개수를 세어 숫자로 쓰세요.', `${n}`, {
          mathVisual: { kind: 'ten-frame', total: n },
        });
      }
      const word = NATIVE_KOREAN_1_TO_9[n];
      return makeQuiz(idx + 1, stage, stageName, '6~9 읽기·쓰기', `'${word}'${eulReul(word)} 숫자로 쓰면 [  ]입니다.`, `${n}`);
    }
    if (stepNo === 3) {
      const ordinals = ['', '첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째', '아홉째'];
      if (idx % 2 === 0) {
        const k = randInt(2, 7);
        return makeQuiz(idx + 1, stage, stageName, '순서 알기', `앞에서부터 ${k}번째 자리는 '${ordinals[k]}'입니다. 그 바로 다음은 앞에서 '[  ]'입니다.`, ordinals[k + 1]);
      }
      const total = randInt(6, 9);
      const front = randInt(2, total - 1);
      const back = total - front + 1;
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '앞·뒤 순서',
        `친구 ${total}명이 한 줄로 섰습니다. 앞에서 ${ordinals[front]}인 친구는 뒤에서 몇째일까요?`,
        ordinals[back],
        { acceptedAnswers: [ordinals[back], `${back}`, `${back}째`] }
      );
    }
    if (stepNo === 4) {
      const mode = idx % 3;
      if (mode === 0) {
        const n = randInt(1, 8);
        return makeQuiz(idx + 1, stage, stageName, '1 큰 수', `${n}보다 1 큰 수는 [  ]입니다.`, `${n + 1}`);
      }
      if (mode === 1) {
        const n = randInt(1, 9);
        return makeQuiz(idx + 1, stage, stageName, '1 작은 수', `${n}보다 1 작은 수는 [  ]입니다.`, `${n - 1}`);
      }
      const zeroItems = [
        '접시에 귤이 1개 있었는데 1개를 다 먹었습니다. 남은 귤은 [  ]개입니다.',
        '상자에 사탕이 2개 있었는데 2개를 모두 꺼냈습니다. 남은 사탕은 [  ]개입니다.',
        '바구니에 사과가 3개 있었는데 3개를 다 나누어 주었습니다. 남은 사과는 [  ]개입니다.',
      ];
      return makeQuiz(idx + 1, stage, stageName, '0의 이해', zeroItems[idx % zeroItems.length], '0');
    }
    // stepNo === 5: 크기 비교
    if (idx % 2 === 0) {
      const a = randInt(1, 9);
      let b = randInt(1, 9);
      while (b === a) b = randInt(1, 9);
      return makeQuiz(idx + 1, stage, stageName, '두 수 크기 비교', `${a}  ○  ${b}`, a > b ? '>' : '<');
    }
    const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
    const askMax = idx % 4 === 1;
    const ans = askMax ? Math.max(...nums) : Math.min(...nums);
    return makeQuiz(
      idx + 1,
      stage,
      stageName,
      askMax ? '가장 큰 수 찾기' : '가장 작은 수 찾기',
      `다음 중 가장 ${askMax ? '큰' : '작은'} 수에 O 하세요.`,
      `${ans}`,
      { choiceItems: nums.map(String) }
    );
  });
}

/**
 * 1-1 1단원 [종합] 첫째 장(step07): 1~9 세기 · 읽고 쓰기 · 크기 비교 (3열 규격, 중복 0)
 * - 1열(1·4·7): 1~5 그림 세기(1번 대표 예시) + 6~9 10칸 틀 세기
 * - 2열(2·5·8): 1~9 우리말 ↔ 숫자 읽고 쓰기 (largeInlineBlank)
 * - 3열(3·6·9): 두 수 크기 비교(○) + 4개 중 가장 큰/작은 수 찾기
 */
function build111CompPage1(stage: ProblemStage, stageName: string): Problem[] {
  const shapes: Array<'apple' | 'star' | 'candy' | 'circle'> = ['apple', 'star', 'candy', 'circle'];
  const shapeNames: Record<string, string> = { apple: '사과', star: '별', candy: '사탕', circle: '동그라미' };

  // Col 1: 1~5 그림 세기(1번) + 6~9 10칸 틀(4·7번)
  const sh = pick(shapes);
  const c1Count = randInt(3, 5);
  const tfNums = shuffle([6, 7, 8, 9]).slice(0, 2);
  const col1: Problem[] = [
    makeQuiz(1, stage, stageName, '1~5 개수 세기', `${shapeNames[sh]}${iGa(shapeNames[sh])} 모두 몇 개일까요?`, `${c1Count}`, {
      acceptedAnswers: [`${c1Count}`, `${c1Count}개`],
      mathVisual: { kind: 'grouped-items', groups: 1, perGroup: c1Count, shape: sh },
    }),
    makeQuiz(4, stage, stageName, '6~9 세기 (10칸 틀)', '점의 개수를 세어 숫자로 쓰세요.', `${tfNums[0]}`, {
      mathVisual: { kind: 'ten-frame', total: tfNums[0] },
    }),
    makeQuiz(7, stage, stageName, '6~9 세기 (10칸 틀)', '점의 개수를 세어 숫자로 쓰세요.', `${tfNums[1]}`, {
      mathVisual: { kind: 'ten-frame', total: tfNums[1] },
    }),
  ];

  // Col 2: 우리말 ↔ 숫자 읽고 쓰기 (중복 0, largeInlineBlank)
  const rwNums = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
  const col2: Problem[] = rwNums.map((n, i) => {
    const word = NATIVE_KOREAN_1_TO_9[n];
    if (i % 2 === 0) {
      return makeQuiz(
        2 + i * 3,
        stage,
        stageName,
        '우리말 → 숫자',
        `'${word}'${eulReul(word)} 숫자로 쓰면 [  ]입니다.`,
        `${n}`,
        { largeInlineBlank: true }
      );
    }
    return makeQuiz(
      2 + i * 3,
      stage,
      stageName,
      '숫자 → 우리말',
      `${n}${eulReul(n)} 우리말로 읽으면 [  ]입니다.`,
      word,
      { largeInlineBlank: true }
    );
  });

  // Col 3: 크기 비교 (3·6번 부등호, 9번 4개 중 가장 큰/작은 수)
  const pair1 = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2);
  const pair2 = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2);
  const choices = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
  const askMax = Math.random() < 0.5;
  const bestChoice = askMax ? Math.max(...choices) : Math.min(...choices);
  const col3: Problem[] = [
    makeQuiz(3, stage, stageName, '두 수 크기 비교', `${pair1[0]}  ○  ${pair1[1]}`, pair1[0] > pair1[1] ? '>' : '<'),
    makeQuiz(6, stage, stageName, '두 수 크기 비교', `${pair2[0]}  ○  ${pair2[1]}`, pair2[0] > pair2[1] ? '>' : '<'),
    makeQuiz(
      9,
      stage,
      stageName,
      askMax ? '가장 큰 수 찾기' : '가장 작은 수 찾기',
      `다음 중 가장 ${askMax ? '큰' : '작은'} 수에 O 하세요.`,
      `${bestChoice}`,
      { choiceItems: choices.map(String) }
    ),
  ];

  // Row-major order (1,2,3 / 4,5,6 / 7,8,9)
  return reindexProblems([col1[0], col2[0], col3[0], col1[1], col2[1], col3[1], col1[2], col2[2], col3[2]]);
}

/**
 * 1-1 1단원 [종합] 둘째 장(step08): 순서(몇째) · 1 큰 수 · 1 작은 수 · 0 (3열 규격, largeInlineBlank)
 * - 1열(1·4·7): 순서(몇째) 알기
 * - 2열(2·5·8): 1 큰 수 · 1 작은 수
 * - 3열(3·6·9): 중간 빈 수의 순서(→) + 0의 이해
 */
function build111CompPage2(stage: ProblemStage, stageName: string): Problem[] {
  const ordinals = ['', '첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째', '아홉째'];

  // Col 1: 순서(몇째)
  const nextK = randInt(2, 6);
  const totals = shuffle([6, 7, 8, 9]).slice(0, 2);
  const f1 = randInt(2, totals[0] - 1);
  const f2 = randInt(2, totals[1] - 1);
  const col1: Problem[] = [
    makeQuiz(
      1,
      stage,
      stageName,
      '순서 알기',
      `앞에서 '${ordinals[nextK]}' 바로 다음은 앞에서 [  ]입니다.`,
      ordinals[nextK + 1],
      { largeInlineBlank: true }
    ),
    makeQuiz(
      4,
      stage,
      stageName,
      '앞·뒤 순서',
      `친구 ${totals[0]}명이 줄을 섰습니다. 앞에서 ${ordinals[f1]}는 뒤에서 몇째일까요?`,
      ordinals[totals[0] - f1 + 1],
      { acceptedAnswers: [ordinals[totals[0] - f1 + 1], `${totals[0] - f1 + 1}`, `${totals[0] - f1 + 1}째`] }
    ),
    makeQuiz(
      7,
      stage,
      stageName,
      '앞·뒤 순서',
      `친구 ${totals[1]}명이 줄을 섰습니다. 앞에서 ${ordinals[f2]}는 뒤에서 몇째일까요?`,
      ordinals[totals[1] - f2 + 1],
      { acceptedAnswers: [ordinals[totals[1] - f2 + 1], `${totals[1] - f2 + 1}`, `${totals[1] - f2 + 1}째`] }
    ),
  ];

  // Col 2: 1 큰 수 · 1 작은 수 (중복 0, largeInlineBlank)
  const upN = randInt(2, 8);
  const downN1 = randInt(2, 9);
  let downN2 = randInt(1, 8);
  while (downN2 === upN) downN2 = randInt(1, 8);
  const col2: Problem[] = [
    makeQuiz(2, stage, stageName, '1 큰 수', `${upN}보다 1 큰 수는 [  ]입니다.`, `${upN + 1}`, { largeInlineBlank: true }),
    makeQuiz(5, stage, stageName, '1 작은 수', `${downN1}보다 1 작은 수는 [  ]입니다.`, `${downN1 - 1}`, { largeInlineBlank: true }),
    makeQuiz(8, stage, stageName, '1 큰 수', `${downN2}보다 1 큰 수는 [  ]입니다.`, `${downN2 + 1}`, { largeInlineBlank: true }),
  ];

  // Col 3: 수의 순서(중간 빈칸) × 2 + 0의 이해 × 1 (largeInlineBlank)
  const midUp = randInt(2, 7);
  const midDown = randInt(3, 8);
  const zeroPrompt = pick([
    '접시에 귤이 2개 있었는데 2개를 다 먹었습니다. 남은 귤은 [  ]개입니다.',
    '상자에 사탕이 3개 있었는데 3개를 모두 꺼냈습니다. 남은 사탕은 [  ]개입니다.',
    '바구니에 사과가 4개 있었는데 4개를 다 나누어 주었습니다. 남은 사과는 [  ]개입니다.',
  ]);
  const col3: Problem[] = [
    makeQuiz(3, stage, stageName, '수의 순서', `빈칸에 알맞은 수를 쓰세요.\n${midUp - 1} → [  ] → ${midUp + 1}`, `${midUp}`, { largeInlineBlank: true }),
    makeQuiz(6, stage, stageName, '수의 순서', `빈칸에 알맞은 수를 쓰세요.\n${midDown + 1} → [  ] → ${midDown - 1}`, `${midDown}`, { largeInlineBlank: true }),
    makeQuiz(9, stage, stageName, '0의 이해', zeroPrompt, '0', { largeInlineBlank: true }),
  ];

  return reindexProblems([col1[0], col2[0], col3[0], col1[1], col2[1], col3[1], col1[2], col2[2], col3[2]]);
}

export function generateUnit_1_1_1_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 7) {
    return build111CompPage1(5, '단원종합');
  }
  if (stepNo === 8) {
    return build111CompPage2(5, '단원종합');
  }
  if (stepNo >= 6) {
    return reindexProblems([
      ...build111CompPage1(5, '단원종합').slice(0, 5),
      ...build111CompPage2(5, '단원종합').slice(0, 4),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const n = randInt(1, 5);
    return idx < 2
      ? makeQuiz(idx + 1, 1, '선수학습', '개수 세기 예열', '점을 세어 수를 쓰세요.', `${n}`, {
          mathVisual: { kind: 'ten-frame', total: n },
        })
      : makeQuiz(idx + 1, 2, '선수학습', '수 순서 예열', `${n} 다음 수는 [  ]입니다.`, `${n + 1}`);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make111Target, stepNo)]);
}

/* ============================================================================
   1-1 4단원. 비교하기 (unit_1_1_4_step01..05, unitId: 1104)
   ============================================================================ */
export const UNIT_1_1_4_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_1_1_4_',
  1104,
  [
    { id: 1, title: '① 어느 것이 더 길까요 (길이 비교)', shortLabel: '길이 비교', example: '세 막대 중 가장 긴 것 · 가장 짧은 것' },
    { id: 2, title: '② 어느 것이 더 무거울까요 (무게 비교)', shortLabel: '무게 비교', example: '시소가 내려간 쪽이 더 무겁다' },
    { id: 3, title: '③ 어느 것이 더 넓을까요 (넓이 비교)', shortLabel: '넓이 비교', example: '격자 칸 수로 더 넓은 모양 찾기' },
    { id: 4, title: '④ 어느 것에 더 많이 담을 수 있을까요 (들이 비교)', shortLabel: '담을 수 있는 양 비교', example: '큰 컵과 작은 컵 비교' },
    { id: 5, title: '⑤ [종합] 비교하기 전체', shortLabel: '[종합] 비교하기', example: '길이 · 무게 · 넓이 · 담을 수 있는 양 총정리' },
  ],
  '9까지의 수 크기 비교, 하나씩 세어 비교하기, 직전 차시 누적 복습'
);

function make114Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      const lens = shuffle([3, 5, 7, 9]).slice(0, 3);
      const bars = [
        { label: '가', length: lens[0] },
        { label: '나', length: lens[1] },
        { label: '다', length: lens[2] },
      ];
      const askLongest = idx % 2 === 0;
      const best = bars.reduce((a, b) => (askLongest ? (b.length > a.length ? b : a) : (b.length < a.length ? b : a)));
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        askLongest ? '가장 긴 것 찾기' : '가장 짧은 것 찾기',
        `세 색테이프 중 가장 ${askLongest ? '긴' : '짧은'} 것은 어느 것일까요?`,
        best.label,
        { mathVisual: { kind: 'shape-2d-set', variant: 'compare-bars', bars } }
      );
    }
    if (stepNo === 2) {
      const pairs = [
        ['수박', '사과'],
        ['책가방', '필통'],
        ['강아지', '병아리'],
        ['호박', '딸기'],
        ['사전', '공책'],
      ];
      const [left, right] = pairs[idx % pairs.length];
      const heavierSide = idx % 2 === 0 ? 'left' : 'right';
      const askHeavy = idx % 3 !== 2;
      const ans = askHeavy
        ? heavierSide === 'left' ? left : right
        : heavierSide === 'left' ? right : left;
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '무게 비교하기',
        `저울을 보고 더 ${askHeavy ? '무거운' : '가벼운'} 것을 쓰세요.`,
        ans,
        { mathVisual: { kind: 'balance-scale', mode: 'tilt', leftLabel: left, rightLabel: right, heavierSide } }
      );
    }
    if (stepNo === 3) {
      const c1 = randInt(2, 4);
      const r1 = randInt(2, 3);
      let c2 = randInt(2, 4);
      let r2 = randInt(2, 3);
      while (c1 * r1 === c2 * r2) {
        c2 = randInt(2, 4);
        r2 = randInt(2, 3);
      }
      const askWider = idx % 2 === 0;
      const ans = askWider
        ? c1 * r1 > c2 * r2 ? '가' : '나'
        : c1 * r1 < c2 * r2 ? '가' : '나';
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '넓이 비교하기',
        `두 종이 중 더 ${askWider ? '넓은' : '좁은'} 것은 어느 것일까요?`,
        ans,
        {
          mathVisual: {
            kind: 'shape-2d-set',
            variant: 'area-grid',
            grids: [
              { label: '가', cols: c1, rows: r1 },
              { label: '나', cols: c2, rows: r2 },
            ],
          },
        }
      );
    }
    // stepNo === 4: 담을 수 있는 양
    const sizes = shuffle([
      { width: 28, height: 34, fillRatio: 0.7 },
      { width: 40, height: 48, fillRatio: 0.7 },
      { width: 52, height: 58, fillRatio: 0.7 },
    ]);
    const cups = [
      { label: '가', ...sizes[0] },
      { label: '나', ...sizes[1] },
      { label: '다', ...sizes[2] },
    ];
    const askMore = idx % 2 === 0;
    const best = cups.reduce((a, b) =>
      askMore ? (b.width * b.height > a.width * a.height ? b : a) : (b.width * b.height < a.width * a.height ? b : a)
    );
    return makeQuiz(
      idx + 1,
      stage,
      stageName,
      '담을 수 있는 양 비교',
      `물을 가장 ${askMore ? '많이' : '적게'} 담을 수 있는 컵은 어느 것일까요?`,
      best.label,
      { mathVisual: { kind: 'shape-2d-set', variant: 'cup-fill', cups } }
    );
  });
}

export function generateUnit_1_1_4_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo >= 5) {
    // 행별 규격 정렬: 1행(길이·길이·들이) / 2행(무게·무게·들이) / 3행(넓이·넓이·들이)
    const lengths = make114Target(1, 2, 5, '단원종합');
    const weights = make114Target(2, 2, 5, '단원종합');
    const areas = make114Target(3, 2, 5, '단원종합');
    const cups = make114Target(4, 3, 5, '단원종합');
    return reindexProblems([
      lengths[0], lengths[1], cups[0],
      weights[0], weights[1], cups[1],
      areas[0], areas[1], cups[2],
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    if (idx < 2) {
      const a = randInt(2, 9);
      let b = randInt(1, 9);
      while (b === a) b = randInt(1, 9);
      return makeQuiz(idx + 1, 1, '선수학습', '수 크기 비교', `${a}  ○  ${b}`, a > b ? '>' : '<');
    }
    const a = randInt(1, 5);
    const b = randInt(1, 4);
    return makeHorizOp(idx + 1, 2, '선수학습', '기초 덧셈', a, '+', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make114Target, stepNo)]);
}

/* ============================================================================
   1-1 5단원. 50까지의 수 (unit_1_1_5_step01..06, unitId: 1105)
   ============================================================================ */
export const UNIT_1_1_5_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_1_1_5_',
  1105,
  [
    { id: 1, title: '① 10과 십몇 알아보기 (11~19)', shortLabel: '10과 십몇', example: '10개 묶음 1개와 낱개 4개 → 14' },
    { id: 2, title: '② 10~19 모으기와 가르기', shortLabel: '10과 낱개 가르기', example: '16은 10과 6' },
    { id: 3, title: '③ 20, 30, 40, 50 알아보기', shortLabel: '몇십 (20~50)', example: '10개씩 묶음 3개 → 30 (서른)' },
    { id: 4, title: '④ 50까지의 수 (묶음과 낱개)', shortLabel: '50까지의 수', example: '10개씩 4묶음과 낱개 7개 → 47' },
    { id: 5, title: '⑤ 50까지의 수 순서와 크기 비교', shortLabel: '순서와 크기 비교', example: '38 ○ 41, 1 큰 수·1 작은 수' },
    { id: 6, title: '⑥ [종합] 10~19와 몇십 (묶음·가르기)', shortLabel: '[종합] 10~19·몇십', example: '십몇 · 10과 낱개 모으기·가르기 · 몇십(20~50)' },
    { id: 7, title: '⑦ [종합] 50까지의 수 순서와 크기 비교', shortLabel: '[종합] 50까지의 수·비교', example: '묶음과 낱개 · 1 큰 수·1 작은 수 · 크기 비교' },
    { id: 8, title: '⑧ [종합] 50까지의 수 전체', shortLabel: '[종합] 50까지의 수 전체', example: '십몇 · 몇십 · 묶음과 낱개 · 크기 비교 총정리' },
  ],
  '9까지의 수 세기, 한 자리 덧셈과 뺄셈, 직전 차시 누적 복습'
);

function make115Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      const ones = randInt(1, 9);
      const val = 10 + ones;
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '수 모형 읽기', '수 모형이 나타내는 수는 얼마일까요?', `${val}`, {
            mathVisual: { kind: 'base-ten-blocks', tens: 1, ones },
          })
        : makeQuiz(idx + 1, stage, stageName, '십몇 쓰기', `10개씩 묶음 1개와 낱개 ${ones}개이면 [  ]입니다.`, `${val}`);
    }
    if (stepNo === 2) {
      const ones = randInt(1, 9);
      const val = 10 + ones;
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '10과 낱개 모으기', '빈칸에 알맞은 수를 쓰세요.', `${val}`, {
            mathVisual: { kind: 'number-bond', whole: val, left: 10, right: ones, missing: 'whole' },
          })
        : makeQuiz(idx + 1, stage, stageName, '10과 낱개 가르기', '빈칸에 알맞은 수를 쓰세요.', `${ones}`, {
            mathVisual: { kind: 'number-bond', whole: val, left: 10, right: ones, missing: 'right' },
          });
    }
    if (stepNo === 3) {
      const tens = pick([2, 3, 4, 5]);
      const val = tens * 10;
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '몇십 세기', '10개씩 묶음이 모두 몇 개인지 세어 수를 쓰세요.', `${val}`, {
            mathVisual: { kind: 'base-ten-blocks', tens, ones: 0 },
          })
        : makeQuiz(idx + 1, stage, stageName, '몇십 읽기', `${val}${eulReul(val)} 읽으면 '${toKorean4Digit(val)}' 또는 '[  ]'입니다.`, toNativeKorean2Digit(val));
    }
    if (stepNo === 4) {
      const tens = randInt(2, 4);
      const ones = randInt(1, 9);
      const val = tens * 10 + ones;
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '묶음과 낱개', '수 모형이 나타내는 수를 쓰세요.', `${val}`, {
            mathVisual: { kind: 'base-ten-blocks', tens, ones },
          })
        : makeQuiz(idx + 1, stage, stageName, '몇십몇 읽기', `10개씩 ${tens}묶음과 낱개 ${ones}개이면 [  ]입니다.`, `${val}`);
    }
    // stepNo === 5: 순서와 크기 비교
    if (idx % 2 === 0) {
      const a = randInt(12, 49);
      let b = randInt(12, 49);
      while (b === a) b = randInt(12, 49);
      return makeQuiz(idx + 1, stage, stageName, '50까지의 수 비교', `${a}  ○  ${b}`, a > b ? '>' : '<');
    }
    const n = randInt(15, 48);
    const askBigger = idx % 4 === 1;
    return makeQuiz(
      idx + 1,
      stage,
      stageName,
      '수의 순서',
      `${n}보다 1 ${askBigger ? '큰' : '작은'} 수는 [  ]입니다.`,
      `${askBigger ? n + 1 : n - 1}`
    );
  });
}

/**
 * 1-1 5단원 [종합] 첫째 장(step06): 10~19 · 몇십 읽고 쓰기 (행별 대칭 3+3+3, largeInlineBlank)
 * - 1행(1·2·3): 10~19 수 모형·묶음과 낱개
 * - 2행(4·5·6): 10과 낱개 모으기·가르기 (number-bond)
 * - 3행(7·8·9): 몇십(20~50) 수 모형 & 우리말 읽기
 */
function build115CompPage1(stage: ProblemStage, stageName: string): Problem[] {
  const onesRow1 = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
  const row1: Problem[] = [
    makeQuiz(1, stage, stageName, '수 모형 읽기', '수 모형이 나타내는 수는 얼마일까요?', `${10 + onesRow1[0]}`, {
      mathVisual: { kind: 'base-ten-blocks', tens: 1, ones: onesRow1[0] },
    }),
    makeQuiz(2, stage, stageName, '십몇 쓰기', `10개씩 묶음 1개와 낱개 ${onesRow1[1]}개이면 [  ]입니다.`, `${10 + onesRow1[1]}`, {
      largeInlineBlank: true,
    }),
    makeQuiz(3, stage, stageName, '수 모형 읽기', '수 모형이 나타내는 수는 얼마일까요?', `${10 + onesRow1[2]}`, {
      mathVisual: { kind: 'base-ten-blocks', tens: 1, ones: onesRow1[2] },
    }),
  ];

  const onesRow2 = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
  const row2: Problem[] = [
    makeQuiz(4, stage, stageName, '10과 낱개 모으기', '빈칸에 알맞은 수를 쓰세요.', `${10 + onesRow2[0]}`, {
      mathVisual: { kind: 'number-bond', whole: 10 + onesRow2[0], left: 10, right: onesRow2[0], missing: 'whole' },
    }),
    makeQuiz(5, stage, stageName, '10과 낱개 가르기', '빈칸에 알맞은 수를 쓰세요.', `${onesRow2[1]}`, {
      mathVisual: { kind: 'number-bond', whole: 10 + onesRow2[1], left: 10, right: onesRow2[1], missing: 'right' },
    }),
    makeQuiz(6, stage, stageName, '10과 낱개 가르기', '빈칸에 알맞은 수를 쓰세요.', `${onesRow2[2]}`, {
      mathVisual: { kind: 'number-bond', whole: 10 + onesRow2[2], left: 10, right: onesRow2[2], missing: 'right' },
    }),
  ];

  const tensPick = shuffle([2, 3, 4, 5]).slice(0, 3);
  const v7 = tensPick[0] * 10;
  const v8 = tensPick[1] * 10;
  const v9 = tensPick[2] * 10;
  const row3: Problem[] = [
    makeQuiz(7, stage, stageName, '몇십 세기', '10개씩 묶음을 세어 수를 쓰세요.', `${v7}`, {
      mathVisual: { kind: 'base-ten-blocks', tens: tensPick[0], ones: 0 },
    }),
    makeQuiz(8, stage, stageName, '몇십 읽기', `${v8}${eulReul(v8)} 우리말로 읽으면 [  ]입니다.`, toNativeKorean2Digit(v8), {
      largeInlineBlank: true,
    }),
    makeQuiz(9, stage, stageName, '몇십 쓰기', `'${toNativeKorean2Digit(v9)}'${eulReul(toNativeKorean2Digit(v9))} 숫자로 쓰면 [  ]입니다.`, `${v9}`, {
      largeInlineBlank: true,
    }),
  ];

  return reindexProblems([...row1, ...row2, ...row3]);
}

/**
 * 1-1 5단원 [종합] 둘째 장(step07): 50까지의 수 순서와 크기 비교 (행별 대칭 3+3+3, largeInlineBlank)
 * - 1행(1·2·3): 50까지의 수 묶음과 낱개 (수 모형 + 빈칸)
 * - 2행(4·5·6): 1 큰 수 · 1 작은 수(십의 자리 경계 포함) · 중간 빈 수의 순서
 * - 3행(7·8·9): 크기 비교(○) × 2 + 4개 중 가장 큰/작은 수 찾기
 */
function build115CompPage2(stage: ProblemStage, stageName: string): Problem[] {
  const tList = shuffle([2, 3, 4]);
  const oList = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
  const row1: Problem[] = [
    makeQuiz(1, stage, stageName, '묶음과 낱개', '수 모형이 나타내는 수를 쓰세요.', `${tList[0] * 10 + oList[0]}`, {
      mathVisual: { kind: 'base-ten-blocks', tens: tList[0], ones: oList[0] },
    }),
    makeQuiz(2, stage, stageName, '몇십몇 쓰기', `10개씩 ${tList[1]}묶음과 낱개 ${oList[1]}개이면 [  ]입니다.`, `${tList[1] * 10 + oList[1]}`, {
      largeInlineBlank: true,
    }),
    makeQuiz(3, stage, stageName, '묶음과 낱개', '수 모형이 나타내는 수를 쓰세요.', `${tList[2] * 10 + oList[2]}`, {
      mathVisual: { kind: 'base-ten-blocks', tens: tList[2], ones: oList[2] },
    }),
  ];

  // 십의 자리 경계값 포함 (19/29/39 + 1, 20/30/40/50 - 1, 중간 빈 뛰어 세기)
  const bUp = pick([19, 29, 39, 49]);
  const bDown = pick([20, 30, 40, 50]);
  const seqSpec = pick([
    { q: '빈칸에 알맞은 수를 쓰세요.\n18 → [  ] → 20', ans: '19' },
    { q: '빈칸에 알맞은 수를 쓰세요.\n29 → [  ] → 31', ans: '30' },
    { q: '빈칸에 알맞은 수를 쓰세요.\n39 → [  ] → 41', ans: '40' },
    { q: '빈칸에 알맞은 수를 쓰세요.\n41 → [  ] → 39', ans: '40' },
  ]);
  const row2: Problem[] = [
    makeQuiz(4, stage, stageName, '1 큰 수', `${bUp}보다 1 큰 수는 [  ]입니다.`, `${bUp + 1}`, { largeInlineBlank: true }),
    makeQuiz(5, stage, stageName, '1 작은 수', `${bDown}보다 1 작은 수는 [  ]입니다.`, `${bDown - 1}`, { largeInlineBlank: true }),
    makeQuiz(6, stage, stageName, '수의 순서', seqSpec.q, seqSpec.ans, { largeInlineBlank: true }),
  ];

  const a1 = randInt(14, 48);
  let b1 = randInt(14, 48);
  while (b1 === a1) b1 = randInt(14, 48);
  const tensSame = randInt(2, 4);
  const onesPair = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2);
  const a2 = tensSame * 10 + onesPair[0];
  const b2 = tensSame * 10 + onesPair[1];
  const pool4 = shuffle([16, 23, 29, 34, 38, 42, 47, 50]).slice(0, 4);
  const askMax = Math.random() < 0.5;
  const best4 = askMax ? Math.max(...pool4) : Math.min(...pool4);
  const row3: Problem[] = [
    makeQuiz(7, stage, stageName, '50까지의 수 비교', `${a1}  ○  ${b1}`, a1 > b1 ? '>' : '<'),
    makeQuiz(8, stage, stageName, '50까지의 수 비교', `${a2}  ○  ${b2}`, a2 > b2 ? '>' : '<'),
    makeQuiz(9, stage, stageName, askMax ? '가장 큰 수 찾기' : '가장 작은 수 찾기', `가장 ${askMax ? '큰' : '작은'} 수에 O 하세요.`, `${best4}`, {
      choiceItems: pool4.map(String),
    }),
  ];

  return reindexProblems([...row1, ...row2, ...row3]);
}

export function generateUnit_1_1_5_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 6) {
    return build115CompPage1(5, '종합평가');
  }
  if (stepNo === 7) {
    return build115CompPage2(5, '종합평가');
  }
  if (stepNo >= 8) {
    return reindexProblems([
      ...build115CompPage1(5, '단원종합').slice(0, 5),
      ...build115CompPage2(5, '단원종합').slice(0, 4),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = randInt(2, 6);
    const b = randInt(1, 9 - a);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '한 자리 덧셈', a, '+', b)
      : makeHorizOp(idx + 1, 2, '선수학습', '한 자리 뺄셈', a + b, '-', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make115Target, stepNo)]);
}

/* ============================================================================
   1-2 1단원. 100까지의 수 (unit_1_2_1_step01..06, unitId: 1201)
   ============================================================================ */
export const UNIT_1_2_1_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_1_2_1_',
  1201,
  [
    { id: 1, title: '① 60, 70, 80, 90 (몇십 읽기·쓰기)', shortLabel: '몇십 (60~90)', example: '10개씩 7묶음 → 70 (일흔)' },
    { id: 2, title: '② 99까지의 수 (10개씩 묶음과 낱개)', shortLabel: '99까지의 수', example: '10이 8개, 1이 6개 → 86' },
    { id: 3, title: '③ 100까지의 수 순서와 1 큰 수·1 작은 수', shortLabel: '수의 순서', example: '99보다 1 큰 수 → 100' },
    { id: 4, title: '④ 두 수의 크기 비교하기 (100까지)', shortLabel: '크기 비교', example: '74 ○ 69, 가장 큰 수 찾기' },
    { id: 5, title: '⑤ 짝수와 홀수 · 뛰어 세기', shortLabel: '짝수·홀수·뛰어 세기', example: '2씩·5씩·10씩 뛰어 세기' },
    { id: 6, title: '⑥ [종합] 100까지의 수 읽고 쓰기 (고유어 ↔ 숫자)', shortLabel: '[종합] 고유어 수사 ↔ 숫자', example: '예순다섯 ↔ 65, 일흔 ↔ 70, 아흔둘 ↔ 92' },
    { id: 7, title: '⑦ [종합] 1·10 큰 수·작은 수와 뛰어 세기', shortLabel: '[종합] 경계값 · 뛰어 세기', example: '69보다 1 큰 수, 80보다 1 작은 수, 68 → [ ] → 70' },
    { id: 8, title: '⑧ [종합] 100까지의 수 전체', shortLabel: '[종합] 100까지의 수 전체', example: '고유어 수사 ↔ 숫자 · 경계값 · 뛰어 세기 총정리' },
  ],
  '50까지의 수, 한 자리 덧셈과 뺄셈, 직전 차시 누적 복습'
);

/**
 * 1-2 1단원 [종합] 첫째 장(step06): 고유어 수사(쉰~아흔아홉) ↔ 숫자 변환 9문항 (중복 0, 수 모형 없음)
 */
function build121CompPage1(stage: ProblemStage, stageName: string): Problem[] {
  const tensOnlyPool = [50, 60, 70, 80, 90];
  const mixedPool: number[] = [];
  for (let n = 51; n <= 99; n++) {
    if (n % 10 !== 0) mixedPool.push(n);
  }
  const pickedTens = shuffle(tensOnlyPool).slice(0, 3);
  const pickedMixed = shuffle(mixedPool).slice(0, 6);
  const chosenNums = shuffle([...pickedTens, ...pickedMixed]);

  // 1번 문항은 두 자리 고유어(예: 예순다섯 → 65) 대표 예시로 고정 배치
  const firstMixedIdx = chosenNums.findIndex(n => n % 10 !== 0);
  if (firstMixedIdx > 0) {
    [chosenNums[0], chosenNums[firstMixedIdx]] = [chosenNums[firstMixedIdx], chosenNums[0]];
  }

  return chosenNums.map((val, idx) => {
    const word = toNativeKorean2Digit(val);
    const toNumber = idx % 2 === 0;
    if (toNumber) {
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '고유어 → 숫자',
        `'${word}'${eulReul(word)} 숫자로 쓰면 [  ]입니다.`,
        `${val}`,
        { largeInlineBlank: true }
      );
    }
    return makeQuiz(
      idx + 1,
      stage,
      stageName,
      '숫자 → 고유어',
      `${val}${eulReul(val)} 우리말로 읽으면 [  ]입니다.`,
      word,
      { largeInlineBlank: true }
    );
  });
}

/**
 * 1-2 1단원 [종합] 둘째 장(step07): 기초학력 오답률 최상위 2유형 고정 (중복 0, 수 모형 없음)
 * - 유형 A (5문항): 십의 자리가 바뀌는 경계값의 1 큰 수 / 1 작은 수 & 10 큰 수 / 10 작은 수
 * - 유형 B (4문항): 중간이 빈 뛰어 세기 (예: 68 → [ ] → 70, 55 → [ ] → 45)
 */
function build121CompPage2(stage: ProblemStage, stageName: string): Problem[] {
  type Spec = { subtitle: string; q: string; ans: string };

  const typeAPool: Spec[] = [
    // 1 큰 수 (일의 자리가 9 -> 십의 자리 올림 경계)
    ...[59, 69, 79, 89, 99].map(n => ({
      subtitle: '경계값 1 큰 수',
      q: `${n}보다 1 큰 수는 [  ]입니다.`,
      ans: `${n + 1}`,
    })),
    // 1 작은 수 (일의 자리가 0 -> 십의 자리 내림 경계)
    ...[60, 70, 80, 90, 100].map(n => ({
      subtitle: '경계값 1 작은 수',
      q: `${n}보다 1 작은 수는 [  ]입니다.`,
      ans: `${n - 1}`,
    })),
    // 10 큰 수 (경계값 59/69/79/89, 60/70/80/90)
    ...[59, 69, 79, 89, 60, 70, 80, 90].map(n => ({
      subtitle: '10 큰 수',
      q: `${n}보다 10 큰 수는 [  ]입니다.`,
      ans: `${n + 10}`,
    })),
    // 10 작은 수 (경계값 60/70/80/90/100, 69/79/89)
    ...[60, 70, 80, 90, 100, 69, 79, 89].map(n => ({
      subtitle: '10 작은 수',
      q: `${n}보다 10 작은 수는 [  ]입니다.`,
      ans: `${n - 10}`,
    })),
  ];

  // 1 큰 수, 1 작은 수, 10 큰 수, 10 작은 수 각 1문항씩 + 1문항 추가 (총 5문항, 중복 0)
  const a1Up = pick(typeAPool.slice(0, 5));
  const a1Down = pick(typeAPool.slice(5, 10));
  const a10Up = pick(typeAPool.slice(10, 18));
  const a10Down = pick(typeAPool.slice(18, 26));
  const aExtraPool = typeAPool.filter(
    item =>
      item.q !== a1Up.q &&
      item.q !== a1Down.q &&
      item.q !== a10Up.q &&
      item.q !== a10Down.q
  );
  const typeAItems = [a1Up, a1Down, a10Up, a10Down, pick(aExtraPool)];

  // 유형 B: 중간이 빈 뛰어 세기 (앞뒤 방향 및 1·2·5·10 간격 균형, 십의 자리 경계 포함)
  const typeBPool: Spec[] = [
    // 1씩 커지기 / 작아지기 (십의 자리 경계)
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n68 → [  ] → 70', ans: '69' },
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n79 → [  ] → 81', ans: '80' },
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n81 → [  ] → 79', ans: '80' },
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n91 → [  ] → 89', ans: '90' },
    // 2씩 커지기 / 작아지기
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n68 → [  ] → 72', ans: '70' },
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n78 → [  ] → 82', ans: '80' },
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n72 → [  ] → 68', ans: '70' },
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n86 → [  ] → 82', ans: '84' },
    // 5씩 커지기 / 작아지기
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n55 → [  ] → 45', ans: '50' },
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n65 → [  ] → 75', ans: '70' },
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n85 → [  ] → 75', ans: '80' },
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n75 → [  ] → 85', ans: '80' },
    // 10씩 커지기 / 작아지기
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n60 → [  ] → 80', ans: '70' },
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n90 → [  ] → 70', ans: '80' },
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n57 → [  ] → 77', ans: '67' },
    { subtitle: '중간 빈 뛰어 세기', q: '빈칸에 알맞은 수를 쓰세요.\n84 → [  ] → 64', ans: '74' },
  ];

  // 1씩, 2씩, 5씩, 10씩 각 1문항씩 추출 (총 4문항, 중복 0)
  const typeBItems = [
    pick(typeBPool.slice(0, 4)),
    pick(typeBPool.slice(4, 8)),
    pick(typeBPool.slice(8, 12)),
    pick(typeBPool.slice(12, 16)),
  ];

  // 교차 배치 (1번은 십의 자리 경계값 1 큰/작은 수 예시)
  const ordered: Spec[] = [
    typeAItems[0],
    typeBItems[0],
    typeAItems[1],
    typeBItems[1],
    typeAItems[2],
    typeBItems[2],
    typeAItems[3],
    typeBItems[3],
    typeAItems[4],
  ];

  return ordered.map((item, idx) =>
    makeQuiz(idx + 1, stage, stageName, item.subtitle, item.q, item.ans, {
      largeInlineBlank: true,
    })
  );
}

function make121Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      const tens = pick([6, 7, 8, 9]);
      const val = tens * 10;
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '몇십 세기', '수 모형이 나타내는 수는 얼마일까요?', `${val}`, {
            mathVisual: { kind: 'base-ten-blocks', tens, ones: 0 },
          })
        : makeQuiz(idx + 1, stage, stageName, '몇십 읽기', `'${toNativeKorean2Digit(val)}'${eulReul(toNativeKorean2Digit(val))} 숫자로 쓰면 [  ]입니다.`, `${val}`);
    }
    if (stepNo === 2) {
      const tens = randInt(5, 9);
      const ones = randInt(1, 9);
      const val = tens * 10 + ones;
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '수 모형 읽기', '수 모형이 나타내는 수를 쓰세요.', `${val}`, {
            mathVisual: { kind: 'base-ten-blocks', tens, ones },
          })
        : makeQuiz(idx + 1, stage, stageName, '묶음과 낱개', `10이 ${tens}개, 1이 ${ones}개인 수는 [  ]입니다.`, `${val}`);
    }
    if (stepNo === 3) {
      if (idx === 0) {
        return makeQuiz(idx + 1, stage, stageName, '100 알기', '99보다 1 큰 수는 [  ]입니다.', '100');
      }
      const n = randInt(52, 98);
      const askNext = idx % 2 === 0;
      return makeQuiz(idx + 1, stage, stageName, '수의 순서', `${n}보다 1 ${askNext ? '큰' : '작은'} 수는 [  ]입니다.`, `${askNext ? n + 1 : n - 1}`);
    }
    if (stepNo === 4) {
      if (idx % 2 === 0) {
        const a = randInt(51, 99);
        let b = randInt(51, 99);
        while (b === a) b = randInt(51, 99);
        return makeQuiz(idx + 1, stage, stageName, '두 수 크기 비교', `${a}  ○  ${b}`, a > b ? '>' : '<');
      }
      const cands = shuffle([54, 62, 68, 73, 79, 85, 91, 97]).slice(0, 4);
      const askMax = idx % 4 === 1;
      const ans = askMax ? Math.max(...cands) : Math.min(...cands);
      return makeQuiz(idx + 1, stage, stageName, '가장 큰·작은 수', `가장 ${askMax ? '큰' : '작은'} 수에 O 하세요.`, `${ans}`, {
        choiceItems: cands.map(String),
      });
    }
    // stepNo === 5: 짝수·홀수 & 뛰어 세기
    if (idx % 2 === 0) {
      const step = pick([2, 5, 10]);
      const start = step === 10 ? randInt(1, 5) * 10 + randInt(1, 9) : randInt(20, 60);
      const seq = [start, start + step, start + step * 2, start + step * 3];
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        `${step}씩 뛰어 세기`,
        `${step}씩 뛰어 세어 빈칸에 알맞은 수를 쓰세요.\n${seq[0]} → ${seq[1]} → ${seq[2]} → [  ]`,
        `${seq[3]}`
      );
    }
    const base = randInt(10, 40);
    const askEven = idx % 4 === 1;
    const vals = shuffle([base * 2, base * 2 + 1, base * 2 + 3, base * 2 + 5]);
    const evenVals = shuffle([base * 2 + 1, base * 2 + 2, base * 2 + 4, base * 2 + 6]);
    const list = askEven ? vals : evenVals;
    const ans = list.find(v => (askEven ? v % 2 === 0 : v % 2 === 1))!;
    return makeQuiz(idx + 1, stage, stageName, '짝수와 홀수', `다음 중 ${askEven ? '짝수' : '홀수'}에 O 하세요.`, `${ans}`, {
      choiceItems: list.map(String),
    });
  });
}

export function generateUnit_1_2_1_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 6) {
    return reindexProblems(build121CompPage1(5, '종합평가'));
  }
  if (stepNo === 7) {
    return reindexProblems(build121CompPage2(5, '종합평가'));
  }
  if (stepNo >= 8) {
    const p1 = build121CompPage1(5, '단원종합').slice(0, 4);
    const p2 = build121CompPage2(5, '단원종합').slice(0, 5);
    return reindexProblems([...p1, ...p2]);
  }
  const prereq = generateUniqueItems(4, idx => {
    if (idx < 2) {
      const t = randInt(2, 4);
      const o = randInt(1, 9);
      return makeQuiz(idx + 1, 1, '선수학습', '50까지의 수 복습', `10이 ${t}개, 1이 ${o}개인 수는 [  ]입니다.`, `${t * 10 + o}`);
    }
    const a = randInt(3, 8);
    const b = randInt(1, 9 - a);
    return makeHorizOp(idx + 1, 2, '선수학습', '기초 덧셈', a, '+', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make121Target, stepNo)]);
}

/* ============================================================================
   2-1 1단원. 세 자리 수 (unit_2_1_1_step01..06, unitId: 2101)
   ============================================================================ */
export const UNIT_2_1_1_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_2_1_1_',
  2101,
  [
    { id: 1, title: '① 100과 몇백 알아보기', shortLabel: '100과 몇백', example: '100이 4개 → 400, 10이 10개 → 100' },
    { id: 2, title: '② 세 자리 수의 자릿값 (백·십·일의 자리)', shortLabel: '세 자리 수 자릿값', example: '358에서 5는 50을 나타냄' },
    { id: 3, title: '③ 세 자리 수 읽기와 쓰기 (0 포함)', shortLabel: '읽기와 쓰기', example: '사백칠 → 407, 620 → 육백이십' },
    { id: 4, title: '④ 세 자리 수 뛰어 세기 (1·10·100씩)', shortLabel: '뛰어 세기', example: '245 → 345 → 445 → 545' },
    { id: 5, title: '⑤ 세 자리 수 크기 비교와 수 만들기', shortLabel: '크기 비교', example: '538 ○ 542, 수 카드로 가장 큰 수' },
    { id: 6, title: '⑥ [종합] 세 자리 수 자릿값과 읽고 쓰기', shortLabel: '[종합] 자릿값·읽고 쓰기', example: '100과 몇백 · 백·십·일의 자리 · 0 포함 읽고 쓰기' },
    { id: 7, title: '⑦ [종합] 세 자리 수 뛰어 세기와 크기 비교', shortLabel: '[종합] 뛰어 세기·크기 비교', example: '1·10·100씩 뛰어 세기 · 크기 비교 · 수 카드 만들기' },
    { id: 8, title: '⑧ [종합] 세 자리 수 전체', shortLabel: '[종합] 세 자리 수 전체', example: '몇백 · 자릿값 · 읽기·쓰기 · 뛰어 세기 · 비교 총정리' },
  ],
  '100까지의 수, 두 자리 덧셈과 뺄셈, 직전 차시 누적 복습'
);

function make211Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      if (idx % 2 === 0) {
        const h = randInt(2, 5);
        return makeQuiz(idx + 1, stage, stageName, '몇백 모형 세기', '수 모형이 나타내는 수는 얼마일까요?', `${h * 100}`, {
          mathVisual: { kind: 'base-ten-blocks', hundreds: h, tens: 0, ones: 0 },
        });
      }
      const h = randInt(2, 9);
      return makeQuiz(idx + 1, stage, stageName, '몇백 이해', `100이 ${h}개인 수는 [  ]입니다.`, `${h * 100}`);
    }
    if (stepNo === 2) {
      if (idx % 2 === 0) {
        const h = randInt(1, 5);
        const t = randInt(1, 7);
        const o = randInt(1, 8);
        const val = h * 100 + t * 10 + o;
        return makeQuiz(idx + 1, stage, stageName, '수 모형 읽기', '수 모형이 나타내는 세 자리 수를 쓰세요.', `${val}`, {
          mathVisual: { kind: 'base-ten-blocks', hundreds: h, tens: t, ones: o },
        });
      }
      const [h, t, o] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
      const val = h * 100 + t * 10 + o;
      const askHundred = idx % 4 === 1;
      const digit = askHundred ? h : t;
      const placeVal = askHundred ? h * 100 : t * 10;
      return makeQuiz(idx + 1, stage, stageName, '자릿값', `${val}에서 숫자 ${digit}${iGa(digit)} 나타내는 값은 [  ]입니다.`, `${placeVal}`);
    }
    if (stepNo === 3) {
      const h = randInt(1, 9);
      const t = idx % 2 === 0 ? 0 : randInt(1, 9);
      const o = idx % 2 === 0 ? randInt(1, 9) : 0;
      const val = h * 100 + t * 10 + o;
      const read = toKorean4Digit(val);
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '세 자리 수 쓰기', `'${read}'${eulReul(read)} 숫자로 쓰면 [  ]입니다.`, `${val}`)
        : makeQuiz(idx + 1, stage, stageName, '세 자리 수 읽기', `${val}${eulReul(val)} 한글로 읽어 쓰세요.`, read);
    }
    if (stepNo === 4) {
      const step = pick([1, 10, 100]);
      const start = randInt(120, 580);
      const seq = [start, start + step, start + step * 2, start + step * 3];
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        `${step}씩 뛰어 세기`,
        `규칙에 따라 빈칸에 알맞은 수를 쓰세요.\n${seq[0]} → ${seq[1]} → ${seq[2]} → [  ]`,
        `${seq[3]}`
      );
    }
    // stepNo === 5: 크기 비교 & 수 카드
    if (idx % 2 === 0) {
      const h = randInt(2, 8);
      const a = h * 100 + randInt(11, 89);
      let b = h * 100 + randInt(11, 89);
      while (b === a) b = h * 100 + randInt(11, 89);
      return makeQuiz(idx + 1, stage, stageName, '세 자리 수 비교', `${a}  ○  ${b}`, a > b ? '>' : '<');
    }
    const cards = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
    const askMax = idx % 4 === 1;
    const sorted = [...cards].sort((x, y) => (askMax ? y - x : x - y));
    const ans = sorted[0] * 100 + sorted[1] * 10 + sorted[2];
    return makeQuiz(
      idx + 1,
      stage,
      stageName,
      '수 카드로 세 자리 수 만들기',
      `수 카드 [${cards.join('], [')}]을 한 번씩 사용하여 만들 수 있는 가장 ${askMax ? '큰' : '작은'} 세 자리 수는 [  ]입니다.`,
      `${ans}`
    );
  });
}

export function generateUnit_2_1_1_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 6) {
    return reindexProblems([
      ...make211Target(1, 2, 5, '종합평가'),
      ...make211Target(2, 4, 5, '종합평가'),
      ...make211Target(3, 3, 5, '종합평가'),
    ]);
  }
  if (stepNo === 7) {
    return reindexProblems([
      ...make211Target(4, 4, 5, '종합평가'),
      ...make211Target(5, 5, 5, '종합평가'),
    ]);
  }
  if (stepNo >= 8) {
    return reindexProblems([
      ...make211Target(1, 1, 5, '단원종합'),
      ...make211Target(2, 2, 5, '단원종합'),
      ...make211Target(3, 2, 5, '단원종합'),
      ...make211Target(4, 2, 5, '단원종합'),
      ...make211Target(5, 2, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    if (idx < 2) {
      const a = randInt(12, 48);
      const b = randInt(11, 39);
      return makeHorizOp(idx + 1, 1, '선수학습', '두 자리 덧셈', a, '+', b);
    }
    const a = randInt(45, 95);
    const b = randInt(12, 38);
    return makeHorizOp(idx + 1, 2, '선수학습', '두 자리 뺄셈', a, '-', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make211Target, stepNo)]);
}

/* ============================================================================
   2-2 1단원. 네 자리 수 (unit_2_2_1_step01..06, unitId: 2201)
   ============================================================================ */
export const UNIT_2_2_1_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_2_2_1_',
  2201,
  [
    { id: 1, title: '① 1000과 몇천 알아보기', shortLabel: '1000과 몇천', example: '100이 10개 → 1000, 1000이 6개 → 6000' },
    { id: 2, title: '② 네 자리 수의 자릿값 (천·백·십·일)', shortLabel: '네 자리 수 자릿값', example: '4372에서 3은 300을 나타냄' },
    { id: 3, title: '③ 네 자리 수 읽기와 쓰기 (0 포함)', shortLabel: '읽기와 쓰기', example: '오천육십사 → 5064' },
    { id: 4, title: '④ 네 자리 수 뛰어 세기 (1000·100·10씩)', shortLabel: '뛰어 세기', example: '2350 → 3350 → 4350' },
    { id: 5, title: '⑤ 네 자리 수 크기 비교하기', shortLabel: '크기 비교', example: '4285 ○ 4258, 가장 큰 수 만들기' },
    { id: 6, title: '⑥ [종합] 네 자리 수 읽고 쓰기 (한글 ↔ 숫자)', shortLabel: '[종합] 네 자리 수 읽고 쓰기', example: '사천오십사 → 4054, 7105 → 칠천백오' },
    { id: 7, title: '⑦ [종합] 네 자리 수 자릿값과 뛰어 세기', shortLabel: '[종합] 자릿값 · 뛰어 세기', example: '4526에서 5의 값 = 500, 3980 ↓ 3990 ↓ 4000' },
    { id: 8, title: '⑧ [종합] 네 자리 수 전체', shortLabel: '[종합] 네 자리 수 전체', example: '몇천 · 자릿값 · 읽기·쓰기 · 뛰어 세기 · 비교 총정리' },
  ],
  '세 자리 수의 자릿값, 두·세 자리 덧셈과 뺄셈, 직전 차시 누적 복습'
);

function make221Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      if (idx % 2 === 0) {
        const k = randInt(2, 9);
        return makeQuiz(idx + 1, stage, stageName, '몇천 알기', `1000이 ${k}개인 수는 [  ]입니다.`, `${k * 1000}`);
      }
      const add = pick([1, 10, 100]);
      const base = 1000 - add;
      return makeQuiz(idx + 1, stage, stageName, '1000 만들기', `${base}보다 ${add} 큰 수는 [  ]입니다.`, '1000');
    }
    if (stepNo === 2) {
      const [th, hu, te, on] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
      const val = th * 1000 + hu * 100 + te * 10 + on;
      if (idx % 2 === 0) {
        return makeQuiz(idx + 1, stage, stageName, '네 자리 수 구성', `1000이 ${th}개, 100이 ${hu}개, 10이 ${te}개, 1이 ${on}개인 수는 [  ]입니다.`, `${val}`);
      }
      const pickThousand = idx % 4 === 1;
      const d = pickThousand ? th : hu;
      return makeQuiz(idx + 1, stage, stageName, '자릿값', `${val}에서 숫자 ${d}${iGa(d)} 나타내는 값은 [  ]입니다.`, `${pickThousand ? th * 1000 : hu * 100}`);
    }
    if (stepNo === 3) {
      const th = randInt(1, 9);
      const hu = idx % 3 === 0 ? 0 : randInt(1, 9);
      const te = idx % 3 === 1 ? 0 : randInt(1, 9);
      const on = idx % 3 === 2 ? 0 : randInt(1, 9);
      const val = th * 1000 + hu * 100 + te * 10 + on;
      const read = toKorean4Digit(val);
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '네 자리 수 쓰기', `'${read}'${eulReul(read)} 숫자로 쓰면 [  ]입니다.`, `${val}`)
        : makeQuiz(idx + 1, stage, stageName, '네 자리 수 읽기', `${val}${eulReul(val)} 한글로 읽어 쓰세요.`, read);
    }
    if (stepNo === 4) {
      const step = pick([10, 100, 1000]);
      const start = step === 1000 ? randInt(1, 5) * 1000 + randInt(110, 850) : randInt(2100, 7400);
      const seq = [start, start + step, start + step * 2, start + step * 3];
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        `${step}씩 뛰어 세기`,
        `규칙에 따라 빈칸에 알맞은 수를 쓰세요.\n${seq[0]} → ${seq[1]} → ${seq[2]} → [  ]`,
        `${seq[3]}`
      );
    }
    // stepNo === 5: 크기 비교
    if (idx % 2 === 0) {
      const th = randInt(2, 8);
      const hu = randInt(1, 9);
      const a = th * 1000 + hu * 100 + randInt(11, 89);
      let b = th * 1000 + hu * 100 + randInt(11, 89);
      while (b === a) b = th * 1000 + hu * 100 + randInt(11, 89);
      return makeQuiz(idx + 1, stage, stageName, '네 자리 수 비교', `${a}  ○  ${b}`, a > b ? '>' : '<');
    }
    const cards = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
    const askMax = idx % 4 === 1;
    const sorted = [...cards].sort((x, y) => (askMax ? y - x : x - y));
    const ans = sorted[0] * 1000 + sorted[1] * 100 + sorted[2] * 10 + sorted[3];
    return makeQuiz(
      idx + 1,
      stage,
      stageName,
      '네 자리 수 만들기',
      `수 카드 [${cards.join('], [')}]을 한 번씩 써서 만든 가장 ${askMax ? '큰' : '작은'} 네 자리 수는 [  ]입니다.`,
      `${ans}`
    );
  });
}

export function generateUnit_2_2_1_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  // 2-2 1단원 첫째 장: 한글 ↔ 숫자 양방향 변환 단일 유형 통일
  // 1·2열(1,2,4,5,7,8번)=한글→숫자, 3열(3,6,9번)=숫자→한글(가로 확장 답안 칸)
  if (stepNo === 6) {
    const usedVals = new Set<number>();
    const pick4Digit = (zeroPattern: 'h0' | 't0' | 'ht0' | 'o0' | 'full'): number => {
      for (let attempt = 0; attempt < 60; attempt++) {
        const th = randInt(1, 9);
        const hu = zeroPattern === 'h0' || zeroPattern === 'ht0' ? 0 : randInt(1, 9);
        const te = zeroPattern === 't0' || zeroPattern === 'ht0' ? 0 : randInt(1, 9);
        const on = zeroPattern === 'o0' ? 0 : randInt(1, 9);
        const val = th * 1000 + hu * 100 + te * 10 + on;
        if (!usedVals.has(val)) {
          usedVals.add(val);
          return val;
        }
      }
      const fallback = 4054 + usedVals.size * 111;
      usedVals.add(fallback);
      return fallback;
    };

    // 1번 예시=중간 0 함정(예: 사천오십사→4054), 7번 학생 재풀이=중간 0 함정
    const patterns: ('h0' | 't0' | 'ht0' | 'o0' | 'full')[] = [
      'h0',   // #1 (1열, 한글→숫자 예시)
      't0',   // #2 (2열, 한글→숫자)
      't0',   // #3 (3열, 숫자→한글 예: 7105)
      'full', // #4 (1열, 한글→숫자)
      'ht0',  // #5 (2열, 한글→숫자)
      'h0',   // #6 (3열, 숫자→한글)
      'h0',   // #7 (1열, 한글→숫자 재풀이)
      'o0',   // #8 (2열, 한글→숫자)
      'full', // #9 (3열, 숫자→한글)
    ];

    return patterns.map((pat, idx) => {
      const no = idx + 1;
      const val = pick4Digit(pat);
      const read = toKorean4Digit(val);
      const isCol3 = no % 3 === 0;
      if (isCol3) {
        return makeQuiz(
          no,
          5,
          '종합평가',
          '숫자 → 한글 쓰기',
          `${val}${eulReul(val)} 한글로 쓰세요.`,
          read,
          { wideAnswerBox: true }
        );
      }
      return makeQuiz(
        no,
        5,
        '종합평가',
        '한글 → 숫자 쓰기',
        `'${read}'${eulReul(read)} 숫자로 쓰세요.\n[   ]`,
        `${val}`
      );
    });
  }

  // 2-2 1단원 둘째 장: 1열(1,4,7번)=자릿값, 2·3열(2,3,5,6,8,9번)=경계값 수직 3행 뛰어 세기
  if (stepNo === 7) {
    const usedPvVals = new Set<number>();
    const pvPlaces: Array<'hundred' | 'thousand' | 'ten'> = ['hundred', 'thousand', 'ten'];
    let pvIdx = 0;

    const makePlaceValueItem = (no: number): Problem => {
      const place = pvPlaces[pvIdx++ % pvPlaces.length];
      let val = 4526;
      let digit = 5;
      let ans = 500;
      for (let attempt = 0; attempt < 50; attempt++) {
        const [th, hu, te, on] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
        const cand = th * 1000 + hu * 100 + te * 10 + on;
        if (!usedPvVals.has(cand)) {
          usedPvVals.add(cand);
          val = cand;
          if (place === 'thousand') {
            digit = th;
            ans = th * 1000;
          } else if (place === 'hundred') {
            digit = hu;
            ans = hu * 100;
          } else {
            digit = te;
            ans = te * 10;
          }
          break;
        }
      }
      return makeQuiz(
        no,
        5,
        '종합평가',
        '네 자리 수 자릿값',
        `${val}에서 숫자 ${digit}${iGa(digit)} 나타내는 값은?\n[   ]`,
        `${ans}`
      );
    };

    // 십·백·천의 자리가 한 번에 넘어가는 경계값 뛰어 세기 풀 (중복 없음)
    const boundaryPool: Array<{ values: [number, number, number]; step: number }> = shuffle([
      { values: [3980, 3990, 4000], step: 10 },
      { values: [6980, 6990, 7000], step: 10 },
      { values: [2990, 3000, 3010], step: 10 },
      { values: [4990, 5000, 5010], step: 10 },
      { values: [7985, 7995, 8005], step: 10 },
      { values: [1990, 2000, 2010], step: 10 },
      { values: [2800, 2900, 3000], step: 100 },
      { values: [5900, 6000, 6100], step: 100 },
      { values: [7850, 7950, 8050], step: 100 },
      { values: [3920, 4020, 4120], step: 100 },
      { values: [8800, 8900, 9000], step: 100 },
      { values: [3998, 3999, 4000], step: 1 },
      { values: [5999, 6000, 6001], step: 1 },
      { values: [2499, 2500, 2501], step: 1 },
      { values: [6899, 6900, 6901], step: 1 },
    ]);

    const pickedBoundaries = boundaryPool.slice(0, 6);
    // 끝 칸 빈칸 3개 + 중간 칸 빈칸 3개 혼합 배치
    const blankIndices: Array<1 | 2> = [2, 1, 2, 1, 2, 1];
    let skipIdx = 0;

    const problems: Problem[] = [];
    for (let i = 0; i < 9; i++) {
      const no = i + 1;
      if (no % 3 === 1) {
        problems.push(makePlaceValueItem(no));
      } else {
        const b = pickedBoundaries[skipIdx];
        const blankIndex = blankIndices[skipIdx];
        skipIdx++;
        const ans = b.values[blankIndex];
        problems.push(
          makeQuiz(
            no,
            5,
            '종합평가',
            `${b.step}씩 뛰어 세기`,
            '빈칸에 알맞은 수를 쓰세요.',
            `${ans}`,
            {
              displayStr: `${b.values[0]} → ${b.values[1]} → ${b.values[2]} (빈칸 ${blankIndex + 1})`,
              mathVisual: {
                kind: 'vertical-skip-count',
                values: b.values,
                blankIndex,
              },
            }
          )
        );
      }
    }
    return problems;
  }
  if (stepNo >= 8) {
    return reindexProblems([
      ...make221Target(1, 1, 5, '단원종합'),
      ...make221Target(2, 2, 5, '단원종합'),
      ...make221Target(3, 2, 5, '단원종합'),
      ...make221Target(4, 2, 5, '단원종합'),
      ...make221Target(5, 2, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    if (idx < 2) {
      const h = randInt(2, 8);
      const t = randInt(1, 9);
      const o = randInt(1, 9);
      return makeQuiz(idx + 1, 1, '선수학습', '세 자리 수 복습', `100이 ${h}개, 10이 ${t}개, 1이 ${o}개인 수는 [  ]입니다.`, `${h * 100 + t * 10 + o}`);
    }
    const a = randInt(2, 9);
    const b = randInt(2, 9);
    return makeHorizOp(idx + 1, 2, '선수학습', '기초 곱셈', a, '×', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make221Target, stepNo)]);
}

/* ============================================================================
   4-1 1단원. 큰 수 (unit_4_1_1_step01..09, unitId: 4101)
   ============================================================================ */
export const UNIT_4_1_1_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_4_1_1_',
  4101,
  [
    { id: 1, title: '① 만과 다섯 자리 수 알아보기', shortLabel: '만과 다섯 자리 수', example: '1000이 10개 → 10000, 42500 읽기' },
    { id: 2, title: '② 십만, 백만, 천만 (만 단위 자릿값)', shortLabel: '십만·백만·천만', example: '3580만 → 35800000' },
    { id: 3, title: '③ 억의 이해와 읽기·쓰기', shortLabel: '억 알아보기', example: '1000만이 10개 → 1억, 4억 2500만' },
    { id: 4, title: '④ 조의 이해와 읽기·쓰기', shortLabel: '조 알아보기', example: '1000억이 10개 → 1조, 7조 3400억' },
    { id: 5, title: '⑤ 큰 수의 뛰어 세기 (만·십만·억 단위)', shortLabel: '큰 수 뛰어 세기', example: '23000 → 33000 → 43000' },
    { id: 6, title: '⑥ 큰 수의 크기 비교하기', shortLabel: '큰 수 크기 비교', example: '4580000 ○ 4529000' },
    { id: 7, title: '⑦ [종합] 만 · 억 · 조 읽기와 자릿값', shortLabel: '[종합] 만·억·조와 자릿값', example: '다섯 자리 수 · 천만 · 억 · 조 읽기와 쓰기' },
    { id: 8, title: '⑧ [종합] 큰 수의 뛰어 세기와 크기 비교', shortLabel: '[종합] 뛰어 세기와 크기 비교', example: '만·십만·백만 뛰어 세기와 억·만 크기 비교' },
    { id: 9, title: '⑨ [종합] 1단원 큰 수 전체', shortLabel: '[종합] 큰 수 전체', example: '만·억·조 + 뛰어 세기 + 크기 비교 총정리' },
  ],
  '네 자리 수 자릿값, 10배·100배 곱셈, 직전 차시 누적 복습'
);

function make411Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      if (idx % 2 === 0) {
        const man = randInt(2, 9);
        const rest = randInt(1, 9) * 1000 + randInt(1, 9) * 100;
        const val = man * 10000 + rest;
        return makeQuiz(idx + 1, stage, stageName, '다섯 자리 수 구성', `10000이 ${man}개, 1000이 ${Math.floor(rest / 1000)}개, 100이 ${Math.floor((rest % 1000) / 100)}개인 수는 [  ]입니다.`, `${val}`);
      }
      const sub = pick([10, 100, 1000]);
      return makeQuiz(idx + 1, stage, stageName, '10000 만들기', `${10000 - sub}보다 ${sub} 큰 수는 [  ]입니다.`, '10000');
    }
    if (stepNo === 2) {
      const [d1, d2, d3] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
      const m = d1 * 100 + d2 * 10 + d3; // 3 distinct non-zero digits
      if (idx % 2 === 0) {
        return makeQuiz(idx + 1, stage, stageName, '만 단위 수 쓰기', `${m}만을 숫자로 쓰면 [  ]입니다.`, `${m}0000`);
      }
      return makeQuiz(idx + 1, stage, stageName, '백만 자리 자릿값', `${m}0000에서 숫자 ${d1}${iGa(d1)} 나타내는 값은 [  ]만입니다.`, `${d1 * 100}`, {
        acceptedAnswers: [`${d1 * 100}`, `${d1 * 100}만`, `${d1 * 100}0000`],
      });
    }
    if (stepNo === 3) {
      if (idx % 2 === 0) {
        const eok = randInt(2, 9);
        const man = randInt(12, 85) * 100;
        return makeQuiz(idx + 1, stage, stageName, '억 단위 구성', `1억이 ${eok}개, 100만이 ${man / 100}개인 수는 [  ]억 [  ]만입니다.`, `${eok}, ${man}`, {
          acceptedAnswers: [`${eok}, ${man}`, `${eok}억 ${man}만`],
        });
      }
      const eok = randInt(1, 8);
      return makeQuiz(idx + 1, stage, stageName, '억과 천만의 관계', `1000만이 ${eok * 10}개이면 [  ]억입니다.`, `${eok}`, {
        acceptedAnswers: [`${eok}`, `${eok}억`],
      });
    }
    if (stepNo === 4) {
      if (idx % 2 === 0) {
        const jo = randInt(2, 9);
        const eok = randInt(15, 78) * 100;
        return makeQuiz(idx + 1, stage, stageName, '조 단위 구성', `1조가 ${jo}개, 100억이 ${eok / 100}개인 수는 [  ]조 [  ]억입니다.`, `${jo}, ${eok}`, {
          acceptedAnswers: [`${jo}, ${eok}`, `${jo}조 ${eok}억`],
        });
      }
      const jo = randInt(1, 9);
      return makeQuiz(idx + 1, stage, stageName, '조와 천억의 관계', `1000억이 ${jo * 10}개이면 [  ]조입니다.`, `${jo}`, {
        acceptedAnswers: [`${jo}`, `${jo}조`],
      });
    }
    if (stepNo === 5) {
      const unit = pick([10000, 100000, 1000000]);
      const base = unit === 10000 ? randInt(2, 5) * 10000 + 3500 : unit === 100000 ? randInt(1, 4) * 100000 + 20000 : randInt(1, 4) * 1000000 + 500000;
      const s = [base, base + unit, base + unit * 2, base + unit * 3];
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '큰 수 뛰어 세기',
        `규칙에 따라 빈칸에 알맞은 수를 쓰세요.\n${s[0]} → ${s[1]} → ${s[2]} → [  ]`,
        `${s[3]}`
      );
    }
    // stepNo === 6: 큰 수 크기 비교
    if (idx % 2 === 0) {
      const head = randInt(2, 8);
      const a = head * 100000 + randInt(12, 88) * 1000;
      let b = head * 100000 + randInt(12, 88) * 1000;
      while (b === a) b = head * 100000 + randInt(12, 88) * 1000;
      return makeQuiz(idx + 1, stage, stageName, '큰 수 비교', `${a}  ○  ${b}`, a > b ? '>' : '<');
    }
    const e1 = randInt(2, 8);
    const e2 = randInt(2, 8);
    const m1 = randInt(1200, 8900);
    const m2 = randInt(1200, 8900);
    const leftVal = e1 * 10000 + m1;
    const rightVal = e2 * 10000 + (e1 === e2 && m1 === m2 ? m2 + 100 : m2);
    const rightM = rightVal % 10000;
    return makeQuiz(idx + 1, stage, stageName, '억·만 크기 비교', `${e1}억 ${m1}만  ○  ${e2}억 ${rightM}만`, leftVal > rightVal ? '>' : '<');
  });
}

export function generateUnit_4_1_1_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 7) {
    return reindexProblems([
      ...make411Target(1, 2, 5, '종합평가'),
      ...make411Target(2, 3, 5, '종합평가'),
      ...make411Target(3, 2, 5, '종합평가'),
      ...make411Target(4, 2, 5, '종합평가'),
    ]);
  }
  if (stepNo === 8) {
    return reindexProblems([
      ...make411Target(5, 4, 5, '종합평가'),
      ...make411Target(6, 5, 5, '종합평가'),
    ]);
  }
  if (stepNo >= 9) {
    return reindexProblems([
      ...make411Target(1, 1, 5, '단원종합'),
      ...make411Target(2, 2, 5, '단원종합'),
      ...make411Target(3, 2, 5, '단원종합'),
      ...make411Target(4, 1, 5, '단원종합'),
      ...make411Target(5, 1, 5, '단원종합'),
      ...make411Target(6, 2, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    if (idx < 2) {
      const a = randInt(120, 480);
      const b = randInt(110, 390);
      return makeHorizOp(idx + 1, 1, '선수학습', '세 자리 덧셈', a, '+', b);
    }
    const a = randInt(12, 45);
    const b = pick([10, 20, 30]);
    return makeHorizOp(idx + 1, 2, '선수학습', '몇십 곱하기', a, '×', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make411Target, stepNo)]);
}
