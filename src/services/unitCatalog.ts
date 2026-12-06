/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TargetAnalysis } from '../types/math';
import { CURRICULUM_PRESETS } from './curriculum';
import { UNIT1_STEPS } from './unit1Multiplication';
import { UNIT3_CHAPTERS } from './unit3Circle';
import { UNIT4_STEPS } from './unit4Fraction';
import { UNIT5_STEPS } from './unit5CapacityWeight';
import { UNIT6_STEPS } from './unit6Graph';
import { UNIT1_3_1_STEPS } from './unit1AdditionSubtraction';
import { UNIT2_3_1_STEPS } from './unit2PlaneFigures';
import { UNIT3_3_1_STEPS } from './unit3Division';
import { UNIT4_3_1_STEPS } from './unit4Multiplication3_1';
import { UNIT5_3_1_STEPS } from './unit5LengthTime3_1';
import { UNIT6_3_1_STEPS } from './unit6FractionDecimal3_1';
import { UNIT_1_1_3_STEPS } from './unit1_1_3_AdditionSubtraction';
import { UNIT_1_2_2_STEPS } from './unit1_2_2_AdditionSubtraction';
import { UNIT_1_2_4_STEPS } from './unit1_2_4_AdditionSubtraction';
import { UNIT_1_2_5_STEPS } from './unit1_2_5_Clock';
import { UNIT_1_2_6_STEPS } from './unit1_2_6_AdditionSubtraction3';
import { UNIT_2_1_3_STEPS } from './unit2_1_3_AdditionSubtraction';
import { UNIT_2_1_4_STEPS } from './unit2_1_4_LengthCm';
import { UNIT_2_1_6_STEPS } from './unit2_1_6_Multiplication';
import { UNIT_2_2_3_STEPS } from './unit2_2_3_LengthMCm';
import { UNIT_2_2_4_STEPS } from './unit2_2_4_Time';
import { UNIT_4_1_2_STEPS } from './unit2_4_1_Angle';
import { UNIT_4_1_3_STEPS } from './unit3_4_1_MulDiv';
import { UNIT1_4_2_STEPS } from './unit1FractionAddSub4_2';
import { UNIT3_4_2_STEPS } from './unit3DecimalAddSub4_2';
import { UNIT_5_1_1_STEPS } from './unit1_5_1_MixedCalc';
import { UNIT_5_1_2_STEPS } from './unit2_5_1_DivisorsMultiples';
import { UNIT_5_1_4_STEPS } from './unit4_5_1_FractionSimplifyCommon';
import { UNIT_5_1_5_STEPS } from './unit5_5_1_FractionAddSub';
import { UNIT_5_1_6_STEPS } from './unit6_5_1_PolygonArea';
import { UNIT_5_2_1_STEPS } from './unit1_5_2_RangeRounding';
import { UNIT_5_2_2_STEPS } from './unit2_5_2_FractionMul';
import { UNIT_5_2_4_STEPS } from './unit4_5_2_DecimalMul';
import { UNIT_6_1_1_STEPS } from './unit1_6_1_FractionDivNat';
import { UNIT_6_1_3_STEPS } from './unit3_6_1_DecimalDivNat';
import { UNIT_6_1_6_STEPS } from './unit6_6_1_CuboidVolumeArea';
import { UNIT_6_2_1_STEPS } from './unit1_6_2_FractionDivFrac';
import { UNIT_6_2_2_STEPS } from './unit2_6_2_DecimalDivDec';
import { UNIT_6_2_5_STEPS } from './unit5_6_2_CircleArea';
import {
  UNIT_1_1_1_STEPS,
  UNIT_1_1_4_STEPS,
  UNIT_1_1_5_STEPS,
  UNIT_1_2_1_STEPS,
  UNIT_2_1_1_STEPS,
  UNIT_2_2_1_STEPS,
  UNIT_4_1_1_STEPS,
} from './unitsNumMeasure_1_4';
import {
  UNIT_1_1_2_STEPS,
  UNIT_1_2_3_STEPS,
  UNIT_2_1_2_STEPS,
  UNIT_4_1_4_STEPS,
  UNIT_4_2_2_STEPS,
  UNIT_4_2_4_STEPS,
  UNIT_4_2_6_STEPS,
} from './unitsGeo_1_4';
import {
  UNIT_5_2_3_STEPS,
  UNIT_5_2_5_STEPS,
  UNIT_6_1_2_STEPS,
  UNIT_6_2_3_STEPS,
  UNIT_6_2_6_STEPS,
} from './unitsGeo_5_6';
import {
  UNIT_2_1_5_STEPS,
  UNIT_2_2_5_STEPS,
  UNIT_2_2_6_STEPS,
  UNIT_4_1_5_STEPS,
  UNIT_4_1_6_STEPS,
  UNIT_4_2_5_STEPS,
} from './unitsDataPattern_2_4';
import {
  UNIT_5_1_3_STEPS,
  UNIT_5_2_6_STEPS,
  UNIT_6_1_4_STEPS,
  UNIT_6_1_5_STEPS,
  UNIT_6_2_4_STEPS,
} from './unitsDataRatio_5_6';
import { CUMULATIVE_DAN_PRESETS, getGrade2TargetPreset } from './multiplicationGrade2';
import { SPECIAL_TARGETS } from './specialSteps';

export interface QuickUnitConfig {
  id: number;
  shortName: string;
  fullName: string;
  steps: TargetAnalysis[];
}

/**
 * Inserts a unit's [특화] worksheet right before the first [종합] worksheet,
 * keeping every existing step ID intact while placing [특화] immediately before [종합].
 */
function withSpecialBeforeComprehensive(
  steps: TargetAnalysis[],
  special: TargetAnalysis
): TargetAnalysis[] {
  if (steps.some(s => s.id === special.id)) return steps;
  const compIdx = steps.findIndex(s => s.title.includes('[종합]'));
  const insertAt = compIdx >= 0 ? compIdx : steps.length;
  return [...steps.slice(0, insertAt), special, ...steps.slice(insertAt)];
}

export const GRADE_TERM_TABS = [
  { id: '1-1', top: '1학년', sub: '1학기' },
  { id: '1-2', top: '1학년', sub: '2학기' },
  { id: '2-1', top: '2학년', sub: '1학기' },
  { id: '2-2', top: '2학년', sub: '2학기' },
  { id: '3-1', top: '3학년', sub: '1학기' },
  { id: '3-2', top: '3학년', sub: '2학기' },
  { id: '4-1', top: '4학년', sub: '1학기' },
  { id: '4-2', top: '4학년', sub: '2학기' },
  { id: '5-1', top: '5학년', sub: '1학기' },
  { id: '5-2', top: '5학년', sub: '2학기' },
  { id: '6-1', top: '6학년', sub: '1학기' },
  { id: '6-2', top: '6학년', sub: '2학기' },
] as const;

export const ALL_GRADE_TERM_TABS = [
  { id: '1-1', label: '1학년 1학기', enabled: true },
  { id: '1-2', label: '1학년 2학기', enabled: true },
  { id: '2-1', label: '2학년 1학기', enabled: true },
  { id: '2-2', label: '2학년 2학기', enabled: true },
  { id: '3-1', label: '3학년 1학기', enabled: true },
  { id: '3-2', label: '3학년 2학기', enabled: true },
  { id: '4-1', label: '4학년 1학기', enabled: true },
  { id: '4-2', label: '4학년 2학기', enabled: true },
  { id: '5-1', label: '5학년 1학기', enabled: true },
  { id: '5-2', label: '5학년 2학기', enabled: true },
  { id: '6-1', label: '6학년 1학기', enabled: true },
  { id: '6-2', label: '6학년 2학기', enabled: true },
] as const;

export function getGrade2StepsForMode(mode: 'cumulative' | 'drill'): TargetAnalysis[] {
  if (mode === 'drill') {
    const singleDan: TargetAnalysis[] = [2, 3, 4, 5, 6, 7, 8, 9].flatMap(dan => [
      getGrade2TargetPreset(`g2_s1_${dan}_1`),
      getGrade2TargetPreset(`g2_s1_${dan}_2`),
      getGrade2TargetPreset(`g2_s1_${dan}_3`),
    ]);
    return [...singleDan, SPECIAL_TARGETS.unit_2_2_2_special];
  }
  const cumulative: TargetAnalysis[] = CUMULATIVE_DAN_PRESETS.map(p =>
    getGrade2TargetPreset(p.id)
  );
  return withSpecialBeforeComprehensive(cumulative, SPECIAL_TARGETS.unit_2_2_2_special);
}

export function getGrade2AllSteps(): TargetAnalysis[] {
  const singleDan: TargetAnalysis[] = [2, 3, 4, 5, 6, 7, 8, 9].flatMap(dan => [
    getGrade2TargetPreset(`g2_s1_${dan}_1`),
    getGrade2TargetPreset(`g2_s1_${dan}_2`),
    getGrade2TargetPreset(`g2_s1_${dan}_3`),
  ]);
  const cumulative: TargetAnalysis[] = CUMULATIVE_DAN_PRESETS.map(p =>
    getGrade2TargetPreset(p.id)
  );
  const cumulativeWithSpecial = withSpecialBeforeComprehensive(
    cumulative,
    SPECIAL_TARGETS.unit_2_2_2_special
  );
  return [...singleDan, ...cumulativeWithSpecial];
}

export function getUnitsForGrade(
  gradeTerm: string,
  mode?: 'cumulative' | 'drill'
): QuickUnitConfig[] {
  switch (gradeTerm) {
    case '1-1':
      return [
        {
          id: 1,
          shortName: '1. 9까지의 수',
          fullName: '1단원. 9까지의 수',
          steps: withSpecialBeforeComprehensive(
            UNIT_1_1_1_STEPS,
            SPECIAL_TARGETS.unit_1_1_1_special
          ),
        },
        {
          id: 2,
          shortName: '2. 여러 가지 모양',
          fullName: '2단원. 여러 가지 모양',
          steps: withSpecialBeforeComprehensive(
            UNIT_1_1_2_STEPS,
            SPECIAL_TARGETS.unit_1_1_2_special
          ),
        },
        {
          id: 3,
          shortName: '3. 덧셈과 뺄셈',
          fullName: '3단원. 덧셈과 뺄셈',
          steps: withSpecialBeforeComprehensive(
            UNIT_1_1_3_STEPS,
            SPECIAL_TARGETS.unit_1_1_3_special
          ),
        },
        {
          id: 4,
          shortName: '4. 비교하기',
          fullName: '4단원. 비교하기',
          steps: withSpecialBeforeComprehensive(
            UNIT_1_1_4_STEPS,
            SPECIAL_TARGETS.unit_1_1_4_special
          ),
        },
        {
          id: 5,
          shortName: '5. 50까지의 수',
          fullName: '5단원. 50까지의 수',
          steps: withSpecialBeforeComprehensive(
            UNIT_1_1_5_STEPS,
            SPECIAL_TARGETS.unit_1_1_5_special
          ),
        },
      ];
    case '1-2':
      return [
        {
          id: 1,
          shortName: '1. 100까지의 수',
          fullName: '1단원. 100까지의 수',
          steps: withSpecialBeforeComprehensive(
            UNIT_1_2_1_STEPS,
            SPECIAL_TARGETS.unit_1_2_1_special
          ),
        },
        {
          id: 2,
          shortName: '2. 덧셈과 뺄셈(1)',
          fullName: '2단원. 덧셈과 뺄셈(1)',
          steps: withSpecialBeforeComprehensive(
            UNIT_1_2_2_STEPS,
            SPECIAL_TARGETS.unit_1_2_2_special
          ),
        },
        {
          id: 3,
          shortName: '3. 여러 가지 모양',
          fullName: '3단원. 여러 가지 모양',
          steps: withSpecialBeforeComprehensive(
            UNIT_1_2_3_STEPS,
            SPECIAL_TARGETS.unit_1_2_3_special
          ),
        },
        {
          id: 4,
          shortName: '4. 덧셈과 뺄셈(2)',
          fullName: '4단원. 덧셈과 뺄셈(2)',
          steps: withSpecialBeforeComprehensive(
            UNIT_1_2_4_STEPS,
            SPECIAL_TARGETS.unit_1_2_4_special
          ),
        },
        {
          id: 5,
          shortName: '5. 시계 보기',
          fullName: '5단원. 시계 보기와 규칙 찾기',
          steps: withSpecialBeforeComprehensive(
            UNIT_1_2_5_STEPS,
            SPECIAL_TARGETS.unit_1_2_5_special
          ),
        },
        {
          id: 6,
          shortName: '6. 덧셈과 뺄셈(3)',
          fullName: '6단원. 덧셈과 뺄셈(3)',
          steps: withSpecialBeforeComprehensive(
            UNIT_1_2_6_STEPS,
            SPECIAL_TARGETS.unit_1_2_6_special
          ),
        },
      ];
    case '2-1':
      return [
        {
          id: 1,
          shortName: '1. 세 자리 수',
          fullName: '1단원. 세 자리 수',
          steps: withSpecialBeforeComprehensive(
            UNIT_2_1_1_STEPS,
            SPECIAL_TARGETS.unit_2_1_1_special
          ),
        },
        {
          id: 2,
          shortName: '2. 여러 가지 도형',
          fullName: '2단원. 여러 가지 도형',
          steps: withSpecialBeforeComprehensive(
            UNIT_2_1_2_STEPS,
            SPECIAL_TARGETS.unit_2_1_2_special
          ),
        },
        {
          id: 3,
          shortName: '3. 덧셈과 뺄셈',
          fullName: '3단원. 덧셈과 뺄셈',
          steps: withSpecialBeforeComprehensive(
            UNIT_2_1_3_STEPS,
            SPECIAL_TARGETS.unit_2_1_3_special
          ),
        },
        {
          id: 4,
          shortName: '4. 길이 재기',
          fullName: '4단원. 길이 재기',
          steps: withSpecialBeforeComprehensive(
            UNIT_2_1_4_STEPS,
            SPECIAL_TARGETS.unit_2_1_4_special
          ),
        },
        {
          id: 5,
          shortName: '5. 분류하기',
          fullName: '5단원. 분류하기',
          steps: withSpecialBeforeComprehensive(
            UNIT_2_1_5_STEPS,
            SPECIAL_TARGETS.unit_2_1_5_special
          ),
        },
        {
          id: 6,
          shortName: '6. 곱셈',
          fullName: '6단원. 곱셈',
          steps: withSpecialBeforeComprehensive(
            UNIT_2_1_6_STEPS,
            SPECIAL_TARGETS.unit_2_1_6_special
          ),
        },
      ];
    case '2-2':
      return [
        {
          id: 1,
          shortName: '1. 네 자리 수',
          fullName: '1단원. 네 자리 수',
          steps: withSpecialBeforeComprehensive(
            UNIT_2_2_1_STEPS,
            SPECIAL_TARGETS.unit_2_2_1_special
          ),
        },
        {
          id: 2,
          shortName: '2. 곱셈구구',
          fullName: '2단원. 곱셈구구',
          steps: mode ? getGrade2StepsForMode(mode) : getGrade2AllSteps(),
        },
        {
          id: 3,
          shortName: '3. 길이 재기',
          fullName: '3단원. 길이 재기',
          steps: withSpecialBeforeComprehensive(
            UNIT_2_2_3_STEPS,
            SPECIAL_TARGETS.unit_2_2_3_special
          ),
        },
        {
          id: 4,
          shortName: '4. 시각과 시간',
          fullName: '4단원. 시각과 시간',
          steps: withSpecialBeforeComprehensive(
            UNIT_2_2_4_STEPS,
            SPECIAL_TARGETS.unit_2_2_4_special
          ),
        },
        {
          id: 5,
          shortName: '5. 표와 그래프',
          fullName: '5단원. 표와 그래프',
          steps: withSpecialBeforeComprehensive(
            UNIT_2_2_5_STEPS,
            SPECIAL_TARGETS.unit_2_2_5_special
          ),
        },
        {
          id: 6,
          shortName: '6. 규칙 찾기',
          fullName: '6단원. 규칙 찾기',
          steps: withSpecialBeforeComprehensive(
            UNIT_2_2_6_STEPS,
            SPECIAL_TARGETS.unit_2_2_6_special
          ),
        },
      ];
    case '3-1':
      return [
        {
          id: 1,
          shortName: '1. 덧셈과 뺄셈',
          fullName: '1단원. 덧셈과 뺄셈',
          steps: withSpecialBeforeComprehensive(
            UNIT1_3_1_STEPS,
            SPECIAL_TARGETS.unit1_3_1_special
          ),
        },
        {
          id: 2,
          shortName: '2. 평면도형',
          fullName: '2단원. 평면도형',
          steps: withSpecialBeforeComprehensive(
            UNIT2_3_1_STEPS,
            SPECIAL_TARGETS.unit2_3_1_special
          ),
        },
        {
          id: 3,
          shortName: '3. 나눗셈',
          fullName: '3단원. 나눗셈',
          steps: withSpecialBeforeComprehensive(
            UNIT3_3_1_STEPS,
            SPECIAL_TARGETS.unit3_3_1_special
          ),
        },
        {
          id: 4,
          shortName: '4. 곱셈',
          fullName: '4단원. 곱셈',
          steps: withSpecialBeforeComprehensive(
            UNIT4_3_1_STEPS,
            SPECIAL_TARGETS.unit4_3_1_special
          ),
        },
        {
          id: 5,
          shortName: '5. 길이와 시간',
          fullName: '5단원. 길이와 시간',
          steps: withSpecialBeforeComprehensive(
            UNIT5_3_1_STEPS,
            SPECIAL_TARGETS.unit5_3_1_special
          ),
        },
        {
          id: 6,
          shortName: '6. 분수와 소수',
          fullName: '6단원. 분수와 소수',
          steps: withSpecialBeforeComprehensive(
            UNIT6_3_1_STEPS,
            SPECIAL_TARGETS.unit6_3_1_special
          ),
        },
      ];
    case '4-1':
      return [
        {
          id: 1,
          shortName: '1. 큰 수',
          fullName: '1단원. 큰 수',
          steps: withSpecialBeforeComprehensive(
            UNIT_4_1_1_STEPS,
            SPECIAL_TARGETS.unit_4_1_1_special
          ),
        },
        {
          id: 2,
          shortName: '2. 각도',
          fullName: '2단원. 각도',
          steps: withSpecialBeforeComprehensive(
            UNIT_4_1_2_STEPS,
            SPECIAL_TARGETS.unit_4_1_2_special
          ),
        },
        {
          id: 3,
          shortName: '3. 곱셈과 나눗셈',
          fullName: '3단원. 곱셈과 나눗셈',
          steps: withSpecialBeforeComprehensive(
            UNIT_4_1_3_STEPS,
            SPECIAL_TARGETS.unit_4_1_3_special
          ),
        },
        {
          id: 4,
          shortName: '4. 평면도형의 이동',
          fullName: '4단원. 평면도형의 이동',
          steps: withSpecialBeforeComprehensive(
            UNIT_4_1_4_STEPS,
            SPECIAL_TARGETS.unit_4_1_4_special
          ),
        },
        {
          id: 5,
          shortName: '5. 막대그래프',
          fullName: '5단원. 막대그래프',
          steps: withSpecialBeforeComprehensive(
            UNIT_4_1_5_STEPS,
            SPECIAL_TARGETS.unit_4_1_5_special
          ),
        },
        {
          id: 6,
          shortName: '6. 규칙 찾기',
          fullName: '6단원. 규칙 찾기',
          steps: withSpecialBeforeComprehensive(
            UNIT_4_1_6_STEPS,
            SPECIAL_TARGETS.unit_4_1_6_special
          ),
        },
      ];
    case '4-2':
      return [
        {
          id: 1,
          shortName: '1. 분수의 덧셈과 뺄셈',
          fullName: '1단원. 분수의 덧셈과 뺄셈',
          steps: withSpecialBeforeComprehensive(
            UNIT1_4_2_STEPS,
            SPECIAL_TARGETS.unit1_4_2_special
          ),
        },
        {
          id: 2,
          shortName: '2. 삼각형',
          fullName: '2단원. 삼각형',
          steps: withSpecialBeforeComprehensive(
            UNIT_4_2_2_STEPS,
            SPECIAL_TARGETS.unit_4_2_2_special
          ),
        },
        {
          id: 3,
          shortName: '3. 소수의 덧셈과 뺄셈',
          fullName: '3단원. 소수의 덧셈과 뺄셈',
          steps: withSpecialBeforeComprehensive(
            UNIT3_4_2_STEPS,
            SPECIAL_TARGETS.unit3_4_2_special
          ),
        },
        {
          id: 4,
          shortName: '4. 사각형',
          fullName: '4단원. 사각형',
          steps: withSpecialBeforeComprehensive(
            UNIT_4_2_4_STEPS,
            SPECIAL_TARGETS.unit_4_2_4_special
          ),
        },
        {
          id: 5,
          shortName: '5. 꺾은선그래프',
          fullName: '5단원. 꺾은선그래프',
          steps: withSpecialBeforeComprehensive(
            UNIT_4_2_5_STEPS,
            SPECIAL_TARGETS.unit_4_2_5_special
          ),
        },
        {
          id: 6,
          shortName: '6. 다각형',
          fullName: '6단원. 다각형',
          steps: withSpecialBeforeComprehensive(
            UNIT_4_2_6_STEPS,
            SPECIAL_TARGETS.unit_4_2_6_special
          ),
        },
      ];
    case '5-1':
      return [
        {
          id: 1,
          shortName: '1. 자연수의 혼합 계산',
          fullName: '1단원. 자연수의 혼합 계산',
          steps: withSpecialBeforeComprehensive(
            UNIT_5_1_1_STEPS,
            SPECIAL_TARGETS.unit_5_1_1_special
          ),
        },
        {
          id: 2,
          shortName: '2. 약수와 배수',
          fullName: '2단원. 약수와 배수',
          steps: withSpecialBeforeComprehensive(
            UNIT_5_1_2_STEPS,
            SPECIAL_TARGETS.unit_5_1_2_special
          ),
        },
        {
          id: 3,
          shortName: '3. 규칙과 대응',
          fullName: '3단원. 규칙과 대응',
          steps: withSpecialBeforeComprehensive(
            UNIT_5_1_3_STEPS,
            SPECIAL_TARGETS.unit_5_1_3_special
          ),
        },
        {
          id: 4,
          shortName: '4. 약분과 통분',
          fullName: '4단원. 약분과 통분',
          steps: withSpecialBeforeComprehensive(
            UNIT_5_1_4_STEPS,
            SPECIAL_TARGETS.unit_5_1_4_special
          ),
        },
        {
          id: 5,
          shortName: '5. 분수의 덧셈과 뺄셈',
          fullName: '5단원. 분수의 덧셈과 뺄셈',
          steps: withSpecialBeforeComprehensive(
            UNIT_5_1_5_STEPS,
            SPECIAL_TARGETS.unit_5_1_5_special
          ),
        },
        {
          id: 6,
          shortName: '6. 다각형의 둘레와 넓이',
          fullName: '6단원. 다각형의 둘레와 넓이',
          steps: withSpecialBeforeComprehensive(
            UNIT_5_1_6_STEPS,
            SPECIAL_TARGETS.unit_5_1_6_special
          ),
        },
      ];
    case '5-2':
      return [
        {
          id: 1,
          shortName: '1. 수의 범위와 어림하기',
          fullName: '1단원. 수의 범위와 어림하기',
          steps: withSpecialBeforeComprehensive(
            UNIT_5_2_1_STEPS,
            SPECIAL_TARGETS.unit_5_2_1_special
          ),
        },
        {
          id: 2,
          shortName: '2. 분수의 곱셈',
          fullName: '2단원. 분수의 곱셈',
          steps: withSpecialBeforeComprehensive(
            UNIT_5_2_2_STEPS,
            SPECIAL_TARGETS.unit_5_2_2_special
          ),
        },
        {
          id: 3,
          shortName: '3. 합동과 대칭',
          fullName: '3단원. 합동과 대칭',
          steps: withSpecialBeforeComprehensive(
            UNIT_5_2_3_STEPS,
            SPECIAL_TARGETS.unit_5_2_3_special
          ),
        },
        {
          id: 4,
          shortName: '4. 소수의 곱셈',
          fullName: '4단원. 소수의 곱셈',
          steps: withSpecialBeforeComprehensive(
            UNIT_5_2_4_STEPS,
            SPECIAL_TARGETS.unit_5_2_4_special
          ),
        },
        {
          id: 5,
          shortName: '5. 직육면체',
          fullName: '5단원. 직육면체',
          steps: withSpecialBeforeComprehensive(
            UNIT_5_2_5_STEPS,
            SPECIAL_TARGETS.unit_5_2_5_special
          ),
        },
        {
          id: 6,
          shortName: '6. 평균과 가능성',
          fullName: '6단원. 평균과 가능성',
          steps: withSpecialBeforeComprehensive(
            UNIT_5_2_6_STEPS,
            SPECIAL_TARGETS.unit_5_2_6_special
          ),
        },
      ];
    case '6-1':
      return [
        {
          id: 1,
          shortName: '1. 분수의 나눗셈',
          fullName: '1단원. 분수의 나눗셈 — (분수)÷(자연수)',
          steps: withSpecialBeforeComprehensive(
            UNIT_6_1_1_STEPS,
            SPECIAL_TARGETS.unit_6_1_1_special
          ),
        },
        {
          id: 2,
          shortName: '2. 각기둥과 각뿔',
          fullName: '2단원. 각기둥과 각뿔',
          steps: withSpecialBeforeComprehensive(
            UNIT_6_1_2_STEPS,
            SPECIAL_TARGETS.unit_6_1_2_special
          ),
        },
        {
          id: 3,
          shortName: '3. 소수의 나눗셈',
          fullName: '3단원. 소수의 나눗셈 — (소수)÷(자연수)',
          steps: withSpecialBeforeComprehensive(
            UNIT_6_1_3_STEPS,
            SPECIAL_TARGETS.unit_6_1_3_special
          ),
        },
        {
          id: 4,
          shortName: '4. 비와 비율',
          fullName: '4단원. 비와 비율',
          steps: withSpecialBeforeComprehensive(
            UNIT_6_1_4_STEPS,
            SPECIAL_TARGETS.unit_6_1_4_special
          ),
        },
        {
          id: 5,
          shortName: '5. 여러 가지 그래프',
          fullName: '5단원. 여러 가지 그래프',
          steps: withSpecialBeforeComprehensive(
            UNIT_6_1_5_STEPS,
            SPECIAL_TARGETS.unit_6_1_5_special
          ),
        },
        {
          id: 6,
          shortName: '6. 직육면체의 부피와 겉넓이',
          fullName: '6단원. 직육면체의 부피와 겉넓이',
          steps: withSpecialBeforeComprehensive(
            UNIT_6_1_6_STEPS,
            SPECIAL_TARGETS.unit_6_1_6_special
          ),
        },
      ];
    case '6-2':
      return [
        {
          id: 1,
          shortName: '1. 분수의 나눗셈',
          fullName: '1단원. 분수의 나눗셈 — (분수)÷(분수)',
          steps: withSpecialBeforeComprehensive(
            UNIT_6_2_1_STEPS,
            SPECIAL_TARGETS.unit_6_2_1_special
          ),
        },
        {
          id: 2,
          shortName: '2. 소수의 나눗셈',
          fullName: '2단원. 소수의 나눗셈 — (소수)÷(소수)',
          steps: withSpecialBeforeComprehensive(
            UNIT_6_2_2_STEPS,
            SPECIAL_TARGETS.unit_6_2_2_special
          ),
        },
        {
          id: 3,
          shortName: '3. 공간과 입체',
          fullName: '3단원. 공간과 입체',
          steps: withSpecialBeforeComprehensive(
            UNIT_6_2_3_STEPS,
            SPECIAL_TARGETS.unit_6_2_3_special
          ),
        },
        {
          id: 4,
          shortName: '4. 비례식과 비례배분',
          fullName: '4단원. 비례식과 비례배분',
          steps: withSpecialBeforeComprehensive(
            UNIT_6_2_4_STEPS,
            SPECIAL_TARGETS.unit_6_2_4_special
          ),
        },
        {
          id: 5,
          shortName: '5. 원의 넓이',
          fullName: '5단원. 원의 넓이',
          steps: withSpecialBeforeComprehensive(
            UNIT_6_2_5_STEPS,
            SPECIAL_TARGETS.unit_6_2_5_special
          ),
        },
        {
          id: 6,
          shortName: '6. 원기둥, 원뿔, 구',
          fullName: '6단원. 원기둥, 원뿔, 구',
          steps: withSpecialBeforeComprehensive(
            UNIT_6_2_6_STEPS,
            SPECIAL_TARGETS.unit_6_2_6_special
          ),
        },
      ];
    case '3-2':
    default:
      return [
        {
          id: 1,
          shortName: '1. 곱셈',
          fullName: '1단원. 곱셈',
          steps: withSpecialBeforeComprehensive(
            UNIT1_STEPS,
            SPECIAL_TARGETS.unit1_special
          ),
        },
        {
          id: 2,
          shortName: '2. 나눗셈',
          fullName: '2단원. 나눗셈',
          steps: withSpecialBeforeComprehensive(
            CURRICULUM_PRESETS,
            SPECIAL_TARGETS.div_special
          ),
        },
        {
          id: 3,
          shortName: '3. 원',
          fullName: '3단원. 원',
          steps: withSpecialBeforeComprehensive(
            UNIT3_CHAPTERS,
            SPECIAL_TARGETS.unit3_special
          ),
        },
        { id: 4, shortName: '4. 분수', fullName: '4단원. 분수', steps: UNIT4_STEPS },
        {
          id: 5,
          shortName: '5. 들이와 무게',
          fullName: '5단원. 들이와 무게',
          steps: withSpecialBeforeComprehensive(
            UNIT5_STEPS,
            SPECIAL_TARGETS.unit5_special
          ),
        },
        {
          id: 6,
          shortName: '6. 그림그래프',
          fullName: '6단원. 그림그래프',
          steps: withSpecialBeforeComprehensive(
            UNIT6_STEPS,
            SPECIAL_TARGETS.unit6_special
          ),
        },
      ];
  }
}

export function findUnitForTarget(
  gradeTerm: string,
  targetId: string,
  mode?: 'cumulative' | 'drill'
): QuickUnitConfig {
  const units = getUnitsForGrade(gradeTerm, mode);
  return units.find(u => u.steps.some(s => s.id === targetId)) || units[0];
}

export function findStepByGradeAndId(gradeTerm: string, targetId: string): TargetAnalysis | null {
  const units = getUnitsForGrade(gradeTerm);
  for (const unit of units) {
    const found = unit.steps.find(s => s.id === targetId);
    if (found) return found;
  }
  return null;
}

export function findUnitMetaByTargetId(
  targetId: string
): { gradeTerm: string; unit: QuickUnitConfig } | null {
  for (const tab of GRADE_TERM_TABS) {
    const units = getUnitsForGrade(tab.id);
    const matched = units.find(u => u.steps.some(s => s.id === targetId));
    if (matched) return { gradeTerm: tab.id, unit: matched };
  }
  return null;
}
