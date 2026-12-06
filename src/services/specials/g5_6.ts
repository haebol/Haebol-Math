/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem } from '../../types/math';
import {
  pickUnique,
  josaWaGwa,
  makeSpecialTarget,
  makeSpecialBase,
} from './shared';
import {
  UNIT_6_1_6_SPECIAL_TARGET,
  generateUnit_6_1_6_SpecialProblems,
} from '../unit6_6_1_CuboidVolumeArea';
import {
  UNIT_6_2_5_SPECIAL_TARGET,
  generateUnit_6_2_5_SpecialProblems,
} from '../unit5_6_2_CircleArea';

export const SPECIAL_TARGETS_G5_6 = {
  unit_5_1_1_special: makeSpecialTarget(
    'unit_5_1_1_special',
    5101,
    7,
    '[특화] 괄호 유무 비교와 계산 순서 함정',
    '[특화] 괄호 비교·계산 순서',
    '가장 먼저 계산할 곳 찾기, 괄호 유무에 따른 결과 비교, 곱·나눗셈 우선순위 함정 및 빈칸(□) 역산 집중 훈련',
    '30 − 12 ÷ 3 vs (30 − 12) ÷ 3, 40 − □ × 4 = 12'
  ),
  unit_5_1_2_special: makeSpecialTarget(
    'unit_5_1_2_special',
    5102,
    7,
    '[특화] 약수 짝짓기와 최대공약수·최소공배수',
    '[특화] 약수·공약수·공배수',
    '약수 빠짐없이 찾기, 배수 관계·공통인수 최소공배수 함정, 최대공약수·최소공배수 실생활 구분 집중 훈련',
    '18의 약수, 6과 18의 최소공배수, 8과 12의 최소공배수'
  ),
  unit_5_1_4_special: makeSpecialTarget(
    'unit_5_1_4_special',
    5104,
    7,
    '[특화] 기약분수 끝까지 약분과 분수·소수 비교',
    '[특화] 기약분수·크기 비교',
    '크기가 같은 분수 빈칸, 여러 번 약분해 기약분수 완성, 통분 비교 및 분수와 소수 크기 비교 집중 훈련',
    '12/18 → 2/3, 5/6 ○ 7/8, 3/4 ○ 0.7'
  ),
  unit_5_1_5_special: makeSpecialTarget(
    'unit_5_1_5_special',
    5105,
    9,
    '[특화] 최소공배수 통분·약분과 받아내림 뺄셈',
    '[특화] 통분·약분·받아내림',
    '이분모 덧셈 후 약분·대분수 변환, 받아내림 있는 이분모 대분수 뺄셈, 이분모 분수 빈칸(□) 역산 집중 훈련',
    '5/6 + 3/4, 3과 1/4 − 1과 5/6, 1/2 + □ = 1과 1/6'
  ),
  unit_5_1_6_special: makeSpecialTarget(
    'unit_5_1_6_special',
    5106,
    7,
    '[특화] ÷2 빠뜨림 · 빗변 함정 · 넓이 단위 집중',
    '[특화] ÷2·빗변·넓이 단위',
    '평행사변형·삼각형에서 기울어진 변(빗변)과 높이 구분, 삼각형·마름모·사다리꼴 ÷2 빠뜨림 방지, 둘레 vs 넓이 구분 및 m²↔cm² 변환 집중 훈련',
    '빗변 함정 평행사변형, ÷2 주의 삼각형·사다리꼴, 3 m² = 30000 cm²'
  ),
  unit_5_2_1_special: makeSpecialTarget(
    'unit_5_2_1_special',
    5201,
    7,
    '[특화] 경계수(●/○) · 올림·버림·반올림 비교 함정',
    '[특화] 경계수·올림·버림·반올림',
    '이상·이하(● 포함) vs 초과·미만(○ 제외) 경계수 함정, 같은 수에 올림·버림·반올림 적용 비교, 숫자 5 반올림 경계, 실생활 어림 선택 및 역산 집중 훈련',
    '25 이상 vs 25 초과, 2340 올림·버림·반올림, 반올림→50 자연수 범위'
  ),
  unit_5_2_2_special: makeSpecialTarget(
    'unit_5_2_2_special',
    5202,
    7,
    '[특화] 대분수 가분수 변환·미리 약분·곱의 크기 비교',
    '[특화] 대분수 곱셈·크기 비교',
    '미리 약분하기, 대분수×대분수 가분수 변환(자연수·분수 따로 곱하기 오개념 방지), 곱의 크기 비교 집중 훈련',
    '4/9 × 3/8, 1과 1/2 × 1과 1/3, 3/4 × 2/3 ○ 3/4'
  ),
  unit_5_2_4_special: makeSpecialTarget(
    'unit_5_2_4_special',
    5204,
    7,
    '[특화] 곱의 소수점 위치·앞자리 0 채우기·크기 비교',
    '[특화] 소수점 위치·0 채우기',
    '자연수 곱셈으로 소수점 찍기, 0.2×0.3=0.06 앞자리 0 채우기, 곱의 크기 비교 및 0.1·0.01·10·100 곱하기 집중',
    '0.2 × 0.3 = 0.06, 3.4 × 0.8 ○ 3.4, 2.6 × 0.01'
  ),
  unit_6_1_1_special: makeSpecialTarget(
    'unit_6_1_1_special',
    6101,
    6,
    '[특화] 분수÷자연수 곱셈 변환·대분수·빈칸(□)',
    '[특화] 곱셈 변환·대분수·□',
    '자연수÷자연수 분수 몫(분자·분모 위치), ÷n = ×1/n 변환, 대분수÷자연수 가분수 약분 및 빈칸(□) 역산 집중',
    '3 ÷ 5 = 3/5, 3/4 ÷ 5 = 3/4 × □, 2과 2/5 ÷ 4'
  ),
  unit_6_1_3_special: makeSpecialTarget(
    'unit_6_1_3_special',
    6103,
    7,
    '[특화] 몫의 0 함정(0.xx · 중간 0)과 소수점 어림',
    '[특화] 몫의 0·소수점 어림',
    '몫이 1보다 작은 나눗셈, 8.2÷4=2.05처럼 몫의 중간 0 채우기, 0 내려 계산하기, 자연수 나눗셈으로 소수점 어림 집중',
    '2.4 ÷ 4 = 0.6, 8.2 ÷ 4 = 2.05, 5 ÷ 4 = 1.25'
  ),
  unit_6_1_6_special: UNIT_6_1_6_SPECIAL_TARGET,
  unit_6_2_1_special: makeSpecialTarget(
    'unit_6_2_1_special',
    6201,
    7,
    '[특화] 역수 곱셈 변환·몫의 크기 비교·단위량 문장제',
    '[특화] 역수 변환·크기 비교',
    '나누는 분수만 뒤집어 곱하기, 대분수÷대분수, 1보다 작은 분수로 나눌 때 몫의 크기 비교, 1단위당 양 구하기 집중',
    '3/4 ÷ 2/5 = 3/4 × □, 3/5 ÷ 2/3 ○ 3/5'
  ),
  unit_6_2_2_special: makeSpecialTarget(
    'unit_6_2_2_special',
    6202,
    7,
    '[특화] 소수점 이동·나머지 원래 소수점·몫의 크기 비교',
    '[특화] 소수점 이동·남는 양',
    '자릿수 다른 소수점 이동(0 붙이기), 자연수÷소수, 몫의 크기 비교, 나누어 주고 남는 양(원래 소수점 위치) 집중',
    '3.6 ÷ 0.12, 6 ÷ 0.4, 4.8 ÷ 0.6 ○ 4.8, 남는 양 구하기'
  ),
  unit_6_2_5_special: UNIT_6_2_5_SPECIAL_TARGET,
} as const;

export function generateSpecialProblemsG5_6(targetId: string): Problem[] | null {
  const base = makeSpecialBase;
  switch (targetId) {
    case 'unit_5_1_2_special': {
      const divPool = pickUnique(
        [
          { n: 12, ans: '1, 2, 3, 4, 6, 12' },
          { n: 16, ans: '1, 2, 4, 8, 16' },
          { n: 18, ans: '1, 2, 3, 6, 9, 18' },
          { n: 20, ans: '1, 2, 4, 5, 10, 20' },
          { n: 24, ans: '1, 2, 3, 4, 6, 8, 12, 24' },
          { n: 30, ans: '1, 2, 3, 5, 6, 10, 15, 30' },
        ],
        2
      );
      const gcdPool = pickUnique(
        [
          { a: 12, b: 18, g: 6, common: '1, 2, 3, 6' },
          { a: 16, b: 24, g: 8, common: '1, 2, 4, 8' },
          { a: 18, b: 27, g: 9, common: '1, 3, 9' },
          { a: 20, b: 30, g: 10, common: '1, 2, 5, 10' },
        ],
        2
      );
      const lcmMultiple = pickUnique(
        [
          { a: 6, b: 18, l: 18 },
          { a: 8, b: 24, l: 24 },
          { a: 9, b: 27, l: 27 },
          { a: 7, b: 21, l: 21 },
        ],
        1
      )[0];
      const lcmShared = pickUnique(
        [
          { a: 8, b: 12, l: 24 },
          { a: 6, b: 9, l: 18 },
          { a: 10, b: 15, l: 30 },
          { a: 12, b: 16, l: 48 },
        ],
        1
      )[0];
      const wordGcd = pickUnique(
        [
          { q: '사과 18개와 귤 24개를 남김없이 똑같이 나누어 주려고 합니다. 최대 몇 명에게 나누어 줄 수 있나요?', a: '6명' },
          { q: '연필 20자루와 지우개 30개를 남김없이 똑같이 나누어 주려고 합니다. 최대 몇 명에게 나누어 줄 수 있나요?', a: '10명' },
          { q: '초콜릿 16개와 사탕 24개를 남김없이 똑같이 나누어 주려고 합니다. 최대 몇 명에게 나누어 줄 수 있나요?', a: '8명' },
        ],
        1
      )[0];
      const wordLcm = pickUnique(
        [
          { q: '가 버스는 6분마다, 나 버스는 8분마다 출발합니다. 동시에 출발한 뒤 처음으로 다시 동시에 출발하는 것은 몇 분 후인가요?', a: '24분 후' },
          { q: '파란 불은 4초마다, 노란 불은 6초마다 켜집니다. 동시에 켜진 뒤 처음으로 다시 동시에 켜지는 것은 몇 초 후인가요?', a: '12초 후' },
          { q: '가 기차는 9분마다, 나 기차는 12분마다 출발합니다. 동시에 출발한 뒤 처음으로 다시 동시에 출발하는 것은 몇 분 후인가요?', a: '36분 후' },
        ],
        1
      )[0];

      return [
        ...divPool.map((item, idx) =>
          base(idx + 1, '약수 짝지어 찾기', {
            questionText: `${item.n}의 약수를 빠짐없이 모두 쓰세요.`,
            displayStr: `${item.n}의 약수를 모두 쓰세요.`,
            answerStr: item.ans,
          })
        ),
        base(3, '최대공약수 구하기', {
          questionText: `${gcdPool[0].a}${josaWaGwa(gcdPool[0].a)} ${gcdPool[0].b}의 최대공약수를 구하세요.`,
          displayStr: `${gcdPool[0].a}${josaWaGwa(gcdPool[0].a)} ${gcdPool[0].b}의 최대공약수`,
          answerStr: `${gcdPool[0].g}`,
        }),
        base(4, '공약수 모두 찾기', {
          questionText: `${gcdPool[1].a}${josaWaGwa(gcdPool[1].a)} ${gcdPool[1].b}의 공약수를 모두 쓰세요.`,
          displayStr: `${gcdPool[1].a}${josaWaGwa(gcdPool[1].a)} ${gcdPool[1].b}의 공약수`,
          answerStr: gcdPool[1].common,
        }),
        base(5, '최소공배수 (배수 관계)', {
          questionText: `${lcmMultiple.a}${josaWaGwa(lcmMultiple.a)} ${lcmMultiple.b}의 최소공배수를 구하세요.`,
          displayStr: `${lcmMultiple.a}${josaWaGwa(lcmMultiple.a)} ${lcmMultiple.b}의 최소공배수`,
          answerStr: `${lcmMultiple.l}`,
        }),
        base(6, '최소공배수 (공통인수)', {
          questionText: `${lcmShared.a}${josaWaGwa(lcmShared.a)} ${lcmShared.b}의 최소공배수를 구하세요.`,
          displayStr: `${lcmShared.a}${josaWaGwa(lcmShared.a)} ${lcmShared.b}의 최소공배수`,
          answerStr: `${lcmShared.l}`,
        }),
        base(7, '실생활 최대공약수', {
          questionText: wordGcd.q,
          displayStr: wordGcd.q,
          answerStr: wordGcd.a,
        }),
        base(8, '실생활 최소공배수', {
          questionText: wordLcm.q,
          displayStr: wordLcm.q,
          answerStr: wordLcm.a,
        }),
      ];
    }

    case 'unit_5_1_4_special': {
      const eqPool = pickUnique(
        [
          { q: '3/4 = [ ]/16', a: '12' },
          { q: '2/5 = [ ]/20', a: '8' },
          { q: '18/24 = 3/[ ]', a: '4' },
          { q: '15/25 = [ ]/5', a: '3' },
          { q: '5/6 = [ ]/24', a: '20' },
          { q: '16/28 = 4/[ ]', a: '7' },
        ],
        2
      );
      const irredPool = pickUnique(
        [
          { f: '12/18', a: '2/3' },
          { f: '18/24', a: '3/4' },
          { f: '16/24', a: '2/3' },
          { f: '18/30', a: '3/5' },
          { f: '24/36', a: '2/3' },
          { f: '20/32', a: '5/8' },
        ],
        2
      );
      const cmpFrac = pickUnique(
        [
          { a: '5/6', b: '7/8', sym: '<' },
          { a: '3/4', b: '5/7', sym: '>' },
          { a: '4/9', b: '5/12', sym: '>' },
          { a: '7/10', b: '11/15', sym: '<' },
          { a: '5/8', b: '7/12', sym: '>' },
        ],
        2
      );
      const cmpDec = pickUnique(
        [
          { a: '3/4', b: '0.7', sym: '>' },
          { a: '2/5', b: '0.45', sym: '<' },
          { a: '3/8', b: '0.4', sym: '<' },
          { a: '7/20', b: '0.32', sym: '>' },
          { a: '9/20', b: '0.5', sym: '<' },
        ],
        2
      );

      return [
        ...eqPool.map((item, idx) =>
          base(idx + 1, '크기가 같은 분수', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...irredPool.map((item, idx) =>
          base(3 + idx, '끝까지 기약분수', {
            questionText: `${item.f}을 기약분수로 나타내세요.`,
            displayStr: `${item.f} 기약분수`,
            answerStr: item.a,
          })
        ),
        ...cmpFrac.map((item, idx) =>
          base(5 + idx, '통분하여 크기 비교', {
            questionText: `${item.a} ○ ${item.b}`,
            displayStr: `${item.a} ○ ${item.b}`,
            answerStr: item.sym,
          })
        ),
        ...cmpDec.map((item, idx) =>
          base(7 + idx, '분수와 소수 비교', {
            questionText: `${item.a} ○ ${item.b}`,
            displayStr: `${item.a} ○ ${item.b}`,
            answerStr: item.sym,
          })
        ),
      ];
    }

    case 'unit_5_1_5_special': {
      const addReduce = pickUnique(
        [
          { q: '5/6 + 3/4 =', a: '1과 7/12' },
          { q: '2/3 + 5/6 =', a: '1과 1/2' },
          { q: '3/4 + 7/12 =', a: '1과 1/3' },
          { q: '3/4 + 5/8 =', a: '1과 3/8' },
          { q: '7/10 + 4/5 =', a: '1과 1/2' },
        ],
        2
      );
      const mixedAdd = pickUnique(
        [
          { q: '1과 3/4 + 2과 5/6 =', a: '4과 7/12' },
          { q: '2과 5/6 + 1과 1/2 =', a: '4과 1/3' },
          { q: '1과 7/8 + 1과 3/4 =', a: '3과 5/8' },
          { q: '2과 2/3 + 1과 5/6 =', a: '4과 1/2' },
        ],
        2
      );
      const borrowSub = pickUnique(
        [
          { q: '3과 1/4 − 1과 5/6 =', a: '1과 5/12' },
          { q: '4과 1/3 − 1과 3/4 =', a: '2과 7/12' },
          { q: '3과 1/6 − 1과 3/4 =', a: '1과 5/12' },
          { q: '4과 1/4 − 2과 7/8 =', a: '1과 3/8' },
        ],
        2
      );
      const blankPool = pickUnique(
        [
          { q: '1/2 + [   ] = 1과 1/6', a: '2/3' },
          { q: '2/3 + [   ] = 1과 1/4', a: '7/12' },
          { q: '2과 1/3 − [   ] = 1과 1/2', a: '5/6' },
          { q: '3과 1/4 − [   ] = 1과 5/8', a: '1과 5/8' },
        ],
        2
      );

      return [
        ...addReduce.map((item, idx) =>
          base(idx + 1, '통분 후 약분·대분수', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...mixedAdd.map((item, idx) =>
          base(3 + idx, '대분수 올림·약분', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...borrowSub.map((item, idx) =>
          base(5 + idx, '이분모 받아내림 뺄셈', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...blankPool.map((item, idx) =>
          base(7 + idx, '이분모 빈칸(□) 역산', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
      ];
    }

    case 'unit_5_2_2_special': {
      const preReduce = pickUnique(
        [
          { q: '4/9 × 3/8 =', a: '1/6' },
          { q: '5/12 × 8/15 =', a: '2/9' },
          { q: '6/7 × 14/15 =', a: '4/5' },
          { q: '9/10 × 5/12 =', a: '3/8' },
          { q: '8/9 × 3/10 =', a: '4/15' },
        ],
        2
      );
      const mixedMul = pickUnique(
        [
          { q: '1과 1/2 × 1과 1/3 =', a: '2' },
          { q: '1과 2/3 × 1과 1/5 =', a: '2' },
          { q: '2와 1/4 × 1과 1/3 =', a: '3' },
          { q: '1과 3/4 × 1과 1/7 =', a: '2' },
          { q: '2와 1/2 × 1과 2/5 =', a: '3과 1/2' },
          { q: '1과 1/4 × 2와 2/5 =', a: '3' },
        ],
        2
      );
      const cmpMul = pickUnique(
        [
          { q: '3/4 × 2/3 ○ 3/4', a: '<' },
          { q: '5/6 × 1과 1/2 ○ 5/6', a: '>' },
          { q: '7/8 × 5/5 ○ 7/8', a: '=' },
          { q: '4/5 × 7/9 ○ 4/5', a: '<' },
          { q: '2/3 × 5/4 ○ 2/3', a: '>' },
        ],
        2
      );
      const threeMul = pickUnique(
        [
          { q: '2/3 × 9/10 × 5/6 =', a: '1/2' },
          { q: '3/4 × 8/9 × 3/5 =', a: '2/5' },
          { q: '4/5 × 5/6 × 9/8 =', a: '3/4' },
        ],
        1
      )[0];
      const blankMul = pickUnique(
        [
          { q: '2/3 × [   ] = 4/9', a: '2/3' },
          { q: '3/5 × [   ] = 6/5', a: '2' },
          { q: '4/7 × [   ] = 8/21', a: '2/3' },
        ],
        1
      )[0];

      return [
        ...preReduce.map((item, idx) =>
          base(idx + 1, '미리 약분 곱셈', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...mixedMul.map((item, idx) =>
          base(3 + idx, '대분수 × 대분수', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...cmpMul.map((item, idx) =>
          base(5 + idx, '곱의 크기 비교', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        base(7, '세 분수의 곱셈', {
          questionText: threeMul.q,
          displayStr: threeMul.q,
          answerStr: threeMul.a,
        }),
        base(8, '분수 곱셈 빈칸(□)', {
          questionText: blankMul.q,
          displayStr: blankMul.q,
          answerStr: blankMul.a,
        }),
      ];
    }

    case 'unit_5_2_4_special': {
      const dotPlace = pickUnique(
        [
          { q: '24 × 35 = 840을 이용해 계산하세요.\n2.4 × 0.35 =', a: '0.84' },
          { q: '36 × 15 = 540을 이용해 계산하세요.\n0.36 × 1.5 =', a: '0.54' },
          { q: '18 × 25 = 450을 이용해 계산하세요.\n0.18 × 2.5 =', a: '0.45' },
          { q: '14 × 25 = 350을 이용해 계산하세요.\n1.4 × 0.25 =', a: '0.35' },
        ],
        2
      );
      const leadZero = pickUnique(
        [
          { q: '0.2 × 0.3 =', a: '0.06' },
          { q: '0.3 × 0.04 =', a: '0.012' },
          { q: '0.05 × 0.4 =', a: '0.02' },
          { q: '0.06 × 0.07 =', a: '0.0042' },
          { q: '0.4 × 0.02 =', a: '0.008' },
          { q: '0.03 × 0.3 =', a: '0.009' },
        ],
        2
      );
      const cmpDecMul = pickUnique(
        [
          { q: '3.4 × 0.8 ○ 3.4', a: '<' },
          { q: '2.5 × 1.2 ○ 2.5', a: '>' },
          { q: '0.7 × 0.9 ○ 0.7', a: '<' },
          { q: '4.2 × 1.05 ○ 4.2', a: '>' },
          { q: '6.5 × 0.99 ○ 6.5', a: '<' },
        ],
        2
      );
      const shiftPool = pickUnique(
        [
          { q: '3.45 × 0.1 =', a: '0.345' },
          { q: '2.6 × 0.01 =', a: '0.026' },
          { q: '0.48 × 100 =', a: '48' },
          { q: '0.07 × 10 =', a: '0.7' },
          { q: '5.2 × 0.01 =', a: '0.052' },
          { q: '1.35 × 10 =', a: '13.5' },
        ],
        2
      );

      return [
        ...dotPlace.map((item, idx) =>
          base(idx + 1, '곱의 소수점 위치', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...leadZero.map((item, idx) =>
          base(3 + idx, '앞자리 0 채우기', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...cmpDecMul.map((item, idx) =>
          base(5 + idx, '곱의 크기 비교', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...shiftPool.map((item, idx) =>
          base(7 + idx, '소수점 자리 이동', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
      ];
    }

    case 'unit_6_1_1_special': {
      const natDiv = pickUnique(
        [
          { q: '3 ÷ 5 =', a: '3/5' },
          { q: '7 ÷ 4 =', a: '1과 3/4' },
          { q: '5 ÷ 8 =', a: '5/8' },
          { q: '9 ÷ 6 =', a: '1과 1/2' },
          { q: '4 ÷ 7 =', a: '4/7' },
        ],
        2
      );
      const toMul = pickUnique(
        [
          { q: '3/4 ÷ 5 = 3/4 × [   ] = [   ]', a: '1/5, 3/20' },
          { q: '5/6 ÷ 4 = 5/6 × [   ] = [   ]', a: '1/4, 5/24' },
          { q: '2/7 ÷ 3 = 2/7 × [   ] = [   ]', a: '1/3, 2/21' },
          { q: '4/9 ÷ 5 = 4/9 × [   ] = [   ]', a: '1/5, 4/45' },
        ],
        2
      );
      const mixedDiv = pickUnique(
        [
          { q: '2과 2/5 ÷ 4 =', a: '3/5' },
          { q: '1과 3/4 ÷ 7 =', a: '1/4' },
          { q: '3과 1/3 ÷ 5 =', a: '2/3' },
          { q: '2과 1/4 ÷ 3 =', a: '3/4' },
          { q: '1과 4/5 ÷ 6 =', a: '3/10' },
          { q: '2과 2/3 ÷ 4 =', a: '2/3' },
        ],
        2
      );
      const invBlank = pickUnique(
        [
          { q: '[   ] × 4 = 8/9', a: '2/9' },
          { q: '[   ] × 3 = 6/7', a: '2/7' },
          { q: '5 × [   ] = 10/11', a: '2/11' },
        ],
        1
      )[0];
      const wordDiv = pickUnique(
        [
          { q: '끈 2과 2/5 m를 3명이 똑같이 나누어 가졌습니다. 한 사람이 가진 끈은 몇 m인가요?', a: '4/5 m' },
          { q: '주스 1과 4/5 L를 컵 3개에 똑같이 나누어 담았습니다. 한 컵의 주스는 몇 L인가요?', a: '3/5 L' },
        ],
        1
      )[0];

      return [
        ...natDiv.map((item, idx) =>
          base(idx + 1, '자연수 ÷ 자연수 분수 몫', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...toMul.map((item, idx) =>
          base(3 + idx, '곱셈 변환 원리', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...mixedDiv.map((item, idx) =>
          base(5 + idx, '대분수 ÷ 자연수', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        base(7, '빈칸(□) 역산', {
          questionText: invBlank.q,
          displayStr: invBlank.q,
          answerStr: invBlank.a,
        }),
        base(8, '똑같이 나누기 문장제', {
          questionText: wordDiv.q,
          displayStr: wordDiv.q,
          answerStr: wordDiv.a,
        }),
      ];
    }

    case 'unit_6_1_3_special': {
      const lessOne = pickUnique(
        [
          { q: '2.4 ÷ 4 =', a: '0.6' },
          { q: '1.8 ÷ 3 =', a: '0.6' },
          { q: '3.5 ÷ 5 =', a: '0.7' },
          { q: '4.2 ÷ 6 =', a: '0.7' },
          { q: '0.48 ÷ 6 =', a: '0.08' },
          { q: '2.7 ÷ 9 =', a: '0.3' },
        ],
        2
      );
      const midZeroQ = pickUnique(
        [
          { q: '8.2 ÷ 4 =', a: '2.05' },
          { q: '6.18 ÷ 3 =', a: '2.06' },
          { q: '4.12 ÷ 4 =', a: '1.03' },
          { q: '5.25 ÷ 5 =', a: '1.05' },
          { q: '9.27 ÷ 9 =', a: '1.03' },
          { q: '6.3 ÷ 6 =', a: '1.05' },
        ],
        2
      );
      const natToDec = pickUnique(
        [
          { q: '5 ÷ 4 =', a: '1.25' },
          { q: '3 ÷ 4 =', a: '0.75' },
          { q: '7 ÷ 5 =', a: '1.4' },
          { q: '3 ÷ 8 =', a: '0.375' },
          { q: '9 ÷ 4 =', a: '2.25' },
          { q: '6 ÷ 5 =', a: '1.2' },
        ],
        2
      );
      const dotEst = pickUnique(
        [
          { q: '426 ÷ 3 = 142를 이용해 계산하세요.\n42.6 ÷ 3 =', a: '14.2' },
          { q: '624 ÷ 4 = 156을 이용해 계산하세요.\n6.24 ÷ 4 =', a: '1.56' },
          { q: '845 ÷ 5 = 169를 이용해 계산하세요.\n8.45 ÷ 5 =', a: '1.69' },
          { q: '372 ÷ 6 = 62를 이용해 계산하세요.\n3.72 ÷ 6 =', a: '0.62' },
        ],
        2
      );

      return [
        ...lessOne.map((item, idx) =>
          base(idx + 1, '몫이 1보다 작은 소수', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...midZeroQ.map((item, idx) =>
          base(3 + idx, '몫의 중간 0 함정', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...natToDec.map((item, idx) =>
          base(5 + idx, '0 내려 소수 몫 구하기', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...dotEst.map((item, idx) =>
          base(7 + idx, '소수점 위치 어림', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
      ];
    }

    case 'unit_6_2_1_special': {
      const recipPool = pickUnique(
        [
          { q: '3/4 ÷ 2/5 = 3/4 × [   ] = [   ]', a: '5/2, 1과 7/8' },
          { q: '2/3 ÷ 4/5 = 2/3 × [   ] = [   ]', a: '5/4, 5/6' },
          { q: '5/6 ÷ 2/3 = 5/6 × [   ] = [   ]', a: '3/2, 1과 1/4' },
          { q: '4/7 ÷ 2/3 = 4/7 × [   ] = [   ]', a: '3/2, 6/7' },
        ],
        2
      );
      const mixedDivFrac = pickUnique(
        [
          { q: '2과 1/2 ÷ 1과 1/4 =', a: '2' },
          { q: '3과 1/3 ÷ 1과 2/3 =', a: '2' },
          { q: '2과 2/5 ÷ 1과 1/5 =', a: '2' },
          { q: '1과 3/4 ÷ 1과 1/6 =', a: '1과 1/2' },
          { q: '2과 1/4 ÷ 1과 1/2 =', a: '1과 1/2' },
          { q: '3과 3/4 ÷ 1과 1/4 =', a: '3' },
        ],
        2
      );
      const cmpDiv = pickUnique(
        [
          { q: '3/5 ÷ 2/3 ○ 3/5', a: '>' },
          { q: '4/7 ÷ 1과 1/2 ○ 4/7', a: '<' },
          { q: '5/8 ÷ 3/4 ○ 5/8', a: '>' },
          { q: '2/3 ÷ 5/4 ○ 2/3', a: '<' },
          { q: '7/9 ÷ 7/7 ○ 7/9', a: '=' },
        ],
        2
      );
      const unitRate = pickUnique(
        [
          { q: '3/4 L의 페인트로 벽 3/8 m²를 칠했습니다. 1 m²를 칠하는 데 필요한 페인트는 몇 L인가요?', a: '2 L' },
          { q: '2/3 시간 동안 4/5 km를 걸었습니다. 1시간 동안 갈 수 있는 거리는 몇 km인가요?', a: '1과 1/5 km' },
          { q: '3/5 kg의 쌀을 사는 데 3/4만 원이 들었습니다. 쌀 1 kg의 가격은 몇만 원인가요?', a: '1과 1/4만 원' },
          { q: '2/5 m의 무게가 4/7 kg인 철사가 있습니다. 이 철사 1 m의 무게는 몇 kg인가요?', a: '1과 3/7 kg' },
        ],
        2
      );

      return [
        ...recipPool.map((item, idx) =>
          base(idx + 1, '역수 곱셈 변환', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...mixedDivFrac.map((item, idx) =>
          base(3 + idx, '대분수 ÷ 대분수', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...cmpDiv.map((item, idx) =>
          base(5 + idx, '몫의 크기 비교', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...unitRate.map((item, idx) =>
          base(7 + idx, '1단위당 양 문장제', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
      ];
    }

    case 'unit_6_2_2_special': {
      const moveDot = pickUnique(
        [
          { q: '3.6 ÷ 0.12 = 360 ÷ 12 = [   ]', a: '30' },
          { q: '4.5 ÷ 0.15 = 450 ÷ 15 = [   ]', a: '30' },
          { q: '2.4 ÷ 0.08 = 240 ÷ 8 = [   ]', a: '30' },
          { q: '6.4 ÷ 0.16 = 640 ÷ 16 = [   ]', a: '40' },
          { q: '1.8 ÷ 0.06 = 180 ÷ 6 = [   ]', a: '30' },
          { q: '5.6 ÷ 0.14 = 560 ÷ 14 = [   ]', a: '40' },
        ],
        2
      );
      const natDivDec = pickUnique(
        [
          { q: '6 ÷ 0.4 =', a: '15' },
          { q: '9 ÷ 0.6 =', a: '15' },
          { q: '7 ÷ 0.25 =', a: '28' },
          { q: '12 ÷ 0.8 =', a: '15' },
          { q: '5 ÷ 0.25 =', a: '20' },
          { q: '15 ÷ 0.75 =', a: '20' },
        ],
        2
      );
      const cmpDecDiv = pickUnique(
        [
          { q: '4.8 ÷ 0.6 ○ 4.8', a: '>' },
          { q: '5.4 ÷ 1.2 ○ 5.4', a: '<' },
          { q: '3.2 ÷ 0.8 ○ 3.2', a: '>' },
          { q: '7.5 ÷ 1.5 ○ 7.5', a: '<' },
          { q: '2.4 ÷ 0.9 ○ 2.4', a: '>' },
        ],
        2
      );
      const remWord = pickUnique(
        [
          { q: '리본 7.5 m를 2 m씩 자르면 몇 도막이 되고 몇 m가 남나요?', a: '3도막, 1.5 m' },
          { q: '주스 6.4 L를 1.5 L씩 병에 담으면 몇 병에 가득 담고 몇 L가 남나요?', a: '4병, 0.4 L' },
          { q: '밀가루 8.5 kg을 2.5 kg씩 봉지에 담으면 몇 봉지에 담고 몇 kg이 남나요?', a: '3봉지, 1 kg' },
          { q: '물 5.3 L를 1.2 L씩 통에 담으면 몇 통에 가득 담고 몇 L가 남나요?', a: '4통, 0.5 L' },
        ],
        2
      );

      return [
        ...moveDot.map((item, idx) =>
          base(idx + 1, '소수점 이동 (0 붙이기)', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...natDivDec.map((item, idx) =>
          base(3 + idx, '자연수 ÷ 소수', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...cmpDecDiv.map((item, idx) =>
          base(5 + idx, '몫의 크기 비교', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
        ...remWord.map((item, idx) =>
          base(7 + idx, '남는 양 (원래 소수점)', {
            questionText: item.q,
            displayStr: item.q,
            answerStr: item.a,
          })
        ),
      ];
    }
    case 'unit_5_1_1_special': {
      // 1~2번: 가장 먼저 계산해야 할 부분의 값 구하기
      const firstCalcPool = pickUnique(
        [
          { expr: '40 − 12 ÷ 3 + 5', part: '12 ÷ 3', ans: '4' },
          { expr: '28 + 6 × 4 − 9', part: '6 × 4', ans: '24' },
          { expr: '45 − (14 + 7) ÷ 3', part: '14 + 7', ans: '21' },
          { expr: '36 ÷ (12 − 6) × 5', part: '12 − 6', ans: '6' },
          { expr: '50 − 32 ÷ (5 + 3)', part: '5 + 3', ans: '8' },
          { expr: '18 + 24 ÷ 6 × 2', part: '24 ÷ 6', ans: '4' },
        ],
        2
      );
      const p1to2 = firstCalcPool.map((item, idx) =>
        base(idx + 1, '가장 먼저 계산할 곳', {
          questionText: `다음 식에서 가장 먼저 계산해야 할 부분의 값은?<br>${item.expr}`,
          displayStr: `${item.expr} (먼저 계산)`,
          answerStr: `${item.ans} (${item.part})`,
        })
      );

      // 3~4번: 괄호 유무에 따른 두 식의 결과 비교 (차 구하기)
      const cmpParenPool = pickUnique(
        [
          { e1: '30 − 12 ÷ 3', v1: 26, e2: '(30 − 12) ÷ 3', v2: 6 },
          { e1: '18 + 6 × 4', v1: 42, e2: '(18 + 6) × 4', v2: 96 },
          { e1: '40 − 16 ÷ 4', v1: 36, e2: '(40 − 16) ÷ 4', v2: 6 },
          { e1: '24 ÷ 4 × 2', v1: 12, e2: '24 ÷ (4 × 2)', v2: 3 },
          { e1: '15 + 5 × 3', v1: 30, e2: '(15 + 5) × 3', v2: 60 },
          { e1: '36 ÷ 6 × 3', v1: 18, e2: '36 ÷ (6 × 3)', v2: 2 },
        ],
        2
      );
      const p3to4 = cmpParenPool.map((item, idx) => {
        const diff = Math.abs(item.v1 - item.v2);
        return base(3 + idx, '괄호 유무 비교', {
          questionText: `두 식의 계산 결과의 차는 얼마입니까?<br>㉠ ${item.e1} &nbsp; / &nbsp; ㉡ ${item.e2}`,
          displayStr: `${item.e1} vs ${item.e2}`,
          answerStr: String(diff),
        });
      });

      // 5~6번: 앞에서부터 계산 함정 잡기 (곱·나 먼저!)
      const trapPool = pickUnique(
        [
          { expr: '20 − 4 × 3', ans: 8 },
          { expr: '24 + 6 × 5', ans: 54 },
          { expr: '35 − 21 ÷ 7', ans: 32 },
          { expr: '16 + 32 ÷ 8', ans: 20 },
          { expr: '42 − 5 × 6', ans: 12 },
          { expr: '30 − 18 ÷ 6', ans: 27 },
        ],
        2
      );
      const p5to6 = trapPool.map((item, idx) =>
        base(5 + idx, '계산 순서 함정', {
          questionText: `순서에 주의하여 계산하세요.<br>${item.expr} = [   ]`,
          displayStr: `${item.expr} =`,
          answerStr: String(item.ans),
        })
      );

      // 7~8번: 혼합 계산 빈칸(□) 역산
      const blankPool = pickUnique(
        [
          { expr: '40 − □ × 4 = 12', ans: 7 },
          { expr: '15 + □ × 3 = 36', ans: 7 },
          { expr: '(18 + □) ÷ 5 = 6', ans: 12 },
          { expr: '□ × 6 − 14 = 28', ans: 7 },
          { expr: '(50 − □) ÷ 4 = 8', ans: 18 },
          { expr: '32 − 24 ÷ □ = 26', ans: 4 },
        ],
        2
      );
      const p7to8 = blankPool.map((item, idx) =>
        base(7 + idx, '혼합 계산 빈칸(□)', {
          questionText: `□ 안에 알맞은 수를 구하세요.<br>${item.expr}`,
          displayStr: item.expr,
          answerStr: String(item.ans),
        })
      );

      return [...p1to2, ...p3to4, ...p5to6, ...p7to8];
    }
    case 'unit_5_1_6_special': {
      // Q1: 빗변 함정 평행사변형
      const pTrap = pickUnique(
        [
          { a: 10, b: 6, slant: 8 },
          { a: 12, b: 5, slant: 7 },
          { a: 9, b: 7, slant: 8 },
        ],
        1
      )[0];
      // Q2: 빗변 함정 삼각형
      const tTrap = pickUnique(
        [
          { a: 10, b: 6, slant: 8 },
          { a: 12, b: 7, slant: 9 },
          { a: 14, b: 5, slant: 8 },
        ],
        1
      )[0];
      // Q3: ÷2 주의 마름모
      const rTrap = pickUnique(
        [
          { a: 10, b: 8 },
          { a: 12, b: 7 },
          { a: 14, b: 6 },
        ],
        1
      )[0];
      // Q4: ÷2 주의 사다리꼴
      const trTrap = pickUnique(
        [
          { top: 4, a: 10, b: 6 },
          { top: 5, a: 11, b: 7 },
          { top: 6, a: 12, b: 5 },
        ],
        1
      )[0];
      // Q5~Q6: 같은 직사각형에서 둘레 vs 넓이 비교
      const rcPair = pickUnique(
        [
          { w: 9, h: 4 },
          { w: 11, h: 5 },
          { w: 8, h: 6 },
        ],
        1
      )[0];
      // Q7: 넓이 단위 0 개수 함정
      const unitTrap = pickUnique(
        [
          { q: '1 m² = 10000 cm²입니다.\n4 m² = [   ] cm²', a: '40000 cm²' },
          { q: '1 m² = 10000 cm²입니다.\n60000 cm² = [   ] m²', a: '6 m²' },
          { q: '1 km² = 1000000 m²입니다.\n2 km² = [   ] m²', a: '2000000 m²' },
        ],
        1
      )[0];
      // Q8: 넓이에서 높이(□) 역산하기
      const revTrap = pickUnique(
        [
          { q: '밑변이 8 cm이고 넓이가 24 cm²인 삼각형의 높이는 몇 cm인가요?', a: '6 cm' },
          { q: '밑변이 10 cm이고 넓이가 35 cm²인 삼각형의 높이는 몇 cm인가요?', a: '7 cm' },
          { q: '밑변이 9 cm이고 넓이가 54 cm²인 평행사변형의 높이는 몇 cm인가요?', a: '6 cm' },
        ],
        1
      )[0];

      return [
        base(1, '빗변 vs 높이 함정', {
          questionText: '수직인 높이를 골라 평행사변형의 넓이를 구하세요.',
          displayStr: `평행사변형 (${pTrap.a} × ${pTrap.b})`,
          answerStr: `${pTrap.a * pTrap.b} cm²`,
          mathVisual: {
            kind: 'polygon-area',
            shape: 'parallelogram',
            a: pTrap.a,
            b: pTrap.b,
            slant: pTrap.slant,
          },
        }),
        base(2, '빗변 vs 높이 · ÷2 주의', {
          questionText: '수직인 높이를 골라 삼각형의 넓이를 구하세요.',
          displayStr: `삼각형 (${tTrap.a} × ${tTrap.b} ÷ 2)`,
          answerStr: `${(tTrap.a * tTrap.b) / 2} cm²`,
          mathVisual: {
            kind: 'polygon-area',
            shape: 'triangle',
            a: tTrap.a,
            b: tTrap.b,
            slant: tTrap.slant,
          },
        }),
        base(3, '마름모 ÷2 빠뜨림 주의', {
          questionText: '두 대각선을 보고 마름모의 넓이를 구하세요.',
          displayStr: `마름모 (${rTrap.a} × ${rTrap.b} ÷ 2)`,
          answerStr: `${(rTrap.a * rTrap.b) / 2} cm²`,
          mathVisual: {
            kind: 'polygon-area',
            shape: 'rhombus',
            a: rTrap.a,
            b: rTrap.b,
          },
        }),
        base(4, '사다리꼴 ÷2 빠뜨림 주의', {
          questionText: '사다리꼴의 넓이는 몇 cm²인가요?',
          displayStr: `사다리꼴 ((${trTrap.top}+${trTrap.a})×${trTrap.b}÷2)`,
          answerStr: `${((trTrap.top + trTrap.a) * trTrap.b) / 2} cm²`,
          mathVisual: {
            kind: 'polygon-area',
            shape: 'trapezoid',
            top: trTrap.top,
            a: trTrap.a,
            b: trTrap.b,
          },
        }),
        base(5, '둘레 vs 넓이 구분', {
          questionText: '직사각형의 둘레는 몇 cm인가요?',
          displayStr: `직사각형 둘레 (${rcPair.w}, ${rcPair.h})`,
          answerStr: `${(rcPair.w + rcPair.h) * 2} cm`,
          mathVisual: {
            kind: 'polygon-area',
            shape: 'rect',
            a: rcPair.w,
            b: rcPair.h,
            ask: 'perimeter',
          },
        }),
        base(6, '둘레 vs 넓이 구분', {
          questionText: '같은 직사각형의 넓이는 몇 cm²인가요?',
          displayStr: `직사각형 넓이 (${rcPair.w} × ${rcPair.h})`,
          answerStr: `${rcPair.w * rcPair.h} cm²`,
          mathVisual: {
            kind: 'polygon-area',
            shape: 'rect',
            a: rcPair.w,
            b: rcPair.h,
            ask: 'area',
          },
        }),
        base(7, '넓이 단위 0 개수 함정', {
          questionText: unitTrap.q,
          displayStr: unitTrap.q,
          answerStr: unitTrap.a,
        }),
        base(8, '넓이로 높이 역산하기', {
          questionText: revTrap.q,
          displayStr: revTrap.q,
          answerStr: revTrap.a,
        }),
      ];
    }

    case 'unit_5_2_1_special': {
      // Q1: ●(이상) vs ○(초과) 경계수 포함 비교
      const b1 = pickUnique([20, 25, 30, 35], 1)[0];
      const opts1 = [b1 - 2, b1, b1 + 3, b1 + 7];
      // Q2: ○(미만) 경계수 제외 함정
      const b2 = pickUnique([18, 24, 30, 40], 1)[0];
      const opts2 = [b2 - 5, b2 - 1, b2, b2 + 4];
      // Q3: 수직선 ●~○ 양쪽 경계 자연수
      const r3 = pickUnique(
        [
          { a: 12, b: 16, min: 11, max: 17 },
          { a: 15, b: 19, min: 14, max: 20 },
          { a: 21, b: 25, min: 20, max: 26 },
        ],
        1
      )[0];
      // Q4: 수직선 ○~● 양쪽 경계 자연수
      const r4 = pickUnique(
        [
          { a: 14, b: 18, min: 13, max: 19 },
          { a: 20, b: 24, min: 19, max: 25 },
          { a: 31, b: 35, min: 30, max: 36 },
        ],
        1
      )[0];
      // Q5~Q6: 같은 수에 올림 vs 버림 vs 반올림 비교 (특히 끝자리 5 함정 포함)
      const cmpSet = pickUnique(
        [
          { n: 2340, ceil: 2400, floor: 2300, round: 2300, fiveN: 2350, fiveRound: 2400 },
          { n: 4630, ceil: 4700, floor: 4600, round: 4600, fiveN: 4650, fiveRound: 4700 },
          { n: 3720, ceil: 3800, floor: 3700, round: 3700, fiveN: 3750, fiveRound: 3800 },
        ],
        1
      )[0];
      // Q7: 실생활 올림 vs 버림 판단
      const realTrap = pickUnique(
        [
          {
            q: '사탕 63개를 한 봉지에 10개씩 모두 담으려 합니다.\n필요한 봉지는 최소 몇 개일까요? (올림/버림 판단)',
            a: '7개',
            acc: ['7', '7개'],
          },
          {
            q: '끈 485 cm로 100 cm짜리 리본을 만들 때,\n완성할 수 있는 리본은 최대 몇 개일까요? (올림/버림 판단)',
            a: '4개',
            acc: ['4', '4개'],
          },
          {
            q: '학생 42명이 10명씩 타는 보트에 모두 타려면\n보트는 최소 몇 대 필요할까요? (올림/버림 판단)',
            a: '5대',
            acc: ['5', '5대'],
          },
        ],
        1
      )[0];
      // Q8: 반올림 역산 (자연수 범위: 이상 ~ 이하)
      const revTarget = pickUnique([40, 50, 60, 70], 1)[0];
      const minNat = revTarget - 5;
      const maxNat = revTarget + 4;

      return [
        base(1, '경계수 포함(이상 ●)', {
          questionText: `${b1} 이상인 수를 모두 찾아 O 하세요. (기준수 ${b1} 포함 여부 주의)`,
          displayStr: `${b1} 이상인 수 찾기`,
          answerStr: `${b1}, ${b1 + 3}, ${b1 + 7}`,
          choiceItems: opts1.map(String),
        }),
        base(2, '경계수 제외(미만 ○)', {
          questionText: `${b2} 미만인 수를 모두 찾아 O 하세요. (기준수 ${b2} 제외 주의)`,
          displayStr: `${b2} 미만인 수 찾기`,
          answerStr: `${b2 - 5}, ${b2 - 1}`,
          choiceItems: opts2.map(String),
        }),
        base(3, '수직선 ● ~ ○ 경계 구분', {
          questionText: '수직선에 나타낸 수의 범위에 속하는 자연수를 모두 쓰세요.',
          displayStr: `수직선 (${r3.a} 이상 ${r3.b} 미만)`,
          answerStr: `${r3.a}, ${r3.a + 1}, ${r3.a + 2}, ${r3.a + 3}`,
          mathVisual: {
            kind: 'range-numberline',
            min: r3.min,
            max: r3.max,
            step: 1,
            leftVal: r3.a,
            leftInclusive: true,
            rightVal: r3.b,
            rightInclusive: false,
          },
        }),
        base(4, '수직선 ○ ~ ● 경계 구분', {
          questionText: '수직선에 나타낸 수의 범위에 속하는 자연수를 모두 쓰세요.',
          displayStr: `수직선 (${r4.a} 초과 ${r4.b} 이하)`,
          answerStr: `${r4.a + 1}, ${r4.a + 2}, ${r4.a + 3}, ${r4.b}`,
          mathVisual: {
            kind: 'range-numberline',
            min: r4.min,
            max: r4.max,
            step: 1,
            leftVal: r4.a,
            leftInclusive: false,
            rightVal: r4.b,
            rightInclusive: true,
          },
        }),
        base(5, '올림 vs 버림 동시 비교', {
          questionText: `${cmpSet.n}을 백의 자리까지 올림하면 [  ], 버림하면 [  ]입니다.`,
          displayStr: `${cmpSet.n} 올림 vs 버림`,
          answerStr: `${cmpSet.ceil}, ${cmpSet.floor}`,
        }),
        base(6, '반올림 숫자 5 경계 함정', {
          questionText: `백의 자리까지 반올림할 때\n${cmpSet.n} → [  ]   /   ${cmpSet.fiveN} → [  ]`,
          displayStr: `${cmpSet.n} vs ${cmpSet.fiveN} 반올림`,
          answerStr: `${cmpSet.round}, ${cmpSet.fiveRound}`,
        }),
        base(7, '실생활 올림·버림 선택', {
          questionText: realTrap.q,
          displayStr: realTrap.q,
          answerStr: realTrap.a,
          acceptedAnswers: realTrap.acc,
        }),
        base(8, '반올림 원래 수 범위 역산', {
          questionText: `반올림하여 십의 자리까지 나타내면 ${revTarget}이 되는 자연수는\n[  ] 이상 [  ] 이하입니다.`,
          displayStr: `반올림 → ${revTarget} 자연수 범위`,
          answerStr: `${minNat}, ${maxNat}`,
        }),
      ];
    }

    case 'unit_6_1_6_special':
      return generateUnit_6_1_6_SpecialProblems();

    case 'unit_6_2_5_special':
      return generateUnit_6_2_5_SpecialProblems();

    default:
      return null;
  }
}
