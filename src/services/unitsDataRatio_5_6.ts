/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, ProblemStage, TargetAnalysis } from '../types/math';
import { eulReul, eunNeun, gwaWa, iGa, roEuro } from '../utils/koreanJosa';
import {
  buildTargetSteps,
  gcd,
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
   5-1 3단원. 규칙과 대응 (unit_5_1_3_step01..06, unitId: 5103)
   ============================================================================ */
export const UNIT_5_1_3_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_5_1_3_',
  5103,
  [
    { id: 1, title: '① 덧셈·뺄셈 대응 관계 (표 채우기)', shortLabel: '덧뺄셈 대응 관계', example: '형의 나이 = 동생의 나이 + 3' },
    { id: 2, title: '② 곱셈·나눗셈 대응 관계 (표 채우기)', shortLabel: '곱나눗셈 대응 관계', example: '자전거 바퀴 수 = 자전거 수 × 2' },
    { id: 3, title: '③ 대응 관계를 기호(○, △) 식으로 나타내기', shortLabel: '기호로 식 쓰기', example: '△ = ○ × 4, ○ + 5 = △' },
    { id: 4, title: '④ 식을 보고 □ 값 구하기 (역대응)', shortLabel: '대응식 활용', example: '△ = ○ × 3일 때 △=27이면 ○=9' },
    { id: 5, title: '⑤ 생활 속 대응 관계 문장제', shortLabel: '실생활 대응', example: '사각 탁자 수와 의자 수, 연필 묶음' },
    { id: 6, title: '⑥ [종합] 3단원 규칙과 대응 전체', shortLabel: '[종합] 규칙과 대응', example: '표 채우기 · 기호식 · 역대응 · 실생활 총정리' },
  ],
  '자연수의 혼합 계산(5-1), 규칙 찾기(4-1), 직전 차시 누적 복습'
);

function make513Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      const diff = randInt(2, 7);
      const askVal = randInt(8, 15);
      return makeQuiz(idx + 1, stage, stageName, '덧셈 대응 표', `표의 대응 관계를 보고 ○가 ${askVal}일 때 △의 값을 구하세요.`, `${askVal + diff}`, {
        mathVisual: {
          kind: 'pattern-table',
          headers: ['○', '1', '2', '3', '4', String(askVal)],
          rows: [['△', 1 + diff, 2 + diff, 3 + diff, 4 + diff, null]],
        },
      });
    }
    if (stepNo === 2) {
      const mul = randInt(2, 6);
      const askVal = randInt(7, 12);
      return makeQuiz(idx + 1, stage, stageName, '곱셈 대응 표', `표의 대응 관계를 보고 ○가 ${askVal}일 때 △의 값을 구하세요.`, `${askVal * mul}`, {
        mathVisual: {
          kind: 'pattern-table',
          headers: ['○', '1', '2', '3', '4', String(askVal)],
          rows: [['△', mul, mul * 2, mul * 3, mul * 4, null]],
        },
      });
    }
    if (stepNo === 3) {
      if (idx % 2 === 0) {
        const k = randInt(3, 8);
        return makeQuiz(idx + 1, stage, stageName, '덧셈 대응식', '표의 대응 관계를 식으로 나타낼 때 빈칸에 알맞은 수를 쓰세요.\n△ = ○ + [  ]', `${k}`, {
          mathVisual: {
            kind: 'pattern-table',
            headers: ['○', '1', '2', '3', '4'],
            rows: [['△', 1 + k, 2 + k, 3 + k, 4 + k]],
          },
        });
      }
      const k = randInt(2, 7);
      return makeQuiz(idx + 1, stage, stageName, '곱셈 대응식', '표의 대응 관계를 식으로 나타낼 때 빈칸에 알맞은 수를 쓰세요.\n△ = ○ × [  ]', `${k}`, {
        mathVisual: {
          kind: 'pattern-table',
          headers: ['○', '1', '2', '3', '4'],
          rows: [['△', k, k * 2, k * 3, k * 4]],
        },
      });
    }
    if (stepNo === 4) {
      const k = randInt(3, 8);
      const x = randInt(5, 14);
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '역대응 (나눗셈)', `두 양의 대응 관계가 「△ = ○ × ${k}」입니다. △가 ${x * k}일 때 ○는 [  ]입니다.`, `${x}`)
        : makeQuiz(idx + 1, stage, stageName, '역대응 (뺄셈)', `두 양의 대응 관계가 「△ = ○ + ${k}」입니다. △가 ${x + k}일 때 ○는 [  ]입니다.`, `${x}`);
    }
    // stepNo === 5: 실생활 대응
    const scenarios = [
      { item: '자전거', per: 2, part: '바퀴', n: randInt(6, 15) },
      { item: '사각형', per: 4, part: '꼭짓점', n: randInt(5, 12) },
      { item: '문어', per: 8, part: '다리', n: randInt(4, 9) },
      { item: '연필 묶음', per: 12, part: '연필', n: randInt(3, 8) },
    ];
    const sc = scenarios[idx % scenarios.length];
    return makeQuiz(
      idx + 1,
      stage,
      stageName,
      '실생활 대응 문장제',
      `${sc.item} 1개마다 ${sc.part}${iGa(sc.part)} ${sc.per}개씩 있습니다. ${sc.item}${iGa(sc.item)} ${sc.n}개일 때 ${sc.part}${eunNeun(sc.part)} 모두 몇 개일까요?`,
      `${sc.n * sc.per}개`,
      { acceptedAnswers: [`${sc.n * sc.per}`, `${sc.n * sc.per}개`] }
    );
  });
}

export function generateUnit_5_1_3_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo >= 6) {
    return reindexProblems([
      ...make513Target(1, 2, 5, '단원종합'),
      ...make513Target(2, 2, 5, '단원종합'),
      ...make513Target(3, 2, 5, '단원종합'),
      ...make513Target(4, 2, 5, '단원종합'),
      ...make513Target(5, 1, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const a = randInt(4, 15);
    const b = randInt(3, 9);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '곱셈 예열', a, '×', b)
      : makeHorizOp(idx + 1, 2, '선수학습', '나눗셈 예열', a * b, '÷', b);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make513Target, stepNo)]);
}

/* ============================================================================
   5-2 6단원. 평균과 가능성 (unit_5_2_6_step01..06, unitId: 5206)
   ============================================================================ */
export const UNIT_5_2_6_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_5_2_6_',
  5206,
  [
    { id: 1, title: '① 평균의 뜻과 평균 구하기 (3~4개 자료)', shortLabel: '평균 구하기', example: '(자료의 합) ÷ (자료의 수) = 평균' },
    { id: 2, title: '② 평균을 이용해 전체 합계 구하기', shortLabel: '평균으로 합계 구하기', example: '평균 × 자료의 수 = 전체 합계' },
    { id: 3, title: '③ 평균을 이용해 빠진 자료 구하기', shortLabel: '빠진 자료 구하기', example: '4회 평균이 85점일 때 4회차 점수 구하기' },
    { id: 4, title: '④ 일이 일어날 가능성 말로 표현하기', shortLabel: '가능성 말로 표현', example: '불가능하다 · 반반이다 · 확실하다' },
    { id: 5, title: '⑤ 일이 일어날 가능성 수로 나타내기', shortLabel: '가능성 수로 표현', example: '불가능 0, 반반 1/2(0.5), 확실 1' },
    { id: 6, title: '⑥ [종합] 평균 구하기', shortLabel: '[종합] 평균 구하기', example: '평균 구하기 · 전체 합계 · 빠진 자료 구하기 집중 점검' },
    { id: 7, title: '⑦ [종합] 일이 일어날 가능성', shortLabel: '[종합] 일이 일어날 가능성', example: '가능성을 말로 표현 · 0, 1/2(0.5), 1 수로 나타내기' },
    { id: 8, title: '⑧ [종합] 6단원 평균과 가능성 전체', shortLabel: '[종합] 평균과 가능성 전체', example: '평균 계산 · 빠진 자료 · 가능성 수치화 총정리' },
  ],
  '자연수 덧셈·나눗셈, 분수와 소수 표현, 직전 차시 누적 복습'
);

function make526Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  const variedSubjects = shuffle(['수학', '국어', '영어', '과학', '사회', '받아쓰기']);
  const variedCounts = shuffle([3, 4, 5, 6, 7, 8]);

  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      const avg = randInt(6, 20);
      const d1 = randInt(1, 4);
      const d2 = randInt(1, 3);
      const vals = [avg - d1, avg + d2, avg + d1 - d2, avg];
      return makeQuiz(idx + 1, stage, stageName, '평균 구하기', '다음 자료의 평균은 [  ]입니다.', `${avg}`, {
        displayStr: `자료(${vals.join(', ')})의 평균`,
        mathVisual: {
          kind: 'pattern-table',
          headers: ['회차', '1회', '2회', '3회', '4회'],
          rows: [['기록', ...vals]],
        },
      });
    }
    if (stepNo === 2) {
      const cnt = variedCounts[idx % variedCounts.length];
      const subject = variedSubjects[idx % variedSubjects.length];
      const avg = randInt(72, 94);
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '평균으로 총합 구하기',
        `학생 ${cnt}명의 ${subject} 점수 평균이 ${avg}점일 때, ${cnt}명의 점수 합계는 몇 점일까요?`,
        `${cnt * avg}점`,
        {
          displayStr: `${cnt}명 ${subject} 평균 ${avg}점 → 합계`,
          acceptedAnswers: [`${cnt * avg}`, `${cnt * avg}점`, `${cnt * avg} 점`],
        }
      );
    }
    if (stepNo === 3) {
      const avg = randInt(75, 90);
      const v1 = avg - randInt(2, 6);
      const v2 = avg + randInt(1, 5);
      const v3 = avg - randInt(1, 4);
      const v4 = avg * 4 - (v1 + v2 + v3);
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '빠진 자료 구하기',
        '다음 □ 안에 알맞은 수를 쓰세요.',
        `${v4}`,
        {
          displayStr: `표 평균 ${avg} (${v1}, ${v2}, ${v3}, □)`,
          mathVisual: {
            kind: 'pattern-table',
            headers: ['회차', '1회', '2회', '3회', '4회', '평균'],
            rows: [['점수', v1, v2, v3, null, avg]],
          },
        }
      );
    }
    if (stepNo === 4) {
      const qs = [
        { q: '빨간 공만 5개 들어 있는 주머니에서 빨간 공을 꺼낼 가능성은 어떤가요?', ans: '확실하다', choices: ['불가능하다', '반반이다', '확실하다'] },
        { q: '파란 공만 6개 들어 있는 주머니에서 노란 공을 꺼낼 가능성은 어떤가요?', ans: '불가능하다', choices: ['불가능하다', '반반이다', '확실하다'] },
        { q: '동전 1개를 던졌을 때 앞면이 나올 가능성은 어떤가요?', ans: '반반이다', choices: ['불가능하다', '반반이다', '확실하다'] },
        { q: '흰 공 3개, 검은 공 3개가 들어 있는 상자에서 흰 공을 꺼낼 가능성은 어떤가요?', ans: '반반이다', choices: ['불가능하다', '반반이다', '확실하다'] },
        { q: '주사위 1개를 굴렸을 때 1부터 6 사이의 눈이 나올 가능성은 어떤가요?', ans: '확실하다', choices: ['불가능하다', '반반이다', '확실하다'] },
        { q: '1부터 10까지의 수 카드 중 12가 적힌 카드를 뽑을 가능성은 어떤가요?', ans: '불가능하다', choices: ['불가능하다', '반반이다', '확실하다'] },
      ];
      const c = qs[idx % qs.length];
      return makeQuiz(idx + 1, stage, stageName, '가능성 말로 표현', c.q, c.ans, { choiceItems: c.choices });
    }
    // stepNo === 5: 가능성 수로 표현
    const qs = [
      { q: '주사위를 1번 굴려 짝수 눈이 나올 가능성을 분수로 나타내면 [  ]입니다.', ans: '1/2' },
      { q: '주사위를 1번 굴려 7의 눈이 나올 가능성을 수로 나타내면 [  ]입니다.', ans: '0' },
      { q: '주사위를 1번 굴려 6 이하의 눈이 나올 가능성을 수로 나타내면 [  ]입니다.', ans: '1' },
      { q: '동전을 던져 뒷면이 나올 가능성을 소수로 나타내면 [  ]입니다.', ans: '0.5' },
      { q: '숫자 카드 1, 2, 3, 4 중 홀수 카드를 뽑을 가능성을 분수로 나타내면 [  ]입니다.', ans: '1/2' },
      { q: '노란 공만 8개 들어 있는 주머니에서 노란 공을 꺼낼 가능성을 수로 나타내면 [  ]입니다.', ans: '1' },
    ];
    const c = qs[idx % qs.length];
    return makeQuiz(idx + 1, stage, stageName, '가능성 수로 표현', c.q, c.ans);
  });
}

export function generateUnit_5_2_6_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  const arrangeCols = (c1: Problem[], c2: Problem[], c3: Problem[]) =>
    reindexProblems([c1[0], c2[0], c3[0], c1[1], c2[1], c3[1], c1[2], c2[2], c3[2]]);

  // ⑥ [종합] 평균 구하기:
  // - 1열(1·4·7번): 표 자료의 평균 구하기
  // - 2열(2·5·8번): 평균으로 전체 합계 구하기 (과목·인원수 다양화)
  // - 3열(3·6·9번): 표 □ 안의 빠진 자료 구하기 (우측 하단 정답칸)
  if (stepNo === 6) {
    return arrangeCols(
      make526Target(1, 3, 5, '종합평가'),
      make526Target(2, 3, 5, '종합평가'),
      make526Target(3, 3, 5, '종합평가')
    );
  }
  if (stepNo === 7) {
    return reindexProblems([
      ...make526Target(4, 4, 5, '종합평가'),
      ...make526Target(5, 5, 5, '종합평가'),
    ]);
  }
  if (stepNo >= 8) {
    return reindexProblems([
      ...make526Target(1, 2, 5, '단원종합'),
      ...make526Target(2, 2, 5, '단원종합'),
      ...make526Target(3, 2, 5, '단원종합'),
      ...make526Target(4, 1, 5, '단원종합'),
      ...make526Target(5, 2, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const q = randInt(12, 35);
    const d = pick([3, 4, 5]);
    return idx < 2
      ? makeHorizOp(idx + 1, 1, '선수학습', '총합 나눗셈 예열', q * d, '÷', d)
      : makeHorizOp(idx + 1, 2, '선수학습', '총합 곱셈 예열', q, '×', d);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make526Target, stepNo)]);
}

/* ============================================================================
   6-1 4단원. 비와 비율 (unit_6_1_4_step01..08, unitId: 6104)
   ============================================================================ */
export const UNIT_6_1_4_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_6_1_4_',
  6104,
  [
    { id: 1, title: '① 두 수의 비 나타내기 (a : b)', shortLabel: '비 나타내기', example: '3과 5의 비 → 3 : 5 (기준량 5, 비교하는 양 3)' },
    { id: 2, title: '② 비율을 분수와 소수로 나타내기', shortLabel: '비율 (분수·소수)', example: '3 : 5의 비율 → 3/5 또는 0.6' },
    { id: 3, title: '③ 백분율(%) 구하기 (비율 × 100)', shortLabel: '백분율 구하기', example: '3/4 → 75%, 0.35 → 35%' },
    { id: 4, title: '④ 백분율을 분수·소수로 바꾸기', shortLabel: '백분율 ↔ 분수·소수', example: '40% → 0.4 또는 2/5' },
    { id: 5, title: '⑤ 비율과 백분율 실생활 활용 (할인·득표)', shortLabel: '백분율 활용', example: '20000원 옷을 20% 할인한 가격 구하기' },
    { id: 6, title: '⑥ [종합] 비와 비율 (분수 · 소수)', shortLabel: '[종합] 비와 비율', example: '기준량·비교하는 양 + 비율을 분수·소수로 표현' },
    { id: 7, title: '⑦ [종합] 백분율 변환과 실생활 활용', shortLabel: '[종합] 백분율과 활용', example: '비율 ↔ 백분율 자유 변환 + 할인·득표 실생활 활용' },
    { id: 8, title: '⑧ [종합] 4단원 비와 비율 전체', shortLabel: '[종합] 비와 비율 전체', example: '비 · 비율 · 백분율 · 실생활 활용 총정리' },
  ],
  '분수와 소수의 관계, 소수 나눗셈, 직전 차시 누적 복습'
);

function make614Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  const cleanPairs: Array<[number, number, string, number]> = [
    [1, 4, '0.25', 25],
    [3, 4, '0.75', 75],
    [1, 5, '0.2', 20],
    [2, 5, '0.4', 40],
    [3, 5, '0.6', 60],
    [4, 5, '0.8', 80],
    [3, 10, '0.3', 30],
    [7, 10, '0.7', 70],
    [9, 20, '0.45', 45],
    [11, 20, '0.55', 55],
    [7, 25, '0.28', 28],
    [13, 25, '0.52', 52],
  ];

  const shuffledPairs = shuffle(cleanPairs);

  return generateUniqueItems(count, idx => {
    const [a, b, dec, pct] = shuffledPairs[idx % shuffledPairs.length];
    if (stepNo === 1) {
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '비 쓰기', `${b}에 대한 ${a}의 비를 기호 ':'를 사용하여 나타내세요.`, `${a} : ${b}`, {
            acceptedAnswers: [`${a} : ${b}`, `${a}:${b}`],
          })
        : makeQuiz(idx + 1, stage, stageName, '기준량과 비교하는 양', `비 ${a} : ${b}에서 기준량은 [  ], 비교하는 양은 [  ]입니다.`, `${b}, ${a}`);
    }
    if (stepNo === 2) {
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '비율을 소수로', `비 ${a} : ${b}의 비율을 소수로 나타내면 [  ]입니다.`, dec)
        : makeQuiz(idx + 1, stage, stageName, '비율을 분수로', `비 ${a} : ${b}의 비율을 기약분수로 나타내면 [  ]입니다.`, `${a}/${b}`);
    }
    if (stepNo === 3) {
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '비 → 백분율', `비 ${a} : ${b}의 비율을 백분율로 나타내면 [  ]%입니다.`, `${pct}`)
        : makeQuiz(idx + 1, stage, stageName, '소수 → 백분율', `비율 ${dec}${eulReul(dec)} 백분율로 나타내면 [  ]%입니다.`, `${pct}`);
    }
    if (stepNo === 4) {
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '백분율 → 소수', `백분율 ${pct}%를 소수로 나타내면 [  ]입니다.`, dec)
        : makeQuiz(idx + 1, stage, stageName, '백분율 → 기약분수', `백분율 ${pct}%를 기약분수로 나타내면 [  ]입니다.`, `${a}/${b}`);
    }
    // stepNo === 5: 실생활 활용 (할인·성공률)
    if (idx % 2 === 0) {
      const price = pick([10000, 20000, 30000, 40000, 50000]);
      const disc = pick([10, 20, 25, 30]);
      const salePrice = (price * (100 - disc)) / 100;
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '할인 가격 구하기',
        `정가가 ${price}원인 운동화를 ${disc}% 할인하여 팔 때 판매 가격은 몇 원일까요?`,
        `${salePrice}원`,
        { acceptedAnswers: [`${salePrice}`, `${salePrice}원`] }
      );
    }
    const total = pick([20, 25, 40, 50]);
    const rate = pick([20, 40, 60, 80]);
    const part = (total * rate) / 100;
    return makeQuiz(
      idx + 1,
      stage,
      stageName,
      '전체에서 비율만큼 구하기',
      `전체 학생 ${total}명 중 ${rate}%가 찬성했습니다. 찬성한 학생은 몇 명일까요?`,
      `${part}명`,
      { acceptedAnswers: [`${part}`, `${part}명`] }
    );
  });
}

export function generateUnit_6_1_4_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 6) {
    return reindexProblems([
      ...make614Target(1, 4, 5, '종합평가'),
      ...make614Target(2, 5, 5, '종합평가'),
    ]);
  }
  if (stepNo === 7) {
    return reindexProblems([
      ...make614Target(3, 3, 5, '종합평가'),
      ...make614Target(4, 3, 5, '종합평가'),
      ...make614Target(5, 3, 5, '종합평가'),
    ]);
  }
  if (stepNo >= 8) {
    return reindexProblems([
      ...make614Target(1, 1, 5, '단원종합'),
      ...make614Target(2, 2, 5, '단원종합'),
      ...make614Target(3, 2, 5, '단원종합'),
      ...make614Target(4, 2, 5, '단원종합'),
      ...make614Target(5, 2, 5, '단원종합'),
    ]);
  }
  const divisors100 = shuffle([2, 4, 5, 10, 20, 25]);
  const prereqDiv = divisors100
    .slice(0, 2)
    .map((a, idx) => makeHorizOp(idx + 1, 1, '선수학습', '100 만들기 나눗셈', 100, '÷', a));
  const prereqMul = generateUniqueItems(2, idx => {
    const d1 = randInt(1, 9);
    const d2 = randInt(1, 9);
    return makeQuiz(idx + 3, 2, '선수학습', '소수×100 예열', `0.${d1}${d2} × 100 =`, `${d1 * 10 + d2}`);
  });
  return reindexProblems([...prereqDiv, ...prereqMul, ...splitReviewAndTarget(make614Target, stepNo)]);
}

/* ============================================================================
   6-1 5단원. 여러 가지 그래프 (unit_6_1_5_step01..06, unitId: 6105)
   ============================================================================ */
export const UNIT_6_1_5_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_6_1_5_',
  6105,
  [
    { id: 1, title: '① 띠그래프 알아보기 (백분율 읽기)', shortLabel: '띠그래프 읽기', example: '전체 100% 중 각 항목이 차지하는 비율 읽기' },
    { id: 2, title: '② 띠그래프로 항목 수 구하기', shortLabel: '띠그래프 수 계산', example: '전체 200명 중 35% → 70명' },
    { id: 3, title: '③ 원그래프 알아보기 (백분율 읽기)', shortLabel: '원그래프 읽기', example: '원그래프의 항목별 백분율과 빈칸(%) 구하기' },
    { id: 4, title: '④ 원그래프로 항목 수와 차이 구하기', shortLabel: '원그래프 수 계산', example: '두 항목의 백분율 차이를 이용해 학생 수 차이 구하기' },
    { id: 5, title: '⑤ 알맞은 그래프 선택과 자료 해석', shortLabel: '그래프 비교·해석', example: '비율 비교 → 띠/원그래프, 시간 변화 → 꺾은선그래프' },
    { id: 6, title: '⑥ [종합] 띠그래프 읽기와 항목 수 계산', shortLabel: '[종합] 띠그래프 종합', example: '띠그래프 백분율 읽기 · 전체 인원 대비 항목 수 계산' },
    { id: 7, title: '⑦ [종합] 원그래프 읽기와 그래프 해석', shortLabel: '[종합] 원그래프·해석', example: '원그래프 백분율·차이 계산 · 알맞은 그래프 선택' },
    { id: 8, title: '⑧ [종합] 5단원 여러 가지 그래프 전체', shortLabel: '[종합] 여러 가지 그래프 전체', example: '띠그래프 · 원그래프 · 백분율 계산 총정리' },
  ],
  '비와 비율·백분율(6-1 4단원), 그림·막대·꺾은선그래프, 직전 차시 누적 복습'
);

function make615Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  const presets = [
    {
      title: '희망 진로 조사',
      items: [
        { label: '교사', value: 40 },
        { label: '운동선수', value: 30 },
        { label: '과학자', value: 20 },
        { label: '기타', value: 10 },
      ],
    },
    {
      title: '좋아하는 운동',
      items: [
        { label: '축구', value: 45 },
        { label: '배드민턴', value: 25 },
        { label: '수영', value: 20 },
        { label: '기타', value: 10 },
      ],
    },
    {
      title: '방과 후 활동',
      items: [
        { label: '독서', value: 35 },
        { label: '코딩', value: 30 },
        { label: '미술', value: 25 },
        { label: '기타', value: 10 },
      ],
    },
    {
      title: '좋아하는 계절',
      items: [
        { label: '여름', value: 35 },
        { label: '봄', value: 30 },
        { label: '가을', value: 25 },
        { label: '겨울', value: 10 },
      ],
    },
  ];

  return generateUniqueItems(count, idx => {
    const p = presets[idx % presets.length];
    const targetIdx = Math.floor(idx / presets.length) % 3;
    const total = pick([100, 200, 300, 400]);

    if (stepNo === 1) {
      const target = p.items[targetIdx];
      return makeQuiz(idx + 1, stage, stageName, '띠그래프 백분율', `띠그래프를 보고 '${target.label}'${iGa(target.label)} 차지하는 비율은 몇 %인지 쓰세요.`, `${target.value}%`, {
        acceptedAnswers: [`${target.value}`, `${target.value}%`],
        mathVisual: { kind: 'chart-mini', chartType: 'strip', title: p.title, items: p.items },
      });
    }
    if (stepNo === 2) {
      const target = p.items[targetIdx];
      const val = (total * target.value) / 100;
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '띠그래프 학생 수',
        `전체 학생이 ${total}명일 때, '${target.label}'${eulReul(target.label)} 선택한 학생은 몇 명일까요?`,
        `${val}명`,
        {
          acceptedAnswers: [`${val}`, `${val}명`],
          mathVisual: { kind: 'chart-mini', chartType: 'strip', title: p.title, items: p.items },
        }
      );
    }
    if (stepNo === 3) {
      const sumFirstThree = p.items[0].value + p.items[1].value + p.items[2].value;
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '원그래프 백분율 합', `원그래프에서 '${p.items[0].label}'${gwaWa(p.items[0].label)} '${p.items[1].label}'의 비율의 합은 몇 %일까요?`, `${p.items[0].value + p.items[1].value}%`, {
            acceptedAnswers: [`${p.items[0].value + p.items[1].value}`, `${p.items[0].value + p.items[1].value}%`],
            mathVisual: { kind: 'chart-mini', chartType: 'pie', title: p.title, items: p.items },
          })
        : makeQuiz(idx + 1, stage, stageName, '원그래프 100% 나머지', `원그래프에서 '${p.items[3].label}'${eulReul(p.items[3].label)} 제외한 세 항목의 합이 ${sumFirstThree}%일 때, '${p.items[3].label}'${eunNeun(p.items[3].label)} [  ]%입니다.`, `${100 - sumFirstThree}`, {
            mathVisual: { kind: 'chart-mini', chartType: 'pie', title: p.title, items: p.items },
          });
    }
    if (stepNo === 4) {
      const diffPct = p.items[0].value - p.items[2].value;
      const diffCount = (total * diffPct) / 100;
      return makeQuiz(
        idx + 1,
        stage,
        stageName,
        '원그래프 두 항목 차이',
        `전체 학생이 ${total}명일 때, '${p.items[0].label}'${gwaWa(p.items[0].label)} '${p.items[2].label}'의 학생 수 차이는 몇 명일까요?`,
        `${diffCount}명`,
        {
          acceptedAnswers: [`${diffCount}`, `${diffCount}명`],
          mathVisual: { kind: 'chart-mini', chartType: 'pie', title: p.title, items: p.items },
        }
      );
    }
    // stepNo === 5: 알맞은 그래프 선택
    const qs = [
      { q: '전체에 대한 각 부분의 비율을 한눈에 비교하기 가장 좋은 그래프는 무엇인가요?', ans: '원그래프', choices: ['원그래프', '꺾은선그래프', '막대그래프'] },
      { q: '띠그래프와 원그래프에서 각 항목의 백분율을 모두 더하면 항상 [  ]%가 됩니다.', ans: '100' },
      { q: '시간의 흐름에 따른 기온 변화처럼 연속적인 변화를 나타내기에 가장 알맞은 것은 [  ]입니다.', ans: '꺾은선그래프', choices: ['꺾은선그래프', '띠그래프', '원그래프'] },
      { q: '전체 200명 중 15%가 선택한 항목의 학생 수는 [  ]명입니다.', ans: '30' },
    ];
    const c = qs[idx % qs.length];
    return makeQuiz(idx + 1, stage, stageName, '그래프 특징 비교', c.q, c.ans, { choiceItems: c.choices });
  });
}

export function generateUnit_6_1_5_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  if (stepNo === 6) {
    return reindexProblems([
      ...make615Target(1, 4, 5, '종합평가'),
      ...make615Target(2, 5, 5, '종합평가'),
    ]);
  }
  if (stepNo === 7) {
    return reindexProblems([
      ...make615Target(3, 3, 5, '종합평가'),
      ...make615Target(4, 3, 5, '종합평가'),
      ...make615Target(5, 3, 5, '종합평가'),
    ]);
  }
  if (stepNo >= 8) {
    return reindexProblems([
      ...make615Target(1, 2, 5, '단원종합'),
      ...make615Target(2, 2, 5, '단원종합'),
      ...make615Target(3, 2, 5, '단원종합'),
      ...make615Target(4, 2, 5, '단원종합'),
      ...make615Target(5, 1, 5, '단원종합'),
    ]);
  }
  const prereq = generateUniqueItems(4, idx => {
    const pct = pick([10, 20, 25, 30, 40]);
    const tot = pick([100, 200, 300]);
    return idx < 2
      ? makeQuiz(idx + 1, 1, '선수학습', '백분율 계산 예열', `${tot}의 ${pct}%는 [  ]입니다.`, `${(tot * pct) / 100}`)
      : makeHorizOp(idx + 1, 2, '선수학습', '100% 뺄셈 예열', 100, '-', pct + 25);
  });
  return reindexProblems([...prereq, ...splitReviewAndTarget(make615Target, stepNo)]);
}

/* ============================================================================
   6-2 4단원. 비례식과 비례배분 (unit_6_2_4_step01..08, unitId: 6204)
   ============================================================================ */
export const UNIT_6_2_4_STEPS: TargetAnalysis[] = buildTargetSteps(
  'unit_6_2_4_',
  6204,
  [
    { id: 1, title: '① 비의 성질과 간단한 자연수의 비 (자연수)', shortLabel: '간단한 자연수의 비', example: '12 : 18 → 2 : 3' },
    { id: 2, title: '② 소수·분수의 비를 간단한 자연수의 비로', shortLabel: '소수·분수 비 간단히', example: '0.4 : 0.6 → 2 : 3, 1/2 : 1/3 → 3 : 2' },
    { id: 3, title: '③ 비례식의 뜻과 외항·내항의 성질', shortLabel: '비례식의 성질', example: '외항의 곱 = 내항의 곱 (2 : 3 = 6 : 9)' },
    { id: 4, title: '④ 비례식에서 □의 값 구하기', shortLabel: '비례식 □ 구하기', example: '3 : 4 = □ : 20 → □ = 15' },
    { id: 5, title: '⑤ 비례배분 (전체를 주어진 비로 나누기)', shortLabel: '비례배분', example: '35개를 2 : 5로 나누면 10개와 25개' },
    { id: 6, title: '⑥ [종합] 간단한 자연수의 비와 비례식의 성질', shortLabel: '[종합] 간단한 비·성질', example: '자연수·소수·분수 비 간단히 + 외항·내항의 성질' },
    { id: 7, title: '⑦ [종합] 비례식 □ 구하기와 비례배분', shortLabel: '[종합] 비례식 □·비례배분', example: '비례식 미지수 □ 풀이와 전체 비례배분 집중 연습' },
    { id: 8, title: '⑧ [종합] 4단원 비례식과 비례배분 전체', shortLabel: '[종합] 비례식·비례배분 전체', example: '간단한 비 · 비례식 · 비례배분 총정리' },
  ],
  '비와 비율(6-1 4단원), 약분과 통분, 직전 차시 누적 복습'
);

function make624Target(stepNo: number, count: number, stage: ProblemStage, stageName: string): Problem[] {
  const fracPairs = shuffle<readonly [string, string, string]>([
    ['1/2', '1/3', '3 : 2'],
    ['1/3', '1/4', '4 : 3'],
    ['1/2', '1/5', '5 : 2'],
    ['1/4', '1/5', '5 : 4'],
    ['2/3', '1/2', '4 : 3'],
    ['3/4', '1/2', '3 : 2'],
    ['2/5', '3/10', '4 : 3'],
    ['5/6', '2/3', '5 : 4'],
  ]);

  return generateUniqueItems(count, idx => {
    if (stepNo === 1) {
      const a = randInt(2, 7);
      let b = randInt(2, 9);
      while (gcd(a, b) !== 1 || a === b) b = randInt(2, 9);
      const k = randInt(2, 6);
      return makeQuiz(idx + 1, stage, stageName, '간단한 자연수의 비', `${a * k} : ${b * k}${eulReul(b * k)} 가장 간단한 자연수의 비로 나타내세요.`, `${a} : ${b}`, {
        acceptedAnswers: [`${a} : ${b}`, `${a}:${b}`],
      });
    }
    if (stepNo === 2) {
      if (idx % 2 === 0) {
        const a = randInt(2, 7);
        let b = randInt(2, 9);
        while (gcd(a, b) !== 1 || a === b) b = randInt(2, 9);
        return makeQuiz(idx + 1, stage, stageName, '소수의 비 간단히', `0.${a} : 0.${b}${eulReul(b)} 가장 간단한 자연수의 비로 나타내세요.`, `${a} : ${b}`, {
          acceptedAnswers: [`${a} : ${b}`, `${a}:${b}`],
        });
      }
      const [f1, f2, ans] = fracPairs[idx % fracPairs.length];
      return makeQuiz(idx + 1, stage, stageName, '분수의 비 간단히', `${f1} : ${f2}${eulReul(f2.split('/')[0])} 가장 간단한 자연수의 비로 나타내세요.`, ans, {
        acceptedAnswers: [ans, ans.replace(/\s*:\s*/, ':')],
      });
    }
    if (stepNo === 3) {
      const a = randInt(2, 7);
      let b = randInt(2, 8);
      while (a === b || gcd(a, b) !== 1) b = randInt(2, 8);
      const k = randInt(2, 5);
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '외항과 내항', `비례식 ${a} : ${b} = ${a * k} : ${b * k}에서 외항의 곱은 [  ]입니다.`, `${a * b * k}`)
        : makeQuiz(idx + 1, stage, stageName, '비례식 판별', `비례식 ${a} : ${b} = ${a * k} : ${b * k}에서 두 내항은 ${b}${gwaWa(b)} [  ]입니다.`, `${a * k}`);
    }
    if (stepNo === 4) {
      const a = randInt(2, 7);
      let b = randInt(2, 8);
      while (a === b || gcd(a, b) !== 1) b = randInt(2, 8);
      const k = randInt(2, 6);
      return idx % 2 === 0
        ? makeQuiz(idx + 1, stage, stageName, '비례식 □ 구하기', `${a} : ${b} = □ : ${b * k}`, `${a * k}`)
        : makeQuiz(idx + 1, stage, stageName, '비례식 □ 구하기', `${a} : ${b} = ${a * k} : □`, `${b * k}`);
    }
    // stepNo === 5: 비례배분 (서로소 비 + 정확한 로/으로 조사)
    const r1 = randInt(2, 5);
    let r2 = randInt(2, 7);
    while (r1 === r2 || gcd(r1, r2) !== 1) r2 = randInt(2, 7);
    const mult = randInt(3, 9);
    const total = (r1 + r2) * mult;
    const askFirst = idx % 2 === 0;
    const ans = askFirst ? r1 * mult : r2 * mult;
    return makeQuiz(
      idx + 1,
      stage,
      stageName,
      '비례배분',
      `사탕 ${total}개를 지수와 민호가 ${r1} : ${r2}${roEuro(r2)} 비례배분할 때, ${askFirst ? '지수' : '민호'}가 받는 사탕은 몇 개일까요?`,
      `${ans}개`,
      { acceptedAnswers: [`${ans}`, `${ans}개`] }
    );
  });
}

export function generateUnit_6_2_4_Problems(stepId: string): Problem[] {
  const stepNo = parseStepNo(stepId);
  const arrangeCols = (c1: Problem[], c2: Problem[], c3: Problem[]) =>
    reindexProblems([c1[0], c2[0], c3[0], c1[1], c2[1], c3[1], c1[2], c2[2], c3[2]]);

  // ⑥ [종합] 간단한 자연수의 비(1~2열: 1열 자연수 비, 2열 소수·분수 비) + 비례식의 성질(3열)
  if (stepNo === 6) {
    return arrangeCols(
      make624Target(1, 3, 5, '종합평가'),
      make624Target(2, 3, 5, '종합평가'),
      make624Target(3, 3, 5, '종합평가')
    );
  }
  // ⑦ [종합] 비례식 □ 구하기(1~2열) + 비례배분(3열)
  if (stepNo === 7) {
    const eqItems = make624Target(4, 6, 5, '종합평가');
    const divItems = make624Target(5, 3, 5, '종합평가');
    return arrangeCols(eqItems.slice(0, 3), eqItems.slice(3, 6), divItems);
  }
  // ⑧ [종합] 4단원 전체: 간단한 자연수의 비(1열) + 비례식 □ 구하기(2~3열)
  if (stepNo >= 8) {
    const ratioItems = make624Target(2, 3, 5, '단원종합');
    const eqItems = make624Target(4, 6, 5, '단원종합');
    return arrangeCols(ratioItems, eqItems.slice(0, 3), eqItems.slice(3, 6));
  }
  const prereqMul = generateUniqueItems(2, idx => {
    const a = randInt(3, 9);
    const b = randInt(2, 8);
    return makeHorizOp(idx + 1, 1, '선수학습', '외항·내항 곱셈 예열', a, '×', b);
  });
  const prereqDiv = generateUniqueItems(2, idx => {
    const a = randInt(3, 9);
    const b = randInt(2, 8);
    return makeHorizOp(idx + 3, 2, '선수학습', '비례배분 나눗셈 예열', a * b, '÷', a);
  });
  return reindexProblems([...prereqMul, ...prereqDiv, ...splitReviewAndTarget(make624Target, stepNo)]);
}
