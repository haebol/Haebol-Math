/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem } from '../../types/math';
import { gwaWa } from '../../utils/koreanJosa';
import {
  pickUnique,
  hasBatchimNum,
  josaWaGwa,
  josaEulReul,
  makeSpecialTarget,
  makeSpecialBase,
} from './shared';

export const SPECIAL_TARGETS_G1_2 = {
  unit_1_1_3_special: makeSpecialTarget(
    'unit_1_1_3_special',
    1103,
    7,
    '[특화] 가르기·모으기와 0의 계산',
    '[특화] 가르기·모으기와 0의 계산',
    '수 가르기·모으기 그림과 0이 있는 덧셈·뺄셈 집중 훈련',
    '7 → (3, □), 5 + 0 = □'
  ),
  unit_1_2_2_special: makeSpecialTarget(
    'unit_1_2_2_special',
    1202,
    9,
    '[특화] 자릿값 맞추기 (가로셈 함정)',
    '[특화] 자릿값 맞추기',
    '23+4와 23+40처럼 일의 자리와 십의 자리를 헷갈리기 쉬운 가로셈 집중 비교',
    '23 + 4 = □ / 23 + 40 = □'
  ),
  unit_1_2_4_special: makeSpecialTarget(
    'unit_1_2_4_special',
    1204,
    7,
    '[특화] 10 만들어 더하기·빼기',
    '[특화] 10 만들어 더하기·빼기',
    '10 모형 판 그림을 보며 10을 채워 더하고 10에서 빼는 핵심 감각 훈련',
    '8 + 5 = □, 13 − 6 = □'
  ),
  unit_1_2_5_special: makeSpecialTarget(
    'unit_1_2_5_special',
    1205,
    6,
    '[특화] 짧은바늘·긴바늘 함정과 몇 시 30분',
    '[특화] 바늘 함정·몇 시 30분',
    '12시 30분·11시 30분 등 짧은바늘 위치 착각 방지, 정각↔30분 비교, 바늘 설명 및 30분·1시간 뒤 시각 집중',
    '12시 30분 읽기, 7시 vs 7시 30분, 30분 뒤 시각'
  ),
  unit_1_2_6_special: makeSpecialTarget(
    'unit_1_2_6_special',
    1206,
    7,
    '[특화] 10 갈라 더하기·빼기와 빈칸(□)',
    '[특화] 10 갈라 계산·□',
    '10 모형 판으로 받아올림 덧셈과 받아내림 뺄셈을 익히고 덧셈·뺄셈 관계 및 빈칸(□) 역산까지 집중 훈련',
    '8 + 5 = □, 13 − 5 = □, 7 + □ = 13'
  ),
  unit_2_1_3_special: makeSpecialTarget(
    'unit_2_1_3_special',
    2103,
    9,
    '[특화] 빈칸(□) 구하기와 0이 있는 뺄셈',
    '[특화] 빈칸(□)과 0 뺄셈',
    '50−27 같은 끝자리 0 받아내림과 □+18=45 역산 빈칸 구하기 집중 훈련',
    '50 − 27 = □, □ + 18 = 45'
  ),
  unit_2_1_4_special: makeSpecialTarget(
    'unit_2_1_4_special',
    2104,
    6,
    '[특화] 0이 아닌 눈금에서 재기와 어림 함정',
    '[특화] 중간 눈금·어림 함정',
    '눈금 2·3에서 시작하는 부러진 자 읽기(끝 눈금−시작 눈금), 약 몇 cm 어림, 단위 크기와 측정 횟수 반비례 함정 집중 훈련',
    '눈금 2 → 7 = 5 cm, 5.8 cm → 약 6 cm'
  ),
  unit_2_1_6_special: makeSpecialTarget(
    'unit_2_1_6_special',
    2106,
    4,
    '[특화] 그림 보고 곱셈식 만들기',
    '[특화] 그림 보고 곱셈식',
    '묶음 그림을 보고 몇 개씩 몇 묶음을 덧셈식과 곱셈식으로 바꾸는 집중 훈련',
    '3개씩 4묶음 → 3 × 4 = 12'
  ),
  unit_2_2_2_special: makeSpecialTarget(
    'unit_2_2_2_special',
    2202,
    7,
    '[특화] 곱셈의 원리 (묶음·몇 배·덧셈)',
    '[특화] 곱셈의 원리 (묶음·몇 배·덧셈)',
    '같은 수 덧셈의 횟수·묶음·몇 배가 곱셈식이 되는 원리를 반복해서 익히는 집중 훈련',
    '4씩 3묶음 = 4의 3배, 4+4+4 = 4 × 3'
  ),
  unit_2_2_3_special: makeSpecialTarget(
    'unit_2_2_3_special',
    2203,
    7,
    '[특화] 0 함정 변환(1 m 5 cm)과 100 cm 올림·내림',
    '[특화] 0 함정·100 cm 올림내림',
    '1 m 5 cm = 105 cm 중간 0 빠뜨림 방지, 다른 단위 크기 비교, 100 cm 받아올림 합과 1 m 받아내림 차 집중 훈련',
    '1 m 5 cm = 105 cm, 4 m 20 cm − 1 m 50 cm'
  ),
  unit_2_2_4_special: makeSpecialTarget(
    'unit_2_2_4_special',
    2204,
    8,
    '[특화] 50분대 짧은바늘 함정·60진법 변환·걸린 시간',
    '[특화] 50분대 함정·60진법',
    '3시 55분처럼 짧은바늘이 다음 숫자에 붙어 착각하기 쉬운 시각 읽기, 몇 분 전 변환, 1시간=60분 함정 및 정각 넘는 걸린 시간 집중',
    '3시 55분 읽기, 1시간 30분 = 90분, 2시 40분 → 3시 15분'
  ),
} as const;

export function generateSpecialProblemsG1_2(targetId: string): Problem[] | null {
  const base = makeSpecialBase;
  switch (targetId) {
    case 'unit_1_1_3_special': {
      const bondPool = pickUnique(
        [
          { w: 5, l: 2, r: 3, m: 'right' as const },
          { w: 6, l: 4, r: 2, m: 'right' as const },
          { w: 7, l: 3, r: 4, m: 'left' as const },
          { w: 8, l: 5, r: 3, m: 'whole' as const },
          { w: 9, l: 4, r: 5, m: 'right' as const },
          { w: 9, l: 6, r: 3, m: 'whole' as const },
          { w: 8, l: 2, r: 6, m: 'left' as const },
          { w: 7, l: 5, r: 2, m: 'whole' as const },
        ],
        4
      );
      const p1to4 = bondPool.map((b, idx) => {
        const ans = b.m === 'whole' ? b.w : b.m === 'left' ? b.l : b.r;
        const prompt =
          b.m === 'whole'
            ? '모으기를 해 보세요.'
            : '가르기를 해 보세요.';
        return base(idx + 1, '가르기·모으기', {
          questionText: prompt,
          displayStr: prompt,
          answerStr: `${ans}`,
          mathVisual: {
            kind: 'number-bond',
            whole: b.w,
            left: b.l,
            right: b.r,
            missing: b.m,
          },
        });
      });

      const zeroNums = pickUnique([2, 3, 4, 5, 6, 7, 8, 9], 4);
      const p5to8: Problem[] = [
        base(5, '0의 계산', {
          questionText: `${zeroNums[0]} + 0 =`,
          displayStr: `${zeroNums[0]} + 0 =`,
          answerStr: `${zeroNums[0]}`,
        }),
        base(6, '0의 계산', {
          questionText: `0 + ${zeroNums[1]} =`,
          displayStr: `0 + ${zeroNums[1]} =`,
          answerStr: `${zeroNums[1]}`,
        }),
        base(7, '0의 계산', {
          questionText: `${zeroNums[2]} − 0 =`,
          displayStr: `${zeroNums[2]} − 0 =`,
          answerStr: `${zeroNums[2]}`,
        }),
        base(8, '0의 계산', {
          questionText: `${zeroNums[3]} − ${zeroNums[3]} =`,
          displayStr: `${zeroNums[3]} − ${zeroNums[3]} =`,
          answerStr: `0`,
        }),
      ];
      return [...p1to4, ...p5to8];
    }

    case 'unit_1_2_2_special': {
      const addPairs = pickUnique(
        [
          { base: 23, d: 4 },
          { base: 32, d: 5 },
          { base: 41, d: 3 },
          { base: 52, d: 4 },
          { base: 34, d: 5 },
          { base: 25, d: 3 },
        ],
        2
      );
      const subPairs = pickUnique(
        [
          { base: 67, d: 4 },
          { base: 78, d: 5 },
          { base: 86, d: 3 },
          { base: 59, d: 4 },
          { base: 76, d: 2 },
          { base: 68, d: 5 },
        ],
        2
      );
      return [
        base(1, '덧셈 자리 비교', {
          questionText: `일의 자리에 더하기\n${addPairs[0].base} + ${addPairs[0].d} =`,
          displayStr: `${addPairs[0].base} + ${addPairs[0].d} =`,
          answerStr: `${addPairs[0].base + addPairs[0].d}`,
        }),
        base(2, '덧셈 자리 비교', {
          questionText: `십의 자리에 더하기\n${addPairs[0].base} + ${addPairs[0].d * 10} =`,
          displayStr: `${addPairs[0].base} + ${addPairs[0].d * 10} =`,
          answerStr: `${addPairs[0].base + addPairs[0].d * 10}`,
        }),
        base(3, '덧셈 자리 비교', {
          questionText: `일의 자리에 더하기\n${addPairs[1].base} + ${addPairs[1].d} =`,
          displayStr: `${addPairs[1].base} + ${addPairs[1].d} =`,
          answerStr: `${addPairs[1].base + addPairs[1].d}`,
        }),
        base(4, '덧셈 자리 비교', {
          questionText: `십의 자리에 더하기\n${addPairs[1].base} + ${addPairs[1].d * 10} =`,
          displayStr: `${addPairs[1].base} + ${addPairs[1].d * 10} =`,
          answerStr: `${addPairs[1].base + addPairs[1].d * 10}`,
        }),
        base(5, '뺄셈 자리 비교', {
          questionText: `일의 자리에서 빼기\n${subPairs[0].base} − ${subPairs[0].d} =`,
          displayStr: `${subPairs[0].base} − ${subPairs[0].d} =`,
          answerStr: `${subPairs[0].base - subPairs[0].d}`,
        }),
        base(6, '뺄셈 자리 비교', {
          questionText: `십의 자리에서 빼기\n${subPairs[0].base} − ${subPairs[0].d * 10} =`,
          displayStr: `${subPairs[0].base} − ${subPairs[0].d * 10} =`,
          answerStr: `${subPairs[0].base - subPairs[0].d * 10}`,
        }),
        base(7, '뺄셈 자리 비교', {
          questionText: `일의 자리에서 빼기\n${subPairs[1].base} − ${subPairs[1].d} =`,
          displayStr: `${subPairs[1].base} − ${subPairs[1].d} =`,
          answerStr: `${subPairs[1].base - subPairs[1].d}`,
        }),
        base(8, '뺄셈 자리 비교', {
          questionText: `십의 자리에서 빼기\n${subPairs[1].base} − ${subPairs[1].d * 10} =`,
          displayStr: `${subPairs[1].base} − ${subPairs[1].d * 10} =`,
          answerStr: `${subPairs[1].base - subPairs[1].d * 10}`,
        }),
      ];
    }

    case 'unit_1_2_4_special': {
      const make10 = pickUnique([3, 4, 6, 7, 8, 9], 2);
      const addOver = pickUnique(
        [
          { a: 8, b: 5 },
          { a: 9, b: 4 },
          { a: 7, b: 6 },
          { a: 8, b: 6 },
          { a: 9, b: 5 },
          { a: 7, b: 5 },
        ],
        2
      );
      const subOver = pickUnique(
        [
          { a: 13, b: 5 },
          { a: 14, b: 6 },
          { a: 12, b: 7 },
          { a: 15, b: 8 },
          { a: 16, b: 9 },
          { a: 11, b: 4 },
          { a: 13, b: 7 },
          { a: 14, b: 8 },
        ],
        4
      );
      return [
        base(1, '10 만들기', {
          questionText: `10이 되려면 몇 개 더 필요할까요?\n${make10[0]} + [   ] = 10`,
          displayStr: `${make10[0]} + [   ] = 10`,
          answerStr: `${10 - make10[0]}`,
          mathVisual: { kind: 'ten-frame', total: make10[0], mode: 'make10' },
        }),
        base(2, '10 만들기', {
          questionText: `10이 되려면 몇 개 더 필요할까요?\n${make10[1]} + [   ] = 10`,
          displayStr: `${make10[1]} + [   ] = 10`,
          answerStr: `${10 - make10[1]}`,
          mathVisual: { kind: 'ten-frame', total: make10[1], mode: 'make10' },
        }),
        base(3, '10 만들어 더하기', {
          questionText: `10을 만들어 더해 보세요.\n${addOver[0].a} + ${addOver[0].b} =`,
          displayStr: `${addOver[0].a} + ${addOver[0].b} =`,
          answerStr: `${addOver[0].a + addOver[0].b}`,
          mathVisual: {
            kind: 'ten-frame',
            total: addOver[0].a,
            secondCount: addOver[0].b,
            mode: 'add',
          },
        }),
        base(4, '10 만들어 더하기', {
          questionText: `10을 만들어 더해 보세요.\n${addOver[1].a} + ${addOver[1].b} =`,
          displayStr: `${addOver[1].a} + ${addOver[1].b} =`,
          answerStr: `${addOver[1].a + addOver[1].b}`,
          mathVisual: {
            kind: 'ten-frame',
            total: addOver[1].a,
            secondCount: addOver[1].b,
            mode: 'add',
          },
        }),
        ...subOver.map((s, idx) =>
          base(5 + idx, '10에서 빼기', {
            questionText: `10을 이용해 빼 보세요.\n${s.a} − ${s.b} =`,
            displayStr: `${s.a} − ${s.b} =`,
            answerStr: `${s.a - s.b}`,
            mathVisual: {
              kind: 'ten-frame',
              total: s.a,
              crossedOut: s.b,
              mode: 'sub',
            },
          })
        ),
      ];
    }

    case 'unit_1_2_5_special': {
      const trickyHalf = pickUnique([12, 11, 6, 5, 9, 1], 2);
      const pairHour = pickUnique([3, 4, 7, 8, 10], 1)[0];
      const handDesc = pickUnique(
        [
          { h: 7, nxt: 8 },
          { h: 12, nxt: 1 },
          { h: 4, nxt: 5 },
          { h: 9, nxt: 10 },
          { h: 11, nxt: 12 },
        ],
        2
      );
      const shiftHalf = pickUnique([2, 5, 8, 11], 1)[0];
      const shiftHour = pickUnique([3, 6, 9, 12], 1)[0];
      const nextH = (h: number) => (h === 12 ? 1 : h + 1);

      return [
        ...trickyHalf.map((h, idx) =>
          base(idx + 1, '짧은바늘 위치 주의', {
            questionText: '짧은바늘이 어느 두 수 사이에 있는지 보고 시각을 쓰세요.',
            displayStr: `${h}시 30분 읽기`,
            answerStr: `${h}시 30분`,
            mathVisual: { kind: 'clock', hour: h, minute: 30 },
          })
        ),
        base(3, '정각과 30분 비교', {
          questionText: '시계가 가리키는 시각을 쓰세요.',
          displayStr: `${pairHour}시 읽기`,
          answerStr: `${pairHour}시`,
          mathVisual: { kind: 'clock', hour: pairHour, minute: 0 },
        }),
        base(4, '정각과 30분 비교', {
          questionText: '시계가 가리키는 시각을 쓰세요.',
          displayStr: `${pairHour}시 30분 읽기`,
          answerStr: `${pairHour}시 30분`,
          mathVisual: { kind: 'clock', hour: pairHour, minute: 30 },
        }),
        ...handDesc.map((it, idx) => {
          const q = `짧은바늘은 ${it.h}${gwaWa(it.h)} ${it.nxt} 사이, 긴바늘은 6을 가리킵니다. 몇 시 몇 분인가요?`;
          return base(5 + idx, '바늘 설명 → 시각', {
            questionText: q,
            displayStr: q,
            answerStr: `${it.h}시 30분`,
          });
        }),
        base(7, '30분 뒤 시각', {
          questionText: '시계의 시각에서 30분 뒤는 몇 시인가요?',
          displayStr: `${shiftHalf}시 30분의 30분 뒤`,
          answerStr: `${nextH(shiftHalf)}시`,
          mathVisual: { kind: 'clock', hour: shiftHalf, minute: 30 },
        }),
        base(8, '1시간 뒤 시각', {
          questionText: '시계의 시각에서 1시간 뒤는 몇 시 몇 분인가요?',
          displayStr: `${shiftHour}시 30분의 1시간 뒤`,
          answerStr: `${nextH(shiftHour)}시 30분`,
          mathVisual: { kind: 'clock', hour: shiftHour, minute: 30 },
        }),
      ];
    }

    case 'unit_1_2_6_special': {
      const addOver = pickUnique(
        [
          { a: 8, b: 5 },
          { a: 9, b: 4 },
          { a: 7, b: 6 },
          { a: 8, b: 6 },
          { a: 9, b: 5 },
          { a: 6, b: 5 },
        ],
        2
      );
      const subOver = pickUnique(
        [
          { a: 13, b: 5 },
          { a: 14, b: 6 },
          { a: 12, b: 7 },
          { a: 15, b: 8 },
          { a: 16, b: 9 },
          { a: 13, b: 7 },
        ],
        2
      );
      const relPool = pickUnique(
        [
          { a: 8, b: 5 },
          { a: 7, b: 6 },
          { a: 9, b: 6 },
          { a: 8, b: 7 },
          { a: 9, b: 4 },
        ],
        2
      );
      const blankAdd = pickUnique(
        [
          { a: 7, ans: 6 },
          { a: 8, ans: 5 },
          { a: 9, ans: 4 },
          { a: 6, ans: 8 },
        ],
        1
      )[0];
      const blankSub = pickUnique(
        [
          { a: 15, ans: 7 },
          { a: 14, ans: 6 },
          { a: 13, ans: 8 },
          { a: 16, ans: 9 },
        ],
        1
      )[0];

      return [
        ...addOver.map((item, idx) =>
          base(idx + 1, '10 갈라 더하기', {
            questionText: `10을 만들어 더해 보세요.\n${item.a} + ${item.b} =`,
            displayStr: `${item.a} + ${item.b} =`,
            answerStr: `${item.a + item.b}`,
            mathVisual: {
              kind: 'ten-frame',
              total: item.a,
              secondCount: item.b,
              mode: 'add',
            },
          })
        ),
        ...subOver.map((item, idx) =>
          base(3 + idx, '10에서 빼고 더하기', {
            questionText: `10을 이용해 빼 보세요.\n${item.a} − ${item.b} =`,
            displayStr: `${item.a} − ${item.b} =`,
            answerStr: `${item.a - item.b}`,
            mathVisual: {
              kind: 'ten-frame',
              total: item.a,
              crossedOut: item.b,
              mode: 'sub',
            },
          })
        ),
        ...relPool.map((item, idx) => {
          const sum = item.a + item.b;
          const q = `${item.a} + ${item.b} = ${sum}  ➔  ${sum} − ${item.a} = [   ],  ${sum} − ${item.b} = [   ]`;
          return base(5 + idx, '덧셈·뺄셈 관계', {
            questionText: q,
            displayStr: q,
            answerStr: `${item.b}, ${item.a}`,
          });
        }),
        base(7, '받아올림 빈칸(□)', {
          questionText: `${blankAdd.a} + [   ] = ${blankAdd.a + blankAdd.ans}`,
          displayStr: `${blankAdd.a} + [   ] = ${blankAdd.a + blankAdd.ans}`,
          answerStr: `${blankAdd.ans}`,
        }),
        base(8, '받아내림 빈칸(□)', {
          questionText: `${blankSub.a} − [   ] = ${blankSub.a - blankSub.ans}`,
          displayStr: `${blankSub.a} − [   ] = ${blankSub.a - blankSub.ans}`,
          answerStr: `${blankSub.ans}`,
        }),
      ];
    }

    case 'unit_2_1_3_special': {
      const zeroSubs = pickUnique(
        [
          { a: 40, b: 17 },
          { a: 50, b: 24 },
          { a: 60, b: 28 },
          { a: 70, b: 36 },
          { a: 80, b: 45 },
          { a: 90, b: 53 },
          { a: 60, b: 19 },
        ],
        4
      );
      const p1to4: Problem[] = zeroSubs.map((z, idx) =>
        base(idx + 1, '0이 있는 뺄셈', {
          type: 'subtraction',
          format: 'vertical',
          num1: z.a,
          num2: z.b,
          answer: z.a - z.b,
          hasBorrowing: true,
          displayStr: `${z.a} - ${z.b}`,
          answerStr: `${z.a - z.b}`,
        })
      );

      const blankPool = pickUnique(
        [
          { q: '□ + 18 = 45', a: '27' },
          { q: '26 + □ = 53', a: '27' },
          { q: '□ + 29 = 64', a: '35' },
          { q: '37 + □ = 72', a: '35' },
          { q: '62 − □ = 27', a: '35' },
          { q: '□ − 19 = 34', a: '53' },
          { q: '81 − □ = 46', a: '35' },
          { q: '□ − 25 = 48', a: '73' },
        ],
        4
      );
      const p5to8 = blankPool.map((item, idx) =>
        base(5 + idx, '빈칸(□) 구하기', {
          questionText: `빈칸에 알맞은 수를 구하세요.\n${item.q}`,
          displayStr: item.q,
          answerStr: item.a,
        })
      );
      return [...p1to4, ...p5to8];
    }

    case 'unit_2_1_6_special': {
      const picPairs = pickUnique(
        [
          { per: 2, grp: 4 },
          { per: 3, grp: 4 },
          { per: 4, grp: 3 },
          { per: 5, grp: 3 },
          { per: 3, grp: 5 },
          { per: 4, grp: 4 },
          { per: 2, grp: 5 },
          { per: 5, grp: 4 },
        ],
        4
      );
      const p1to4 = picPairs.map((item, idx) => {
        const isFirstTwo = idx < 2;
        const prompt = isFirstTwo
          ? `${item.per}개씩 ${item.grp}묶음은 ${item.per} × [   ] = [   ]입니다.`
          : `그림을 곱셈식으로 나타내세요.\n[   ] × [   ] = ${item.per * item.grp}`;
        const ans = isFirstTwo
          ? `${item.grp}, ${item.per * item.grp}`
          : `${item.per}, ${item.grp}`;
        return base(idx + 1, '그림과 곱셈식', {
          questionText: prompt,
          displayStr: prompt,
          answerStr: ans,
          mathVisual: {
            kind: 'grouped-items',
            groups: item.grp,
            perGroup: item.per,
            shape: idx % 2 === 0 ? 'apple' : 'circle',
          },
        });
      });

      const timesPairs = pickUnique(
        [
          { a: 3, b: 6 },
          { a: 4, b: 5 },
          { a: 6, b: 3 },
          { a: 5, b: 4 },
          { a: 7, b: 2 },
          { a: 2, b: 7 },
        ],
        4
      );
      const p5to8 = timesPairs.map((item, idx) => {
        if (idx < 2) {
          const sumExpr = Array.from({ length: item.b }, () => item.a).join(' + ');
          const q = `${sumExpr} = ${item.a} × [   ]`;
          return base(5 + idx, '덧셈식 ↔ 곱셈식', {
            questionText: q,
            displayStr: q,
            answerStr: `${item.b}`,
          });
        }
        const q = `${item.a}의 ${item.b}배는 얼마인가요?`;
        return base(5 + idx, '몇의 몇 배', {
          questionText: q,
          displayStr: q,
          answerStr: `${item.a * item.b}`,
        });
      });
      return [...p1to4, ...p5to8];
    }

    case 'unit_2_2_2_special': {
      // Q1~Q2: 줄(묶음) 그림을 보고 묶음·몇 배·덧셈식 → 곱셈식 연결
      const rowVisualPairs = pickUnique(
        [
          { per: 4, rows: 3 },
          { per: 3, rows: 4 },
          { per: 5, rows: 3 },
          { per: 4, rows: 4 },
          { per: 3, rows: 3 },
          { per: 5, rows: 2 },
          { per: 6, rows: 3 },
          { per: 2, rows: 4 },
        ],
        3
      );

      const p1Item = rowVisualPairs[0];
      const p2Item = rowVisualPairs[1];
      const p7Item = rowVisualPairs[2];
      const p2SumExpr = Array.from({ length: p2Item.rows }, () => p2Item.per).join(' + ');

      const p1 = base(1, '묶음과 몇 배', {
        questionText: `${p1Item.per}씩 ${p1Item.rows}묶음 = ${p1Item.per}의 ${p1Item.rows}배\n곱셈식: ${p1Item.per} × [   ] = [   ]`,
        displayStr: `${p1Item.per}씩 ${p1Item.rows}묶음`,
        answerStr: `${p1Item.rows}, ${p1Item.per * p1Item.rows}`,
        mathVisual: {
          kind: 'multiplication-rows',
          rows: p1Item.rows,
          perRow: p1Item.per,
          shape: 'apple',
          showRowLabel: true,
        },
      });

      const p2 = base(2, '그림·덧셈·곱셈', {
        questionText: `그림을 덧셈식과 곱셈식으로 쓰세요.\n${p2SumExpr} = ${p2Item.per} × [   ] = [   ]`,
        displayStr: `${p2SumExpr} = ${p2Item.per} × [   ] = [   ]`,
        answerStr: `${p2Item.rows}, ${p2Item.per * p2Item.rows}`,
        mathVisual: {
          kind: 'multiplication-rows',
          rows: p2Item.rows,
          perRow: p2Item.per,
          shape: 'circle',
          showRowLabel: true,
        },
      });

      // Q3~Q4: 같은 수 덧셈의 횟수 → 곱셈식
      const repeatPairs = pickUnique(
        [
          { a: 3, b: 5 },
          { a: 4, b: 5 },
          { a: 6, b: 4 },
          { a: 7, b: 3 },
          { a: 8, b: 4 },
          { a: 9, b: 3 },
          { a: 5, b: 4 },
          { a: 6, b: 5 },
        ],
        2
      );
      const q3Sum = Array.from({ length: repeatPairs[0].b }, () => repeatPairs[0].a).join(' + ');
      const q4Sum = Array.from({ length: repeatPairs[1].b }, () => repeatPairs[1].a).join(' + ');

      const p3 = base(3, '덧셈 횟수 → 곱셈', {
        questionText: `몇 번 더했는지 세어 곱셈식으로 쓰세요.\n${q3Sum} = ${repeatPairs[0].a} × [   ]`,
        displayStr: `${q3Sum} = ${repeatPairs[0].a} × [   ]`,
        answerStr: `${repeatPairs[0].b}`,
      });

      const p4 = base(4, '덧셈 횟수 → 곱셈', {
        questionText: `덧셈식을 곱셈식으로 바꾸어 계산하세요.\n${q4Sum}\n= ${repeatPairs[1].a} × [   ] = [   ]`,
        displayStr: `${q4Sum} = ${repeatPairs[1].a} × [   ] = [   ]`,
        answerStr: `${repeatPairs[1].b}, ${repeatPairs[1].a * repeatPairs[1].b}`,
      });

      // Q5~Q6: 곱셈식의 뜻(덧셈 횟수) & '몇 배' 뜻 연결
      const meaningPairs = pickUnique(
        [
          { a: 6, b: 4 },
          { a: 7, b: 5 },
          { a: 8, b: 3 },
          { a: 9, b: 4 },
          { a: 4, b: 6 },
          { a: 5, b: 7 },
          { a: 3, b: 8 },
          { a: 7, b: 6 },
        ],
        2
      );
      const m5 = meaningPairs[0];
      const m6 = meaningPairs[1];

      const p5 = base(5, '곱셈식 = 덧셈 횟수', {
        questionText: `${m5.a} × ${m5.b}${hasBatchimNum(m5.b) ? '은' : '는'} ${m5.a}${josaEulReul(m5.a)} [   ]번 더한 것입니다.\n${m5.a} × ${m5.b} = [   ]`,
        displayStr: `${m5.a} × ${m5.b}`,
        answerStr: `${m5.b}, ${m5.a * m5.b}`,
      });

      const p6 = base(6, '몇 배의 뜻', {
        questionText: `${m6.a}의 ${m6.b}배는 ${m6.a}${josaEulReul(m6.a)} ${m6.b}번 더한 수입니다.\n${m6.a} × [   ] = [   ]`,
        displayStr: `${m6.a}의 ${m6.b}배`,
        answerStr: `${m6.b}, ${m6.a * m6.b}`,
      });

      // Q7: 그림 보고 묶음·몇 배 → 곱셈식 완성
      const p7 = base(7, '묶음·몇 배 종합', {
        questionText: `그림은 ${p7Item.per}씩 ${p7Item.rows}묶음 (${p7Item.per}의 ${p7Item.rows}배)입니다.\n[   ] × [   ] = [   ]`,
        displayStr: `${p7Item.per}씩 ${p7Item.rows}묶음`,
        answerStr: `${p7Item.per}, ${p7Item.rows}, ${p7Item.per * p7Item.rows}`,
        mathVisual: {
          kind: 'multiplication-rows',
          rows: p7Item.rows,
          perRow: p7Item.per,
          shape: 'star',
          showRowLabel: true,
        },
      });

      // Q8: 덧셈 vs 곱셈 오개념 바로잡기 (a + b vs a를 b번 더하기)
      const trapPair = pickUnique(
        [
          { a: 5, b: 3 },
          { a: 6, b: 4 },
          { a: 4, b: 3 },
          { a: 7, b: 3 },
          { a: 8, b: 3 },
          { a: 9, b: 3 },
        ],
        1
      )[0];
      const trapSum = Array.from({ length: trapPair.b }, () => trapPair.a).join(' + ');
      const correctFirst = Math.random() < 0.5;
      const opt1 = correctFirst ? trapSum : `${trapPair.a} + ${trapPair.b}`;
      const opt2 = correctFirst ? `${trapPair.a} + ${trapPair.b}` : trapSum;
      const p8 = base(8, '덧셈·곱셈 구분', {
        questionText: `${trapPair.a} × ${trapPair.b}${josaWaGwa(trapPair.b)} 같은 것을 찾아 기호를 쓰세요.\n㉠ ${opt1}     ㉡ ${opt2}`,
        displayStr: `${trapPair.a} × ${trapPair.b}${josaWaGwa(trapPair.b)} 같은 식 찾기`,
        answerStr: correctFirst ? '㉠' : '㉡',
      });

      return [p1, p2, p3, p4, p5, p6, p7, p8];
    }

    case 'unit_2_2_4_special': {
      const trap50 = pickUnique(
        [
          { h: 3, m: 55 },
          { h: 6, m: 50 },
          { h: 8, m: 55 },
          { h: 11, m: 55 },
          { h: 4, m: 52 },
          { h: 9, m: 54 },
        ],
        2
      );
      const beforeConv = pickUnique(
        [
          { h: 2, m: 50, nh: 3, bm: 10 },
          { h: 5, m: 55, nh: 6, bm: 5 },
          { h: 7, m: 48, nh: 8, bm: 12 },
          { h: 10, m: 52, nh: 11, bm: 8 },
        ],
        2
      );
      const conv60 = pickUnique(
        [
          { q: '1시간 30분 = [   ]분', a: '90분' },
          { q: '1시간 45분 = [   ]분', a: '105분' },
          { q: '2시간 15분 = [   ]분', a: '135분' },
        ],
        1
      )[0];
      const convRev60 = pickUnique(
        [
          { q: '110분 = [   ]시간 [   ]분', a: '1시간 50분' },
          { q: '100분 = [   ]시간 [   ]분', a: '1시간 40분' },
          { q: '130분 = [   ]시간 [   ]분', a: '2시간 10분' },
        ],
        1
      )[0];
      const crossHour = pickUnique(
        [
          { sh: 2, sm: 40, eh: 3, em: 15, ans: '35분' },
          { sh: 4, sm: 35, eh: 5, em: 20, ans: '45분' },
          { sh: 6, sm: 45, eh: 7, em: 25, ans: '40분' },
          { sh: 8, sm: 50, eh: 9, em: 20, ans: '30분' },
        ],
        2
      );

      return [
        ...trap50.map((c, idx) =>
          base(idx + 1, '50분대 짧은바늘 함정', {
            questionText: '짧은바늘이 아직 다음 숫자에 닿지 않았습니다. 정확한 시각을 쓰세요.',
            displayStr: `${c.h}시 ${c.m}분 읽기`,
            answerStr: `${c.h}시 ${c.m}분`,
            mathVisual: { kind: 'clock', hour: c.h, minute: c.m },
          })
        ),
        base(3, '몇 분 전으로 바꾸기', {
          questionText: `${beforeConv[0].h}시 ${beforeConv[0].m}분 = ${beforeConv[0].nh}시 [   ]분 전`,
          displayStr: `${beforeConv[0].h}시 ${beforeConv[0].m}분 → 몇 분 전`,
          answerStr: `${beforeConv[0].bm}분`,
        }),
        base(4, '몇 분 전 → 몇 시 몇 분', {
          questionText: `${beforeConv[1].nh}시 ${beforeConv[1].bm}분 전 = [   ]시 [   ]분`,
          displayStr: `${beforeConv[1].nh}시 ${beforeConv[1].bm}분 전`,
          answerStr: `${beforeConv[1].h}시 ${beforeConv[1].m}분`,
        }),
        base(5, '1시간 = 60분 함정', {
          questionText: conv60.q,
          displayStr: conv60.q,
          answerStr: conv60.a,
        }),
        base(6, '분 → 시간·분 변환', {
          questionText: convRev60.q,
          displayStr: convRev60.q,
          answerStr: convRev60.a,
        }),
        ...crossHour.map((p, idx) =>
          base(7 + idx, '정각 넘는 걸린 시간', {
            questionText: '시작 시각에서 끝 시각까지 걸린 시간은 몇 분인가요?',
            displayStr: `${p.sh}시 ${p.sm}분 → ${p.eh}시 ${p.em}분`,
            answerStr: p.ans,
            mathVisual: {
              kind: 'clock-pair',
              startHour: p.sh,
              startMinute: p.sm,
              endHour: p.eh,
              endMinute: p.em,
              startLabel: '시작',
              endLabel: '끝',
            },
          })
        ),
      ];
    }
    case 'unit_2_1_4_special': {
      // Q1~Q2: 0이 아닌 눈금에서 시작하는 자 읽기 (SVG)
      const rulerPairs = pickUnique(
        [
          { s: 2, e: 7 },
          { s: 3, e: 9 },
          { s: 1, e: 6 },
          { s: 4, e: 9 },
          { s: 2, e: 8 },
          { s: 3, e: 8 },
        ],
        2
      );
      // Q3~Q4: 부러진 자 문장제 (끝 눈금 − 시작 눈금)
      const brokenPairs = pickUnique(
        [
          { s: 3, e: 11, obj: '색연필' },
          { s: 2, e: 10, obj: '종이띠' },
          { s: 4, e: 12, obj: '크레파스' },
          { s: 5, e: 14, obj: '막대' },
        ],
        2
      );
      // Q5~Q6: 눈금 사이 약 몇 cm 어림 (SVG)
      const approxPairs = pickUnique(
        [
          { mm: 58, ans: '약 6 cm', obj: '지우개' },
          { mm: 42, ans: '약 4 cm', obj: '열쇠' },
          { mm: 68, ans: '약 7 cm', obj: '풀' },
          { mm: 52, ans: '약 5 cm', obj: '클립' },
        ],
        2
      );
      // Q7~Q8: 단위 크기 ↔ 측정 횟수 반비례 함정
      const unitTraps = pickUnique(
        [
          {
            q: '같은 책상을 클립으로 재면 10번, 연필로 재면 3번입니다.\n클립과 연필 중 길이가 더 긴 것은 무엇인가요?',
            a: '연필',
          },
          {
            q: '같은 리본을 지우개로 재면 4번, 단추로 재면 8번입니다.\n지우개와 단추 중 길이가 더 짧은 것은 무엇인가요?',
            a: '단추',
          },
          {
            q: '같은 필통을 뼘으로 쟀더니 지호는 2뼘, 민아는 3뼘이었습니다.\n누구의 한 뼘이 더 긴가요?',
            a: '지호',
          },
        ],
        2
      );

      return [
        ...rulerPairs.map((r, idx) =>
          base(idx + 1, '중간 눈금에서 재기', {
            questionText: '0이 아닌 눈금에서 시작했습니다. 막대의 길이는 몇 cm인가요?',
            displayStr: `눈금 ${r.s} → ${r.e} (${r.e - r.s} cm)`,
            answerStr: `${r.e - r.s} cm`,
            mathVisual: {
              kind: 'ruler',
              totalMm: (r.e - r.s) * 10,
              startCm: r.s,
              endCm: r.e,
              cmOnly: true,
            },
          })
        ),
        ...brokenPairs.map((b, idx) =>
          base(3 + idx, '부러진 자 계산', {
            questionText: `부러진 자의 눈금 ${b.s}에 맞추어 ${b.obj} 길이를 쟀더니 눈금 ${b.e}에 닿았습니다.\n${b.obj}의 길이는 몇 cm인가요?`,
            displayStr: `눈금 ${b.s} → ${b.e}`,
            answerStr: `${b.e - b.s} cm`,
          })
        ),
        ...approxPairs.map((ap, idx) =>
          base(5 + idx, '약 몇 cm 어림', {
            questionText: `눈금에 가까운 쪽을 보고 ${ap.obj}의 길이를 약 몇 cm로 쓰세요.`,
            displayStr: `${ap.obj} 어림 (${ap.ans})`,
            answerStr: ap.ans,
            mathVisual: {
              kind: 'ruler',
              totalMm: ap.mm,
              startCm: 0,
              endCm: ap.mm / 10,
              cmOnly: true,
            },
          })
        ),
        ...unitTraps.map((ut, idx) =>
          base(7 + idx, '단위 크기와 횟수', {
            questionText: ut.q,
            displayStr: ut.q,
            answerStr: ut.a,
          })
        ),
      ];
    }

    case 'unit_2_2_3_special': {
      // Q1~Q2: 중간 0 함정 변환 (1 m 5 cm = 105 cm)
      const zeroConv = pickUnique(
        [
          { m: 1, cm: 5 },
          { m: 2, cm: 8 },
          { m: 3, cm: 4 },
          { m: 4, cm: 9 },
          { m: 5, cm: 7 },
        ],
        2
      );
      // Q3~Q4: 다른 단위 크기 비교 (1 m 8 cm vs 180 cm 함정)
      const cmpTraps = pickUnique(
        [
          { left: '1 m 8 cm', right: '180 cm', ans: '<' },
          { left: '2 m 40 cm', right: '204 cm', ans: '>' },
          { left: '3 m 6 cm', right: '360 cm', ans: '<' },
          { left: '4 m 50 cm', right: '405 cm', ans: '>' },
        ],
        2
      );
      // Q5~Q6: 100 cm 받아올림 길이의 합 (compoundMath 세로셈)
      const carryAdds = pickUnique(
        [
          { m1: 1, cm1: 65, m2: 2, cm2: 50 },
          { m1: 2, cm1: 75, m2: 1, cm2: 45 },
          { m1: 3, cm1: 80, m2: 1, cm2: 55 },
          { m1: 2, cm1: 60, m2: 2, cm2: 70 },
        ],
        2
      );
      // Q7~Q8: 1 m = 100 cm 받아내림 길이의 차 (compoundMath 세로셈)
      const borrowSubs = pickUnique(
        [
          { m1: 4, cm1: 20, m2: 1, cm2: 55 },
          { m1: 5, cm1: 30, m2: 2, cm2: 75 },
          { m1: 6, cm1: 15, m2: 2, cm2: 60 },
          { m1: 3, cm1: 25, m2: 1, cm2: 80 },
        ],
        2
      );

      return [
        base(1, '중간 0 함정 변환', {
          questionText: `십의 자리 0을 잊지 마세요!\n${zeroConv[0].m} m ${zeroConv[0].cm} cm = [   ] cm`,
          displayStr: `${zeroConv[0].m} m ${zeroConv[0].cm} cm = [   ] cm`,
          answerStr: `${zeroConv[0].m * 100 + zeroConv[0].cm} cm`,
        }),
        base(2, '중간 0 함정 변환', {
          questionText: `${zeroConv[1].m * 100 + zeroConv[1].cm} cm = [   ] m [   ] cm`,
          displayStr: `${zeroConv[1].m * 100 + zeroConv[1].cm} cm = [   ] m [   ] cm`,
          answerStr: `${zeroConv[1].m} m ${zeroConv[1].cm} cm`,
        }),
        ...cmpTraps.map((c, idx) =>
          base(3 + idx, '단위 통일 크기 비교', {
            questionText: `cm로 통일해 비교하세요. (>, =, <)\n${c.left}  ○  ${c.right}`,
            displayStr: `${c.left} ○ ${c.right}`,
            answerStr: c.ans,
          })
        ),
        ...carryAdds.map((a, idx) => {
          const sum = a.m1 * 100 + a.cm1 + a.m2 * 100 + a.cm2;
          const ansM = Math.floor(sum / 100);
          const ansCm = sum % 100;
          return base(5 + idx, '100 cm 받아올림 합', {
            type: 'addition',
            format: 'vertical',
            displayStr: `${a.m1} m ${a.cm1} cm + ${a.m2} m ${a.cm2} cm`,
            answerStr: ansCm === 0 ? `${ansM} m` : `${ansM} m ${ansCm} cm`,
            compoundMath: {
              unitMajor: 'm',
              unitMinor: 'cm',
              val1Major: a.m1,
              val1Minor: a.cm1,
              val2Major: a.m2,
              val2Minor: a.cm2,
              op: '+',
              ansMajor: ansM,
              ansMinor: ansCm,
            },
          });
        }),
        ...borrowSubs.map((s, idx) => {
          const diff = s.m1 * 100 + s.cm1 - (s.m2 * 100 + s.cm2);
          const ansM = Math.floor(diff / 100);
          const ansCm = diff % 100;
          return base(7 + idx, '1 m 받아내림 차', {
            type: 'subtraction',
            format: 'vertical',
            displayStr: `${s.m1} m ${s.cm1} cm − ${s.m2} m ${s.cm2} cm`,
            answerStr: ansCm === 0 ? `${ansM} m` : `${ansM} m ${ansCm} cm`,
            compoundMath: {
              unitMajor: 'm',
              unitMinor: 'cm',
              val1Major: s.m1,
              val1Minor: s.cm1,
              val2Major: s.m2,
              val2Minor: s.cm2,
              op: '-',
              ansMajor: ansM,
              ansMinor: ansCm,
            },
          });
        }),
      ];
    }

    default:
      return null;
  }
}
