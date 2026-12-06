/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemType, ProblemStage, MathVisualSpec } from '../types/math';
import { eulReul } from '../utils/koreanJosa';

/* ==========================================================================
   해볼누적연산 | 3학년 2학기 6단원 [자료와 그림그래프] 전용 모듈
   - 1~4단계: 10문항 (1~8번: 3-2 전 단원 누적 복습, 9~10번: 6단원 미니 그림그래프)
   - 5단계: 9문항 (3-2 전 범위 종합 총괄 3x3 그리드)
   ========================================================================== */

// 6단원 단원 메타데이터 등록
export const UNIT6_GRAPH_DATA = {
  unitId: '3-2-6',
  unitTitle: '6. 자료와 그림그래프',
  levels: [
    { id: 1, title: '자료를 표로 정리해 볼까요', sub: '자료 조사와 표 정리, 합계·차이 계산' },
    { id: 2, title: '그림그래프를 알아볼까요', sub: '그림그래프 기초 (★: 10명, ☆: 1명)' },
    { id: 3, title: '그림그래프로 나타내 볼까요', sub: '그림그래프 표현 (★: 100명, ☆: 10명)' },
    { id: 4, title: '그림그래프로 자료를 해석해 볼까요', sub: '그림그래프 비교와 자료 해석' },
    { id: 5, title: '[종합] 6단원 자료와 그림그래프', sub: '표 정리 · 그림그래프 읽기·표현·해석 9문항 종합' },
    { id: 6, title: '[종합] 3학년 2학기 총괄 마무리', sub: '3-2 전 범위 9문항 총정리' },
  ],
};

export const UNIT6_STEPS: TargetAnalysis[] = UNIT6_GRAPH_DATA.levels.map(lvl => ({
  id: `unit6_step${lvl.id}`,
  unitId: 6,
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^\d+\.\s*/, ''),
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.sub,
  example: lvl.sub,
  prerequisiteDescription: '3-2 전 단원 누적 복습 (곱셈, 나눗셈, 분수, 들이와 무게)',
  prerequisiteRule: {
    stage4Type: `unit6_step${Math.max(1, lvl.id - 1)}`,
    stage4Description: lvl.sub,
    subtractionBorrowing: false,
  },
}));

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export interface Unit6RawQuestion {
  q: string;
  ans: string | number;
  type?: ProblemType;
  format?: 'horizontal' | 'vertical' | 'text';
  num1?: number;
  num2?: number;
  op?: '+' | '-' | '×' | '÷';
  horizontalExpr?: string;
  desc?: string;
  acceptedAnswers?: string[];
  mathVisual?: MathVisualSpec;
}

// --------------------------------------------------------------------------
// 1~8번: 3-2 전 단원 누적 연산 생성기 (1~8번 슬롯)
// --------------------------------------------------------------------------
export function generateUnit6CumulativeReview(slotNo: number): Unit6RawQuestion {
  switch (slotNo) {
    // 1~2번: 1단원 곱셈 복습 (두 자리 수 × 두 자리 수 또는 세 자리 수 × 한 자리 수)
    case 1: {
      const a = getRandomInt(12, 35);
      const b = getRandomInt(11, 29);
      const product = a * b;
      return {
        q: `${a} × ${b} =`,
        ans: product,
        type: 'multiplication',
        format: 'horizontal',
        num1: a,
        num2: b,
        op: '×',
        desc: '1단원 두 자리 수 곱셈 복습',
        acceptedAnswers: [`${product}`],
      };
    }
    case 2: {
      const a = getRandomInt(115, 345);
      const b = getRandomInt(2, 6);
      const product = a * b;
      return {
        q: `${a} × ${b} =`,
        ans: product,
        type: 'multiplication',
        format: 'horizontal',
        num1: a,
        num2: b,
        op: '×',
        desc: '1단원 세 자리 수 곱셈 복습',
        acceptedAnswers: [`${product}`],
      };
    }

    // 3~4번: 2단원 나눗셈 복습 (나머지 있는 나눗셈 포함)
    case 3: {
      const divisor = getRandomInt(3, 8);
      const quotient = getRandomInt(11, 25);
      const dividend = divisor * quotient;
      return {
        q: `${dividend} ÷ ${divisor} =`,
        ans: quotient,
        type: 'division',
        format: 'horizontal',
        num1: dividend,
        num2: divisor,
        op: '÷',
        desc: '2단원 나누어떨어지는 나눗셈 복습',
        acceptedAnswers: [`${quotient}`],
      };
    }
    case 4: {
      const divisor = getRandomInt(3, 7);
      const quotient = getRandomInt(11, 20);
      const remainder = getRandomInt(1, divisor - 1);
      const dividend = divisor * quotient + remainder;
      const ansStr = `${quotient}···${remainder}`;
      return {
        q: `${dividend} ÷ ${divisor} =`,
        ans: ansStr,
        type: 'division',
        format: 'horizontal',
        num1: dividend,
        num2: divisor,
        op: '÷',
        desc: '2단원 나머지 있는 나눗셈 복습',
        acceptedAnswers: [ansStr, `${quotient} ... ${remainder}`, `${quotient} 나머지 ${remainder}`, `${quotient}, ${remainder}`],
      };
    }

    // 5~6번: 4단원 분수 복습 (대분수-가분수 변환 또는 묶음 분수)
    case 5: {
      const den = getRandomInt(4, 9);
      const whole = getRandomInt(1, 3);
      const num = getRandomInt(1, den - 1);
      const improperNum = whole * den + num;
      const ansStr = `${improperNum}/${den}`;
      return {
        q: `가분수로 바꾸기\n${whole}과 ${num}/${den} =`,
        ans: ansStr,
        type: 'text-quiz',
        format: 'text',
        desc: '4단원 대분수 → 가분수 복습',
        acceptedAnswers: [ansStr],
      };
    }
    case 6: {
      const den = getRandomInt(4, 8);
      const whole = getRandomInt(1, 3);
      const rem = getRandomInt(1, den - 1);
      const num = whole * den + rem;
      const ansStr = `${whole}과 ${rem}/${den}`;
      return {
        q: `대분수로 바꾸기\n${num}/${den} =`,
        ans: ansStr,
        type: 'text-quiz',
        format: 'text',
        desc: '4단원 가분수 → 대분수 복습',
        acceptedAnswers: [ansStr, `${whole}과${rem}/${den}`, `${whole} ${rem}/${den}`],
      };
    }

    // 7~8번: 5단원 들이와 무게 복습 (단위 변환 및 덧셈·뺄셈)
    case 7: {
      const kg = getRandomInt(2, 6);
      const g = getRandomInt(120, 850);
      const totG = kg * 1000 + g;
      return {
        q: `${kg} kg ${g} g = [     ] g`,
        ans: `${totG}`,
        type: 'text-quiz',
        format: 'text',
        desc: '5단원 무게 단위 변환 복습',
        acceptedAnswers: [`${totG}`, `${totG}g`],
      };
    }
    case 8: {
      const l1 = getRandomInt(1, 3);
      const ml1 = getRandomInt(200, 500);
      const l2 = getRandomInt(1, 2);
      const ml2 = getRandomInt(100, 400);
      const resL = l1 + l2;
      const resMl = ml1 + ml2;
      const ansStr = `${resL} L ${resMl} mL`;
      return {
        q: `${l1} L ${ml1} mL + ${l2} L ${ml2} mL = [     ]`,
        ans: ansStr,
        type: 'text-quiz',
        format: 'text',
        desc: '5단원 들이 덧셈 복습',
        acceptedAnswers: [ansStr, `${resL}L ${resMl}mL`, `${resL}L${resMl}mL`, `${resL}, ${resMl}`],
      };
    }
    default:
      return {
        q: '10 × 10 =',
        ans: 100,
        type: 'multiplication',
        format: 'horizontal',
        num1: 10,
        num2: 10,
        op: '×',
        desc: '기초 곱셈',
        acceptedAnswers: ['100'],
      };
  }
}

// --------------------------------------------------------------------------
// 7~10번: 6단원 본학습 (★, ☆ 텍스트 기반 미니 그림그래프 쌍둥이 4문제)
// --------------------------------------------------------------------------
export function generateUnit6TargetQuestion(
  levelId: number,
  qIndex: number,
  pairOverride?: { name: string; other: string }
): Unit6RawQuestion {
  const items = [
    { name: '사과', other: '배' },
    { name: '딸기', other: '포도' },
    { name: '강아지', other: '고양이' },
    { name: '축구', other: '야구' },
    { name: '피아노', other: '태권도' },
    { name: '장미', other: '튤립' },
  ];
  const pair = pairOverride || items[getRandomInt(0, items.length - 1)];
  const isOddSlot = qIndex % 2 === 1; // 7, 9 -> 유형 A / 8, 10 -> 유형 B

  // 1단계: 자료를 표로 정리해 볼까요 (합계 및 차이)
  if (levelId === 1) {
    if (isOddSlot) {
      const v1 = getRandomInt(20, 45);
      const v2 = getRandomInt(20, 45);
      const sum = v1 + v2;
      return {
        q: `${pair.name}: ${v1}명, ${pair.other}: ${v2}명\n두 항목의 학생 수 합계는 몇 명일까요?`,
        ans: `${sum}명`,
        type: 'text-quiz',
        format: 'text',
        desc: '자료의 합계 구하기',
        acceptedAnswers: [`${sum}명`, `${sum}`],
      };
    } else {
      const v1 = getRandomInt(35, 55);
      const v2 = getRandomInt(15, 30);
      const diff = v1 - v2;
      return {
        q: `${pair.name}: ${v1}명, ${pair.other}: ${v2}명\n${pair.name} 쪽이 ${pair.other} 쪽보다 몇 명 더 많을까요?`,
        ans: `${diff}명`,
        type: 'text-quiz',
        format: 'text',
        desc: '자료의 차이 구하기',
        acceptedAnswers: [`${diff}명`, `${diff}`],
      };
    }
  }

  // 2단계: 그림그래프를 알아볼까요 (큰 그림=10명, 작은 그림=1명)
  if (levelId === 2) {
    if (isOddSlot) {
      const tens = getRandomInt(2, 4);
      const ones = getRandomInt(1, 5);
      const val = tens * 10 + ones;
      const otherVal = getRandomInt(1, 3) * 10 + getRandomInt(1, 5);
      return {
        q: `그림그래프를 보고 ${pair.name}${eulReul(pair.name)} 좋아하는 학생은 몇 명일까요?`,
        ans: `${val}명`,
        type: 'text-quiz',
        format: 'text',
        desc: '그림그래프 읽기 (10, 1 단위)',
        acceptedAnswers: [`${val}명`, `${val}`],
        mathVisual: {
          kind: 'picture-graph',
          bigValue: 10,
          smallValue: 1,
          unitName: '명',
          rows: [
            { label: pair.name, value: val },
            { label: pair.other, value: otherVal },
          ],
        },
      };
    } else {
      const tens = getRandomInt(2, 4);
      const ones = getRandomInt(1, 6);
      const total = tens * 10 + ones;
      return {
        q: `학생 ${total}명을 그림그래프로 나타낼 때 (큰 그림: 10명, 작은 그림: 1명)\n큰 그림은 ${tens}개입니다. 작은 그림은 몇 개 필요할까요?`,
        ans: `${ones}개`,
        type: 'text-quiz',
        format: 'text',
        desc: '필요한 작은 그림의 개수 구하기',
        acceptedAnswers: [`${ones}개`, `${ones}`],
      };
    }
  }

  // 3단계: 그림그래프로 나타내 볼까요 (큰 그림=100명, 작은 그림=10명 단위 확장)
  if (levelId === 3) {
    if (isOddSlot) {
      const hundreds = getRandomInt(2, 4);
      const tens = getRandomInt(1, 5);
      const val = hundreds * 100 + tens * 10;
      const otherVal = getRandomInt(1, 3) * 100 + getRandomInt(1, 5) * 10;
      return {
        q: `그림그래프를 보고 ${pair.name}${eulReul(pair.name)} 좋아하는 학생은 몇 명일까요?`,
        ans: `${val}명`,
        type: 'text-quiz',
        format: 'text',
        desc: '그림그래프 읽기 (100, 10 단위)',
        acceptedAnswers: [`${val}명`, `${val}`],
        mathVisual: {
          kind: 'picture-graph',
          bigValue: 100,
          smallValue: 10,
          unitName: '명',
          rows: [
            { label: pair.name, value: val },
            { label: pair.other, value: otherVal },
          ],
        },
      };
    } else {
      const hundreds = getRandomInt(2, 4);
      const tens = getRandomInt(1, 6);
      const total = hundreds * 100 + tens * 10;
      return {
        q: `학생 ${total}명을 그림그래프로 나타낼 때 (큰 그림: 100명, 작은 그림: 10명)\n큰 그림은 몇 개 필요할까요?`,
        ans: `${hundreds}개`,
        type: 'text-quiz',
        format: 'text',
        desc: '필요한 큰 그림의 개수 구하기',
        acceptedAnswers: [`${hundreds}개`, `${hundreds}`],
      };
    }
  }

  // 4단계: 그림그래프로 자료를 해석해 볼까요 (두 항목 그림그래프 비교)
  const tens1 = getRandomInt(3, 4);
  const ones1 = getRandomInt(2, 5);
  const tens2 = getRandomInt(1, 2);
  const ones2 = getRandomInt(1, 4);
  const count1 = tens1 * 10 + ones1;
  const count2 = tens2 * 10 + ones2;
  const compareVisual: MathVisualSpec = {
    kind: 'picture-graph',
    bigValue: 10,
    smallValue: 1,
    unitName: '명',
    rows: [
      { label: pair.name, value: count1 },
      { label: pair.other, value: count2 },
    ],
  };

  if (isOddSlot) {
    return {
      q: `그림그래프를 보고 더 많은 학생이 좋아하는 것은 무엇일까요?`,
      ans: pair.name,
      type: 'text-quiz',
      format: 'text',
      desc: '두 항목 그림그래프 크기 비교',
      acceptedAnswers: [pair.name],
      mathVisual: compareVisual,
    };
  } else {
    const diff = count1 - count2;
    return {
      q: `그림그래프를 보고 두 항목의 학생 수 차이는 몇 명일까요?`,
      ans: `${diff}명`,
      type: 'text-quiz',
      format: 'text',
      desc: '두 항목 그림그래프 차이 구하기',
      acceptedAnswers: [`${diff}명`, `${diff}`],
      mathVisual: compareVisual,
    };
  }
}

// --------------------------------------------------------------------------
// 5단계: 3학년 2학기 총괄 종합 생성기 (3×3 그리드 · 9문항 전 단원 균형 구성)
// - 1~2번: 1단원 곱셈 (2문항)
// - 3~4번: 2단원 나눗셈 (2문항)
// - 5번: 3단원 원 (1문항)
// - 6번: 4단원 분수 (1문항)
// - 7번: 5단원 들이와 무게 (1문항)
// - 8~9번: 6단원 자료와 그림그래프 (2문항)
// --------------------------------------------------------------------------
export function generateUnit6Comprehensive10Questions(): Unit6RawQuestion[] {
  // 1~2번: 1단원 곱셈
  const q1 = generateUnit6CumulativeReview(1);
  const q2 = generateUnit6CumulativeReview(2);

  // 3~4번: 2단원 나눗셈
  const q3 = generateUnit6CumulativeReview(3);
  const q4 = generateUnit6CumulativeReview(4);

  // 5번: 3단원 원 (반지름→지름 또는 지름→반지름 랜덤 출제)
  let q5: Unit6RawQuestion;
  if (Math.random() < 0.5) {
    const r = getRandomInt(4, 12);
    const d = r * 2;
    q5 = {
      q: `반지름이 ${r} cm인 원의 지름은 [     ] cm입니다.`,
      ans: `${d}`,
      type: 'text-quiz',
      format: 'text',
      desc: '3단원 원의 지름 구하기',
      acceptedAnswers: [`${d}`, `${d}cm`, `${d} cm`],
      mathVisual: { kind: 'circle-diagram', variant: 'radius-to-diameter', radiusCm: r },
    };
  } else {
    const r = getRandomInt(4, 12);
    const d = r * 2;
    q5 = {
      q: `지름이 ${d} cm인 원의 반지름은 [     ] cm입니다.`,
      ans: `${r}`,
      type: 'text-quiz',
      format: 'text',
      desc: '3단원 원의 반지름 구하기',
      acceptedAnswers: [`${r}`, `${r}cm`, `${r} cm`],
      mathVisual: { kind: 'circle-diagram', variant: 'diameter-to-radius', diameterCm: d },
    };
  }

  // 6번: 4단원 분수 (대분수 ↔ 가분수 랜덤)
  const q6 = generateUnit6CumulativeReview(Math.random() < 0.5 ? 5 : 6);

  // 7번: 5단원 들이와 무게 (무게 변환 또는 들이 덧셈 랜덤)
  const q7 = generateUnit6CumulativeReview(Math.random() < 0.5 ? 7 : 8);

  // 8~9번: 6단원 그림그래프 (무작위 서로 다른 주제 2쌍)
  const shuffledPairs = [
    { name: '사과', other: '배' },
    { name: '딸기', other: '포도' },
    { name: '강아지', other: '고양이' },
    { name: '축구', other: '야구' },
    { name: '피아노', other: '태권도' },
    { name: '장미', other: '튤립' },
  ].sort(() => Math.random() - 0.5);

  const q8 = generateUnit6TargetQuestion(Math.random() < 0.5 ? 2 : 3, 7, shuffledPairs[0]);
  const q9 = generateUnit6TargetQuestion(4, 8, shuffledPairs[1]);

  return [q1, q2, q3, q4, q5, q6, q7, q8, q9];
}

export const generateUnit6Comprehensive9Questions = generateUnit6Comprehensive10Questions;

// --------------------------------------------------------------------------
// 6단원 문항 통합 생성 진입점
// - 1~4단계: 10문항 3단 누적 (1~4 선수학습, 5~6 누적복습, 7~10 오늘목표)
// - 5단계: 9문항 6단원 자료와 그림그래프 단독 종합 (3×3 그리드)
// - 6단계: 9문항 3-2 전 단원 총괄 마무리 (3×3 그리드)
// --------------------------------------------------------------------------
export function generateUnit6Problems(targetId: string): Problem[] {
  const match = targetId.match(/unit6_step(\d+)/);
  const levelId = match ? parseInt(match[1], 10) : 1;
  const levelInfo = UNIT6_GRAPH_DATA.levels.find(l => l.id === levelId) || UNIT6_GRAPH_DATA.levels[0];

  if (levelId === 5) {
    // 5단계: 6단원 자료와 그림그래프 단독 종합 9문항 (표 정리 2 + 10·1 그래프 2 + 100·10 그래프 2 + 해석·비교 3)
    const topicPairs = [
      { name: '사과', other: '배' },
      { name: '딸기', other: '포도' },
      { name: '강아지', other: '고양이' },
      { name: '축구', other: '야구' },
      { name: '피아노', other: '태권도' },
      { name: '장미', other: '튤립' },
      { name: '바나나', other: '복숭아' },
      { name: '토끼', other: '햄스터' },
      { name: '농구', other: '수영' },
    ].sort(() => Math.random() - 0.5);

    const stepPlan = [1, 1, 2, 2, 3, 3, 4, 4, 4];
    const stepNames = [
      '표 정리',
      '표 정리',
      '그림그래프(10·1)',
      '그림그래프(10·1)',
      '그림그래프(100·10)',
      '그림그래프(100·10)',
      '자료 해석',
      '자료 해석',
      '자료 해석',
    ];
    const seenQ = new Set<string>();
    return stepPlan.map((subStep, idx) => {
      const probNo = idx + 1;
      const pair = topicPairs[idx % topicPairs.length];
      let item = generateUnit6TargetQuestion(subStep, 7 + (idx % 4), pair);
      for (let att = 0; att < 25 && seenQ.has(item.q); att++) {
        item = generateUnit6TargetQuestion(subStep, 7 + ((idx + att) % 4), pair);
      }
      seenQ.add(item.q);
      return {
        id: probNo,
        stage: 5 as ProblemStage,
        stageName: stepNames[idx] || '그림그래프 종합',
        stageSubtitle: item.desc || levelInfo.sub,
        stageColor: 'rose',
        type: item.type || 'text-quiz',
        format: item.format || 'text',
        num1: item.num1,
        num2: item.num2,
        answer: typeof item.ans === 'number' ? item.ans : parseInt(String(item.ans), 10) || 0,
        displayStr: item.q,
        answerStr: String(item.ans),
        acceptedAnswers: item.acceptedAnswers || [String(item.ans)],
        mathVisual: item.mathVisual,
      };
    });
  }

  if (levelId >= 6) {
    const rawList = generateUnit6Comprehensive9Questions();
    const unitLabels = [
      '1단원 곱셈',
      '1단원 곱셈',
      '2단원 나눗셈',
      '2단원 나눗셈',
      '3단원 원',
      '4단원 분수',
      '5단원 들이·무게',
      '6단원 그림그래프',
      '6단원 그림그래프',
    ];
    return rawList.map((item, idx) => {
      const probNo = idx + 1;
      const stageNo = (probNo <= 2 ? 1 : probNo <= 4 ? 2 : probNo <= 5 ? 3 : probNo <= 7 ? 4 : 5) as ProblemStage;
      return {
        id: probNo,
        stage: stageNo,
        stageName: unitLabels[idx] || '3-2 총괄',
        stageSubtitle: item.desc || levelInfo.sub,
        stageColor: probNo >= 8 ? 'rose' : 'amber',
        type: item.type || 'text-quiz',
        format: item.format || 'text',
        num1: item.num1,
        num2: item.num2,
        answer: typeof item.ans === 'number' ? item.ans : parseInt(String(item.ans), 10) || 0,
        displayStr: item.q,
        answerStr: String(item.ans),
        acceptedAnswers: item.acceptedAnswers || [String(item.ans)],
        mathVisual: item.mathVisual,
      };
    });
  }

  // 1~4단계 (3트랙 비연산·자료 표준):
  // 1~2번: 그림그래프 핵심 선수 (100·10·1 자릿값 조합 / 몇백몇십 합·차)
  // 3~4번: 직전 핵심 연산 감각 유지 (가벼운 3-2 곱셈·나눗셈 기본형 각 1문항)
  // 5~6번: 직전 차시 그림그래프 복습 (1차시만 직전 5단원 들이·무게 복습)
  const rawList: (Unit6RawQuestion & { slotStage: ProblemStage; slotLabel: string })[] = [];

  // 1번: 100·10·1 자릿값 조합 (큰 그림·작은 그림 합산 직결)
  {
    const h = getRandomInt(1, 5);
    const t = getRandomInt(1, 8);
    const o = getRandomInt(1, 9);
    const useHundreds = Math.random() < 0.55;
    if (useHundreds) {
      const ans = h * 100 + t * 10;
      rawList.push({
        q: `100이 ${h}개, 10이 ${t}개이면 [   ]입니다.`,
        ans,
        type: 'text-quiz',
        format: 'text',
        desc: '그림그래프 큰 그림·작은 그림 합산 예열',
        acceptedAnswers: [String(ans)],
        slotStage: 1,
        slotLabel: '선수학습',
      });
    } else {
      const ans = t * 10 + o;
      rawList.push({
        q: `10이 ${t}개, 1이 ${o}개이면 [   ]입니다.`,
        ans,
        type: 'text-quiz',
        format: 'text',
        desc: '그림그래프 10·1 단위 합산 예열',
        acceptedAnswers: [String(ans)],
        slotStage: 1,
        slotLabel: '선수학습',
      });
    }
  }

  // 2번: 두 수의 합·차 (그래프 비교·차이 구하기 직결)
  {
    const isSub = Math.random() < 0.6;
    if (isSub) {
      const a = getRandomInt(12, 35) * 10;
      const b = getRandomInt(4, Math.floor(a / 10) - 3) * 10;
      rawList.push({
        q: `${a} − ${b} =`,
        ans: a - b,
        type: 'subtraction',
        format: 'horizontal',
        num1: a,
        num2: b,
        op: '-',
        desc: '그림그래프 두 항목 차이 구하기 예열',
        acceptedAnswers: [String(a - b)],
        slotStage: 1,
        slotLabel: '선수학습',
      });
    } else {
      const a = getRandomInt(11, 29) * 10;
      const b = getRandomInt(5, 18) * 10;
      rawList.push({
        q: `${a} + ${b} =`,
        ans: a + b,
        type: 'addition',
        format: 'horizontal',
        num1: a,
        num2: b,
        op: '+',
        desc: '그림그래프 항목 합계 구하기 예열',
        acceptedAnswers: [String(a + b)],
        slotStage: 1,
        slotLabel: '선수학습',
      });
    }
  }

  // 3~4번: 직전 핵심 연산 유지 (가벼운 기본형 곱셈 1 + 나눗셈 1)
  {
    const a = getRandomInt(12, 34);
    const b = getRandomInt(2, 6);
    rawList.push({
      q: `${a} × ${b} =`,
      ans: a * b,
      type: 'multiplication',
      format: 'horizontal',
      num1: a,
      num2: b,
      op: '×',
      desc: '연산 감각 유지 (두 자리 × 한 자리)',
      acceptedAnswers: [String(a * b)],
      slotStage: 2,
      slotLabel: '연산유지',
    });
  }
  {
    const divisor = getRandomInt(2, 7);
    const quotient = getRandomInt(11, 24);
    const dividend = divisor * quotient;
    rawList.push({
      q: `${dividend} ÷ ${divisor} =`,
      ans: quotient,
      type: 'division',
      format: 'horizontal',
      num1: dividend,
      num2: divisor,
      op: '÷',
      desc: '연산 감각 유지 (나누어떨어지는 나눗셈)',
      acceptedAnswers: [String(quotient)],
      slotStage: 2,
      slotLabel: '연산유지',
    });
  }

  // 5~6번: 직전 차시 그림그래프 누적복습 (1차시만 직전 5단원 들이와 무게 복습)
  if (levelId <= 1) {
    rawList.push({
      ...generateUnit6CumulativeReview(7),
      slotStage: 3,
      slotLabel: '누적복습',
    });
    rawList.push({
      ...generateUnit6CumulativeReview(8),
      slotStage: 3,
      slotLabel: '누적복습',
    });
  } else {
    const revPairs = [
      { name: '바나나', other: '복숭아' },
      { name: '토끼', other: '햄스터' },
      { name: '농구', other: '수영' },
      { name: '해바라기', other: '코스모스' },
    ].sort(() => Math.random() - 0.5);
    const seenRevQ = new Set<string>();
    for (let rNo = 5; rNo <= 6; rNo++) {
      let rq = generateUnit6TargetQuestion(levelId - 1, rNo, revPairs[rNo - 5]);
      for (let att = 0; att < 20 && seenRevQ.has(rq.q); att++) {
        rq = generateUnit6TargetQuestion(levelId - 1, rNo, revPairs[rNo - 5]);
      }
      seenRevQ.add(rq.q);
      rawList.push({
        ...rq,
        slotStage: 3,
        slotLabel: '누적복습',
      });
    }
  }

  // 7~10번: 6단원 오늘목표 쌍둥이 4문제 (서로 다른 소재 4쌍 배정)
  const shuffledPairs = [
    { name: '사과', other: '배' },
    { name: '딸기', other: '포도' },
    { name: '강아지', other: '고양이' },
    { name: '축구', other: '야구' },
    { name: '피아노', other: '태권도' },
    { name: '장미', other: '튤립' },
  ].sort(() => Math.random() - 0.5);

  const seenTargetQ = new Set<string>();
  for (let qNo = 7; qNo <= 10; qNo++) {
    let q = generateUnit6TargetQuestion(levelId, qNo, shuffledPairs[qNo - 7]);
    for (let att = 0; att < 25 && seenTargetQ.has(q.q); att++) {
      q = generateUnit6TargetQuestion(levelId, qNo, shuffledPairs[qNo - 7]);
    }
    seenTargetQ.add(q.q);
    rawList.push({
      ...q,
      slotStage: (qNo <= 8 ? 4 : 5) as ProblemStage,
      slotLabel: '오늘목표',
    });
  }

  return rawList.map((item, idx) => {
    const probNo = idx + 1;
    return {
      id: probNo,
      stage: item.slotStage,
      stageName: item.slotLabel,
      stageSubtitle: item.desc || levelInfo.sub,
      stageColor: probNo >= 7 ? 'rose' : 'amber',
      type: item.type || 'text-quiz',
      format: item.format || 'text',
      num1: item.num1,
      num2: item.num2,
      answer: typeof item.ans === 'number' ? item.ans : parseInt(String(item.ans), 10) || 0,
      displayStr: item.q,
      answerStr: String(item.ans),
      acceptedAnswers: item.acceptedAnswers || [String(item.ans)],
      mathVisual: item.mathVisual,
    };
  });
}
