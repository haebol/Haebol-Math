/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage, FractionVisualShape, FractionVisualSpec } from '../types/math';
import { eunNeun, eulReul } from '../utils/koreanJosa';

export const UNIT4_FRACTION_DATA = {
  unitTitle: '4. 분수',
  levels: [
    { id: 1, name: '분수로 나타내기 (개수)', sub: '낱개 개수를 분수로 나타내기' },
    { id: 2, name: '분수로 나타내기 (묶음)', sub: '묶음 개수를 분수로 나타내기' },
    { id: 3, name: '분수만큼은 얼마 (20의 1/5)', sub: '단위분수만큼의 수 구하기' },
    { id: 4, name: '분수만큼은 얼마 (20의 3/5)', sub: '진분수만큼의 수 구하기' },
    { id: 5, name: '여러 가지 분수 (진·가·대분수)', sub: '진분수·가분수·대분수 구분 및 1을 가분수로' },
    { id: 6, name: '대분수→가분수', sub: '대분수를 가분수로 바꾸기' },
    { id: 7, name: '가분수→대분수', sub: '가분수를 대분수나 자연수로 바꾸기' },
    { id: 8, name: '분수의 크기 비교 (분모가 같은 분수)', sub: '진분수·가분수 크기 비교' },
    { id: 9, name: '분수의 크기 비교 (대분수와 가분수)', sub: '바꾸어 크기 비교' },
    { id: 100, stepId: 'unit4_step_numberline', name: '[특화] 분수와 수직선', sub: '수직선에서 진분수·가분수·대분수 읽고 표시하기' },
    { id: 13, name: '[종합] 분수만큼은 얼마 (10의 3/5)', sub: '묶음 그림(1~3번)과 식(4~9번)으로 분수만큼의 수 구하기' },
    { id: 10, name: '[종합] 가분수 ↔ 대분수', sub: '대분수 ↔ 가분수 변환 믹스' },
    { id: 11, name: '[종합] 분수의 크기 비교', sub: '진분수·가분수·대분수 비교 믹스' },
    { id: 12, name: '[종합] 4단원 분수 전체', sub: '분수 전 과정 총괄' }
  ]
};

export const UNIT4_STEPS: TargetAnalysis[] = UNIT4_FRACTION_DATA.levels.map((lvl, idx) => {
  const explicitStepId = (lvl as { stepId?: string }).stepId;
  const stepId = explicitStepId || `unit4_step${String(lvl.id).padStart(2, '0')}`;
  return {
    id: stepId,
    unitId: 4,
    chapterNumber: idx + 1,
    title: lvl.name,
    shortLabel: lvl.name,
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: lvl.sub,
    example: lvl.sub,
    prerequisiteDescription: explicitStepId
      ? '수직선 위 분수 읽기(1~4번) · 화살표로 분수 표시하기(5~8번)'
      : '1~4번 선수 연산(곱셈·나눗셈) 및 직전 단계 누적 복습',
    prerequisiteRule: {
      stage4Type: `unit4_step${String(Math.max(1, Math.min(9, lvl.id - 1))).padStart(2, '0')}`,
      stage4Description: lvl.sub,
      subtractionBorrowing: false
    }
  };
});

// 유틸리티 함수: min 이상 max 이하 난수 생성
function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export interface RawFractionQuestion {
  q: string;
  ans: string | number;
  type: string;
  subType?: string;
  desc?: string;
  options?: string[];
  acceptedAnswers?: string[];
  visual?: FractionVisualSpec;
}

// 1~4번 고정 선수 연산 생성기
export function generatePrerequisiteQuestions(): RawFractionQuestion[] {
  // 1번: 곱셈구구 기본
  const a1 = getRandomInt(3, 9);
  const b1 = getRandomInt(2, 9);
  const q1: RawFractionQuestion = { q: `${a1} × ${b1} = `, ans: a1 * b1, type: 'pre', desc: '곱셈구구' };

  // 2번: 구구단 범위 나눗셈
  const b2 = getRandomInt(2, 9);
  const ans2 = getRandomInt(2, 9);
  const a2 = b2 * ans2;
  const q2: RawFractionQuestion = { q: `${a2} ÷ ${b2} = `, ans: ans2, type: 'pre', desc: '기초 나눗셈' };

  // 3번: 단위분수의 개수 (3-2-4 1~9차시 공통: 예) 3/5은 1/5이 [  ]개입니다.)
  const den3 = getRandomInt(3, 9);
  const num3 = getRandomInt(2, den3 - 1);
  const q3: RawFractionQuestion = {
    q: `${num3}/${den3}${eunNeun(num3)} 1/${den3}이 [  ]개입니다.`,
    ans: num3,
    acceptedAnswers: [String(num3), `${num3}개`],
    type: 'pre',
    desc: '단위분수의 개수',
  };

  // 4번: 한 자리 곱셈 후 덧셈
  const a4 = getRandomInt(2, 7);
  const b4 = getRandomInt(3, 8);
  const c4 = getRandomInt(1, b4 - 1);
  const q4: RawFractionQuestion = { q: `${a4} × ${b4} + ${c4} = `, ans: a4 * b4 + c4, type: 'pre', desc: '곱셈 후 덧셈' };

  return [q1, q2, q3, q4];
}

// --------------------------------------------------------------------------
// [연산목표 1] 낱개 개수를 분수로 나타내기
// --------------------------------------------------------------------------
export function generateGoal1Question(qIndex: number): RawFractionQuestion {
  const objectSpecs: Array<{ name: string; shape: FractionVisualShape }> = [
    { name: '사과', shape: 'apple' },
    { name: '인형', shape: 'doll' },
    { name: '구슬', shape: 'circle' },
    { name: '사탕', shape: 'candy' },
    { name: '연필', shape: 'pencil' },
    { name: '딸기', shape: 'strawberry' },
  ];
  const picked = objectSpecs[getRandomInt(0, objectSpecs.length - 1)];

  // 7, 8번 (또는 복습 5번): 구체물 도입형 (간단한 그림 도식 포함)
  if (qIndex === 7 || qIndex === 8 || qIndex === 5) {
    const den = getRandomInt(4, 9);
    const num = getRandomInt(1, den - 1);
    return {
      q: `${picked.name} ${den}개 중의 ${num}개는 전체의 몇 분의 몇일까요?`,
      ans: `${num}/${den}`,
      type: qIndex <= 6 ? 'review' : 'target',
      desc: '구체물 분수 표현',
      visual: {
        kind: 'single-row',
        shape: picked.shape,
        totalCount: den,
        filledCount: num,
      },
    };
  }
  // 9, 10번 (또는 복습 6번): 교과서 수식화형 (간단한 원형 도식 포함)
  else {
    const den = getRandomInt(4, 9);
    const num = getRandomInt(1, den - 1);
    return {
      q: `${num}${eunNeun(num)} ${den}의 몇 분의 몇일까요?`,
      ans: `${num}/${den}`,
      type: qIndex <= 6 ? 'review' : 'target',
      desc: '수식화 분수 표현',
      visual: {
        kind: 'single-row',
        shape: 'circle',
        totalCount: den,
        filledCount: num,
      },
    };
  }
}

// --------------------------------------------------------------------------
// [연산목표 2] 묶음 개수를 분수로 나타내기
// --------------------------------------------------------------------------
export function generateGoal2Question(qIndex: number): RawFractionQuestion {
  switch (qIndex) {
    case 7: {
      // 7번: 전체 묶음 수가 주어진 형태 (구슬 15개를 5개씩 묶으면 3묶음)
      const groupSize = getRandomInt(2, 5);
      const totalGroups = getRandomInt(3, 5);
      const partGroups = getRandomInt(1, totalGroups - 1);
      const totalCount = groupSize * totalGroups;
      return {
        q: `구슬 ${totalCount}개를 ${groupSize}개씩 묶으면 ${totalGroups}묶음입니다. ${partGroups}묶음은 전체의 몇 분의 몇일까요?`,
        ans: `${partGroups}/${totalGroups}`,
        type: 'target',
        desc: '명시형 묶음 분수',
        visual: {
          kind: 'grouped',
          shape: 'circle',
          totalCount,
          filledCount: partGroups * groupSize,
          groupSize,
          totalGroups,
          partGroups,
          showGroupBoxes: true,
        },
      };
    }
    case 8: {
      // 8번: 묶음 수 빈칸 채우기 (사과 10개를 2개씩 묶으면 [ ]묶음)
      const groupSize = getRandomInt(2, 4);
      const totalGroups = getRandomInt(3, 5);
      const partGroups = getRandomInt(1, totalGroups - 1);
      const totalCount = groupSize * totalGroups;
      const ansStr = `${totalGroups}, ${partGroups}/${totalGroups}`;
      return {
        q: `사과 ${totalCount}개를 ${groupSize}개씩 묶으면 [  ]묶음이고, ${partGroups}묶음은 전체의 [   ]입니다.`,
        ans: ansStr,
        acceptedAnswers: [
          ansStr,
          `${totalGroups},${partGroups}/${totalGroups}`,
          `${totalGroups}묶음, ${partGroups}/${totalGroups}`,
          `${totalGroups}묶음,${partGroups}/${totalGroups}`,
          `${partGroups}/${totalGroups}`
        ],
        type: 'target',
        desc: '빈칸형 묶음 분수',
        visual: {
          kind: 'grouped',
          shape: 'apple',
          totalCount,
          filledCount: partGroups * groupSize,
          groupSize,
          totalGroups,
          partGroups,
          showGroupBoxes: false,
        },
      };
    }
    case 9: {
      // 9번: 묶음 나눗셈 계산형 (색종이 12장을 3장씩 묶을 때)
      const groupSize = getRandomInt(2, 4);
      const totalGroups = getRandomInt(3, 5);
      const partGroups = getRandomInt(1, totalGroups - 1);
      const totalCount = groupSize * totalGroups;
      return {
        q: `색종이 ${totalCount}장을 ${groupSize}장씩 묶을 때, ${partGroups}묶음은 전체의 몇 분의 몇일까요?`,
        ans: `${partGroups}/${totalGroups}`,
        type: 'target',
        desc: '계산형 묶음 분수',
        visual: {
          kind: 'grouped',
          shape: 'square',
          totalCount,
          filledCount: partGroups * groupSize,
          groupSize,
          totalGroups,
          partGroups,
          showGroupBoxes: false,
        },
      };
    }
    case 10: {
      // 10번: 힌트 제공 실전형 (8은 12의 몇 분의 몇일까요? 힌트: 4개씩 묶기)
      const groupSize = getRandomInt(2, 4);
      const totalGroups = getRandomInt(3, 5);
      const partGroups = getRandomInt(1, totalGroups - 1);
      const totalCount = groupSize * totalGroups;
      const partCount = groupSize * partGroups;
      return {
        q: `${partCount}${eunNeun(partCount)} ${totalCount}의 몇 분의 몇일까요? (힌트 : ${groupSize}개씩 묶어보세요)`,
        ans: `${partGroups}/${totalGroups}`,
        type: 'target',
        desc: '힌트형 묶음 분수',
        visual: {
          kind: 'grouped',
          shape: 'circle',
          totalCount,
          filledCount: partCount,
          groupSize,
          totalGroups,
          partGroups,
          showGroupBoxes: false,
        },
      };
    }
    // 연산목표 3에서 5~6번 복습으로 호출할 때의 매핑
    case 5:
      return { ...generateGoal2Question(7), type: 'review', desc: '2단계 기본형 복습' };
    case 6:
      return { ...generateGoal2Question(10), type: 'review', desc: '2단계 힌트형 복습' };
    default:
      return generateGoal2Question(10);
  }
}

// 3·4·6·7차시 7번(도입 첫 문제) 전용 초3 친화 미니 도식 생성기
function generateIntroVisualQuestion(goalId: number): RawFractionQuestion {
  if (goalId === 3) {
    // 3차시 도입: 단위분수만큼은 얼마 (막대 모델)
    const denom = getRandomInt(3, 6);
    const mult = getRandomInt(2, 6);
    const total = denom * mult;
    return {
      q: `${total}의 1/${denom}은 얼마인가요?`,
      ans: mult,
      type: 'target',
      desc: '단위분수만큼의 값 (막대 그림)',
      visual: {
        kind: 'tape-bar',
        totalCount: denom,
        filledCount: 1,
        totalValue: total,
        denom,
        num: 1,
      },
    };
  }
  if (goalId === 4) {
    // 4차시 도입: 진분수만큼은 얼마 (막대 모델)
    const denom = getRandomInt(4, 6);
    const num = getRandomInt(2, denom - 1);
    const mult = getRandomInt(2, 5);
    const total = denom * mult;
    return {
      q: `${total}의 ${num}/${denom}${eunNeun(num)} 얼마인가요?`,
      ans: mult * num,
      type: 'target',
      desc: '진분수만큼의 값 (막대 그림)',
      visual: {
        kind: 'tape-bar',
        totalCount: denom,
        filledCount: num,
        totalValue: total,
        denom,
        num,
      },
    };
  }
  if (goalId === 6) {
    // 6차시 도입: 대분수 -> 가분수 (단위 막대 1 그림)
    const natural = getRandomInt(1, 3);
    const denom = getRandomInt(3, 5);
    const num = getRandomInt(1, denom - 1);
    const resultNum = natural * denom + num;
    return {
      q: `가분수로 바꾸기\n${natural}과 ${num}/${denom} =`,
      ans: `${resultNum}/${denom}`,
      type: 'target',
      desc: '대분수 ➔ 가분수 변환 (막대 그림)',
      visual: {
        kind: 'fraction-bars',
        totalCount: (natural + 1) * denom,
        filledCount: resultNum,
        denom,
        num: resultNum,
      },
    };
  }
  // 7차시 도입: 가분수 -> 대분수 (단위 막대 1 그림)
  const natural = getRandomInt(1, 3);
  const denom = getRandomInt(3, 5);
  const rem = getRandomInt(1, denom - 1);
  const num = natural * denom + rem;
  return {
    q: `대분수로 바꾸기\n${num}/${denom} =`,
    ans: `${natural}과 ${rem}/${denom}`,
    type: 'target',
    desc: '가분수 ➔ 대분수 (막대 그림)',
    visual: {
      kind: 'fraction-bars',
      totalCount: (natural + 1) * denom,
      filledCount: num,
      denom,
      num,
    },
  };
}

// --------------------------------------------------------------------------
// 10문항 누적 연산지 조립 라우터 (goalId: 1, 2, 3...)
// --------------------------------------------------------------------------
export function createWorksheetByGoal(goalId: number): RawFractionQuestion[] {
  // 1~4번: 고정 선수 연산 (곱셈, 나눗셈, 나머지, 곱셈후덧셈)
  const prereq = generatePrerequisiteQuestions().map((item) => ({ ...item, type: 'pre' }));
  const seen = new Set<string>(prereq.map((item) => item.q));

  const nextUnique = (genFn: () => RawFractionQuestion, typeTag: string): RawFractionQuestion => {
    let candidate = { ...genFn(), type: typeTag };
    for (let att = 0; att < 30 && seen.has(candidate.q); att++) {
      candidate = { ...genFn(), type: typeTag };
    }
    seen.add(candidate.q);
    return candidate;
  };

  // 5~6번: 복습 문항 슬롯
  let review: RawFractionQuestion[] = [];
  if (goalId === 1) {
    // 연산목표 1은 복습 대상이 없으므로 연산목표 1의 기본형을 2문항 배치
    review = [
      nextUnique(() => generateGoal1Question(5), 'review'),
      nextUnique(() => generateGoal1Question(6), 'review'),
    ];
  } else if (goalId === 2) {
    // 연산목표 2의 5~6번은 [연산목표 1]에서 출제
    review = [
      nextUnique(() => generateGoal1Question(5), 'review'),
      nextUnique(() => generateGoal1Question(6), 'review'),
    ];
  } else if (goalId === 3) {
    // 연산목표 3의 5~6번은 [연산목표 2]에서 출제
    review = [
      nextUnique(() => generateGoal2Question(5), 'review'),
      nextUnique(() => generateGoal2Question(6), 'review'),
    ];
  } else {
    review = [
      nextUnique(() => generateReviewQuestion(goalId), 'review'),
      nextUnique(() => generateReviewQuestion(goalId), 'review'),
    ];
  }

  // 7~10번: 당일 연산목표 본문제 슬롯
  let target: RawFractionQuestion[] = [];
  if (goalId === 1) {
    target = [7, 8, 9, 10].map(no => nextUnique(() => generateGoal1Question(no), 'target'));
  } else if (goalId === 2) {
    target = [7, 8, 9, 10].map(no => nextUnique(() => generateGoal2Question(no), 'target'));
  } else if (goalId === 5) {
    // 5단계 고정 슬롯: 7~8번 기본 개념, 9번 가분수 모두 찾기(고정), 10번 대분수 찾기(고정·오개념 포함)
    target = [7, 8, 9, 10].map(no => nextUnique(() => generateGoal5Question(no), 'target'));
  } else if (goalId === 3 || goalId === 4 || goalId === 6 || goalId === 7) {
    // 7번 도입 첫 문항에 초3 친화 미니 막대 도식 제공, 8~10번은 수식/문장제로 자연스럽게 전환
    target = [
      nextUnique(() => generateIntroVisualQuestion(goalId), 'target'),
      nextUnique(() => generateTargetQuestion(goalId), 'target'),
      nextUnique(() => generateTargetQuestion(goalId), 'target'),
      nextUnique(() => generateTargetQuestion(goalId), 'target'),
    ];
  } else {
    target = [
      nextUnique(() => generateTargetQuestion(goalId), 'target'),
      nextUnique(() => generateTargetQuestion(goalId), 'target'),
      nextUnique(() => generateTargetQuestion(goalId), 'target'),
      nextUnique(() => generateTargetQuestion(goalId), 'target'),
    ];
  }

  return [...prereq, ...review, ...target];
}

// --------------------------------------------------------------------------
// [연산목표 5] 여러 가지 분수 (진분수 · 가분수 · 대분수)
// - 9번 형태 고정: 다음 중 가분수를 모두 찾아보시오 (n/n, 일반 가분수, 대분수, 진분수 포함)
// - 10번 형태 고정: 다음 중 대분수를 찾아보시오 (자연수+가분수 오개념 반드시 포함)
// --------------------------------------------------------------------------
export function generateGoal5Question(qIndex: number): RawFractionQuestion {
  if (qIndex === 7) {
    const denom = getRandomInt(2, 9);
    const isImproper = Math.random() < 0.5;
    const num = isImproper ? getRandomInt(denom, denom + 4) : getRandomInt(1, denom - 1);
    const expected = num >= denom ? '가분수' : '진분수';
    return {
      q: `${num}/${denom}${eunNeun(num)} 진분수인가요, 가분수인가요?`,
      ans: expected,
      type: 'target',
      desc: '진분수·가분수 구분',
    };
  }

  if (qIndex === 8) {
    const denom = getRandomInt(2, 9);
    return {
      q: `1을 분모가 ${denom}인 가분수로 나타내면?`,
      ans: `${denom}/${denom}`,
      type: 'target',
      desc: '1의 가분수 표현',
    };
  }

  if (qIndex === 9) {
    // 9번 고정형: 다음 중 가분수를 모두 찾아보시오 (n/n 형태 + 일반 가분수 + 대분수 + 진분수 2개)
    const equalDen = pickRandom([3, 4, 5, 6, 7]);
    const equalImproper = `${equalDen}/${equalDen}`;

    const impDen = pickRandom([3, 4, 5, 6, 7].filter(d => d !== equalDen));
    const impNum = getRandomInt(impDen + 1, impDen + 4);
    const strictImproper = `${impNum}/${impDen}`;

    const mixWhole = getRandomInt(1, 3);
    const mixDen = getRandomInt(3, 7);
    const mixNum = getRandomInt(1, mixDen - 1);
    const mixedFrac = `${mixWhole}과 ${mixNum}/${mixDen}`;

    const propDen1 = getRandomInt(3, 8);
    const propNum1 = getRandomInt(1, propDen1 - 1);
    const proper1 = `${propNum1}/${propDen1}`;

    let propDen2 = getRandomInt(4, 9);
    let propNum2 = getRandomInt(1, propDen2 - 1);
    while (`${propNum2}/${propDen2}` === proper1) {
      propDen2 = getRandomInt(4, 9);
      propNum2 = getRandomInt(1, propDen2 - 1);
    }
    const proper2 = `${propNum2}/${propDen2}`;

    const shuffled = shuffleArray([
      { text: equalImproper, isAnswer: true },
      { text: strictImproper, isAnswer: true },
      { text: mixedFrac, isAnswer: false },
      { text: proper1, isAnswer: false },
      { text: proper2, isAnswer: false },
    ]);

    const answerList = shuffled.filter(c => c.isAnswer).map(c => c.text);
    const ansStr = answerList.join(', ');

    return {
      q: '다음 중 가분수를 모두 찾아 O 하세요.',
      options: shuffled.map(c => c.text),
      ans: ansStr,
      acceptedAnswers: [ansStr, answerList.slice().reverse().join(', ')],
      type: 'target',
      desc: '가분수 모두 찾기',
    };
  }

  // 10번 고정형: 다음 중 대분수를 찾아보시오 (자연수+가분수 오개념 반드시 포함!)
  const trueWhole = getRandomInt(1, 4);
  const trueDen = getRandomInt(3, 8);
  const trueNum = getRandomInt(1, trueDen - 1);
  const trueMixed = `${trueWhole}과 ${trueNum}/${trueDen}`;

  // 필수 오개념 함정: 자연수 + 가분수 (분자 > 분모, 예: 3과 5/3, 2과 5/4)
  let trapWhole = getRandomInt(1, 4);
  if (trapWhole === trueWhole) trapWhole = (trapWhole % 4) + 1;
  const trapDen = pickRandom([3, 4, 5, 6]);
  const trapNum = getRandomInt(trapDen + 1, trapDen + 3);
  const trapWholePlusImproper = `${trapWhole}과 ${trapNum}/${trapDen}`;

  // 일반 가분수
  const impDen = getRandomInt(3, 7);
  const impNum = getRandomInt(impDen + 1, impDen + 4);
  const improperFrac = `${impNum}/${impDen}`;

  // 진분수
  const propDen = getRandomInt(3, 8);
  const propNum = getRandomInt(1, propDen - 1);
  const properFrac = `${propNum}/${propDen}`;

  // 자연수
  const naturalOnly = String(getRandomInt(2, 7));

  const shuffled = shuffleArray([
    { text: trueMixed, isAnswer: true },
    { text: trapWholePlusImproper, isAnswer: false },
    { text: improperFrac, isAnswer: false },
    { text: properFrac, isAnswer: false },
    { text: naturalOnly, isAnswer: false },
  ]);

  return {
    q: '다음 중 대분수를 모두 찾아 O 하세요.',
    options: shuffled.map(c => c.text),
    ans: trueMixed,
    acceptedAnswers: [trueMixed, `${trueWhole} ${trueNum}/${trueDen}`],
    type: 'target',
    desc: '대분수 찾기 (오개념 구분)',
  };
}

// 각 단계별 목표 문항 단독 생성기 (1~9단계 및 종합용 모듈)
export function generateTargetQuestion(levelId: number): RawFractionQuestion {
  switch (levelId) {
    case 1: { // 낱개 개수 분수 표현
      return generateGoal1Question(getRandomInt(7, 10));
    }
    case 2: { // 묶음 개수 분수 표현
      return generateGoal2Question(getRandomInt(7, 10));
    }
    case 3: { // 단위분수만큼의 수 구하기
      const denom = getRandomInt(3, 8);
      const mult = getRandomInt(2, 7);
      const total = denom * mult;
      return {
        q: `${total}의 1/${denom}은 얼마인가요?`,
        ans: mult,
        type: 'target',
        desc: '단위분수만큼의 값'
      };
    }
    case 4: { // 진분수만큼의 수 구하기
      const denom = getRandomInt(4, 9);
      const num = getRandomInt(2, denom - 1);
      const mult = getRandomInt(2, 6);
      const total = denom * mult;
      return {
        q: `${total}의 ${num}/${denom}${eunNeun(num)} 얼마인가요?`,
        ans: mult * num,
        type: 'target',
        desc: '진분수만큼의 값'
      };
    }
    case 5: { // 진분수·가분수·대분수 구분
      return generateGoal5Question(pickRandom([7, 8, 9, 10]));
    }
    case 6: { // 대분수를 가분수로 바꾸기
      const natural = getRandomInt(1, 4);
      const denom = getRandomInt(3, 8);
      const num = getRandomInt(1, denom - 1);
      const resultNum = natural * denom + num;
      return {
        q: `가분수로 바꾸기\n${natural}과 ${num}/${denom} =`,
        ans: `${resultNum}/${denom}`,
        type: 'target',
        desc: '대분수 ➔ 가분수 변환'
      };
    }
    case 7: { // 가분수를 대분수나 자연수로
      const denom = getRandomInt(3, 8);
      const isNatural = Math.random() < 0.3;
      if (isNatural) {
        const natural = getRandomInt(2, 5);
        const num = natural * denom;
        return {
          q: `대분수나 자연수로 바꾸기\n${num}/${denom} =`,
          ans: natural,
          type: 'target',
          desc: '가분수 ➔ 자연수'
        };
      } else {
        const natural = getRandomInt(1, 4);
        const rem = getRandomInt(1, denom - 1);
        const num = natural * denom + rem;
        return {
          q: `대분수로 바꾸기\n${num}/${denom} =`,
          ans: `${natural}과 ${rem}/${denom}`,
          type: 'target',
          desc: '가분수 ➔ 대분수'
        };
      }
    }
    case 8: { // 분모가 같은 분수의 크기 비교 (<, =, >)
      const denom = getRandomInt(4, 9);
      const n1 = getRandomInt(1, denom + 3);
      let n2 = getRandomInt(1, denom + 3);
      if (Math.random() < 0.15) n2 = n1;
      const comp = n1 > n2 ? '>' : n1 < n2 ? '<' : '=';
      return {
        q: `${n1}/${denom}  ○  ${n2}/${denom}`,
        ans: comp,
        type: 'target',
        desc: '분모가 같은 분수 크기 비교'
      };
    }
    case 9: { // 대분수와 가분수의 크기 비교
      const denom = getRandomInt(3, 7);
      const natural = getRandomInt(1, 3);
      const rem = getRandomInt(1, denom - 1);
      const impNumExact = natural * denom + rem;
      const offset = pickRandom([-2, -1, 0, 1, 2]);
      // 반드시 가분수(분자 >= 분모)가 되도록 보정
      const impNumTarget = Math.max(denom, impNumExact + offset);
      const isMixFirst = Math.random() < 0.5;

      let comp: string;
      if (isMixFirst) {
        comp = impNumExact > impNumTarget ? '>' : impNumExact < impNumTarget ? '<' : '=';
        return {
          q: `${natural}과 ${rem}/${denom}  ○  ${impNumTarget}/${denom}`,
          ans: comp,
          type: 'target',
          desc: '대분수와 가분수 크기 비교'
        };
      } else {
        comp = impNumTarget > impNumExact ? '>' : impNumTarget < impNumExact ? '<' : '=';
        return {
          q: `${impNumTarget}/${denom}  ○  ${natural}과 ${rem}/${denom}`,
          ans: comp,
          type: 'target',
          desc: '가분수와 대분수 크기 비교'
        };
      }
    }
    default:
      return { q: '1/2', ans: '1/2', type: 'target' };
  }
}

// 5~6번 직전 단계 누적 복습 생성기
export function generateReviewQuestion(levelId: number): RawFractionQuestion {
  if (levelId === 1) {
    const denom = getRandomInt(2, 6);
    return {
      q: `전체를 똑같이 ${denom}개로 나눈 것 중의 1은 얼마인가요?`,
      ans: `1/${denom}`,
      type: 'review',
      desc: '기초 분수 개념'
    };
  }
  return generateTargetQuestion(levelId - 1);
}

// ⑩~⑫ 종합 전용 문항 생성기 (9문항)
export function generateComprehensiveQuestions(levelId: number): RawFractionQuestion[] {
  const list: RawFractionQuestion[] = [];
  const seen = new Set<string>();

  const pushUniqueStep = (targetStep: number) => {
    let candidate = { ...generateTargetQuestion(targetStep), type: 'comprehensive' };
    for (let att = 0; att < 30 && seen.has(candidate.q); att++) {
      candidate = { ...generateTargetQuestion(targetStep), type: 'comprehensive' };
    }
    seen.add(candidate.q);
    list.push(candidate);
  };

  if (levelId === 13) {
    // [종합] 분수만큼은 얼마 (10의 3/5):
    // 1~3번: 묶음으로 묶어놓은 그림 포함 (partGroups: 0, showGroupBoxes: true)
    // 4~9번: 그림 없이 식으로 계산 (4번은 예시풀이 적용 대상)
    const visualDenoms = shuffleArray([5, 4, 3]);
    const visualShapes = shuffleArray<FractionVisualShape>([
      'circle',
      'apple',
      'candy',
      'strawberry',
      'square',
    ]);

    for (let i = 0; i < 3; i++) {
      const denom = visualDenoms[i];
      const shape = visualShapes[i];
      let candidate: RawFractionQuestion | null = null;
      for (let att = 0; att < 30; att++) {
        const groupSize = getRandomInt(2, 4);
        const total = denom * groupSize;
        const num = getRandomInt(2, denom - 1);
        const q = `${total}의 ${num}/${denom}${eunNeun(num)} 얼마인가요?`;
        if (!seen.has(q)) {
          candidate = {
            q,
            ans: groupSize * num,
            type: 'comprehensive',
            desc: '묶음 그림으로 분수만큼 구하기',
            visual: {
              kind: 'grouped',
              shape,
              totalCount: total,
              filledCount: 0,
              groupSize,
              totalGroups: denom,
              partGroups: 0,
              showGroupBoxes: true,
            },
          };
          break;
        }
      }
      if (!candidate) {
        const groupSize = 2;
        const total = denom * groupSize;
        const num = Math.min(3, denom - 1);
        candidate = {
          q: `${total}의 ${num}/${denom}${eunNeun(num)} 얼마인가요?`,
          ans: groupSize * num,
          type: 'comprehensive',
          desc: '묶음 그림으로 분수만큼 구하기',
          visual: {
            kind: 'grouped',
            shape,
            totalCount: total,
            filledCount: 0,
            groupSize,
            totalGroups: denom,
            partGroups: 0,
            showGroupBoxes: true,
          },
        };
      }
      seen.add(candidate.q);
      list.push(candidate);
    }

    // 4번(예시풀이 대표 문항): 친숙한 수(분모 4~6, 한 묶음 2~4)로 그림 없이 출제
    // 5~9번: 분모 3~9 범위로 다양하게 그림 없이 출제
    for (let i = 3; i < 9; i++) {
      const isExampleSlot = i === 3;
      let candidate: RawFractionQuestion | null = null;
      for (let att = 0; att < 40; att++) {
        const denom = isExampleSlot ? pickRandom([5, 4, 6]) : getRandomInt(3, 9);
        const maxMult = denom >= 8 ? 5 : denom >= 6 ? 6 : 7;
        const mult = isExampleSlot ? getRandomInt(2, 4) : getRandomInt(2, maxMult);
        const num = getRandomInt(2, denom - 1);
        const total = denom * mult;
        const q = `${total}의 ${num}/${denom}${eunNeun(num)} 얼마인가요?`;
        if (!seen.has(q)) {
          candidate = {
            q,
            ans: mult * num,
            type: 'comprehensive',
            desc: '식으로 분수만큼 구하기',
          };
          break;
        }
      }
      if (!candidate) {
        const denom = 5 + (i % 4);
        const mult = 2 + (i % 3);
        const num = 2;
        const total = denom * mult;
        candidate = {
          q: `${total}의 ${num}/${denom}${eunNeun(num)} 얼마인가요?`,
          ans: mult * num,
          type: 'comprehensive',
          desc: '식으로 분수만큼 구하기',
        };
      }
      seen.add(candidate.q);
      list.push(candidate);
    }

    return list;
  }

  if (levelId === 10) {
    // ⑩ 분수로 바꾸기 종합:
    // 1번 고정: 대분수 → 가분수 (가분수로 바꾸기)
    // 2번 고정: 가분수 → 대분수 (대분수로 바꾸기, 나머지 != 0 보장해 예시풀이 의미 극대화)
    // 3~9번: 6단계·7단계 교차 출제
    pushUniqueStep(6);

    const makeGuaranteedImproperToMixed = (): RawFractionQuestion => {
      const denom = getRandomInt(3, 8);
      const natural = getRandomInt(1, 4);
      const rem = getRandomInt(1, denom - 1);
      const num = natural * denom + rem;
      return {
        q: `대분수로 바꾸기\n${num}/${denom} =`,
        ans: `${natural}과 ${rem}/${denom}`,
        type: 'comprehensive',
        desc: '가분수 ➔ 대분수',
      };
    };
    let q2 = makeGuaranteedImproperToMixed();
    for (let att = 0; att < 30 && seen.has(q2.q); att++) {
      q2 = makeGuaranteedImproperToMixed();
    }
    seen.add(q2.q);
    list.push(q2);

    for (let i = 2; i < 9; i++) {
      const targetStep = (i % 2 === 0) ? 6 : 7;
      pushUniqueStep(targetStep);
    }
  } else if (levelId === 11) {
    // ⑪ 분수 크기 비교 종합:
    // 1번 고정: 어려운 '가분수 vs 대분수'(9단계)를 배치해 예시풀이가 실질적으로 도움되게 구성
    for (let i = 0; i < 9; i++) {
      const targetStep = (i % 2 === 0) ? 9 : 8;
      pushUniqueStep(targetStep);
    }
  } else {
    // ⑫ 4단원 분수 종합: 1~9단계 전 과정 균형 출제 (각 단계 1문항씩 총 9문항)
    const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    // 셔플
    for (let i = steps.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [steps[i], steps[j]] = [steps[j], steps[i]];
    }
    for (let i = 0; i < 9; i++) {
      pushUniqueStep(steps[i]);
    }
  }

  return list;
}

/**
 * [특화] 분수와 수직선 전용 문제 생성기 (2열 4행 · 총 8문항)
 * - 1~4번 (분수 읽기): 진분수(기초) → 진분수(확장) → 가분수 → 대분수
 * - 5~8번 (화살표 표시): 진분수(기초) → 진분수(확장) → 가분수 → 대분수
 */
export function generateNumberLineProblems(): Problem[] {
  const makeProper = (denoms: number[], avoidKey?: string) => {
    for (let t = 0; t < 20; t++) {
      const denom = pickRandom(denoms);
      const targetTicks = getRandomInt(1, denom - 1);
      const key = `${targetTicks}/${denom}`;
      if (!avoidKey || key !== avoidKey) {
        return { maxWhole: 1, denom, targetTicks };
      }
    }
    const denom = denoms[0];
    return { maxWhole: 1, denom, targetTicks: 1 };
  };

  const makeImproper = (avoidKey?: string) => {
    const denoms = [3, 4, 5];
    for (let t = 0; t < 20; t++) {
      const denom = pickRandom(denoms);
      const targetTicks = getRandomInt(denom + 1, denom * 2 - 1);
      const key = `${targetTicks}/${denom}`;
      if (!avoidKey || key !== avoidKey) {
        return { maxWhole: 2, denom, targetTicks };
      }
    }
    return { maxWhole: 2, denom: 4, targetTicks: 5 };
  };

  const makeMixed = (avoidKey?: string) => {
    for (let t = 0; t < 24; t++) {
      const maxWhole = Math.random() < 0.65 ? 2 : 3;
      const denom = maxWhole === 2 ? pickRandom([3, 4, 5]) : pickRandom([2, 3, 4]);
      const whole = getRandomInt(1, maxWhole - 1);
      const rem = getRandomInt(1, denom - 1);
      const targetTicks = whole * denom + rem;
      const key = `${whole}_${rem}/${denom}`;
      if (!avoidKey || key !== avoidKey) {
        return { maxWhole, denom, targetTicks, whole, rem };
      }
    }
    return { maxWhole: 2, denom: 3, targetTicks: 4, whole: 1, rem: 1 };
  };

  // 1~4번: 수직선의 화살표 위치를 분수로 표현하기
  const q1 = makeProper([3, 4, 5]);
  const q2Denoms = [5, 6, 7, 8].filter(d => d !== q1.denom);
  const q2 = makeProper(q2Denoms);
  const q3 = makeImproper();
  const q4 = makeMixed();

  // 5~8번: 주어진 분수를 수직선에 화살표(↓)로 표시하기 (1~4번과 겹치지 않게)
  const q5 = makeProper([3, 4, 5], `${q1.targetTicks}/${q1.denom}`);
  const q6Denoms = [5, 6, 7, 8].filter(d => d !== q5.denom);
  const q6 = makeProper(q6Denoms, `${q2.targetTicks}/${q2.denom}`);
  const q7 = makeImproper(`${q3.targetTicks}/${q3.denom}`);
  const q8 = makeMixed(`${q4.whole}_${q4.rem}/${q4.denom}`);

  const problems: Problem[] = [
    // 1번: 진분수 읽기 (기초)
    {
      id: 1,
      stage: 1,
      stageName: '분수 읽기',
      stageSubtitle: '수직선 위 진분수 읽기 (기초)',
      stageColor: 'blue',
      type: 'text-quiz',
      format: 'text',
      displayStr: '화살표가 가리키는 곳을 분수로 나타내어 보세요.',
      questionText: '화살표가 가리키는 곳을 분수로 나타내어 보세요.',
      answerStr: `${q1.targetTicks}/${q1.denom}`,
      acceptedAnswers: [`${q1.targetTicks}/${q1.denom}`],
      numberLine: {
        mode: 'read',
        maxWhole: q1.maxWhole,
        denom: q1.denom,
        targetTicks: q1.targetTicks,
        fractionType: 'proper',
      },
    },
    // 2번: 진분수 읽기 (확장)
    {
      id: 2,
      stage: 2,
      stageName: '분수 읽기',
      stageSubtitle: '수직선 위 진분수 읽기 (확장)',
      stageColor: 'blue',
      type: 'text-quiz',
      format: 'text',
      displayStr: '화살표가 가리키는 곳을 분수로 나타내어 보세요.',
      questionText: '화살표가 가리키는 곳을 분수로 나타내어 보세요.',
      answerStr: `${q2.targetTicks}/${q2.denom}`,
      acceptedAnswers: [`${q2.targetTicks}/${q2.denom}`],
      numberLine: {
        mode: 'read',
        maxWhole: q2.maxWhole,
        denom: q2.denom,
        targetTicks: q2.targetTicks,
        fractionType: 'proper',
      },
    },
    // 3번: 가분수 읽기
    {
      id: 3,
      stage: 3,
      stageName: '분수 읽기',
      stageSubtitle: '수직선 위 가분수 읽기',
      stageColor: 'emerald',
      type: 'text-quiz',
      format: 'text',
      displayStr: '화살표가 가리키는 곳을 가분수로 나타내어 보세요.',
      questionText: '화살표가 가리키는 곳을 가분수로 나타내어 보세요.',
      answerStr: `${q3.targetTicks}/${q3.denom}`,
      acceptedAnswers: [`${q3.targetTicks}/${q3.denom}`],
      numberLine: {
        mode: 'read',
        maxWhole: q3.maxWhole,
        denom: q3.denom,
        targetTicks: q3.targetTicks,
        fractionType: 'improper',
      },
    },
    // 4번: 대분수 읽기 (자연수 점프 호 포함)
    {
      id: 4,
      stage: 4,
      stageName: '분수 읽기',
      stageSubtitle: '수직선 위 대분수 읽기',
      stageColor: 'emerald',
      type: 'text-quiz',
      format: 'text',
      displayStr: '화살표가 가리키는 곳을 대분수로 나타내어 보세요.',
      questionText: '화살표가 가리키는 곳을 대분수로 나타내어 보세요.',
      answerStr: `${q4.whole}과 ${q4.rem}/${q4.denom}`,
      acceptedAnswers: [`${q4.whole}과 ${q4.rem}/${q4.denom}`, `${q4.whole} ${q4.rem}/${q4.denom}`],
      numberLine: {
        mode: 'read',
        maxWhole: q4.maxWhole,
        denom: q4.denom,
        targetTicks: q4.targetTicks,
        fractionType: 'mixed',
        showJumpArc: true,
      },
    },
    // 5번: 진분수 표시 (기초)
    {
      id: 5,
      stage: 5,
      stageName: '화살표 표시',
      stageSubtitle: '수직선에 진분수 표시하기 (기초)',
      stageColor: 'amber',
      type: 'text-quiz',
      format: 'text',
      displayStr: `수직선에 ${q5.targetTicks}/${q5.denom}${eulReul(q5.targetTicks)} 화살표(↓)로 표시해 보세요.`,
      questionText: `수직선에 ${q5.targetTicks}/${q5.denom}${eulReul(q5.targetTicks)} 화살표(↓)로 표시해 보세요.`,
      answerStr: `0에서 ${q5.targetTicks}칸`,
      acceptedAnswers: [`0에서 ${q5.targetTicks}칸`, `${q5.targetTicks}/${q5.denom}`],
      numberLine: {
        mode: 'mark',
        maxWhole: q5.maxWhole,
        denom: q5.denom,
        targetTicks: q5.targetTicks,
        fractionType: 'proper',
      },
    },
    // 6번: 진분수 표시 (확장)
    {
      id: 6,
      stage: 5,
      stageName: '화살표 표시',
      stageSubtitle: '수직선에 진분수 표시하기 (확장)',
      stageColor: 'amber',
      type: 'text-quiz',
      format: 'text',
      displayStr: `수직선에 ${q6.targetTicks}/${q6.denom}${eulReul(q6.targetTicks)} 화살표(↓)로 표시해 보세요.`,
      questionText: `수직선에 ${q6.targetTicks}/${q6.denom}${eulReul(q6.targetTicks)} 화살표(↓)로 표시해 보세요.`,
      answerStr: `0에서 ${q6.targetTicks}칸`,
      acceptedAnswers: [`0에서 ${q6.targetTicks}칸`, `${q6.targetTicks}/${q6.denom}`],
      numberLine: {
        mode: 'mark',
        maxWhole: q6.maxWhole,
        denom: q6.denom,
        targetTicks: q6.targetTicks,
        fractionType: 'proper',
      },
    },
    // 7번: 가분수 표시
    {
      id: 7,
      stage: 5,
      stageName: '화살표 표시',
      stageSubtitle: '수직선에 가분수 표시하기',
      stageColor: 'amber',
      type: 'text-quiz',
      format: 'text',
      displayStr: `수직선에 ${q7.targetTicks}/${q7.denom}${eulReul(q7.targetTicks)} 화살표(↓)로 표시해 보세요.`,
      questionText: `수직선에 ${q7.targetTicks}/${q7.denom}${eulReul(q7.targetTicks)} 화살표(↓)로 표시해 보세요.`,
      answerStr: `0에서 ${q7.targetTicks}칸`,
      acceptedAnswers: [`0에서 ${q7.targetTicks}칸`, `${q7.targetTicks}/${q7.denom}`],
      numberLine: {
        mode: 'mark',
        maxWhole: q7.maxWhole,
        denom: q7.denom,
        targetTicks: q7.targetTicks,
        fractionType: 'improper',
      },
    },
    // 8번: 대분수 표시
    {
      id: 8,
      stage: 5,
      stageName: '화살표 표시',
      stageSubtitle: '수직선에 대분수 표시하기',
      stageColor: 'amber',
      type: 'text-quiz',
      format: 'text',
      displayStr: `수직선에 ${q8.whole}과 ${q8.rem}/${q8.denom}${eulReul(q8.rem)} 화살표(↓)로 표시해 보세요.`,
      questionText: `수직선에 ${q8.whole}과 ${q8.rem}/${q8.denom}${eulReul(q8.rem)} 화살표(↓)로 표시해 보세요.`,
      answerStr: `${q8.whole}에서 ${q8.rem}칸`,
      acceptedAnswers: [`${q8.whole}에서 ${q8.rem}칸`, `${q8.whole}과 ${q8.rem}/${q8.denom}`],
      numberLine: {
        mode: 'mark',
        maxWhole: q8.maxWhole,
        denom: q8.denom,
        targetTicks: q8.targetTicks,
        fractionType: 'mixed',
      },
    },
  ];

  return problems;
}

/**
 * 4단원 통합 문제 생성기 (10문항, 8문항 특화, 또는 9문항 종합)
 */
export function generateUnit4Problems(targetId: string): Problem[] {
  if (targetId === 'unit4_step_numberline') {
    return generateNumberLineProblems();
  }
  const match = targetId.match(/unit4_step(\d+)/);
  const levelId = match ? parseInt(match[1], 10) : 1;
  const levelInfo = UNIT4_FRACTION_DATA.levels.find(l => l.id === levelId) || UNIT4_FRACTION_DATA.levels[0];

  // ⑩~⑫ 종합 단계: 9문항 3x3 레이아웃
  if (levelId >= 10) {
    const rawList = generateComprehensiveQuestions(levelId);
    return rawList.map((item, idx) => ({
      id: idx + 1,
      stage: 5,
      stageName: `[${levelInfo.name}]`,
      stageSubtitle: item.desc || levelInfo.sub,
      stageColor: 'amber',
      type: 'text-quiz',
      format: 'text',
      displayStr: item.q,
      questionText: item.q,
      answerStr: String(item.ans),
      acceptedAnswers: item.acceptedAnswers || [String(item.ans)],
      fractionVisual: item.visual,
      choiceItems: item.options,
    }));
  }

  // ①~⑨단계: 10문항 누적 연산지 (1~4번 선수, 5~6번 복습, 7~10번 당일 목표)
  const rawWorksheet = createWorksheetByGoal(levelId);

  return rawWorksheet.map((item, idx) => {
    const probNo = idx + 1;
    let stage: ProblemStage = 1;
    let stageName = '선수 연산';
    let stageSubtitle = item.desc || '곱셈·나눗셈';
    let stageColor = 'blue';

    if (probNo >= 5 && probNo <= 6) {
      stage = 3;
      stageName = '누적 복습';
      stageSubtitle = levelId === 1
        ? '기초 분수'
        : levelId === 2
        ? '1단계(낱개 분수)'
        : levelId === 3
        ? '2단계(묶음 분수)'
        : (item.desc || UNIT4_FRACTION_DATA.levels[levelId - 2]?.name || '이전 단계');
      stageColor = 'emerald';
    } else if (probNo >= 7) {
      stage = 5;
      stageName = '핵심 분수';
      stageSubtitle = item.desc || levelInfo.name;
      stageColor = 'amber';
    }

    return {
      id: probNo,
      stage,
      stageName,
      stageSubtitle,
      stageColor,
      type: 'text-quiz',
      format: 'text',
      displayStr: item.q,
      questionText: item.q,
      answerStr: String(item.ans),
      acceptedAnswers: item.acceptedAnswers || [String(item.ans)],
      fractionVisual: item.visual,
      choiceItems: item.options,
    };
  });
}
