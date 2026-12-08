/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * 초등 3~6학년 수학 교과서 상세 차시 목록
 * 출처: 2022 개정 교육과정 천재교육(한대희) 지도 계획표 원문 기준 (추측 배제)
 * - 1~2학년(국정) 차시 목록은 공식 자료 확보 전까지 미등록 상태로 유지
 */

export interface TextbookLessonItem {
  /** 교과서 지도 계획 차시 표기 (예: '2/11', '3~4/11') */
  period: string;
  /** 교과서 차시 주제 원문 */
  title: string;
  /**
   * 지도 계획의 '단원의 학습 목표'와 1:1로 확인되는 보조 설명.
   * 원문에서 (1)/(2) 세부분리가 명시되지 않은 경우 추측하지 않고 생략함.
   */
  objectiveNote?: string;
  /** 단원 도입 / 놀이 / 세상 / 마무리 등 비핵심 차시 여부 */
  isAuxiliary?: boolean;
}

export interface TextbookUnitPlan {
  unitId: number;
  title: string;
  totalPeriods: number;
  lessons: TextbookLessonItem[];
  /**
   * (1)/(2) 등 세부 구분이 학습목표 원문에 통합 기재된 단원을 위한
   * 지도 계획 원문 기반 단원 핵심 목표 요약
   */
  unitObjectiveSummary?: string;
}

export interface TextbookSemesterPlan {
  gradeTerm: string;
  label: string;
  publisher: string;
  curriculumRevision: string;
  units: TextbookUnitPlan[];
}

export const TEXTBOOK_CURRICULUM_3_TO_6: TextbookSemesterPlan[] = [
  // =========================================================================
  // 3학년 1학기 (천재교육 · 한대희)
  // =========================================================================
  {
    gradeTerm: '3-1',
    label: '3학년 1학기',
    publisher: '천재(한대희)',
    curriculumRevision: '2022 개정',
    units: [
      {
        unitId: 1,
        title: '덧셈과 뺄셈',
        totalPeriods: 11,
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/11',
            title: '덧셈을 해 볼까요(1)',
            objectiveNote: '받아올림이 없는 세 자리 수의 덧셈',
          },
          {
            period: '3/11',
            title: '덧셈을 해 볼까요(2)',
            objectiveNote: '받아올림이 한 번 있는 세 자리 수의 덧셈',
          },
          {
            period: '4~5/11',
            title: '덧셈을 해 볼까요(3)',
            objectiveNote: '받아올림이 두 번, 세 번 있는 세 자리 수의 덧셈',
          },
          {
            period: '6/11',
            title: '뺄셈을 해 볼까요(1)',
            objectiveNote: '받아내림이 없는 세 자리 수의 뺄셈',
          },
          {
            period: '7~8/11',
            title: '뺄셈을 해 볼까요(2)',
            objectiveNote: '받아내림이 한 번, 두 번 있는 세 자리 수의 뺄셈',
          },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 2,
        title: '평면도형',
        totalPeriods: 10,
        lessons: [
          { period: '1/10', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/10',
            title: '선의 종류에는 어떤 것이 있을까요',
            objectiveNote: '선분, 반직선, 직선 이해 및 구별',
          },
          { period: '3/10', title: '각을 알아볼까요' },
          { period: '4/10', title: '직각을 알아볼까요' },
          { period: '5/10', title: '직각삼각형을 알아볼까요' },
          { period: '6/10', title: '직사각형을 알아볼까요' },
          { period: '7/10', title: '정사각형을 알아볼까요' },
          { period: '8/10', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '9/10', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '10/10', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 3,
        title: '나눗셈',
        totalPeriods: 10,
        lessons: [
          { period: '1/10', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/10',
            title: '똑같이 나누어 볼까요(1)',
            objectiveNote: '똑같이 나누는 활동(등분제)으로 나눗셈 이해',
          },
          {
            period: '3/10',
            title: '똑같이 나누어 볼까요(2)',
            objectiveNote: '묶어 세는 활동(포함제)으로 나눗셈 이해',
          },
          {
            period: '4/10',
            title: '똑같이 나누어 볼까요(3)',
            objectiveNote: '수를 똑같이 나누어 묶음의 개수와 한 부분의 크기 알기',
          },
          {
            period: '5/10',
            title: '곱셈과 나눗셈의 관계를 알아볼까요',
            objectiveNote: '곱셈식을 나눗셈식으로 나타내기',
          },
          {
            period: '6~7/10',
            title: '나눗셈의 몫을 곱셈으로 구해 볼까요',
            objectiveNote: '곱셈식과 곱셈구구로 몫 구하기 및 활용',
          },
          { period: '8/10', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '9/10', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '10/10', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 4,
        title: '곱셈',
        totalPeriods: 9,
        lessons: [
          { period: '1/9', title: '단원 도입', isAuxiliary: true },
          { period: '2/9', title: '(몇십)×(몇)을 알아볼까요' },
          {
            period: '3/9',
            title: '(몇십몇)×(몇)을 알아볼까요(1)',
            objectiveNote: '올림이 없는 (몇십몇)×(몇)',
          },
          {
            period: '4~5/9',
            title: '(몇십몇)×(몇)을 알아볼까요(2)',
            objectiveNote: '십의 자리 / 일의 자리에서 올림이 있는 (몇십몇)×(몇)',
          },
          {
            period: '6/9',
            title: '(몇십몇)×(몇)을 알아볼까요(3)',
            objectiveNote: '십의 자리와 일의 자리에서 올림이 있는 (몇십몇)×(몇)',
          },
          { period: '7/9', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '8/9', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '9/9', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 5,
        title: '길이와 시간',
        totalPeriods: 11,
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/11',
            title: 'cm보다 작은 단위를 알아볼까요',
            objectiveNote: '1 mm 이해, 1 cm와 1 mm의 관계',
          },
          {
            period: '3/11',
            title: 'm보다 큰 단위를 알아볼까요',
            objectiveNote: '1 km 이해, 1 km와 1 m의 관계',
          },
          { period: '4~5/11', title: '길이와 거리를 어림하고 재어 볼까요' },
          {
            period: '6/11',
            title: '분보다 작은 단위를 알아볼까요',
            objectiveNote: '1분과 1초의 관계, 초 단위까지 시각 읽기',
          },
          {
            period: '7/11',
            title: '시간은 어떻게 더할까요',
            objectiveNote: '시·분·초 단위 시간의 덧셈',
          },
          {
            period: '8/11',
            title: '시간은 어떻게 뺄까요',
            objectiveNote: '시·분·초 단위 시간의 뺄셈',
          },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 6,
        title: '분수와 소수',
        totalPeriods: 13,
        lessons: [
          { period: '1/13', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/13',
            title: '똑같이 나누어 볼까요',
            objectiveNote: '전체를 똑같이 나누기',
          },
          {
            period: '3~4/13',
            title: '분수를 알아볼까요',
            objectiveNote: '전체와 부분의 관계를 분수로 나타내고 쓰고 읽기',
          },
          { period: '5~6/13', title: '단위분수의 크기를 비교해 볼까요' },
          { period: '7/13', title: '분모가 같은 분수의 크기를 비교해 볼까요' },
          {
            period: '8/13',
            title: '소수를 알아볼까요(1)',
            objectiveNote: '분모가 10인 분수를 통해 소수 한 자리 수 이해',
          },
          {
            period: '9/13',
            title: '소수를 알아볼까요(2)',
            objectiveNote: '자연수와 소수로 이루어진 소수 한 자리 수 이해 및 쓰고 읽기',
          },
          { period: '10/13', title: '소수의 크기를 비교해 볼까요' },
          { period: '11/13', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '12/13', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '13/13', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
    ],
  },

  // =========================================================================
  // 3학년 2학기 (천재교육 · 한대희)
  // =========================================================================
  {
    gradeTerm: '3-2',
    label: '3학년 2학기',
    publisher: '천재(한대희)',
    curriculumRevision: '2022 개정',
    units: [
      {
        unitId: 1,
        title: '곱셈',
        totalPeriods: 11,
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/11',
            title: '(세 자리 수)×(한 자리 수)를 알아볼까요(1)',
            objectiveNote: '올림이 없는 (세 자리 수)×(한 자리 수)',
          },
          {
            period: '3~4/11',
            title: '(세 자리 수)×(한 자리 수)를 알아볼까요(2)',
            objectiveNote: '일의 자리 / 십의 자리·백의 자리에서 올림이 있는 계산',
          },
          { period: '5/11', title: '(몇십)×(몇십), (몇십몇)×(몇십)을 알아볼까요' },
          { period: '6/11', title: '(몇)×(몇십몇)을 알아볼까요' },
          {
            period: '7~8/11',
            title: '(몇십몇)×(몇십몇)을 알아볼까요',
            objectiveNote: '올림이 한 번 있는 / 올림이 여러 번 있는 계산',
          },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 2,
        title: '나눗셈',
        totalPeriods: 13,
        unitObjectiveSummary:
          '지도 계획 학습목표: (몇십)÷(몇)·(몇십몇)÷(몇)의 내림·나머지 유무별 계산(3~7차시 통합 제시)',
        lessons: [
          { period: '1/13', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/13',
            title: '나머지가 있는 나눗셈을 알아볼까요',
            objectiveNote: '나눗셈에서 몫과 나머지 이해',
          },
          { period: '3/13', title: '(두 자리 수)÷(한 자리 수)를 알아볼까요(1)' },
          { period: '4/13', title: '(두 자리 수)÷(한 자리 수)를 알아볼까요(2)' },
          { period: '5~6/13', title: '(두 자리 수)÷(한 자리 수)를 알아볼까요(3)' },
          { period: '7/13', title: '(두 자리 수)÷(한 자리 수)를 알아볼까요(4)' },
          {
            period: '8~9/13',
            title: '(세 자리 수)÷(한 자리 수)를 알아볼까요',
            objectiveNote: '나머지가 없는 / 나머지가 있는 (세 자리 수)÷(한 자리 수)',
          },
          {
            period: '10/13',
            title: '계산 결과가 맞는지 확인해 볼까요',
            objectiveNote: '나눗셈 검산',
          },
          { period: '11/13', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '12/13', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '13/13', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 3,
        title: '원',
        totalPeriods: 8,
        lessons: [
          { period: '1/8', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/8',
            title: '원을 알아볼까요',
            objectiveNote: '지름, 원의 중심, 반지름 알기',
          },
          {
            period: '3/8',
            title: '원의 성질을 알아볼까요',
            objectiveNote: '반지름·지름 길이 같음, 지름과 반지름 관계',
          },
          { period: '4/8', title: '컴퍼스를 사용하여 원을 그려 볼까요' },
          { period: '5/8', title: '원을 이용하여 여러 가지 모양을 그려 볼까요' },
          { period: '6/8', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '7/8', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '8/8', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 4,
        title: '분수',
        totalPeriods: 11,
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/11',
            title: '분수로 나타내 볼까요(1)',
            objectiveNote: '이산량의 부분을 전체와 비교하여 분수로 나타내기',
          },
          {
            period: '3/11',
            title: '분수로 나타내 볼까요(2)',
            objectiveNote: '이산량을 등분할하고 부분을 전체와 비교하여 분수로 나타내기',
          },
          {
            period: '4/11',
            title: '분수만큼은 얼마일까요',
            objectiveNote: '전체에 대한 분수만큼 구하기',
          },
          {
            period: '5~6/11',
            title: '여러 가지 분수를 알아볼까요',
            objectiveNote: '진분수, 가분수, 대분수의 의미와 분류',
          },
          { period: '7/11', title: '대분수와 가분수를 바꾸어 나타내 볼까요' },
          { period: '8/11', title: '분모가 같은 분수의 크기를 비교해 볼까요' },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 5,
        title: '무게와 들이',
        totalPeriods: 12,
        lessons: [
          { period: '1/12', title: '단원 도입', isAuxiliary: true },
          { period: '2/12', title: '무게를 비교해 볼까요' },
          {
            period: '3/12',
            title: '무게의 단위를 알아볼까요',
            objectiveNote: '1 kg과 1 g, 1 t과 1 kg의 관계',
          },
          { period: '4/12', title: '무게를 어림하고 재어 볼까요' },
          { period: '5/12', title: '무게는 어떻게 더하고 뺄까요' },
          { period: '6/12', title: '들이를 비교해 볼까요' },
          {
            period: '7/12',
            title: '들이의 단위를 알아볼까요',
            objectiveNote: '1 L와 1 mL의 관계',
          },
          { period: '8/12', title: '들이를 어림하고 재어 볼까요' },
          { period: '9/12', title: '들이는 어떻게 더하고 뺄까요' },
          { period: '10/12', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '11/12', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '12/12', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 6,
        title: '자료와 그림그래프',
        totalPeriods: 9,
        lessons: [
          { period: '1/9', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/9',
            title: '자료를 정리해 볼까요',
            objectiveNote: '자료를 분류하여 표로 정리하기',
          },
          {
            period: '3/9',
            title: '그림그래프를 알아볼까요',
            objectiveNote: '그림그래프의 구성 요소와 특징',
          },
          { period: '4/9', title: '그림그래프로 나타내 볼까요' },
          { period: '5/9', title: '그림그래프로 자료를 해석해 볼까요' },
          { period: '6/9', title: '자료를 수집하여 분석해 볼까요' },
          { period: '7/9', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '8/9', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '9/9', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
    ],
  },

  // =========================================================================
  // 4학년 1학기 (천재교육 · 한대희)
  // =========================================================================
  {
    gradeTerm: '4-1',
    label: '4학년 1학기',
    publisher: '천재(한대희)',
    curriculumRevision: '2022 개정',
    units: [
      {
        unitId: 1,
        title: '큰 수',
        totalPeriods: 11,
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          { period: '2/11', title: '1000이 10개인 수를 알아볼까요' },
          { period: '3/11', title: '다섯 자리 수를 알아볼까요' },
          { period: '4/11', title: '십만, 백만, 천만을 알아볼까요' },
          {
            period: '5~6/11',
            title: '억과 조를 알아볼까요',
            objectiveNote: '억부터 천조 단위까지의 수 이해 및 쓰고 읽기',
          },
          { period: '7/11', title: '뛰어 세기를 해 볼까요' },
          { period: '8/11', title: '수의 크기를 비교해 볼까요' },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 2,
        title: '각도',
        totalPeriods: 11,
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          { period: '2/11', title: '각의 크기를 비교해 볼까요' },
          {
            period: '3/11',
            title: '각의 크기를 알아볼까요',
            objectiveNote: '도(°) 단위와 각도기 사용법',
          },
          {
            period: '4/11',
            title: '직각보다 작은 각과 큰 각을 알아볼까요',
            objectiveNote: '예각과 둔각 구별',
          },
          { period: '5/11', title: '각도를 어림해 볼까요' },
          {
            period: '6/11',
            title: '각도는 어떻게 더하고 뺄까요',
            objectiveNote: '각도의 합과 차 구하기',
          },
          {
            period: '7/11',
            title: '삼각형의 세 각의 크기의 합은 얼마일까요',
            objectiveNote: '삼각형 내각의 합(180°)',
          },
          {
            period: '8/11',
            title: '사각형의 네 각의 크기의 합은 얼마일까요',
            objectiveNote: '사각형 내각의 합(360°)',
          },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 3,
        title: '곱셈과 나눗셈',
        totalPeriods: 10,
        lessons: [
          { period: '1/10', title: '단원 도입', isAuxiliary: true },
          { period: '2/10', title: '(세 자리 수)×(몇십)을 알아볼까요' },
          { period: '3/10', title: '(세 자리 수)×(두 자리 수)를 알아볼까요' },
          { period: '4/10', title: '(두 자리 수)÷(두 자리 수)를 알아볼까요' },
          {
            period: '5/10',
            title: '(세 자리 수)÷(몇십)을 알아볼까요',
            objectiveNote: '몫이 한 자리 수인 (세 자리 수)÷(몇십)',
          },
          {
            period: '6/10',
            title: '(세 자리 수)÷(두 자리 수)를 알아볼까요(1)',
            objectiveNote: '몫이 한 자리 수인 (세 자리 수)÷(두 자리 수)',
          },
          {
            period: '7/10',
            title: '(세 자리 수)÷(두 자리 수)를 알아볼까요(2)',
            objectiveNote: '몫이 두 자리 수인 (세 자리 수)÷(두 자리 수)',
          },
          { period: '8/10', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '9/10', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '10/10', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 4,
        title: '평면도형의 이동',
        totalPeriods: 12,
        lessons: [
          { period: '1/12', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/12',
            title: '점을 이동해 볼까요',
            objectiveNote: '선의 방향·위치에 따른 점의 이동',
          },
          { period: '3~4/12', title: '평면도형을 밀어 볼까요' },
          { period: '5~6/12', title: '평면도형을 뒤집어 볼까요' },
          { period: '7~8/12', title: '평면도형을 돌려 볼까요' },
          { period: '9/12', title: '무늬를 꾸며 볼까요' },
          { period: '10/12', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '11/12', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '12/12', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 5,
        title: '자료와 막대그래프',
        totalPeriods: 9,
        lessons: [
          { period: '1/9', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/9',
            title: '막대그래프를 알아볼까요',
            objectiveNote: '막대그래프의 특징 알기',
          },
          { period: '3/9', title: '막대그래프로 나타내 볼까요' },
          { period: '4/9', title: '막대그래프로 자료를 해석해 볼까요' },
          { period: '5~6/9', title: '공학 도구를 활용하여 자료를 수집하고 분석해 볼까요' },
          { period: '7/9', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '8/9', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '9/9', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 6,
        title: '규칙 찾기',
        totalPeriods: 11,
        unitObjectiveSummary:
          '지도 계획 학습목표: 계산식의 배열에서 규칙 찾기(5~6차시), 등호를 사용하여 크기가 같은 두 양의 관계를 식으로 나타내기(7~8차시)',
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/11',
            title: '규칙을 찾아볼까요',
            objectiveNote: '수의 배열에서 규칙 찾기',
          },
          {
            period: '3/11',
            title: '규칙을 찾아 수로 나타내 볼까요',
            objectiveNote: '도형의 배열에서 규칙을 찾아 수로 나타내기',
          },
          {
            period: '4/11',
            title: '규칙을 찾아 식으로 나타내 볼까요',
            objectiveNote: '모양의 배열에서 규칙을 찾아 식으로 나타내기',
          },
          { period: '5/11', title: '계산식에서 규칙을 찾아볼까요(1)' },
          { period: '6/11', title: '계산식에서 규칙을 찾아볼까요(2)' },
          { period: '7/11', title: '등호를 사용하여 식으로 나타내 볼까요(1)' },
          { period: '8/11', title: '등호를 사용하여 식으로 나타내 볼까요(2)' },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
    ],
  },

  // =========================================================================
  // 4학년 2학기 (천재교육 · 한대희)
  // =========================================================================
  {
    gradeTerm: '4-2',
    label: '4학년 2학기',
    publisher: '천재(한대희)',
    curriculumRevision: '2022 개정',
    units: [
      {
        unitId: 1,
        title: '분수의 덧셈과 뺄셈',
        totalPeriods: 10,
        lessons: [
          { period: '1/10', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/10',
            title: '분수의 덧셈을 해 볼까요(1)',
            objectiveNote: '분모가 같은 진분수의 덧셈',
          },
          {
            period: '3/10',
            title: '분수의 덧셈을 해 볼까요(2)',
            objectiveNote: '분모가 같은 대분수의 덧셈',
          },
          {
            period: '4/10',
            title: '분수의 뺄셈을 해 볼까요(1)',
            objectiveNote: '분모가 같은 진분수의 뺄셈',
          },
          {
            period: '5/10',
            title: '분수의 뺄셈을 해 볼까요(2)',
            objectiveNote: '분모가 같은 대분수의 뺄셈',
          },
          {
            period: '6/10',
            title: '분수의 뺄셈을 해 볼까요(3)',
            objectiveNote: '(자연수)-(분수)의 계산',
          },
          {
            period: '7/10',
            title: '분수의 뺄셈을 해 볼까요(4)',
            objectiveNote: '분수 부분끼리 뺄 수 없는(받아내림 있는) 분수의 뺄셈',
          },
          { period: '8/10', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '9/10', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '10/10', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 2,
        title: '삼각형',
        totalPeriods: 10,
        lessons: [
          { period: '1/10', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/10',
            title: '이등변삼각형을 알아볼까요',
            objectiveNote: '변의 길이에 따른 삼각형 분류 및 정의',
          },
          { period: '3/10', title: '이등변삼각형의 성질을 알아볼까요' },
          { period: '4/10', title: '정삼각형을 알아볼까요' },
          { period: '5/10', title: '정삼각형의 성질을 알아볼까요' },
          {
            period: '6/10',
            title: '예각삼각형, 둔각삼각형을 알아볼까요',
            objectiveNote: '각의 크기에 따른 삼각형 분류 및 정의',
          },
          {
            period: '7/10',
            title: '어떤 삼각형인지 알아볼까요',
            objectiveNote: '변의 길이와 각의 크기로 삼각형 파악',
          },
          { period: '8/10', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '9/10', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '10/10', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 3,
        title: '소수의 덧셈과 뺄셈',
        totalPeriods: 14,
        lessons: [
          { period: '1/14', title: '단원 도입', isAuxiliary: true },
          { period: '2~3/14', title: '소수 두 자리 수를 알아볼까요' },
          { period: '4~5/14', title: '소수 세 자리 수를 알아볼까요' },
          { period: '6/14', title: '소수의 크기를 비교해 볼까요' },
          { period: '7/14', title: '소수 사이의 관계를 알아볼까요' },
          { period: '8/14', title: '소수 한 자리 수의 덧셈을 해 볼까요' },
          { period: '9/14', title: '소수 두 자리 수의 덧셈을 해 볼까요' },
          { period: '10/14', title: '소수 한 자리 수의 뺄셈을 해 볼까요' },
          { period: '11/14', title: '소수 두 자리 수의 뺄셈을 해 볼까요' },
          { period: '12/14', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '13/14', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '14/14', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 4,
        title: '사각형',
        totalPeriods: 11,
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/11',
            title: '수직을 알아볼까요',
            objectiveNote: '수직과 수선 이해 및 수선 긋기',
          },
          {
            period: '3/11',
            title: '평행을 알아볼까요',
            objectiveNote: '평행과 평행선 이해 및 평행선 긋기',
          },
          { period: '4/11', title: '평행선 사이의 거리를 알아볼까요' },
          { period: '5/11', title: '사다리꼴을 알아볼까요' },
          { period: '6/11', title: '평행사변형을 알아볼까요' },
          { period: '7/11', title: '마름모를 알아볼까요' },
          {
            period: '8/11',
            title: '여러 가지 사각형을 알아볼까요',
            objectiveNote: '여러 가지 사각형의 성질 비교·이해',
          },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 5,
        title: '자료와 꺾은선그래프',
        totalPeriods: 10,
        lessons: [
          { period: '1/10', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/10',
            title: '꺾은선그래프를 알아볼까요',
            objectiveNote: '구성 요소와 특징 알기',
          },
          { period: '3/10', title: '꺾은선그래프로 나타내 볼까요' },
          { period: '4/10', title: '꺾은선그래프로 자료를 해석해 볼까요' },
          {
            period: '5~6/10',
            title: '누리집에서 자료를 수집하고 분석해 볼까요',
            objectiveNote: '공공 자료 수집 및 꺾은선그래프 해석',
          },
          {
            period: '7/10',
            title: '자료에 알맞은 그래프를 선택해 볼까요',
            objectiveNote: '막대그래프와 꺾은선그래프 중 알맞은 그래프 선택',
          },
          { period: '8/10', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '9/10', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '10/10', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 6,
        title: '다각형',
        totalPeriods: 9,
        lessons: [
          { period: '1/9', title: '단원 도입', isAuxiliary: true },
          { period: '2/9', title: '다각형을 알아볼까요' },
          { period: '3/9', title: '정다각형을 알아볼까요' },
          { period: '4/9', title: '대각선을 알아볼까요' },
          { period: '5~6/9', title: '모양 만들기와 모양 채우기를 해 볼까요' },
          { period: '7/9', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '8/9', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '9/9', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
    ],
  },

  // =========================================================================
  // 5학년 1학기 (천재교육 · 한대희)
  // =========================================================================
  {
    gradeTerm: '5-1',
    label: '5학년 1학기',
    publisher: '천재(한대희)',
    curriculumRevision: '2022 개정',
    units: [
      {
        unitId: 1,
        title: '자연수의 혼합 계산',
        totalPeriods: 9,
        lessons: [
          { period: '1/9', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/9',
            title: '덧셈과 뺄셈이 섞여 있는 식을 계산해 볼까요',
            objectiveNote: '괄호가 없는 식과 있는 식의 계산 순서',
          },
          {
            period: '3/9',
            title: '곱셈과 나눗셈이 섞여 있는 식을 계산해 볼까요',
            objectiveNote: '괄호가 없는 식과 있는 식의 계산 순서',
          },
          {
            period: '4/9',
            title: '덧셈, 뺄셈, 곱셈이 섞여 있는 식을 계산해 볼까요',
            objectiveNote: '괄호가 없는 식과 있는 식의 계산 순서',
          },
          {
            period: '5/9',
            title: '덧셈, 뺄셈, 나눗셈이 섞여 있는 식을 계산해 볼까요',
            objectiveNote: '괄호가 없는 식과 있는 식의 계산 순서',
          },
          {
            period: '6/9',
            title: '덧셈, 뺄셈, 곱셈, 나눗셈이 섞여 있는 식을 계산해 볼까요',
            objectiveNote: '괄호가 없는 식과 있는 식의 계산 순서',
          },
          { period: '7/9', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '8/9', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '9/9', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 2,
        title: '약수와 배수',
        totalPeriods: 11,
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          { period: '2/11', title: '약수를 알아볼까요' },
          { period: '3/11', title: '배수를 알아볼까요' },
          { period: '4/11', title: '약수와 배수의 관계를 알아볼까요' },
          { period: '5/11', title: '공약수와 최대공약수를 알아볼까요' },
          { period: '6/11', title: '최대공약수를 구하는 방법을 알아볼까요' },
          { period: '7/11', title: '공배수와 최소공배수를 알아볼까요' },
          { period: '8/11', title: '최소공배수를 구하는 방법을 알아볼까요' },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 3,
        title: '대응 관계',
        totalPeriods: 8,
        lessons: [
          { period: '1/8', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/8',
            title: '두 양 사이의 관계를 알아볼까요(1)',
            objectiveNote: '곱의 관계인 두 양 사이의 대응 관계 찾기·말하기',
          },
          {
            period: '3/8',
            title: '두 양 사이의 관계를 알아볼까요(2)',
            objectiveNote: '합의 관계인 두 양 사이의 대응 관계 찾기·말하기',
          },
          {
            period: '4/8',
            title: '대응 관계를 식으로 나타내 볼까요(1)',
            objectiveNote: '□, △ 등을 사용하여 대응 관계를 식으로 나타내기',
          },
          {
            period: '5/8',
            title: '대응 관계를 식으로 나타내 볼까요(2)',
            objectiveNote: '기호를 사용하여 식으로 나타내고 문제 해결하기',
          },
          { period: '6/8', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '7/8', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '8/8', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 4,
        title: '약분과 통분',
        totalPeriods: 10,
        lessons: [
          { period: '1/10', title: '단원 도입', isAuxiliary: true },
          { period: '2/10', title: '크기가 같은 분수를 알아볼까요' },
          {
            period: '3/10',
            title: '크기가 같은 분수를 만들어 볼까요',
            objectiveNote: '분수의 성질을 이용하여 만들기',
          },
          {
            period: '4/10',
            title: '약분을 알아볼까요',
            objectiveNote: '약분의 의미와 기약분수로 나타내기',
          },
          { period: '5/10', title: '통분을 알아볼까요' },
          {
            period: '6/10',
            title: '분수의 크기를 비교해 볼까요',
            objectiveNote: '분모가 다른 분수의 크기 비교',
          },
          { period: '7/10', title: '분수와 소수의 크기를 비교해 볼까요' },
          { period: '8/10', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '9/10', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '10/10', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 5,
        title: '분수의 덧셈과 뺄셈',
        totalPeriods: 10,
        lessons: [
          { period: '1/10', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/10',
            title: '분수의 덧셈을 해 볼까요(1)',
            objectiveNote: '받아올림이 없는 분모가 다른 진분수의 덧셈',
          },
          {
            period: '3/10',
            title: '분수의 덧셈을 해 볼까요(2)',
            objectiveNote: '받아올림이 있는 분모가 다른 진분수의 덧셈',
          },
          {
            period: '4/10',
            title: '분수의 덧셈을 해 볼까요(3)',
            objectiveNote: '분모가 다른 대분수의 덧셈',
          },
          {
            period: '5/10',
            title: '분수의 뺄셈을 해 볼까요(1)',
            objectiveNote: '분모가 다른 진분수의 뺄셈',
          },
          {
            period: '6/10',
            title: '분수의 뺄셈을 해 볼까요(2)',
            objectiveNote: '받아내림이 없는 분모가 다른 대분수의 뺄셈',
          },
          {
            period: '7/10',
            title: '분수의 뺄셈을 해 볼까요(3)',
            objectiveNote: '받아내림이 있는 분모가 다른 대분수의 뺄셈',
          },
          { period: '8/10', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '9/10', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '10/10', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 6,
        title: '다각형의 둘레와 넓이',
        totalPeriods: 16,
        lessons: [
          { period: '1/16', title: '단원 도입', isAuxiliary: true },
          { period: '2~3/16', title: '다각형의 둘레를 구해 볼까요' },
          { period: '4/16', title: '1 cm²를 알아볼까요' },
          { period: '5/16', title: '직사각형의 넓이를 구해 볼까요' },
          {
            period: '6/16',
            title: 'cm²보다 더 큰 단위를 알아볼까요',
            objectiveNote: '1 cm²와 1 m², 1 m²와 1 km²의 관계',
          },
          { period: '7~8/16', title: '평행사변형의 넓이를 구해 볼까요' },
          { period: '9~10/16', title: '삼각형의 넓이를 구해 볼까요' },
          { period: '11/16', title: '마름모의 넓이를 구해 볼까요' },
          { period: '12~13/16', title: '사다리꼴의 넓이를 구해 볼까요' },
          { period: '14/16', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '15/16', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '16/16', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
    ],
  },

  // =========================================================================
  // 5학년 2학기 (천재교육 · 한대희)
  // =========================================================================
  {
    gradeTerm: '5-2',
    label: '5학년 2학기',
    publisher: '천재(한대희)',
    curriculumRevision: '2022 개정',
    units: [
      {
        unitId: 1,
        title: '수의 범위와 어림하기',
        totalPeriods: 11,
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          { period: '2/11', title: '이상과 이하를 알아볼까요' },
          { period: '3/11', title: '초과와 미만을 알아볼까요' },
          { period: '4/11', title: '수의 범위를 활용하여 문제를 해결해 볼까요' },
          { period: '5/11', title: '올림을 알아볼까요' },
          { period: '6/11', title: '버림을 알아볼까요' },
          { period: '7/11', title: '반올림을 알아볼까요' },
          { period: '8/11', title: '올림, 버림, 반올림을 활용하여 문제를 해결해 볼까요' },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 2,
        title: '분수의 곱셈',
        totalPeriods: 11,
        unitObjectiveSummary:
          '지도 계획 학습목표: (분수)×(자연수), (자연수)×(분수), (분수)×(분수)의 계산 원리 탐구 및 간단히 계산하기(세부 차시별 진분수·대분수 구분은 지도 계획 원문에 미기재)',
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          { period: '2/11', title: '(분수)×(자연수)를 알아볼까요(1)' },
          { period: '3/11', title: '(분수)×(자연수)를 알아볼까요(2)' },
          { period: '4/11', title: '(자연수)×(분수)를 알아볼까요(1)' },
          { period: '5/11', title: '(자연수)×(분수)를 알아볼까요(2)' },
          { period: '6/11', title: '(분수)×(분수)를 알아볼까요(1)' },
          { period: '7/11', title: '(분수)×(분수)를 알아볼까요(2)' },
          { period: '8/11', title: '(분수)×(분수)를 알아볼까요(3)' },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 3,
        title: '합동과 대칭',
        totalPeriods: 10,
        lessons: [
          { period: '1/10', title: '단원 도입', isAuxiliary: true },
          { period: '2/10', title: '도형의 합동을 알아볼까요' },
          {
            period: '3/10',
            title: '합동인 도형의 성질을 알아볼까요',
            objectiveNote: '대응점, 대응변, 대응각의 성질',
          },
          { period: '4/10', title: '선대칭도형을 알아볼까요' },
          { period: '5/10', title: '선대칭도형의 성질을 알아볼까요' },
          { period: '6/10', title: '점대칭도형을 알아볼까요' },
          { period: '7/10', title: '점대칭도형의 성질을 알아볼까요' },
          { period: '8/10', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '9/10', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '10/10', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 4,
        title: '소수의 곱셈',
        totalPeriods: 11,
        unitObjectiveSummary:
          '지도 계획 학습목표: (소수)×(자연수), (자연수)×(소수), (소수)×(소수)의 어림·계산 원리 탐구 및 곱의 소수점 위치 변화 원리',
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          { period: '2/11', title: '(소수)×(자연수)를 알아볼까요(1)' },
          { period: '3/11', title: '(소수)×(자연수)를 알아볼까요(2)' },
          { period: '4/11', title: '(자연수)×(소수)를 알아볼까요(1)' },
          { period: '5/11', title: '(자연수)×(소수)를 알아볼까요(2)' },
          { period: '6/11', title: '(소수)×(소수)를 알아볼까요(1)' },
          { period: '7/11', title: '(소수)×(소수)를 알아볼까요(2)' },
          {
            period: '8/11',
            title: '곱의 소수점의 위치를 알아볼까요',
            objectiveNote: '곱의 소수점 위치 변화 원리',
          },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 5,
        title: '직육면체',
        totalPeriods: 10,
        lessons: [
          { period: '1/10', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/10',
            title: '직육면체를 알아볼까요',
            objectiveNote: '직육면체 이해와 구성 요소',
          },
          {
            period: '3/10',
            title: '정육면체를 알아볼까요',
            objectiveNote: '정육면체 이해와 구성 요소',
          },
          { period: '4/10', title: '직육면체의 겨냥도를 알아볼까요' },
          { period: '5/10', title: '직육면체의 성질을 알아볼까요' },
          { period: '6/10', title: '정육면체의 전개도를 알아볼까요' },
          { period: '7/10', title: '직육면체의 전개도를 알아볼까요' },
          { period: '8/10', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '9/10', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '10/10', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 6,
        title: '평균과 가능성',
        totalPeriods: 11,
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/11',
            title: '평균을 알아볼까요(1)',
            objectiveNote: '평균의 의미와 필요성 이해',
          },
          {
            period: '3/11',
            title: '평균을 알아볼까요(2)',
            objectiveNote: '여러 가지 방법으로 평균 구하기',
          },
          {
            period: '4/11',
            title: '평균을 이용해 볼까요',
            objectiveNote: '평균을 이용하여 문제 해결하기',
          },
          {
            period: '5/11',
            title: '평균을 해석해 볼까요',
            objectiveNote: '막대그래프에 표시된 평균의 의미 해석',
          },
          { period: '6/11', title: '일이 일어날 가능성을 말로 표현해 볼까요' },
          { period: '7/11', title: '일이 일어날 가능성을 비교해 볼까요' },
          { period: '8/11', title: '일이 일어날 가능성을 수로 표현해 볼까요' },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
    ],
  },

  // =========================================================================
  // 6학년 1학기 (천재교육 · 한대희)
  // =========================================================================
  {
    gradeTerm: '6-1',
    label: '6학년 1학기',
    publisher: '천재(한대희)',
    curriculumRevision: '2022 개정',
    units: [
      {
        unitId: 1,
        title: '분수의 나눗셈',
        totalPeriods: 9,
        unitObjectiveSummary:
          '지도 계획 학습목표: (자연수)÷(자연수)의 몫을 분수로 나타내기(2~3차시), (분수)÷(자연수)의 계산 원리(4~5차시)',
        lessons: [
          { period: '1/9', title: '단원 도입', isAuxiliary: true },
          { period: '2/9', title: '(자연수)÷(자연수)의 몫을 분수로 나타내 볼까요(1)' },
          { period: '3/9', title: '(자연수)÷(자연수)의 몫을 분수로 나타내 볼까요(2)' },
          { period: '4/9', title: '(분수)÷(자연수)를 알아볼까요(1)' },
          { period: '5/9', title: '(분수)÷(자연수)를 알아볼까요(2)' },
          {
            period: '6/9',
            title: '문제를 해결해 볼까요',
            objectiveNote: '분수의 나눗셈 활용 문제 해결',
          },
          { period: '7/9', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '8/9', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '9/9', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 2,
        title: '각기둥과 각뿔',
        totalPeriods: 12,
        unitObjectiveSummary:
          '지도 계획 학습목표: 각기둥과 각뿔의 이해 및 구성 요소·성질 탐구, 각기둥의 전개도 이해 및 그리기',
        lessons: [
          { period: '1/12', title: '단원 도입', isAuxiliary: true },
          { period: '2~3/12', title: '각기둥을 알아볼까요(1)' },
          { period: '4/12', title: '각기둥을 알아볼까요(2)' },
          { period: '5/12', title: '각기둥의 전개도를 알아볼까요(1)' },
          { period: '6/12', title: '각기둥의 전개도를 알아볼까요(2)' },
          { period: '7/12', title: '각뿔을 알아볼까요(1)' },
          { period: '8/12', title: '각뿔을 알아볼까요(2)' },
          { period: '9/12', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10~11/12', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '12/12', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 3,
        title: '소수의 나눗셈',
        totalPeriods: 11,
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/11',
            title: '소수의 나눗셈을 알아볼까요',
            objectiveNote: '자연수의 나눗셈을 이용한 (소수)÷(자연수)',
          },
          {
            period: '3/11',
            title: '(소수)÷(자연수)를 알아볼까요(1)',
            objectiveNote: '각 자리에서 나누어떨어지는 (소수)÷(자연수)',
          },
          {
            period: '4/11',
            title: '(소수)÷(자연수)를 알아볼까요(2)',
            objectiveNote: '각 자리에서 나누어떨어지지 않는 (소수)÷(자연수)',
          },
          {
            period: '5/11',
            title: '(소수)÷(자연수)를 알아볼까요(3)',
            objectiveNote: '몫이 1보다 작은 소수인 (소수)÷(자연수)',
          },
          {
            period: '6/11',
            title: '(소수)÷(자연수)를 알아볼까요(4)',
            objectiveNote: '소수점 아래 0을 내려 계산하는 (소수)÷(자연수)',
          },
          {
            period: '7/11',
            title: '(소수)÷(자연수)를 알아볼까요(5)',
            objectiveNote: '몫의 소수 첫째 자리에 0이 있는 (소수)÷(자연수)',
          },
          { period: '8/11', title: '(자연수)÷(자연수)의 몫을 소수로 나타내 볼까요' },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 4,
        title: '비와 비율',
        totalPeriods: 10,
        unitObjectiveSummary:
          '지도 계획 학습목표: 실생활에서 백분율이 사용되는 경우를 알고 문제 해결하기(6~7차시 통합 제시)',
        lessons: [
          { period: '1/10', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/10',
            title: '비를 알아볼까요',
            objectiveNote: '두 양의 크기 비교, 비의 뜻과 기호',
          },
          {
            period: '3/10',
            title: '비율을 알아볼까요',
            objectiveNote: '비율의 뜻, 분수와 소수로 나타내기',
          },
          { period: '4/10', title: '비와 비율을 활용해 볼까요' },
          {
            period: '5/10',
            title: '백분율을 알아볼까요',
            objectiveNote: '백분율의 뜻, 비율을 백분율로 나타내기',
          },
          { period: '6/10', title: '백분율을 활용해 볼까요(1)' },
          { period: '7/10', title: '백분율을 활용해 볼까요(2)' },
          { period: '8/10', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '9/10', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '10/10', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 5,
        title: '자료와 여러 가지 그래프',
        totalPeriods: 12,
        lessons: [
          { period: '1/12', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/12',
            title: '띠그래프와 원그래프를 알아볼까요',
            objectiveNote: '각 그래프의 특징과 실생활 활용 예',
          },
          { period: '3~4/12', title: '띠그래프와 원그래프로 나타내 볼까요' },
          { period: '5/12', title: '띠그래프와 원그래프로 자료를 해석해 볼까요(1)' },
          { period: '6/12', title: '띠그래프와 원그래프로 자료를 해석해 볼까요(2)' },
          { period: '7/12', title: '여러 가지 그래프를 비교해 볼까요' },
          { period: '8~9/12', title: '자료를 수집하여 알맞은 그래프로 나타내 볼까요' },
          { period: '10/12', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '11/12', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '12/12', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 6,
        title: '직육면체의 겉넓이와 부피',
        totalPeriods: 10,
        lessons: [
          { period: '1/10', title: '단원 도입', isAuxiliary: true },
          {
            period: '2~3/10',
            title: '직육면체의 겉넓이를 구해 볼까요',
            objectiveNote: '직육면체와 정육면체의 겉넓이',
          },
          {
            period: '4/10',
            title: '1 cm³를 알아볼까요',
            objectiveNote: '부피의 표준 단위 1 cm³와 쌓기나무',
          },
          {
            period: '5~6/10',
            title: '직육면체의 부피를 구해 볼까요',
            objectiveNote: '직육면체와 정육면체의 부피',
          },
          {
            period: '7/10',
            title: '1 m³를 알아볼까요',
            objectiveNote: '부피 단위 1 m³와 1 cm³·1 m³의 관계',
          },
          { period: '8/10', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '9/10', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '10/10', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
    ],
  },

  // =========================================================================
  // 6학년 2학기 (천재교육 · 한대희)
  // =========================================================================
  {
    gradeTerm: '6-2',
    label: '6학년 2학기',
    publisher: '천재(한대희)',
    curriculumRevision: '2022 개정',
    units: [
      {
        unitId: 1,
        title: '분수의 나눗셈',
        totalPeriods: 10,
        unitObjectiveSummary:
          '지도 계획 학습목표: 6~7차시는 분수의 나눗셈 활용 문제 해결(통합 제시)',
        lessons: [
          { period: '1/10', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/10',
            title: '(분수)÷(분수)를 알아볼까요(1)',
            objectiveNote: '분모가 같은 (분수)÷(분수)',
          },
          {
            period: '3/10',
            title: '(분수)÷(분수)를 알아볼까요(2)',
            objectiveNote: '분모가 다른 (분수)÷(분수)',
          },
          {
            period: '4/10',
            title: '(분수)÷(분수)를 알아볼까요(3)',
            objectiveNote: '(분수)÷(분수)를 곱셈으로 나타내어 계산하기',
          },
          { period: '5/10', title: '(자연수)÷(분수)를 알아볼까요' },
          { period: '6/10', title: '문제를 해결해 볼까요(1)' },
          { period: '7/10', title: '문제를 해결해 볼까요(2)' },
          { period: '8/10', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '9/10', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '10/10', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 2,
        title: '소수의 나눗셈',
        totalPeriods: 12,
        unitObjectiveSummary:
          '지도 계획 학습목표: 3~5차시 — 자릿수가 같은 (소수)÷(소수), 자릿수가 다른 (소수)÷(소수)의 계산 원리(세부 3차시 배분은 지도 계획 원문에 미기재)',
        lessons: [
          { period: '1/12', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/12',
            title: '소수의 나눗셈을 알아볼까요',
            objectiveNote: '자연수의 나눗셈을 이용한 (소수)÷(소수)',
          },
          { period: '3/12', title: '(소수)÷(소수)를 알아볼까요(1)' },
          { period: '4/12', title: '(소수)÷(소수)를 알아볼까요(2)' },
          { period: '5/12', title: '(소수)÷(소수)를 알아볼까요(3)' },
          { period: '6/12', title: '(자연수)÷(소수)를 알아볼까요' },
          {
            period: '7/12',
            title: '몫의 소수점 위치를 확인해 볼까요',
            objectiveNote: '몫을 어림하여 소수점 위치 확인',
          },
          { period: '8/12', title: '몫을 반올림하여 나타내 볼까요' },
          { period: '9/12', title: '나누어 주고 남는 양을 알아볼까요' },
          { period: '10/12', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '11/12', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '12/12', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 3,
        title: '공간과 입체',
        totalPeriods: 12,
        lessons: [
          { period: '1/12', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/12',
            title: '어느 방향에서 본 모양일까요(1)',
            objectiveNote: '실생활 속 물체 사진을 보고 위치와 방향 파악',
          },
          {
            period: '3/12',
            title: '어느 방향에서 본 모양일까요(2)',
            objectiveNote: '쌓기나무로 쌓은 모양을 위·앞·옆에서 본 모양 알기',
          },
          {
            period: '4/12',
            title: '쌓기나무의 개수를 알아볼까요',
            objectiveNote: '위에서 본 모양에 수 쓰기·층별 모양으로 개수 구하기',
          },
          {
            period: '5/12',
            title: '쌓기나무로 쌓은 모양과 개수를 알아볼까요(1)',
            objectiveNote: '쌓은 모양과 위에서 본 모양으로 개수 알기',
          },
          {
            period: '6/12',
            title: '쌓기나무로 쌓은 모양과 개수를 알아볼까요(2)',
            objectiveNote: '위·앞·옆에서 본 모양으로 쌓은 모양과 개수 알기',
          },
          {
            period: '7/12',
            title: '쌓기나무로 쌓은 모양과 개수를 알아볼까요(3)',
            objectiveNote: '위에서 본 모양에 수를 써서 나타낸 것으로 모양과 개수 알기',
          },
          {
            period: '8/12',
            title: '쌓기나무로 쌓은 모양과 개수를 알아볼까요(4)',
            objectiveNote: '층별로 나타낸 모양으로 쌓은 모양과 개수 알기',
          },
          { period: '9/12', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10~11/12', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '12/12', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 4,
        title: '비례식과 비례배분',
        totalPeriods: 11,
        lessons: [
          { period: '1/11', title: '단원 도입', isAuxiliary: true },
          { period: '2/11', title: '비의 성질을 알아볼까요' },
          { period: '3/11', title: '간단한 자연수의 비로 나타내 볼까요' },
          { period: '4/11', title: '비례식을 알아볼까요' },
          { period: '5/11', title: '비례식의 성질을 알아볼까요' },
          {
            period: '6/11',
            title: '여러 가지 방법으로 문제를 해결해 볼까요',
            objectiveNote: '비례식의 성질을 활용한 문제 해결',
          },
          { period: '7/11', title: '비례배분을 알아볼까요' },
          { period: '8/11', title: '비례배분을 활용해 볼까요' },
          { period: '9/11', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '10/11', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '11/11', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 5,
        title: '원의 넓이',
        totalPeriods: 10,
        lessons: [
          { period: '1/10', title: '단원 도입', isAuxiliary: true },
          { period: '2/10', title: '원주와 지름의 관계를 알아볼까요' },
          {
            period: '3/10',
            title: '원주율을 알아볼까요',
            objectiveNote: '원의 지름에 대한 원주의 비율',
          },
          { period: '4/10', title: '원주와 지름을 구해 볼까요' },
          { period: '5/10', title: '원의 넓이를 어림해 볼까요' },
          { period: '6/10', title: '원의 넓이를 구하는 방법을 알아볼까요' },
          { period: '7/10', title: '여러 가지 도형의 둘레와 넓이를 구해 볼까요' },
          { period: '8/10', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '9/10', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '10/10', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
      {
        unitId: 6,
        title: '원기둥, 원뿔, 구',
        totalPeriods: 9,
        lessons: [
          { period: '1/9', title: '단원 도입', isAuxiliary: true },
          {
            period: '2/9',
            title: '원기둥을 알아볼까요',
            objectiveNote: '원기둥의 구성 요소와 성질',
          },
          { period: '3~4/9', title: '원기둥의 전개도를 알아볼까요' },
          {
            period: '5/9',
            title: '원뿔을 알아볼까요',
            objectiveNote: '원뿔의 구성 요소와 성질',
          },
          {
            period: '6/9',
            title: '구를 알아볼까요',
            objectiveNote: '구의 구성 요소와 성질',
          },
          { period: '7/9', title: '하하! 놀이와 만나요', isAuxiliary: true },
          { period: '8/9', title: '와우! 세상과 만나요', isAuxiliary: true },
          { period: '9/9', title: '됐다! 마무리', isAuxiliary: true },
        ],
      },
    ],
  },
];

/**
 * 블로그·문서 붙여넣기용 교과서 차시표 텍스트 생성
 */
export function buildTextbookLessonsCopyText(
  gradeTerm: string | 'all',
  includeAuxiliary: boolean
): string {
  const targets =
    gradeTerm === 'all'
      ? TEXTBOOK_CURRICULUM_3_TO_6
      : TEXTBOOK_CURRICULUM_3_TO_6.filter(s => s.gradeTerm === gradeTerm);

  const header =
    gradeTerm === 'all'
      ? '[초등 3~6학년 수학 교과서 상세 차시표 — 2022 개정 천재교육(한대희)]'
      : `[초등 ${targets[0]?.label ?? gradeTerm} 수학 교과서 상세 차시표 — 2022 개정 천재교육(한대희)]`;

  const lines: string[] = [header, ''];

  for (const sem of targets) {
    lines.push(`■ ${sem.label} (${sem.gradeTerm})`);
    for (const unit of sem.units) {
      lines.push(`  ${unit.unitId}. ${unit.title} (총 ${unit.totalPeriods}차시)`);
      const visibleLessons = includeAuxiliary
        ? unit.lessons
        : unit.lessons.filter(l => !l.isAuxiliary);
      for (const lesson of visibleLessons) {
        const suffix = lesson.objectiveNote ? ` — ${lesson.objectiveNote}` : '';
        lines.push(`    · [${lesson.period}] ${lesson.title}${suffix}`);
      }
      if (unit.unitObjectiveSummary) {
        lines.push(`    ※ ${unit.unitObjectiveSummary}`);
      }
    }
    lines.push('');
  }

  return lines.join('\n').trim();
}
