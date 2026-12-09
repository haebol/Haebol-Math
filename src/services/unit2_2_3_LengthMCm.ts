/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';

/* ==========================================================================
   해볼수학 | 초등 2학년 2학기 3단원 [길이 재기] (1 m = 100 cm · 변환 · 합과 차)
   - unitId: 2203
   - 1~6차시 (기본 10문항, 2x5 그리드):
     * 1~2번 [선수학습]: 100 만들기 & 합이 100 넘는 두 자리 덧셈 (100 cm = 1 m 직결)
     * 3~4번 [선수학습]: 100 − □ & 받아내림 두 자리 뺄셈 (1 m 빌려오기 직결)
     * 5~6번 [누적복습]: 직전 차시 누적 복습 (1차시는 2-1 cm 자·합차 복습)
     * 7~10번 [오늘목표]: 해당 차시 핵심 m·cm 변환/연산 4문항
       - 4~6차시(길이의 합·차): 7~8번 가로셈, 9~10번 compoundMath 세로셈
   - 7~9차시 ([종합] 9문항, 3x3 그리드):
     * 7차시: [종합] m·cm 단위 변환과 크기 비교
     * 8차시: [종합] 길이의 합과 차 (받아올림 · 받아내림)
     * 9차시: [종합] 3단원 길이 재기 전체 (변환·합·차)
   ========================================================================== */

export const UNIT_2_2_3_LEVELS = [
  {
    id: 1,
    title: '① cm보다 큰 단위 m 알아보기 (1 m = 100 cm)',
    shortLabel: '1 m = 100 cm 알아보기',
    example: '3 m = 300 cm, 500 cm = 5 m',
  },
  {
    id: 2,
    title: '② 몇 m 몇 cm ↔ 몇 cm 바꾸기 (기본)',
    shortLabel: 'm·cm ↔ cm 변환 (기본)',
    example: '2 m 35 cm = 235 cm, 460 cm = 4 m 60 cm',
  },
  {
    id: 3,
    title: '③ 중간 0이 있는 m·cm 변환 (1 m 5 cm = 105 cm)',
    shortLabel: '중간 0이 있는 m·cm 변환',
    example: '1 m 5 cm = 105 cm, 308 cm = 3 m 8 cm',
  },
  {
    id: 4,
    title: '④ 길이의 합 구하기 (받아올림 없음)',
    shortLabel: '길이의 합 (받아올림 없음)',
    example: '2 m 30 cm + 1 m 45 cm = 3 m 75 cm',
  },
  {
    id: 5,
    title: '⑤ 길이의 합 구하기 (100 cm 받아올림)',
    shortLabel: '길이의 합 (100 cm 올림)',
    example: '1 m 60 cm + 2 m 55 cm = 4 m 15 cm',
  },
  {
    id: 6,
    title: '⑥ 길이의 차 구하기 (받아내림 없음 · 있음)',
    shortLabel: '길이의 차 (내림 없음·있음)',
    example: '4 m 20 cm − 1 m 50 cm = 2 m 70 cm',
  },
  {
    id: 7,
    title: '⑦ [종합] m ↔ cm 단위 변환',
    shortLabel: '[종합] m ↔ cm 단위 변환',
    example: '3 m 5 cm = 305 cm, 460 cm = 4 m 60 cm',
  },
  {
    id: 8,
    title: '⑧ [종합] 길이의 합과 차 (받아올림 · 받아내림)',
    shortLabel: '[종합] 길이의 합과 차',
    example: '1 m 60 cm + 2 m 55 cm, 4 m 20 cm − 1 m 50 cm',
  },
  {
    id: 9,
    title: '⑨ [종합] 3단원 길이 재기 전체 (변환·합·차)',
    shortLabel: '[종합] 3단원 길이 재기 전체',
    example: '단위 변환 + m·cm 합과 차 세로셈 종합',
  },
] as const;

export const UNIT_2_2_3_STEPS: TargetAnalysis[] = UNIT_2_2_3_LEVELS.map((lvl) => ({
  id: `unit_2_2_3_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 2203,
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
    '100 만들기·올림 덧셈(1~2번), 100−□·내림 뺄셈(3~4번), 직전 차시 누적 복습(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_2_2_3_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.shortLabel,
    subtractionBorrowing: lvl.id >= 6,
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
// 선수학습 1~2번: 100 만들기 & 합이 100 넘는 두 자리 덧셈 (100 cm = 1 m 직결)
// --------------------------------------------------------------------------
function makePrereq100Add(id: number): Problem {
  if (id === 1) {
    const a = randInt(2, 8) * 10 + (Math.random() < 0.5 ? 0 : 5);
    const ans = 100 - a;
    return makeTextProblem(
      id,
      1,
      '선수학습',
      '100 만들기 (1 m = 100 cm)',
      `${a} + [   ] = 100`,
      `${ans}`
    );
  }
  const a = randInt(5, 8) * 10 + randInt(0, 9);
  const b = randInt(100 - a + 5, 95);
  const ans = a + b;
  return {
    id,
    stage: 1,
    stageName: '선수학습',
    stageSubtitle: '100 넘는 두 자리 덧셈',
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
// 선수학습 3~4번: 100 − □ & 받아내림 두 자리 뺄셈 (1 m 빌려오기 직결)
// --------------------------------------------------------------------------
function makePrereq100Sub(id: number): Problem {
  if (id === 3) {
    const b = randInt(15, 85);
    const ans = 100 - b;
    return {
      id,
      stage: 2,
      stageName: '선수학습',
      stageSubtitle: '100에서 빼기 (1 m 빌려오기)',
      stageColor: 'amber',
      type: 'subtraction',
      format: 'horizontal',
      num1: 100,
      num2: b,
      answer: ans,
      displayStr: `100 − ${b} =`,
      horizontalExpr: `100 − ${b} =`,
      answerStr: `${ans}`,
    };
  }
  const a = randInt(11, 15) * 10 + randInt(0, 5);
  const b = randInt(4, 8) * 10 + randInt(6, 9);
  const ans = a - b;
  return {
    id,
    stage: 2,
    stageName: '선수학습',
    stageSubtitle: '받아내림 뺄셈',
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
// 차시별 핵심 문항 빌더
// --------------------------------------------------------------------------

/** Step 1: 1 m = 100 cm 알아보기 & 알맞은 단위 고르기 */
function makeStep1Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const ms = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const unitPickPool = shuffle([
    { q: '알맞은 단위를 쓰세요. (cm, m)\n교실의 가로 길이: 약 8 [   ]', a: 'm' },
    { q: '알맞은 단위를 쓰세요. (cm, m)\n연필 한 자루의 길이: 약 17 [   ]', a: 'cm' },
    { q: '알맞은 단위를 쓰세요. (cm, m)\n교실 칠판의 가로 길이: 약 4 [   ]', a: 'm' },
    { q: '알맞은 단위를 쓰세요. (cm, m)\n수학 교과서의 길이: 약 26 [   ]', a: 'cm' },
    { q: '알맞은 단위를 쓰세요. (cm, m)\n운동장 달리기 트랙의 폭: 약 5 [   ]', a: 'm' },
    { q: '알맞은 단위를 쓰세요. (cm, m)\n크레파스 한 자루의 길이: 약 9 [   ]', a: 'cm' },
  ]);

  const items: Problem[] = [];
  for (let i = 0; i < count; i++) {
    if (i % 3 === 0) {
      const m = ms[i % ms.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          'm → cm 바꾸기',
          `${m} m = [   ] cm`,
          `${m * 100} cm`
        )
      );
    } else if (i % 3 === 1) {
      const m = ms[(i + 3) % ms.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          'cm → m 바꾸기',
          `${m * 100} cm = [   ] m`,
          `${m} m`
        )
      );
    } else {
      const u = unitPickPool[i % unitPickPool.length];
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '알맞은 단위 고르기',
          u.q,
          u.a
        )
      );
    }
  }
  return items;
}

/** Step 2: 몇 m 몇 cm ↔ 몇 cm (기본, cm >= 10) */
function makeStep2Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const used = new Set<string>();
  const items: Problem[] = [];
  for (let i = 0; i < count; i++) {
    let m = 2;
    let cm = 35;
    for (let t = 0; t < 25; t++) {
      m = randInt(1, 7);
      cm = randInt(1, 9) * 10 + (Math.random() < 0.45 ? 0 : randInt(1, 9));
      if (!used.has(`${m}_${cm}`)) {
        used.add(`${m}_${cm}`);
        break;
      }
    }
    const total = m * 100 + cm;
    if (i % 2 === 0) {
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          'm·cm → cm 바꾸기',
          `${m} m ${cm} cm = [   ] cm`,
          `${total} cm`
        )
      );
    } else {
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          'cm → m·cm 바꾸기',
          `${total} cm = [   ] m [   ] cm`,
          `${m} m ${cm} cm`
        )
      );
    }
  }
  return items;
}

/** Step 3: 중간 0이 있는 m·cm 변환 (1 m 5 cm = 105 cm) */
function makeStep3Items(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const used = new Set<string>();
  const items: Problem[] = [];
  for (let i = 0; i < count; i++) {
    let m = 1;
    let cm = 5;
    for (let t = 0; t < 25; t++) {
      m = randInt(1, 8);
      cm = randInt(1, 9);
      if (!used.has(`${m}_${cm}`)) {
        used.add(`${m}_${cm}`);
        break;
      }
    }
    const total = m * 100 + cm;
    if (i % 2 === 0) {
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '중간 0 함정 (m·cm → cm)',
          `${m} m ${cm} cm = [   ] cm`,
          `${total} cm`
        )
      );
    } else {
      items.push(
        makeTextProblem(
          startId + i,
          stage,
          stageName,
          '중간 0 함정 (cm → m·cm)',
          `${total} cm = [   ] m [   ] cm`,
          `${m} m ${cm} cm`
        )
      );
    }
  }
  return items;
}

/** 복합단위 (m, cm) 합/차 문항 빌더 (가로/세로 모두 지원) */
function makeCompoundLengthProblem(
  id: number,
  stage: ProblemStage,
  stageName: string,
  stageSubtitle: string,
  m1: number,
  cm1: number,
  m2: number,
  cm2: number,
  op: '+' | '-',
  format: 'horizontal' | 'vertical'
): Problem {
  const total1 = m1 * 100 + cm1;
  const total2 = m2 * 100 + cm2;
  const resTotal = op === '+' ? total1 + total2 : total1 - total2;
  const ansM = Math.floor(resTotal / 100);
  const ansCm = resTotal % 100;
  const opChar = op === '+' ? '+' : '−';
  const horizText = `${m1} m ${cm1} cm ${opChar} ${m2} m ${cm2} cm = [   ] m [   ] cm`;
  const ansText = ansCm === 0 ? `${ansM} m` : `${ansM} m ${ansCm} cm`;

  return {
    id,
    stage,
    stageName,
    stageSubtitle,
    stageColor: stage === 3 ? 'indigo' : 'emerald',
    type: op === '+' ? 'addition' : 'subtraction',
    format,
    questionText: format === 'horizontal' ? horizText : undefined,
    displayStr: horizText,
    answerStr: ansText,
    compoundMath: {
      unitMajor: 'm',
      unitMinor: 'cm',
      val1Major: m1,
      val1Minor: cm1,
      val2Major: m2,
      val2Minor: cm2,
      op,
      ansMajor: ansM,
      ansMinor: ansCm,
    },
  };
}

/** Step 4: 길이의 합 (받아올림 없음) */
function makeStep4Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string,
  allVertical = false
): Problem[] {
  const used = new Set<string>();
  const items: Problem[] = [];
  for (let i = 0; i < count; i++) {
    let m1 = 2, cm1 = 30, m2 = 1, cm2 = 45;
    for (let t = 0; t < 30; t++) {
      m1 = randInt(1, 5);
      m2 = randInt(1, 4);
      cm1 = randInt(10, 58);
      cm2 = randInt(10, 95 - cm1);
      if (cm1 + cm2 < 100 && !used.has(`${m1}_${cm1}_${m2}_${cm2}`)) {
        used.add(`${m1}_${cm1}_${m2}_${cm2}`);
        break;
      }
    }
    const fmt: 'horizontal' | 'vertical' = allVertical || i >= Math.floor(count / 2) ? 'vertical' : 'horizontal';
    items.push(
      makeCompoundLengthProblem(
        startId + i,
        stage,
        stageName,
        '길이의 합 (올림 없음)',
        m1,
        cm1,
        m2,
        cm2,
        '+',
        fmt
      )
    );
  }
  return items;
}

/** Step 5: 길이의 합 (100 cm 받아올림) */
function makeStep5Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string,
  allVertical = false
): Problem[] {
  const used = new Set<string>();
  const items: Problem[] = [];
  for (let i = 0; i < count; i++) {
    let m1 = 1, cm1 = 65, m2 = 2, cm2 = 50;
    for (let t = 0; t < 30; t++) {
      m1 = randInt(1, 5);
      m2 = randInt(1, 4);
      cm1 = randInt(35, 88);
      cm2 = randInt(Math.max(25, 105 - cm1), 95);
      if (cm1 + cm2 > 100 && cm1 + cm2 < 195 && !used.has(`${m1}_${cm1}_${m2}_${cm2}`)) {
        used.add(`${m1}_${cm1}_${m2}_${cm2}`);
        break;
      }
    }
    const fmt: 'horizontal' | 'vertical' = allVertical || i >= Math.floor(count / 2) ? 'vertical' : 'horizontal';
    items.push(
      makeCompoundLengthProblem(
        startId + i,
        stage,
        stageName,
        '길이의 합 (100 cm 받아올림)',
        m1,
        cm1,
        m2,
        cm2,
        '+',
        fmt
      )
    );
  }
  return items;
}

/** Step 6: 길이의 차 (받아내림 없음 · 있음) */
function makeStep6Items(
  count: number,
  startId: number,
  stage: ProblemStage,
  stageName: string,
  allVertical = false
): Problem[] {
  const used = new Set<string>();
  const items: Problem[] = [];
  for (let i = 0; i < count; i++) {
    const needBorrow = i % 2 === 1;
    let m1 = 4, cm1 = 75, m2 = 1, cm2 = 30;
    for (let t = 0; t < 30; t++) {
      if (!needBorrow) {
        m1 = randInt(3, 8);
        m2 = randInt(1, m1 - 1);
        cm1 = randInt(35, 95);
        cm2 = randInt(10, cm1 - 5);
      } else {
        m1 = randInt(3, 8);
        m2 = randInt(1, m1 - 2);
        cm1 = randInt(10, 48);
        cm2 = randInt(cm1 + 12, 92);
      }
      if (!used.has(`${m1}_${cm1}_${m2}_${cm2}`)) {
        used.add(`${m1}_${cm1}_${m2}_${cm2}`);
        break;
      }
    }
    const fmt: 'horizontal' | 'vertical' = allVertical || i >= Math.floor(count / 2) ? 'vertical' : 'horizontal';
    items.push(
      makeCompoundLengthProblem(
        startId + i,
        stage,
        stageName,
        needBorrow ? '길이의 차 (1 m 받아내림)' : '길이의 차 (내림 없음)',
        m1,
        cm1,
        m2,
        cm2,
        '-',
        fmt
      )
    );
  }
  return items;
}

/** 다른 단위 길이 크기 비교 문항 */
function makeCompareItems(count: number, startId: number, stage: ProblemStage, stageName: string): Problem[] {
  const cases = shuffle([
    { left: '1 m 8 cm', right: '180 cm', ans: '<' },
    { left: '2 m 30 cm', right: '203 cm', ans: '>' },
    { left: '3 m 5 cm', right: '305 cm', ans: '=' },
    { left: '4 m 20 cm', right: '420 cm', ans: '=' },
    { left: '1 m 9 cm', right: '190 cm', ans: '<' },
    { left: '5 m 10 cm', right: '501 cm', ans: '>' },
    { left: '2 m 4 cm', right: '240 cm', ans: '<' },
    { left: '3 m 60 cm', right: '306 cm', ans: '>' },
  ]).slice(0, count);

  return cases.map((c, idx) =>
    makeTextProblem(
      startId + idx,
      stage,
      stageName,
      '길이 크기 비교',
      `크기를 비교하여 ○ 안에 >, =, < 를 쓰세요.\n${c.left}  ○  ${c.right}`,
      c.ans
    )
  );
}

// --------------------------------------------------------------------------
// 메인 생성기
// --------------------------------------------------------------------------
export function generateUnit_2_2_3_Problems(stepId: string): Problem[] {
  const match = stepId.match(/step(\d+)$/);
  const stepNum = match ? parseInt(match[1], 10) : 1;

  // 7차시 [종합] m ↔ cm 양방향 단위 변환 단일 유형 통일 (3x3, 9문항)
  // - 크기 비교 삭제, answerTemplate으로 '='를 2행에 깔끔하게 정렬
  // - 1번 예시풀이: 십의 자리가 0인 최다 오답 유형 (예: 3 m 5 cm = 305 cm)
  if (stepNum === 7) {
    const used = new Set<string>();
    const pickPair = (zeroTen: boolean): { m: number; cm: number } => {
      for (let t = 0; t < 50; t++) {
        const m = randInt(1, 8);
        const cm = zeroTen
          ? randInt(1, 9)
          : randInt(1, 9) * 10 + (Math.random() < 0.4 ? 0 : randInt(1, 9));
        const key = `${m}_${cm}`;
        if (!used.has(key)) {
          used.add(key);
          return { m, cm };
        }
      }
      const fallbackM = (used.size % 8) + 1;
      const fallbackCm = zeroTen ? (used.size % 9) + 1 : 25 + used.size;
      used.add(`${fallbackM}_${fallbackCm}`);
      return { m: fallbackM, cm: fallbackCm };
    };

    const makeToCm = (id: number, m: number, cm: number, zeroTen: boolean): Problem => {
      const total = m * 100 + cm;
      return makeTextProblem(
        id,
        5,
        '종합',
        zeroTen ? '중간 0 함정 (m·cm → cm)' : 'm·cm → cm 바꾸기',
        `${m} m ${cm} cm = [   ] cm`,
        `${total} cm`,
        {
          answerTemplate: {
            slots: [{ unit: 'cm', answer: `${total}` }],
          },
        }
      );
    };

    const makeToMCm = (id: number, m: number, cm: number, zeroTen: boolean): Problem => {
      const total = m * 100 + cm;
      return makeTextProblem(
        id,
        5,
        '종합',
        zeroTen ? '중간 0 함정 (cm → m·cm)' : 'cm → m·cm 바꾸기',
        `${total} cm = [   ] m [   ] cm`,
        `${m} m ${cm} cm`,
        {
          answerTemplate: {
            slots: [
              { unit: 'm', answer: `${m}` },
              { unit: 'cm', answer: `${cm}` },
            ],
          },
        }
      );
    };

    // 1번 예시풀이 고정: 십의 자리 0 최다 오답 유형 (3 m 5 cm = 305 cm)
    used.add('3_5');
    const plan: Array<{ dir: 'toCm' | 'toMCm'; zeroTen: boolean }> = [
      { dir: 'toCm', zeroTen: true },   // #1 예시풀이 (3 m 5 cm = 305 cm)
      { dir: 'toMCm', zeroTen: false }, // #2
      { dir: 'toCm', zeroTen: false },  // #3
      { dir: 'toMCm', zeroTen: true },  // #4
      { dir: 'toCm', zeroTen: false },  // #5
      { dir: 'toMCm', zeroTen: false }, // #6
      { dir: 'toCm', zeroTen: true },   // #7 학생 재풀이 (중간 0 함정)
      { dir: 'toMCm', zeroTen: true },  // #8 학생 재풀이 (중간 0 함정)
      { dir: 'toCm', zeroTen: false },  // #9
    ];

    return plan.map((slot, idx) => {
      const no = idx + 1;
      const pair = no === 1 ? { m: 3, cm: 5 } : pickPair(slot.zeroTen);
      return slot.dir === 'toCm'
        ? makeToCm(no, pair.m, pair.cm, slot.zeroTen)
        : makeToMCm(no, pair.m, pair.cm, slot.zeroTen);
    });
  }

  // 8차시 [종합] 길이의 합과 차 (3x3, 9문항 — 합 올림X 2 + 합 100cm 올림 3 + 차 내림X/O 4, 세로셈)
  if (stepNum === 8) {
    const p1to2 = makeStep4Items(2, 1, 5, '종합', true);
    const p3to5 = makeStep5Items(3, 3, 5, '종합', true);
    const p6to9 = makeStep6Items(4, 6, 5, '종합', true);
    return [...p1to2, ...p3to5, ...p6to9].map((p, idx) => ({
      ...p,
      id: idx + 1,
    }));
  }

  // 9차시 [종합] 3단원 길이 재기 전체 (3x3, 9문항 — 변환 3 + 합 3 + 차 3, 합·차는 세로셈)
  if (stepNum >= 9) {
    const p1 = makeStep2Items(1, 1, 5, '종합');
    const p2 = makeStep3Items(1, 2, 5, '종합');
    const p3 = makeCompareItems(1, 3, 5, '종합');
    const p4 = makeStep4Items(1, 4, 5, '종합', true);
    const p5to6 = makeStep5Items(2, 5, 5, '종합', true);
    const p7to9 = makeStep6Items(3, 7, 5, '종합', true);
    return [...p1, ...p2, ...p3, ...p4, ...p5to6, ...p7to9].map((p, idx) => ({
      ...p,
      id: idx + 1,
    }));
  }

  // 1~6차시 (2x5, 10문항: 선수 4 + 누적복습 2 + 오늘목표 4)
  const p1 = makePrereq100Add(1);
  const p2 = makePrereq100Add(2);
  const p3 = makePrereq100Sub(3);
  const p4 = makePrereq100Sub(4);

  let review: Problem[];
  if (stepNum === 1) {
    // 1차시 누적복습: 2-1 cm 자 읽기 & cm 합차 복습
    const s = randInt(2, 4);
    const e = randInt(s + 3, 9);
    const len = e - s;
    const cmA = randInt(14, 28);
    const cmB = randInt(8, 19);
    review = [
      makeTextProblem(
        5,
        3,
        '누적복습',
        '2-1 cm 자 읽기',
        '색연필의 길이는 몇 cm인가요?',
        `${len} cm`,
        {
          displayStr: `눈금 ${s} → ${e} (${len} cm)`,
          mathVisual: {
            kind: 'ruler',
            totalMm: len * 10,
            startCm: s,
            endCm: e,
            cmOnly: true,
          },
        }
      ),
      makeTextProblem(
        6,
        3,
        '누적복습',
        '2-1 cm 길이의 합',
        `${cmA} cm + ${cmB} cm = [   ] cm`,
        `${cmA + cmB} cm`
      ),
    ];
  } else if (stepNum === 2) {
    review = makeStep1Items(2, 5, 3, '누적복습');
  } else if (stepNum === 3) {
    review = makeStep2Items(2, 5, 3, '누적복습');
  } else if (stepNum === 4) {
    review = makeStep3Items(2, 5, 3, '누적복습');
  } else if (stepNum === 5) {
    review = makeStep4Items(2, 5, 3, '누적복습', false);
  } else {
    review = makeStep5Items(2, 5, 3, '누적복습', false);
  }

  let targets: Problem[];
  if (stepNum === 1) {
    targets = makeStep1Items(4, 7, 5, '오늘목표');
  } else if (stepNum === 2) {
    targets = makeStep2Items(4, 7, 5, '오늘목표');
  } else if (stepNum === 3) {
    targets = makeStep3Items(4, 7, 5, '오늘목표');
  } else if (stepNum === 4) {
    targets = makeStep4Items(4, 7, 5, '오늘목표', false);
  } else if (stepNum === 5) {
    targets = makeStep5Items(4, 7, 5, '오늘목표', false);
  } else {
    targets = makeStep6Items(4, 7, 5, '오늘목표', false);
  }

  return [p1, p2, p3, p4, ...review, ...targets].map((p, idx) => ({
    ...p,
    id: idx + 1,
  }));
}
