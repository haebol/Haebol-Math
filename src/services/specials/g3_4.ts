/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem } from '../../types/math';
import { gwaWa, iGa, eunNeun } from '../../utils/koreanJosa';
import {
  randInt,
  shuffle,
  pickUnique,
  makeSpecialTarget,
  makeSpecialBase,
} from './shared';

export const SPECIAL_TARGETS_G3_4 = {
  unit1_3_1_special: makeSpecialTarget(
    'unit1_3_1_special',
    101,
    10,
    '[특화] 0이 있는 세 자리 뺄셈 (403−158)',
    '[특화] 0이 있는 세 자리 뺄셈',
    '십의 자리가 0이거나 끝이 00인 연속 받아내림 세 자리 뺄셈 집중 훈련',
    '403 − 158, 500 − 236'
  ),
  unit2_3_1_special: makeSpecialTarget(
    'unit2_3_1_special',
    102,
    7,
    '[특화] 그림으로 찾는 선·직각·사각형',
    '[특화] 그림으로 찾는 평면도형',
    '도형 그림을 보고 선분·반직선·직선, 직각 개수, 사각형 변의 길이 집중 찾기',
    '그림 보고 도형 이름·변의 길이 구하기'
  ),
  unit3_3_1_special: makeSpecialTarget(
    'unit3_3_1_special',
    103,
    7,
    '[특화] 곱셈·나눗셈 관계와 빈칸(□)',
    '[특화] 곱셈·나눗셈 관계와 □',
    '묶음 그림·곱셈식과 나눗셈식의 관계 및 □ ÷ 4 = 7 역산 빈칸 집중 훈련',
    '□ ÷ 4 = 7, 36 ÷ □ = 9'
  ),
  unit4_3_1_special: makeSpecialTarget(
    'unit4_3_1_special',
    104,
    6,
    '[특화] 올림수 실수 잡기 (두×한 집중)',
    '[특화] 올림수 실수 잡기',
    '일의 자리 올림수 더하기를 놓치기 쉬운 (두 자리)×(한 자리) 세로 곱셈 집중 훈련',
    '27 × 3, 68 × 4'
  ),
  unit5_3_1_special: makeSpecialTarget(
    'unit5_3_1_special',
    105,
    9,
    '[특화] 눈금자·시계 읽기와 60진법 계산',
    '[특화] 눈금자·시계와 60진법',
    '눈금자(cm·mm)·시계(시·분·초) 읽기와 1분=60초 받아올림·내림 집중 훈련',
    '4 cm 7 mm = □ mm, 1분 40초 + 35초'
  ),
  unit6_3_1_special: makeSpecialTarget(
    'unit6_3_1_special',
    106,
    8,
    '[특화] 단위분수 비교와 소수 수직선',
    '[특화] 단위분수와 소수 수직선',
    '분모가 클수록 작아지는 단위분수 비교 막대와 소수 수직선 읽기 집중 훈련',
    '1/3 ○ 1/5, 수직선 위 1.4 읽기'
  ),
  unit1_special: makeSpecialTarget(
    'unit1_special',
    1,
    10,
    '[특화] 0이 있는 곱셈과 자리 맞추기',
    '[특화] 0이 있는 곱셈·자리 맞추기',
    '206×4처럼 중간에 0이 있는 곱셈과 34×20, 24×13 자리 맞춤 집중 훈련',
    '206 × 4, 34 × 20, 24 × 13'
  ),
  div_special: makeSpecialTarget(
    'div_special',
    undefined,
    undefined,
    '[특화] 몫에 0이 있는 나눗셈과 나머지 점검',
    '[특화] 몫의 0과 나머지 점검',
    '618÷6, 843÷4처럼 몫에 0을 빠뜨리기 쉬운 나눗셈과 나머지 조건·검산 집중 훈련',
    '618 ÷ 6 = 103, 843 ÷ 4 = 210…3'
  ),
  unit3_special: makeSpecialTarget(
    'unit3_special',
    3,
    5,
    '[특화] 그림으로 푸는 원의 반지름·지름',
    '[특화] 그림으로 푸는 원',
    '원의 중심·반지름·지름 그림과 정사각형 속 원·나란히 놓인 두 원 문제 집중 훈련',
    '정사각형 안의 원, 두 원 전체 길이'
  ),
  unit5_special: makeSpecialTarget(
    'unit5_special',
    5,
    9,
    '[특화] 0 빠뜨리기 쉬운 단위 변환 (L·mL, kg·g)',
    '[특화] 0 함정 단위 변환',
    '비커·저울 눈금 읽기와 3 kg 50 g = 3050 g처럼 중간 0을 빠뜨리기 쉬운 변환 집중',
    '3 kg 50 g = □ g, 4080 mL = □ L □ mL'
  ),
  unit6_special: makeSpecialTarget(
    'unit6_special',
    6,
    5,
    '[특화] 그림그래프 단위 읽기와 합·차',
    '[특화] 그림그래프 읽기와 합·차',
    '큰 그림(10명)·작은 그림(1명) 그림그래프 표를 읽고 합·차·비교까지 한 번에 훈련',
    '그림그래프 보고 항목 수·합·차 구하기'
  ),
  unit_4_1_1_special: makeSpecialTarget(
    'unit_4_1_1_special',
    4101,
    7,
    '[특화] 0이 숨은 큰 수 읽고 쓰기와 자릿값 함정',
    '[특화] 0 함정 큰 수·자릿값',
    '네 자리씩 끊는 자릿값 표 읽기·쓰기, 중간에 0이 숨은 큰 수 쓰기, 같은 숫자의 자릿값·배수 비교, 자릿수 함정 크기 비교와 경계 뛰어 세기 집중 훈련',
    '3억 508만 40 → 305080040, 9850000 ○ 10200000'
  ),
  unit_4_1_2_special: makeSpecialTarget(
    'unit_4_1_2_special',
    4102,
    7,
    '[특화] 각도기 양쪽 눈금 함정과 삼각형·사각형 빈칸',
    '[특화] 각도기 함정·도형 각',
    '왼쪽 0° 바깥쪽 눈금 혼동 방지, 일직선 180° 빈칸, 직각(90°)이 숨은 삼각형(180°)과 사각형(360°) 빈칸 각 집중 훈련',
    '왼쪽 0° 각도기 읽기, 180°−(90°+35°), 360°−(90°+90°+115°)'
  ),
  unit_4_1_3_special: makeSpecialTarget(
    'unit_4_1_3_special',
    4103,
    8,
    '[특화] 몫 어림하기와 끝자리 0 곱셈·나눗셈',
    '[특화] 몫 어림·0 곱셈나눗셈',
    '끝자리 0 곱셈 비교, □ 안에 들어갈 가장 큰 수(몫 어림), 세÷두 몫의 자릿수 판별 및 검산 집중 훈련',
    '234 × 20, 24 × □ < 110, 252 ÷ 36 몫의 자릿수'
  ),
  unit1_4_2_special: makeSpecialTarget(
    'unit1_4_2_special',
    4201,
    10,
    '[특화] 자연수 받아내림과 분수 빈칸(□)',
    '[특화] 자연수 받아내림과 □',
    '자연수에서 1을 분모만큼 받아내림하는 원리, 10진법 받아내림 오개념 방지, 분수 덧뺄셈 빈칸(□) 역산 집중 훈련',
    '3 = 2와 □/5, 3과 1/6 − 1과 5/6, 1과 2/5 + □ = 3과 1/5'
  ),
  unit3_4_2_special: makeSpecialTarget(
    'unit3_4_2_special',
    4203,
    10,
    '[특화] 자릿수 다른 소수와 소수점 함정',
    '[특화] 자릿수 다른 소수·□',
    '자릿수가 다른 소수 크기 비교, 끝자리 0 생략, 자연수 − 소수 받아내림, 소수 빈칸(□) 역산 집중 훈련',
    '0.7 ○ 0.65, 1.35 + 0.45 = 1.8, 3 − 0.45, 1.4 + □ = 2.15'
  ),
} as const;

export function generateSpecialProblemsG3_4(targetId: string): Problem[] | null {
  const base = makeSpecialBase;
  switch (targetId) {
    case 'unit1_3_1_special': {
      const midZero = pickUnique(
        [
          { a: 403, b: 158 },
          { a: 502, b: 267 },
          { a: 604, b: 289 },
          { a: 701, b: 345 },
          { a: 805, b: 468 },
          { a: 903, b: 547 },
        ],
        4
      );
      const doubleZero = pickUnique(
        [
          { a: 400, b: 165 },
          { a: 500, b: 238 },
          { a: 600, b: 247 },
          { a: 700, b: 356 },
          { a: 800, b: 429 },
          { a: 900, b: 574 },
        ],
        4
      );
      return [
        ...midZero.map((item, idx) =>
          base(idx + 1, '십의 자리 0 뺄셈', {
            type: 'subtraction',
            format: 'vertical',
            num1: item.a,
            num2: item.b,
            answer: item.a - item.b,
            hasBorrowing: true,
            displayStr: `${item.a} - ${item.b}`,
            answerStr: `${item.a - item.b}`,
          })
        ),
        ...doubleZero.map((item, idx) =>
          base(5 + idx, '끝자리 00 뺄셈', {
            type: 'subtraction',
            format: 'vertical',
            num1: item.a,
            num2: item.b,
            answer: item.a - item.b,
            hasBorrowing: true,
            displayStr: `${item.a} - ${item.b}`,
            answerStr: `${item.a - item.b}`,
          })
        ),
      ];
    }

    case 'unit2_3_1_special': {
      const part1: Problem[] = [
        base(1, '선의 종류', {
          questionText: '그림의 선 이름을 쓰세요. (선분 / 반직선 / 직선)',
          displayStr: '그림의 선 이름을 쓰세요.',
          answerStr: '반직선 ㄱㄴ',
          mathVisual: { kind: 'plane-figure', figure: 'ray', labels: ['ㄱ', 'ㄴ'] },
        }),
        base(2, '선의 종류', {
          questionText: '그림의 선 이름을 쓰세요. (선분 / 반직선 / 직선)',
          displayStr: '그림의 선 이름을 쓰세요.',
          answerStr: '직선 ㄱㄴ',
          mathVisual: { kind: 'plane-figure', figure: 'line', labels: ['ㄱ', 'ㄴ'] },
        }),
        base(3, '각과 꼭짓점', {
          questionText: '이 각의 꼭짓점은 점 [   ]입니다.',
          displayStr: '이 각의 꼭짓점은 점 [   ]입니다.',
          answerStr: 'ㄴ',
          mathVisual: { kind: 'plane-figure', figure: 'angle', labels: ['ㄱ', 'ㄴ', 'ㄷ'] },
        }),
        base(4, '직각 찾기', {
          questionText: '도형 안에 있는 직각은 모두 몇 개인가요?',
          displayStr: '도형 안에 있는 직각은 모두 몇 개인가요?',
          answerStr: '2개',
          mathVisual: { kind: 'plane-figure', figure: 'trapezoid' },
        }),
      ];
      const rectA = randInt(7, 12);
      const rectB = randInt(3, 6);
      const sqA = randInt(5, 9);
      const part2: Problem[] = [
        base(5, '직각삼각형', {
          questionText: '이 도형의 이름은 무엇인가요?',
          displayStr: '이 도형의 이름은 무엇인가요?',
          answerStr: '직각삼각형',
          mathVisual: { kind: 'plane-figure', figure: 'right-triangle' },
        }),
        base(6, '직사각형 성질', {
          questionText: '직사각형의 빈칸 변의 길이는 몇 cm인가요?',
          displayStr: '직사각형의 빈칸 변의 길이는 몇 cm인가요?',
          answerStr: `${rectA} cm`,
          mathVisual: {
            kind: 'plane-figure',
            figure: 'rect-sides',
            sideA: rectA,
            sideB: rectB,
            missingSide: 'a',
          },
        }),
        base(7, '정사각형 성질', {
          questionText: '정사각형의 빈칸 변의 길이는 몇 cm인가요?',
          displayStr: '정사각형의 빈칸 변의 길이는 몇 cm인가요?',
          answerStr: `${sqA} cm`,
          mathVisual: {
            kind: 'plane-figure',
            figure: 'square-sides',
            sideA: sqA,
            missingSide: 'b',
          },
        }),
        base(8, '사각형 개념', {
          questionText: '네 각이 모두 직각이고 네 변의 길이가 모두 같은 사각형은 무엇인가요?',
          displayStr: '네 각이 모두 직각이고 네 변의 길이가 모두 같은 사각형은 무엇인가요?',
          answerStr: '정사각형',
          mathVisual: { kind: 'plane-figure', figure: 'square' },
        }),
      ];
      return [...part1, ...part2];
    }

    case 'unit3_3_1_special': {
      const grpItems = pickUnique(
        [
          { g: 3, p: 4 },
          { g: 4, p: 5 },
          { g: 3, p: 6 },
          { g: 5, p: 4 },
        ],
        2
      );
      const relItems = pickUnique(
        [
          { a: 6, b: 7 },
          { a: 8, b: 4 },
          { a: 7, b: 9 },
          { a: 6, b: 8 },
        ],
        2
      );
      const invItems = pickUnique(
        [
          { d: 4, q: 7 },
          { d: 6, q: 8 },
          { d: 7, q: 5 },
          { d: 8, q: 9 },
          { d: 9, q: 6 },
          { d: 5, q: 8 },
        ],
        4
      );

      return [
        ...grpItems.map((it, idx) => {
          const total = it.g * it.p;
          const q = `${total}개를 ${it.p}개씩 묶으면 ${total} ÷ ${it.p} = [   ]묶음입니다.`;
          return base(idx + 1, '그림과 나눗셈', {
            questionText: q,
            displayStr: q,
            answerStr: `${it.g}`,
            mathVisual: { kind: 'grouped-items', groups: it.g, perGroup: it.p, shape: 'circle' },
          });
        }),
        ...relItems.map((it, idx) => {
          const prod = it.a * it.b;
          const q = `${it.a} × ${it.b} = ${prod}  ➔  ${prod} ÷ ${it.a} = [   ],  ${prod} ÷ ${it.b} = [   ]`;
          return base(3 + idx, '곱셈·나눗셈 관계', {
            questionText: q,
            displayStr: q,
            answerStr: `${it.b}, ${it.a}`,
          });
        }),
        ...invItems.map((it, idx) => {
          const prod = it.d * it.q;
          const askDividend = idx < 2;
          const q = askDividend
            ? `빈칸에 알맞은 수를 구하세요.\n□ ÷ ${it.d} = ${it.q}`
            : `빈칸에 알맞은 수를 구하세요.\n${prod} ÷ □ = ${it.q}`;
          return base(5 + idx, '빈칸(□) 역산', {
            questionText: q,
            displayStr: q,
            answerStr: `${askDividend ? prod : it.d}`,
          });
        }),
      ];
    }

    case 'unit4_3_1_special': {
      const onesCarry = pickUnique(
        [
          { a: 17, b: 4 },
          { a: 18, b: 5 },
          { a: 26, b: 3 },
          { a: 19, b: 4 },
          { a: 28, b: 3 },
          { a: 16, b: 6 },
        ],
        4
      );
      const multiCarry = pickUnique(
        [
          { a: 68, b: 4 },
          { a: 76, b: 5 },
          { a: 59, b: 7 },
          { a: 84, b: 6 },
          { a: 79, b: 8 },
          { a: 67, b: 9 },
        ],
        4
      );
      return [
        ...onesCarry.map((item, idx) =>
          base(idx + 1, '일의 자리 올림 집중', {
            type: 'multiplication',
            format: 'vertical',
            num1: item.a,
            num2: item.b,
            answer: item.a * item.b,
            hasCarrying: true,
            displayStr: `${item.a} × ${item.b}`,
            answerStr: `${item.a * item.b}`,
          })
        ),
        ...multiCarry.map((item, idx) =>
          base(5 + idx, '연속 올림 집중', {
            type: 'multiplication',
            format: 'vertical',
            num1: item.a,
            num2: item.b,
            answer: item.a * item.b,
            hasCarrying: true,
            displayStr: `${item.a} × ${item.b}`,
            answerStr: `${item.a * item.b}`,
          })
        ),
      ];
    }

    case 'unit5_3_1_special': {
      const rulerMm = pickUnique([26, 34, 38, 43, 47, 52], 2);
      const clocks = pickUnique(
        [
          { h: 2, m: 15, s: 25 },
          { h: 4, m: 30, s: 40 },
          { h: 7, m: 20, s: 10 },
          { h: 9, m: 45, s: 35 },
          { h: 10, m: 10, s: 50 },
        ],
        2
      );
      const p1to4: Problem[] = [
        base(1, '눈금자 읽기', {
          questionText: '연필의 길이는 [   ] cm [   ] mm입니다.',
          displayStr: '연필의 길이는 [   ] cm [   ] mm입니다.',
          answerStr: `${Math.floor(rulerMm[0] / 10)} cm ${rulerMm[0] % 10} mm`,
          mathVisual: { kind: 'ruler', totalMm: rulerMm[0] },
        }),
        base(2, '눈금자 변환', {
          questionText: '연필의 길이는 모두 몇 mm인가요?',
          displayStr: '연필의 길이는 모두 몇 mm인가요?',
          answerStr: `${rulerMm[1]} mm`,
          mathVisual: { kind: 'ruler', totalMm: rulerMm[1] },
        }),
        ...clocks.map((c, idx) =>
          base(3 + idx, '시계 읽기', {
            questionText: '시계가 가리키는 시각은 [   ]시 [   ]분 [   ]초입니다.',
            displayStr: '시계가 가리키는 시각은 [   ]시 [   ]분 [   ]초입니다.',
            answerStr: `${c.h}시 ${c.m}분 ${c.s}초`,
            mathVisual: { kind: 'clock', hour: c.h, minute: c.m, second: c.s },
          })
        ),
      ];

      const timeOps = pickUnique(
        [
          { q: '1분 40초 + 35초 = [   ]분 [   ]초', a: '2분 15초' },
          { q: '2분 45초 + 1분 30초 = [   ]분 [   ]초', a: '4분 15초' },
          { q: '3분 20초 − 50초 = [   ]분 [   ]초', a: '2분 30초' },
          { q: '4분 15초 − 1분 40초 = [   ]분 [   ]초', a: '2분 35초' },
          { q: '2분 50초 + 25초 = [   ]분 [   ]초', a: '3분 15초' },
          { q: '5분 10초 − 2분 35초 = [   ]분 [   ]초', a: '2분 35초' },
        ],
        4
      );
      const p5to8 = timeOps.map((t, idx) =>
        base(5 + idx, '60진법 시간 계산', {
          questionText: t.q,
          displayStr: t.q,
          answerStr: t.a,
        })
      );
      return [...p1to4, ...p5to8];
    }

    case 'unit6_3_1_special': {
      const unitPairs = pickUnique(
        [
          { d1: 2, d2: 4 },
          { d1: 3, d2: 5 },
          { d1: 6, d2: 3 },
          { d1: 4, d2: 8 },
          { d1: 7, d2: 4 },
          { d1: 5, d2: 8 },
        ],
        4
      );
      const p1to4 = unitPairs.map((pair, idx) => {
        const sym = pair.d1 < pair.d2 ? '>' : '<';
        return base(idx + 1, '단위분수 비교', {
          questionText: `1/${pair.d1} ○ 1/${pair.d2}`,
          displayStr: `1/${pair.d1} ○ 1/${pair.d2}`,
          answerStr: sym,
          mathVisual: {
            kind: 'fraction-compare-bars',
            leftDenom: pair.d1,
            leftNum: 1,
            rightDenom: pair.d2,
            rightNum: 1,
          },
        });
      });

      const decItems = pickUnique(
        [
          { min: 0, max: 1, t: 3 },
          { min: 0, max: 1, t: 7 },
          { min: 0, max: 2, t: 14 },
          { min: 1, max: 3, t: 16 },
          { min: 0, max: 2, t: 18 },
          { min: 1, max: 3, t: 12 },
        ],
        4
      );
      const p5to8 = decItems.map((d, idx) => {
        const val = ((d.min * 10 + d.t) / 10).toFixed(1);
        return base(5 + idx, '소수 수직선 읽기', {
          questionText: '화살표가 가리키는 수를 소수로 쓰세요.',
          displayStr: '화살표가 가리키는 수를 소수로 쓰세요.',
          answerStr: val,
          mathVisual: {
            kind: 'decimal-number-line',
            minWhole: d.min,
            maxWhole: d.max,
            targetTenths: d.t,
          },
        });
      });
      return [...p1to4, ...p5to8];
    }

    case 'unit1_special': {
      const midZeros = pickUnique(
        [
          { a: 206, b: 4 },
          { a: 308, b: 5 },
          { a: 407, b: 3 },
          { a: 509, b: 6 },
          { a: 604, b: 7 },
          { a: 705, b: 4 },
        ],
        4
      );
      const placeTraps = pickUnique(
        [
          { a: 34, b: 20 },
          { a: 46, b: 30 },
          { a: 24, b: 13 },
          { a: 32, b: 14 },
          { a: 27, b: 15 },
          { a: 38, b: 24 },
        ],
        4
      );
      return [
        ...midZeros.map((item, idx) =>
          base(idx + 1, '중간 0 곱셈', {
            type: 'multiplication',
            format: 'vertical',
            num1: item.a,
            num2: item.b,
            answer: item.a * item.b,
            hasCarrying: true,
            displayStr: `${item.a} × ${item.b}`,
            answerStr: `${item.a * item.b}`,
          })
        ),
        ...placeTraps.map((item, idx) =>
          base(5 + idx, '자리 맞춤 곱셈', {
            type: 'multiplication',
            format: 'vertical',
            num1: item.a,
            num2: item.b,
            answer: item.a * item.b,
            hasCarrying: true,
            displayStr: `${item.a} × ${item.b}`,
            answerStr: `${item.a * item.b}`,
          })
        ),
      ];
    }

    case 'div_special': {
      const zeroQ = pickUnique(
        [
          { a: 618, b: 6 },
          { a: 412, b: 4 },
          { a: 915, b: 3 },
          { a: 825, b: 4 },
          { a: 843, b: 4 },
          { a: 962, b: 3 },
          { a: 554, b: 5 },
          { a: 650, b: 5 },
        ],
        4
      );
      const p1to4 = zeroQ.map((item, idx) => {
        const q = Math.floor(item.a / item.b);
        const r = item.a % item.b;
        return base(idx + 1, '몫에 0 있는 나눗셈', {
          type: 'division',
          format: 'vertical',
          num1: item.a,
          num2: item.b,
          answer: q,
          remainder: r,
          hasRemainder: r > 0,
          displayStr: `${item.a} ÷ ${item.b}`,
          answerStr: r > 0 ? `${q} 나머지 ${r}` : `${q}`,
        });
      });

      const remChecks = pickUnique(
        [
          { q: '어떤 수를 5로 나누었을 때, 나머지가 될 수 있는 가장 큰 수는?', a: '4' },
          { q: '어떤 수를 7로 나누었을 때, 나머지가 될 수 있는 가장 큰 수는?', a: '6' },
          { q: '어떤 수를 8로 나누었을 때, 나머지가 될 수 있는 수는 모두 몇 개인가요? (0 제외)', a: '7개' },
          { q: '47 ÷ 4 = 11 … 3의 검산식: 4 × [   ] + 3 = 47', a: '11' },
          { q: '53 ÷ 6 = 8 … 5의 검산식: 6 × 8 + [   ] = 53', a: '5' },
          { q: '□ ÷ 4 = 12 … 3일 때, □ 안에 알맞은 수는?', a: '51' },
        ],
        4
      );
      const p5to8 = remChecks.map((item, idx) =>
        base(5 + idx, '나머지·검산 점검', {
          questionText: item.q,
          displayStr: item.q,
          answerStr: item.a,
        })
      );
      return [...p1to4, ...p5to8];
    }

    case 'unit3_special': {
      const r1 = randInt(4, 9);
      const d2 = randInt(4, 9) * 2;
      const sqR = randInt(4, 8);
      const sqR2 = randInt(3, 7);
      const twoR = randInt(3, 6);
      const compR = randInt(4, 8);
      return [
        base(1, '원의 구성 요소', {
          questionText: '그림에서 ㉠이 가리키는 점의 이름은 무엇인가요?',
          displayStr: '그림에서 ㉠이 가리키는 점의 이름은 무엇인가요?',
          answerStr: '원의 중심',
          mathVisual: { kind: 'circle-diagram', variant: 'parts-center' },
        }),
        base(2, '원의 구성 요소', {
          questionText: '그림에서 선분 ㉠의 이름은 무엇인가요? (반지름 / 지름)',
          displayStr: '그림에서 선분 ㉠의 이름은 무엇인가요?',
          answerStr: '지름',
          mathVisual: { kind: 'circle-diagram', variant: 'parts-diameter' },
        }),
        base(3, '반지름 → 지름', {
          questionText: '이 원의 지름은 몇 cm인가요?',
          displayStr: '이 원의 지름은 몇 cm인가요?',
          answerStr: `${r1 * 2} cm`,
          mathVisual: { kind: 'circle-diagram', variant: 'radius-to-diameter', radiusCm: r1 },
        }),
        base(4, '지름 → 반지름', {
          questionText: '이 원의 반지름은 몇 cm인가요?',
          displayStr: '이 원의 반지름은 몇 cm인가요?',
          answerStr: `${d2 / 2} cm`,
          mathVisual: { kind: 'circle-diagram', variant: 'diameter-to-radius', diameterCm: d2 },
        }),
        base(5, '정사각형 안의 원', {
          questionText: '정사각형 안에 꼭 맞는 원입니다. 정사각형 한 변의 길이는 몇 cm인가요?',
          displayStr: '정사각형 한 변의 길이는 몇 cm인가요?',
          answerStr: `${sqR * 2} cm`,
          mathVisual: { kind: 'circle-diagram', variant: 'circle-in-square', radiusCm: sqR, ask: 'square-side' },
        }),
        base(6, '정사각형 안의 원', {
          questionText: '정사각형 한 변이 ' + (sqR2 * 2) + ' cm일 때, 원의 반지름은 몇 cm인가요?',
          displayStr: '원의 반지름은 몇 cm인가요?',
          answerStr: `${sqR2} cm`,
          mathVisual: { kind: 'circle-diagram', variant: 'circle-in-square', radiusCm: sqR2, ask: 'radius' },
        }),
        base(7, '나란히 놓인 두 원', {
          questionText: '크기가 같은 두 원이 나란히 있습니다. 전체 가로 길이는 몇 cm인가요?',
          displayStr: '전체 가로 길이는 몇 cm인가요?',
          answerStr: `${twoR * 4} cm`,
          mathVisual: { kind: 'circle-diagram', variant: 'two-circles', radiusCm: twoR },
        }),
        base(8, '컴퍼스로 원 그리기', {
          questionText: `컴퍼스를 ${compR} cm 벌려 그린 원의 지름은 몇 cm인가요?`,
          displayStr: `컴퍼스를 ${compR} cm 벌려 그린 원의 지름은 몇 cm인가요?`,
          answerStr: `${compR * 2} cm`,
          mathVisual: { kind: 'circle-diagram', variant: 'compass', radiusCm: compR },
        }),
      ];
    }

    case 'unit5_special': {
      const beakers = pickUnique(
        [
          { l: 1, ml: 300 },
          { l: 1, ml: 600 },
          { l: 2, ml: 400 },
          { l: 2, ml: 700 },
        ],
        2
      );
      const scales = pickUnique(
        [
          { kg: 1, g: 500 },
          { kg: 2, g: 300 },
          { kg: 2, g: 800 },
          { kg: 3, g: 200 },
        ],
        2
      );
      const zeroTraps = pickUnique(
        [
          {
            q: '3 kg 50 g을 g으로 나타내세요.\n3 kg 50 g =',
            a: '3050',
            tpl: { slots: [{ unit: 'g', answer: '3050' }] },
          },
          {
            q: '4 L 80 mL를 mL로 나타내세요.\n4 L 80 mL =',
            a: '4080',
            tpl: { slots: [{ unit: 'mL', answer: '4080' }] },
          },
          {
            q: '2 kg 5 g을 g으로 나타내세요.\n2 kg 5 g =',
            a: '2005',
            tpl: { slots: [{ unit: 'g', answer: '2005' }] },
          },
          {
            q: '5 L 9 mL를 mL로 나타내세요.\n5 L 9 mL =',
            a: '5009',
            tpl: { slots: [{ unit: 'mL', answer: '5009' }] },
          },
          {
            q: '4060 g을 kg과 g으로 나타내세요.\n4060 g =',
            a: '4 kg 60 g',
            tpl: { slots: [{ unit: 'kg', answer: '4' }, { unit: 'g', answer: '60' }] },
          },
          {
            q: '3070 mL를 L와 mL로 나타내세요.\n3070 mL =',
            a: '3 L 70 mL',
            tpl: { slots: [{ unit: 'L', answer: '3' }, { unit: 'mL', answer: '70' }] },
          },
          {
            q: '6008 g을 kg과 g으로 나타내세요.\n6008 g =',
            a: '6 kg 8 g',
            tpl: { slots: [{ unit: 'kg', answer: '6' }, { unit: 'g', answer: '8' }] },
          },
          {
            q: '2090 mL를 L와 mL로 나타내세요.\n2090 mL =',
            a: '2 L 90 mL',
            tpl: { slots: [{ unit: 'L', answer: '2' }, { unit: 'mL', answer: '90' }] },
          },
        ],
        4
      );
      return [
        ...beakers.map((b, idx) =>
          base(idx + 1, '비커 눈금 변환', {
            questionText: `비커의 들이를 mL로 나타내세요.\n${b.l} L ${b.ml} mL =`,
            displayStr: `비커의 들이를 mL로 나타내세요.\n${b.l} L ${b.ml} mL =`,
            answerStr: `${b.l * 1000 + b.ml}`,
            mathVisual: { kind: 'beaker', liters: b.l, ml: b.ml, maxLiters: 3 },
            answerTemplate: { slots: [{ unit: 'mL', answer: `${b.l * 1000 + b.ml}` }] },
          })
        ),
        ...scales.map((s, idx) =>
          base(3 + idx, '저울 눈금 변환', {
            questionText: `저울의 무게를 g으로 나타내세요.\n${s.kg} kg ${s.g} g =`,
            displayStr: `저울의 무게를 g으로 나타내세요.\n${s.kg} kg ${s.g} g =`,
            answerStr: `${s.kg * 1000 + s.g}`,
            mathVisual: { kind: 'scale', kg: s.kg, g: s.g, maxKg: 4 },
            answerTemplate: { slots: [{ unit: 'g', answer: `${s.kg * 1000 + s.g}` }] },
          })
        ),
        ...zeroTraps.map((t, idx) =>
          base(5 + idx, '0 함정 단위 변환', {
            questionText: t.q,
            displayStr: t.q,
            answerStr: t.a,
            answerTemplate: t.tpl,
          })
        ),
      ];
    }

    case 'unit6_special': {
      const sets = pickUnique(
        [
          { r1: { label: '사과', value: 24 }, r2: { label: '포도', value: 13 } },
          { r1: { label: '축구', value: 32 }, r2: { label: '피구', value: 15 } },
          { r1: { label: '강아지', value: 25 }, r2: { label: '고양이', value: 14 } },
          { r1: { label: '딸기', value: 31 }, r2: { label: '바나나', value: 23 } },
          { r1: { label: '독서', value: 22 }, r2: { label: '그림', value: 16 } },
          { r1: { label: '봄', value: 14 }, r2: { label: '가을', value: 25 } },
        ],
        4
      );
      const bigSets = pickUnique(
        [
          { r1: { label: '1반', value: 230 }, r2: { label: '2반', value: 140 } },
          { r1: { label: '우유', value: 320 }, r2: { label: '주스', value: 210 } },
          { r1: { label: '장미', value: 250 }, r2: { label: '튤립', value: 130 } },
          { r1: { label: '민트', value: 150 }, r2: { label: '초코', value: 320 } },
        ],
        4
      );

      const p1to4 = sets.map((s, idx) => {
        const targetRow = idx % 2 === 0 ? s.r1 : s.r2;
        return base(idx + 1, '그림그래프 읽기', {
          questionText: `${targetRow.label} 항목의 학생은 모두 몇 명인가요?`,
          displayStr: `${targetRow.label} 항목의 학생은 모두 몇 명인가요?`,
          answerStr: `${targetRow.value}명`,
          mathVisual: {
            kind: 'picture-graph',
            bigValue: 10,
            smallValue: 1,
            unitName: '명',
            rows: [s.r1, s.r2],
          },
        });
      });

      const p5to8 = bigSets.map((s, idx) => {
        const isSum = idx % 2 === 0;
        const ans = isSum
          ? s.r1.value + s.r2.value
          : Math.abs(s.r1.value - s.r2.value);
        const prompt = isSum
          ? `${s.r1.label}${gwaWa(s.r1.label)} ${s.r2.label}의 학생은 모두 몇 명인가요?`
          : `${s.r1.label}${gwaWa(s.r1.label)} ${s.r2.label}의 학생 수 차는 몇 명인가요?`;
        return base(5 + idx, isSum ? '그림그래프 합' : '그림그래프 차', {
          questionText: prompt,
          displayStr: prompt,
          answerStr: `${ans}명`,
          mathVisual: {
            kind: 'picture-graph',
            bigValue: 100,
            smallValue: 10,
            unitName: '명',
            rows: [s.r1, s.r2],
          },
        });
      });
      return [...p1to4, ...p5to8];
    }

    case 'unit1_4_2_special': {
      const fmtMixed = (w: number, n: number, d: number) => `${w}${gwaWa(w)} ${n}/${d}`;

      // 1~2번: 자연수 1 받아내림 변환 (분수 막대 도식 포함)
      const p1Pool = pickUnique(
        [
          { w: 2, d: 4 },
          { w: 2, d: 5 },
          { w: 3, d: 4 },
          { w: 3, d: 5 },
          { w: 3, d: 6 },
        ],
        1
      )[0];
      const p2Pool = pickUnique(
        [
          { w: 2, n: 1, d: 5 },
          { w: 2, n: 2, d: 5 },
          { w: 2, n: 1, d: 6 },
          { w: 2, n: 2, d: 6 },
          { w: 3, n: 1, d: 4 },
          { w: 3, n: 2, d: 4 },
        ],
        1
      )[0];

      const p1 = base(1, '자연수 1 받아내림', {
        questionText: `${p1Pool.w} = ${p1Pool.w - 1}${gwaWa(p1Pool.w - 1)} [ ]/${p1Pool.d}`,
        displayStr: `${p1Pool.w} = ${p1Pool.w - 1}${gwaWa(p1Pool.w - 1)} [ ]/${p1Pool.d}`,
        answerStr: `${p1Pool.d}`,
        fractionVisual: {
          kind: 'fraction-bars',
          denom: p1Pool.d,
          num: p1Pool.w * p1Pool.d,
          totalCount: p1Pool.w * p1Pool.d,
          filledCount: p1Pool.w * p1Pool.d,
        },
      });

      const p2 = base(2, '대분수 1 받아내림', {
        questionText: `${fmtMixed(p2Pool.w, p2Pool.n, p2Pool.d)} = ${p2Pool.w - 1}${gwaWa(p2Pool.w - 1)} [ ]/${p2Pool.d}`,
        displayStr: `${fmtMixed(p2Pool.w, p2Pool.n, p2Pool.d)} = ${p2Pool.w - 1}${gwaWa(p2Pool.w - 1)} [ ]/${p2Pool.d}`,
        answerStr: `${p2Pool.d + p2Pool.n}`,
        fractionVisual: {
          kind: 'fraction-bars',
          denom: p2Pool.d,
          num: p2Pool.w * p2Pool.d + p2Pool.n,
          totalCount: (p2Pool.w + 1) * p2Pool.d,
          filledCount: p2Pool.w * p2Pool.d + p2Pool.n,
        },
      });

      // 3~4번: 자연수 − 진분수 / 자연수 − 대분수 (분수 막대 뺄셈 도식 포함)
      const p3Item = pickUnique(
        [
          { w: 2, n: 2, d: 5 },
          { w: 2, n: 3, d: 5 },
          { w: 2, n: 3, d: 6 },
          { w: 2, n: 1, d: 4 },
          { w: 2, n: 3, d: 4 },
        ],
        1
      )[0];
      const p4Item = pickUnique(
        [
          { w: 3, w2: 1, n: 2, d: 4 },
          { w: 3, w2: 1, n: 3, d: 5 },
          { w: 3, w2: 1, n: 2, d: 5 },
          { w: 3, w2: 1, n: 4, d: 6 },
        ],
        1
      )[0];

      const makeMixedAcc = (w: number, n: number, d: number) => [
        fmtMixed(w, n, d),
        `${w}과 ${n}/${d}`,
        `${w}와 ${n}/${d}`,
        `${w} ${n}/${d}`,
      ];

      const p3 = base(3, '자연수 − 진분수', {
        questionText: `${p3Item.w} − ${p3Item.n}/${p3Item.d} =`,
        displayStr: `${p3Item.w} − ${p3Item.n}/${p3Item.d} =`,
        answerStr: fmtMixed(p3Item.w - 1, p3Item.d - p3Item.n, p3Item.d),
        acceptedAnswers: makeMixedAcc(p3Item.w - 1, p3Item.d - p3Item.n, p3Item.d),
        fractionVisual: {
          kind: 'fraction-sub-bars',
          denom: p3Item.d,
          totalCount: p3Item.w * p3Item.d,
          filledCount: p3Item.w * p3Item.d,
          num1: p3Item.w * p3Item.d,
          subtractCount: p3Item.n,
        },
      });

      const p4 = base(4, '자연수 − 대분수', {
        questionText: `${p4Item.w} − ${fmtMixed(p4Item.w2, p4Item.n, p4Item.d)} =`,
        displayStr: `${p4Item.w} − ${fmtMixed(p4Item.w2, p4Item.n, p4Item.d)} =`,
        answerStr: fmtMixed(p4Item.w - 1 - p4Item.w2, p4Item.d - p4Item.n, p4Item.d),
        acceptedAnswers: makeMixedAcc(p4Item.w - 1 - p4Item.w2, p4Item.d - p4Item.n, p4Item.d),
        fractionVisual: {
          kind: 'fraction-sub-bars',
          denom: p4Item.d,
          totalCount: p4Item.w * p4Item.d,
          filledCount: p4Item.w * p4Item.d,
          num1: p4Item.w * p4Item.d,
          subtractCount: p4Item.w2 * p4Item.d + p4Item.n,
        },
      });

      // 5~6번: 받아내림 대분수 뺄셈 (분모만큼 빌려오기 집중)
      const borrowPairs = pickUnique(
        [
          { w1: 3, n1: 1, w2: 1, n2: 5, d: 6 },
          { w1: 4, n1: 2, w2: 2, n2: 5, d: 7 },
          { w1: 5, n1: 1, w2: 2, n2: 6, d: 8 },
          { w1: 4, n1: 2, w2: 1, n2: 7, d: 9 },
          { w1: 3, n1: 2, w2: 1, n2: 4, d: 5 },
          { w1: 5, n1: 3, w2: 2, n2: 6, d: 7 },
        ],
        2
      );
      const p5to6 = borrowPairs.map((it, idx) => {
        const remW = it.w1 - 1 - it.w2;
        const remN = it.d + it.n1 - it.n2;
        const ans = remW === 0 ? `${remN}/${it.d}` : fmtMixed(remW, remN, it.d);
        const q = `${fmtMixed(it.w1, it.n1, it.d)} − ${fmtMixed(it.w2, it.n2, it.d)} =`;
        return base(5 + idx, '받아내림 대분수 뺄셈', {
          questionText: q,
          displayStr: q,
          answerStr: ans,
          acceptedAnswers: remW === 0 ? [ans] : makeMixedAcc(remW, remN, it.d),
        });
      });

      // 7~8번: 분수 덧셈·뺄셈 빈칸(□) 역산
      const addBlank = pickUnique(
        [
          { w1: 1, n1: 2, ansW: 1, ansN: 4, d: 5 },
          { w1: 2, n1: 3, ansW: 1, ansN: 5, d: 7 },
          { w1: 1, n1: 4, ansW: 2, ansN: 3, d: 6 },
          { w1: 2, n1: 5, ansW: 1, ansN: 6, d: 8 },
        ],
        1
      )[0];
      const sumTotalN = addBlank.n1 + addBlank.ansN;
      const sumW = addBlank.w1 + addBlank.ansW + Math.floor(sumTotalN / addBlank.d);
      const sumN = sumTotalN % addBlank.d;
      const q7 = `${fmtMixed(addBlank.w1, addBlank.n1, addBlank.d)} + [   ] = ${fmtMixed(sumW, sumN, addBlank.d)}`;
      const p7 = base(7, '분수 덧셈 빈칸(□)', {
        questionText: q7,
        displayStr: q7,
        answerStr: fmtMixed(addBlank.ansW, addBlank.ansN, addBlank.d),
        acceptedAnswers: makeMixedAcc(addBlank.ansW, addBlank.ansN, addBlank.d),
      });

      const subBlank = pickUnique(
        [
          { w: 3, ansW: 1, ansN: 4, d: 6 },
          { w: 4, ansW: 1, ansN: 4, d: 7 },
          { w: 3, ansW: 1, ansN: 3, d: 5 },
          { w: 5, ansW: 2, ansN: 5, d: 8 },
        ],
        1
      )[0];
      const remW8 = subBlank.w - 1 - subBlank.ansW;
      const remN8 = subBlank.d - subBlank.ansN;
      const q8 = `${subBlank.w} − [   ] = ${fmtMixed(remW8, remN8, subBlank.d)}`;
      const p8 = base(8, '분수 뺄셈 빈칸(□)', {
        questionText: q8,
        displayStr: q8,
        answerStr: fmtMixed(subBlank.ansW, subBlank.ansN, subBlank.d),
        acceptedAnswers: makeMixedAcc(subBlank.ansW, subBlank.ansN, subBlank.d),
      });

      return [p1, p2, p3, p4, ...p5to6, p7, p8];
    }

    case 'unit3_4_2_special': {
      // 1~2번: 자릿수가 다른 소수 크기 비교 (길다고 크지 않다!)
      const cmpPairs = pickUnique(
        [
          { a: '0.7', b: '0.65', sym: '>' },
          { a: '1.4', b: '1.38', sym: '>' },
          { a: '2.09', b: '2.3', sym: '<' },
          { a: '0.8', b: '0.79', sym: '>' },
          { a: '3.5', b: '3.49', sym: '>' },
          { a: '1.07', b: '1.2', sym: '<' },
        ],
        2
      );
      const p1to2 = cmpPairs.map((item, idx) =>
        base(idx + 1, '자릿수 다른 소수 비교', {
          questionText: `${item.a} ○ ${item.b}`,
          displayStr: `${item.a} ○ ${item.b}`,
          answerStr: item.sym,
        })
      );

      // 3~4번: 끝자리 0 생략이 나오는 소수 덧셈·뺄셈 (세로셈)
      const zeroAdd = pickUnique(
        [
          { a: '1.35', b: '0.45', ans: '1.8' },
          { a: '2.65', b: '1.35', ans: '4' },
          { a: '1.74', b: '0.86', ans: '2.6' },
          { a: '2.48', b: '0.52', ans: '3' },
        ],
        1
      )[0];
      const zeroSub = pickUnique(
        [
          { a: '3.64', b: '1.14', ans: '2.5' },
          { a: '4.27', b: '1.87', ans: '2.4' },
          { a: '5.32', b: '2.72', ans: '2.6' },
          { a: '3.45', b: '1.45', ans: '2' },
        ],
        1
      )[0];

      const p3 = base(3, '끝자리 0 생략 덧셈', {
        type: 'addition',
        format: 'vertical',
        decimalMath: { op: '+', topStr: zeroAdd.a, bottomStr: zeroAdd.b, ansStr: zeroAdd.ans },
        displayStr: `${zeroAdd.a} + ${zeroAdd.b}`,
        answerStr: zeroAdd.ans,
      });
      const p4 = base(4, '끝자리 0 생략 뺄셈', {
        type: 'subtraction',
        format: 'vertical',
        decimalMath: { op: '-', topStr: zeroSub.a, bottomStr: zeroSub.b, ansStr: zeroSub.ans },
        displayStr: `${zeroSub.a} − ${zeroSub.b}`,
        answerStr: zeroSub.ans,
      });

      // 5~6번: 자연수 − 소수 두 자리 (소수점 숨김 함정)
      const natSubV = pickUnique(
        [
          { a: '3', b: '0.45', ans: '2.55' },
          { a: '4', b: '1.28', ans: '2.72' },
          { a: '5', b: '2.36', ans: '2.64' },
        ],
        1
      )[0];
      const natSubH = pickUnique(
        [
          { a: '6', b: '1.75', ans: '4.25' },
          { a: '3', b: '0.64', ans: '2.36' },
          { a: '5', b: '1.48', ans: '3.52' },
        ],
        1
      )[0];

      const p5 = base(5, '자연수 − 소수 (세로셈)', {
        type: 'subtraction',
        format: 'vertical',
        decimalMath: { op: '-', topStr: natSubV.a, bottomStr: natSubV.b, ansStr: natSubV.ans },
        displayStr: `${natSubV.a} − ${natSubV.b}`,
        answerStr: natSubV.ans,
      });
      const p6 = base(6, '자연수 − 소수 (가로셈)', {
        questionText: `${natSubH.a} − ${natSubH.b} =`,
        displayStr: `${natSubH.a} − ${natSubH.b} =`,
        answerStr: natSubH.ans,
      });

      // 7~8번: 소수 덧셈·뺄셈 빈칸(□) 역산
      const addBlank = pickUnique(
        [
          { a: '1.4', total: '2.15', ans: '0.75' },
          { a: '0.8', total: '1.45', ans: '0.65' },
          { a: '2.3', total: '3.16', ans: '0.86' },
        ],
        1
      )[0];
      const subBlank = pickUnique(
        [
          { a: '3.2', rem: '1.45', ans: '1.75' },
          { a: '4.1', rem: '2.35', ans: '1.75' },
          { a: '5', rem: '2.64', ans: '2.36' },
        ],
        1
      )[0];

      const p7 = base(7, '소수 덧셈 빈칸(□)', {
        questionText: `${addBlank.a} + [   ] = ${addBlank.total}`,
        displayStr: `${addBlank.a} + [   ] = ${addBlank.total}`,
        answerStr: addBlank.ans,
      });
      const p8 = base(8, '소수 뺄셈 빈칸(□)', {
        questionText: `${subBlank.a} − [   ] = ${subBlank.rem}`,
        displayStr: `${subBlank.a} − [   ] = ${subBlank.rem}`,
        answerStr: subBlank.ans,
      });

      return [...p1to2, p3, p4, p5, p6, p7, p8];
    }
    case 'unit_4_1_3_special': {
      // 1~2번: 끝자리 0 곱셈 비교 (세×한 결과를 보고 세×몇십 구하기)
      const zeroMulPool = pickUnique(
        [
          { a: 234, d: 2 },
          { a: 312, d: 3 },
          { a: 145, d: 4 },
          { a: 206, d: 5 },
          { a: 308, d: 3 },
          { a: 415, d: 2 },
        ],
        2
      );
      const p1to2 = zeroMulPool.map((item, idx) => {
        const baseProd = item.a * item.d;
        const ans = baseProd * 10;
        const q = `${item.a} × ${item.d} = ${baseProd}일 때,<br>${item.a} × ${item.d * 10} = [   ]`;
        return base(idx + 1, '끝자리 0 곱셈', {
          questionText: q,
          displayStr: `${item.a} × ${item.d * 10}`,
          answerStr: String(ans),
        });
      });

      // 3~4번: 몫 어림하기 (□ 안에 들어갈 수 있는 가장 큰 자연수)
      const estPool = pickUnique(
        [
          { d: 24, q: 4, extra: 14 },
          { d: 32, q: 6, extra: 15 },
          { d: 19, q: 5, extra: 11 },
          { d: 43, q: 3, extra: 25 },
          { d: 28, q: 7, extra: 19 },
          { d: 36, q: 5, extra: 22 },
        ],
        2
      );
      const p3to4 = estPool.map((item, idx) => {
        const limit = item.d * item.q + item.extra;
        const q = `□ 안에 들어갈 수 있는 가장 큰 자연수는?<br>${item.d} × □ < ${limit}`;
        return base(3 + idx, '몫 어림하기', {
          questionText: q,
          displayStr: `${item.d} × □ < ${limit}`,
          answerStr: String(item.q),
        });
      });

      // 5~6번: (세 자리 수) ÷ (두 자리 수) 몫의 자릿수 판별
      const oneDigitCase = pickUnique(
        [
          { a: 252, b: 36 },
          { a: 315, b: 45 },
          { a: 288, b: 48 },
          { a: 196, b: 28 },
        ],
        1
      )[0];
      const twoDigitCase = pickUnique(
        [
          { a: 576, b: 24 },
          { a: 742, b: 35 },
          { a: 624, b: 26 },
          { a: 812, b: 29 },
        ],
        1
      )[0];
      const digitCases = shuffle([
        { ...oneDigitCase, ans: '한 자리' },
        { ...twoDigitCase, ans: '두 자리' },
      ]);
      const p5to6 = digitCases.map((item, idx) => {
        const q = `${item.a} ÷ ${item.b}의 몫은 몇 자리 수입니까?<br>(한 자리 / 두 자리)`;
        return base(5 + idx, '몫의 자릿수 판별', {
          questionText: q,
          displayStr: `${item.a} ÷ ${item.b} 몫의 자릿수`,
          answerStr: item.ans,
        });
      });

      // 7~8번: 나머지 조건 & 검산식으로 나누어지는 수 구하기
      const d7 = randInt(16, 38);
      const p7 = base(7, '나머지 조건 점검', {
        questionText: `어떤 수를 ${d7}로 나누었을 때 나올 수 있는<br>가장 큰 나머지는 얼마입니까?`,
        displayStr: `${d7}로 나눌 때 가장 큰 나머지`,
        answerStr: String(d7 - 1),
      });

      const d8 = randInt(14, 28);
      const q8 = randInt(11, 22);
      const r8 = randInt(3, d8 - 2);
      const ans8 = d8 * q8 + r8;
      const p8 = base(8, '나눗셈 검산', {
        questionText: `어떤 수를 ${d8}로 나누었더니 몫이 ${q8}이고<br>나머지가 ${r8}이었습니다. 어떤 수는 얼마입니까?`,
        displayStr: `${d8} × ${q8} + ${r8}`,
        answerStr: String(ans8),
      });

      return [...p1to2, ...p3to4, ...p5to6, p7, p8];
    }
    case 'unit_4_1_2_special': {
      // Q1~Q2: 왼쪽 0° 바깥쪽 눈금 함정 (예각 1 + 둔각 1)
      const leftAcute = pickUnique([35, 45, 55, 65], 1)[0];
      const leftObtuse = pickUnique([115, 125, 135, 145], 1)[0];
      // Q3~Q4: 일직선 180° 빈칸
      const straightTraps = pickUnique(
        [
          { left: 125, right: 55, missing: 'right' as const },
          { left: 135, right: 45, missing: 'left' as const },
          { left: 115, right: 65, missing: 'right' as const },
          { left: 145, right: 35, missing: 'left' as const },
        ],
        2
      );
      // Q5~Q6: 직각(90°)이 숨은 삼각형 180° 빈칸
      const triTraps = pickUnique(
        [
          { angles: [90, 35, null] as Array<number | null>, ans: 55 },
          { angles: [90, 25, null] as Array<number | null>, ans: 65 },
          { angles: [90, 40, null] as Array<number | null>, ans: 50 },
          { angles: [90, 55, null] as Array<number | null>, ans: 35 },
        ],
        2
      );
      // Q7~Q8: 직각 표시가 있는 사각형 360° 빈칸
      const quadTraps = pickUnique(
        [
          { angles: [90, 115, null, 90] as Array<number | null>, ans: 65 },
          { angles: [90, 65, null, 90] as Array<number | null>, ans: 115 },
          { angles: [90, 125, null, 90] as Array<number | null>, ans: 55 },
          { angles: [90, 75, null, 90] as Array<number | null>, ans: 105 },
        ],
        2
      );

      return [
        base(1, '왼쪽 0° 눈금 함정', {
          questionText: '왼쪽 기준선이 0°인 바깥쪽 눈금을 따라 읽으세요.',
          displayStr: `각도기 왼쪽 0° (${leftAcute}°)`,
          answerStr: `${leftAcute}°`,
          mathVisual: {
            kind: 'protractor',
            angleDeg: leftAcute,
            direction: 'left',
          },
        }),
        base(2, '왼쪽 0° 둔각 함정', {
          questionText: '둔각인지 예각인지 확인하고 정확한 각도를 쓰세요.',
          displayStr: `각도기 왼쪽 0° (${leftObtuse}°)`,
          answerStr: `${leftObtuse}°`,
          mathVisual: {
            kind: 'protractor',
            angleDeg: leftObtuse,
            direction: 'left',
          },
        }),
        ...straightTraps.map((s, idx) => {
          const ans = s.missing === 'left' ? s.left : s.right;
          return base(3 + idx, '일직선 180° 빈칸', {
            questionText: '일직선은 180°입니다. □ 안에 알맞은 각도를 구하세요.',
            displayStr: `180° − ${180 - ans}°`,
            answerStr: `${ans}°`,
            mathVisual: {
              kind: 'angle-figure',
              variant: 'straight-split',
              leftDeg: s.left,
              rightDeg: s.right,
              missingSide: s.missing,
            },
          });
        }),
        ...triTraps.map((t, idx) =>
          base(5 + idx, '직각 표시 삼각형 (180°)', {
            questionText: '직각 표시(90°)를 놓치지 말고 □°를 구하세요.',
            displayStr: `삼각형 직각 빈칸 (${t.ans}°)`,
            answerStr: `${t.ans}°`,
            mathVisual: {
              kind: 'angle-figure',
              variant: 'triangle-angles',
              angles: t.angles,
            },
          })
        ),
        ...quadTraps.map((q, idx) =>
          base(7 + idx, '직각 표시 사각형 (360°)', {
            questionText: '사각형 네 각의 합은 360°입니다. □°를 구하세요.',
            displayStr: `사각형 직각 빈칸 (${q.ans}°)`,
            answerStr: `${q.ans}°`,
            mathVisual: {
              kind: 'angle-figure',
              variant: 'quad-angles',
              angles: q.angles,
            },
          })
        ),
      ];
    }

    case 'unit_4_1_1_special': {
      const addCommas = (digits: string) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

      // 1번: 네 자리씩 끊은 자릿값 표 → 숫자로 쓰기 (중간 0 빠뜨림 방지 시각 발판)
      const tableToDigitPool = [
        { eok: '3', man: '0508', one: '0040', digits: '305080040' },
        { eok: '2', man: '0070', one: '0300', digits: '200700300' },
        { eok: '5', man: '0400', one: '0090', digits: '504000090' },
        { eok: '4', man: '0035', one: '0800', digits: '400350800' },
        { eok: '6', man: '0902', one: '0007', digits: '609020007' },
        { eok: '7', man: '0080', one: '0050', digits: '700800050' },
      ];
      const t1 = pickUnique(tableToDigitPool, 1)[0];
      const p1 = base(1, '4자리 자릿값 표 → 숫자', {
        questionText: '네 자리씩 끊은 표를 보고 큰 수를 숫자로 쓰세요.',
        displayStr: `자릿값 표 (${t1.eok}|${t1.man}|${t1.one})`,
        answerStr: t1.digits,
        acceptedAnswers: [t1.digits, addCommas(t1.digits)],
        mathVisual: {
          kind: 'pattern-table',
          caption: '네 자리씩 끊은 자릿값 표',
          headers: ['자리 묶음', '억', '만', '일'],
          rows: [['숫자', t1.eok, t1.man, t1.one]],
        },
      });

      // 2번: 네 자리씩 끊은 자릿값 표 → 단위 붙여 읽기 (앞의 0 생략하고 읽기)
      const tableToReadPool = [
        { eok: '4', man: '0070', one: '0300', read: '4억 70만 300' },
        { eok: '2', man: '0600', one: '0050', read: '2억 600만 50' },
        { eok: '8', man: '0045', one: '0200', read: '8억 45만 200' },
        { eok: '3', man: '0809', one: '0040', read: '3억 809만 40' },
        { eok: '5', man: '0030', one: '0080', read: '5억 30만 80' },
        { eok: '9', man: '0500', one: '0006', read: '9억 500만 6' },
      ].filter(item => !(item.eok === t1.eok && item.man === t1.man));
      const t2 = pickUnique(tableToReadPool, 1)[0];
      const p2 = base(2, '4자리 자릿값 표 → 읽기', {
        questionText: "표를 보고 큰 수를 '○억 ○만 ○' 꼴로 쓰세요.",
        displayStr: `자릿값 표 읽기 (${t2.eok}|${t2.man}|${t2.one})`,
        answerStr: t2.read,
        acceptedAnswers: [t2.read, t2.read.replace(/\s+/g, '')],
        mathVisual: {
          kind: 'pattern-table',
          caption: '네 자리씩 끊은 자릿값 표',
          headers: ['자리 묶음', '억', '만', '일'],
          rows: [['숫자', t2.eok, t2.man, t2.one]],
        },
      });

      // 3번: 표 없이 만 단위 중간 0 함정 쓰기
      const manZeroTraps = pickUnique(
        [
          { text: '308만 50', digits: '3080050' },
          { text: '5040만 70', digits: '50400070' },
          { text: '7005만 300', digits: '70050300' },
          { text: '2090만 6', digits: '20900006' },
          { text: '460만 80', digits: '4600080' },
          { text: '8030만 90', digits: '80300090' },
        ],
        1
      )[0];
      const p3 = base(3, '중간 0 함정 쓰기 (만)', {
        questionText: `중간에 0을 빠뜨리지 말고 숫자로 쓰세요.\n${manZeroTraps.text} = [   ]`,
        displayStr: `${manZeroTraps.text} = [   ]`,
        answerStr: manZeroTraps.digits,
        acceptedAnswers: [manZeroTraps.digits, addCommas(manZeroTraps.digits)],
      });

      // 4번: 표 없이 억 단위 중간 0 함정 쓰기 (천만·백만·천·백 자리 0 채우기)
      const eokZeroTraps = pickUnique(
        [
          { text: '2억 50만 400', digits: '200500400' },
          { text: '5억 800만 30', digits: '508000030' },
          { text: '3억 406만 9', digits: '304060009' },
          { text: '7억 90만 60', digits: '700900060' },
          { text: '4억 700만 500', digits: '407000500' },
          { text: '6억 205만 80', digits: '602050080' },
        ],
        1
      )[0];
      const p4 = base(4, '중간 0 함정 쓰기 (억)', {
        questionText: `네 자리씩(억·만·일) 끊어 생각하며 숫자로 쓰세요.\n${eokZeroTraps.text} = [   ]`,
        displayStr: `${eokZeroTraps.text} = [   ]`,
        answerStr: eokZeroTraps.digits,
        acceptedAnswers: [eokZeroTraps.digits, addCommas(eokZeroTraps.digits)],
      });

      // 5번: 특정 숫자가 나타내는 값 (자릿값 함정 점검)
      const placeValItem = pickUnique(
        [
          { numStr: '45082000', digit: 5, valDigits: '5000000', valKor: '500만' },
          { numStr: '73069000', digit: 3, valDigits: '3000000', valKor: '300만' },
          { numStr: '28405000', digit: 8, valDigits: '8000000', valKor: '800만' },
          { numStr: '61904000', digit: 6, valDigits: '60000000', valKor: '6000만' },
          { numStr: '390710000', digit: 9, valDigits: '90000000', valKor: '9000만' },
          { numStr: '520840000', digit: 5, valDigits: '500000000', valKor: '5억' },
        ],
        1
      )[0];
      const p5 = base(5, '자릿값 오개념 점검', {
        questionText: `${placeValItem.numStr}에서 숫자 ${placeValItem.digit}${iGa(placeValItem.digit)} 나타내는 값은 얼마인가요?`,
        displayStr: `${placeValItem.numStr}에서 숫자 ${placeValItem.digit}의 값`,
        answerStr: placeValItem.valDigits,
        acceptedAnswers: [
          placeValItem.valDigits,
          addCommas(placeValItem.valDigits),
          placeValItem.valKor,
        ],
      });

      // 6번: 같은 숫자가 두 번 들어간 수에서 왼쪽 숫자가 오른쪽 숫자의 몇 배인지 비교
      const multItem = pickUnique(
        [
          { numStr: '6306000', digit: 6, mult: 1000 },
          { numStr: '4240000', digit: 4, mult: 100 },
          { numStr: '75007000', digit: 7, mult: 10000 },
          { numStr: '81800000', digit: 8, mult: 100 },
          { numStr: '59050000', digit: 5, mult: 1000 },
          { numStr: '30030000', digit: 3, mult: 1000 },
        ],
        1
      )[0];
      const p6 = base(6, '같은 숫자의 배수 비교', {
        questionText: `${multItem.numStr}에서 왼쪽 ${multItem.digit}${eunNeun(multItem.digit)} 오른쪽 ${multItem.digit}의 몇 배인가요?`,
        displayStr: `${multItem.numStr} 왼쪽 ${multItem.digit} ÷ 오른쪽 ${multItem.digit}`,
        answerStr: `${multItem.mult}배`,
        acceptedAnswers: [`${multItem.mult}배`, `${multItem.mult}`],
      });

      // 7번: 자릿수 함정 크기 비교 (앞자리 숫자가 크지만 자릿수가 적은 함정)
      const cmpTrap = pickUnique(
        [
          { left: '9850000', right: '10200000', sym: '<' },
          { left: '10450000', right: '9780000', sym: '>' },
          { left: '89900000', right: '101000000', sym: '<' },
          { left: '103000000', right: '96500000', sym: '>' },
          { left: '9870만', right: '1억 20만', sym: '<' },
          { left: '1억 50만', right: '9940만', sym: '>' },
        ],
        1
      )[0];
      const p7 = base(7, '자릿수 함정 크기 비교', {
        questionText: `자릿수를 먼저 세어 크기를 비교하세요.\n${cmpTrap.left}  ○  ${cmpTrap.right}`,
        displayStr: `${cmpTrap.left}  ○  ${cmpTrap.right}`,
        answerStr: cmpTrap.sym,
      });

      // 8번: 만→억 / 억→조 단위 경계를 넘는 뛰어 세기
      const jumpItem = pickUnique(
        [
          {
            seq: '9800만 → 9900만 → [   ] → 1억 100만',
            ans: '1억',
            acc: ['1억', '10000만', '100000000'],
          },
          {
            seq: '9900만 → 1억 → [   ] → 1억 200만',
            ans: '1억 100만',
            acc: ['1억 100만', '1억100만', '101000000'],
          },
          {
            seq: '9980만 → 9990만 → [   ] → 1억 10만',
            ans: '1억',
            acc: ['1억', '10000만', '100000000'],
          },
          {
            seq: '9700억 → 9800억 → 9900억 → [   ]',
            ans: '1조',
            acc: ['1조', '10000억'],
          },
          {
            seq: '9900억 → 1조 → [   ] → 1조 200억',
            ans: '1조 100억',
            acc: ['1조 100억', '1조100억'],
          },
          {
            seq: '8000만 → 9000만 → [   ] → 1억 1000만',
            ans: '1억',
            acc: ['1억', '10000만', '100000000'],
          },
        ],
        1
      )[0];
      const p8 = base(8, '경계 넘기 뛰어 세기', {
        questionText: `규칙을 찾아 빈칸에 알맞은 큰 수를 쓰세요.\n${jumpItem.seq}`,
        displayStr: jumpItem.seq,
        answerStr: jumpItem.ans,
        acceptedAnswers: jumpItem.acc,
      });

      return [p1, p2, p3, p4, p5, p6, p7, p8];
    }

    default:
      return null;
  }
}
