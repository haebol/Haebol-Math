/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { eulReul, iGa } from '../utils/koreanJosa';

/* ==========================================================================
   해볼수학 | 초등 5학년 2학기 1단원 [수의 범위와 어림하기]
   - unitId: 5201
   - 1~6차시 (기본 10문항, 2x5 그리드):
     * 1~2번 [선수학습]: 자연수·소수 크기 비교 (>, <) 및 자릿값 파악
     * 3~4번 [선수학습]: 10·100·1000 단위 자리 올림/내림 기초 덧뺄셈
     * 5~6번 [누적복습]: 직전 차시 핵심 누적 복습 (1차시는 크기 비교·경계 감각 복습)
     * 7~10번 [오늘목표]: 해당 차시 핵심 수의 범위·어림 4문항
   - 7~9차시 ([종합] 9문항, 3x3 그리드):
     * 7차시: [종합] 이상·이하·초과·미만과 수의 범위
     * 8차시: [종합] 올림·버림·반올림
     * 9차시: [종합] 1단원 수의 범위와 어림하기 전체
   ========================================================================== */

export const UNIT_5_2_1_LEVELS = [
  {
    id: 1,
    title: '① 이상과 이하 (기준수 포함 ●)',
    shortLabel: '이상과 이하',
    example: '20 이상인 수(20 포함), 35 이하인 수(35 포함)',
  },
  {
    id: 2,
    title: '② 초과와 미만 (기준수 제외 ○)',
    shortLabel: '초과와 미만',
    example: '15 초과인 수(15 제외), 40 미만인 수(40 제외)',
  },
  {
    id: 3,
    title: '③ 수의 범위 활용 (이상·이하·초과·미만 사이 수)',
    shortLabel: '수의 범위 활용',
    example: '12 이상 16 미만인 자연수 → 12, 13, 14, 15',
  },
  {
    id: 4,
    title: '④ 올림하여 나타내기 (자연수·소수)',
    shortLabel: '올림하여 나타내기',
    example: '234를 올림하여 십의 자리까지 → 240',
  },
  {
    id: 5,
    title: '⑤ 버림하여 나타내기 (자연수·소수)',
    shortLabel: '버림하여 나타내기',
    example: '689를 버림하여 십의 자리까지 → 680',
  },
  {
    id: 6,
    title: '⑥ 반올림하여 나타내기 (자연수·소수)',
    shortLabel: '반올림하여 나타내기',
    example: '346을 반올림하여 십의 자리까지 → 350',
  },
  {
    id: 7,
    title: '⑦ [종합] 이상·이하·초과·미만',
    shortLabel: '[종합] 이상·이하·초과·미만',
    example: '수직선 ●/○ 읽기 + 경계수 포함·제외 + 사이 자연수',
  },
  {
    id: 8,
    title: '⑧ [종합] 올림·버림·반올림',
    shortLabel: '[종합] 올림·버림·반올림',
    example: '자연수·소수 올림·버림·반올림 + 반올림 역산 집중',
  },
  {
    id: 9,
    title: '⑨ [종합] 1단원 수의 범위와 어림하기 전체',
    shortLabel: '[종합] 수의 범위와 어림 전체',
    example: '이상·이하·초과·미만 + 올림·버림·반올림 총정리',
  },
] as const;

export const UNIT_5_2_1_STEPS: TargetAnalysis[] = UNIT_5_2_1_LEVELS.map(lvl => ({
  id: `unit_5_2_1_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 5201,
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
    '크기 비교·자릿값 파악(1~2번), 10·100·1000 단위 자리 올림·내림(3~4번), 직전 차시 누적 복습(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_5_2_1_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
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
// 선수학습 1~2번: 수의 크기 비교 (>, <) & 자릿값 파악
// --------------------------------------------------------------------------
function makePrereq12(id: number): Problem {
  if (id === 1) {
    const whole = randInt(2, 8);
    const d1 = randInt(1, 8);
    const d2 = d1 === 8 ? 5 : d1 + 1;
    const isLeftBigger = Math.random() < 0.5;
    const a = isLeftBigger ? `${whole}.${d2}${randInt(1, 5)}` : `${whole}.${d1}${randInt(6, 9)}`;
    const b = isLeftBigger ? `${whole}.${d1}${randInt(6, 9)}` : `${whole}.${d2}${randInt(1, 5)}`;
    const ans = isLeftBigger ? '>' : '<';
    return makeTextProblem(
      id,
      1,
      '선수학습',
      '소수의 크기 비교',
      `${a}  ○  ${b}`,
      ans,
      { type: 'text-quiz', format: 'text' }
    );
  }
  const thou = randInt(1, 8);
  const hund = randInt(1, 9);
  const ten = randInt(1, 9);
  const one = randInt(1, 9);
  const n = thou * 1000 + hund * 100 + ten * 10 + one;
  const pickPlace = randInt(0, 1);
  if (pickPlace === 0) {
    return makeTextProblem(
      id,
      1,
      '선수학습',
      '자릿값 확인',
      `${n}의 백의 자리 숫자는 [  ]입니다.`,
      `${hund}`,
      { type: 'text-quiz', format: 'text' }
    );
  }
  return makeTextProblem(
    id,
    1,
    '선수학습',
    '자릿값 확인',
    `${n}의 십의 자리 숫자는 [  ]입니다.`,
    `${ten}`,
    { type: 'text-quiz', format: 'text' }
  );
}

// --------------------------------------------------------------------------
// 선수학습 3~4번: 10·100·1000 단위 올림/내림 기초 덧뺄셈
// --------------------------------------------------------------------------
function makePrereq34(id: number): Problem {
  if (id === 3) {
    const base = randInt(12, 48) * 100;
    const add = randInt(1, 5) * 100;
    const expr = `${base} + ${add} =`;
    return makeTextProblem(id, 2, '선수학습', '백 단위 덧셈', expr, `${base + add}`, {
      type: 'addition',
      horizontalExpr: expr,
    });
  }
  const thou = randInt(2, 8) * 1000;
  const hund = randInt(1, 8) * 100;
  const total = thou + hund;
  const expr = `${total} − ${hund} =`;
  return makeTextProblem(id, 2, '선수학습', '백 단위 뺄셈', expr, `${thou}`, {
    type: 'subtraction',
    horizontalExpr: expr,
  });
}

// --------------------------------------------------------------------------
// 어림하기 수학 헬퍼 (올림 / 버림 / 반올림)
// --------------------------------------------------------------------------
function ceilToUnit(n: number, unit: number): number {
  return Math.ceil(n / unit) * unit;
}

function floorToUnit(n: number, unit: number): number {
  return Math.floor(n / unit) * unit;
}

function roundToUnit(n: number, unit: number): number {
  return Math.round(n / unit) * unit;
}

function ceilDecimal(val: number, decimals: number): string {
  const f = Math.pow(10, decimals);
  const res = Math.ceil(Math.round(val * f * 1000) / 1000) / f;
  return res.toFixed(decimals);
}

function floorDecimal(val: number, decimals: number): string {
  const f = Math.pow(10, decimals);
  const res = Math.floor(Math.round(val * f * 1000) / 1000) / f;
  return res.toFixed(decimals);
}

function roundDecimal(val: number, decimals: number): string {
  const f = Math.pow(10, decimals);
  const res = Math.round(Math.round(val * f * 1000) / 1000) / f;
  return res.toFixed(decimals);
}

// --------------------------------------------------------------------------
// 차시별 핵심 문항 빌더
// --------------------------------------------------------------------------

/** Step 1: 이상과 이하 (기준수 포함 ●) */
function makeStep1Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const items: Problem[] = [];
  const bases = shuffle([15, 20, 25, 30, 40, 50]);

  for (let i = 0; i < count; i++) {
    const m = i % 4;
    if (m === 0) {
      // 이상인 수 모두 찾기 (기준수 포함 확인, 보기 4개)
      const k = bases[i % bases.length];
      const candidates = shuffle([k - 4, k - 1, k, k + 3]);
      const ansList = candidates.filter(v => v >= k);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '이상인 수 찾기',
          `${k} 이상인 수를 모두 찾아 O 하세요.`,
          ansList.join(', '),
          {
            type: 'text-quiz',
            format: 'text',
            choiceItems: candidates.map(String),
          }
        )
      );
    } else if (m === 1) {
      // 이하인 수 모두 찾기 (기준수 포함 확인, 보기 4개)
      const k = bases[(i + 2) % bases.length];
      const candidates = shuffle([k - 5, k, k + 2, k + 6]);
      const ansList = candidates.filter(v => v <= k);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '이하인 수 찾기',
          `${k} 이하인 수를 모두 찾아 O 하세요.`,
          ansList.join(', '),
          {
            type: 'text-quiz',
            format: 'text',
            choiceItems: candidates.map(String),
          }
        )
      );
    } else if (m === 2) {
      // 수직선 보고 이상 읽기 (● 포함)
      const start = pickStartStep();
      const k = start.min + start.step * 2;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '수직선 읽기 (이상)',
          '수직선에 나타낸 수의 범위를 쓰세요.\n(예: 10 이상 / 10 이하)',
          `${k} 이상`,
          {
            type: 'text-quiz',
            format: 'text',
            displayStr: `수직선 (${k} 이상)`,
            mathVisual: {
              kind: 'range-numberline',
              min: start.min,
              max: start.max,
              step: start.step,
              leftVal: k,
              leftInclusive: true,
            },
          }
        )
      );
    } else {
      // 수직선 보고 이하 읽기 (● 포함)
      const start = pickStartStep();
      const k = start.min + start.step * 3;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '수직선 읽기 (이하)',
          '수직선에 나타낸 수의 범위를 쓰세요.\n(예: 10 이상 / 10 이하)',
          `${k} 이하`,
          {
            type: 'text-quiz',
            format: 'text',
            displayStr: `수직선 (${k} 이하)`,
            mathVisual: {
              kind: 'range-numberline',
              min: start.min,
              max: start.max,
              step: start.step,
              rightVal: k,
              rightInclusive: true,
            },
          }
        )
      );
    }
  }
  return items;
}

function pickStartStep(): { min: number; max: number; step: number } {
  const presets = [
    { min: 10, max: 15, step: 1 },
    { min: 20, max: 25, step: 1 },
    { min: 30, max: 35, step: 1 },
    { min: 10, max: 35, step: 5 },
    { min: 20, max: 45, step: 5 },
  ];
  return presets[randInt(0, presets.length - 1)];
}

/** Step 2: 초과와 미만 (기준수 제외 ○) */
function makeStep2Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const items: Problem[] = [];
  const bases = shuffle([16, 22, 30, 45, 60]);

  for (let i = 0; i < count; i++) {
    const m = i % 4;
    if (m === 0) {
      // 초과인 수 모두 찾기 (기준수 제외 함정, 보기 4개)
      const k = bases[i % bases.length];
      const candidates = shuffle([k - 3, k, k + 2, k + 7]);
      const ansList = candidates.filter(v => v > k);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '초과인 수 찾기',
          `${k} 초과인 수를 모두 찾아 O 하세요.`,
          ansList.join(', '),
          {
            type: 'text-quiz',
            format: 'text',
            choiceItems: candidates.map(String),
          }
        )
      );
    } else if (m === 1) {
      // 미만인 수 모두 찾기 (기준수 제외 함정, 보기 4개)
      const k = bases[(i + 2) % bases.length];
      const candidates = shuffle([k - 6, k - 2, k, k + 4]);
      const ansList = candidates.filter(v => v < k);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '미만인 수 찾기',
          `${k} 미만인 수를 모두 찾아 O 하세요.`,
          ansList.join(', '),
          {
            type: 'text-quiz',
            format: 'text',
            choiceItems: candidates.map(String),
          }
        )
      );
    } else if (m === 2) {
      // 수직선 보고 초과 읽기 (○ 미포함)
      const start = pickStartStep();
      const k = start.min + start.step * 2;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '수직선 읽기 (초과)',
          '수직선에 나타낸 수의 범위를 쓰세요.\n(예: 10 초과 / 10 미만)',
          `${k} 초과`,
          {
            type: 'text-quiz',
            format: 'text',
            displayStr: `수직선 (${k} 초과)`,
            mathVisual: {
              kind: 'range-numberline',
              min: start.min,
              max: start.max,
              step: start.step,
              leftVal: k,
              leftInclusive: false,
            },
          }
        )
      );
    } else {
      // 수직선 보고 미만 읽기 (○ 미포함)
      const start = pickStartStep();
      const k = start.min + start.step * 3;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '수직선 읽기 (미만)',
          '수직선에 나타낸 수의 범위를 쓰세요.\n(예: 10 초과 / 10 미만)',
          `${k} 미만`,
          {
            type: 'text-quiz',
            format: 'text',
            displayStr: `수직선 (${k} 미만)`,
            mathVisual: {
              kind: 'range-numberline',
              min: start.min,
              max: start.max,
              step: start.step,
              rightVal: k,
              rightInclusive: false,
            },
          }
        )
      );
    }
  }
  return items;
}

/** Step 3: 수의 범위 활용 (이상·이하·초과·미만 사이 자연수 & 수직선 구간) */
function makeStep3Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const items: Problem[] = [];
  const combos = shuffle([
    { leftInc: true, rightInc: false, leftWord: '이상', rightWord: '미만' },
    { leftInc: false, rightInc: true, leftWord: '초과', rightWord: '이하' },
    { leftInc: true, rightInc: true, leftWord: '이상', rightWord: '이하' },
    { leftInc: false, rightInc: false, leftWord: '초과', rightWord: '미만' },
  ]);

  for (let i = 0; i < count; i++) {
    const c = combos[i % combos.length];
    const a = randInt(11, 24);
    const gap = c.leftInc && c.rightInc ? 3 : !c.leftInc && !c.rightInc ? 5 : 4;
    const b = a + gap;

    const naturals: number[] = [];
    for (let v = a; v <= b; v++) {
      if ((c.leftInc ? v >= a : v > a) && (c.rightInc ? v <= b : v < b)) {
        naturals.push(v);
      }
    }

    if (i % 4 === 0 || i % 4 === 1) {
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '범위 안 자연수 모두 쓰기',
          `${a} ${c.leftWord} ${b} ${c.rightWord}인 자연수를 모두 쓰세요.`,
          naturals.join(', '),
          { type: 'text-quiz', format: 'text' }
        )
      );
    } else if (i % 4 === 2) {
      // 수직선 구간 보고 자연수 모두 쓰기
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '수직선 구간 자연수',
          '수직선에 나타낸 수의 범위에 속하는 자연수를 모두 쓰세요.',
          naturals.join(', '),
          {
            type: 'text-quiz',
            format: 'text',
            displayStr: `수직선 (${a} ${c.leftWord} ${b} ${c.rightWord})`,
            mathVisual: {
              kind: 'range-numberline',
              min: a - 1,
              max: b + 1,
              step: 1,
              leftVal: a,
              leftInclusive: c.leftInc,
              rightVal: b,
              rightInclusive: c.rightInc,
            },
          }
        )
      );
    } else {
      // 자연수 개수 구하기
      const bigA = randInt(20, 40);
      const bigB = bigA + randInt(5, 8);
      let cnt = 0;
      for (let v = bigA; v <= bigB; v++) {
        if ((c.leftInc ? v >= bigA : v > bigA) && (c.rightInc ? v <= bigB : v < bigB)) {
          cnt++;
        }
      }
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '범위 안 자연수 개수',
          `${bigA} ${c.leftWord} ${bigB} ${c.rightWord}인 자연수는 모두 몇 개인가요?`,
          `${cnt}개`,
          { type: 'text-quiz', format: 'text', acceptedAnswers: [`${cnt}`, `${cnt}개`] }
        )
      );
    }
  }
  return items;
}

/** Step 4: 올림하여 나타내기 (자연수·소수·실생활) */
function makeStep4Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const items: Problem[] = [];
  for (let i = 0; i < count; i++) {
    const m = i % 4;
    if (m === 0) {
      // 올림하여 십의 자리까지
      const n = randInt(12, 88) * 10 + randInt(1, 9);
      const ans = ceilToUnit(n, 10);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '올림 (십의 자리까지)',
          `${n}${eulReul(n)} 올림하여 십의 자리까지 나타내면 [  ]입니다.`,
          `${ans}`,
          { type: 'text-quiz', format: 'text' }
        )
      );
    } else if (m === 1) {
      // 올림하여 백의 자리까지
      const n = randInt(11, 78) * 100 + randInt(1, 9) * 10 + randInt(0, 9);
      const ans = ceilToUnit(n, 100);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '올림 (백의 자리까지)',
          `${n}${eulReul(n)} 올림하여 백의 자리까지 나타내면 [  ]입니다.`,
          `${ans}`,
          { type: 'text-quiz', format: 'text' }
        )
      );
    } else if (m === 2) {
      // 소수 올림하여 소수 첫째 자리까지
      const whole = randInt(1, 7);
      const t = randInt(1, 8);
      const h = randInt(1, 9);
      const numStr = `${whole}.${t}${h}`;
      const ans = ceilDecimal(parseFloat(numStr), 1);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '소수 올림',
          `${numStr}${eulReul(h)} 올림하여 소수 첫째 자리까지 나타내면 [  ]입니다.`,
          ans,
          { type: 'text-quiz', format: 'text' }
        )
      );
    } else {
      // 실생활 올림 (지폐/상자)
      const price = randInt(12, 48) * 100 + randInt(1, 9) * 10;
      const needed = ceilToUnit(price, 100);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '올림 실생활 활용',
          `${price}원짜리 공책을 100원짜리 동전으로만 사려면 최소 얼마가 필요한가요?`,
          `${needed}원`,
          { type: 'text-quiz', format: 'text', acceptedAnswers: [`${needed}`, `${needed}원`] }
        )
      );
    }
  }
  return items;
}

/** Step 5: 버림하여 나타내기 (자연수·소수·실생활) */
function makeStep5Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const items: Problem[] = [];
  for (let i = 0; i < count; i++) {
    const m = i % 4;
    if (m === 0) {
      // 버림하여 십의 자리까지
      const n = randInt(13, 94) * 10 + randInt(1, 9);
      const ans = floorToUnit(n, 10);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '버림 (십의 자리까지)',
          `${n}${eulReul(n)} 버림하여 십의 자리까지 나타내면 [  ]입니다.`,
          `${ans}`,
          { type: 'text-quiz', format: 'text' }
        )
      );
    } else if (m === 1) {
      // 버림하여 백의 자리까지
      const n = randInt(12, 89) * 100 + randInt(2, 9) * 10 + randInt(1, 9);
      const ans = floorToUnit(n, 100);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '버림 (백의 자리까지)',
          `${n}${eulReul(n)} 버림하여 백의 자리까지 나타내면 [  ]입니다.`,
          `${ans}`,
          { type: 'text-quiz', format: 'text' }
        )
      );
    } else if (m === 2) {
      // 소수 버림하여 소수 첫째 자리까지
      const whole = randInt(2, 8);
      const t = randInt(1, 9);
      const h = randInt(5, 9); // 5~9여도 버림은 그대로 버림!
      const numStr = `${whole}.${t}${h}`;
      const ans = floorDecimal(parseFloat(numStr), 1);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '소수 버림',
          `${numStr}${eulReul(h)} 버림하여 소수 첫째 자리까지 나타내면 [  ]입니다.`,
          ans,
          { type: 'text-quiz', format: 'text' }
        )
      );
    } else {
      // 실생활 버림 (100개씩 상자에 가득 담기)
      const total = randInt(2, 8) * 100 + randInt(4, 9) * 10 + randInt(1, 9);
      const fullCount = floorToUnit(total, 100);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '버림 실생활 활용',
          `구슬 ${total}개를 한 상자에 100개씩 가득 담아 팔려고 합니다. 최대 몇 개까지 팔 수 있나요?`,
          `${fullCount}개`,
          {
            type: 'text-quiz',
            format: 'text',
            acceptedAnswers: [`${fullCount}`, `${fullCount}개`],
          }
        )
      );
    }
  }
  return items;
}

/** Step 6: 반올림하여 나타내기 (자연수·소수·역산) */
function makeStep6Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string
): Problem[] {
  const items: Problem[] = [];
  for (let i = 0; i < count; i++) {
    const m = i % 4;
    if (m === 0) {
      // 반올림하여 십의 자리까지 (일의 자리 5 이상 올림 / 4 이하 버림)
      const ones = i % 2 === 0 ? randInt(5, 9) : randInt(1, 4);
      const n = randInt(14, 86) * 10 + ones;
      const ans = roundToUnit(n, 10);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '반올림 (십의 자리까지)',
          `${n}${eulReul(n)} 반올림하여 십의 자리까지 나타내면 [  ]입니다.`,
          `${ans}`,
          { type: 'text-quiz', format: 'text' }
        )
      );
    } else if (m === 1) {
      // 반올림하여 백의 자리까지
      const tens = Math.random() < 0.5 ? randInt(5, 9) : randInt(1, 4);
      const n = randInt(12, 85) * 100 + tens * 10 + randInt(1, 9);
      const ans = roundToUnit(n, 100);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '반올림 (백의 자리까지)',
          `${n}${eulReul(n)} 반올림하여 백의 자리까지 나타내면 [  ]입니다.`,
          `${ans}`,
          { type: 'text-quiz', format: 'text' }
        )
      );
    } else if (m === 2) {
      // 소수 반올림하여 소수 첫째 자리까지
      const whole = randInt(1, 8);
      const t = randInt(1, 8);
      const h = Math.random() < 0.5 ? randInt(5, 9) : randInt(1, 4);
      const numStr = `${whole}.${t}${h}`;
      const ans = roundDecimal(parseFloat(numStr), 1);
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '소수 반올림',
          `${numStr}${eulReul(h)} 반올림하여 소수 첫째 자리까지 나타내면 [  ]입니다.`,
          ans,
          { type: 'text-quiz', format: 'text' }
        )
      );
    } else {
      // 반올림 역산 (가장 작은 자연수 / 가장 큰 자연수)
      const target = randInt(3, 8) * 10;
      const askMin = Math.random() < 0.5;
      const ans = askMin ? target - 5 : target + 4;
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '반올림 역산',
          `반올림하여 십의 자리까지 나타내면 ${target}${iGa(target)} 되는 자연수 중 가장 ${
            askMin ? '작은' : '큰'
          } 수는 [  ]입니다.`,
          `${ans}`,
          { type: 'text-quiz', format: 'text' }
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

export function generateUnit_5_2_1_Problems(stepId: string): Problem[] {
  const m = stepId.match(/step(\d+)/);
  const stepNo = m ? parseInt(m[1], 10) : 1;

  // 7차시 [종합]: 이상·이하·초과·미만 (3x3, 9문항)
  // - 1·2열(1·2·4·5·7·8번, 6문항): 주어진 수 중 조건에 맞는 수에 O표 하기
  // - 3열(3·6·9번, 3문항): 수직선에 나타낸 수의 범위 쓰기 (예: 10 이상)
  if (stepNo === 7) {
    type RangeKind = '이상' | '이하' | '초과' | '미만';
    const choiceBases = shuffle([15, 20, 24, 28, 30, 35, 40, 45, 50, 60]).slice(0, 6);
    const extraPair: [RangeKind, RangeKind] =
      Math.random() < 0.5 ? ['이상', '미만'] : ['이하', '초과'];
    const choiceKinds: RangeKind[] = ['이상', '이하', '초과', '미만', extraPair[0], extraPair[1]];

    const makeChoiceItem = (id: number, kind: RangeKind, k: number): Problem => {
      const candidates =
        kind === '이상'
          ? shuffle([k - 4, k - 1, k, k + 3])
          : kind === '이하'
          ? shuffle([k - 5, k, k + 2, k + 6])
          : kind === '초과'
          ? shuffle([k - 3, k, k + 2, k + 7])
          : shuffle([k - 6, k - 2, k, k + 4]);
      const ansList = candidates.filter(v =>
        kind === '이상' ? v >= k : kind === '이하' ? v <= k : kind === '초과' ? v > k : v < k
      );
      return makeTextProblem(
        id,
        5,
        '종합평가',
        `${kind}인 수 찾기`,
        `${k} ${kind}인 수를 모두 찾아 O 하세요.`,
        ansList.join(', '),
        {
          type: 'text-quiz',
          format: 'text',
          choiceItems: candidates.map(String),
        }
      );
    };

    const linePresets = shuffle([
      { min: 10, max: 15, step: 1 },
      { min: 20, max: 25, step: 1 },
      { min: 30, max: 35, step: 1 },
      { min: 10, max: 35, step: 5 },
      { min: 20, max: 45, step: 5 },
    ]).slice(0, 3);
    const lineKinds: RangeKind[] = shuffle<RangeKind>(['이상', '이하', '초과', '미만']).slice(0, 3);
    // 반드시 포함(●: 이상/이하)과 제외(○: 초과/미만)가 모두 포함되도록 보장
    if (!lineKinds.some(k => k === '이상' || k === '이하')) {
      lineKinds[0] = '이상';
    }
    if (!lineKinds.some(k => k === '초과' || k === '미만')) {
      lineKinds[1] = '초과';
    }

    const makeLineItem = (
      id: number,
      kind: RangeKind,
      preset: { min: number; max: number; step: number }
    ): Problem => {
      const isLeft = kind === '이상' || kind === '초과';
      const inclusive = kind === '이상' || kind === '이하';
      const k = preset.min + preset.step * (isLeft ? 2 : 3);
      return makeTextProblem(
        id,
        5,
        '종합평가',
        `수직선 읽기 (${kind})`,
        '수직선에 나타낸 수의 범위를 쓰세요.\n(예: 10 이상)',
        `${k} ${kind}`,
        {
          type: 'text-quiz',
          format: 'text',
          displayStr: `수직선 (${k} ${kind})`,
          mathVisual: {
            kind: 'range-numberline',
            min: preset.min,
            max: preset.max,
            step: preset.step,
            ...(isLeft
              ? { leftVal: k, leftInclusive: inclusive }
              : { rightVal: k, rightInclusive: inclusive }),
          },
        }
      );
    };

    // 3x3 그리드 배치: [1(O), 2(O), 3(수직선), 4(O), 5(O), 6(수직선), 7(O), 8(O), 9(수직선)]
    const list: Problem[] = [
      makeChoiceItem(1, choiceKinds[0], choiceBases[0]),
      makeChoiceItem(2, choiceKinds[1], choiceBases[1]),
      makeLineItem(3, lineKinds[0], linePresets[0]),
      makeChoiceItem(4, choiceKinds[2], choiceBases[2]),
      makeChoiceItem(5, choiceKinds[3], choiceBases[3]),
      makeLineItem(6, lineKinds[1], linePresets[1]),
      makeChoiceItem(7, choiceKinds[4], choiceBases[4]),
      makeChoiceItem(8, choiceKinds[5], choiceBases[5]),
      makeLineItem(9, lineKinds[2], linePresets[2]),
    ];
    return list;
  }

  // 8차시 [종합]: 올림 · 버림 · 반올림 (3x3, 9문항)
  if (stepNo === 8) {
    const list: Problem[] = [
      ...makeStep4Items(3, 1, 5, '종합평가'),
      ...makeStep5Items(3, 4, 5, '종합평가'),
      ...makeStep6Items(3, 7, 5, '종합평가'),
    ];
    return list.map((p, idx) => ({ ...p, id: idx + 1 }));
  }

  // 9차시 [종합]: 1단원 수의 범위와 어림하기 전체 (3x3, 9문항)
  if (stepNo >= 9) {
    const list: Problem[] = [
      ...makeStep1Items(1, 1, 5, '단원종합'),
      ...makeStep2Items(1, 2, 5, '단원종합'),
      ...makeStep3Items(2, 3, 5, '단원종합'),
      ...makeStep4Items(1, 5, 5, '단원종합'),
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
    // 1차시: 크기 비교 & 기준수 포함 직전 감각 복습
    const k1 = randInt(25, 65);
    const k2 = randInt(30, 70);
    review = [
      makeTextProblem(
        5,
        3,
        '누적복습',
        '수의 크기 비교',
        `${k1}보다 크거나 같은 수를 고르세요.\n(보기에서 모두 O 하세요)`,
        [k1, k1 + 4].join(', '),
        {
          type: 'text-quiz',
          format: 'text',
          choiceItems: shuffle([k1 - 5, k1 - 1, k1, k1 + 4]).map(String),
        }
      ),
      makeTextProblem(
        6,
        3,
        '누적복습',
        '수의 크기 비교',
        `${k2}보다 작거나 같은 수를 고르세요.\n(보기에서 모두 O 하세요)`,
        [k2 - 6, k2].join(', '),
        {
          type: 'text-quiz',
          format: 'text',
          choiceItems: shuffle([k2 - 6, k2, k2 + 2, k2 + 9]).map(String),
        }
      ),
    ];
  } else {
    review = makeItemsForStep(stepNo - 1, 2, 5, 3, '누적복습');
  }

  // 7~10번 오늘목표
  const target = makeItemsForStep(stepNo, 4, 7, 5, '오늘목표');

  return [...prereq, ...review, ...target].map((p, idx) => ({ ...p, id: idx + 1 }));
}
