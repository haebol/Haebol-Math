/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem } from '../../types/math';
import { eulReul } from '../../utils/koreanJosa';
import {
  NATIVE_KOREAN_1_TO_9,
  SINO_KOREAN_1_TO_9,
  toKorean4Digit,
  toNativeKorean2Digit,
} from '../unitBuilderShared';
import {
  makeSpecialBase,
  makeSpecialTarget,
  pickUnique,
  randInt,
  shuffle,
} from './shared';

export const SPECIAL_TARGETS_G1_2_EXTRA = {
  unit_1_1_1_special: makeSpecialTarget(
    'unit_1_1_1_special',
    1101,
    6,
    '[특화] 0의 뜻·순서(몇째)와 1 큰·작은 수 함정',
    '[특화] 0·순서·1 큰/작은 수',
    '하나~아홉/일~구 읽기 구분, 앞에서/뒤에서 몇째 순서 함정, 0의 의미와 1 큰 수·1 작은 수 집중 훈련',
    '7 → 일곱/칠, 앞에서 셋째 vs 뒤에서 둘째, 1보다 1 작은 수 = 0'
  ),
  unit_1_1_2_special: makeSpecialTarget(
    'unit_1_1_2_special',
    1102,
    5,
    '[특화] 상자·둥근기둥·공 모양 성질 비교 함정',
    '[특화] 입체 모양 성질 비교',
    '세 가지 입체 모양 구분과 잘 쌓이는 모양(상자·둥근기둥 세우기) vs 잘 굴러가는 모양(둥근기둥 눕히기·공) 함정 집중',
    '쌓기·굴리기 모두 되는 모양 = 둥근기둥 모양'
  ),
  unit_1_1_4_special: makeSpecialTarget(
    'unit_1_1_4_special',
    1104,
    5,
    '[특화] 세 대상 길이·무게·넓이·들이 비교 함정',
    '[특화] 4가지 측정 비교 함정',
    '가장 긴/짧은 것, 시소 기울기(아래쪽이 무거움), 넓이 칸 수 비교, 컵 높이·폭이 다를 때 들이 비교 집중',
    '시소 내려간 쪽 = 더 무거움, 가장 넓은·가장 많이 담기는 것'
  ),
  unit_1_1_5_special: makeSpecialTarget(
    'unit_1_1_5_special',
    1105,
    6,
    '[특화] 묶음(10개씩)·낱개 뒤집기와 수의 순서 함정',
    '[특화] 묶음·낱개 자리 함정',
    '낱개를 먼저 말한 묶음-낱개 뒤집기 함정(낱개 4개, 10개씩 묶음 3개 → 34), 수 크기 비교와 1 큰·작은 수 집중',
    '낱개 7개와 10개씩 묶음 2개 = 27 (72 함정 방지)'
  ),
  unit_1_2_1_special: makeSpecialTarget(
    'unit_1_2_1_special',
    1201,
    6,
    '[특화] 100까지의 수 뛰어 세기·십/일 자리 함정',
    '[특화] 100까지의 수 함정',
    '낱개 먼저 제시하는 자릿값 함정, 10씩 뛰어 세기, 99보다 1 큰 수(100), 십의 자리·일의 자리 비교 집중 훈련',
    '10개씩 8묶음과 낱개 5개, 68에서 10씩 2번 뛰어 세기 → 88'
  ),
  unit_1_2_3_special: makeSpecialTarget(
    'unit_1_2_3_special',
    1203,
    5,
    '[특화] △·□·○ 도형 구분과 배열 특징 집중',
    '[특화] 평면 모양 성질·배열',
    '삼각형·사각형·원의 곧은 선/굽은 선, 뾰족한 곳 개수 구분 및 실생활 물건 본뜬 모양 함정 집중 훈련',
    '뾰족한 곳 3개=△, 4개=□, 0개=○'
  ),
  unit_2_1_1_special: makeSpecialTarget(
    'unit_2_1_1_special',
    2101,
    6,
    '[특화] 중간 0이 있는 세 자리 수·자릿값과 뛰어 세기',
    '[특화] 중간 0·세 자리 자릿값',
    '십의 자리나 일의 자리가 비어 0을 채우는 함정(삼백오 → 305), 같은 숫자의 자릿값 차이, 100씩/10씩 뛰어 세기 집중',
    '100이 4개, 1이 7개 → 407 (47 함정 방지)'
  ),
  unit_2_1_2_special: makeSpecialTarget(
    'unit_2_1_2_special',
    2102,
    6,
    '[특화] 변·꼭짓점 개수와 쌓기나무·도형 판별 함정',
    '[특화] 변·꼭짓점·쌓기나무',
    '삼·사·오·육각형 변·꼭짓점 규칙, 굽은 선·열린 도형 탈락 함정, 쌓기나무 보이지 않는 바닥 개수 포함 세기 집중',
    '변이 5개=오각형, 2층 아래 숨은 쌓기나무 포함 개수'
  ),
  unit_2_1_5_special: makeSpecialTarget(
    'unit_2_1_5_special',
    2105,
    5,
    '[특화] 객관적 분류 기준 판별과 분류 표 합계·빈칸',
    '[특화] 분류 기준·표 빈칸',
    '누가 분류해도 결과가 같은 기준 vs 주관적 기준(예쁜 것) 구분, 분류 표에서 빠진 항목 역산과 차이 비교 집중',
    '객관 기준 찾기, 전체 합계 − 나머지 항목 = 빈칸'
  ),
  unit_2_2_1_special: makeSpecialTarget(
    'unit_2_2_1_special',
    2201,
    6,
    '[특화] 중간 0 네 자리 수 읽고 쓰기·자릿값 비교 함정',
    '[특화] 중간 0·네 자리 비교',
    '사천오십(4050)·삼천칠(3007)처럼 중간 0이 1~2개 숨은 수 쓰기, 숫자의 자릿값과 천→백→십→일 순서 크기 비교 집중',
    '1000이 5, 10이 3 → 5030, 4890 ○ 4901'
  ),
  unit_2_2_5_special: makeSpecialTarget(
    'unit_2_2_5_special',
    2205,
    5,
    '[특화] ○ 그래프 읽기·표와 그래프 비교·합계 빈칸',
    '[특화] 표·○ 그래프 비교',
    '○ 그래프에서 항목별 수와 최대·최소 차이 읽기, 표의 합계로 빠진 항목 역산, 표와 그래프의 장점 구분 집중',
    '○ 1개 = 1명 읽기, 합계로 빈칸 역산, 표 vs 그래프 장점'
  ),
  unit_2_2_6_special: makeSpecialTarget(
    'unit_2_2_6_special',
    2206,
    5,
    '[특화] 덧셈표·곱셈표 규칙과 무늬·수 배열 추론',
    '[특화] 표 규칙·배열 추론',
    '덧셈표 대각선/가로·세로 규칙, 곱셈표 뛰어 세기 빈칸, 반복 무늬에서 다음·몇째 모양 추론과 수 배열 규칙 집중',
    '덧셈표·곱셈표 빈칸, 3개 반복 무늬의 다음 모양'
  ),
} as const;

export function generateSpecialProblemsG1_2Extra(targetId: string): Problem[] | null {
  const base = makeSpecialBase;
  switch (targetId) {
    /* 1-1 1단원. 9까지의 수 */
    case 'unit_1_1_1_special': {
      const readNums = pickUnique([3, 4, 5, 6, 7, 8, 9], 2);
      const cmpPairs = pickUnique<[number, number]>(
        [
          [4, 7],
          [8, 5],
          [3, 9],
          [6, 2],
          [9, 7],
        ],
        2
      );
      const ordItems = pickUnique(
        [
          { animals: '강아지 - 고양이 - 토끼 - 병아리 - 오리', ask: '앞에서 셋째 동물은 무엇인가요?', ans: '토끼' },
          { animals: '사자 - 호랑이 - 코끼리 - 기린 - 원숭이', ask: '뒤에서 둘째 동물은 무엇인가요?', ans: '기린' },
          { animals: '딸기 - 사과 - 포도 - 바나나 - 수박', ask: '앞에서 넷째 과일은 무엇인가요?', ans: '바나나' },
          { animals: '버스 - 기차 - 자전거 - 비행기 - 배', ask: '뒤에서 첫째 탈것은 무엇인가요?', ans: '배' },
        ],
        2
      );
      const n1 = randInt(3, 8);
      const n2 = n1 === 8 ? 5 : n1 + 1;
      return [
        base(1, '두 가지 읽기', {
          questionText: `수 ${readNums[0]}${eulReul(readNums[0])} 우리말(하나, 둘, …)로 어떻게 읽나요?`,
          displayStr: `${readNums[0]} → 우리말 읽기`,
          answerStr: NATIVE_KOREAN_1_TO_9[readNums[0]],
        }),
        base(2, '두 가지 읽기', {
          questionText: `수 ${readNums[1]}${eulReul(readNums[1])} 한자어(일, 이, …)로 어떻게 읽나요?`,
          displayStr: `${readNums[1]} → 한자어 읽기`,
          answerStr: SINO_KOREAN_1_TO_9[readNums[1]],
        }),
        base(3, '1 큰 수 · 1 작은 수', {
          questionText: `${n1}보다 1 큰 수는 [  ]이고, ${n1}보다 1 작은 수는 [  ]입니다.`,
          displayStr: `${n1}보다 1 큰 수, 1 작은 수`,
          answerStr: `${n1 + 1}, ${n1 - 1}`,
          acceptedAnswers: [`${n1 + 1}, ${n1 - 1}`, `${n1 + 1},${n1 - 1}`],
        }),
        base(4, '크기 비교', {
          questionText: `두 수 중 더 큰 수에 O 하세요.\n${cmpPairs[0][0]}  /  ${cmpPairs[0][1]}`,
          displayStr: `${cmpPairs[0][0]} ○ ${cmpPairs[0][1]}`,
          answerStr: `${Math.max(cmpPairs[0][0], cmpPairs[0][1])}`,
          choiceItems: [`${cmpPairs[0][0]}`, `${cmpPairs[0][1]}`],
        }),
        base(5, '0의 뜻 함정', {
          questionText: '접시에 귤이 1개 있었습니다. 1개를 모두 먹으면 남은 귤은 몇 개인가요?',
          displayStr: '1보다 1 작은 수',
          answerStr: '0개',
          acceptedAnswers: ['0', '0개'],
        }),
        base(6, '순서(몇째) 함정', {
          questionText: `${ordItems[0].animals}\n${ordItems[0].ask}`,
          displayStr: ordItems[0].ask,
          answerStr: ordItems[0].ans,
        }),
        base(7, '순서(뒤에서) 함정', {
          questionText: `${ordItems[1].animals}\n${ordItems[1].ask}`,
          displayStr: ordItems[1].ask,
          answerStr: ordItems[1].ans,
        }),
        base(8, '조건에 맞는 수', {
          questionText: `${n2 - 1}보다 크고 ${n2 + 1}보다 작은 수는 무엇인가요?`,
          displayStr: `${n2 - 1} < □ < ${n2 + 1}`,
          answerStr: `${n2}`,
        }),
      ];
    }

    /* 1-1 2단원. 여러 가지 모양 */
    case 'unit_1_1_2_special': {
      const baseShapes = [
        { label: '가', type: 'box' as const, name: '상자 모양' },
        { label: '나', type: 'cylinder' as const, name: '둥근기둥 모양' },
        { label: '다', type: 'sphere' as const, name: '공 모양' },
      ];
      const o1 = shuffle(baseShapes).map((s, i) => ({ ...s, label: ['가', '나', '다'][i] }));
      const o2 = shuffle(baseShapes).map((s, i) => ({ ...s, label: ['가', '나', '다'][i] }));
      const o3 = shuffle(baseShapes).map((s, i) => ({ ...s, label: ['가', '나', '다'][i] }));
      return [
        base(1, '상자 모양 찾기', {
          questionText: '그림에서 평평한 면으로만 둘러싸인 상자 모양은 어느 것인가요?',
          displayStr: '상자 모양 찾기',
          answerStr: o1.find(x => x.type === 'box')!.label,
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: o1 },
        }),
        base(2, '둥근기둥 모양 찾기', {
          questionText: '그림에서 둥근 부분과 평평한 부분이 모두 있는 모양은 어느 것인가요?',
          displayStr: '둥근기둥 모양 찾기',
          answerStr: o2.find(x => x.type === 'cylinder')!.label,
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: o2 },
        }),
        base(3, '공 모양 찾기', {
          questionText: '그림에서 뾰족한 곳도 평평한 곳도 없는 공 모양은 어느 것인가요?',
          displayStr: '공 모양 찾기',
          answerStr: o3.find(x => x.type === 'sphere')!.label,
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: o3 },
        }),
        base(4, '실생활 물건 분류', {
          questionText: '다음 중 둥근기둥 모양과 같은 물건에 O 하세요.',
          displayStr: '둥근기둥 모양 물건',
          answerStr: '음료수 캔',
          choiceItems: ['주사위', '음료수 캔', '축구공'],
        }),
        base(5, '쌓기·굴리기 함정', {
          questionText: '세우면 잘 쌓을 수 있고, 눕히면 잘 굴러가는 모양은 무엇인가요?',
          displayStr: '쌓기·굴리기 모두 가능',
          answerStr: '둥근기둥 모양',
          acceptedAnswers: ['둥근기둥 모양', '둥근기둥'],
          choiceItems: ['상자 모양', '둥근기둥 모양', '공 모양'],
        }),
        base(6, '잘 쌓이지 않는 모양', {
          questionText: '어느 쪽으로 놓아도 잘 굴러가서 위로 쌓기 가장 어려운 모양은 무엇인가요?',
          displayStr: '쌓기 어려운 모양',
          answerStr: '공 모양',
          acceptedAnswers: ['공 모양', '공'],
          choiceItems: ['상자 모양', '둥근기둥 모양', '공 모양'],
        }),
        base(7, '굴러가지 않는 모양', {
          questionText: '상자 모양, 둥근기둥 모양, 공 모양 중 잘 굴러가지 않는 모양은 무엇인가요?',
          displayStr: '굴러가지 않는 모양',
          answerStr: '상자 모양',
          acceptedAnswers: ['상자 모양', '상자'],
          choiceItems: ['상자 모양', '둥근기둥 모양', '공 모양'],
        }),
        base(8, '설명 보고 모양 맞히기', {
          questionText: '「평평한 면이 있고, 뾰족한 부분이 있습니다.」 어떤 모양에 대한 설명인가요?',
          displayStr: '설명 보고 모양 찾기',
          answerStr: '상자 모양',
          acceptedAnswers: ['상자 모양', '상자'],
          choiceItems: ['상자 모양', '둥근기둥 모양', '공 모양'],
        }),
      ];
    }

    /* 1-1 4단원. 비교하기 */
    case 'unit_1_1_4_special': {
      const bars1 = shuffle([
        { label: '가', length: 9 },
        { label: '나', length: 4 },
        { label: '다', length: 7 },
      ]);
      const bars2 = shuffle([
        { label: '가', length: 3 },
        { label: '나', length: 8 },
        { label: '다', length: 6 },
      ]);
      const grids = shuffle([
        { label: '가', cols: 4, rows: 3 },
        { label: '나', cols: 2, rows: 3 },
        { label: '다', cols: 3, rows: 3 },
      ]);
      const cups = shuffle([
        { label: '가', width: 32, height: 48, fillRatio: 0.9 },
        { label: '나', width: 22, height: 34, fillRatio: 0.9 },
        { label: '다', width: 26, height: 40, fillRatio: 0.9 },
      ]);
      const longestBar = bars1.reduce((a, b) => (a.length > b.length ? a : b));
      const shortestBar = bars2.reduce((a, b) => (a.length < b.length ? a : b));
      const widestGrid = grids.reduce((a, b) => (a.cols * a.rows > b.cols * b.rows ? a : b));
      const biggestCup = cups.reduce((a, b) => (a.width * a.height > b.width * b.height ? a : b));
      return [
        base(1, '길이 비교 (가장 긴 것)', {
          questionText: '세 막대 중 길이가 가장 긴 것은 어느 것인가요?',
          displayStr: '가장 긴 막대',
          answerStr: longestBar.label,
          mathVisual: { kind: 'shape-2d-set', variant: 'compare-bars', bars: bars1 },
        }),
        base(2, '길이 비교 (가장 짧은 것)', {
          questionText: '세 막대 중 길이가 가장 짧은 것은 어느 것인가요?',
          displayStr: '가장 짧은 막대',
          answerStr: shortestBar.label,
          mathVisual: { kind: 'shape-2d-set', variant: 'compare-bars', bars: bars2 },
        }),
        base(3, '무게 비교 (시소 기울기)', {
          questionText: '양팔저울을 보고 수박과 귤 중 더 무거운 것은 무엇인가요?',
          displayStr: '더 무거운 것 찾기',
          answerStr: '수박',
          choiceItems: ['수박', '귤'],
          mathVisual: {
            kind: 'balance-scale',
            mode: 'tilt',
            leftLabel: '수박',
            rightLabel: '귤',
            heavierSide: 'left',
          },
        }),
        base(4, '넓이 비교 (칸 수)', {
          questionText: '세 색종이 중 넓이가 가장 넓은 것은 어느 것인가요?',
          displayStr: '가장 넓은 색종이',
          answerStr: widestGrid.label,
          mathVisual: { kind: 'shape-2d-set', variant: 'area-grid', grids },
        }),
        base(5, '들이 비교', {
          questionText: '세 컵 중 물을 가장 많이 담을 수 있는 것은 어느 것인가요?',
          displayStr: '가장 많이 담기는 컵',
          answerStr: biggestCup.label,
          mathVisual: { kind: 'shape-2d-set', variant: 'cup-fill', cups },
        }),
        base(6, '무게 비교 함정 (더 가벼운 것)', {
          questionText: '양팔저울에서 위로 올라간 쪽이 더 가볍습니다. 필통과 지우개 중 더 가벼운 것은 무엇인가요?',
          displayStr: '더 가벼운 것 찾기',
          answerStr: '지우개',
          choiceItems: ['필통', '지우개'],
          mathVisual: {
            kind: 'balance-scale',
            mode: 'tilt',
            leftLabel: '지우개',
            rightLabel: '필통',
            heavierSide: 'right',
          },
        }),
        base(7, '세 대상 순서 추론 (길이)', {
          questionText: '빨간 끈은 파란 끈보다 길고, 파란 끈은 노란 끈보다 깁니다. 가장 짧은 끈은 어느 색인가요?',
          displayStr: '세 끈 중 가장 짧은 것',
          answerStr: '노란 끈',
          acceptedAnswers: ['노란 끈', '노란색', '노랑'],
          choiceItems: ['빨간 끈', '파란 끈', '노란 끈'],
        }),
        base(8, '세 대상 순서 추론 (무게)', {
          questionText: '사과는 바나나보다 무겁고, 멜론은 사과보다 무겁습니다. 가장 무거운 과일은 무엇인가요?',
          displayStr: '세 과일 중 가장 무거운 것',
          answerStr: '멜론',
          choiceItems: ['사과', '바나나', '멜론'],
        }),
      ];
    }

    /* 1-1 5단원. 50까지의 수 */
    case 'unit_1_1_5_special': {
      const b1 = { t: randInt(2, 4), o: randInt(2, 8) };
      const b2 = { t: b1.t === 4 ? 1 : b1.t + 1, o: randInt(1, 9) };
      const flip1 = { t: 2, o: 7 };
      const flip2 = { t: 4, o: 3 };
      const seqN = randInt(28, 39);
      const cmpA = 39;
      const cmpB = 41;
      const readVal = pickUnique([24, 35, 42, 47], 1)[0];
      return [
        base(1, '수 모형 읽기', {
          questionText: '수 모형이 나타내는 수는 얼마인가요?',
          displayStr: '수 모형 읽기',
          answerStr: `${b1.t * 10 + b1.o}`,
          mathVisual: { kind: 'base-ten-blocks', tens: b1.t, ones: b1.o },
        }),
        base(2, '수 모형 읽기', {
          questionText: '수 모형이 나타내는 수는 얼마인가요?',
          displayStr: '수 모형 읽기',
          answerStr: `${b2.t * 10 + b2.o}`,
          mathVisual: { kind: 'base-ten-blocks', tens: b2.t, ones: b2.o },
        }),
        base(3, '우리말 읽기', {
          questionText: `수 ${readVal}${eulReul(readVal)} 우리말(스물, 서른, 마흔…)로 어떻게 읽나요?`,
          displayStr: `${readVal} 우리말 읽기`,
          answerStr: toNativeKorean2Digit(readVal),
        }),
        base(4, '1 큰 수 · 1 작은 수', {
          questionText: `${seqN}보다 1 작은 수는 [  ]이고, 1 큰 수는 [  ]입니다.`,
          displayStr: `${seqN} 앞뒤 수`,
          answerStr: `${seqN - 1}, ${seqN + 1}`,
          acceptedAnswers: [`${seqN - 1}, ${seqN + 1}`, `${seqN - 1},${seqN + 1}`],
        }),
        base(5, '묶음·낱개 뒤집기 함정', {
          questionText: `낱개 ${flip1.o}개와 10개씩 묶음 ${flip1.t}개가 나타내는 수는 얼마인가요?`,
          displayStr: `낱개 ${flip1.o}, 10묶음 ${flip1.t}`,
          answerStr: `${flip1.t * 10 + flip1.o}`,
        }),
        base(6, '묶음·낱개 뒤집기 함정', {
          questionText: `낱개 ${flip2.o}개와 10개씩 묶음 ${flip2.t}개가 나타내는 수는 얼마인가요?`,
          displayStr: `낱개 ${flip2.o}, 10묶음 ${flip2.t}`,
          answerStr: `${flip2.t * 10 + flip2.o}`,
        }),
        base(7, '십의 자리 비교 함정', {
          questionText: `두 수의 크기를 비교해 ○ 안에 >, <를 써넣으세요.\n${cmpA} ○ ${cmpB}`,
          displayStr: `${cmpA} ○ ${cmpB}`,
          answerStr: '<',
          choiceItems: ['>', '<'],
        }),
        base(8, '묶음만 있는 수 (끝자리 0)', {
          questionText: '10개씩 묶음 4개와 낱개 0개가 나타내는 수는 얼마인가요?',
          displayStr: '10묶음 4개, 낱개 0개',
          answerStr: '40',
        }),
      ];
    }

    /* 1-2 1단원. 100까지의 수 */
    case 'unit_1_2_1_special': {
      const m1 = { t: randInt(6, 9), o: randInt(1, 8) };
      const flip1 = { t: 7, o: 4 };
      const flip2 = { t: 8, o: 6 };
      const jumpStart = randInt(52, 69);
      const cmpPairs = pickUnique<[number, number]>(
        [
          [79, 81],
          [68, 86],
          [59, 60],
          [89, 91],
        ],
        2
      );
      return [
        base(1, '수 모형 읽기', {
          questionText: '수 모형이 나타내는 수는 얼마인가요?',
          displayStr: '100까지의 수 모형',
          answerStr: `${m1.t * 10 + m1.o}`,
          mathVisual: { kind: 'base-ten-blocks', tens: m1.t, ones: m1.o },
        }),
        base(2, '99보다 1 큰 수', {
          questionText: '99보다 1 큰 수는 [  ]이고, 10이 10개 모인 수와 같습니다.',
          displayStr: '99보다 1 큰 수',
          answerStr: '100',
        }),
        base(3, '10씩 뛰어 세기', {
          questionText: `${jumpStart}에서 10씩 2번 뛰어 센 수는 얼마인가요?`,
          displayStr: `${jumpStart} → +10 → +10`,
          answerStr: `${jumpStart + 20}`,
        }),
        base(4, '짝수 · 홀수 구분', {
          questionText: '다음 수 중 짝수(둘씩 짝지을 수 있는 수)에 O 하세요.',
          displayStr: '짝수 찾기',
          answerStr: '64',
          choiceItems: ['57', '64', '89'],
        }),
        base(5, '묶음·낱개 뒤집기 함정', {
          questionText: `낱개 ${flip1.o}개와 10개씩 묶음 ${flip1.t}개가 나타내는 수는 얼마인가요?`,
          displayStr: `낱개 ${flip1.o}, 10묶음 ${flip1.t}`,
          answerStr: `${flip1.t * 10 + flip1.o}`,
        }),
        base(6, '자리 숫자 조건 함정', {
          questionText: `일의 자리 숫자가 ${flip2.o}이고 십의 자리 숫자가 ${flip2.t}인 두 자리 수는 무엇인가요?`,
          displayStr: `일의 자리 ${flip2.o}, 십의 자리 ${flip2.t}`,
          answerStr: `${flip2.t * 10 + flip2.o}`,
        }),
        base(7, '크기 비교 함정', {
          questionText: `두 수의 크기를 비교해 ○ 안에 >, <를 써넣으세요.\n${cmpPairs[0][0]} ○ ${cmpPairs[0][1]}`,
          displayStr: `${cmpPairs[0][0]} ○ ${cmpPairs[0][1]}`,
          answerStr: cmpPairs[0][0] > cmpPairs[0][1] ? '>' : '<',
          choiceItems: ['>', '<'],
        }),
        base(8, '10 작은 수 역산', {
          questionText: '어떤 수보다 10 큰 수가 85입니다. 어떤 수는 무엇인가요?',
          displayStr: '□ + 10 = 85',
          answerStr: '75',
        }),
      ];
    }

    /* 1-2 3단원. 여러 가지 모양 */
    case 'unit_1_2_3_special': {
      const shapes = [
        { label: '가', type: 'triangle' as const },
        { label: '나', type: 'square' as const },
        { label: '다', type: 'circle' as const },
      ];
      const o1 = shuffle(shapes).map((s, i) => ({ ...s, label: ['가', '나', '다'][i] }));
      const o2 = shuffle(shapes).map((s, i) => ({ ...s, label: ['가', '나', '다'][i] }));
      const o3 = shuffle(shapes).map((s, i) => ({ ...s, label: ['가', '나', '다'][i] }));
      return [
        base(1, '△ 모양 찾기', {
          questionText: '그림에서 뾰족한 곳이 3곳인 △ 모양은 어느 것인가요?',
          displayStr: '△ 모양 찾기',
          answerStr: o1.find(x => x.type === 'triangle')!.label,
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: o1 },
        }),
        base(2, '□ 모양 찾기', {
          questionText: '그림에서 곧은 선이 4개인 □ 모양은 어느 것인가요?',
          displayStr: '□ 모양 찾기',
          answerStr: o2.find(x => x.type === 'square')!.label,
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: o2 },
        }),
        base(3, '○ 모양 찾기', {
          questionText: '그림에서 뾰족한 곳이 없이 둥근 ○ 모양은 어느 것인가요?',
          displayStr: '○ 모양 찾기',
          answerStr: o3.find(x => x.type === 'circle')!.label,
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: o3 },
        }),
        base(4, '본뜬 모양 찾기', {
          questionText: '둥근기둥 모양의 바닥을 대고 본뜨면 어떤 모양이 나오나요?',
          displayStr: '둥근기둥 바닥 본뜨기',
          answerStr: '○ 모양',
          acceptedAnswers: ['○ 모양', '○', '동그라미', '원'],
          choiceItems: ['△ 모양', '□ 모양', '○ 모양'],
        }),
        base(5, '상자 모양 본뜨기', {
          questionText: '상자 모양의 한 면을 대고 본뜨면 어떤 모양이 나오나요?',
          displayStr: '상자 면 본뜨기',
          answerStr: '□ 모양',
          acceptedAnswers: ['□ 모양', '□', '네모', '사각형'],
          choiceItems: ['△ 모양', '□ 모양', '○ 모양'],
        }),
        base(6, '성질 비교 함정', {
          questionText: '△ 모양과 □ 모양의 공통점은 모두 [  ] 선으로 둘러싸여 있다는 것입니다.',
          displayStr: '△과 □의 공통점',
          answerStr: '곧은',
          choiceItems: ['곧은', '굽은'],
        }),
        base(7, '모양 개수 세기', {
          questionText: '△ 모양 2개와 □ 모양 1개에 있는 뾰족한 곳은 모두 몇 곳인가요?',
          displayStr: '3 + 3 + 4 = □',
          answerStr: '10곳',
          acceptedAnswers: ['10', '10곳', '10개'],
        }),
        base(8, '규칙 배열 추론', {
          questionText: '규칙에 따라 빈칸에 알맞은 모양을 고르세요.\n△ - □ - ○ - △ - □ - ○ - △ - [  ]',
          displayStr: '△-□-○ 반복 규칙',
          answerStr: '□',
          choiceItems: ['△', '□', '○'],
        }),
      ];
    }

    /* 2-1 1단원. 세 자리 수 */
    case 'unit_2_1_1_special': {
      const m1 = { h: randInt(2, 5), t: 0, o: randInt(3, 9) };
      const m2 = { h: randInt(3, 7), t: randInt(2, 8), o: 0 };
      const z1 = randInt(3, 8) * 100 + randInt(2, 9);
      const z2 = randInt(4, 9) * 100 + randInt(2, 8) * 10;
      const pvNum = 545;
      const jumpBase = randInt(240, 480);
      return [
        base(1, '중간 0 수 모형 읽기', {
          questionText: '수 모형이 나타내는 세 자리 수는 얼마인가요?',
          displayStr: '십의 자리가 0인 수 모형',
          answerStr: `${m1.h * 100 + m1.o}`,
          mathVisual: { kind: 'base-ten-blocks', hundreds: m1.h, tens: m1.t, ones: m1.o },
        }),
        base(2, '끝자리 0 수 모형 읽기', {
          questionText: '수 모형이 나타내는 세 자리 수는 얼마인가요?',
          displayStr: '일의 자리가 0인 수 모형',
          answerStr: `${m2.h * 100 + m2.t * 10}`,
          mathVisual: { kind: 'base-ten-blocks', hundreds: m2.h, tens: m2.t, ones: m2.o },
        }),
        base(3, '100씩 뛰어 세기', {
          questionText: `${jumpBase}에서 100씩 3번 뛰어 센 수는 얼마인가요?`,
          displayStr: `${jumpBase}에서 100씩 3번`,
          answerStr: `${jumpBase + 300}`,
        }),
        base(4, '10씩 뛰어 세기 (백 자리 넘어감)', {
          questionText: '385에서 10씩 2번 뛰어 센 수는 얼마인가요?',
          displayStr: '385 → +10 → +10',
          answerStr: '405',
        }),
        base(5, '중간 0 한글 → 숫자 함정', {
          questionText: `「${toKorean4Digit(z1)}」${eulReul(z1)} 숫자로 쓰세요.`,
          displayStr: `${toKorean4Digit(z1)} → 숫자`,
          answerStr: `${z1}`,
        }),
        base(6, '묶음 빠진 자리(0) 함정', {
          questionText: `100이 ${Math.floor(z2 / 100)}개, 10이 ${Math.floor((z2 % 100) / 10)}개이고 1은 없는 세 자리 수는 얼마인가요?`,
          displayStr: `100×${Math.floor(z2 / 100)}, 10×${Math.floor((z2 % 100) / 10)}`,
          answerStr: `${z2}`,
        }),
        base(7, '같은 숫자의 자릿값 차이', {
          questionText: `${pvNum}에서 백의 자리 숫자 5가 나타내는 값과 일의 자리 숫자 5가 나타내는 값의 차이는 얼마인가요?`,
          displayStr: '500 − 5 = □',
          answerStr: '495',
        }),
        base(8, '세 자리 수 크기 비교 함정', {
          questionText: '두 수의 크기를 비교해 ○ 안에 >, <를 써넣으세요.\n498 ○ 501',
          displayStr: '498 ○ 501',
          answerStr: '<',
          choiceItems: ['>', '<'],
        }),
      ];
    }

    /* 2-1 2단원. 여러 가지 도형 */
    case 'unit_2_1_2_special': {
      const shapes = [
        { label: '가', type: 'triangle' as const },
        { label: '나', type: 'pentagon' as const },
        { label: '다', type: 'hexagon' as const },
      ];
      const o1 = shuffle(shapes).map((s, i) => ({ ...s, label: ['가', '나', '다'][i] }));
      const o2 = shuffle(shapes).map((s, i) => ({ ...s, label: ['가', '나', '다'][i] }));
      const grid1 = [
        [2, 1],
        [1, 1],
      ];
      const grid2 = [
        [2, 2],
        [1, 0],
      ];
      return [
        base(1, '오각형 찾기', {
          questionText: '그림에서 변이 5개, 꼭짓점이 5개인 오각형은 어느 것인가요?',
          displayStr: '오각형 찾기',
          answerStr: o1.find(x => x.type === 'pentagon')!.label,
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: o1 },
        }),
        base(2, '육각형 찾기', {
          questionText: '그림에서 변이 6개, 꼭짓점이 6개인 육각형은 어느 것인가요?',
          displayStr: '육각형 찾기',
          answerStr: o2.find(x => x.type === 'hexagon')!.label,
          mathVisual: { kind: 'shape-2d-set', variant: 'shape-gallery', shapes: o2 },
        }),
        base(3, '변과 꼭짓점의 합', {
          questionText: '오각형 1개의 변의 수와 꼭짓점의 수를 모두 더하면 몇 개인가요?',
          displayStr: '오각형 변 + 꼭짓점',
          answerStr: '10개',
          acceptedAnswers: ['10', '10개'],
        }),
        base(4, '쌓기나무 개수 (숨은 바닥 포함)', {
          questionText: '위에서 본 모양에 층수를 적었습니다. 쌓기나무는 모두 몇 개인가요?',
          displayStr: '쌓기나무 전체 개수',
          answerStr: '5개',
          acceptedAnswers: ['5', '5개'],
          mathVisual: { kind: 'cube-grid-top', grid: grid1, showFrontArrow: true },
        }),
        base(5, '원의 특징 함정', {
          questionText: '원에는 곧은 선(변)과 뾰족한 점(꼭짓점)이 각각 몇 개 있나요?',
          displayStr: '원의 변과 꼭짓점',
          answerStr: '0개',
          acceptedAnswers: ['0', '0개', '없다', '없습니다'],
          choiceItems: ['0개', '1개', '2개'],
        }),
        base(6, '다각형 판별 함정', {
          questionText: '선이 4개이지만 중간이 끊어져 열려 있는 도형은 사각형이라고 할 수 있을까요?',
          displayStr: '열린 도형 사각형 여부',
          answerStr: '아니오',
          choiceItems: ['예', '아니오'],
        }),
        base(7, '쌓기나무 개수 (2층 포함)', {
          questionText: '위에서 본 모양을 보고 쌓기나무가 모두 몇 개인지 구하세요.',
          displayStr: '2층 쌓기나무 전체 개수',
          answerStr: '5개',
          acceptedAnswers: ['5', '5개'],
          mathVisual: { kind: 'cube-grid-top', grid: grid2, showFrontArrow: true },
        }),
        base(8, '칠교판 조각 수', {
          questionText: '칠교판은 모두 [  ]개의 조각으로 이루어져 있으며, 그중 삼각형이 가장 많습니다.',
          displayStr: '칠교판 전체 조각 수',
          answerStr: '7',
          acceptedAnswers: ['7', '7개'],
        }),
      ];
    }

    /* 2-1 5단원. 분류하기 */
    case 'unit_2_1_5_special': {
      const t1 = [7, 5, 9];
      const t2 = [6, 8, 4];
      const t3 = [5, 7, 6];
      const sum3 = t3[0] + t3[1] + t3[2];
      return [
        base(1, '객관적 분류 기준 찾기', {
          questionText: '다음 중 누가 분류해도 결과가 똑같이 나오는 알맞은 분류 기준에 O 하세요.',
          displayStr: '알맞은 분류 기준',
          answerStr: '모양',
          choiceItems: ['모양', '예쁜 것', '재미있는 것'],
        }),
        base(2, '잘못된 분류 기준 찾기', {
          questionText: '다음 중 사람마다 결과가 달라질 수 있어 알맞지 않은 분류 기준에 O 하세요.',
          displayStr: '알맞지 않은 기준',
          answerStr: '맛있는 과일',
          choiceItems: ['색깔', '씨의 유무', '맛있는 과일'],
        }),
        base(3, '분류 표 전체 합계', {
          questionText: '표를 보고 분류한 과일은 모두 몇 개인지 구하세요.',
          displayStr: '분류 표 합계',
          answerStr: `${t1[0] + t1[1] + t1[2]}개`,
          acceptedAnswers: [`${t1[0] + t1[1] + t1[2]}`, `${t1[0] + t1[1] + t1[2]}개`],
          mathVisual: {
            kind: 'pattern-table',
            caption: '과일 분류',
            headers: ['종류', '사과', '귤', '포도'],
            rows: [['개수', ...t1]],
          },
        }),
        base(4, '가장 많은·적은 항목 차이', {
          questionText: '표에서 가장 많은 모양과 가장 적은 모양의 개수 차이는 몇 개인가요?',
          displayStr: '최다 − 최소 차이',
          answerStr: `${Math.max(...t2) - Math.min(...t2)}개`,
          acceptedAnswers: [`${Math.max(...t2) - Math.min(...t2)}`, `${Math.max(...t2) - Math.min(...t2)}개`],
          mathVisual: {
            kind: 'pattern-table',
            caption: '모양 조각',
            headers: ['모양', '삼각형', '사각형', '원'],
            rows: [['개수', ...t2]],
          },
        }),
        base(5, '분류 표 빈칸 역산', {
          questionText: `전체 합계가 ${sum3}개일 때, 표의 빈칸(공책)에 알맞은 수는 얼마인가요?`,
          displayStr: '전체 합계로 빈칸 구하기',
          answerStr: `${t3[2]}`,
          acceptedAnswers: [`${t3[2]}`, `${t3[2]}개`],
          mathVisual: {
            kind: 'pattern-table',
            caption: '학용품 분류',
            headers: ['종류', '연필', '지우개', '공책', '합계'],
            rows: [['개수', t3[0], t3[1], null, sum3]],
          },
        }),
        base(6, '분류 기준 바꾸기 개념', {
          questionText: '같은 카드 15장을 색깔별로 분류한 뒤, 이번에는 모양별로 다시 분류했습니다. 전체 카드 수는 어떻게 되나요?',
          displayStr: '기준 변경 시 전체 수',
          answerStr: '15장으로 같다',
          acceptedAnswers: ['15장', '15', '같다', '변하지 않는다', '15장으로 같다'],
          choiceItems: ['15장으로 같다', '더 많아진다', '더 적어진다'],
        }),
        base(7, '두 번째로 많은 항목 함정', {
          questionText: '표에서 두 번째로 많은 과일은 무엇인가요? (가장 많은 것이 아님!)',
          displayStr: '두 번째로 많은 항목',
          answerStr: '사과',
          choiceItems: ['사과', '귤', '포도'],
          mathVisual: {
            kind: 'pattern-table',
            caption: '과일 분류',
            headers: ['종류', '사과', '귤', '포도'],
            rows: [['개수', ...t1]],
          },
        }),
        base(8, '조건 합계 비교', {
          questionText: '표에서 사각형과 원의 개수를 합하면 삼각형보다 몇 개 더 많나요?',
          displayStr: '(8 + 4) − 6 = □',
          answerStr: '6개',
          acceptedAnswers: ['6', '6개'],
          mathVisual: {
            kind: 'pattern-table',
            caption: '모양 조각',
            headers: ['모양', '삼각형', '사각형', '원'],
            rows: [['개수', ...t2]],
          },
        }),
      ];
    }

    /* 2-2 1단원. 네 자리 수 */
    case 'unit_2_2_1_special': {
      const z1 = randInt(2, 8) * 1000 + randInt(2, 9) * 10; // 예: 4050
      const z2 = randInt(2, 9) * 1000 + randInt(1, 9); // 예: 3007
      const z3 = randInt(2, 7) * 1000 + randInt(2, 9) * 100 + randInt(1, 9); // 예: 5204
      return [
        base(1, '중간 0 하나 (백의 자리 0)', {
          questionText: `「${toKorean4Digit(z1)}」${eulReul(z1)} 숫자로 쓰세요.`,
          displayStr: `${toKorean4Digit(z1)} → 숫자`,
          answerStr: `${z1}`,
        }),
        base(2, '중간 0 두 개 (백·십 자리 0)', {
          questionText: `「${toKorean4Digit(z2)}」${eulReul(z2)} 숫자로 쓰세요.`,
          displayStr: `${toKorean4Digit(z2)} → 숫자`,
          answerStr: `${z2}`,
        }),
        base(3, '중간 0 하나 (십의 자리 0)', {
          questionText: `1000이 ${Math.floor(z3 / 1000)}개, 100이 ${Math.floor((z3 % 1000) / 100)}개, 1이 ${z3 % 10}개인 네 자리 수는 얼마인가요?`,
          displayStr: '십의 자리 0 채우기',
          answerStr: `${z3}`,
        }),
        base(4, '숫자 → 한글 읽기', {
          questionText: '6040을 한글로 바르게 읽은 것을 쓰세요.',
          displayStr: '6040 한글 읽기',
          answerStr: '육천사십',
          acceptedAnswers: ['육천사십', '육천 사십'],
        }),
        base(5, '자릿값 몇 배 함정', {
          questionText: '7370에서 천의 자리 숫자 7이 나타내는 값은 십의 자리 숫자 7이 나타내는 값의 몇 배인가요?',
          displayStr: '7000은 70의 몇 배?',
          answerStr: '100배',
          acceptedAnswers: ['100', '100배'],
        }),
        base(6, '100씩 뛰어 세기 (천 자리 넘어감)', {
          questionText: '3850에서 100씩 3번 뛰어 센 수는 얼마인가요?',
          displayStr: '3850에서 100씩 3번',
          answerStr: '4150',
        }),
        base(7, '네 자리 수 크기 비교 함정', {
          questionText: '두 수의 크기를 비교해 ○ 안에 >, <를 써넣으세요.\n5899 ○ 5900',
          displayStr: '5899 ○ 5900',
          answerStr: '<',
          choiceItems: ['>', '<'],
        }),
        base(8, '가장 큰 네 자리 수 만들기', {
          questionText: '숫자 카드 [0, 3, 7, 5]를 한 번씩 모두 사용하여 만들 수 있는 가장 작은 네 자리 수는 얼마인가요? (0은 천의 자리에 올 수 없음)',
          displayStr: '0 포함 가장 작은 네 자리 수',
          answerStr: '3057',
        }),
      ];
    }

    /* 2-2 5단원. 표와 그래프 */
    case 'unit_2_2_5_special': {
      const items = [
        { label: '봄', value: 6 },
        { label: '여름', value: 4 },
        { label: '가을', value: 5 },
        { label: '겨울', value: 2 },
      ];
      const total = items.reduce((s, i) => s + i.value, 0);
      const sportItems = [
        { label: '축구', value: 7 },
        { label: '수영', value: 5 },
        { label: '줄넘기', value: 4 },
        { label: '야구', value: 3 },
      ];
      const sportTotal = sportItems.reduce((s, i) => s + i.value, 0);
      return [
        base(1, '○ 그래프 값 읽기', {
          questionText: '그래프를 보고 가을을 좋아하는 학생은 몇 명인지 쓰세요. (○ 1개 = 1명)',
          displayStr: '○ 그래프 읽기',
          answerStr: '5명',
          acceptedAnswers: ['5', '5명'],
          mathVisual: { kind: 'chart-mini', chartType: 'dot', title: '좋아하는 계절', unit: '명', yStep: 1, items },
        }),
        base(2, '그래프 전체 합계', {
          questionText: '그래프를 보고 조사한 학생은 모두 몇 명인지 구하세요.',
          displayStr: '그래프 전체 학생 수',
          answerStr: `${total}명`,
          acceptedAnswers: [`${total}`, `${total}명`],
          mathVisual: { kind: 'chart-mini', chartType: 'dot', title: '좋아하는 계절', unit: '명', yStep: 1, items },
        }),
        base(3, '최다·최소 항목 차이', {
          questionText: '그래프에서 가장 많은 학생이 좋아하는 계절과 가장 적은 학생이 좋아하는 계절의 차이는 몇 명인가요?',
          displayStr: '봄(6) − 겨울(2)',
          answerStr: '4명',
          acceptedAnswers: ['4', '4명'],
          mathVisual: { kind: 'chart-mini', chartType: 'dot', title: '좋아하는 계절', unit: '명', yStep: 1, items },
        }),
        base(4, '표 합계로 빈칸 역산', {
          questionText: `전체 학생이 ${sportTotal}명일 때, '줄넘기'를 좋아하는 학생은 몇 명인가요?`,
          displayStr: '표의 빈칸 역산',
          answerStr: '4명',
          acceptedAnswers: ['4', '4명'],
          mathVisual: {
            kind: 'pattern-table',
            caption: '좋아하는 운동',
            headers: ['운동', '축구', '수영', '줄넘기', '야구', '합계'],
            rows: [['명', 7, 5, null, 3, sportTotal]],
          },
        }),
        base(5, '그래프의 장점', {
          questionText: '항목별 학생 수의 많고 적음을 한눈에 비교하기 가장 편리한 것은 [  ]입니다.',
          displayStr: '그래프의 장점',
          answerStr: '그래프',
          choiceItems: ['표', '그래프'],
        }),
        base(6, '표의 장점', {
          questionText: '각 항목의 정확한 수와 전체 합계를 숫자로 바로 알아보기 편리한 것은 [  ]입니다.',
          displayStr: '표의 장점',
          answerStr: '표',
          choiceItems: ['표', '그래프'],
        }),
        base(7, '두 항목 합 비교', {
          questionText: '표에서 수영과 야구를 좋아하는 학생 수의 합은 축구를 좋아하는 학생보다 몇 명 더 많나요?',
          displayStr: '(5 + 3) − 7 = □',
          answerStr: '1명',
          acceptedAnswers: ['1', '1명'],
          mathVisual: {
            kind: 'pattern-table',
            caption: '좋아하는 운동',
            headers: ['운동', '축구', '수영', '줄넘기', '야구', '합계'],
            rows: [['명', 7, 5, 4, 3, sportTotal]],
          },
        }),
        base(8, '○ 1개의 값이 바뀔 때 함정', {
          questionText: '만약 ○ 1개가 2명을 나타낸다면, ○가 4개 그려진 항목의 학생은 모두 몇 명인가요?',
          displayStr: '○ 1개 = 2명일 때 4개',
          answerStr: '8명',
          acceptedAnswers: ['8', '8명'],
        }),
      ];
    }

    /* 2-2 6단원. 규칙 찾기 */
    case 'unit_2_2_6_special': {
      return [
        base(1, '덧셈표 빈칸 추론', {
          questionText: '덧셈표의 규칙을 찾아 빈칸에 알맞은 수를 쓰세요.',
          displayStr: '덧셈표 빈칸',
          answerStr: '11',
          mathVisual: {
            kind: 'pattern-table',
            headers: ['+', '4', '5', '6'],
            rows: [
              ['5', 9, 10, 11],
              ['6', 10, null, 12],
            ],
          },
        }),
        base(2, '곱셈표 빈칸 추론', {
          questionText: '곱셈표의 규칙을 찾아 빈칸에 알맞은 수를 쓰세요.',
          displayStr: '곱셈표 빈칸',
          answerStr: '42',
          mathVisual: {
            kind: 'pattern-table',
            headers: ['×', '5', '6', '7'],
            rows: [
              ['6', 30, 36, null],
              ['7', 35, 42, 49],
            ],
          },
        }),
        base(3, '덧셈표 대각선 규칙', {
          questionText: '덧셈표에서 왼쪽 아래에서 오른쪽 위로 가는 대각선(↙↗) 방향의 수들은 모두 [  ].',
          displayStr: '덧셈표 대각선 규칙',
          answerStr: '같습니다',
          choiceItems: ['같습니다', '1씩 커집니다', '2씩 커집니다'],
        }),
        base(4, '곱셈표 9단 규칙', {
          questionText: '곱셈표에서 9단(9, 18, 27, 36…)은 아래로 내려갈수록 십의 자리는 1씩 커지고 일의 자리는 1씩 [  ].',
          displayStr: '9단 자릿수 규칙',
          answerStr: '작아집니다',
          choiceItems: ['커집니다', '작아집니다', '같습니다'],
        }),
        base(5, '무늬 반복 규칙 (다음 모양)', {
          questionText: '규칙을 찾아 빈칸에 알맞은 모양을 고르세요.\n★ - ○ - ○ - ★ - ○ - ○ - ★ - [  ]',
          displayStr: '★-○-○ 반복 규칙',
          answerStr: '○',
          choiceItems: ['★', '○'],
        }),
        base(6, '무늬 10번째 모양 함정', {
          questionText: '「△ - □ - ○」 3개 모양이 반복될 때, 맨 앞부터 10번째에 놓이는 모양은 무엇인가요?',
          displayStr: '3개 반복 → 10번째 모양',
          answerStr: '△',
          choiceItems: ['△', '□', '○'],
        }),
        base(7, '수 배열 규칙 (거꾸로 줄어들기)', {
          questionText: '규칙을 찾아 빈칸에 알맞은 수를 쓰세요.\n45 - 40 - 35 - 30 - [  ]',
          displayStr: '5씩 작아지는 규칙',
          answerStr: '25',
        }),
        base(8, '쌓은 모양 규칙', {
          questionText: '블록을 첫째 2개, 둘째 4개, 셋째 6개, 넷째 8개 놓았습니다. 여섯째에 필요한 블록은 몇 개인가요?',
          displayStr: '여섯째 블록 개수',
          answerStr: '12개',
          acceptedAnswers: ['12', '12개'],
        }),
      ];
    }

    default:
      return null;
  }
}
