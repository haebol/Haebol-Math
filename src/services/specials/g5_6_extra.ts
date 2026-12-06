/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem } from '../../types/math';
import { eulReul, eunNeun, iGa } from '../../utils/koreanJosa';
import { makeSpecialBase, makeSpecialTarget, pickUnique, randInt } from './shared';

export const SPECIAL_TARGETS_G5_6_EXTRA = {
  unit_5_1_3_special: makeSpecialTarget(
    'unit_5_1_3_special',
    5103,
    6,
    '[특화] 대응 관계 기호식(○, △) 세우기와 역대응',
    '[특화] 대응 기호식·역대응',
    '표에서 덧셈·곱셈 대응 규칙 찾아 기호식(△ = ○ + □, △ = ○ × □) 세우기, 부호 방향 함정과 역대응(뺄셈·나눗셈) 집중',
    '△ = ○ × 4일 때 △=36이면 ○=9, 사각 탁자와 의자 대응'
  ),
  unit_5_2_3_special: makeSpecialTarget(
    'unit_5_2_3_special',
    5203,
    6,
    '[특화] 대칭축 개수 함정과 선대칭·점대칭 비교',
    '[특화] 대칭축·선대칭·점대칭',
    '직사각형(2개)·정사각형(4개)·평행사변형(0개) 대칭축 함정, 선대칭 수직이등분 거리 2배 계산, 선대칭/점대칭 분류 집중',
    '평행사변형: 선대칭 X · 점대칭 O, 대칭축 거리 × 2'
  ),
  unit_5_2_5_special: makeSpecialTarget(
    'unit_5_2_5_special',
    5205,
    6,
    '[특화] 직육면체 겨냥도(점선)·평행/수직 면과 전개도',
    '[특화] 겨냥도·수직면·전개도',
    '한 면과 평행한 면(1개)·수직인 면(4개) 구분, 겨냥도 실선 9개·점선 3개, 모서리 합((가로+세로+높이)×4) 및 전개도 둘레 집중',
    '(가로+세로+높이)×4, 정육면체 전개도 바깥 변 = 14개'
  ),
  unit_5_2_6_special: makeSpecialTarget(
    'unit_5_2_6_special',
    5206,
    6,
    '[특화] 평균 역산(빠진 자료·0 포함)과 가능성 수치화',
    '[특화] 평균 역산·가능성 수',
    '0이 포함된 자료의 평균 함정(자료 개수에서 0을 빼면 안 됨), 평균×개수로 빠진 점수 역산, 가능성 0·1/2·1 표현 집중',
    '0 포함 4개 평균(÷4), 4회 평균→4회차 역산, 가능성 0·1/2·1'
  ),
  unit_6_1_2_special: makeSpecialTarget(
    'unit_6_1_2_special',
    6102,
    6,
    '[특화] 각기둥·각뿔 면/모서리/꼭짓점 공식과 역추론',
    '[특화] 각기둥·각뿔 역추론',
    'n각기둥(면 n+2·모서리 3n·꼭짓점 2n)과 n각뿔(면 n+1·모서리 2n·꼭짓점 n+1) 비교, 모서리/꼭짓점 수로 이름 역추론 집중',
    '모서리 18개 각기둥=육각기둥, 모서리 10개 각뿔=오각뿔'
  ),
  unit_6_1_4_special: makeSpecialTarget(
    'unit_6_1_4_special',
    6104,
    7,
    '[특화] 기준량 순서 함정·소수↔백분율·할인율 실전',
    '[특화] 기준량·백분율·할인',
    '「b에 대한 a의 비(a:b)」 기준량 순서 함정, 0.08=8% vs 0.8=80% 자릿수 함정, 할인 후 판매가와 할인율 역산 집중',
    '5에 대한 3의 비=3:5, 0.08=8%, 20% 할인 판매가'
  ),
  unit_6_1_5_special: makeSpecialTarget(
    'unit_6_1_5_special',
    6105,
    6,
    '[특화] 띠·원그래프 100% 합계·항목 수 계산과 그래프 선택',
    '[특화] 띠·원그래프 백분율',
    '전체 합계 100%로 기타(%) 역산, 전체 수×백분율로 항목별 학생 수 및 두 항목 차이 계산, 자료 특성에 맞는 그래프 선택 집중',
    '기타 %=100−나머지, 200명 중 35%=70명, 비율→원그래프'
  ),
  unit_6_2_3_special: makeSpecialTarget(
    'unit_6_2_3_special',
    6203,
    6,
    '[특화] 위·앞·옆 모양 쌓기나무와 최대·최소 추론',
    '[특화] 위·앞·옆·최대/최소',
    '위에서 본 수 합계, 앞에서 본 정사각형 수(열 최댓값 합), 옆에서 본 수(행 최댓값 합), 층별 합산과 최대·최소 추론 집중',
    '열 최댓값 합=앞 모양, 행 최댓값 합=옆 모양, 최대·최소 개수'
  ),
  unit_6_2_4_special: makeSpecialTarget(
    'unit_6_2_4_special',
    6204,
    7,
    '[특화] 소수·분수 비 간단히·외항=내항·직사각형 비례배분',
    '[특화] 소수/분수 비·비례배분',
    '자릿수 다른 소수 비(0.4:0.25→8:5), 분수·소수 혼합 비 간단히, 외항의 곱=내항의 곱 □ 구하기, 직사각형 둘레 비례배분 함정 집중',
    '0.4:0.25=8:5, 2/3:3/4=8:9, 둘레 36 cm 직사각형 5:4 배분'
  ),
  unit_6_2_6_special: makeSpecialTarget(
    'unit_6_2_6_special',
    6206,
    6,
    '[특화] 원기둥 전개도(옆면 가로=원주)·원뿔 모선·회전체',
    '[특화] 원기둥 전개도·회전체',
    '원기둥 전개도 옆면 가로=밑면 원주(지름×원주율) 및 넓이, 원뿔 높이 vs 모선 구분, 직사각형·직각삼각형·반원 회전체 비교 집중',
    '전개도 옆면 가로=지름×3, 모선 vs 높이, 회전체 3종'
  ),
} as const;

export function generateSpecialProblemsG5_6Extra(targetId: string): Problem[] | null {
  const base = makeSpecialBase;
  switch (targetId) {
    /* 5-1 3단원. 규칙과 대응 */
    case 'unit_5_1_3_special': {
      const addK = randInt(3, 7);
      const mulK = randInt(3, 6);
      const invX = randInt(6, 12);
      return [
        base(1, '덧셈 대응 표 채우기', {
          questionText: `표의 대응 관계를 보고 ○가 15일 때 △의 값을 구하세요.`,
          displayStr: '덧셈 대응 표 빈칸',
          answerStr: `${15 + addK}`,
          mathVisual: {
            kind: 'pattern-table',
            headers: ['○', '1', '2', '3', '4', '15'],
            rows: [['△', 1 + addK, 2 + addK, 3 + addK, 4 + addK, null]],
          },
        }),
        base(2, '곱셈 대응 표 채우기', {
          questionText: `표의 대응 관계를 보고 ○가 11일 때 △의 값을 구하세요.`,
          displayStr: '곱셈 대응 표 빈칸',
          answerStr: `${11 * mulK}`,
          mathVisual: {
            kind: 'pattern-table',
            headers: ['○', '1', '2', '3', '4', '11'],
            rows: [['△', mulK, mulK * 2, mulK * 3, mulK * 4, null]],
          },
        }),
        base(3, '덧셈 대응식 방향 함정', {
          questionText: '형의 나이(△)가 동생의 나이(○)보다 4살 많습니다. 동생의 나이(○)를 구하는 식으로 옳은 것은?',
          displayStr: '○ = △ − 4 vs △ + 4',
          answerStr: '○ = △ − 4',
          choiceItems: ['○ = △ − 4', '○ = △ + 4', '○ = △ × 4'],
        }),
        base(4, '곱셈 대응식 세우기', {
          questionText: '정삼각형의 수(○)와 전체 변의 수(△)의 대응 관계를 식으로 나타낼 때 빈칸에 알맞은 수는?\n△ = ○ × [  ]',
          displayStr: '△ = ○ × □',
          answerStr: '3',
        }),
        base(5, '역대응 (나눗셈)', {
          questionText: `두 양의 대응 관계가 「△ = ○ × ${mulK}」일 때, △가 ${invX * mulK}이면 ○는 얼마인가요?`,
          displayStr: `△ = ○ × ${mulK}, △ = ${invX * mulK}`,
          answerStr: `${invX}`,
        }),
        base(6, '역대응 (뺄셈)', {
          questionText: `두 양의 대응 관계가 「△ = ○ + ${addK}」일 때, △가 ${invX + addK}이면 ○는 얼마인가요?`,
          displayStr: `△ = ○ + ${addK}, △ = ${invX + addK}`,
          answerStr: `${invX}`,
        }),
        base(7, '복합 대응 함정 (탁자와 의자)', {
          questionText: '사각 탁자 1개에 의자 4개를 놓습니다. 탁자를 이어 붙이지 않고 따로 9개 놓으면 의자는 모두 몇 개 필요한가요?',
          displayStr: '9 × 4 = □개',
          answerStr: '36개',
          acceptedAnswers: ['36', '36개'],
        }),
        base(8, '변하지 않는 대응 관계', {
          questionText: '언니가 12살일 때 동생은 9살입니다. 시간이 지나 언니가 25살이 되면 동생은 몇 살이 되나요?',
          displayStr: '나이 차는 항상 3살',
          answerStr: '22살',
          acceptedAnswers: ['22', '22살'],
        }),
      ];
    }

    /* 5-2 3단원. 합동과 대칭 */
    case 'unit_5_2_3_special': {
      const dist = randInt(4, 9);
      const side = randInt(6, 13);
      return [
        base(1, '합동 삼각형 대응각', {
          questionText: '서로 합동인 두 삼각형에서 한 삼각형의 두 각이 55°, 65°일 때 다른 삼각형의 나머지 한 각은 [  ]°입니다.',
          displayStr: '180° − (55° + 65°)',
          answerStr: '60',
          acceptedAnswers: ['60', '60°'],
        }),
        base(2, '대칭축 개수 함정 (직사각형)', {
          questionText: '직사각형(정사각형 아님)의 대칭축은 모두 [  ]개입니다. (대각선은 대칭축이 아님!)',
          displayStr: '직사각형 대칭축 개수',
          answerStr: '2',
          acceptedAnswers: ['2', '2개'],
          choiceItems: ['2', '4', '0'],
          mathVisual: { kind: 'shape-2d-set', variant: 'symmetry', symMode: 'line' },
        }),
        base(3, '대칭축 개수 함정 (평행사변형)', {
          questionText: '일반적인 평행사변형(직사각형·마름모 아님)의 대칭축은 모두 [  ]개입니다.',
          displayStr: '평행사변형 대칭축 개수',
          answerStr: '0',
          acceptedAnswers: ['0', '0개'],
          choiceItems: ['0', '1', '2'],
        }),
        base(4, '대칭축 개수 (정사각형 vs 정삼각형)', {
          questionText: '정사각형의 대칭축 개수(4개)와 정삼각형의 대칭축 개수(3개)의 합은 모두 [  ]개입니다.',
          displayStr: '정사각형(4) + 정삼각형(3)',
          answerStr: '7',
          acceptedAnswers: ['7', '7개'],
        }),
        base(5, '선대칭 수직이등분 (2배 함정)', {
          questionText: `선대칭도형에서 한 점 ㄱ과 대칭축 사이의 거리가 ${dist} cm일 때, 점 ㄱ과 그 대응점 사이의 거리는 [  ] cm입니다.`,
          displayStr: `대응점 거리 = ${dist} × 2`,
          answerStr: `${dist * 2}`,
          acceptedAnswers: [`${dist * 2}`, `${dist * 2} cm`],
          mathVisual: {
            kind: 'shape-2d-set',
            variant: 'symmetry',
            symMode: 'line',
            symLabels: { left: `${dist} cm`, right: `${dist} cm` },
          },
        }),
        base(6, '점대칭도형 회전각', {
          questionText: '점대칭도형은 대칭의 중심을 기준으로 [  ]° 돌렸을 때 처음 도형과 완전히 겹치는 도형입니다.',
          displayStr: '점대칭 회전 각도',
          answerStr: '180',
          acceptedAnswers: ['180', '180°'],
          choiceItems: ['90', '180', '360'],
          mathVisual: {
            kind: 'shape-2d-set',
            variant: 'symmetry',
            symMode: 'point',
            symLabels: { top: `${side} cm`, bottom: '□ cm' },
          },
        }),
        base(7, '선대칭 X · 점대칭 O 도형 함정', {
          questionText: '다음 중 선대칭도형은 아니지만 점대칭도형인 것은 무엇인가요?',
          displayStr: '점대칭만 되는 도형',
          answerStr: '평행사변형',
          choiceItems: ['평행사변형', '정삼각형', '이등변삼각형', '정오각형'],
        }),
        base(8, '선대칭 O · 점대칭 X 도형 함정', {
          questionText: '다음 중 선대칭도형이지만 점대칭도형은 아닌 도형은 무엇인가요?',
          displayStr: '선대칭만 되는 도형',
          answerStr: '정삼각형',
          choiceItems: ['정삼각형', '정사각형', '직사각형', '마름모'],
        }),
      ];
    }

    /* 5-2 5단원. 직육면체 */
    case 'unit_5_2_5_special': {
      const w = randInt(5, 9);
      const d = randInt(3, 6);
      const h = randInt(4, 7);
      const s = randInt(4, 8);
      return [
        base(1, '평행한 면 · 수직인 면 함정', {
          questionText: '직육면체에서 한 면과 평행한 면은 [  ]개이고, 그 면과 수직으로 만나는 면은 [  ]개입니다.',
          displayStr: '평행한 면 1개, 수직인 면 4개',
          answerStr: '1, 4',
          acceptedAnswers: ['1, 4', '1,4', '1개, 4개'],
          mathVisual: { kind: 'solid-3d', shape: 'box' },
        }),
        base(2, '겨냥도 실선·점선 개수', {
          questionText: '직육면체의 겨냥도에서 보이는 모서리(실선)는 9개이고, 보이지 않는 모서리(점선)는 [  ]개입니다.',
          displayStr: '겨냥도 보이지 않는 모서리',
          answerStr: '3',
          acceptedAnswers: ['3', '3개'],
          mathVisual: { kind: 'solid-3d', shape: 'box' },
        }),
        base(3, '겨냥도 보이지 않는 꼭짓점', {
          questionText: '직육면체의 꼭짓점 8개 중 겨냥도에서 보이지 않는 꼭짓점은 [  ]개입니다.',
          displayStr: '보이지 않는 꼭짓점 수',
          answerStr: '1',
          acceptedAnswers: ['1', '1개'],
        }),
        base(4, '직육면체 모든 모서리 합', {
          questionText: `가로 ${w} cm, 세로 ${d} cm, 높이 ${h} cm인 직육면체의 모든 모서리의 길이의 합은 몇 cm인가요?`,
          displayStr: `(${w} + ${d} + ${h}) × 4`,
          answerStr: `${(w + d + h) * 4} cm`,
          acceptedAnswers: [`${(w + d + h) * 4}`, `${(w + d + h) * 4}cm`, `${(w + d + h) * 4} cm`],
          mathVisual: { kind: 'solid-3d', shape: 'box', labels: { w: `${w} cm`, d: `${d} cm`, h: `${h} cm` } },
        }),
        base(5, '정육면체 모서리 합 역산', {
          questionText: `모든 모서리의 길이의 합이 ${s * 12} cm인 정육면체의 한 모서리의 길이는 [  ] cm입니다.`,
          displayStr: `${s * 12} ÷ 12 = □ cm`,
          answerStr: `${s}`,
          acceptedAnswers: [`${s}`, `${s} cm`],
          mathVisual: { kind: 'solid-3d', shape: 'cube', labels: { w: '□ cm' } },
        }),
        base(6, '전개도 둘레 함정 (14개 변)', {
          questionText: `한 모서리가 ${s} cm인 정육면체의 전개도를 펼쳤을 때, 전개도 바깥쪽 둘레의 길이는 [  ] cm입니다. (바깥쪽 변은 항상 14개)`,
          displayStr: `정육면체 전개도 둘레 (${s} × 14)`,
          answerStr: `${s * 14}`,
          acceptedAnswers: [`${s * 14}`, `${s * 14} cm`],
        }),
        base(7, '전개도 접는 선 vs 자르는 선', {
          questionText: '직육면체 전개도에서 잘리지 않고 접히는 선은 [  ]선으로, 잘린 바깥쪽 선은 실선으로 그립니다.',
          displayStr: '전개도 접는 선 표기',
          answerStr: '점',
          acceptedAnswers: ['점', '점선'],
          choiceItems: ['점', '실'],
        }),
        base(8, '직육면체·정육면체 포함 관계', {
          questionText: '정육면체는 직사각형(정사각형) 6개로 둘러싸여 있으므로 직육면체라고 할 수 있을까요?',
          displayStr: '정육면체는 직육면체인가?',
          answerStr: '예',
          choiceItems: ['예', '아니오'],
        }),
      ];
    }

    /* 5-2 6단원. 평균과 가능성 */
    case 'unit_5_2_6_special': {
      const avg1 = randInt(80, 90);
      const v1 = avg1 - 4;
      const v2 = avg1 + 6;
      const v3 = avg1 - 3;
      const v4 = avg1 * 4 - (v1 + v2 + v3);
      return [
        base(1, '0이 포함된 자료의 평균 함정', {
          questionText: '네 번의 투호 기록이 6개, 0개, 10개, 8개입니다. 평균은 몇 개인가요? (0도 자료 개수에 포함!)',
          displayStr: '(6 + 0 + 10 + 8) ÷ 4',
          answerStr: '6개',
          acceptedAnswers: ['6', '6개'],
          mathVisual: {
            kind: 'pattern-table',
            headers: ['회차', '1회', '2회', '3회', '4회'],
            rows: [['성공(개)', 6, 0, 10, 8]],
          },
        }),
        base(2, '평균으로 전체 합계 구하기', {
          questionText: '모둠 학생 5명의 줄넘기 평균이 46회일 때, 5명의 줄넘기 횟수 합계는 [  ]회입니다.',
          displayStr: '46 × 5 = □회',
          answerStr: '230',
          acceptedAnswers: ['230', '230회'],
        }),
        base(3, '빠진 자료 역산하기', {
          questionText: `4번의 수학 시험 평균이 ${avg1}점입니다. 1~3회 점수가 ${v1}점, ${v2}점, ${v3}점일 때 4회 점수는 [  ]점입니다.`,
          displayStr: `${avg1} × 4 − (${v1} + ${v2} + ${v3})`,
          answerStr: `${v4}`,
          acceptedAnswers: [`${v4}`, `${v4}점`],
          mathVisual: {
            kind: 'pattern-table',
            headers: ['회차', '1회', '2회', '3회', '4회', '평균'],
            rows: [['점수', v1, v2, v3, null, avg1]],
          },
        }),
        base(4, '자료 수가 다를 때 공정한 비교', {
          questionText: '가 모둠(4명)의 총점은 320점, 나 모둠(5명)의 총점은 375점입니다. 평균 점수가 더 높은 모둠은 어디인가요?',
          displayStr: '320÷4(80) vs 375÷5(75)',
          answerStr: '가 모둠',
          acceptedAnswers: ['가', '가 모둠', '가모둠'],
          choiceItems: ['가 모둠', '나 모둠'],
        }),
        base(5, '가능성 수로 표현 (0)', {
          questionText: '1부터 6까지 적힌 주사위를 한 번 굴렸을 때 7의 눈이 나올 가능성을 수로 나타내면 [  ]입니다.',
          displayStr: '불가능한 일 = 0',
          answerStr: '0',
          choiceItems: ['0', '1/2', '1'],
        }),
        base(6, '가능성 수로 표현 (1/2)', {
          questionText: '빨간 공 4개와 파란 공 4개가 들어 있는 주머니에서 빨간 공을 꺼낼 가능성을 분수로 나타내면 [  ]입니다.',
          displayStr: '반반인 일 = 1/2',
          answerStr: '1/2',
          acceptedAnswers: ['1/2', '0.5'],
          choiceItems: ['0', '1/2', '1'],
        }),
        base(7, '가능성 수로 표현 (1)', {
          questionText: '노란 공만 7개 들어 있는 상자에서 노란 공을 꺼낼 가능성을 수로 나타내면 [  ]입니다.',
          displayStr: '확실한 일 = 1',
          answerStr: '1',
          choiceItems: ['0', '1/2', '1'],
        }),
        base(8, '가능성 크기 비교', {
          questionText: '주사위를 1번 굴릴 때 「3 이하의 눈이 나올 가능성」과 「2 이하의 눈이 나올 가능성」 중 더 큰 것은?',
          displayStr: '3 이하(3/6) vs 2 이하(2/6)',
          answerStr: '3 이하의 눈',
          choiceItems: ['3 이하의 눈', '2 이하의 눈', '같다'],
        }),
      ];
    }

    /* 6-1 2단원. 각기둥과 각뿔 */
    case 'unit_6_1_2_special': {
      const s = randInt(4, 8);
      return [
        base(1, '각기둥 구성요소 (오각기둥)', {
          questionText: '오각기둥의 면, 모서리, 꼭짓점의 수는 각각 몇 개인가요? (순서대로 쓰기)',
          displayStr: '오각기둥: 면(n+2), 모서리(3n), 꼭짓점(2n)',
          answerStr: '7, 15, 10',
          acceptedAnswers: ['7, 15, 10', '7,15,10'],
          mathVisual: { kind: 'solid-3d', shape: 'prism', baseSides: 5 },
        }),
        base(2, '각뿔 구성요소 (사각뿔)', {
          questionText: '사각뿔의 면, 모서리, 꼭짓점의 수는 각각 몇 개인가요? (순서대로 쓰기)',
          displayStr: '사각뿔: 면(n+1), 모서리(2n), 꼭짓점(n+1)',
          answerStr: '5, 8, 5',
          acceptedAnswers: ['5, 8, 5', '5,8,5'],
          mathVisual: { kind: 'solid-3d', shape: 'pyramid', baseSides: 4 },
        }),
        base(3, '각기둥 모서리로 이름 역추론', {
          questionText: '모서리가 18개인 각기둥의 이름은 무엇인가요? (모서리 = 밑면 변 × 3)',
          displayStr: '모서리 18개 각기둥',
          answerStr: '육각기둥',
          mathVisual: { kind: 'solid-3d', shape: 'prism', baseSides: 6 },
        }),
        base(4, '각뿔 모서리로 이름 역추론', {
          questionText: '모서리가 10개인 각뿔의 이름은 무엇인가요? (모서리 = 밑면 변 × 2)',
          displayStr: '모서리 10개 각뿔',
          answerStr: '오각뿔',
          mathVisual: { kind: 'solid-3d', shape: 'pyramid', baseSides: 5 },
        }),
        base(5, '면의 수가 같을 때 비교 함정', {
          questionText: '면의 수가 6개인 각기둥은 사각기둥이고, 면의 수가 6개인 각뿔은 [  ]입니다.',
          displayStr: '면 6개인 각뿔 (n+1=6)',
          answerStr: '오각뿔',
        }),
        base(6, '꼭짓점 수로 역추론 함정', {
          questionText: '꼭짓점이 7개인 각뿔의 밑면의 모양은 [  ]입니다. (각뿔의 꼭짓점 1개 포함 주의!)',
          displayStr: '꼭짓점 7개 각뿔 → 밑면 모양',
          answerStr: '육각형',
        }),
        base(7, '각기둥 vs 각뿔 옆면 모양', {
          questionText: '모든 각기둥의 옆면은 [  ]이고, 모든 각뿔의 옆면은 [  ]입니다.',
          displayStr: '각기둥·각뿔 옆면 모양',
          answerStr: '직사각형, 삼각형',
          acceptedAnswers: ['직사각형, 삼각형', '직사각형,삼각형'],
        }),
        base(8, '전개도 옆면 가로 합', {
          questionText: `밑면이 한 변 ${s} cm인 정오각형인 오각기둥의 전개도에서, 모든 옆면의 가로 길이의 합은 [  ] cm입니다.`,
          displayStr: `${s} × 5 = □ cm`,
          answerStr: `${s * 5}`,
          acceptedAnswers: [`${s * 5}`, `${s * 5} cm`],
        }),
      ];
    }

    /* 6-1 4단원. 비와 비율 */
    case 'unit_6_1_4_special': {
      const price = pickUnique([20000, 30000, 40000, 50000], 1)[0];
      const disc = pickUnique([20, 30], 1)[0];
      const salePrice = (price * (100 - disc)) / 100;
      return [
        base(1, '기준량·비교하는 양', {
          questionText: "「5에 대한 3의 비」를 기호 ':'로 바르게 나타낸 것은?\n(「~에 대한」이 기준량)",
          displayStr: '5에 대한 3의 비',
          answerStr: '3 : 5',
          acceptedAnswers: ['3:5', '3 : 5'],
          choiceItems: ['3 : 5', '5 : 3'],
        }),
        base(2, '비율 (소수·백분율)', {
          questionText: '비 3 : 4의 비율을 소수로 나타내면 [  ]이고, 백분율로 나타내면 [  ]%입니다.',
          displayStr: '3 : 4 → 소수, 백분율',
          answerStr: '0.75, 75',
          acceptedAnswers: ['0.75, 75', '0.75, 75%'],
        }),
        base(3, '소수 → 백분율 주의', {
          questionText: '비율 0.08과 비율 0.8을 백분율로 각각 바르게 나타낸 것은?',
          displayStr: '0.08 vs 0.8 백분율',
          answerStr: '8%, 80%',
          acceptedAnswers: ['8%, 80%', '8, 80'],
          choiceItems: ['8%, 80%', '80%, 8%', '0.8%, 8%'],
        }),
        base(4, '백분율 → 기약분수', {
          questionText: '백분율 35%를 기약분수로 나타내면 [  ]입니다.',
          displayStr: '35% = 35/100 → 기약분수',
          answerStr: '7/20',
        }),
        base(5, '비율 크기 비교', {
          questionText: '가 모둠은 20명 중 14명, 나 모둠은 25명 중 17명이 찬성했습니다.\n찬성 비율이 더 높은 모둠은?',
          displayStr: '70% vs 68% 비율 비교',
          answerStr: '가 모둠',
          acceptedAnswers: ['가', '가 모둠', '가모둠'],
          choiceItems: ['가 모둠', '나 모둠'],
        }),
        base(6, '할인 후 판매 가격', {
          questionText: `정가가 ${price}원인 운동화를 ${disc}% 할인하여 팔고 있습니다. 판매 가격은 몇 원인가요?`,
          displayStr: `${price}원 ${disc}% 할인 판매가`,
          answerStr: `${salePrice}원`,
          acceptedAnswers: [`${salePrice}`, `${salePrice}원`],
        }),
        base(7, '할인율(%) 역산', {
          questionText: '정가가 20000원인 가방을 15000원에 샀습니다. 정가의 몇 %를 할인받은 것인가요?',
          displayStr: '할인액 5000원 ÷ 정가 20000원',
          answerStr: '25%',
          acceptedAnswers: ['25', '25%'],
        }),
        base(8, '전체에서 백분율 구하기', {
          questionText: '전체 학생 40명 중 65%가 놀이공원을 선택했습니다. 놀이공원을 선택한 학생은 몇 명인가요?',
          displayStr: '40 × 65/100 = □명',
          answerStr: '26명',
          acceptedAnswers: ['26', '26명'],
        }),
      ];
    }

    /* 6-1 5단원. 여러 가지 그래프 */
    case 'unit_6_1_5_special': {
      const stripItems = [
        { label: '교사', value: 40 },
        { label: '운동선수', value: 25 },
        { label: '과학자', value: 20 },
        { label: '기타', value: 15 },
      ];
      const pieItems = [
        { label: '축구', value: 45 },
        { label: '수영', value: 25 },
        { label: '배드민턴', value: 20 },
        { label: '기타', value: 10 },
      ];
      return [
        base(1, '띠그래프 백분율 읽기', {
          questionText: `띠그래프를 보고 '${stripItems[1].label}'${iGa(stripItems[1].label)} 차지하는 비율은 몇 %인지 쓰세요.`,
          displayStr: '띠그래프 비율 읽기',
          answerStr: '25%',
          acceptedAnswers: ['25', '25%'],
          mathVisual: { kind: 'chart-mini', chartType: 'strip', title: '희망 진로 조사', items: stripItems },
        }),
        base(2, '띠그래프 학생 수 계산', {
          questionText: '전체 조사 학생이 200명일 때, 교사를 희망하는 학생(40%)은 몇 명인가요?',
          displayStr: '200명의 40%',
          answerStr: '80명',
          acceptedAnswers: ['80', '80명'],
          mathVisual: { kind: 'chart-mini', chartType: 'strip', title: '희망 진로 조사', items: stripItems },
        }),
        base(3, '원그래프 합계 100% 역산', {
          questionText: '원그래프에서 축구(45%), 수영(25%), 배드민턴(20%)을 제외한 나머지 기타는 [  ]%입니다.',
          displayStr: '100 − (45 + 25 + 20)',
          answerStr: '10',
          acceptedAnswers: ['10', '10%'],
          mathVisual: { kind: 'chart-mini', chartType: 'pie', title: '좋아하는 운동', items: pieItems },
        }),
        base(4, '원그래프 두 항목 차이 계산', {
          questionText: '전체 학생이 300명일 때, 축구(45%)와 수영(25%)을 좋아하는 학생 수의 차이는 몇 명인가요?',
          displayStr: '300 × (45% − 25%)',
          answerStr: '60명',
          acceptedAnswers: ['60', '60명'],
          mathVisual: { kind: 'chart-mini', chartType: 'pie', title: '좋아하는 운동', items: pieItems },
        }),
        base(5, '비율 몇 배 비교', {
          questionText: '희망 진로 띠그래프에서 교사(40%)를 희망하는 학생 수는 과학자(20%)의 몇 배인가요?',
          displayStr: '40% ÷ 20% = □배',
          answerStr: '2배',
          acceptedAnswers: ['2', '2배'],
        }),
        base(6, '학생 수 → 전체 학생 수 역산 함정', {
          questionText: '원그래프에서 25%를 차지하는 수영을 선택한 학생이 50명일 때, 조사한 전체 학생은 몇 명인가요?',
          displayStr: '전체의 25% = 50명 → 전체는?',
          answerStr: '200명',
          acceptedAnswers: ['200', '200명'],
        }),
        base(7, '알맞은 그래프 선택 1', {
          questionText: '전체에 대한 각 부분의 비율을 한눈에 비교하기 가장 좋은 그래프는 무엇인가요?',
          displayStr: '비율 비교에 알맞은 그래프',
          answerStr: '원그래프',
          acceptedAnswers: ['원그래프', '띠그래프'],
          choiceItems: ['원그래프', '꺾은선그래프', '막대그래프'],
        }),
        base(8, '알맞은 그래프 선택 2 (함정)', {
          questionText: '「월별 학교 전기 사용량 변화」처럼 시간의 흐름에 따른 연속적 변화를 나타낼 때 가장 알맞은 그래프는?',
          displayStr: '시간 변화 → 꺾은선그래프',
          answerStr: '꺾은선그래프',
          choiceItems: ['꺾은선그래프', '원그래프', '띠그래프'],
        }),
      ];
    }

    /* 6-2 3단원. 공간과 입체 */
    case 'unit_6_2_3_special': {
      const g1 = [
        [3, 1, 2],
        [1, 2, 0],
      ];
      const g2 = [
        [2, 3, 1],
        [1, 2, 2],
      ];
      return [
        base(1, '위에서 본 모양 전체 개수', {
          questionText: '위에서 본 모양에 쌓기나무의 층수를 적었습니다. 쌓기나무는 모두 몇 개인가요?',
          displayStr: '위에서 본 수 모두 더하기',
          answerStr: '9개',
          acceptedAnswers: ['9', '9개'],
          mathVisual: { kind: 'cube-grid-top', grid: g1, showFrontArrow: true },
        }),
        base(2, '앞에서 본 정사각형 면 수 (열 최댓값)', {
          questionText: '이 쌓기나무를 앞에서 보았을 때 보이는 정사각형 면은 모두 몇 개인가요? (각 세로줄의 최댓값 합!)',
          displayStr: '앞 모양: 3 + 2 + 2 = □개',
          answerStr: '7개',
          acceptedAnswers: ['7', '7개'],
          mathVisual: { kind: 'cube-grid-top', grid: g1, showFrontArrow: true },
        }),
        base(3, '오른쪽 옆에서 본 정사각형 수 (행 최댓값)', {
          questionText: '이 쌓기나무를 오른쪽 옆에서 보았을 때 보이는 정사각형 면은 모두 몇 개인가요? (각 가로줄의 최댓값 합!)',
          displayStr: '옆 모양: 3 + 2 = □개',
          answerStr: '5개',
          acceptedAnswers: ['5', '5개'],
          mathVisual: { kind: 'cube-grid-top', grid: g1, showFrontArrow: true },
        }),
        base(4, '층별 모양 개수 합산', {
          questionText: '위에서 본 모양을 보고 2층에 놓인 쌓기나무는 모두 몇 개인지 구하세요. (높이가 2 이상인 칸의 수!)',
          displayStr: '2층에 놓인 개수 세기',
          answerStr: '4개',
          acceptedAnswers: ['4', '4개'],
          mathVisual: { kind: 'cube-grid-top', grid: g2, showFrontArrow: true },
        }),
        base(5, '1·2·3층 합계 역산', {
          questionText: '쌓기나무가 1층에 6개, 2층에 4개, 3층에 1개 놓여 있습니다. 전체 쌓기나무는 몇 개인가요?',
          displayStr: '6 + 4 + 1 = □개',
          answerStr: '11개',
          acceptedAnswers: ['11', '11개'],
        }),
        base(6, '최대 쌓기나무 개수 추론', {
          questionText: '2×2 바닥 4칸에 모두 쌓기나무가 놓여 있고, 앞에서 본 높이가 왼쪽 3층·오른쪽 2층일 때 가능한 가장 많은 개수는?',
          displayStr: '최대: (3+3) + (2+2)',
          answerStr: '10개',
          acceptedAnswers: ['10', '10개'],
        }),
        base(7, '최소 쌓기나무 개수 추론 함정', {
          questionText: '2×2 바닥 4칸에 모두 쌓기나무가 놓여 있고, 앞에서 본 높이가 왼쪽 3층·오른쪽 2층일 때 가능한 가장 적은 개수는? (빈 칸 없음!)',
          displayStr: '최소: (3+1) + (2+1)',
          answerStr: '7개',
          acceptedAnswers: ['7', '7개'],
        }),
        base(8, '앞과 뒤에서 본 모양 관계', {
          questionText: '쌓기나무를 앞에서 본 모양과 뒤에서 본 모양은 서로 [  ]가 반대로 보입니다.',
          displayStr: '앞 모양 vs 뒤 모양',
          answerStr: '좌우',
          acceptedAnswers: ['좌우', '왼쪽과 오른쪽'],
          choiceItems: ['좌우', '위아래', '똑같이'],
        }),
      ];
    }

    /* 6-2 4단원. 비례식과 비례배분 */
    case 'unit_6_2_4_special': {
      return [
        base(1, '자연수 비 간단히', {
          questionText: `24 : 36${eulReul(36)} 가장 간단한 자연수의 비로 나타내세요.`,
          displayStr: '24 : 36 → 간단한 비',
          answerStr: '2 : 3',
          acceptedAnswers: ['2 : 3', '2:3'],
        }),
        base(2, '소수 비 간단히', {
          questionText: `0.4 : 0.25${eulReul(25)} 가장 간단한 자연수의 비로 나타내세요.\n(양쪽에 100을 곱한 뒤 약분)`,
          displayStr: '0.4 : 0.25 = 40 : 25 → ?',
          answerStr: '8 : 5',
          acceptedAnswers: ['8 : 5', '8:5'],
        }),
        base(3, '분수 비 간단히', {
          questionText: `2/3 : 3/4${eulReul(3)} 가장 간단한 자연수의 비로 나타내세요.`,
          displayStr: '2/3 : 3/4 (×12)',
          answerStr: '8 : 9',
          acceptedAnswers: ['8 : 9', '8:9'],
        }),
        base(4, '소수·분수 혼합 비', {
          questionText: `0.5 : 1/3${eulReul(1)} 가장 간단한 자연수의 비로 나타내세요.`,
          displayStr: '1/2 : 1/3 → ?',
          answerStr: '3 : 2',
          acceptedAnswers: ['3 : 2', '3:2'],
        }),
        base(5, '비례식 □ 구하기', {
          questionText: '비례식에서 □ 안에 알맞은 수를 구하세요.\n4 : □ = 12 : 15',
          displayStr: '4 : □ = 12 : 15',
          answerStr: '5',
        }),
        base(6, '비례식 성립 판별', {
          questionText: '비 2 : 3과 비율이 같아서 비례식을 세울 수 있는 비를 고르세요.',
          displayStr: '2 : 3 = □ : □',
          answerStr: '10 : 15',
          choiceItems: ['10 : 15', '6 : 8', '4 : 9'],
        }),
        base(7, '비례배분 실전', {
          questionText: '사탕 45개를 지수와 민호가 2 : 3으로 비례배분할 때, 민호가 받는 사탕은 몇 개인가요?',
          displayStr: '45 × 3/(2+3)',
          answerStr: '27개',
          acceptedAnswers: ['27', '27개'],
        }),
        base(8, '둘레 비례배분 함정', {
          questionText: '둘레가 36 cm인 직사각형의 가로와 세로의 비가 5 : 4입니다. 가로는 몇 cm인가요?\n(가로 + 세로 = 둘레 ÷ 2)',
          displayStr: '(36 ÷ 2)를 5 : 4로 비례배분',
          answerStr: '10 cm',
          acceptedAnswers: ['10', '10cm', '10 cm'],
        }),
      ];
    }

    /* 6-2 6단원. 원기둥, 원뿔, 구 */
    case 'unit_6_2_6_special': {
      const r = randInt(3, 6);
      const h = randInt(6, 10);
      const circum = r * 2 * 3;
      return [
        base(1, '원기둥 전개도 옆면 가로 (= 원주)', {
          questionText: `밑면의 반지름이 ${r} cm, 높이가 ${h} cm인 원기둥 전개도에서 옆면 직사각형의 가로 길이는 몇 cm인가요? (원주율: 3)`,
          displayStr: `지름(${r * 2}) × 3 = □ cm`,
          answerStr: `${circum} cm`,
          acceptedAnswers: [`${circum}`, `${circum}cm`, `${circum} cm`],
          mathVisual: { kind: 'solid-3d', shape: 'cylinder', labels: { r: `${r} cm`, h: `${h} cm` } },
        }),
        base(2, '원기둥 전개도 옆면 넓이', {
          questionText: `위 원기둥(반지름 ${r} cm, 높이 ${h} cm)의 전개도에서 옆면의 넓이는 몇 cm²인가요? (원주율: 3)`,
          displayStr: `${circum} × ${h} = □ cm²`,
          answerStr: `${circum * h}`,
          acceptedAnswers: [`${circum * h}`, `${circum * h}cm²`, `${circum * h} cm²`],
        }),
        base(3, '원뿔의 높이 vs 모선 함정', {
          questionText: '원뿔의 꼭짓점에서 밑면에 수직인 선분의 길이는 [  ]이고, 밑면 원 둘레의 한 점과 이은 선분은 [  ]입니다.',
          displayStr: '원뿔 높이 vs 모선 구분',
          answerStr: '높이, 모선',
          acceptedAnswers: ['높이, 모선', '높이,모선'],
          mathVisual: { kind: 'solid-3d', shape: 'cone', labels: { r: '4 cm', h: '6 cm', slant: '8 cm' } },
        }),
        base(4, '원뿔 앞면 이등변삼각형', {
          questionText: '밑면의 반지름이 5 cm, 높이가 8 cm인 원뿔을 앞에서 본 삼각형의 밑변과 높이는 각각 몇 cm인가요?',
          displayStr: '밑변(=지름 10 cm), 높이(8 cm)',
          answerStr: '10 cm, 8 cm',
          acceptedAnswers: ['10 cm, 8 cm', '10, 8', '10cm, 8cm'],
          mathVisual: { kind: 'solid-3d', shape: 'cone', labels: { r: '5 cm', h: '8 cm' } },
        }),
        base(5, '구의 반지름과 지름', {
          questionText: '지름이 14 cm인 구를 가장 크게 자른 단면(원)의 반지름은 [  ] cm입니다.',
          displayStr: '14 ÷ 2 = □ cm',
          answerStr: '7',
          acceptedAnswers: ['7', '7 cm'],
          mathVisual: { kind: 'solid-3d', shape: 'sphere', labels: { dia: '14 cm' } },
        }),
        base(6, '회전체 구분 (직사각형 → 원기둥)', {
          questionText: '가로 4 cm, 세로 7 cm인 직사각형을 세로(7 cm)를 축으로 1바퀴 돌렸을 때 만들어지는 입체도형의 밑면 지름은 몇 cm인가요?',
          displayStr: '반지름 4 cm → 지름 □ cm',
          answerStr: '8 cm',
          acceptedAnswers: ['8', '8cm', '8 cm'],
        }),
        base(7, '회전체 구분 (직각삼각형 → 원뿔)', {
          questionText: '직각삼각형 모양의 종이를 직각을 낀 한 변을 축으로 1바퀴 돌려 만든 입체도형은 무엇인가요?',
          displayStr: '직각삼각형 회전 → ?',
          answerStr: '원뿔',
          choiceItems: ['원기둥', '원뿔', '구'],
        }),
        base(8, '원기둥·원뿔·구 비교 함정', {
          questionText: `원기둥, 원뿔, 구 중 위·앞·옆 어느 방향에서 보아도 모양이 모두 원으로 같은 입체도형${eunNeun('입체도형')} 무엇인가요?`,
          displayStr: '어느 방향에서도 원 모양',
          answerStr: '구',
          choiceItems: ['원기둥', '원뿔', '구'],
        }),
      ];
    }

    default:
      return null;
  }
}
