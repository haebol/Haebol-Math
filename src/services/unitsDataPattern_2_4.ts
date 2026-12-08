/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, ProblemStage, TargetAnalysis } from '../types/math';
import { eulReul, gwaWa } from '../utils/koreanJosa';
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
   2-1 5단원. 분류하기 (unit_2_1_5_step01..05, unitId: 2105)
   ============================================================================ */
export const UNIT_2_1_5_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_2_1_5_',
  2105,
  [
    { id: 1, title: '① 분명한 분류 기준 찾기', shortLabel: '분류 기준', example: '누가 나누어도 결과가 같은 객관적 기준 고르기' },
    { id: 2, title: '② 기준에 따라 분류하여 세기', shortLabel: '분류하여 세기', example: '모양·색깔·종류별 개수 세어 표 읽기' },
    { id: 3, title: '③ 분류한 결과 비교하기 (가장 많은·적은 것)', shortLabel: '분류 결과 비교', example: '가장 많은 항목과 가장 적은 항목의 차이' },
    { id: 4, title: '④ 전체 합계와 빠진 수 구하기', shortLabel: '합계와 빈칸', example: '전체 개수에서 나머지 항목을 빼서 빈칸 구하기' },
    { id: 6, title: '⑤ [종합] 분류 표 합계 · 차이 · 빈칸 계산', shortLabel: '[종합] 분류 표 합계·빈칸', example: '분류 표를 보고 합계·차이·빈칸 수 계산 집중' },
    { id: 5, title: '⑥ [종합] 5단원 분류하기 전체', shortLabel: '[종합] 분류하기', example: '분류 기준 · 세기 · 비교 · 합계 총정리' },
  ],
  '두 자리 덧셈과 뺄셈, 여러 가지 도형(2-1), 직전 차시 누적 복습'
);

function make215Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  const topics = [
    { title: '좋아하는 과일', items: ['사과', '딸기', '포도'] },
    { title: '모양 조각', items: ['삼각형', '사각형', '원'] },
    { title: '학용품', items: ['연필', '지우개', '공책'] },
    { title: '동물 카드', items: ['강아지', '고양이', '토끼'] },
  ];

  return generateUniqueItems(count, idx => {
    const t = topics[idx % topics.length];
    const v1 = randInt(4, 12);
    const v2 = randInt(3, 10);
    const v3 = randInt(2, 9);
    const vals = [v1, v2 === v1 ? v2 + 1 : v2, v3 === v1 || v3 === v2 ? v3 + 2 : v3];
    const total = vals[0] + vals[1] + vals[2];

    if (stepNo === 1) {
      const qs = [
        { q: '다음 중 누가 분류해도 결과가 똑같이 나오는 알맞은 분류 기준에 O 하세요.', ans: '색깔', choices: ['색깔', '예쁜 것', '맛있는 것'] },
        { q: '다음 중 알맞은 분류 기준이 아닌 것에 O 하세요.', ans: '귀여운 동물', choices: ['다리 수', '사는 곳', '귀여운 동물'] },
        { q: '도형 카드를 나눌 때 알맞은 분류 기준에 O 하세요.', ans: '모양', choices: ['모양', '멋진 정도', '내가 좋아하는 것'] },
        { q: '운동화를 분류할 때 누가 나누어도 결과가 같은 기준에 O 하세요.', ans: '크기(mm)', choices: ['크기(mm)', '예쁜 디자인', '편한 정도'] },
        { q: '우리 반 친구들을 나눌 때 알맞은 분류 기준에 O 하세요.', ans: '안경 쓴 여부', choices: ['안경 쓴 여부', '친절한 정도', '재미있는 정도'] },
        { q: '과일을 분류할 때 누가 분류해도 결과가 같은 기준에 O 하세요.', ans: '씨의 유무', choices: ['씨의 유무', '맛있는 정도', '내가 좋아하는 것'] },
      ];
      const c = qs[idx % qs.length];
      return makeQuiz(idx + 1, stage, stageName, '분류 기준 찾기', c.q, c.ans, { choiceItems: c.choices });
    }
    if (stepNo === 2) {
      return makeQuiz(idx + 1, stage, stageName, '분류 표 합계', '분류한 표를 보고 전체 개수는 모두 몇 개인지 구하세요.', `${total}개`, {
        acceptedAnswers: [`${total}`, `${total}개`],
        mathVisual: {
          kind: 'pattern-table',
          caption: t.title,
          headers: ['종류', ...t.items],
          rows: [['개수', ...vals]],
        },
      });
    }
    if (stepNo === 3) {
      const maxVal = Math.max(...vals);
      const minVal = Math.min(...vals);
      const maxIdx = vals.indexOf(maxVal);
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '가장 많은 항목', '표를 보고 수가 가장 많은 것은 무엇인지 쓰세요.', t.items[maxIdx], {
            mathVisual: {
              kind: 'pattern-table',
              caption: t.title,
              headers: ['종류', ...t.items],
              rows: [['개수', ...vals]],
            },
          })
        : makeQuiz(idx + 1, stage, stageName, '최대·최소 차이', '표에서 가장 많은 것과 가장 적은 것의 차이는 몇 개일까요?', `${maxVal - minVal}개`, {
            acceptedAnswers: [`${maxVal - minVal}`, `${maxVal - minVal}개`],
            mathVisual: {
              kind: 'pattern-table',
              caption: t.title,
              headers: ['종류', ...t.items],
              rows: [['개수', ...vals]],
            },
          });
    }
    // stepNo === 4: 빈칸 채우기
    return makeQuiz(idx + 1, stage, stageName, '표의 빈칸 구하기', `전체 합계가 ${total}개일 때, 표의 빈칸(${t.items[2]})에 알맞은 수는 얼마일까요?`, `${vals[2]}`, {
      mathVisual: {
        kind: 'pattern-table',
        caption: t.title,
        headers: ['종류', ...t.items, '합계'],
        rows: [['개수', vals[0], vals[1], null, total]],
      },
    });
  });
}

export function generateUnit_2_1_5_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 6) {
    const topics = [
      { title: '좋아하는 과일', items: ['사과', '딸기', '포도'] },
      { title: '모양 조각', items: ['삼각형', '사각형', '원'] },
      { title: '학용품', items: ['연필', '지우개', '공책'] },
      { title: '동물 카드', items: ['강아지', '고양이', '토끼'] },
    ];
    const diffItems = generateUniqueItems(3, idx => {
      const t = topics[(idx + 1) % topics.length];
      const v1 = randInt(7, 14);
      const v2 = randInt(4, 10);
      const v3 = randInt(2, 6);
      const vals = [v1, v2 === v1 ? v2 + 1 : v2, v3];
      const maxVal = Math.max(...vals);
      const minVal = Math.min(...vals);
      return makeQuiz(idx + 1, 5, '단원종합', '최대·최소 차이', '표에서 가장 많은 것과 가장 적은 것의 차이는 몇 개일까요?', `${maxVal - minVal}개`, {
        acceptedAnswers: [`${maxVal - minVal}`, `${maxVal - minVal}개`],
        mathVisual: {
          kind: 'pattern-table',
          caption: t.title,
          headers: ['종류', ...t.items],
          rows: [['개수', ...vals]],
        },
      });
    });
    return reindexProblems([
      ...make215Target(2, 3, 5, '단원종합'),
      ...diffItems,
      ...make215Target(4, 3, 5, '단원종합'),
    ]);
  }
  if (stepNo >= 5) {
    return reindexProblems([
      ...make215Target(1, 2, 5, '단원종합'),
      ...make215Target(2, 2, 5, '단원종합'),
      ...make215Target(3, 3, 5, '단원종합'),
      ...make215Target(4, 2, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = randInt(12, 38);
    const b = randInt(5, 19);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '덧셈 예열', a, '+', b)
      : makeHorizOp(idx + 1, 2, '선수학습', '뺄셈 예열', a + b, '-', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make215Target, stepNo)]);
}

/* ============================================================================
   2-2 5단원. 표와 그래프 (unit_2_2_5_step01..05, unitId: 2205)
   ============================================================================ */
export const UNIT_2_2_5_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_2_2_5_',
  2205,
  [
    { id: 1, title: '① 자료를 보고 표로 정리하기', shortLabel: '표로 정리하기', example: '항목별 학생 수와 합계 정리' },
    { id: 2, title: '② ○ 그래프로 나타내고 읽기', shortLabel: '○ 그래프 읽기', example: '○ 1개 = 1명, 항목별 수 읽기' },
    { id: 3, title: '③ 그래프 보고 크기 비교와 차이 구하기', shortLabel: '그래프 비교·차이', example: '가장 많은 항목과 적은 항목의 차이' },
    { id: 4, title: '④ 표와 그래프의 장점 비교·빈칸 추론', shortLabel: '표와 그래프 활용', example: '전체 합계로 빠진 항목 구하기' },
    { id: 5, title: '⑤ [종합] 5단원 표와 그래프 전체', shortLabel: '[종합] 표와 그래프', example: '표 · ○ 그래프 읽기 · 비교 · 합계 총정리' },
  ],
  '분류하기(2-1), 두 자리 덧셈과 뺄셈, 직전 차시 누적 복습'
);

function make225Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  const sets = [
    { title: '좋아하는 계절', labels: ['봄', '여름', '가을', '겨울'] },
    { title: '좋아하는 운동', labels: ['축구', '야구', '수영', '줄넘기'] },
    { title: '좋아하는 간식', labels: ['떡볶이', '피자', '치킨', '김밥'] },
  ];

  return generateUniqueItems(count, idx => {
    const s = sets[idx % sets.length];
    const items = s.labels.map(label => ({ label, value: randInt(2, 6) }));
    // Ensure distinct max
    items[0].value = 6;
    items[3].value = 2;
    const total = items.reduce((a, b) => a + b.value, 0);

    if (stepNo === 1) {
      return makeQuiz(idx + 1, stage, stageName, '표 합계 구하기', '표를 보고 조사한 학생은 모두 몇 명인지 구하세요.', `${total}명`, {
        acceptedAnswers: [`${total}`, `${total}명`],
        mathVisual: {
          kind: 'pattern-table',
          caption: s.title,
          headers: ['항목', ...items.map(i => i.label)],
          rows: [['학생 수(명)', ...items.map(i => i.value)]],
        },
      });
    }
    if (stepNo === 2) {
      const targetIdx = idx % items.length;
      const targetLabel = items[targetIdx].label;
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '○ 그래프 읽기',
        `그래프를 보고 '${targetLabel}'${eulReul(targetLabel)} 좋아하는 학생은 몇 명인지 쓰세요. (○ 1개 = 1명)`,
        `${items[targetIdx].value}명`,
        {
          acceptedAnswers: [`${items[targetIdx].value}`, `${items[targetIdx].value}명`],
          mathVisual: { kind: 'chart-mini', chartType: 'dot', title: s.title, unit: '명', yStep: 1, items },
        }
      );
    }
    if (stepNo === 3) {
      const diff = items[0].value - items[3].value;
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '그래프 최다 항목', '그래프에서 가장 많은 학생이 좋아하는 항목은 무엇일까요?', items[0].label, {
            mathVisual: { kind: 'chart-mini', chartType: 'dot', title: s.title, unit: '명', yStep: 1, items },
          })
        : makeQuiz(idx + 1, stage, stageName, '그래프 항목 차이', `'${items[0].label}'${gwaWa(items[0].label)} '${items[3].label}'의 학생 수 차이는 몇 명일까요?`, `${diff}명`, {
            acceptedAnswers: [`${diff}`, `${diff}명`],
            mathVisual: { kind: 'chart-mini', chartType: 'dot', title: s.title, unit: '명', yStep: 1, items },
          });
    }
    // stepNo === 4: 표 빈칸 & 장점
    if (idx % 2 === 0) {
      return makeQuiz(idx + 1, stage, stageName, '표의 빈칸 채우기', `전체 학생이 ${total}명일 때, '${items[2].label}'의 학생 수는 몇 명일까요?`, `${items[2].value}명`, {
        acceptedAnswers: [`${items[2].value}`, `${items[2].value}명`],
        mathVisual: {
          kind: 'pattern-table',
          caption: s.title,
          headers: ['항목', ...items.map(i => i.label), '합계'],
          rows: [['명', items[0].value, items[1].value, null, items[3].value, total]],
        },
      });
    }
    const featQs = [
      { q: '항목별 수의 많고 적음을 한눈에 비교하기 가장 편리한 것은 [  ]입니다.', ans: '그래프', choices: ['표', '그래프'] },
      { q: '각 항목의 정확한 수와 전체 합계를 한눈에 알아보기 편리한 것은 [  ]입니다.', ans: '표', choices: ['표', '그래프'] },
      { q: '자료를 표로 정리할 때 전체 수를 알기 위해 마지막 칸에 [  ]를 씁니다.', ans: '합계', choices: ['합계', '제목'] },
    ];
    const fq = featQs[Math.floor(idx / 2) % featQs.length];
    return makeQuiz(idx + 1, stage, stageName, '표와 그래프 특징', fq.q, fq.ans, { choiceItems: fq.choices });
  });
}

export function generateUnit_2_2_5_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo >= 5) {
    return reindexProblems([
      ...make225Target(1, 2, 5, '단원종합'),
      ...make225Target(2, 2, 5, '단원종합'),
      ...make225Target(3, 3, 5, '단원종합'),
      ...make225Target(4, 2, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = randInt(3, 9);
    const b = randInt(3, 9);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '덧셈 예열', a + 10, '+', b)
      : makeHorizOp(idx + 1, 2, '선수학습', '곱셈구구 복습', a, '×', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make225Target, stepNo)]);
}

/* ============================================================================
   2-2 6단원. 규칙 찾기 (unit_2_2_6_step01..05, unitId: 2206)
   ============================================================================ */
export const UNIT_2_2_6_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_2_2_6_',
  2206,
  [
    { id: 1, title: '① 덧셈표에서 규칙 찾기', shortLabel: '덧셈표 규칙', example: '오른쪽·아래쪽으로 갈수록 1씩 커짐' },
    { id: 2, title: '② 곱셈표에서 규칙 찾기', shortLabel: '곱셈표 규칙', example: '각 단의 수만큼 뛰어 세며 커지는 규칙' },
    { id: 3, title: '③ 무늬와 모양 배열에서 규칙 찾기', shortLabel: '무늬 배열 규칙', example: '○ △ □ 반복 배열에서 다음 모양 찾기' },
    { id: 4, title: '④ 쌓은 모양과 수 배열 규칙 찾기', shortLabel: '수 배열 규칙', example: '1, 3, 5, 7, □ / 2, 4, 6, 8, □' },
    { id: 5, title: '⑤ [종합] 6단원 규칙 찾기 전체', shortLabel: '[종합] 규칙 찾기', example: '덧셈표 · 곱셈표 · 무늬 · 수 배열 총정리' },
  ],
  '곱셈구구(2-2), 뛰어 세기, 직전 차시 누적 복습'
);

function make226Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      const r0 = randInt(2, 5);
      const c0 = randInt(2, 5);
      const ans = r0 + 1 + (c0 + 1);
      return makeQuiz(idx + 1, stage, stageName, '덧셈표 빈칸', '덧셈표의 규칙을 찾아 빈칸에 알맞은 수를 쓰세요.', `${ans}`, {
        mathVisual: {
          kind: 'pattern-table',
          headers: ['+', String(c0), String(c0 + 1), String(c0 + 2)],
          rows: [
            [String(r0), r0 + c0, r0 + c0 + 1, r0 + c0 + 2],
            [String(r0 + 1), r0 + 1 + c0, null, r0 + 1 + c0 + 2],
          ],
        },
      });
    }
    if (stepNo === 2) {
      const dan = randInt(3, 8);
      const col = randInt(3, 6);
      return makeQuiz(idx + 1, stage, stageName, '곱셈표 빈칸', '곱셈표의 규칙을 찾아 빈칸에 알맞은 수를 쓰세요.', `${dan * (col + 1)}`, {
        mathVisual: {
          kind: 'pattern-table',
          headers: ['×', String(col), String(col + 1), String(col + 2)],
          rows: [
            [String(dan), dan * col, null, dan * (col + 2)],
            [String(dan + 1), (dan + 1) * col, (dan + 1) * (col + 1), (dan + 1) * (col + 2)],
          ],
        },
      });
    }
    if (stepNo === 3) {
      const patterns = [
        { seq: '○ - △ - □ - ○ - △ - □ - ○ - [  ]', ans: '△', choices: ['○', '△', '□'] },
        { seq: '★ - ★ - ☆ - ★ - ★ - ☆ - ★ - [  ]', ans: '★', choices: ['★', '☆'] },
        { seq: '▲ - ▼ - ▲ - ▼ - ▲ - [  ]', ans: '▼', choices: ['▲', '▼'] },
        { seq: '● - ○ - ○ - ● - ○ - ○ - ● - ○ - [  ]', ans: '○', choices: ['●', '○'] },
      ];
      const p = patterns[idx % patterns.length];
      return makeQuiz(idx + 1, stage, stageName, '무늬 반복 규칙', `규칙에 따라 빈칸에 알맞은 모양을 고르세요.\n${p.seq}`, p.ans, {
        choiceItems: p.choices,
      });
    }
    // stepNo === 4: 수 배열 규칙
    const step = pick([2, 3, 4, 5, 6]);
    const start = randInt(1, 15);
    const seq = [start, start + step, start + step * 2, start + step * 3, start + step * 4];
    return makeQuiz(
      idx + 1,
      stage,
      stageName,
      '수 배열 규칙',
      `규칙을 찾아 빈칸에 알맞은 수를 쓰세요.\n${seq[0]} - ${seq[1]} - ${seq[2]} - ${seq[3]} - [  ]`,
      `${seq[4]}`
    );
  });
}

export function generateUnit_2_2_6_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo >= 5) {
    return reindexProblems([
      ...make226Target(1, 2, 5, '단원종합'),
      ...make226Target(2, 2, 5, '단원종합'),
      ...make226Target(3, 2, 5, '단원종합'),
      ...make226Target(4, 3, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = randInt(3, 9);
    const b = randInt(2, 9);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '덧셈 기초', a * 2, '+', b)
      : makeHorizOp(idx + 1, 2, '선수학습', '곱셈구구 복습', a, '×', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make226Target, stepNo)]);
}

/* ============================================================================
   4-1 5단원. 막대그래프 (unit_4_1_5_step01..05, unitId: 4105)
   ============================================================================ */
export const UNIT_4_1_5_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_4_1_5_',
  4105,
  [
    { id: 1, title: '① 막대그래프 눈금 한 칸의 크기 읽기', shortLabel: '눈금 크기 읽기', example: '세로 눈금 1칸 = 2명 또는 5명' },
    { id: 2, title: '② 막대그래프에서 항목별 수 읽기', shortLabel: '항목 수 읽기', example: '막대 끝 눈금을 읽어 정확한 값 쓰기' },
    { id: 3, title: '③ 막대그래프 비교 (합계 · 차이 · 몇 배)', shortLabel: '합계·차이·배수', example: '가장 긴 막대와 짧은 막대의 차이와 배수' },
    { id: 4, title: '④ 막대그래프 해석과 빈칸 추론', shortLabel: '그래프 해석', example: '전체 합계에서 나머지 막대 값을 빼서 구하기' },
    { id: 6, title: '⑤ [종합] 막대그래프 눈금 · 합계 · 차이 · 배수 계산', shortLabel: '[종합] 막대그래프 계산', example: '눈금 값 읽기 · 합계 · 차이 · 배수 연산 집중' },
    { id: 5, title: '⑥ [종합] 5단원 막대그래프 전체', shortLabel: '[종합] 막대그래프', example: '눈금 읽기 · 합계/차이/배수 · 해석 총정리' },
  ],
  '그림그래프(3-2), 자연수 덧셈·뺄셈·나눗셈, 직전 차시 누적 복습'
);

function make415Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  const themes = [
    { title: '좋아하는 과목', labels: ['국어', '수학', '과학', '체육'] },
    { title: '도서관 대출 권수', labels: ['동화', '위인', '과학', '만화'] },
    { title: '체험학습 희망 장소', labels: ['놀이공원', '박물관', '동물원', '수목원'] },
  ];

  return generateUniqueItems(count, idx => {
    const th = themes[idx % themes.length];
    const step = pick([2, 5, 10]);
    const mults = [randInt(2, 4), randInt(1, 3), randInt(3, 5), randInt(1, 2)];
    const items = th.labels.map((label, i) => ({ label, value: mults[i] * step }));
    const total = items.reduce((a, b) => a + b.value, 0);

    if (stepNo === 1) {
      return makeQuiz(idx + 1, stage, stageName, '눈금 한 칸 크기', '막대그래프에서 세로 눈금 한 칸은 몇 명(권)을 나타내나요?', `${step}`, {
        mathVisual: { kind: 'chart-mini', chartType: 'bar', title: th.title, unit: '명', yStep: step, items },
      });
    }
    if (stepNo === 2) {
      const k = idx % items.length;
      return makeQuiz(idx + 1, stage, stageName, '막대 값 읽기', `막대그래프에서 '${items[k].label}'의 값은 얼마일까요?`, `${items[k].value}`, {
        mathVisual: { kind: 'chart-mini', chartType: 'bar', title: th.title, unit: '명', yStep: step, items },
      });
    }
    if (stepNo === 3) {
      const maxVal = Math.max(...items.map(i => i.value));
      const minVal = Math.min(...items.map(i => i.value));
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '최대·최소 차이', '막대그래프에서 가장 큰 값과 가장 작은 값의 차이는 얼마일까요?', `${maxVal - minVal}`, {
            mathVisual: { kind: 'chart-mini', chartType: 'bar', title: th.title, unit: '명', yStep: step, items },
          })
        : makeQuiz(idx + 1, stage, stageName, '전체 합계', '막대그래프의 네 항목의 값을 모두 더하면 얼마일까요?', `${total}`, {
            mathVisual: { kind: 'chart-mini', chartType: 'bar', title: th.title, unit: '명', yStep: step, items },
          });
    }
    // stepNo === 4: 해석·배수
    const mult = pick([2, 3]);
    const base = mult === 3 ? 1 : pick([1, 2]);
    items[3].value = step * base;
    items[0].value = step * base * mult;
    return makeQuiz(
      idx + 1,
      stage,
      stageName,
      '막대 배수 비교',
      `막대그래프에서 '${items[0].label}'의 값은 '${items[3].label}'의 값의 몇 배일까요?`,
      `${mult}배`,
      {
        acceptedAnswers: [`${mult}`, `${mult}배`],
        mathVisual: { kind: 'chart-mini', chartType: 'bar', title: th.title, unit: '명', yStep: step, items },
      }
    );
  });
}

export function generateUnit_4_1_5_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 6) {
    return reindexProblems([
      ...make415Target(2, 2, 5, '단원종합'),
      ...make415Target(3, 4, 5, '단원종합'),
      ...make415Target(4, 3, 5, '단원종합'),
    ]);
  }
  if (stepNo >= 5) {
    return reindexProblems([
      ...make415Target(1, 2, 5, '단원종합'),
      ...make415Target(2, 2, 5, '단원종합'),
      ...make415Target(3, 3, 5, '단원종합'),
      ...make415Target(4, 2, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = randInt(12, 45);
    const b = randInt(5, 25);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '합계 덧셈', a, '+', b)
      : makeHorizOp(idx + 1, 2, '선수학습', '차이 뺄셈', a + b, '-', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make415Target, stepNo)]);
}

/* ============================================================================
   4-1 6단원. 규칙 찾기 (unit_4_1_6_step01..07, unitId: 4106)
   ============================================================================ */
export const UNIT_4_1_6_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_4_1_6_',
  4106,
  [
    { id: 1, title: '① 수의 배열에서 규칙 찾기 (덧셈·곱셈)', shortLabel: '수 배열 규칙', example: '일정한 수씩 더해지거나 2배씩 커지는 규칙' },
    { id: 2, title: '② 계차(커지는 간격) 규칙 찾기', shortLabel: '간격이 변하는 규칙', example: '1, 2, 4, 7, 11, □ (+1, +2, +3, +4...)' },
    { id: 3, title: '③ 도형 배열에서 규칙 찾기', shortLabel: '도형 배열 규칙', example: '첫째 1개, 둘째 4개, 셋째 9개, 넷째 16개' },
    { id: 4, title: '④ 덧셈식과 뺄셈식의 규칙 찾기', shortLabel: '덧셈·뺄셈식 규칙', example: '11+9=20, 111+89=200...' },
    { id: 5, title: '⑤ 곱셈식과 나눗셈식의 규칙 찾기', shortLabel: '곱셈·나눗셈식 규칙', example: '1×1=1, 11×11=121, 111×111=12321' },
    { id: 7, title: '⑥ [종합] 수 배열(계차) · 계산식 규칙 집중', shortLabel: '[종합] 수 배열·계산식 규칙', example: '등차·2배·계차 수열과 사칙 계산식 규칙 집중' },
    { id: 6, title: '⑦ [종합] 6단원 규칙 찾기 전체', shortLabel: '[종합] 규칙 찾기 전체', example: '수 배열 · 도형 배열 · 계산식 규칙 총정리' },
  ],
  '곱셈과 나눗셈(4-1), 규칙 찾기 기초(2-2), 직전 차시 누적 복습'
);

function make416Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      if (idx % 2 === 0) {
        const diff = randInt(11, 35);
        const s = randInt(10, 40);
        const arr = [s, s + diff, s + diff * 2, s + diff * 3, s + diff * 4];
        return makeQuiz(idx + 1, stage, stageName, '등차 수 배열', `규칙에 따라 빈칸에 알맞은 수를 쓰세요.\n${arr[0]} → ${arr[1]} → ${arr[2]} → ${arr[3]} → [  ]`, `${arr[4]}`);
      }
      const base = pick([2, 3, 4, 5, 6]);
      const arr = [base, base * 2, base * 4, base * 8, base * 16];
      return makeQuiz(idx + 1, stage, stageName, '2배씩 커지는 수 배열', `규칙에 따라 빈칸에 알맞은 수를 쓰세요.\n${arr[0]} → ${arr[1]} → ${arr[2]} → ${arr[3]} → [  ]`, `${arr[4]}`);
    }
    if (stepNo === 2) {
      const start = randInt(1, 6);
      const stepInit = pick([1, 2]);
      const a0 = start;
      const a1 = a0 + stepInit;
      const a2 = a1 + stepInit + 1;
      const a3 = a2 + stepInit + 2;
      const a4 = a3 + stepInit + 3;
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '커지는 간격 규칙',
        `수가 커지는 간격의 규칙을 찾아 빈칸에 알맞은 수를 쓰세요.\n${a0} → ${a1} → ${a2} → ${a3} → [  ]`,
        `${a4}`
      );
    }
    if (stepNo === 3) {
      const mode = idx % 2;
      if (mode === 0) {
        const n = pick([5, 6]);
        return makeQuiz(
          idx + 1,
          stage,
          stageName,
          '정사각형 배열 규칙',
          `사각형을 1×1(1개), 2×2(4개), 3×3(9개), 4×4(16개)... 순서로 놓을 때 ${n}째 모양의 사각형은 모두 [  ]개입니다.`,
          `${n * n}`,
          {
            mathVisual: {
              kind: 'pattern-table',
              headers: ['순서', '첫째', '둘째', '셋째', '넷째', `${n}째`],
              rows: [['개수', 1, 4, 9, 16, null]],
            },
          }
        );
      }
      const add = pick([2, 3, 4]);
      const init = pick([1, 3, 4]);
      const vals = [init, init + add, init + add * 2, init + add * 3, init + add * 4];
      return makeQuiz(idx + 1, stage, stageName, '막대 배열 규칙', '표의 규칙을 찾아 다섯째 모양에 필요한 막대 수를 구하세요.', `${vals[4]}`, {
        mathVisual: {
          kind: 'pattern-table',
          headers: ['순서', '첫째', '둘째', '셋째', '넷째', '다섯째'],
          rows: [['막대 수', vals[0], vals[1], vals[2], vals[3], null]],
        },
      });
    }
    if (stepNo === 4) {
      const k = pick([10, 20, 30, 40, 50, 60]);
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '덧셈식 규칙',
        `계산식의 규칙을 보고 네 번째 식의 답을 쓰세요.\n${k} + ${k} = ${k * 2}\n${k * 10} + ${k * 10} = ${k * 20}\n${k * 100} + ${k * 100} = ${k * 200}\n${k * 1000} + ${k * 1000} = [  ]`,
        `${k * 2000}`
      );
    }
    // stepNo === 5: 곱셈·나눗셈식 규칙
    const qs = [
      { q: '규칙을 찾아 빈칸에 알맞은 수를 쓰세요.\n1 × 1 = 1\n11 × 11 = 121\n111 × 111 = 12321\n1111 × 1111 = [  ]', ans: '1234321' },
      { q: '규칙을 찾아 빈칸에 알맞은 수를 쓰세요.\n9 × 9 = 81\n99 × 9 = 891\n999 × 9 = 8991\n9999 × 9 = [  ]', ans: '89991' },
      { q: '규칙을 찾아 빈칸에 알맞은 수를 쓰세요.\n12 ÷ 3 = 4\n120 ÷ 30 = 4\n1200 ÷ 300 = 4\n12000 ÷ 3000 = [  ]', ans: '4' },
      { q: '규칙을 찾아 빈칸에 알맞은 수를 쓰세요.\n3 × 7 = 21\n33 × 67 = 2211\n333 × 667 = 222111\n3333 × 6667 = [  ]', ans: '22221111' },
    ];
    const c = qs[idx % qs.length];
    return makeQuiz(idx + 1, stage, stageName, '곱셈·나눗셈식 규칙', c.q, c.ans);
  });
}

export function generateUnit_4_1_6_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 7) {
    return reindexProblems([
      ...make416Target(1, 2, 5, '단원종합'),
      ...make416Target(2, 3, 5, '단원종합'),
      ...make416Target(4, 2, 5, '단원종합'),
      ...make416Target(5, 2, 5, '단원종합'),
    ]);
  }
  if (stepNo >= 6) {
    return reindexProblems([
      ...make416Target(1, 2, 5, '단원종합'),
      ...make416Target(2, 2, 5, '단원종합'),
      ...make416Target(3, 2, 5, '단원종합'),
      ...make416Target(4, 1, 5, '단원종합'),
      ...make416Target(5, 2, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = randInt(12, 36);
    const b = randInt(4, 9);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '덧셈 감각', a, '+', b * 3)
      : makeHorizOp(idx + 1, 2, '선수학습', '곱셈 감각', a, '×', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make416Target, stepNo)]);
}

/* ============================================================================
   4-2 5단원. 꺾은선그래프 (unit_4_2_5_step01..05, unitId: 4205)
   ============================================================================ */
export const UNIT_4_2_5_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_4_2_5_',
  4205,
  [
    { id: 1, title: '① 꺾은선그래프 눈금과 값 읽기', shortLabel: '꺾은선 값 읽기', example: '시간·월별 변화량을 점으로 읽어내기' },
    { id: 2, title: '② 변화량(증가·감소)과 가장 크게 변한 구간', shortLabel: '변화량·기울기', example: '선이 가장 가파르게 기울어진 구간 찾기' },
    { id: 3, title: '③ 꺾은선그래프의 중간값 예상하기', shortLabel: '중간값 예상', example: '두 시각 사이의 변화 추세로 값 어림하기' },
    { id: 4, title: '④ 물결선과 막대·꺾은선그래프 비교', shortLabel: '물결선과 활용', example: '변화를 뚜렷이 보이기 위해 필요 없는 눈금 생략' },
    { id: 5, title: '⑤ [종합] 5단원 꺾은선그래프 전체', shortLabel: '[종합] 꺾은선그래프', example: '눈금 읽기 · 변화량 · 기울기 · 물결선 총정리' },
  ],
  '막대그래프(4-1), 소수·자연수 뺄셈, 직전 차시 누적 복습'
);

function make425Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  const themes = [
    { title: '강낭콩의 키 변화', labels: ['1주', '2주', '3주', '4주', '5주'], unit: 'cm' },
    { title: '오후 기온 변화', labels: ['1시', '2시', '3시', '4시', '5시'], unit: '℃' },
    { title: '월별 책 대출 수', labels: ['3월', '4월', '5월', '6월', '7월'], unit: '권' },
  ];

  return generateUniqueItems(count, idx => {
    const th = themes[idx % themes.length];
    const step = pick([2, 5]);
    const base = step * 2;
    // Clear jump between index 2 and 3
    const vals = [base, base + step, base + step * 2, base + step * 5, base + step * 6];
    const items = th.labels.map((label, i) => ({ label, value: vals[i] }));

    if (stepNo === 1) {
      const k = idx % items.length;
      return makeQuiz(idx + 1, stage, stageName, '꺾은선 값 읽기', `꺾은선그래프에서 ${items[k].label}의 값은 얼마일까요?`, `${items[k].value} ${th.unit}`, {
        acceptedAnswers: [`${items[k].value}`, `${items[k].value}${th.unit}`, `${items[k].value} ${th.unit}`],
        mathVisual: { kind: 'chart-mini', chartType: 'line', title: th.title, unit: th.unit, yStep: step, items },
      });
    }
    if (stepNo === 2) {
      const pairJosa = gwaWa(items[2].label);
      const ansPair = `${items[2].label}${pairJosa} ${items[3].label}`;
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '가장 크게 변한 구간', '앞 구간보다 값이 가장 크게 늘어난 구간은 언제와 언제 사이인가요?', ansPair, {
            acceptedAnswers: [
              ansPair,
              `${items[2].label}${pairJosa}${items[3].label}`,
              `${items[2].label}~${items[3].label}`,
              `${items[2].label} ~ ${items[3].label}`,
            ],
            mathVisual: { kind: 'chart-mini', chartType: 'line', title: th.title, unit: th.unit, yStep: step, items },
          })
        : makeQuiz(idx + 1, stage, stageName, '전체 변화량', `${items[0].label}부터 ${items[4].label}까지 값은 모두 얼마만큼 늘어났나요?`, `${items[4].value - items[0].value} ${th.unit}`, {
            acceptedAnswers: [`${items[4].value - items[0].value}`, `${items[4].value - items[0].value}${th.unit}`, `${items[4].value - items[0].value} ${th.unit}`],
            mathVisual: { kind: 'chart-mini', chartType: 'line', title: th.title, unit: th.unit, yStep: step, items },
          });
    }
    if (stepNo === 3) {
      const evenStep = pick([2, 4, 6]);
      const startVal = evenStep * randInt(1, 3);
      const eItems = th.labels.map((label, i) => ({ label, value: startVal + i * evenStep }));
      const pairIdx = idx % 4;
      const v1 = eItems[pairIdx].value;
      const v2 = eItems[pairIdx + 1].value;
      const avg = (v1 + v2) / 2;
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '중간값 예상하기',
        `규칙적으로 늘어나는 그래프에서 ${eItems[pairIdx].label}(${v1})${gwaWa(v1)} ${eItems[pairIdx + 1].label}(${v2})의 딱 중간 시점의 값은 얼마로 예상할 수 있나요?`,
        `${avg}`,
        {
          acceptedAnswers: [`${avg}`, `${avg}${th.unit}`, `${avg} ${th.unit}`],
          mathVisual: { kind: 'chart-mini', chartType: 'line', title: th.title, unit: th.unit, yStep: evenStep, items: eItems },
        }
      );
    }
    // stepNo === 4: 물결선 & 그래프 선택
    const qs = [
      { q: '꺾은선그래프에서 필요 없는 눈금을 줄여서 변화 모습을 뚜렷하게 나타낼 때 사용하는 선을 [  ]이라고 합니다.', ans: '물결선', choices: ['물결선', '대칭축', '수선'] },
      { q: '시간의 흐름에 따라 연속적으로 변하는 기온이나 키를 나타내기에 가장 알맞은 그래프는 [  ]입니다.', ans: '꺾은선그래프', choices: ['꺾은선그래프', '막대그래프', '그림그래프'] },
      { q: '꺾은선그래프에서 선이 위로 가파르게 올라갈수록 값이 [  ] 변한 것입니다.', ans: '크게', choices: ['크게', '작게', '변하지 않게'] },
      { q: '꺾은선그래프에서 선이 가로로 수평이면 앞 시간과 값이 [  ].', ans: '같습니다', choices: ['같습니다', '커졌습니다', '작아졌습니다'] },
    ];
    const c = qs[idx % qs.length];
    return makeQuiz(idx + 1, stage, stageName, '물결선과 특징', c.q, c.ans, { choiceItems: c.choices });
  });
}

export function generateUnit_4_2_5_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo >= 5) {
    return reindexProblems([
      ...make425Target(1, 2, 5, '단원종합'),
      ...make425Target(2, 3, 5, '단원종합'),
      ...make425Target(3, 2, 5, '단원종합'),
      ...make425Target(4, 2, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = randInt(15, 45);
    const b = randInt(4, 18);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '변화량 뺄셈', a + b, '-', a)
      : makeHorizOp(idx + 1, 2, '선수학습', '합계 덧셈', a, '+', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make425Target, stepNo)]);
}
