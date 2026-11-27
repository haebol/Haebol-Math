/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, DivisionStep, MathVisualSpec } from '../types/math';

/**
 * 3학년 2학기 3단원 「원」 4개 챕터 정의
 */
export const UNIT3_CHAPTERS: TargetAnalysis[] = [
  {
    id: 'unit3_ch1',
    unitId: 3,
    chapterNumber: 1,
    title: '지름과 원의 중심 알기',
    shortLabel: '지름과 원의 중심 알기',
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '원을 완전히 포개지도록 반으로 접어 생기는 선분인 지름과, 두 지름이 만나는 원의 중심을 이해합니다.',
    example: '지름, 원의 중심',
    prerequisiteDescription: '두 자리 덧셈·뺄셈과 3-2 1단원 곱셈, 2단원 나눗셈을 누적 복습합니다.',
    prerequisiteRule: {
      stage4Type: 'twodigit_borrow_with_rem',
      stage4Description: '두 자리 덧셈·뺄셈 및 3-2 곱셈·나눗셈 종합 복습',
      subtractionBorrowing: false,
    },
  },
  {
    id: 'unit3_ch2',
    unitId: 3,
    chapterNumber: 2,
    title: '반지름과 그 성질',
    shortLabel: '반지름과 그 성질',
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '원의 중심과 원 위의 한 점을 이은 선분인 반지름을 알고, 한 원에서 반지름과 지름의 개수를 파악합니다.',
    example: '반지름 (셀 수 없이 많다)',
    prerequisiteDescription: '두 자리 덧셈·뺄셈과 3-2 1단원 곱셈, 2단원 나눗셈을 누적 복습합니다.',
    prerequisiteRule: {
      stage4Type: 'twodigit_borrow_no_rem',
      stage4Description: '두 자리 덧셈·뺄셈 및 3-2 곱셈·나눗셈 종합 복습',
      subtractionBorrowing: true,
    },
  },
  {
    id: 'unit3_ch3',
    unitId: 3,
    chapterNumber: 3,
    title: '지름과 반지름의 관계',
    shortLabel: '지름과 반지름의 관계',
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '원 위의 두 점을 이은 선분 중 가장 긴 선분이 지름이며, 지름의 길이는 반지름의 2배임을 익힙니다.',
    example: '지름 = 반지름 × 2',
    prerequisiteDescription: '두 자리 덧셈·뺄셈과 3-2 1단원 곱셈, 2단원 나눗셈을 누적 복습합니다.',
    prerequisiteRule: {
      stage4Type: 'threedigit_with_rem',
      stage4Description: '두 자리 덧셈·뺄셈 및 3-2 곱셈·나눗셈 종합 복습',
      subtractionBorrowing: false,
    },
  },
  {
    id: 'unit3_ch4',
    unitId: 3,
    chapterNumber: 4,
    title: '원의 성질 종합 및 모양 규칙',
    shortLabel: '원의 성질 종합 및 모양 규칙',
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '반지름과 지름의 관계를 종합하고, 위치를 이동해도 같은 크기의 원은 반지름이 서로 같음을 탐구합니다.',
    example: '반지름 4cm ➔ 지름 8cm',
    prerequisiteDescription: '두 자리 덧셈·뺄셈과 3-2 1단원 곱셈, 2단원 나눗셈을 누적 복습합니다.',
    prerequisiteRule: {
      stage4Type: 'twodigit_no_borrow_no_rem',
      stage4Description: '두 자리 덧셈·뺄셈 및 3-2 곱셈·나눗셈 종합 복습',
      subtractionBorrowing: true,
    },
  },
  {
    id: 'unit3_ch5',
    unitId: 3,
    chapterNumber: 5,
    title: '[종합] 3단원 원 개념',
    shortLabel: '[종합] 3단원 원 개념',
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '원의 중심, 반지름, 지름의 뜻과 성질, 컴퍼스·정사각형·두 원 응용까지 9문항으로 집중 점검합니다.',
    example: '원 개념 종합 9문항',
    prerequisiteDescription: '두 자리 덧셈·뺄셈 및 2단원 나눗셈 복습 후 원 핵심 개념 총정리',
    prerequisiteRule: {
      stage4Type: 'unit3_ch5',
      stage4Description: '3단원 원 개념 종합',
      subtractionBorrowing: false,
    },
  },
  {
    id: 'unit3_ch6',
    unitId: 3,
    chapterNumber: 6,
    title: '[종합] 1·2·3단원 (곱셈·나눗셈·원)',
    shortLabel: '[종합] 1·2·3단원',
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: '1단원 곱셈(3문항) + 2단원 나눗셈(3문항) + 3단원 원(3문항) 총 9문항 3단 누적 총괄',
    example: '곱셈 3 · 나눗셈 3 · 원 3',
    prerequisiteDescription: '3-2 1~3단원(곱셈, 나눗셈, 원) 3단 누적 점검',
    prerequisiteRule: {
      stage4Type: 'unit3_ch6',
      stage4Description: '1·2·3단원 종합 누적 연산',
      subtractionBorrowing: true,
    },
  },
];

// 헬퍼: 랜덤 정수 생성
function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// 두 자리 곱셈의 올림 횟수 계산기
function countTwoDigitMulCarries(num1: number, num2: number): number {
  const a = Math.floor(num1 / 10);
  const b = num1 % 10;
  const c = Math.floor(num2 / 10);
  const d = num2 % 10;

  let carries = 0;
  const p1_ones = b * d;
  const c1 = Math.floor(p1_ones / 10);
  if (c1 > 0) carries++;
  const p1_tens = a * d + c1;
  if (Math.floor(p1_tens / 10) > 0) carries++;

  const p2_ones = b * c;
  const c3 = Math.floor(p2_ones / 10);
  if (c3 > 0) carries++;
  const p2_tens = a * c + c3;
  if (Math.floor(p2_tens / 10) > 0) carries++;

  const part1 = num1 * d;
  const part2 = num1 * c * 10;
  const add1 = (part1 % 10) + (part2 % 10);
  const addCarry1 = Math.floor(add1 / 10);
  if (addCarry1 > 0) carries++;

  const add2 = Math.floor(part1 / 10) % 10 + Math.floor(part2 / 10) % 10 + addCarry1;
  const addCarry2 = Math.floor(add2 / 10);
  if (addCarry2 > 0) carries++;

  const add3 = Math.floor(part1 / 100) % 10 + Math.floor(part2 / 100) % 10 + addCarry2;
  if (Math.floor(add3 / 10) > 0) carries++;

  return carries;
}

// 5~6번: 3-2 1단원 곱셈 복습 (9개 전 레벨 무작위 생성기, 세로셈)
function generateGrade3_2_MultiplicationByLevel(id: number, level: number): Problem {
  let num1 = 213;
  let num2 = 3;
  let subtitle = '세×한 · 올림 없음';
  let hasCarrying = false;

  switch (level) {
    case 1: { // 01단계: 올림 없는 (세 자리 수) × (한 자리 수)
      const d2 = randomInt(2, 4);
      const maxD = Math.floor(9 / d2);
      const h = randomInt(1, maxD);
      const t = randomInt(0, maxD);
      const u = randomInt(1, maxD);
      num1 = h * 100 + t * 10 + u;
      num2 = d2;
      subtitle = '올림 없는 (세 자리) × (한 자리)';
      hasCarrying = false;
      break;
    }
    case 2: { // 02단계: 일의 자리에서만 올림 있는 (세 자리 수) × (한 자리 수)
      const d2 = randomInt(2, 5);
      const u = randomInt(Math.ceil(10 / d2), 9);
      const carry1 = Math.floor((u * d2) / 10);
      const maxT = Math.floor((9 - carry1) / d2);
      const t = randomInt(0, Math.max(0, maxT));
      const maxH = Math.floor(9 / d2);
      const h = randomInt(1, Math.max(1, maxH));
      num1 = h * 100 + t * 10 + u;
      num2 = d2;
      subtitle = '일의 자리 올림 (세 자리) × (한 자리)';
      hasCarrying = true;
      break;
    }
    case 3: { // 03단계: 십/백의 자리에서 올림이 있는 (세 자리 수) × (한 자리 수)
      let found = false;
      for (let att = 0; att < 100; att++) {
        const d2 = randomInt(2, 8);
        const a = randomInt(1, 8);
        const b = randomInt(1, 9);
        const c = randomInt(0, 9);
        const carry1 = Math.floor((c * d2) / 10);
        const tensVal = b * d2 + carry1;
        const carry2 = Math.floor(tensVal / 10);
        const hundredsVal = a * d2 + carry2;
        if (carry2 > 0 || hundredsVal >= 10) {
          num1 = a * 100 + b * 10 + c;
          num2 = d2;
          found = true;
          break;
        }
      }
      if (!found) {
        num1 = 241;
        num2 = 3;
      }
      subtitle = '십/백의 자리 올림 (세 자리) × (한 자리)';
      hasCarrying = true;
      break;
    }
    case 4: { // 04단계: (몇십) × (몇십)
      const tensArr = [20, 30, 40, 50, 60, 70, 80, 90];
      num1 = pickRandom(tensArr);
      num2 = pickRandom(tensArr);
      subtitle = '(몇십) × (몇십)';
      hasCarrying = false;
      break;
    }
    case 5: { // 05단계: (몇십몇) × (몇십)
      const tensArr = [20, 30, 40, 50, 60, 70, 80];
      const tens = randomInt(1, 8);
      const ones = randomInt(1, 9);
      num1 = tens * 10 + ones;
      num2 = pickRandom(tensArr);
      subtitle = '(몇십몇) × (몇십)';
      hasCarrying = true;
      break;
    }
    case 6: { // 06단계: (몇) × (몇십몇)
      num1 = randomInt(2, 9);
      const tens = randomInt(1, 7);
      const ones = randomInt(1, 9);
      num2 = tens * 10 + ones;
      subtitle = '(몇) × (몇십몇)';
      hasCarrying = true;
      break;
    }
    case 7: { // 07단계: 올림 없는 (두 자리 수) × (두 자리 수)
      let found = false;
      for (let att = 0; att < 200; att++) {
        const a = randomInt(1, 3);
        const b = randomInt(1, 3);
        const c = randomInt(1, 3);
        const d = randomInt(1, 3);
        const n1 = a * 10 + b;
        const n2 = c * 10 + d;
        if (countTwoDigitMulCarries(n1, n2) === 0) {
          num1 = n1;
          num2 = n2;
          found = true;
          break;
        }
      }
      if (!found) { num1 = 23; num2 = 12; }
      subtitle = '올림 없는 (두 자리) × (두 자리)';
      hasCarrying = false;
      break;
    }
    case 8: { // 08단계: 올림 1회 (두 자리 수) × (두 자리 수)
      let found = false;
      for (let att = 0; att < 200; att++) {
        const n1 = randomInt(12, 65);
        const n2 = randomInt(12, 45);
        if (n1 % 10 === 0 || n2 % 10 === 0) continue;
        if (countTwoDigitMulCarries(n1, n2) === 1) {
          num1 = n1;
          num2 = n2;
          found = true;
          break;
        }
      }
      if (!found) { num1 = 35; num2 = 21; }
      subtitle = '올림 1회 (두 자리) × (두 자리)';
      hasCarrying = true;
      break;
    }
    case 9:
    default: { // 09단계: 올림 여러 번 (두 자리 수) × (두 자리 수)
      let found = false;
      for (let att = 0; att < 200; att++) {
        const n1 = randomInt(25, 88);
        const n2 = randomInt(25, 88);
        if (n1 % 10 === 0 || n2 % 10 === 0) continue;
        if (countTwoDigitMulCarries(n1, n2) >= 2) {
          num1 = n1;
          num2 = n2;
          found = true;
          break;
        }
      }
      if (!found) { num1 = 47; num2 = 38; }
      subtitle = '올림 여러 번 (두 자리) × (두 자리)';
      hasCarrying = true;
      break;
    }
  }

  const answer = num1 * num2;
  return {
    id,
    stage: 3,
    stageName: '③ 1단원 곱셈',
    stageSubtitle: subtitle,
    stageColor: 'sky',
    type: 'multiplication',
    format: 'vertical',
    num1,
    num2,
    answer,
    hasCarrying,
    displayStr: `${num1} × ${num2}`,
    answerStr: `${answer}`,
  };
}

// 나눗셈 자릿값별 받아내림 유무 판별
function hasDivBorrowing(dividend: number, divisor: number): boolean {
  const digits = dividend.toString().split('').map(Number);
  let remainder = 0;
  for (let i = 0; i < digits.length; i++) {
    const current = remainder * 10 + digits[i];
    remainder = current % divisor;
    if (i < digits.length - 1 && remainder > 0) {
      return true;
    }
  }
  return false;
}

// 나눗셈 단계별 풀이 단계 생성
function getDivSteps(dividend: number, divisor: number): DivisionStep[] {
  const digits = dividend.toString().split('').map(Number);
  const steps: DivisionStep[] = [];
  let remainder = 0;

  const placeNames = digits.length === 3
    ? ['백의 자리', '십의 자리', '일의 자리']
    : digits.length === 2
    ? ['십의 자리', '일의 자리']
    : ['일의 자리'];

  for (let i = 0; i < digits.length; i++) {
    const placeName = placeNames[i];
    const current = remainder * 10 + digits[i];
    const qDigit = Math.floor(current / divisor);
    const product = qDigit * divisor;
    const nextRemainder = current - product;

    steps.push({
      placeName,
      currentValue: current,
      quotientDigit: qDigit,
      product,
      remainder: nextRemainder,
    });

    remainder = nextRemainder;
  }

  return steps;
}

// 7~8번: 3-2 2단원 나눗셈 복습 (13개 전 레벨 무작위 생성기, 세로셈)
function generateGrade3_2_DivisionByLevel(id: number, level: number): Problem {
  let dividend = 48;
  let divisor = 4;
  let quotient = 12;
  let remainder = 0;
  let subtitle = '두 자리 ÷ 한 자리';

  switch (level) {
    case 1: { // 01단계: 몇십 ÷ 몇
      divisor = pickRandom([2, 3, 4, 5]);
      const qTens = randomInt(1, 4);
      quotient = qTens * 10;
      dividend = divisor * quotient;
      remainder = 0;
      subtitle = '몇십 ÷ 몇';
      break;
    }
    case 2: { // 02단계: 두 자리 ÷ 한 자리 (내림X · 나머지X)
      divisor = pickRandom([2, 3, 4]);
      const qT = randomInt(1, Math.floor(9 / divisor));
      const qO = randomInt(1, Math.floor(9 / divisor));
      quotient = qT * 10 + qO;
      dividend = divisor * quotient;
      remainder = 0;
      subtitle = '두 자리 ÷ 한 자리 (내림X · 나머지X)';
      break;
    }
    case 3: { // 03단계: 두 자리 ÷ 한 자리 (내림O · 나머지X)
      let found = false;
      for (let att = 0; att < 100; att++) {
        const d = pickRandom([3, 4, 5, 6, 7]);
        const q = randomInt(12, Math.min(28, Math.floor(99 / d)));
        const cand = d * q;
        if (cand >= 20 && cand <= 99 && hasDivBorrowing(cand, d)) {
          dividend = cand;
          divisor = d;
          quotient = q;
          remainder = 0;
          found = true;
          break;
        }
      }
      if (!found) { dividend = 72; divisor = 3; quotient = 24; remainder = 0; }
      subtitle = '두 자리 ÷ 한 자리 (내림O · 나머지X)';
      break;
    }
    case 4: { // 04단계: 두 자리 ÷ 한 자리 (내림X · 나머지O)
      divisor = pickRandom([3, 4, 5]);
      const qT = randomInt(1, Math.floor(9 / divisor));
      const qO = randomInt(1, Math.floor((9 - (divisor - 1)) / divisor));
      quotient = qT * 10 + qO;
      remainder = randomInt(1, divisor - 1);
      dividend = (divisor * qT) * 10 + (divisor * qO) + remainder;
      subtitle = '두 자리 ÷ 한 자리 (내림X · 나머지O)';
      break;
    }
    case 5: { // 05단계: 두 자리 ÷ 한 자리 (내림O · 나머지O)
      let found = false;
      for (let att = 0; att < 100; att++) {
        const d = pickRandom([3, 4, 5, 6, 7]);
        const q = randomInt(11, Math.min(24, Math.floor(98 / d)));
        const rem = randomInt(1, d - 1);
        const cand = d * q + rem;
        if (cand >= 20 && cand <= 99 && hasDivBorrowing(cand, d)) {
          dividend = cand;
          divisor = d;
          quotient = q;
          remainder = rem;
          found = true;
          break;
        }
      }
      if (!found) { dividend = 77; divisor = 6; quotient = 12; remainder = 5; }
      subtitle = '두 자리 ÷ 한 자리 (내림O · 나머지O)';
      break;
    }
    case 6: { // 06단계: 세 자리 ÷ 한 자리 (내림X · 나머지X)
      divisor = pickRandom([2, 3, 4]);
      const qH = randomInt(1, Math.floor(9 / divisor));
      const qT = randomInt(1, Math.floor(9 / divisor));
      const qO = randomInt(1, Math.floor(9 / divisor));
      dividend = (divisor * qH) * 100 + (divisor * qT) * 10 + (divisor * qO);
      quotient = Math.floor(dividend / divisor);
      remainder = 0;
      subtitle = '세 자리 ÷ 한 자리 (내림X · 나머지X)';
      break;
    }
    case 7: { // 07단계: 세 자리 ÷ 한 자리 (내림O · 나머지X)
      let found = false;
      for (let att = 0; att < 100; att++) {
        const d = pickRandom([2, 3, 4, 5, 6]);
        const maxQ = Math.floor(999 / d);
        const q = randomInt(Math.min(115, maxQ - 20), maxQ);
        const cand = d * q;
        if (cand >= 100 && cand <= 999 && hasDivBorrowing(cand, d)) {
          dividend = cand;
          divisor = d;
          quotient = q;
          remainder = 0;
          found = true;
          break;
        }
      }
      if (!found) { dividend = 324; divisor = 2; quotient = 162; remainder = 0; }
      subtitle = '세 자리 ÷ 한 자리 (내림O · 나머지X)';
      break;
    }
    case 8: { // 08단계: 세 자리 ÷ 한 자리 (내림X · 나머지O)
      divisor = pickRandom([3, 4]);
      const qH = randomInt(1, Math.floor(9 / divisor));
      const qT = randomInt(1, Math.floor(9 / divisor));
      remainder = randomInt(1, divisor - 1);
      const maxQU = Math.floor((9 - remainder) / divisor);
      const qU = randomInt(1, Math.max(1, maxQU));
      dividend = (divisor * qH) * 100 + (divisor * qT) * 10 + (divisor * qU + remainder);
      quotient = Math.floor(dividend / divisor);
      subtitle = '세 자리 ÷ 한 자리 (내림X · 나머지O)';
      break;
    }
    case 9: { // 09단계: 세 자리 ÷ 한 자리 (내림O · 나머지O)
      let found = false;
      for (let att = 0; att < 100; att++) {
        const d = pickRandom([2, 3, 4, 5, 6]);
        const maxQ = Math.floor(995 / d);
        const q = randomInt(Math.min(115, maxQ - 20), maxQ);
        const rem = randomInt(1, d - 1);
        const cand = d * q + rem;
        if (cand >= 100 && cand <= 999 && hasDivBorrowing(cand, d)) {
          dividend = cand;
          divisor = d;
          quotient = q;
          remainder = rem;
          found = true;
          break;
        }
      }
      if (!found) { dividend = 325; divisor = 2; quotient = 162; remainder = 1; }
      subtitle = '세 자리 ÷ 한 자리 (내림O · 나머지O)';
      break;
    }
    case 10: { // 10단계: 세 자리 ÷ 한 자리 (몫 두 자리 · 나머지X)
      let found = false;
      for (let att = 0; att < 100; att++) {
        const d = pickRandom([3, 4, 6, 7, 8]);
        const minQ = Math.max(10, Math.ceil(100 / d));
        const maxQ = Math.min(99, Math.floor(999 / d));
        const q = randomInt(minQ, maxQ);
        const cand = d * q;
        const firstDigit = Math.floor(cand / 100);
        if (cand >= 100 && cand <= 999 && firstDigit < d) {
          dividend = cand;
          divisor = d;
          quotient = q;
          remainder = 0;
          found = true;
          break;
        }
      }
      if (!found) { dividend = 248; divisor = 4; quotient = 62; remainder = 0; }
      subtitle = '세 자리 ÷ 한 자리 (몫 두 자리 · 나머지X)';
      break;
    }
    case 11: { // 11단계: 세 자리 ÷ 한 자리 (몫 두 자리 · 나머지O)
      let found = false;
      for (let att = 0; att < 100; att++) {
        const d = pickRandom([4, 6, 7, 8]);
        const minQ = Math.max(10, Math.ceil(100 / d));
        const maxQ = Math.min(99, Math.floor(995 / d));
        const q = randomInt(minQ, maxQ);
        const rem = randomInt(1, d - 1);
        const cand = d * q + rem;
        const firstDigit = Math.floor(cand / 100);
        if (cand >= 100 && cand <= 999 && firstDigit < d) {
          dividend = cand;
          divisor = d;
          quotient = q;
          remainder = rem;
          found = true;
          break;
        }
      }
      if (!found) { dividend = 269; divisor = 4; quotient = 67; remainder = 1; }
      subtitle = '세 자리 ÷ 한 자리 (몫 두 자리 · 나머지O)';
      break;
    }
    case 12: { // 12단계: 세 자리 ÷ 한 자리 (몫 중간 0)
      divisor = pickRandom([3, 4, 6]);
      const maxQH = Math.floor(9 / divisor);
      const qH = randomInt(1, Math.max(1, maxQH));
      const h = qH * divisor;
      const t = randomInt(1, divisor - 1);
      const u = randomInt(0, 9);
      dividend = h * 100 + t * 10 + u;
      quotient = Math.floor(dividend / divisor);
      remainder = dividend % divisor;
      subtitle = '세 자리 ÷ 한 자리 (몫 중간 0)';
      break;
    }
    case 13:
    default: { // 13단계: 세 자리 ÷ 한 자리 (몫 끝 0)
      divisor = pickRandom([3, 4, 5]);
      const maxQBase = Math.floor(99 / divisor);
      const qTens = randomInt(11, Math.max(11, maxQBase));
      quotient = qTens * 10;
      remainder = randomInt(0, divisor - 1);
      dividend = divisor * quotient + remainder;
      subtitle = '세 자리 ÷ 한 자리 (몫 끝 0)';
      break;
    }
  }

  const hasRem = remainder > 0;
  const hasBor = hasDivBorrowing(dividend, divisor);
  const ansText = hasRem ? `${quotient} 나머지 ${remainder}` : `${quotient}`;

  return {
    id,
    stage: 4,
    stageName: '④ 2단원 나눗셈',
    stageSubtitle: subtitle,
    stageColor: 'indigo',
    type: 'division',
    format: 'vertical',
    num1: dividend,
    num2: divisor,
    answer: quotient,
    remainder,
    hasRemainder: hasRem,
    hasBorrowing: hasBor,
    displayStr: `${dividend} ÷ ${divisor}`,
    answerStr: ansText,
    steps: getDivSteps(dividend, divisor),
  };
}

// 1~6번 문항 일괄 생성 (3트랙 비연산·도형 표준):
// 1~2번 [선수학습]: 원 지름·반지름 필수 선수 (×2 두 배 구하기, ÷2 절반 구하기)
// 3~4번 [연산유지]: 직전 핵심 연산 감각 유지 (3-2 1단원 곱셈 기본 1문항 + 2단원 나눗셈 기본 1문항)
// 5~6번 [누적복습]: 직전 차시 원 개념 복습 (1차시만 직전 2단원 나눗셈 2문항)
function generateUnit3Common1To6(chapterId: string): Problem[] {
  const problems: Problem[] = [];

  // 1번: ×2 두 배 구하기 (반지름 → 지름 직결)
  const rBase = pickRandom([4, 5, 6, 7, 8, 9, 12, 13, 14]);
  problems.push({
    id: 1,
    stage: 1,
    stageName: '선수학습',
    stageSubtitle: '×2 두 배 구하기 (반지름→지름)',
    stageColor: 'stone',
    type: 'multiplication',
    format: 'horizontal',
    num1: rBase,
    num2: 2,
    answer: rBase * 2,
    displayStr: `${rBase} × 2 =`,
    answerStr: `${rBase * 2}`,
  });

  // 2번: ÷2 절반 구하기 (지름 → 반지름 직결)
  const dBase = pickRandom([8, 10, 12, 14, 16, 18, 20, 24, 26, 28]);
  problems.push({
    id: 2,
    stage: 1,
    stageName: '선수학습',
    stageSubtitle: '÷2 절반 구하기 (지름→반지름)',
    stageColor: 'stone',
    type: 'division',
    format: 'horizontal',
    num1: dBase,
    num2: 2,
    answer: dBase / 2,
    displayStr: `${dBase} ÷ 2 =`,
    answerStr: `${dBase / 2}`,
  });

  // 3~4번: 직전 핵심 연산 유지 (1단원 곱셈 기본 1문항 + 2단원 나눗셈 기본 1문항)
  problems.push({
    ...generateGrade3_2_MultiplicationByLevel(3, pickRandom([1, 2, 3, 4])),
    stage: 2,
    stageName: '연산유지',
  });
  problems.push({
    ...generateGrade3_2_DivisionByLevel(4, pickRandom([1, 2, 3, 4, 5])),
    stage: 2,
    stageName: '연산유지',
  });

  // 5~6번: 누적복습 (1차시는 2단원 나눗셈 2문항, 2~4차시는 직전 차시 원 개념 복습)
  if (chapterId === 'unit3_ch1') {
    const divLevels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].sort(() => Math.random() - 0.5);
    const p5 = { ...generateGrade3_2_DivisionByLevel(5, divLevels[0]), stage: 3 as const, stageName: '누적복습' };
    let p6 = { ...generateGrade3_2_DivisionByLevel(6, divLevels[1]), stage: 3 as const, stageName: '누적복습' };
    let attempts = 0;
    while (attempts < 20 && p6.num1 === p5.num1 && p6.num2 === p5.num2) {
      p6 = {
        ...generateGrade3_2_DivisionByLevel(6, divLevels[(2 + attempts) % divLevels.length]),
        stage: 3 as const,
        stageName: '누적복습',
      };
      attempts++;
    }
    problems.push(p5, p6);
  } else if (chapterId === 'unit3_ch2') {
    problems.push(
      {
        ...makeCircleQuiz(
          5,
          '원을 반으로 완전히 포개지도록 접었을 때 생기는 선분을 무엇이라고 할까요?',
          '지름',
          ['지름'],
          '직전 복습 · 지름의 뜻'
        ),
        stage: 3,
        stageName: '누적복습',
        stageColor: 'indigo',
      },
      {
        ...makeCircleQuiz(
          6,
          '한 원에서 두 지름이 만나는 한가운데 점을 무엇이라고 할까요?',
          '원의 중심',
          ['원의 중심', '원의중심'],
          '직전 복습 · 원의 중심'
        ),
        stage: 3,
        stageName: '누적복습',
        stageColor: 'indigo',
      }
    );
  } else if (chapterId === 'unit3_ch3') {
    problems.push(
      {
        ...makeCircleQuiz(
          5,
          '원의 중심과 원 위의 한 점을 이은 선분을 무엇이라고 할까요?',
          '반지름',
          ['반지름'],
          '직전 복습 · 반지름의 뜻'
        ),
        stage: 3,
        stageName: '누적복습',
        stageColor: 'indigo',
      },
      {
        ...makeCircleQuiz(
          6,
          '한 원에서 그을 수 있는 모든 반지름의 길이는 서로 어떨까요? (같다 / 다르다)',
          '같다',
          ['같다', '같습니다'],
          '직전 복습 · 반지름의 성질'
        ),
        stage: 3,
        stageName: '누적복습',
        stageColor: 'indigo',
      }
    );
  } else {
    const revR = pickRandom([3, 4, 5, 6, 7, 8]);
    const revD = pickRandom([10, 12, 14, 16, 18].filter(v => v !== revR * 2));
    problems.push(
      {
        ...makeCircleQuiz(
          5,
          `반지름이 ${revR} cm인 원의 지름은 몇 cm일까요?`,
          `${revR * 2} cm`,
          [`${revR * 2}cm`, `${revR * 2}`, `${revR * 2} cm`],
          '직전 복습 · 반지름→지름'
        ),
        stage: 3,
        stageName: '누적복습',
        stageColor: 'indigo',
      },
      {
        ...makeCircleQuiz(
          6,
          `지름이 ${revD} cm인 원의 반지름은 몇 cm일까요?`,
          `${revD / 2} cm`,
          [`${revD / 2}cm`, `${revD / 2}`, `${revD / 2} cm`],
          '직전 복습 · 지름→반지름'
        ),
        stage: 3,
        stageName: '누적복습',
        stageColor: 'indigo',
      }
    );
  }

  return problems;
}

function makeCircleQuiz(
  id: number,
  questionText: string,
  answerStr: string,
  acceptedAnswers: string[],
  subtitle: string,
  mathVisual?: MathVisualSpec
): Problem {
  return {
    id,
    stage: id <= 8 ? 4 : 5,
    stageName: '오늘목표',
    stageSubtitle: subtitle,
    stageColor: 'amber',
    type: 'text-quiz',
    format: 'text',
    questionText,
    displayStr: questionText,
    answerStr,
    acceptedAnswers,
    mathVisual,
  };
}

/**
 * 3-2 3단원 「원」 1일 10문항 3단 누적 설계 규칙
 * 1~4번: [선수학습] 두 자리 덧셈·뺄셈 (4문제)
 * 5~6번: [누적복습] 직전 2단원 나눗셈 복습 (2문제)
 * 7~10번: [오늘목표] 오늘 차시 원 핵심 개념·계산 쌍둥이 4문제
 */
export function generateUnit3Problems(chapterId: string): Problem[] {
  const problems: Problem[] = [];

  switch (chapterId) {
    case 'unit3_ch1': {
      problems.push(...generateUnit3Common1To6(chapterId));

      problems.push(
        makeCircleQuiz(
          7,
          '원을 완전히 포개지도록 반으로 접어서 생기는 선분을 원의 무엇이라고 할까요?',
          '지름',
          ['지름'],
          '지름의 뜻',
          { kind: 'circle-diagram', variant: 'parts-diameter' }
        )
      );
      problems.push(
        makeCircleQuiz(
          8,
          '한 원에서 두 지름이 만나는 점 ㅇ을 원의 무엇이라고 할까요?',
          '원의 중심',
          ['원의 중심', '원의중심'],
          '원의 중심의 뜻',
          { kind: 'circle-diagram', variant: 'parts-center' }
        )
      );
      problems.push(
        makeCircleQuiz(
          9,
          '원을 완전히 반으로 두 번 접었을 때 두 선분이 만나는 가운데 점을 무엇이라고 할까요?',
          '원의 중심',
          ['원의 중심', '원의중심'],
          '원의 중심 찾기',
          { kind: 'circle-diagram', variant: 'parts-center' }
        )
      );
      problems.push(
        makeCircleQuiz(
          10,
          '원 위의 두 점을 이은 선분 중 원의 중심을 지나는 선분을 원의 무엇이라고 할까요?',
          '지름',
          ['지름'],
          '지름과 원의 중심',
          { kind: 'circle-diagram', variant: 'parts-diameter' }
        )
      );
      break;
    }

    case 'unit3_ch2': {
      problems.push(...generateUnit3Common1To6(chapterId));

      problems.push(
        makeCircleQuiz(
          7,
          '원의 중심 ㅇ과 원 위의 한 점을 이은 선분을 원의 무엇이라고 할까요?',
          '반지름',
          ['반지름'],
          '반지름의 뜻',
          { kind: 'circle-diagram', variant: 'parts-radius' }
        )
      );
      problems.push(
        makeCircleQuiz(
          8,
          '한 원에서 그을 수 있는 지름과 반지름은 모두 몇 개일까요?\n(① 1개 / ② 2개 / ③ 셀 수 없이 많다)',
          '셀 수 없이 많다',
          ['셀 수 없이 많다', '셀수없이많다', '3', '3번', '③'],
          '반지름과 지름의 개수'
        )
      );
      problems.push(
        makeCircleQuiz(
          9,
          '한 원에서 그을 수 있는 모든 반지름의 길이는 서로 어떨까요? (같다 / 다르다)',
          '같다',
          ['같다', '같습니다'],
          '반지름의 성질',
          { kind: 'circle-diagram', variant: 'parts-radius' }
        )
      );
      problems.push(
        makeCircleQuiz(
          10,
          '컴퍼스로 원을 그릴 때 침이 꽂힌 자리는 원의 무엇이 될까요?',
          '원의 중심',
          ['원의 중심', '원의중심'],
          '컴퍼스와 원의 중심',
          { kind: 'circle-diagram', variant: 'compass' }
        )
      );
      break;
    }

    case 'unit3_ch3': {
      problems.push(...generateUnit3Common1To6(chapterId));

      const rA = pickRandom([3, 4, 5, 6, 7, 8, 9]);
      const dB = pickRandom([8, 10, 12, 14, 16, 18, 20]);

      problems.push(
        makeCircleQuiz(
          7,
          '원 위의 두 점을 이은 선분 중 길이가 가장 긴 선분은 무엇일까요?',
          '지름',
          ['지름'],
          '가장 긴 선분 = 지름',
          { kind: 'circle-diagram', variant: 'parts-diameter' }
        )
      );
      problems.push(
        makeCircleQuiz(
          8,
          '한 원에서 지름의 길이는 반지름의 몇 배일까요?',
          '2배',
          ['2배', '2', '두 배', '두배'],
          '지름과 반지름의 배수 관계'
        )
      );
      problems.push(
        makeCircleQuiz(
          9,
          `반지름이 ${rA} cm인 원이 있습니다. 이 원의 지름은 몇 cm일까요?`,
          `${rA * 2} cm`,
          [`${rA * 2}cm`, `${rA * 2}`, `${rA * 2} cm`],
          '반지름으로 지름 구하기',
          { kind: 'circle-diagram', variant: 'radius-to-diameter', radiusCm: rA }
        )
      );
      problems.push(
        makeCircleQuiz(
          10,
          `지름이 ${dB} cm인 원이 있습니다. 이 원의 반지름은 몇 cm일까요?`,
          `${dB / 2} cm`,
          [`${dB / 2}cm`, `${dB / 2}`, `${dB / 2} cm`],
          '지름으로 반지름 구하기',
          { kind: 'circle-diagram', variant: 'diameter-to-radius', diameterCm: dB }
        )
      );
      break;
    }

    case 'unit3_ch4': {
      problems.push(...generateUnit3Common1To6(chapterId));

      const r1 = pickRandom([4, 5, 6, 7, 8, 9]);
      const d1 = pickRandom([10, 12, 14, 16, 18, 22]);
      const cr = pickRandom([3, 4, 5, 6, 7]);
      const shift = pickRandom([2, 3, 4]);

      problems.push(
        makeCircleQuiz(
          7,
          `어떤 원의 반지름이 ${r1} cm입니다. 이 원의 지름은 몇 cm일까요?`,
          `${r1 * 2} cm`,
          [`${r1 * 2}cm`, `${r1 * 2}`, `${r1 * 2} cm`],
          '반지름 → 지름 구하기',
          { kind: 'circle-diagram', variant: 'radius-to-diameter', radiusCm: r1 }
        )
      );
      problems.push(
        makeCircleQuiz(
          8,
          `어떤 원의 지름이 ${d1} cm입니다. 이 원의 반지름은 몇 cm일까요?`,
          `${d1 / 2} cm`,
          [`${d1 / 2}cm`, `${d1 / 2}`, `${d1 / 2} cm`],
          '지름 → 반지름 구하기',
          { kind: 'circle-diagram', variant: 'diameter-to-radius', diameterCm: d1 }
        )
      );
      problems.push(
        makeCircleQuiz(
          9,
          `컴퍼스를 ${cr} cm만큼 벌려 원을 그렸습니다. 그린 원의 지름은 몇 cm일까요?`,
          `${cr * 2} cm`,
          [`${cr * 2}cm`, `${cr * 2}`, `${cr * 2} cm`],
          '컴퍼스 벌린 길이와 지름',
          { kind: 'circle-diagram', variant: 'compass', radiusCm: cr }
        )
      );
      problems.push(
        makeCircleQuiz(
          10,
          `원의 중심을 오른쪽으로 ${shift}칸 옮겨 같은 크기의 원을 그렸습니다. 두 원의 반지름은 서로 어떨까요? (같다 / 다르다)`,
          '같다',
          ['같다', '같습니다'],
          '같은 크기 원의 반지름',
          { kind: 'circle-diagram', variant: 'parts-radius' }
        )
      );
      break;
    }

    case 'unit3_ch5': {
      // [종합] 3단원 원 개념 (3×3 그리드 · 9문항 구성)
      const r1 = pickRandom([3, 4, 5, 6, 7, 8, 9, 12]);
      const d1 = pickRandom([8, 10, 12, 14, 16, 18, 20, 24].filter(d => d !== r1 * 2));
      const cr1 = pickRandom([4, 5, 6, 7, 8, 9].filter(c => c !== r1));
      const sqR = pickRandom([3, 4, 5, 6, 7, 8]);
      const twoR = pickRandom([3, 4, 5, 6]);

      const ch5List: Problem[] = [
        makeCircleQuiz(
          1,
          '원 위의 두 점을 이은 선분 중 원의 중심을 지나는 가장 긴 선분을 원의 [      ]이라고 합니다.',
          '지름',
          ['지름'],
          '지름의 뜻',
          { kind: 'circle-diagram', variant: 'parts-diameter' }
        ),
        makeCircleQuiz(
          2,
          '한 원에서 두 지름이 만나는 한가운데 점 ㅇ을 원의 [      ]이라고 합니다.',
          '원의 중심',
          ['원의 중심', '원의중심'],
          '원의 중심의 뜻',
          { kind: 'circle-diagram', variant: 'parts-center' }
        ),
        makeCircleQuiz(
          3,
          '원의 중심과 원 위의 한 점을 이은 선분을 원의 [      ]이라고 합니다.',
          '반지름',
          ['반지름'],
          '반지름의 뜻',
          { kind: 'circle-diagram', variant: 'parts-radius' }
        ),
        makeCircleQuiz(
          4,
          '한 원에서 그을 수 있는 반지름과 지름은 모두 몇 개일까요?\n(① 1개 / ② 2개 / ③ 셀 수 없이 많다)',
          '셀 수 없이 많다',
          ['셀 수 없이 많다', '셀수없이많다', '3', '3번', '③'],
          '반지름과 지름의 개수'
        ),
        makeCircleQuiz(
          5,
          `어떤 원의 반지름이 ${r1} cm입니다. 이 원의 지름은 [      ] cm입니다.`,
          `${r1 * 2}`,
          [`${r1 * 2}`, `${r1 * 2}cm`, `${r1 * 2} cm`],
          '반지름으로 지름 구하기',
          { kind: 'circle-diagram', variant: 'radius-to-diameter', radiusCm: r1 }
        ),
        makeCircleQuiz(
          6,
          `어떤 원의 지름이 ${d1} cm입니다. 이 원의 반지름은 [      ] cm입니다.`,
          `${d1 / 2}`,
          [`${d1 / 2}`, `${d1 / 2}cm`, `${d1 / 2} cm`],
          '지름으로 반지름 구하기',
          { kind: 'circle-diagram', variant: 'diameter-to-radius', diameterCm: d1 }
        ),
        makeCircleQuiz(
          7,
          `컴퍼스의 침과 연필 끝 사이를 ${cr1} cm로 벌려 원을 그렸습니다. 그린 원의 지름은 [      ] cm입니다.`,
          `${cr1 * 2}`,
          [`${cr1 * 2}`, `${cr1 * 2}cm`, `${cr1 * 2} cm`],
          '컴퍼스 벌린 길이와 지름',
          { kind: 'circle-diagram', variant: 'compass', radiusCm: cr1 }
        ),
        makeCircleQuiz(
          8,
          `정사각형 안에 꼭 맞는 원의 반지름이 ${sqR} cm입니다. 정사각형의 한 변의 길이는 [      ] cm입니다.`,
          `${sqR * 2}`,
          [`${sqR * 2}`, `${sqR * 2}cm`, `${sqR * 2} cm`],
          '정사각형 안의 가장 큰 원',
          { kind: 'circle-diagram', variant: 'circle-in-square', radiusCm: sqR, ask: 'square-side' }
        ),
        makeCircleQuiz(
          9,
          `반지름이 ${twoR} cm인 같은 크기의 원 2개를 나란히 이어 놓았습니다. 전체 가로 길이는 [      ] cm입니다.`,
          `${twoR * 4}`,
          [`${twoR * 4}`, `${twoR * 4}cm`, `${twoR * 4} cm`],
          '나란히 놓인 두 원의 전체 길이',
          { kind: 'circle-diagram', variant: 'two-circles', radiusCm: twoR }
        ),
      ];

      problems.push(
        ...ch5List.map((p) => ({
          ...p,
          stage: 5 as const,
          stageName: '[종합] 3단원 원',
        }))
      );
      break;
    }

    case 'unit3_ch6':
    default: {
      // [종합] 1·2·3단원 (3×3 그리드 · 9문항 균형 구성: 1단원 곱셈 3 + 2단원 나눗셈 3 + 3단원 원 3)
      const seen = new Set<string>();
      const mulLevels = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
      for (let i = 0; i < 3; i++) {
        let mProb = generateGrade3_2_MultiplicationByLevel(i + 1, mulLevels[i]);
        for (let att = 0; att < 20 && seen.has(mProb.displayStr); att++) {
          mProb = generateGrade3_2_MultiplicationByLevel(i + 1, mulLevels[(i + 3 + att) % mulLevels.length]);
        }
        seen.add(mProb.displayStr);
        problems.push({
          ...mProb,
          id: i + 1,
          stage: 1,
          stageName: '1단원 곱셈',
        });
      }

      const divLevels = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11].sort(() => Math.random() - 0.5);
      for (let i = 0; i < 3; i++) {
        let dProb = generateGrade3_2_DivisionByLevel(i + 4, divLevels[i]);
        for (let att = 0; att < 20 && seen.has(dProb.displayStr); att++) {
          dProb = generateGrade3_2_DivisionByLevel(i + 4, divLevels[(i + 3 + att) % divLevels.length]);
        }
        seen.add(dProb.displayStr);
        problems.push({
          ...dProb,
          id: i + 4,
          stage: 3,
          stageName: '2단원 나눗셈',
        });
      }

      const r6 = pickRandom([4, 6, 7, 8, 9, 11, 13]);
      const d6 = pickRandom([10, 14, 16, 18, 22, 26, 30].filter(d => d !== r6 * 2));
      const cr6 = pickRandom([3, 5, 6, 8, 9].filter(c => c !== r6));

      problems.push({
        ...makeCircleQuiz(
          7,
          `어떤 원의 반지름이 ${r6} cm입니다. 이 원의 지름은 [      ] cm입니다.`,
          `${r6 * 2}`,
          [`${r6 * 2}`, `${r6 * 2}cm`, `${r6 * 2} cm`],
          '반지름으로 지름 구하기',
          { kind: 'circle-diagram', variant: 'radius-to-diameter', radiusCm: r6 }
        ),
        stage: 5,
        stageName: '3단원 원',
      });
      problems.push({
        ...makeCircleQuiz(
          8,
          `어떤 원의 지름이 ${d6} cm입니다. 이 원의 반지름은 [      ] cm입니다.`,
          `${d6 / 2}`,
          [`${d6 / 2}`, `${d6 / 2}cm`, `${d6 / 2} cm`],
          '지름으로 반지름 구하기',
          { kind: 'circle-diagram', variant: 'diameter-to-radius', diameterCm: d6 }
        ),
        stage: 5,
        stageName: '3단원 원',
      });
      problems.push({
        ...makeCircleQuiz(
          9,
          `컴퍼스를 ${cr6} cm만큼 벌려 그린 원의 지름은 [      ] cm입니다.`,
          `${cr6 * 2}`,
          [`${cr6 * 2}`, `${cr6 * 2}cm`, `${cr6 * 2} cm`],
          '컴퍼스와 원의 지름',
          { kind: 'circle-diagram', variant: 'compass', radiusCm: cr6 }
        ),
        stage: 5,
        stageName: '3단원 원',
      });
      break;
    }
  }

  return problems;
}
