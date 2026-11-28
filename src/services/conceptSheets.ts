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
        imageSrc: '/assets/concept/2-2-2/02.png',
        relatedStepIds: ['g2_s1_5_1', 'g2_s1_5_2', 'g2_s1_5_3', 'g2_s2_2_5'],
      },
      {
        id: '2-2-2-08',
        code: '2-2-2-08',
        title: '7단 곱셈구구',
        imageSrc: '/assets/concept/2-2-2/03.png',
        relatedStepIds: ['g2_s1_7_1', 'g2_s1_7_2', 'g2_s1_7_3', 'g2_s2_6_7'],
      },
      {
        id: '2-2-2-10',
        code: '2-2-2-10',
        title: '9단 곱셈구구',
        imageSrc: '/assets/concept/2-2-2/04.png',
        relatedStepIds: ['g2_s1_9_1', 'g2_s1_9_2', 'g2_s1_9_3', 'g2_s2_8_9'],
      },
      {
        id: '2-2-2-14',
        code: '2-2-2-14',
        title: '요상한 치트키 2탄!',
        imageSrc: '/assets/concept/2-2-2/05.png',
        relatedStepIds: ['g2_s2_678', 'g2_s2_789', 'g2_s2_6789'],
      },
      {
        id: '2-2-2-15',
        code: '2-2-2-15',
        title: '미션! 같은 구구단 찾기',
        imageSrc: '/assets/concept/2-2-2/06.png',
        relatedStepIds: ['g2_s2_2345', 'g2_s2_all'],
      },
    ],
  },
};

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
