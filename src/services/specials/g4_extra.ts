/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem } from '../../types/math';
import { gwaWa } from '../../utils/koreanJosa';
import { makeSpecialBase, makeSpecialTarget, pickUnique, randInt } from './shared';

export const SPECIAL_TARGETS_G4_EXTRA = {
  unit_4_1_4_special: makeSpecialTarget(
    'unit_4_1_4_special',
    4104,
    6,
    '[특화] 뒤집기·돌리기 결과 비교와 방향 함정',
    '[특화] 뒤집기·돌리기 함정',
    '밀기(모양 불변) vs 뒤집기(좌우/상하 반전) vs 돌리기(시계 90°=반시계 270°), 2번 뒤집기·360° 돌리기 원위치 집중',
    '시계 90° = 반시계 270°, 좌우 2번 뒤집기 = 처음 모양'
  ),
  unit_4_1_5_special: makeSpecialTarget(
    'unit_4_1_5_special',
    4105,
    5,
    '[특화] 막대그래프 눈금 한 칸·배수·합계 빈칸 추론',
    '[특화] 막대 눈금·배수·빈칸',
    '세로 눈금 1칸의 크기(2·5·10) 읽기 함정, 막대 값 정확히 읽기, 두 항목의 배수·차이, 합계에서 빠진 막대 역산 집중',
    '눈금 1칸 = 5명, A는 B의 몇 배?, 합계 − 나머지 = 빈칸'
  ),
  unit_4_1_6_special: makeSpecialTarget(
    'unit_4_1_6_special',
    4106,
    6,
    '[특화] 계차·도형 배열 규칙과 계산식 패턴 추론',
    '[특화] 계차·도형·계산식 규칙',
    '커지는 간격(계차) 수 배열, 정사각형(n×n)·막대 도형 배열의 n째 값, 1111×1111·9999×9 계산식 패턴 집중',
    '1→2→4→7→11→□, 1111×1111=1234321'
  ),
  unit_4_2_2_special: makeSpecialTarget(
    'unit_4_2_2_special',
    4202,
    6,
    '[특화] 이등변·정삼각형 각도 함정과 예각·둔각 분류',
    '[특화] 삼각형 각도·분류 함정',
    '이등변삼각형 꼭지각↔밑각 구분, 정삼각형 한 각=60°, 둔각이 1개만 있어도 둔각삼각형(예각 2개 함정) 집중',
    '꼭지각 40° → 밑각 70°, 예각 2개+둔각 1개 = 둔각삼각형'
  ),
  unit_4_2_4_special: makeSpecialTarget(
    'unit_4_2_4_special',
    4204,
    7,
    '[특화] 평행선 거리와 사각형 포함 관계(마름모·정사각형)',
    '[특화] 평행선·사각형 포함관계',
    '평행선 사이의 거리(수선 길이), 사다리꼴→평행사변형→직사각형/마름모→정사각형 포함 관계 O/X 함정, 마주 보는 각 계산 집중',
    '정사각형은 마름모 O, 마름모는 정사각형 X'
  ),
  unit_4_2_5_special: makeSpecialTarget(
    'unit_4_2_5_special',
    4205,
    5,
    '[특화] 꺾은선그래프 기울기·물결선·중간값 어림',
    '[특화] 기울기·물결선·중간값',
    '선이 가장 가파른 구간(최대 변화) 찾기, 수평 구간(변화 없음), 물결선의 목적, 두 시각 사이 중간값 어림 집중',
    '가장 크게 변한 구간, 물결선 뜻, 중간 시점 값 예상'
  ),
  unit_4_2_6_special: makeSpecialTarget(
    'unit_4_2_6_special',
    4206,
    6,
    '[특화] 정다각형 두 조건 함정과 대각선 개수 집중',
    '[특화] 정다각형·대각선 함정',
    '변의 길이·각의 크기 두 조건 모두 같아야 정다각형(마름모·직사각형 탈락 함정), 사·오·육각형 대각선 수와 수직 이등분 성질 집중',
    '마름모는 정다각형 아님, 오각형 대각선 5개·육각형 9개'
  ),
} as const;

export function generateSpecialProblemsG4Extra(targetId: string): Problem[] | null {
  const base = makeSpecialBase;
  switch (targetId) {
    /* 4-1 4단원. 평면도형의 이동 */
    case 'unit_4_1_4_special': {
      return [
        base(1, '밀기의 성질', {
          questionText: '도형을 오른쪽으로 5 cm 밀었을 때, 도형의 모양과 방향은 처음과 어떻게 되나요?',
          displayStr: '밀기 후 모양과 방향',
          answerStr: '변하지 않는다',
          choiceItems: ['변하지 않는다', '좌우가 바뀐다', '위아래가 바뀐다'],
          mathVisual: { kind: 'shape-2d-set', variant: 'grid-transform', transformOp: 'slide-right' },
        }),
        base(2, '좌우 뒤집기', {
          questionText: '도형을 오른쪽(또는 왼쪽)으로 뒤집으면 처음 도형과 [  ] 방향이 반대로 바뀝니다.',
          displayStr: '오른쪽 뒤집기 결과',
          answerStr: '왼쪽과 오른쪽',
          acceptedAnswers: ['왼쪽과 오른쪽', '좌우'],
          choiceItems: ['왼쪽과 오른쪽', '위와 아래', '변하지 않음'],
          mathVisual: { kind: 'shape-2d-set', variant: 'grid-transform', transformOp: 'flip-h' },
        }),
        base(3, '상하 뒤집기', {
          questionText: '도형을 위쪽(또는 아래쪽)으로 뒤집으면 처음 도형과 [  ] 방향이 반대로 바뀝니다.',
          displayStr: '아래쪽 뒤집기 결과',
          answerStr: '위와 아래',
          acceptedAnswers: ['위와 아래', '상하'],
          choiceItems: ['위와 아래', '왼쪽과 오른쪽', '변하지 않음'],
          mathVisual: { kind: 'shape-2d-set', variant: 'grid-transform', transformOp: 'flip-v' },
        }),
        base(4, '시계 방향 90° 돌리기', {
          questionText: '위쪽을 향하던 화살표(↑)를 시계 방향으로 90° 돌리면 어느 쪽을 향하게 되나요?',
          displayStr: '↑ 시계 방향 90° 돌리기',
          answerStr: '오른쪽',
          acceptedAnswers: ['오른쪽', '→'],
          choiceItems: ['오른쪽', '왼쪽', '아래쪽'],
          mathVisual: { kind: 'shape-2d-set', variant: 'grid-transform', transformOp: 'rotate-90-cw' },
        }),
        base(5, '시계·반시계 동치 함정', {
          questionText: '도형을 시계 방향으로 90° 돌린 모양은 시계 반대 방향으로 [  ]° 돌린 모양과 같습니다.',
          displayStr: '시계 90° = 반시계 □°',
          answerStr: '270',
          acceptedAnswers: ['270', '270°'],
          choiceItems: ['90', '180', '270'],
        }),
        base(6, '시계·반시계 180° 함정', {
          questionText: '도형을 시계 방향으로 180° 돌린 모양과 시계 반대 방향으로 180° 돌린 모양은 서로 같을까요?',
          displayStr: '시계 180° vs 반시계 180°',
          answerStr: '예',
          choiceItems: ['예', '아니오'],
          mathVisual: { kind: 'shape-2d-set', variant: 'grid-transform', transformOp: 'rotate-180' },
        }),
        base(7, '2번 뒤집기 원위치 함정', {
          questionText: '도형을 오른쪽으로 뒤집고, 다시 오른쪽으로 한 번 더 뒤집으면 처음 모양과 [  ].',
          displayStr: '같은 방향 2번 뒤집기',
          answerStr: '같습니다',
          choiceItems: ['같습니다', '좌우가 반대입니다', '위아래가 반대입니다'],
        }),
        base(8, '360° 돌리기 원위치', {
          questionText: '도형을 시계 방향으로 90°씩 모두 [  ]번 돌리면 처음 모양과 똑같아집니다.',
          displayStr: '90° × □ = 360°',
          answerStr: '4',
          acceptedAnswers: ['4', '4번'],
        }),
      ];
    }

    /* 4-1 5단원. 막대그래프 */
    case 'unit_4_1_5_special': {
      const items1 = [
        { label: '국어', value: 15 },
        { label: '수학', value: 25 },
        { label: '과학', value: 20 },
        { label: '체육', value: 10 },
      ];
      const items2 = [
        { label: '동화', value: 18 },
        { label: '위인', value: 6 },
        { label: '과학', value: 12 },
        { label: '만화', value: 14 },
      ];
      const sum2 = items2.reduce((a, b) => a + b.value, 0);
      return [
        base(1, '눈금 한 칸 크기', {
          questionText: '막대그래프에서 세로 눈금 한 칸은 몇 명을 나타내나요?',
          displayStr: '눈금 1칸의 크기',
          answerStr: '5명',
          acceptedAnswers: ['5', '5명'],
          mathVisual: { kind: 'chart-mini', chartType: 'bar', title: '좋아하는 과목', unit: '명', yStep: 5, items: items1 },
        }),
        base(2, '막대 값 읽기', {
          questionText: '막대그래프에서 수학을 좋아하는 학생은 몇 명인가요?',
          displayStr: '수학 학생 수 읽기',
          answerStr: '25명',
          acceptedAnswers: ['25', '25명'],
          mathVisual: { kind: 'chart-mini', chartType: 'bar', title: '좋아하는 과목', unit: '명', yStep: 5, items: items1 },
        }),
        base(3, '최대·최소 차이', {
          questionText: '가장 많은 학생이 좋아하는 과목과 가장 적은 과목의 학생 수 차이는 몇 명인가요?',
          displayStr: '수학(25) − 체육(10)',
          answerStr: '15명',
          acceptedAnswers: ['15', '15명'],
          mathVisual: { kind: 'chart-mini', chartType: 'bar', title: '좋아하는 과목', unit: '명', yStep: 5, items: items1 },
        }),
        base(4, '전체 조사 학생 수', {
          questionText: '조사한 네 과목의 학생 수를 모두 더하면 몇 명인가요?',
          displayStr: '네 과목 합계',
          answerStr: '70명',
          acceptedAnswers: ['70', '70명'],
          mathVisual: { kind: 'chart-mini', chartType: 'bar', title: '좋아하는 과목', unit: '명', yStep: 5, items: items1 },
        }),
        base(5, '배수 비교 함정', {
          questionText: '도서관 대출 권수 그래프에서 동화(18권)는 위인(6권)의 몇 배인가요?',
          displayStr: '18 ÷ 6 = □배',
          answerStr: '3배',
          acceptedAnswers: ['3', '3배'],
          mathVisual: { kind: 'chart-mini', chartType: 'bar', title: '도서관 대출 권수', unit: '권', yStep: 2, items: items2 },
        }),
        base(6, '합계로 빠진 막대 역산', {
          questionText: `네 종류 책의 전체 대출 권수가 ${sum2}권이고 동화 18권, 위인 6권, 과학 12권일 때 만화는 몇 권인가요?`,
          displayStr: `${sum2} − (18 + 6 + 12)`,
          answerStr: '14권',
          acceptedAnswers: ['14', '14권'],
        }),
        base(7, '눈금 칸 수 계산 함정', {
          questionText: '세로 눈금 한 칸이 2권을 나타낼 때, 18권짜리 막대는 모두 몇 칸 높이로 그려야 하나요?',
          displayStr: '18 ÷ 2 = □칸',
          answerStr: '9칸',
          acceptedAnswers: ['9', '9칸'],
        }),
        base(8, '그래프 특징 비교', {
          questionText: '막대그래프에서 막대의 길이는 각 항목의 [  ]에 따라 달라집니다.',
          displayStr: '막대 길이가 나타내는 것',
          answerStr: '수량(크기)',
          choiceItems: ['수량(크기)', '조사 날짜', '항목 이름'],
        }),
      ];
    }

    /* 4-1 6단원. 규칙 찾기 */
    case 'unit_4_1_6_special': {
      const k = pickUnique([12, 15, 18, 25], 1)[0];
      const base2 = pickUnique([3, 5, 7], 1)[0];
      return [
        base(1, '일정한 간격 규칙', {
          questionText: `규칙을 찾아 빈칸에 알맞은 수를 쓰세요.\n${k} → ${k + 15} → ${k + 30} → ${k + 45} → [  ]`,
          displayStr: '+15 등차 배열',
          answerStr: `${k + 60}`,
        }),
        base(2, '2배씩 커지는 규칙', {
          questionText: `규칙을 찾아 빈칸에 알맞은 수를 쓰세요.\n${base2} → ${base2 * 2} → ${base2 * 4} → ${base2 * 8} → [  ]`,
          displayStr: '×2 등비 배열',
          answerStr: `${base2 * 16}`,
        }),
        base(3, '계차(간격이 +1씩 커짐)', {
          questionText: '수가 커지는 간격의 규칙을 찾아 빈칸에 알맞은 수를 쓰세요.\n1 → 2 → 4 → 7 → 11 → [  ]',
          displayStr: '+1, +2, +3, +4, +5',
          answerStr: '16',
        }),
        base(4, '정사각형 도형 배열', {
          questionText: '표의 규칙을 찾아 여섯째 모양의 정사각형 개수를 구하세요.',
          displayStr: '1, 4, 9, 16, 25, □',
          answerStr: '36',
          acceptedAnswers: ['36', '36개'],
          mathVisual: {
            kind: 'pattern-table',
            headers: ['순서', '첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째'],
            rows: [['개수', 1, 4, 9, 16, 25, null]],
          },
        }),
        base(5, '덧셈식 규칙 추론', {
          questionText: '계산식의 규칙을 보고 네 번째 식의 답을 쓰세요.\n11 + 9 = 20\n111 + 89 = 200\n1111 + 889 = 2000\n11111 + 8889 = [  ]',
          displayStr: '덧셈식 자리 확장 규칙',
          answerStr: '20000',
        }),
        base(6, '대칭수 곱셈식 규칙', {
          questionText: '규칙을 찾아 빈칸에 알맞은 수를 쓰세요.\n1 × 1 = 1\n11 × 11 = 121\n111 × 111 = 12321\n1111 × 1111 = [  ]',
          displayStr: '1111 × 1111 규칙',
          answerStr: '1234321',
        }),
        base(7, '9의 곱셈식 규칙 함정', {
          questionText: '규칙을 찾아 빈칸에 알맞은 수를 쓰세요.\n9 × 9 = 81\n99 × 9 = 891\n999 × 9 = 8991\n9999 × 9 = [  ]',
          displayStr: '9999 × 9 규칙',
          answerStr: '89991',
        }),
        base(8, '나눗셈 몫 불변 규칙', {
          questionText: '규칙을 보고 빈칸에 알맞은 수를 쓰세요.\n24 ÷ 6 = 4\n240 ÷ 60 = 4\n2400 ÷ 600 = 4\n24000 ÷ 6000 = [  ]',
          displayStr: '나눗셈 몫 불변 규칙',
          answerStr: '4',
        }),
      ];
    }

    /* 4-2 2단원. 삼각형 */
    case 'unit_4_2_2_special': {
      const topA = pickUnique([40, 50, 70, 80], 1)[0];
      const baseA = (180 - topA) / 2;
      const baseB = pickUnique([55, 65, 70, 75], 1)[0];
      const topB = 180 - baseB * 2;
      const eqSide = randInt(5, 11);
      return [
        base(1, '이등변삼각형 밑각 구하기', {
          questionText: `두 변의 길이가 같은 이등변삼각형에서 꼭지각이 ${topA}°일 때, 나머지 한 밑각은 [  ]°입니다.`,
          displayStr: `꼭지각 ${topA}° → 밑각`,
          answerStr: `${baseA}`,
          acceptedAnswers: [`${baseA}`, `${baseA}°`],
          mathVisual: {
            kind: 'shape-2d-set',
            variant: 'triangle-props',
            triType: 'isosceles',
            angleLabels: [`${topA}°`, '□°', '□°'],
          },
        }),
        base(2, '이등변삼각형 꼭지각 구하기', {
          questionText: `이등변삼각형에서 크기가 같은 두 각 중 한 각이 ${baseB}°일 때, 나머지 한 각(꼭지각)은 [  ]°입니다.`,
          displayStr: `밑각 ${baseB}° → 꼭지각`,
          answerStr: `${topB}`,
          acceptedAnswers: [`${topB}`, `${topB}°`],
          mathVisual: {
            kind: 'shape-2d-set',
            variant: 'triangle-props',
            triType: 'isosceles',
            angleLabels: ['□°', `${baseB}°`, `${baseB}°`],
          },
        }),
        base(3, '정삼각형 둘레와 각도', {
          questionText: `한 변이 ${eqSide} cm인 정삼각형의 세 변의 길이의 합은 [  ] cm이고, 한 각은 [  ]°입니다.`,
          displayStr: `정삼각형 둘레·한 각`,
          answerStr: `${eqSide * 3}, 60`,
          acceptedAnswers: [`${eqSide * 3}, 60`, `${eqSide * 3} cm, 60°`],
          mathVisual: {
            kind: 'shape-2d-set',
            variant: 'triangle-props',
            triType: 'equilateral',
            sideLabels: [`${eqSide} cm`, `${eqSide} cm`, `${eqSide} cm`],
          },
        }),
        base(4, '각의 크기별 분류', {
          questionText: '세 각이 55°, 60°, 65°인 삼각형은 어떤 삼각형인가요?',
          displayStr: '55°, 60°, 65° 분류',
          answerStr: '예각삼각형',
          choiceItems: ['예각삼각형', '직각삼각형', '둔각삼각형'],
          mathVisual: { kind: 'shape-2d-set', variant: 'triangle-props', triType: 'acute' },
        }),
        base(5, '예각 2개 함정 (둔각삼각형)', {
          questionText: '세 각이 30°, 40°, 110°인 삼각형은 예각이 2개나 있습니다. 이 삼각형은 어떤 삼각형인가요?',
          displayStr: '30°, 40°, 110° 분류 함정',
          answerStr: '둔각삼각형',
          choiceItems: ['예각삼각형', '직각삼각형', '둔각삼각형'],
          mathVisual: { kind: 'shape-2d-set', variant: 'triangle-props', triType: 'obtuse' },
        }),
        base(6, '예각 2개 함정 (직각삼각형)', {
          questionText: '두 각이 35°, 55°인 삼각형의 나머지 한 각을 구하고, 어떤 삼각형인지 고르세요.',
          displayStr: '35°, 55° → 나머지 각 90°',
          answerStr: '직각삼각형',
          choiceItems: ['예각삼각형', '직각삼각형', '둔각삼각형'],
          mathVisual: { kind: 'shape-2d-set', variant: 'triangle-props', triType: 'right' },
        }),
        base(7, '포함 관계 O/X 함정', {
          questionText: '정삼각형은 모두 이등변삼각형이라고 할 수 있을까요?',
          displayStr: '정삼각형 ⊂ 이등변삼각형',
          answerStr: '예',
          choiceItems: ['예', '아니오'],
        }),
        base(8, '포함 관계 역함정', {
          questionText: '이등변삼각형은 모두 예각삼각형이라고 할 수 있을까요? (예: 30°, 30°, 120° 떠올리기)',
          displayStr: '이등변삼각형은 항상 예각?',
          answerStr: '아니오',
          choiceItems: ['예', '아니오'],
        }),
      ];
    }

    /* 4-2 4단원. 사각형 */
    case 'unit_4_2_4_special': {
      const pAng = pickUnique([65, 70, 75, 80], 1)[0];
      const rSide = randInt(5, 11);
      return [
        base(1, '수직과 수선', {
          questionText: '두 직선이 만나서 이루는 각이 [  ]°일 때, 두 직선은 서로 수직이라고 합니다.',
          displayStr: '수직의 각도',
          answerStr: '90',
          acceptedAnswers: ['90', '90°', '직각'],
          mathVisual: { kind: 'shape-2d-set', variant: 'quad-props', quadType: 'perpendicular' },
        }),
        base(2, '평행선 사이의 거리', {
          questionText: '평행선 사이의 거리는 한 직선에서 다른 직선에 그은 [  ]의 길이로, 어느 곳에서 재어도 항상 같습니다.',
          displayStr: '평행선 사이의 거리',
          answerStr: '수선',
          choiceItems: ['수선', '빗변', '대각선'],
          mathVisual: { kind: 'shape-2d-set', variant: 'quad-props', quadType: 'parallel' },
        }),
        base(3, '평행사변형 이웃한 각 합 180°', {
          questionText: `평행사변형에서 한 각이 ${pAng}°일 때, 이웃한 다른 한 각은 [  ]°입니다.`,
          displayStr: `평행사변형 이웃각 (180° − ${pAng}°)`,
          answerStr: `${180 - pAng}`,
          acceptedAnswers: [`${180 - pAng}`, `${180 - pAng}°`],
          mathVisual: { kind: 'shape-2d-set', variant: 'quad-props', quadType: 'parallelogram' },
        }),
        base(4, '마름모 네 변의 성질', {
          questionText: `네 변의 길이가 모두 같은 마름모의 한 변이 ${rSide} cm일 때, 네 변의 길이의 합(둘레)은 [  ] cm입니다.`,
          displayStr: `마름모 둘레 (${rSide} × 4)`,
          answerStr: `${rSide * 4}`,
          acceptedAnswers: [`${rSide * 4}`, `${rSide * 4} cm`],
          mathVisual: { kind: 'shape-2d-set', variant: 'quad-props', quadType: 'rhombus' },
        }),
        base(5, '포함 관계 함정 1', {
          questionText: '정사각형은 네 변의 길이가 모두 같으므로 마름모라고 할 수 있을까요?',
          displayStr: '정사각형은 마름모인가?',
          answerStr: '예',
          choiceItems: ['예', '아니오'],
        }),
        base(6, '포함 관계 함정 2 (역)', {
          questionText: '마름모는 모두 정사각형이라고 할 수 있을까요?',
          displayStr: '마름모는 정사각형인가?',
          answerStr: '아니오',
          choiceItems: ['예', '아니오'],
        }),
        base(7, '사다리꼴 포함 관계 함정', {
          questionText: '평행한 변이 두 쌍인 평행사변형도 「평행한 변이 한 쌍이라도 있는 사각형」인 사다리꼴이라고 할 수 있을까요?',
          displayStr: '평행사변형은 사다리꼴인가?',
          answerStr: '예',
          choiceItems: ['예', '아니오'],
          mathVisual: { kind: 'shape-2d-set', variant: 'quad-props', quadType: 'trapezoid' },
        }),
        base(8, '마름모 두 대각선의 성질', {
          questionText: '마름모의 두 대각선은 서로 [  ]으로 만나며 서로를 똑같이 둘로 나눕니다.',
          displayStr: '마름모 대각선 성질',
          answerStr: '수직',
          choiceItems: ['수직', '평행', '예각'],
        }),
      ];
    }

    /* 4-2 5단원. 꺾은선그래프 */
    case 'unit_4_2_5_special': {
      const items = [
        { label: '1주', value: 6 },
        { label: '2주', value: 8 },
        { label: '3주', value: 8 },
        { label: '4주', value: 16 },
        { label: '5주', value: 18 },
      ];
      const tempItems = [
        { label: '1시', value: 12 },
        { label: '2시', value: 16 },
        { label: '3시', value: 20 },
        { label: '4시', value: 24 },
        { label: '5시', value: 28 },
      ];
      return [
        base(1, '꺾은선 값 읽기', {
          questionText: '꺾은선그래프에서 4주의 강낭콩 키는 몇 cm인가요?',
          displayStr: '4주 값 읽기',
          answerStr: '16 cm',
          acceptedAnswers: ['16', '16cm', '16 cm'],
          mathVisual: { kind: 'chart-mini', chartType: 'line', title: '강낭콩의 키 변화', unit: 'cm', yStep: 2, items },
        }),
        base(2, '가장 가파른(큰 변화) 구간', {
          questionText: '앞 주보다 키가 가장 많이 자란(기울기가 가장 가파른) 구간은 언제와 언제 사이인가요?',
          displayStr: '최대 증가 구간',
          answerStr: `3주${gwaWa('3주')} 4주`,
          acceptedAnswers: ['3주와 4주', '3주~4주', '3주와4주', '3주 ~ 4주'],
          mathVisual: { kind: 'chart-mini', chartType: 'line', title: '강낭콩의 키 변화', unit: 'cm', yStep: 2, items },
        }),
        base(3, '변화가 없는 수평 구간', {
          questionText: '키의 변화가 전혀 없어서 선이 가로로 수평인 구간은 언제와 언제 사이인가요?',
          displayStr: '변화 없는 수평 구간',
          answerStr: `2주${gwaWa('2주')} 3주`,
          acceptedAnswers: ['2주와 3주', '2주~3주', '2주와3주', '2주 ~ 3주'],
          mathVisual: { kind: 'chart-mini', chartType: 'line', title: '강낭콩의 키 변화', unit: 'cm', yStep: 2, items },
        }),
        base(4, '전체 변화량 계산', {
          questionText: '1주부터 5주까지 강낭콩의 키는 모두 몇 cm 자랐나요?',
          displayStr: '18 − 6 = □ cm',
          answerStr: '12 cm',
          acceptedAnswers: ['12', '12cm', '12 cm'],
          mathVisual: { kind: 'chart-mini', chartType: 'line', title: '강낭콩의 키 변화', unit: 'cm', yStep: 2, items },
        }),
        base(5, '중간 시점 값 어림하기', {
          questionText: '규칙적으로 오르는 오후 기온 그래프에서 2시(16℃)와 3시(20℃)의 딱 중간인 2시 30분의 기온은 몇 ℃로 예상할 수 있나요?',
          displayStr: '2시 30분 기온 어림',
          answerStr: '18℃',
          acceptedAnswers: ['18', '18℃', '18 ℃'],
          mathVisual: { kind: 'chart-mini', chartType: 'line', title: '오후 기온 변화', unit: '℃', yStep: 4, items: tempItems },
        }),
        base(6, '물결선의 역할', {
          questionText: '꺾은선그래프에서 0과 첫 값 사이의 필요 없는 눈금을 줄여 변화를 뚜렷하게 나타내는 선은 무엇인가요?',
          displayStr: '물결선의 뜻',
          answerStr: '물결선',
          choiceItems: ['물결선', '수선', '대각선'],
        }),
        base(7, '알맞은 그래프 선택 함정', {
          questionText: '「우리 반 친구들이 좋아하는 과일 수」와 「하루 동안의 교실 온도 변화」 중 꺾은선그래프에 더 알맞은 것은 무엇인가요?',
          displayStr: '꺾은선그래프 적합한 자료',
          answerStr: '교실 온도 변화',
          choiceItems: ['교실 온도 변화', '좋아하는 과일 수'],
        }),
        base(8, '그래프 추세 예측', {
          questionText: '오후 기온 그래프가 같은 규칙으로 계속 오른다면 오후 6시의 기온은 몇 ℃로 예상할 수 있나요?',
          displayStr: '5시(28℃) 다음 6시 예상',
          answerStr: '32℃',
          acceptedAnswers: ['32', '32℃', '32 ℃'],
          mathVisual: { kind: 'chart-mini', chartType: 'line', title: '오후 기온 변화', unit: '℃', yStep: 4, items: tempItems },
        }),
      ];
    }

    /* 4-2 6단원. 다각형 */
    case 'unit_4_2_6_special': {
      const sideLen = randInt(4, 9);
      return [
        base(1, '다각형 판별 함정', {
          questionText: '원은 선분으로만 둘러싸여 있지 않고 굽은 선이 있으므로 다각형이 [  ].',
          displayStr: '원은 다각형일까?',
          answerStr: '아닙니다',
          choiceItems: ['맞습니다', '아닙니다'],
        }),
        base(2, '정다각형 둘레', {
          questionText: `한 변의 길이가 ${sideLen} cm인 정육각형의 둘레는 [  ] cm입니다.`,
          displayStr: `정육각형 둘레 (${sideLen} × 6)`,
          answerStr: `${sideLen * 6}`,
          acceptedAnswers: [`${sideLen * 6}`, `${sideLen * 6} cm`],
          mathVisual: { kind: 'shape-2d-set', variant: 'regular-polygon', polySides: 6, polySideLabel: `${sideLen} cm` },
        }),
        base(3, '정다각형 조건 함정 (마름모)', {
          questionText: '마름모는 네 변의 길이가 모두 같지만 네 각의 크기가 항상 같지는 않습니다. 마름모는 항상 정다각형일까요?',
          displayStr: '마름모는 정다각형?',
          answerStr: '아니오',
          choiceItems: ['예', '아니오'],
        }),
        base(4, '정다각형 조건 함정 (직사각형)', {
          questionText: '직사각형은 네 각이 모두 90°로 같지만 네 변의 길이가 항상 같지는 않습니다. 직사각형은 항상 정다각형일까요?',
          displayStr: '직사각형은 정다각형?',
          answerStr: '아니오',
          choiceItems: ['예', '아니오'],
        }),
        base(5, '삼각형의 대각선 수 함정', {
          questionText: '삼각형에 그을 수 있는 대각선은 모두 [  ]개입니다. (서로 이웃하지 않는 꼭짓점이 없음)',
          displayStr: '삼각형 대각선 수',
          answerStr: '0',
          acceptedAnswers: ['0', '0개'],
          choiceItems: ['0', '1', '3'],
        }),
        base(6, '오각형의 대각선 수', {
          questionText: '오각형에 그을 수 있는 대각선은 모두 [  ]개입니다.',
          displayStr: '오각형 대각선 개수',
          answerStr: '5',
          acceptedAnswers: ['5', '5개'],
          mathVisual: { kind: 'shape-2d-set', variant: 'regular-polygon', polySides: 5, showDiagonals: true },
        }),
        base(7, '육각형의 대각선 수', {
          questionText: '육각형의 한 꼭짓점에서 그을 수 있는 대각선은 3개입니다. 육각형 전체에 그을 수 있는 대각선은 모두 [  ]개입니다.',
          displayStr: '육각형 전체 대각선 수',
          answerStr: '9',
          acceptedAnswers: ['9', '9개'],
        }),
        base(8, '다각형 이름 (변의 수)', {
          questionText: `변이 8개, 꼭짓점이 8개인 다각형의 이름은 [  ]이고, 정팔각형의 한 변이 ${sideLen} cm이면 둘레는 ${sideLen * 8} cm입니다.`,
          displayStr: '변이 8개인 다각형 이름',
          answerStr: '팔각형',
          acceptedAnswers: ['팔각형', '8각형'],
          mathVisual: { kind: 'shape-2d-set', variant: 'regular-polygon', polySides: 8, polySideLabel: `${sideLen} cm` },
        }),
      ];
    }

    default:
      return null;
  }
}
