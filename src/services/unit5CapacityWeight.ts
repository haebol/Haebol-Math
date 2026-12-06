/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage, CompoundMath, ProblemType, VerticalConversion, MathVisualSpec } from '../types/math';

export const UNIT5_CAPACITY_WEIGHT_DATA = {
  unitTitle: '5. 들이와 무게',
  levels: [
    { id: 1, name: '무게를 비교해 볼까요', sub: '임의 단위 비교' },
    { id: 2, name: '무게의 단위', sub: 'kg, g, t 읽기, 쓰기, 변환' },
    { id: 3, name: '무게 어림하기', sub: "'약' 표현, 알맞은 단위 고르기" },
    { id: 4, name: '무게의 덧셈과 뺄셈', sub: '가로식, 세로식' },
    { id: 5, name: '들이를 비교해 볼까요', sub: '임의 단위 비교' },
    { id: 6, name: '들이의 단위', sub: 'L, mL 읽기, 쓰기, 변환' },
    { id: 7, name: '들이 어림하기', sub: '알맞은 단위 고르기, 눈금 읽기' },
    { id: 8, name: '들이의 덧셈과 뺄셈', sub: '가로식, 세로식' },
    { id: 9, name: '[종합] 무게 덧셈과 뺄셈', sub: '무게 연산 총괄 (전 문항 세로셈)' },
    { id: 10, name: '[종합] 들이 덧셈과 뺄셈', sub: '들이 연산 총괄 (전 문항 세로셈)' },
    { id: 11, name: '[종합] 들이와 무게 단위 변환', sub: '들이와 무게 단위 환산 총괄 (9문항)' },
    { id: 12, name: '[종합] 5단원 들이와 무게', sub: '무게·들이 덧셈·뺄셈 및 단위 환산 총괄 (9문항)' },
  ]
};

export const UNIT5_STEPS: TargetAnalysis[] = UNIT5_CAPACITY_WEIGHT_DATA.levels.map(lvl => ({
  id: `unit5_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 5,
  chapterNumber: lvl.id,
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
  prerequisiteDescription: '1~4번 선수 기초연산 및 5~6번 누적 단위 복습',
  prerequisiteRule: {
    stage4Type: `unit5_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.sub,
    subtractionBorrowing: false
  }
}));

// 난수 유틸리티
function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export interface RawCapacityWeightQuestion {
  q: string;
  ans: string | number;
  type: 'pre' | 'review' | 'target' | 'comprehensive';
  format?: 'vertical' | 'horizontal' | 'text';
  subType?: string;
  desc?: string;
  acceptedAnswers?: string[];
  // 세로식/가로식 계산 전용 필드
  num1?: number;
  num2?: number;
  op?: '+' | '-';
  unitStr?: string;
  compoundMath?: CompoundMath;
  conversion?: VerticalConversion;
  isChallenge?: boolean;
  mathVisual?: MathVisualSpec;
  choiceItems?: string[];
  answerTemplate?: {
    prefix?: string;
    slots: { unit: string; answer: string }[];
  };
}

// --------------------------------------------------------------------------
// 1~4번 [선수 기초연산: 1000 단위 연계 덧셈·뺄셈]
// - 1~7단계: 1단원처럼 = 뒤에 네모 없는 깔끔한 가로셈
// - 8단계: 1~3번은 세로셈, 4번은 가로셈
// --------------------------------------------------------------------------
export function generatePrerequisiteQuestions(levelId: number = 1): RawCapacityWeightQuestion[] {
  const isLevel8 = levelId === 8;

  // 1번: 받아올림 없는 세 자리 수 덧셈 (예: 400 + 300 = 700)
  const a1_hundreds = getRandomInt(2, 6);
  const b1_hundreds = getRandomInt(1, 9 - a1_hundreds);
  const a1_tens = getRandomInt(0, 4);
  const b1_tens = getRandomInt(0, 9 - a1_tens);
  const a1_ones = getRandomInt(0, 4);
  const b1_ones = getRandomInt(0, 9 - a1_ones);
  const n1_1 = a1_hundreds * 100 + a1_tens * 10 + a1_ones;
  const n1_2 = b1_hundreds * 100 + b1_tens * 10 + b1_ones;
  const ans1 = n1_1 + n1_2;
  const q1: RawCapacityWeightQuestion = {
    q: `${n1_1} + ${n1_2} = `,
    ans: ans1,
    type: 'pre',
    format: isLevel8 ? 'vertical' : 'horizontal',
    num1: n1_1,
    num2: n1_2,
    op: '+',
    desc: '받아올림 없는 세 자리 덧셈'
  };

  // 2번: 받아내림 없는 세 자리 수 뺄셈 (예: 800 - 300 = 500)
  const a2_hundreds = getRandomInt(4, 9);
  const b2_hundreds = getRandomInt(1, a2_hundreds - 1);
  const a2_tens = getRandomInt(3, 9);
  const b2_tens = getRandomInt(0, a2_tens);
  const a2_ones = getRandomInt(3, 9);
  const b2_ones = getRandomInt(0, a2_ones);
  const n2_1 = a2_hundreds * 100 + a2_tens * 10 + a2_ones;
  const n2_2 = b2_hundreds * 100 + b2_tens * 10 + b2_ones;
  const ans2 = n2_1 - n2_2;
  const q2: RawCapacityWeightQuestion = {
    q: `${n2_1} − ${n2_2} = `,
    ans: ans2,
    type: 'pre',
    format: isLevel8 ? 'vertical' : 'horizontal',
    num1: n2_1,
    num2: n2_2,
    op: '-',
    desc: '받아내림 없는 세 자리 뺄셈'
  };

  // 3번: 1000을 넘는 세 자리 수 덧셈 (예: 600 + 700 = 1300)
  // 8단계도 2행(3~4번)을 가로셈 쌍으로 맞춰 1행 세로셈(1~2번) / 2행 가로셈(3~4번) 대칭 유지
  const a3_h = getRandomInt(4, 8);
  const b3_h = getRandomInt(11 - a3_h, 9);
  const n3_1 = a3_h * 100 + getRandomInt(1, 9) * 10;
  const n3_2 = b3_h * 100 + getRandomInt(1, 9) * 10;
  const ans3 = n3_1 + n3_2;
  const q3: RawCapacityWeightQuestion = {
    q: `${n3_1} + ${n3_2} = `,
    ans: ans3,
    type: 'pre',
    format: 'horizontal',
    num1: n3_1,
    num2: n3_2,
    op: '+',
    desc: '1000을 넘는 세 자리 덧셈'
  };

  // 4번: 받아내림 있는 1000 기준 뺄셈 (예: 1200 - 500 =  또는 1000 - 350 = )
  const is1000Base = Math.random() < 0.5;
  let q4: RawCapacityWeightQuestion;
  if (is1000Base) {
    const subtrahend = getRandomInt(15, 85) * 10;
    const ans4 = 1000 - subtrahend;
    q4 = {
      q: `1000 − ${subtrahend} = `,
      ans: ans4,
      type: 'pre',
      format: 'horizontal',
      num1: 1000,
      num2: subtrahend,
      op: '-',
      desc: '1000 기준 받아내림 뺄셈'
    };
  } else {
    const minuendThousands = getRandomInt(11, 15) * 100;
    const subtrahendHundreds = getRandomInt(4, 9) * 100;
    const ans4 = minuendThousands - subtrahendHundreds;
    q4 = {
      q: `${minuendThousands} − ${subtrahendHundreds} = `,
      ans: ans4,
      type: 'pre',
      format: 'horizontal',
      num1: minuendThousands,
      num2: subtrahendHundreds,
      op: '-',
      desc: '받아내림 있는 1000 단위 뺄셈'
    };
  }

  return [q1, q2, q3, q4];
}

// --------------------------------------------------------------------------
// 5~6번 [누적 단위 복습: 이전 학기 핵심 단위 환산]
// --------------------------------------------------------------------------
export function generateReviewQuestions(levelId: number): RawCapacityWeightQuestion[] {
  // 2단계 (무게의 단위): 5~6번 읽기 및 따라 쓰기
  if (levelId === 2) {
    const q5: RawCapacityWeightQuestion = {
      q: 'kg, g, t을 읽어보세요.',
      ans: '킬로그램, 그램, 톤',
      type: 'review',
      format: 'text',
      desc: '무게 단위 읽어보기',
      acceptedAnswers: ['킬로그램, 그램, 톤', '킬로그램,그램,톤', 'kg, g, t', '킬로그램', '읽음', '확인']
    };
    const q6: RawCapacityWeightQuestion = {
      q: 'kg, g, t을 따라 써 보세요. ( kg , g , t )',
      ans: 'kg, g, t',
      type: 'review',
      format: 'text',
      desc: '무게 단위 따라 써보기',
      acceptedAnswers: ['kg, g, t', 'kg,g,t', 'kg g t', '쓰기 완료', '확인']
    };
    return [q5, q6];
  }

  // 6단계 (들이의 단위): 5~6번 읽기 및 따라 쓰기
  if (levelId === 6) {
    const q5: RawCapacityWeightQuestion = {
      q: 'mL, L를 읽어보세요.',
      ans: '밀리리터, 리터',
      type: 'review',
      format: 'text',
      desc: '들이 단위 읽어보기',
      acceptedAnswers: ['밀리리터, 리터', '밀리리터,리터', 'mL, L', 'mL,L', '밀리리터', '리터', '읽음', '확인']
    };
    const q6: RawCapacityWeightQuestion = {
      q: 'mL, L를 따라 써 보세요. ( mL , L )',
      ans: 'mL, L',
      type: 'review',
      format: 'text',
      desc: '들이 단위 따라 써보기',
      acceptedAnswers: ['mL, L', 'mL,L', 'mL L', 'ml, l', '쓰기 완료', '확인']
    };
    return [q5, q6];
  }

  // 1~4단계 (무게 영역): 3-1 길이(km, mm) 및 시간(초, 분) 복습
  if (levelId <= 4) {
    // 5번: 길이 단위 환산 (3-1 mm, km 복습)
    const lenType = getRandomInt(1, 3);
    let q5: RawCapacityWeightQuestion;
    if (lenType === 1) {
      const km = getRandomInt(1, 5);
      const m = km * 1000;
      q5 = {
        q: `${km} km를 m로 나타내세요.\n${km} km =`,
        ans: `${m}`,
        type: 'review',
        format: 'text',
        desc: '길이 단위 환산(km → m)',
        answerTemplate: { slots: [{ unit: 'm', answer: `${m}` }] },
        acceptedAnswers: [`${m}`, `${m}m`]
      };
    } else if (lenType === 2) {
      const cm = getRandomInt(2, 8);
      const mm = getRandomInt(1, 9);
      const totalMm = cm * 10 + mm;
      q5 = {
        q: `${cm} cm ${mm} mm를 mm로 나타내세요.\n${cm} cm ${mm} mm =`,
        ans: `${totalMm}`,
        type: 'review',
        format: 'text',
        desc: '길이 단위 환산(cm mm → mm)',
        answerTemplate: { slots: [{ unit: 'mm', answer: `${totalMm}` }] },
        acceptedAnswers: [`${totalMm}`, `${totalMm}mm`]
      };
    } else {
      const km = getRandomInt(1, 3);
      const m = getRandomInt(120, 850);
      const totalM = km * 1000 + m;
      q5 = {
        q: `${km} km ${m} m를 m로 나타내세요.\n${km} km ${m} m =`,
        ans: `${totalM}`,
        type: 'review',
        format: 'text',
        desc: '길이 단위 환산(km m → m)',
        answerTemplate: { slots: [{ unit: 'm', answer: `${totalM}` }] },
        acceptedAnswers: [`${totalM}`, `${totalM}m`]
      };
    }

    // 6번: 시간 단위 환산 (3-1 초 단위 복습)
    const timeType = getRandomInt(1, 2);
    let q6: RawCapacityWeightQuestion;
    if (timeType === 1) {
      const min = getRandomInt(1, 3);
      const sec = getRandomInt(10, 50);
      const totalSec = min * 60 + sec;
      q6 = {
        q: `${min}분 ${sec}초를 초로 나타내세요.\n${min}분 ${sec}초 =`,
        ans: `${totalSec}`,
        type: 'review',
        format: 'text',
        desc: '시간 단위 환산(분 초 → 초)',
        answerTemplate: { slots: [{ unit: '초', answer: `${totalSec}` }] },
        acceptedAnswers: [`${totalSec}`, `${totalSec}초`]
      };
    } else {
      const min = getRandomInt(1, 2);
      const sec = getRandomInt(10, 50);
      const totalSec = min * 60 + sec;
      const ansStr = `${min}분 ${sec}초`;
      q6 = {
        q: `${totalSec}초를 분과 초로 나타내세요.\n${totalSec}초 =`,
        ans: ansStr,
        type: 'review',
        format: 'text',
        desc: '시간 단위 환산(초 → 분 초)',
        answerTemplate: {
          slots: [
            { unit: '분', answer: `${min}` },
            { unit: '초', answer: `${sec}` }
          ]
        },
        acceptedAnswers: [ansStr, `${min}, ${sec}`, `${min},${sec}`, `${min}분${sec}초`]
      };
    }
    return [q5, q6];
  }

  // 5~8단계 (들이 영역): 직전 1~4단계에서 배운 무게 단위(kg, g) 누적 복습
  const weightType1 = getRandomInt(1, 2);
  let q5: RawCapacityWeightQuestion;
  if (weightType1 === 1) {
    const kg = getRandomInt(1, 5);
    const g = kg * 1000;
    q5 = {
      q: `${kg} kg을 g으로 나타내세요.\n${kg} kg =`,
      ans: `${g}`,
      type: 'review',
      format: 'text',
      desc: '무게 단위 복습(kg → g)',
      answerTemplate: { slots: [{ unit: 'g', answer: `${g}` }] },
      acceptedAnswers: [`${g}`, `${g}g`]
    };
  } else {
    const kg = getRandomInt(1, 4);
    const g = getRandomInt(120, 850);
    const totalG = kg * 1000 + g;
    q5 = {
      q: `${kg} kg ${g} g을 g으로 나타내세요.\n${kg} kg ${g} g =`,
      ans: `${totalG}`,
      type: 'review',
      format: 'text',
      desc: '무게 단위 복습(kg g → g)',
      answerTemplate: { slots: [{ unit: 'g', answer: `${totalG}` }] },
      acceptedAnswers: [`${totalG}`, `${totalG}g`]
    };
  }

  const weightType2 = getRandomInt(1, 2);
  let q6: RawCapacityWeightQuestion;
  if (weightType2 === 1) {
    const kg = getRandomInt(1, 4);
    const g = getRandomInt(120, 850);
    const totalG = kg * 1000 + g;
    const ansStr = `${kg} kg ${g} g`;
    q6 = {
      q: `${totalG} g을 kg과 g으로 나타내세요.\n${totalG} g =`,
      ans: ansStr,
      type: 'review',
      format: 'text',
      desc: '무게 단위 복습(g → kg g)',
      answerTemplate: {
        slots: [
          { unit: 'kg', answer: `${kg}` },
          { unit: 'g', answer: `${g}` }
        ]
      },
      acceptedAnswers: [ansStr, `${kg}, ${g}`, `${kg},${g}`, `${kg}kg ${g}g`]
    };
  } else {
    const t = getRandomInt(1, 5);
    const kg = t * 1000;
    q6 = {
      q: `${t} t을 kg으로 나타내세요.\n${t} t =`,
      ans: `${kg}`,
      type: 'review',
      format: 'text',
      desc: '무게 단위 복습(t → kg)',
      answerTemplate: { slots: [{ unit: 'kg', answer: `${kg}` }] },
      acceptedAnswers: [`${kg}`, `${kg}kg`]
    };
  }

  return [q5, q6];
}

// --------------------------------------------------------------------------
// 7~10번 [당일 세부목표 연산]
// --------------------------------------------------------------------------

// 1단계: 무게를 비교해 볼까요 (임의 단위 비교)
export function generateLevel1Question(qIndex: number): RawCapacityWeightQuestion {
  switch (qIndex) {
    case 7: {
      const heavier = pickRandom([
        { heavy: '수박', light: '참외' },
        { heavy: '가방', light: '필통' },
        { heavy: '축구공', light: '탁구공' }
      ]);
      const heavyOnRight = Math.random() < 0.5;
      const leftLabel = heavyOnRight ? heavier.light : heavier.heavy;
      const rightLabel = heavyOnRight ? heavier.heavy : heavier.light;
      return {
        q: `저울에서 아래로 내려간 쪽이 더 무겁습니다.\n더 무거운 것에 ○표 하세요.`,
        ans: heavier.heavy,
        type: 'target',
        format: 'text',
        desc: '양팔저울 직접 비교',
        mathVisual: {
          kind: 'balance-scale',
          mode: 'tilt',
          leftLabel,
          rightLabel,
          heavierSide: heavyOnRight ? 'right' : 'left'
        },
        choiceItems: [leftLabel, rightLabel],
        acceptedAnswers: [heavier.heavy]
      };
    }
    case 8: {
      const c1 = getRandomInt(45, 60);
      const c2 = getRandomInt(20, 38);
      const diff = c1 - c2;
      return {
        q: `피자의 무게는 클립 ${c1}개, 소시지의 무게는 클립 ${c2}개입니다.\n두 물건의 무게 차는 얼마일까요?`,
        ans: `${diff}`,
        type: 'target',
        format: 'text',
        desc: '임의 단위 클립 차이 비교',
        answerTemplate: { prefix: '클립', slots: [{ unit: '개', answer: `${diff}` }] },
        acceptedAnswers: [`${diff}`, `${diff}개`]
      };
    }
    case 9: {
      const b1 = getRandomInt(12, 18);
      const b2 = getRandomInt(5, 9);
      const diff = b1 - b2;
      return {
        q: `동화책은 바둑돌 ${b1}개, 공책은 바둑돌 ${b2}개와 무게가 같습니다.\n두 물건의 무게 차는 얼마일까요?`,
        ans: `${diff}`,
        type: 'target',
        format: 'text',
        desc: '임의 단위 바둑돌 차이 비교',
        answerTemplate: { prefix: '바둑돌', slots: [{ unit: '개', answer: `${diff}` }] },
        acceptedAnswers: [`${diff}`, `${diff}개`]
      };
    }
    case 10: {
      return {
        q: `물건의 무게를 비교할 때 사용하는 단위는 크기가 어때야 할까요?`,
        ans: '같은 단위',
        type: 'target',
        format: 'text',
        desc: '단위의 통일성 개념',
        choiceItems: ['같은 단위', '다른 단위'],
        acceptedAnswers: ['같은 단위', '같은']
      };
    }
    default:
      return generateLevel1Question(7);
  }
}

// 2단계: 무게의 단위 (kg, g, t 읽기, 쓰기, 변환)
export function generateLevel2Question(qIndex: number): RawCapacityWeightQuestion {
  switch (qIndex) {
    case 7: {
      const kg = getRandomInt(2, 8);
      const g = kg * 1000;
      return {
        q: `${kg} kg을 g으로 나타내세요.\n${kg} kg =`,
        ans: `${g}`,
        type: 'target',
        format: 'text',
        desc: 'kg을 g으로 변환',
        answerTemplate: { slots: [{ unit: 'g', answer: `${g}` }] },
        acceptedAnswers: [`${g}`, `${g}g`]
      };
    }
    case 8: {
      const t = getRandomInt(2, 6);
      const kg = t * 1000;
      return {
        q: `${t} t을 kg으로 나타내세요.\n${t} t =`,
        ans: `${kg}`,
        type: 'target',
        format: 'text',
        desc: 't을 kg으로 변환',
        answerTemplate: { slots: [{ unit: 'kg', answer: `${kg}` }] },
        acceptedAnswers: [`${kg}`, `${kg}kg`]
      };
    }
    case 9: {
      const kg = getRandomInt(1, 5);
      const g = getRandomInt(105, 950);
      const totalG = kg * 1000 + g;
      return {
        q: `${kg} kg ${g} g을 g으로 나타내세요.\n${kg} kg ${g} g =`,
        ans: `${totalG}`,
        type: 'target',
        format: 'text',
        desc: '복합 단위(kg g)를 g으로 변환',
        answerTemplate: { slots: [{ unit: 'g', answer: `${totalG}` }] },
        acceptedAnswers: [`${totalG}`, `${totalG}g`]
      };
    }
    case 10: {
      const kg = getRandomInt(1, 4);
      const g = getRandomInt(105, 950);
      const totalG = kg * 1000 + g;
      const ansStr = `${kg} kg ${g} g`;
      return {
        q: `${totalG} g을 kg과 g으로 나타내세요.\n${totalG} g =`,
        ans: ansStr,
        type: 'target',
        format: 'text',
        desc: 'g을 복합 단위(kg g)로 변환',
        answerTemplate: {
          slots: [
            { unit: 'kg', answer: `${kg}` },
            { unit: 'g', answer: `${g}` }
          ]
        },
        acceptedAnswers: [ansStr, `${kg}, ${g}`, `${kg},${g}`, `${kg}kg ${g}g`]
      };
    }
    default:
      return generateLevel2Question(7);
  }
}

// 3단계: 무게 어림하기 ('약' 표현, 알맞은 단위 고르기)
export function generateLevel3Question(qIndex: number): RawCapacityWeightQuestion {
  switch (qIndex) {
    case 7: {
      const item = pickRandom([
        { name: '수박', val: 3, unit: 'kg' },
        { name: '사과 1개', val: 250, unit: 'g' },
        { name: '수학책', val: 350, unit: 'g' },
        { name: '가방', val: 2, unit: 'kg' }
      ]);
      return {
        q: `무게를 어림할 때 숫자 앞에 붙이는 말에 ○표 하세요.\n${item.name} 무게 : (   ) ${item.val} ${item.unit}`,
        ans: '약',
        type: 'target',
        format: 'text',
        desc: "어림 표현 '약'",
        choiceItems: ['약', '꼭', '모두'],
        acceptedAnswers: ['약']
      };
    }
    case 8: {
      const item = pickRandom([
        { name: '지우개 1개', val: 20, unit: 'g' },
        { name: '가방 1개', val: 2, unit: 'kg' },
        { name: '달걀 1개', val: 60, unit: 'g' },
        { name: '쌀 한 포대', val: 20, unit: 'kg' }
      ]);
      return {
        q: `알맞은 무게의 단위에 ○표 하세요.\n${item.name} : 약 ${item.val} (   )`,
        ans: item.unit,
        type: 'target',
        format: 'text',
        desc: '알맞은 단위(g/kg) 선택',
        choiceItems: ['g', 'kg', 't'],
        acceptedAnswers: [item.unit]
      };
    }
    case 9: {
      const item = pickRandom([
        { name: '대형 트럭', val: 5 },
        { name: '코끼리', val: 4 },
        { name: '범고래', val: 3 },
        { name: '비행기', val: 50 }
      ]);
      return {
        q: `알맞은 무게의 단위에 ○표 하세요.\n${item.name} : 약 ${item.val} (   )`,
        ans: 't',
        type: 'target',
        format: 'text',
        desc: '대형 물체 단위(t) 선택',
        choiceItems: ['g', 'kg', 't'],
        acceptedAnswers: ['t', '톤']
      };
    }
    case 10: {
      const quiz = pickRandom([
        { item: '귤 1개', options: ['약 80 g', '약 80 kg'], ans: '약 80 g' },
        { item: '승용차 1대', options: ['약 1500 g', '약 1500 kg'], ans: '약 1500 kg' },
        { item: '휴대폰 1개', options: ['약 200 g', '약 200 kg'], ans: '약 200 g' }
      ]);
      return {
        q: `${quiz.item}의 알맞은 무게에 ○표 하세요.`,
        ans: quiz.ans,
        type: 'target',
        format: 'text',
        desc: '실생활 무게 직관 어림',
        choiceItems: [quiz.options[0], quiz.options[1]],
        acceptedAnswers: [quiz.ans]
      };
    }
    default:
      return generateLevel3Question(7);
  }
}

// 4단계: 무게의 덧셈과 뺄셈
// [요구사항 5] 7번, 8번 문항은 세로셈
// [요구사항 3] 백의 자리에서 단위 받아올림/내림이 없어야 함 (g1+g2 < 1000, g1 >= g2)
export function generateLevel4Question(qIndex: number): RawCapacityWeightQuestion {
  switch (qIndex) {
    case 7: {
      // 7번: 세로셈 - kg 단위 덧셈
      const kg1 = getRandomInt(2, 5);
      const kg2 = getRandomInt(1, 4);
      const sumKg = kg1 + kg2;
      return {
        q: `${kg1} kg + ${kg2} kg`,
        ans: `${sumKg}`,
        type: 'target',
        format: 'vertical',
        num1: kg1,
        num2: kg2,
        op: '+',
        unitStr: 'kg',
        desc: '무게 단위 덧셈 세로셈(kg)',
        acceptedAnswers: [`${sumKg}`, `${sumKg}kg`, `${sumKg} kg`]
      };
    }
    case 8: {
      // 8번: 세로셈 - g 단위 뺄셈
      const g1 = getRandomInt(500, 850);
      const g2 = getRandomInt(100, 400);
      const diffG = g1 - g2;
      return {
        q: `${g1} g − ${g2} g`,
        ans: `${diffG}`,
        type: 'target',
        format: 'vertical',
        num1: g1,
        num2: g2,
        op: '-',
        unitStr: 'g',
        desc: '무게 단위 뺄셈 세로셈(g)',
        acceptedAnswers: [`${diffG}`, `${diffG}g`, `${diffG} g`]
      };
    }
    case 9: {
      // 9번: 가로셈 - 복합 단위 덧셈 (백의 자리에서 kg으로 받아올림 없음!)
      const kg1 = getRandomInt(1, 4);
      const g1 = getRandomInt(120, 450);
      const kg2 = getRandomInt(1, 3);
      const g2 = getRandomInt(110, 950 - g1); // g1 + g2 < 1000
      const totalG = g1 + g2;
      const resKg = kg1 + kg2;
      const ansStr = `${resKg} kg ${totalG} g`;
      return {
        q: `${kg1} kg ${g1} g + ${kg2} kg ${g2} g = `,
        ans: ansStr,
        type: 'target',
        format: 'horizontal',
        desc: '무게 복합 단위 덧셈(받아올림 없음)',
        acceptedAnswers: [ansStr, `${resKg}kg ${totalG}g`, `${resKg}kg${totalG}g`, `${resKg}, ${totalG}`]
      };
    }
    case 10: {
      // 10번: 가로셈 - 복합 단위 뺄셈 (백의 자리에서 kg으로부터 받아내림 없음!)
      const kg1 = getRandomInt(3, 6);
      const g1 = getRandomInt(480, 850);
      const kg2 = getRandomInt(1, kg1 - 1);
      const g2 = getRandomInt(100, g1 - 30); // g1 >= g2
      const diffG = g1 - g2;
      const resKg = kg1 - kg2;
      const ansStr = `${resKg} kg ${diffG} g`;
      return {
        q: `${kg1} kg ${g1} g − ${kg2} kg ${g2} g = `,
        ans: ansStr,
        type: 'target',
        format: 'horizontal',
        desc: '무게 복합 단위 뺄셈(받아내림 없음)',
        acceptedAnswers: [ansStr, `${resKg}kg ${diffG}g`, `${resKg}kg${diffG}g`, `${resKg}, ${diffG}`]
      };
    }
    default:
      return generateLevel4Question(7);
  }
}

// 5단계: 들이를 비교해 볼까요 (임의 단위 비교)
export function generateLevel5Question(qIndex: number): RawCapacityWeightQuestion {
  switch (qIndex) {
    case 7: {
      const container = pickRandom([
        { c1: '주전자', c2: '물병', n1: 8, n2: 3 },
        { c1: '냄비', c2: '머그컵', n1: 9, n2: 2 },
        { c1: '수조', c2: '바가지', n1: 12, n2: 4 }
      ]);
      const choices = Math.random() < 0.5
        ? [container.c1, container.c2]
        : [container.c2, container.c1];
      return {
        q: `${container.c1}에는 물이 ${container.n1}컵, ${container.c2}에는 물이 ${container.n2}컵 들어갔습니다.\n들이가 더 많은 것에 ○표 하세요.`,
        ans: container.c1,
        type: 'target',
        format: 'text',
        desc: '임의 단위 들이 직접 비교',
        choiceItems: choices,
        acceptedAnswers: [container.c1]
      };
    }
    case 8: {
      return {
        q: `그릇에 가득 담을 수 있는 양을 무엇이라고 할까요?`,
        ans: '들이',
        type: 'target',
        format: 'text',
        desc: '들이의 개념 정의',
        choiceItems: ['들이', '무게', '길이'],
        acceptedAnswers: ['들이']
      };
    }
    case 9: {
      const c1 = getRandomInt(11, 16);
      const c2 = getRandomInt(4, 9);
      const diff = c1 - c2;
      return {
        q: `주스병의 들이는 종이컵 ${c1}컵, 보온병의 들이는 종이컵 ${c2}컵입니다.\n두 그릇의 들이 차는 얼마일까요?`,
        ans: `${diff}`,
        type: 'target',
        format: 'text',
        desc: '들이 임의 단위 차이 계산',
        answerTemplate: { slots: [{ unit: '컵', answer: `${diff}` }] },
        acceptedAnswers: [`${diff}`, `${diff}컵`]
      };
    }
    case 10: {
      return {
        q: `두 그릇의 들이를 비교할 때 어떤 컵을 사용해야 할까요?`,
        ans: '같은 컵',
        type: 'target',
        format: 'text',
        desc: '들이 표준 단위/통일 단위 필요성',
        choiceItems: ['같은 컵', '다른 컵'],
        acceptedAnswers: ['같은 컵', '같은']
      };
    }
    default:
      return generateLevel5Question(7);
  }
}

// 6단계: 들이의 단위 (L, mL 읽기, 쓰기, 변환)
export function generateLevel6Question(qIndex: number): RawCapacityWeightQuestion {
  switch (qIndex) {
    case 7: {
      const l = getRandomInt(2, 7);
      const ml = l * 1000;
      return {
        q: `${l} L를 mL로 나타내세요.\n${l} L =`,
        ans: `${ml}`,
        type: 'target',
        format: 'text',
        desc: 'L를 mL로 변환',
        answerTemplate: { slots: [{ unit: 'mL', answer: `${ml}` }] },
        acceptedAnswers: [`${ml}`, `${ml}mL`, `${ml}ml`]
      };
    }
    case 8: {
      const l = getRandomInt(1, 4);
      const ml = getRandomInt(105, 950);
      const totalMl = l * 1000 + ml;
      return {
        q: `${l} L ${ml} mL를 mL로 나타내세요.\n${l} L ${ml} mL =`,
        ans: `${totalMl}`,
        type: 'target',
        format: 'text',
        desc: '복합 단위(L mL)를 mL로 변환',
        answerTemplate: { slots: [{ unit: 'mL', answer: `${totalMl}` }] },
        acceptedAnswers: [`${totalMl}`, `${totalMl}mL`, `${totalMl}ml`]
      };
    }
    case 9: {
      const l = getRandomInt(1, 5);
      const ml = getRandomInt(105, 950);
      const totalMl = l * 1000 + ml;
      const ansStr = `${l} L ${ml} mL`;
      return {
        q: `${totalMl} mL를 L와 mL로 나타내세요.\n${totalMl} mL =`,
        ans: ansStr,
        type: 'target',
        format: 'text',
        desc: 'mL를 복합 단위(L mL)로 변환',
        answerTemplate: {
          slots: [
            { unit: 'L', answer: `${l}` },
            { unit: 'mL', answer: `${ml}` }
          ]
        },
        acceptedAnswers: [ansStr, `${l}, ${ml}`, `${l},${ml}`, `${l}L ${ml}mL`, `${l}L${ml}mL`]
      };
    }
    case 10: {
      const l = getRandomInt(2, 5);
      const ml = getRandomInt(2, 8) * 100;
      return {
        q: `들이를 기호(L, mL)로 나타내세요.\n${l} 리터 ${ml} 밀리리터 =`,
        ans: `${l} L ${ml} mL`,
        type: 'target',
        format: 'text',
        desc: '들이 기호 쓰기',
        answerTemplate: {
          slots: [
            { unit: 'L', answer: `${l}` },
            { unit: 'mL', answer: `${ml}` }
          ]
        },
        acceptedAnswers: [`${l} L ${ml} mL`, `${l}L ${ml}mL`, `${l}L${ml}mL`, `${l}, ${ml}`]
      };
    }
    default:
      return generateLevel6Question(7);
  }
}

// 7단계: 들이 어림하기 (알맞은 단위 고르기, 눈금 읽기)
export function generateLevel7Question(qIndex: number): RawCapacityWeightQuestion {
  switch (qIndex) {
    case 7: {
      const item = pickRandom([
        { name: '우유갑 1개', val: 200 },
        { name: '양치 컵 1개', val: 350 },
        { name: '숟가락 1술', val: 10 },
        { name: '종이컵 1컵', val: 180 }
      ]);
      return {
        q: `알맞은 들이의 단위에 ○표 하세요.\n${item.name} : 약 ${item.val} (   )`,
        ans: 'mL',
        type: 'target',
        format: 'text',
        desc: '알맞은 단위(mL) 선택',
        choiceItems: ['L', 'mL'],
        acceptedAnswers: ['mL', 'ml']
      };
    }
    case 8: {
      const item = pickRandom([
        { name: '큰 생수통', val: 2 },
        { name: '샴푸 통', val: 1 },
        { name: '욕조의 물', val: 200 },
        { name: '큰 냄비', val: 4 }
      ]);
      return {
        q: `알맞은 들이의 단위에 ○표 하세요.\n${item.name} : 약 ${item.val} (   )`,
        ans: 'L',
        type: 'target',
        format: 'text',
        desc: '알맞은 단위(L) 선택',
        choiceItems: ['L', 'mL'],
        acceptedAnswers: ['L', 'l']
      };
    }
    case 9: {
      const quiz = pickRandom([
        { item: '주스 1컵', options: ['약 200 mL', '약 20 L'], ans: '약 200 mL' },
        { item: '세탁기 물통', options: ['약 50 mL', '약 50 L'], ans: '약 50 L' },
        { item: '숟가락 1술', options: ['약 5 mL', '약 5 L'], ans: '약 5 mL' }
      ]);
      return {
        q: `${quiz.item}의 알맞은 들이에 ○표 하세요.`,
        ans: quiz.ans,
        type: 'target',
        format: 'text',
        desc: '실생활 들이 직관 어림',
        choiceItems: [quiz.options[0], quiz.options[1]],
        acceptedAnswers: [quiz.ans]
      };
    }
    case 10: {
      const l = getRandomInt(1, 2);
      const ml = getRandomInt(2, 8) * 100;
      return {
        q: `비커의 눈금을 보고 들이를 나타내세요.`,
        ans: `${l} L ${ml} mL`,
        type: 'target',
        format: 'text',
        desc: '들이 눈금 읽기',
        answerTemplate: {
          slots: [
            { unit: 'L', answer: `${l}` },
            { unit: 'mL', answer: `${ml}` }
          ]
        },
        acceptedAnswers: [`${l} L ${ml} mL`, `${l}L ${ml}mL`, `${l}L${ml}mL`, `${l}, ${ml}`, `${l},${ml}`],
        mathVisual: { kind: 'beaker', liters: l, ml, maxLiters: l + 1 }
      };
    }
    default:
      return generateLevel7Question(7);
  }
}

// 8단계: 들이의 덧셈과 뺄셈
// [요구사항 4] 1~3번 문항은 세로셈 (generatePrerequisiteQuestions(8)에서 처리)
// [요구사항 5] 7번, 8번 문항은 세로셈
// [요구사항 3] 백의 자리에서 단위 받아올림/내림이 없어야 함 (ml1+ml2 < 1000, ml1 >= ml2)
export function generateLevel8Question(qIndex: number): RawCapacityWeightQuestion {
  switch (qIndex) {
    case 7: {
      // 7번: 세로셈 - L 단위 덧셈
      const l1 = getRandomInt(2, 6);
      const l2 = getRandomInt(1, 4);
      const sumL = l1 + l2;
      return {
        q: `${l1} L + ${l2} L`,
        ans: `${sumL}`,
        type: 'target',
        format: 'vertical',
        num1: l1,
        num2: l2,
        op: '+',
        unitStr: 'L',
        desc: '들이 단위 덧셈 세로셈(L)',
        acceptedAnswers: [`${sumL}`, `${sumL}L`, `${sumL} L`]
      };
    }
    case 8: {
      // 8번: 세로셈 - mL 단위 뺄셈
      const ml1 = getRandomInt(500, 900);
      const ml2 = getRandomInt(100, 400);
      const diffMl = ml1 - ml2;
      return {
        q: `${ml1} mL − ${ml2} mL`,
        ans: `${diffMl}`,
        type: 'target',
        format: 'vertical',
        num1: ml1,
        num2: ml2,
        op: '-',
        unitStr: 'mL',
        desc: '들이 단위 뺄셈 세로셈(mL)',
        acceptedAnswers: [`${diffMl}`, `${diffMl}mL`, `${diffMl} mL`]
      };
    }
    case 9: {
      // 9번: 가로셈 - 복합 단위 덧셈 (백의 자리에서 L로 받아올림 없음!)
      const l1 = getRandomInt(1, 4);
      const ml1 = getRandomInt(120, 450);
      const l2 = getRandomInt(1, 3);
      const ml2 = getRandomInt(110, 950 - ml1); // ml1 + ml2 < 1000
      const totalMl = ml1 + ml2;
      const resL = l1 + l2;
      const ansStr = `${resL} L ${totalMl} mL`;
      return {
        q: `${l1} L ${ml1} mL + ${l2} L ${ml2} mL = `,
        ans: ansStr,
        type: 'target',
        format: 'horizontal',
        desc: '들이 복합 단위 덧셈(받아올림 없음)',
        acceptedAnswers: [ansStr, `${resL}L ${totalMl}mL`, `${resL}L${totalMl}mL`, `${resL}, ${totalMl}`]
      };
    }
    case 10: {
      // 10번: 가로셈 - 복합 단위 뺄셈 (백의 자리에서 L로부터 받아내림 없음!)
      const l1 = getRandomInt(3, 6);
      const ml1 = getRandomInt(480, 850);
      const l2 = getRandomInt(1, l1 - 1);
      const ml2 = getRandomInt(100, ml1 - 30); // ml1 >= ml2
      const diffTotalMl = ml1 - ml2;
      const resL = l1 - l2;
      const ansStr = `${resL} L ${diffTotalMl} mL`;
      return {
        q: `${l1} L ${ml1} mL − ${l2} L ${ml2} mL = `,
        ans: ansStr,
        type: 'target',
        format: 'horizontal',
        desc: '들이 복합 단위 뺄셈(받아내림 없음)',
        acceptedAnswers: [ansStr, `${resL}L ${diffTotalMl}mL`, `${resL}L${diffTotalMl}mL`, `${resL}, ${diffTotalMl}`]
      };
    }
    default:
      return generateLevel8Question(7);
  }
}

// 당일 세부 목표 분기 함수 (1~8단계)
export function generateTargetQuestion(levelId: number, qIndex: number): RawCapacityWeightQuestion {
  switch (levelId) {
    case 1:
      return generateLevel1Question(qIndex);
    case 2:
      return generateLevel2Question(qIndex);
    case 3:
      return generateLevel3Question(qIndex);
    case 4:
      return generateLevel4Question(qIndex);
    case 5:
      return generateLevel5Question(qIndex);
    case 6:
      return generateLevel6Question(qIndex);
    case 7:
      return generateLevel7Question(qIndex);
    case 8:
      return generateLevel8Question(qIndex);
    default:
      return generateLevel1Question(qIndex);
  }
}

// --------------------------------------------------------------------------
// 들이와 무게 세로셈 생성 헬퍼 함수군
// [요구사항 3] 백의 자리에서 단위 받아올림/내림이 없음
// [요구사항 4] 9, 10, 12의 마지막 2문제는 <도전> (받아올림 덧셈 1개, 받아내림 뺄셈 1개)
// --------------------------------------------------------------------------

// 1. 무게 덧셈 (받아올림 없음) 세로셈
function genNoCarryWeightAdd(): RawCapacityWeightQuestion {
  const kg1 = getRandomInt(1, 4);
  const g1 = getRandomInt(100, 450);
  const kg2 = getRandomInt(1, 3);
  const g2 = getRandomInt(100, 950 - g1); // g1 + g2 < 1000!
  const totG = g1 + g2;
  const resKg = kg1 + kg2;
  const ansStr = `${resKg} kg ${totG} g`;
  return {
    q: `${kg1} kg ${g1} g + ${kg2} kg ${g2} g`,
    ans: ansStr,
    type: 'comprehensive',
    format: 'vertical',
    desc: '무게 덧셈 세로셈',
    compoundMath: {
      op: '+',
      unitMajor: 'kg',
      unitMinor: 'g',
      val1Major: kg1,
      val1Minor: g1,
      val2Major: kg2,
      val2Minor: g2,
      ansMajor: resKg,
      ansMinor: totG
    },
    acceptedAnswers: [ansStr, `${resKg}kg ${totG}g`, `${resKg}kg${totG}g`, `${resKg}, ${totG}`]
  };
}

// 2. 무게 뺄셈 (받아내림 없음) 세로셈
function genNoBorrowWeightSub(): RawCapacityWeightQuestion {
  const kg1 = getRandomInt(3, 7);
  const g1 = getRandomInt(450, 890);
  const kg2 = getRandomInt(1, kg1 - 1);
  const g2 = getRandomInt(100, g1 - 20); // g1 >= g2!
  const diffG = g1 - g2;
  const resKg = kg1 - kg2;
  const ansStr = diffG > 0 ? `${resKg} kg ${diffG} g` : `${resKg} kg`;
  return {
    q: `${kg1} kg ${g1} g − ${kg2} kg ${g2} g`,
    ans: ansStr,
    type: 'comprehensive',
    format: 'vertical',
    desc: '무게 뺄셈 세로셈',
    compoundMath: {
      op: '-',
      unitMajor: 'kg',
      unitMinor: 'g',
      val1Major: kg1,
      val1Minor: g1,
      val2Major: kg2,
      val2Minor: g2,
      ansMajor: resKg,
      ansMinor: diffG
    },
    acceptedAnswers: [ansStr, `${resKg}kg ${diffG}g`, `${resKg}kg${diffG}g`, `${resKg}, ${diffG}`]
  };
}

// 3. 무게 <도전> 받아올림 덧셈 세로셈
function genCarryWeightAdd(): RawCapacityWeightQuestion {
  const kg1 = getRandomInt(1, 4);
  const g1 = getRandomInt(550, 850);
  const kg2 = getRandomInt(1, 3);
  const g2 = getRandomInt(1000 - g1 + 50, 950); // g1 + g2 >= 1000!
  const totG = g1 + g2;
  const addKg = Math.floor(totG / 1000);
  const remG = totG % 1000;
  const resKg = kg1 + kg2 + addKg;
  const ansStr = remG > 0 ? `${resKg} kg ${remG} g` : `${resKg} kg`;
  return {
    q: `${kg1} kg ${g1} g + ${kg2} kg ${g2} g`,
    ans: ansStr,
    type: 'comprehensive',
    format: 'vertical',
    desc: '무게 덧셈(받아올림) 세로셈',
    isChallenge: true,
    compoundMath: {
      op: '+',
      unitMajor: 'kg',
      unitMinor: 'g',
      val1Major: kg1,
      val1Minor: g1,
      val2Major: kg2,
      val2Minor: g2,
      ansMajor: resKg,
      ansMinor: remG
    },
    acceptedAnswers: [ansStr, `${resKg}kg ${remG}g`, `${resKg}kg${remG}g`, `${resKg}, ${remG}`]
  };
}

// 4. 무게 <도전> 받아내림 뺄셈 세로셈
function genBorrowWeightSub(): RawCapacityWeightQuestion {
  const kg1 = getRandomInt(3, 7);
  const g1 = getRandomInt(100, 380);
  const kg2 = getRandomInt(1, kg1 - 2);
  const g2 = getRandomInt(520, 850); // g1 < g2 (1 kg = 1000 g 받아내림 필수!)
  const totMinG = kg1 * 1000 + g1;
  const totSubG = kg2 * 1000 + g2;
  const diffG = totMinG - totSubG;
  const resKg = Math.floor(diffG / 1000);
  const remG = diffG % 1000;
  const ansStr = remG > 0 ? `${resKg} kg ${remG} g` : `${resKg} kg`;
  return {
    q: `${kg1} kg ${g1} g − ${kg2} kg ${g2} g`,
    ans: ansStr,
    type: 'comprehensive',
    format: 'vertical',
    desc: '무게 뺄셈(받아내림) 세로셈',
    isChallenge: true,
    compoundMath: {
      op: '-',
      unitMajor: 'kg',
      unitMinor: 'g',
      val1Major: kg1,
      val1Minor: g1,
      val2Major: kg2,
      val2Minor: g2,
      ansMajor: resKg,
      ansMinor: remG
    },
    acceptedAnswers: [ansStr, `${resKg}kg ${remG}g`, `${resKg}kg${remG}g`, `${resKg}, ${remG}`]
  };
}

// 5. 들이 덧셈 (받아올림 없음) 세로셈
function genNoCarryCapacityAdd(): RawCapacityWeightQuestion {
  const l1 = getRandomInt(1, 4);
  const ml1 = getRandomInt(100, 450);
  const l2 = getRandomInt(1, 3);
  const ml2 = getRandomInt(100, 950 - ml1); // ml1 + ml2 < 1000!
  const totMl = ml1 + ml2;
  const resL = l1 + l2;
  const ansStr = `${resL} L ${totMl} mL`;
  return {
    q: `${l1} L ${ml1} mL + ${l2} L ${ml2} mL`,
    ans: ansStr,
    type: 'comprehensive',
    format: 'vertical',
    desc: '들이 덧셈 세로셈',
    compoundMath: {
      op: '+',
      unitMajor: 'L',
      unitMinor: 'mL',
      val1Major: l1,
      val1Minor: ml1,
      val2Major: l2,
      val2Minor: ml2,
      ansMajor: resL,
      ansMinor: totMl
    },
    acceptedAnswers: [ansStr, `${resL}L ${totMl}mL`, `${resL}L${totMl}mL`, `${resL}, ${totMl}`]
  };
}

// 6. 들이 뺄셈 (받아내림 없음) 세로셈
function genNoBorrowCapacitySub(): RawCapacityWeightQuestion {
  const l1 = getRandomInt(3, 7);
  const ml1 = getRandomInt(450, 890);
  const l2 = getRandomInt(1, l1 - 1);
  const ml2 = getRandomInt(100, ml1 - 20); // ml1 >= ml2!
  const diffMl = ml1 - ml2;
  const resL = l1 - l2;
  const ansStr = diffMl > 0 ? `${resL} L ${diffMl} mL` : `${resL} L`;
  return {
    q: `${l1} L ${ml1} mL − ${l2} L ${ml2} mL`,
    ans: ansStr,
    type: 'comprehensive',
    format: 'vertical',
    desc: '들이 뺄셈 세로셈',
    compoundMath: {
      op: '-',
      unitMajor: 'L',
      unitMinor: 'mL',
      val1Major: l1,
      val1Minor: ml1,
      val2Major: l2,
      val2Minor: ml2,
      ansMajor: resL,
      ansMinor: diffMl
    },
    acceptedAnswers: [ansStr, `${resL}L ${diffMl}mL`, `${resL}L${diffMl}mL`, `${resL}, ${diffMl}`]
  };
}

// 7. 들이 <도전> 받아올림 덧셈 세로셈
function genCarryCapacityAdd(): RawCapacityWeightQuestion {
  const l1 = getRandomInt(1, 4);
  const ml1 = getRandomInt(550, 850);
  const l2 = getRandomInt(1, 3);
  const ml2 = getRandomInt(1000 - ml1 + 50, 950); // ml1 + ml2 >= 1000!
  const totMl = ml1 + ml2;
  const addL = Math.floor(totMl / 1000);
  const remMl = totMl % 1000;
  const resL = l1 + l2 + addL;
  const ansStr = remMl > 0 ? `${resL} L ${remMl} mL` : `${resL} L`;
  return {
    q: `${l1} L ${ml1} mL + ${l2} L ${ml2} mL`,
    ans: ansStr,
    type: 'comprehensive',
    format: 'vertical',
    desc: '들이 덧셈(받아올림) 세로셈',
    isChallenge: true,
    compoundMath: {
      op: '+',
      unitMajor: 'L',
      unitMinor: 'mL',
      val1Major: l1,
      val1Minor: ml1,
      val2Major: l2,
      val2Minor: ml2,
      ansMajor: resL,
      ansMinor: remMl
    },
    acceptedAnswers: [ansStr, `${resL}L ${remMl}mL`, `${resL}L${remMl}mL`, `${resL}, ${remMl}`]
  };
}

// 8. 들이 <도전> 받아내림 뺄셈 세로셈
function genBorrowCapacitySub(): RawCapacityWeightQuestion {
  const l1 = getRandomInt(3, 7);
  const ml1 = getRandomInt(100, 380);
  const l2 = getRandomInt(1, l1 - 2);
  const ml2 = getRandomInt(520, 850); // ml1 < ml2 (1 L = 1000 mL 받아내림 필수!)
  const totMinMl = l1 * 1000 + ml1;
  const totSubMl = l2 * 1000 + ml2;
  const diffMl = totMinMl - totSubMl;
  const resL = Math.floor(diffMl / 1000);
  const remMl = diffMl % 1000;
  const ansStr = remMl > 0 ? `${resL} L ${remMl} mL` : `${resL} L`;
  return {
    q: `${l1} L ${ml1} mL − ${l2} L ${ml2} mL`,
    ans: ansStr,
    type: 'comprehensive',
    format: 'vertical',
    desc: '들이 뺄셈(받아내림) 세로셈',
    isChallenge: true,
    compoundMath: {
      op: '-',
      unitMajor: 'L',
      unitMinor: 'mL',
      val1Major: l1,
      val1Minor: ml1,
      val2Major: l2,
      val2Minor: ml2,
      ansMajor: resL,
      ansMinor: remMl
    },
    acceptedAnswers: [ansStr, `${resL}L ${remMl}mL`, `${resL}L${remMl}mL`, `${resL}, ${remMl}`]
  };
}

// 9. 단위 변환 문항 생성기 (11단계 및 12단계 종합·방학연산 공용 - 말 없이 순수 등식 + □ 형식, 단원 전 단위 혼합)
function pickMinorUnitValue(): number {
  const roll = Math.random();
  if (roll < 0.35) return getRandomInt(1, 9) * 100; // 예: 300, 500, 800
  if (roll < 0.85) return getRandomInt(11, 98) * 10; // 예: 250, 480, 720
  return getRandomInt(15, 95); // 2자리 작은 단위 포함(예: 50, 85)
}

function genConversionQuestion(typeIdx: number): RawCapacityWeightQuestion {
  switch (typeIdx % 9) {
    case 0: {
      // t kg → kg (예: 1t 300kg = □kg)
      const t = getRandomInt(1, 5);
      const kg = pickMinorUnitValue();
      const totKg = t * 1000 + kg;
      return {
        q: `${t}t ${kg}kg = □kg`,
        ans: `${totKg}kg`,
        type: 'comprehensive',
        format: 'text',
        desc: '단위 변환(t kg → kg)',
        answerTemplate: { slots: [{ unit: 'kg', answer: `${totKg}` }] },
        acceptedAnswers: [`${totKg}`, `${totKg}kg`, `${totKg} kg`]
      };
    }
    case 1: {
      // kg → t kg (예: 2300kg = □t □kg)
      const t = getRandomInt(1, 5);
      const kg = pickMinorUnitValue();
      const totKg = t * 1000 + kg;
      const ansStr = `${t}t ${kg}kg`;
      return {
        q: `${totKg}kg = □t □kg`,
        ans: ansStr,
        type: 'comprehensive',
        format: 'text',
        desc: '단위 변환(kg → t kg)',
        answerTemplate: {
          slots: [
            { unit: 't', answer: `${t}` },
            { unit: 'kg', answer: `${kg}` }
          ]
        },
        acceptedAnswers: [ansStr, `${t} t ${kg} kg`, `${t}, ${kg}`, `${t},${kg}`]
      };
    }
    case 2: {
      // kg g → g (예: 2kg 450g = □g)
      const kg = getRandomInt(1, 5);
      const g = pickMinorUnitValue();
      const totG = kg * 1000 + g;
      return {
        q: `${kg}kg ${g}g = □g`,
        ans: `${totG}g`,
        type: 'comprehensive',
        format: 'text',
        desc: '단위 변환(kg g → g)',
        answerTemplate: { slots: [{ unit: 'g', answer: `${totG}` }] },
        acceptedAnswers: [`${totG}`, `${totG}g`, `${totG} g`]
      };
    }
    case 3: {
      // g → kg g (예: 3450g = □kg □g)
      const kg = getRandomInt(1, 5);
      const g = pickMinorUnitValue();
      const totG = kg * 1000 + g;
      const ansStr = `${kg}kg ${g}g`;
      return {
        q: `${totG}g = □kg □g`,
        ans: ansStr,
        type: 'comprehensive',
        format: 'text',
        desc: '단위 변환(g → kg g)',
        answerTemplate: {
          slots: [
            { unit: 'kg', answer: `${kg}` },
            { unit: 'g', answer: `${g}` }
          ]
        },
        acceptedAnswers: [ansStr, `${kg} kg ${g} g`, `${kg}, ${g}`, `${kg},${g}`]
      };
    }
    case 4: {
      // L mL → mL (예: 2L 350mL = □mL)
      const l = getRandomInt(1, 5);
      const ml = pickMinorUnitValue();
      const totMl = l * 1000 + ml;
      return {
        q: `${l}L ${ml}mL = □mL`,
        ans: `${totMl}mL`,
        type: 'comprehensive',
        format: 'text',
        desc: '단위 변환(L mL → mL)',
        answerTemplate: { slots: [{ unit: 'mL', answer: `${totMl}` }] },
        acceptedAnswers: [`${totMl}`, `${totMl}mL`, `${totMl} mL`, `${totMl}ml`]
      };
    }
    case 5: {
      // mL → L mL (예: 4250mL = □L □mL)
      const l = getRandomInt(1, 5);
      const ml = pickMinorUnitValue();
      const totMl = l * 1000 + ml;
      const ansStr = `${l}L ${ml}mL`;
      return {
        q: `${totMl}mL = □L □mL`,
        ans: ansStr,
        type: 'comprehensive',
        format: 'text',
        desc: '단위 변환(mL → L mL)',
        answerTemplate: {
          slots: [
            { unit: 'L', answer: `${l}` },
            { unit: 'mL', answer: `${ml}` }
          ]
        },
        acceptedAnswers: [ansStr, `${l} L ${ml} mL`, `${l}, ${ml}`, `${l},${ml}`]
      };
    }
    case 6: {
      // t ↔ kg (단일 단위: 4t = □kg 또는 4000kg = □t)
      const t = getRandomInt(2, 8);
      const kg = t * 1000;
      if (Math.random() < 0.5) {
        return {
          q: `${t}t = □kg`,
          ans: `${kg}kg`,
          type: 'comprehensive',
          format: 'text',
          desc: '단위 변환(t → kg)',
          answerTemplate: { slots: [{ unit: 'kg', answer: `${kg}` }] },
          acceptedAnswers: [`${kg}`, `${kg}kg`, `${kg} kg`]
        };
      }
      return {
        q: `${kg}kg = □t`,
        ans: `${t}t`,
        type: 'comprehensive',
        format: 'text',
        desc: '단위 변환(kg → t)',
        answerTemplate: { slots: [{ unit: 't', answer: `${t}` }] },
        acceptedAnswers: [`${t}`, `${t}t`, `${t} t`]
      };
    }
    case 7: {
      // kg ↔ g (단일 단위: 5kg = □g 또는 5000g = □kg)
      const kg = getRandomInt(2, 8);
      const g = kg * 1000;
      if (Math.random() < 0.5) {
        return {
          q: `${kg}kg = □g`,
          ans: `${g}g`,
          type: 'comprehensive',
          format: 'text',
          desc: '단위 변환(kg → g)',
          answerTemplate: { slots: [{ unit: 'g', answer: `${g}` }] },
          acceptedAnswers: [`${g}`, `${g}g`, `${g} g`]
        };
      }
      return {
        q: `${g}g = □kg`,
        ans: `${kg}kg`,
        type: 'comprehensive',
        format: 'text',
        desc: '단위 변환(g → kg)',
        answerTemplate: { slots: [{ unit: 'kg', answer: `${kg}` }] },
        acceptedAnswers: [`${kg}`, `${kg}kg`, `${kg} kg`]
      };
    }
    default: {
      // L ↔ mL (단일 단위: 3L = □mL 또는 3000mL = □L)
      const l = getRandomInt(2, 8);
      const ml = l * 1000;
      if (Math.random() < 0.5) {
        return {
          q: `${l}L = □mL`,
          ans: `${ml}mL`,
          type: 'comprehensive',
          format: 'text',
          desc: '단위 변환(L → mL)',
          answerTemplate: { slots: [{ unit: 'mL', answer: `${ml}` }] },
          acceptedAnswers: [`${ml}`, `${ml}mL`, `${ml} mL`, `${ml}ml`]
        };
      }
      return {
        q: `${ml}mL = □L`,
        ans: `${l}L`,
        type: 'comprehensive',
        format: 'text',
        desc: '단위 변환(mL → L)',
        answerTemplate: { slots: [{ unit: 'L', answer: `${l}` }] },
        acceptedAnswers: [`${l}`, `${l}L`, `${l} L`, `${l}l`]
      };
    }
  }
}

// --------------------------------------------------------------------------
// 들이·무게 종합 전용: 큰 단위(L, kg, t) 생략 또는 작은 단위(mL, g, kg) 2자리 특화 생성기
// --------------------------------------------------------------------------
function formatCompoundTerm(
  major: number,
  unitMajor: string,
  minor: number,
  unitMinor: string
): string {
  const parts: string[] = [];
  if (major > 0) parts.push(`${major} ${unitMajor}`);
  if (minor > 0 || parts.length === 0) parts.push(`${minor} ${unitMinor}`);
  return parts.join(' ');
}

function makeCompoundVerticalQuestion(params: {
  unitMajor: 'kg' | 't' | 'L';
  unitMinor: 'g' | 'kg' | 'mL';
  op: '+' | '-';
  mode: 'normal' | 'missingMajor' | 'twoDigitMinor';
  descPrefix: string;
}): RawCapacityWeightQuestion {
  const { unitMajor, unitMinor, op, mode, descPrefix } = params;

  let v1Major = 0;
  let v1Minor = 0;
  let v2Major = 0;
  let v2Minor = 0;

  if (op === '+') {
    if (mode === 'missingMajor') {
      // 한쪽 피연산자에 큰 단위(L, kg, t)가 없는 덧셈 (예: 2 L 350 mL + 420 mL 또는 340 kg + 2 t 510 kg)
      const firstMissing = Math.random() < 0.45;
      v1Major = firstMissing ? 0 : getRandomInt(1, 5);
      v2Major = firstMissing ? getRandomInt(1, 5) : 0;
      v1Minor = getRandomInt(120, 480);
      v2Minor = getRandomInt(120, 950 - v1Minor);
    } else if (mode === 'twoDigitMinor') {
      // 한쪽 피연산자의 작은 단위(mL, g, kg)가 2자리인 덧셈 (예: 2 L 45 mL + 1 L 320 mL)
      v1Major = getRandomInt(1, 4);
      v2Major = getRandomInt(1, 4);
      const firstTwoDigit = Math.random() < 0.5;
      if (firstTwoDigit) {
        v1Minor = getRandomInt(15, 95);
        v2Minor = getRandomInt(120, 850);
      } else {
        v1Minor = getRandomInt(120, 850);
        v2Minor = getRandomInt(15, 95);
      }
    } else {
      v1Major = getRandomInt(1, 4);
      v2Major = getRandomInt(1, 3);
      v1Minor = getRandomInt(100, 450);
      v2Minor = getRandomInt(100, 950 - v1Minor);
    }

    const ansMajor = v1Major + v2Major;
    const ansMinor = v1Minor + v2Minor;
    const ansStr = formatCompoundTerm(ansMajor, unitMajor, ansMinor, unitMinor);
    const leftTerm = formatCompoundTerm(v1Major, unitMajor, v1Minor, unitMinor);
    const rightTerm = formatCompoundTerm(v2Major, unitMajor, v2Minor, unitMinor);
    return {
      q: `${leftTerm} + ${rightTerm}`,
      ans: ansStr,
      type: 'comprehensive',
      format: 'vertical',
      desc: `${descPrefix} 덧셈 세로셈`,
      compoundMath: {
        op: '+',
        unitMajor,
        unitMinor,
        val1Major: v1Major,
        val1Minor: v1Minor,
        val2Major: v2Major,
        val2Minor: v2Minor,
        ansMajor,
        ansMinor,
      },
      acceptedAnswers: [
        ansStr,
        `${ansMajor}${unitMajor} ${ansMinor}${unitMinor}`,
        `${ansMajor}${unitMajor}${ansMinor}${unitMinor}`,
        `${ansMajor}, ${ansMinor}`,
      ],
    };
  }

  // 뺄셈 (받아내림 없이 자릿수·단위 정렬 집중)
  if (mode === 'missingMajor') {
    // 빼는 수에 큰 단위(L, kg, t)가 없는 뺄셈 (예: 4 L 780 mL − 350 mL, 5 t 840 kg − 410 kg)
    v1Major = getRandomInt(2, 7);
    v2Major = 0;
    v1Minor = getRandomInt(450, 890);
    v2Minor = getRandomInt(120, v1Minor - 30);
  } else if (mode === 'twoDigitMinor') {
    // 작은 단위(mL, g, kg)가 2자리인 뺄셈 (예: 4 L 380 mL − 1 L 65 mL, 5 t 490 kg − 2 t 75 kg)
    v1Major = getRandomInt(3, 7);
    v2Major = getRandomInt(1, v1Major - 1);
    v1Minor = getRandomInt(150, 890);
    v2Minor = getRandomInt(15, 95);
  } else {
    v1Major = getRandomInt(3, 7);
    v2Major = getRandomInt(1, v1Major - 1);
    v1Minor = getRandomInt(450, 890);
    v2Minor = getRandomInt(100, v1Minor - 20);
  }

  const ansMajor = v1Major - v2Major;
  const ansMinor = v1Minor - v2Minor;
  const ansStr = formatCompoundTerm(ansMajor, unitMajor, ansMinor, unitMinor);
  const leftTerm = formatCompoundTerm(v1Major, unitMajor, v1Minor, unitMinor);
  const rightTerm = formatCompoundTerm(v2Major, unitMajor, v2Minor, unitMinor);
  return {
    q: `${leftTerm} − ${rightTerm}`,
    ans: ansStr,
    type: 'comprehensive',
    format: 'vertical',
    desc: `${descPrefix} 뺄셈 세로셈`,
    compoundMath: {
      op: '-',
      unitMajor,
      unitMinor,
      val1Major: v1Major,
      val1Minor: v1Minor,
      val2Major: v2Major,
      val2Minor: v2Minor,
      ansMajor,
      ansMinor,
    },
    acceptedAnswers: [
      ansStr,
      `${ansMajor}${unitMajor} ${ansMinor}${unitMinor}`,
      `${ansMajor}${unitMajor}${ansMinor}${unitMinor}`,
      `${ansMajor}, ${ansMinor}`,
    ],
  };
}

// --------------------------------------------------------------------------
// 9~12단계 [종합 파이프라인]
// - 9단계(무게 종합)·10단계(들이 종합): 10문항 2×5 세로셈, 한 페이지당 2문항은
//   의도적으로 큰 단위(L, kg, t) 생략 또는 작은 단위(mL, g, kg) 2자리 출제
// - 11단계(단위 변환)·12단계(5단원 종합): 9문항 3×3 그리드
// --------------------------------------------------------------------------
export function generateComprehensiveQuestions(levelId: number): RawCapacityWeightQuestion[] {
  const list: RawCapacityWeightQuestion[] = [];
  const seen = new Set<string>();

  const pushUnique = (genFn: () => RawCapacityWeightQuestion) => {
    let candidate = genFn();
    for (let att = 0; att < 30 && seen.has(candidate.q); att++) {
      candidate = genFn();
    }
    seen.add(candidate.q);
    list.push(candidate);
  };

  if (levelId === 9) {
    // 9단계: 무게 덧셈과 뺄셈 종합 (10문항 세로셈 · kg/g + t/kg 혼합)
    // 한 페이지당 2문항(3번, 6번)은 의도적으로 큰 단위 생략 또는 작은 단위 2자리 출제
    const firstSpecialMode: 'missingMajor' | 'twoDigitMinor' =
      Math.random() < 0.5 ? 'missingMajor' : 'twoDigitMinor';
    const secondSpecialMode: 'missingMajor' | 'twoDigitMinor' =
      firstSpecialMode === 'missingMajor' ? 'twoDigitMinor' : 'missingMajor';

    // 1~2번: 기본 kg g 덧셈·뺄셈 (1번 예시풀이 대표 문항)
    pushUnique(genNoCarryWeightAdd);
    pushUnique(genNoBorrowWeightSub);
    // 3번 [자릿수·단위 주의 #1]: kg g (kg 없거나 g 2자리)
    pushUnique(() =>
      makeCompoundVerticalQuestion({
        unitMajor: 'kg',
        unitMinor: 'g',
        op: Math.random() < 0.5 ? '+' : '-',
        mode: firstSpecialMode,
        descPrefix: '무게',
      })
    );
    // 4번: 기본 t kg 덧셈
    pushUnique(() =>
      makeCompoundVerticalQuestion({
        unitMajor: 't',
        unitMinor: 'kg',
        op: '+',
        mode: 'normal',
        descPrefix: '무게(t·kg)',
      })
    );
    // 5번: 기본 kg g 덧셈
    pushUnique(genNoCarryWeightAdd);
    // 6번 [자릿수·단위 주의 #2]: t kg (t 없거나 kg 2자리)
    pushUnique(() =>
      makeCompoundVerticalQuestion({
        unitMajor: 't',
        unitMinor: 'kg',
        op: Math.random() < 0.5 ? '+' : '-',
        mode: secondSpecialMode,
        descPrefix: '무게(t·kg)',
      })
    );
    // 7번: 기본 t kg 뺄셈
    pushUnique(() =>
      makeCompoundVerticalQuestion({
        unitMajor: 't',
        unitMinor: 'kg',
        op: '-',
        mode: 'normal',
        descPrefix: '무게(t·kg)',
      })
    );
    // 8번: 기본 kg g 뺄셈
    pushUnique(genNoBorrowWeightSub);
    // 9번: <도전> 받아올림 덧셈 세로셈
    pushUnique(genCarryWeightAdd);
    // 10번: <도전> 받아내림 뺄셈 세로셈
    pushUnique(genBorrowWeightSub);
  } else if (levelId === 10) {
    // 10단계: 들이 덧셈과 뺄셈 종합 (10문항 세로셈 · L/mL)
    // 한 페이지당 2문항(3번: L 없음, 6번: mL 2자리)을 의도적으로 배치
    pushUnique(genNoCarryCapacityAdd);
    pushUnique(genNoBorrowCapacitySub);
    // 3번 [자릿수·단위 주의 #1]: L에 숫자가 없는 덧셈/뺄셈
    pushUnique(() =>
      makeCompoundVerticalQuestion({
        unitMajor: 'L',
        unitMinor: 'mL',
        op: Math.random() < 0.5 ? '+' : '-',
        mode: 'missingMajor',
        descPrefix: '들이',
      })
    );
    pushUnique(genNoBorrowCapacitySub);
    pushUnique(genNoCarryCapacityAdd);
    // 6번 [자릿수·단위 주의 #2]: mL가 2자리인 덧셈/뺄셈
    pushUnique(() =>
      makeCompoundVerticalQuestion({
        unitMajor: 'L',
        unitMinor: 'mL',
        op: Math.random() < 0.5 ? '+' : '-',
        mode: 'twoDigitMinor',
        descPrefix: '들이',
      })
    );
    pushUnique(genNoBorrowCapacitySub);
    pushUnique(genNoCarryCapacityAdd);
    // 9번: <도전> 받아올림 덧셈 세로셈
    pushUnique(genCarryCapacityAdd);
    // 10번: <도전> 받아내림 뺄셈 세로셈
    pushUnique(genBorrowCapacitySub);
  } else if (levelId === 11) {
    // 11단계: 들이와 무게 단위 변환 종합 (9문항 3×3 · t/kg, kg/g, L/mL 전 단위 혼합)
    const firstType = pickRandom([0, 1, 2, 3]);
    const restTypes = [0, 1, 2, 3, 4, 5, 6, 7, 8]
      .filter(t => t !== firstType)
      .sort(() => Math.random() - 0.5);
    const orderedTypes = [firstType, ...restTypes];
    for (const typeIdx of orderedTypes) {
      pushUnique(() => genConversionQuestion(typeIdx));
    }
  } else {
    // 12단계: 5단원 들이와 무게 종합 (9문항 3×3)
    const capSpecialMode: 'missingMajor' | 'twoDigitMinor' =
      Math.random() < 0.5 ? 'missingMajor' : 'twoDigitMinor';
    const wtSpecialMode: 'missingMajor' | 'twoDigitMinor' =
      capSpecialMode === 'missingMajor' ? 'twoDigitMinor' : 'missingMajor';

    // 1번: 무게 덧셈 (기본 세로셈)
    pushUnique(genNoCarryWeightAdd);
    // 2번: 무게 뺄셈/덧셈 (t·kg 또는 kg·g 자릿수·단위 주의 1문항)
    pushUnique(() =>
      Math.random() < 0.5
        ? makeCompoundVerticalQuestion({
            unitMajor: 't',
            unitMinor: 'kg',
            op: '-',
            mode: wtSpecialMode,
            descPrefix: '무게(t·kg)',
          })
        : makeCompoundVerticalQuestion({
            unitMajor: 'kg',
            unitMinor: 'g',
            op: '-',
            mode: wtSpecialMode,
            descPrefix: '무게',
          })
    );
    // 3번: 들이 덧셈 (기본 세로셈)
    pushUnique(genNoCarryCapacityAdd);
    // 4번: 들이 뺄셈/덧셈 (L 없음 또는 mL 2자리 자릿수·단위 주의 1문항)
    pushUnique(() =>
      makeCompoundVerticalQuestion({
        unitMajor: 'L',
        unitMinor: 'mL',
        op: '-',
        mode: capSpecialMode,
        descPrefix: '들이',
      })
    );
    // 5번: 무게 단위 변환 (t ↔ kg)
    pushUnique(() => genConversionQuestion(pickRandom([0, 1, 6])));
    // 6번: 무게 단위 변환 (kg ↔ g)
    pushUnique(() => genConversionQuestion(pickRandom([2, 3, 7])));
    // 7번: 들이 단위 변환 (L ↔ mL)
    pushUnique(() => genConversionQuestion(pickRandom([4, 5, 8])));
    // 8번: <도전> 받아올림 덧셈 세로셈 (무게/들이)
    pushUnique(() => (Math.random() < 0.5 ? genCarryWeightAdd() : genCarryCapacityAdd()));
    // 9번: <도전> 받아내림 뺄셈 세로셈 (무게/들이)
    pushUnique(() => (Math.random() < 0.5 ? genBorrowWeightSub() : genBorrowCapacitySub()));
  }

  return list;
}

// --------------------------------------------------------------------------
// 1~8단계 학습지 빌더 (10문항 파이프라인)
// --------------------------------------------------------------------------
export function createWorksheetByGoal(levelId: number): RawCapacityWeightQuestion[] {
  // 1~4번: 고정 선수 연산 (8단계는 1~3번 세로셈 반영)
  const prereq = generatePrerequisiteQuestions(levelId);

  // 5~6번: 누적 단위 복습
  const review = generateReviewQuestions(levelId);

  // 7~10번: 당일 세부 목표 문항
  const target = [7, 8, 9, 10].map(no => generateTargetQuestion(levelId, no));

  return [...prereq, ...review, ...target];
}

// --------------------------------------------------------------------------
// 5단원 문제 생성기 메인 엔트리 (generateUnit5Problems)
// --------------------------------------------------------------------------
export function generateUnit5Problems(targetId: string): Problem[] {
  const match = targetId.match(/unit5_step(\d+)/);
  const levelId = match ? parseInt(match[1], 10) : 1;
  const levelInfo = UNIT5_CAPACITY_WEIGHT_DATA.levels.find(l => l.id === levelId) || UNIT5_CAPACITY_WEIGHT_DATA.levels[0];

  // 9~12단계: 신규 종합 9문항 전용 파이프라인 (3×3 그리드)
  if (levelId >= 9) {
    const rawList = generateComprehensiveQuestions(levelId);
    return rawList.map((item, idx) => {
      const probNo = idx + 1;

      return {
        id: probNo,
        stage: 5,
        stageName: `[${levelInfo.name}]`,
        stageSubtitle: item.desc || levelInfo.sub,
        stageColor: 'amber',
        type: (item.format === 'text'
          ? 'text-quiz'
          : (item.op === '+' ? 'addition' : item.op === '-' ? 'subtraction' : 'addition')) as ProblemType,
        format: item.format || 'vertical',
        num1: item.num1,
        num2: item.num2,
        answer: typeof item.ans === 'number' ? item.ans : parseInt(String(item.ans), 10) || 0,
        displayStr: item.q,
        questionText: item.format === 'text' ? item.q : undefined,
        answerStr: String(item.ans),
        unitStr: item.unitStr,
        compoundMath: item.compoundMath,
        isChallenge: item.isChallenge,
        answerTemplate: item.answerTemplate,
        acceptedAnswers: item.acceptedAnswers || [String(item.ans)]
      };
    });
  }

  // 1~8단계: 10문항 누적 연산지 (2×5 그리드)
  const rawWorksheet = createWorksheetByGoal(levelId);

  return rawWorksheet.map((item, idx) => {
    const probNo = idx + 1;
    let stage: ProblemStage = 1;
    let stageName = '선수 연산';
    let stageSubtitle = item.desc || '1000 단위 연계 연산';
    let stageColor = 'blue';

    if (probNo >= 5 && probNo <= 6) {
      stage = 3;
      stageName = '누적 복습';
      stageSubtitle = levelId <= 4 ? '이전 학기 단위' : '무게 단위';
      stageColor = 'emerald';
    } else if (probNo >= 7) {
      stage = 5;
      stageName = '핵심 연산';
      stageSubtitle = item.desc || levelInfo.name;
      stageColor = 'amber';
    }

    const format = item.format || 'text';

    if (format === 'vertical') {
      return {
        id: probNo,
        stage,
        stageName,
        stageSubtitle,
        stageColor,
        type: (item.op === '+' ? 'addition' : item.op === '-' ? 'subtraction' : 'addition') as ProblemType,
        format: 'vertical',
        num1: item.num1,
        num2: item.num2,
        answer: typeof item.ans === 'number' ? item.ans : parseInt(String(item.ans), 10) || 0,
        displayStr: item.q,
        answerStr: String(item.ans),
        unitStr: item.unitStr,
        compoundMath: item.compoundMath,
        conversion: item.conversion,
        isChallenge: item.isChallenge,
        acceptedAnswers: item.acceptedAnswers || [String(item.ans)]
      };
    }

    if (format === 'horizontal') {
      return {
        id: probNo,
        stage,
        stageName,
        stageSubtitle,
        stageColor,
        type: (item.op === '+' ? 'addition' : item.op === '-' ? 'subtraction' : 'addition') as ProblemType,
        format: 'horizontal',
        num1: item.num1,
        num2: item.num2,
        answer: typeof item.ans === 'number' ? item.ans : undefined,
        horizontalExpr: item.q,
        displayStr: item.q,
        answerStr: String(item.ans),
        isChallenge: item.isChallenge,
        acceptedAnswers: item.acceptedAnswers || [String(item.ans)]
      };
    }

    // text-quiz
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
      isChallenge: item.isChallenge,
      acceptedAnswers: item.acceptedAnswers || [String(item.ans)],
      mathVisual: item.mathVisual,
      choiceItems: item.choiceItems,
      answerTemplate: item.answerTemplate,
    };
  });
}
