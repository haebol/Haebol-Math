/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ConceptCardItem {
  id: string;
  code: string;
  title: string;
  imageSrc: string;
  /** TargetAnalysis.id values in this unit that directly relate to this card */
  relatedStepIds: string[];
}

export interface UnitConceptSheetConfig {
  unitKey: string;
  gradeTerm: string;
  unitId: number;
  unitName: string;
  sheetTitle: string;
  cards: ConceptCardItem[];
  /** Reserved for future full-deck link when jm.haebol.com officially launches */
  externalUrl?: string;
}

export const UNIT_CONCEPT_SHEETS: Record<string, UnitConceptSheetConfig> = {
  '3-1-4': {
    unitKey: '3-1-4',
    gradeTerm: '3-1',
    unitId: 4,
    unitName: '곱셈',
    sheetTitle: '개념 1장 — 선생님이 없어도 혼자 풀 수 있어요',
    cards: [
      {
        id: '3-1-4-01',
        code: '3-1-4-01',
        title: '몇십 × 몇',
        imageSrc: '/assets/concept/3-1-4/01.png',
        relatedStepIds: ['unit4_3_1_step01'],
      },
      {
        id: '3-1-4-02',
        code: '3-1-4-02',
        title: '두×한 · 올림 없음',
        imageSrc: '/assets/concept/3-1-4/02.png',
        relatedStepIds: ['unit4_3_1_step02'],
      },
      {
        id: '3-1-4-03',
        code: '3-1-4-03',
        title: '두×한 · 십의 자리 올림',
        imageSrc: '/assets/concept/3-1-4/03.png',
        relatedStepIds: ['unit4_3_1_step03', 'unit4_3_1_step06'],
      },
      {
        id: '3-1-4-04',
        code: '3-1-4-04',
        title: '두×한 · 일의 자리 올림',
        imageSrc: '/assets/concept/3-1-4/04.png',
        relatedStepIds: ['unit4_3_1_step04', 'unit4_3_1_step06'],
      },
      {
        id: '3-1-4-05',
        code: '3-1-4-05',
        title: '두×한 · 올림 여러 번',
        imageSrc: '/assets/concept/3-1-4/05.png',
        relatedStepIds: ['unit4_3_1_step05', 'unit4_3_1_step07', 'unit4_3_1_step08'],
      },
      {
        id: '3-1-4-06',
        code: '3-1-4-06',
        title: '50×4=200! 0이 2개',
        imageSrc: '/assets/concept/3-1-4/06.png',
        relatedStepIds: ['unit4_3_1_step01', 'unit4_3_1_special', 'unit4_3_1_step08'],
      },
    ],
  },
  '3-2-1': {
    unitKey: '3-2-1',
    gradeTerm: '3-2',
    unitId: 1,
    unitName: '곱셈',
    sheetTitle: '개념 1장 — 선생님이 없어도 혼자 풀 수 있어요',
    cards: [
      {
        id: '3-2-1-01',
        code: '3-2-1-01',
        title: '세×한 · 올림 없음',
        imageSrc: '/assets/concept/3-2-1/01.png',
        relatedStepIds: ['unit1_step01', 'unit1_step02'],
      },
      {
        id: '3-2-1-03',
        code: '3-2-1-03',
        title: '세×한 · 십/백의 자리 올림',
        imageSrc: '/assets/concept/3-2-1/02.png',
        relatedStepIds: ['unit1_step03', 'unit1_step10'],
      },
      {
        id: '3-2-1-04',
        code: '3-2-1-04',
        title: '몇십 × 몇십',
        imageSrc: '/assets/concept/3-2-1/03.png',
        relatedStepIds: ['unit1_step04'],
      },
      {
        id: '3-2-1-05',
        code: '3-2-1-05',
        title: '몇십몇 × 몇십',
        imageSrc: '/assets/concept/3-2-1/04.png',
        relatedStepIds: ['unit1_step05', 'unit1_step06'],
      },
      {
        id: '3-2-1-07',
        code: '3-2-1-07',
        title: '두×두 · 올림 없음',
        imageSrc: '/assets/concept/3-2-1/05.png',
        relatedStepIds: ['unit1_step07', 'unit1_step08'],
      },
      {
        id: '3-2-1-09',
        code: '3-2-1-09',
        title: '두×두 · 올림 여러 번',
        imageSrc: '/assets/concept/3-2-1/06.png',
        relatedStepIds: ['unit1_step09', 'unit1_step11', 'unit1_step12'],
      },
    ],
  },
  '3-2-4': {
    unitKey: '3-2-4',
    gradeTerm: '3-2',
    unitId: 4,
    unitName: '분수',
    sheetTitle: '개념 1장 — 선생님이 없어도 혼자 풀 수 있어요',
    cards: [
      {
        id: '3-2-4-01',
        code: '3-2-4-01',
        title: '분수 · 분자 · 분모',
        imageSrc: '/assets/concept/3-2-4/01.png',
        relatedStepIds: ['unit4_step01'],
      },
      {
        id: '3-2-4-04',
        code: '3-2-4-04',
        title: '묶음의 분수',
        imageSrc: '/assets/concept/3-2-4/02.png',
        relatedStepIds: ['unit4_step02'],
      },
      {
        id: '3-2-4-05',
        code: '3-2-4-05',
        title: '분수만큼은? 10의 3/5는?',
        imageSrc: '/assets/concept/3-2-4/03.png',
        relatedStepIds: ['unit4_step03', 'unit4_step04'],
      },
      {
        id: '3-2-4-10',
        code: '3-2-4-10',
        title: '대분수 → 가분수',
        imageSrc: '/assets/concept/3-2-4/04.png',
        relatedStepIds: ['unit4_step06'],
      },
      {
        id: '3-2-4-11',
        code: '3-2-4-11',
        title: '가분수 → 대분수',
        imageSrc: '/assets/concept/3-2-4/05.png',
        relatedStepIds: ['unit4_step07'],
      },
      {
        id: '3-2-4-16',
        code: '3-2-4-16',
        title: '대분수와 수직선',
        imageSrc: '/assets/concept/3-2-4/06.png',
        relatedStepIds: ['unit4_step_numberline'],
      },
    ],
  },
  '2-2-2': {
    unitKey: '2-2-2',
    gradeTerm: '2-2',
    unitId: 2,
    unitName: '곱셈구구',
    sheetTitle: '개념 1장 — 선생님이 없어도 혼자 풀 수 있어요',
    cards: [
      {
        id: '2-2-2-01',
        code: '2-2-2-01',
        title: '더하기 돌려 곱하기!',
        imageSrc: '/assets/concept/2-2-2/01.png',
        relatedStepIds: ['unit_2_2_2_special'],
      },
      {
        id: '2-2-2-06',
        code: '2-2-2-06',
        title: '5단 곱셈구구',
        imageSrc: '/assets/concept/2-2-2/06.png',
        relatedStepIds: ['g2_s1_5_1', 'g2_s1_5_2', 'g2_s1_5_3', 'g2_s2_2_5'],
      },
      {
        id: '2-2-2-08',
        code: '2-2-2-08',
        title: '7단 곱셈구구',
        imageSrc: '/assets/concept/2-2-2/08.png',
        relatedStepIds: ['g2_s1_7_1', 'g2_s1_7_2', 'g2_s1_7_3', 'g2_s2_6_7'],
      },
      {
        id: '2-2-2-10',
        code: '2-2-2-10',
        title: '9단 곱셈구구',
        imageSrc: '/assets/concept/2-2-2/10.png',
        relatedStepIds: ['g2_s1_9_1', 'g2_s1_9_2', 'g2_s1_9_3', 'g2_s2_8_9'],
      },
      {
        id: '2-2-2-14',
        code: '2-2-2-14',
        title: '요상한 치트키 2탄!',
        imageSrc: '/assets/concept/2-2-2/14.png',
        relatedStepIds: ['g2_s2_678', 'g2_s2_789', 'g2_s2_6789'],
      },
      {
        id: '2-2-2-15',
        code: '2-2-2-15',
        title: '미션! 같은 구구단 찾기',
        imageSrc: '/assets/concept/2-2-2/15.png',
        relatedStepIds: ['g2_s2_2345', 'g2_s2_all'],
      },
    ],
  },
};

export function getG2DrillSplitConceptSheet(bundleKey: '2-5' | '6-9'): UnitConceptSheetConfig {
  if (bundleKey === '2-5') {
    return {
      unitKey: '2-2-2-2to5',
      gradeTerm: '2-2',
      unitId: 2,
      unitName: '곱셈구구 (2~5단)',
      sheetTitle: '개념 1장 (2~5단) — 선생님이 없어도 혼자 풀 수 있어요',
      cards: [
        {
          id: '2-2-2-01',
          code: '2-2-2-01',
          title: '더하기 돌려 곱하기!',
          imageSrc: '/assets/concept/2-2-2/01.png',
          relatedStepIds: ['unit_2_2_2_special'],
        },
        {
          id: '2-2-2-02',
          code: '2-2-2-02',
          title: '곱셈 짝꿍 (몇 묶음, 몇 배)',
          imageSrc: '/assets/concept/2-2-2/02.png',
          relatedStepIds: ['unit_2_2_2_special'],
        },
        {
          id: '2-2-2-03',
          code: '2-2-2-03',
          title: '2단 곱셈구구',
          imageSrc: '/assets/concept/2-2-2/03.png',
          relatedStepIds: ['g2_s1_2_1', 'g2_s1_2_2', 'g2_s1_2_3'],
        },
        {
          id: '2-2-2-04',
          code: '2-2-2-04',
          title: '3단 곱셈구구',
          imageSrc: '/assets/concept/2-2-2/04.png',
          relatedStepIds: ['g2_s1_3_1', 'g2_s1_3_2', 'g2_s1_3_3'],
        },
        {
          id: '2-2-2-05',
          code: '2-2-2-05',
          title: '4단 곱셈구구',
          imageSrc: '/assets/concept/2-2-2/05.png',
          relatedStepIds: ['g2_s1_4_1', 'g2_s1_4_2', 'g2_s1_4_3'],
        },
        {
          id: '2-2-2-06',
          code: '2-2-2-06',
          title: '5단 곱셈구구',
          imageSrc: '/assets/concept/2-2-2/06.png',
          relatedStepIds: ['g2_s1_5_1', 'g2_s1_5_2', 'g2_s1_5_3'],
        },
      ],
    };
  }
  return {
    unitKey: '2-2-2-6to9',
    gradeTerm: '2-2',
    unitId: 2,
    unitName: '곱셈구구 (6~9단)',
    sheetTitle: '개념 1장 (6~9단) — 선생님이 없어도 혼자 풀 수 있어요',
    cards: [
      {
        id: '2-2-2-07',
        code: '2-2-2-07',
        title: '6단 곱셈구구',
        imageSrc: '/assets/concept/2-2-2/07.png',
        relatedStepIds: ['g2_s1_6_1', 'g2_s1_6_2', 'g2_s1_6_3'],
      },
      {
        id: '2-2-2-08',
        code: '2-2-2-08',
        title: '7단 곱셈구구',
        imageSrc: '/assets/concept/2-2-2/08.png',
        relatedStepIds: ['g2_s1_7_1', 'g2_s1_7_2', 'g2_s1_7_3'],
      },
      {
        id: '2-2-2-09',
        code: '2-2-2-09',
        title: '8단 곱셈구구',
        imageSrc: '/assets/concept/2-2-2/09.png',
        relatedStepIds: ['g2_s1_8_1', 'g2_s1_8_2', 'g2_s1_8_3'],
      },
      {
        id: '2-2-2-10',
        code: '2-2-2-10',
        title: '9단 곱셈구구',
        imageSrc: '/assets/concept/2-2-2/10.png',
        relatedStepIds: ['g2_s1_9_1', 'g2_s1_9_2', 'g2_s1_9_3'],
      },
      {
        id: '2-2-2-13',
        code: '2-2-2-13',
        title: '요상한 암기 치트키!',
        imageSrc: '/assets/concept/2-2-2/13.png',
        relatedStepIds: ['g2_s2_678', 'g2_s2_789'],
      },
      {
        id: '2-2-2-14',
        code: '2-2-2-14',
        title: '요상한 치트키 2탄!',
        imageSrc: '/assets/concept/2-2-2/14.png',
        relatedStepIds: ['g2_s2_6789'],
      },
    ],
  };
}

export function getUnitConceptSheet(
  gradeTerm: string,
  unitId: number
): UnitConceptSheetConfig | null {
  return UNIT_CONCEPT_SHEETS[`${gradeTerm}-${unitId}`] || null;
}

export function getRelatedConceptCardsForStep(
  gradeTerm: string,
  unitId: number,
  stepId: string
): ConceptCardItem[] {
  const sheet = getUnitConceptSheet(gradeTerm, unitId);
  if (!sheet) return [];
  return sheet.cards.filter(card => card.relatedStepIds.includes(stepId));
}
