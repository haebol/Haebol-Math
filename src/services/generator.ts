/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, DivisionStep, ProblemStage } from '../types/math';
import { generateUnit1Problems } from './unit1Multiplication';
import { generateUnit3Problems } from './unit3Circle';
import { generateUnit4Problems, generateNumberLineProblems } from './unit4Fraction';
import { generateUnit5Problems } from './unit5CapacityWeight';
import { generateUnit6Problems } from './unit6Graph';
import { generateUnit1AdditionSubtractionProblems } from './unit1AdditionSubtraction';
import { generateUnit2PlaneFiguresProblems } from './unit2PlaneFigures';
import { generateUnit3DivisionProblems } from './unit3Division';
import { generateUnit4MultiplicationProblems } from './unit4Multiplication3_1';
import { generateUnit5LengthTimeProblems } from './unit5LengthTime3_1';
import { generateUnit6FractionDecimalProblems } from './unit6FractionDecimal3_1';
import { generateUnit_1_1_3_Problems } from './unit1_1_3_AdditionSubtraction';
import { generateUnit_1_2_2_Problems } from './unit1_2_2_AdditionSubtraction';
import { generateUnit_1_2_4_Problems } from './unit1_2_4_AdditionSubtraction';
import { generateUnit_1_2_5_Problems } from './unit1_2_5_Clock';
import { generateUnit_1_2_6_Problems } from './unit1_2_6_AdditionSubtraction3';
import { generateUnit_2_1_3_Problems } from './unit2_1_3_AdditionSubtraction';
import { generateUnit_2_1_4_Problems } from './unit2_1_4_LengthCm';
import { generateUnit_2_1_6_Problems } from './unit2_1_6_Multiplication';
import { generateUnit_2_2_3_Problems } from './unit2_2_3_LengthMCm';
import { generateUnit_2_2_4_Problems } from './unit2_2_4_Time';
import { generateUnit_4_1_2_Problems } from './unit2_4_1_Angle';
import { generateUnit_4_1_3_Problems } from './unit3_4_1_MulDiv';
import { generateUnit1_4_2_Problems } from './unit1FractionAddSub4_2';
import { generateUnit3_4_2_Problems } from './unit3DecimalAddSub4_2';
import { generateUnit_5_1_1_Problems } from './unit1_5_1_MixedCalc';
import { generateUnit_5_1_2_Problems } from './unit2_5_1_DivisorsMultiples';
import { generateUnit_5_1_4_Problems } from './unit4_5_1_FractionSimplifyCommon';
import { generateUnit_5_1_5_Problems } from './unit5_5_1_FractionAddSub';
import { generateUnit_5_1_6_Problems } from './unit6_5_1_PolygonArea';
import { generateUnit_5_2_1_Problems } from './unit1_5_2_RangeRounding';
import { generateUnit_5_2_2_Problems } from './unit2_5_2_FractionMul';
import { generateUnit_5_2_4_Problems } from './unit4_5_2_DecimalMul';
import { generateUnit_6_1_1_Problems } from './unit1_6_1_FractionDivNat';
import { generateUnit_6_1_3_Problems } from './unit3_6_1_DecimalDivNat';
import { generateUnit_6_1_6_Problems } from './unit6_6_1_CuboidVolumeArea';
import { generateUnit_6_2_1_Problems } from './unit1_6_2_FractionDivFrac';
import { generateUnit_6_2_2_Problems } from './unit2_6_2_DecimalDivDec';
import { generateUnit_6_2_5_Problems } from './unit5_6_2_CircleArea';
import {
  generateUnit_1_1_1_Problems,
  generateUnit_1_1_4_Problems,
  generateUnit_1_1_5_Problems,
  generateUnit_1_2_1_Problems,
  generateUnit_2_1_1_Problems,
  generateUnit_2_2_1_Problems,
  generateUnit_4_1_1_Problems,
} from './unitsNumMeasure_1_4';
import {
  generateUnit_1_1_2_Problems,
  generateUnit_1_2_3_Problems,
  generateUnit_2_1_2_Problems,
  generateUnit_4_1_4_Problems,
  generateUnit_4_2_2_Problems,
  generateUnit_4_2_4_Problems,
  generateUnit_4_2_6_Problems,
} from './unitsGeo_1_4';
import {
  generateUnit_5_2_3_Problems,
  generateUnit_5_2_5_Problems,
  generateUnit_6_1_2_Problems,
  generateUnit_6_2_3_Problems,
  generateUnit_6_2_6_Problems,
} from './unitsGeo_5_6';
import {
  generateUnit_2_1_5_Problems,
  generateUnit_2_2_5_Problems,
  generateUnit_2_2_6_Problems,
  generateUnit_4_1_5_Problems,
  generateUnit_4_1_6_Problems,
  generateUnit_4_2_5_Problems,
} from './unitsDataPattern_2_4';
import {
  generateUnit_5_1_3_Problems,
  generateUnit_5_2_6_Problems,
  generateUnit_6_1_4_Problems,
  generateUnit_6_1_5_Problems,
  generateUnit_6_2_4_Problems,
} from './unitsDataRatio_5_6';
import { getGrade2Worksheet, convertGrade2WorksheetToProblems } from './multiplicationGrade2';
import {
  generateSpecialStepProblems,
  isManagedSpecialStepId,
  isSpecial2x4Target,
} from './specialSteps';

/**
 * Utility: random integer between min and max (inclusive)
 */
function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Utility: pick random item from array
 */
function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Utility: shuffle array
 */
function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Check if subtraction has borrowing (ones digit of num1 < ones digit of num2)
 */
export function hasSubtractionBorrowing(minuend: number, subtrahend: number): boolean {
  const m1 = minuend % 10;
  const s1 = subtrahend % 10;
  return m1 < s1;
}

/**
 * Check if division has borrowing / carrying between place values
 */
export function hasDivisionBorrowing(dividend: number, divisor: number): boolean {
  const digits = dividend.toString().split('').map(Number);
  let remainder = 0;
  for (let i = 0; i < digits.length; i++) {
    const current = remainder * 10 + digits[i];
    remainder = current % divisor;
    // If any intermediate place (not the last digit) leaves a remainder, it carries/borrows into the next digit
    if (i < digits.length - 1 && remainder > 0) {
      return true;
    }
  }
  return false;
}

/**
 * Generate step-by-step division breakdown for slow learners
 */
export function getDivisionSteps(dividend: number, divisor: number): DivisionStep[] {
  const digits = dividend.toString().split('').map(Number);
  const steps: DivisionStep[] = [];
  let remainder = 0;

  const placeNames = digits.length === 3
    ? ['백의 자리', '십의 자리', '일의 자리']
    : digits.length === 2
    ? ['십의 자리', '일의 자리']
    : ['일의 자리'];

  for (let i = 0; i < digits.length; i++) {
    const placeName = placeNames[i];
    const current = remainder * 10 + digits[i];
    const qDigit = Math.floor(current / divisor);
    const product = qDigit * divisor;
    const nextRemainder = current - product;

    steps.push({
      placeName,
      currentValue: current,
      quotientDigit: qDigit,
      product,
      remainder: nextRemainder,
    });

    remainder = nextRemainder;
  }

  return steps;
}

const LEGACY_COMPREHENSIVE_IDS = new Set([
  'twodigit_div_comprehensive',
  'threedigit_div_comprehensive',
  'all_div_comprehensive',
]);

/** [idPrefix, minStep, optionalUnitId] for 3x3 (9-problem) comprehensive sheets */
const COMPREHENSIVE_START_RULES: ReadonlyArray<readonly [string, number, number?]> = [
  ['unit1_step', 10],
  ['unit4_step', 10],
  ['unit5_step', 9],
  ['unit6_step', 5],
  ['unit3_ch', 5],
  ['unit1_3_1_step', 10],
  ['unit2_3_1_step', 7],
  ['unit3_3_1_step', 7],
  ['unit4_3_1_step', 6],
  ['unit5_3_1_step', 9],
  ['unit6_3_1_step', 8, 106],
  ['unit_1_1_3_step', 7, 1103],
  ['unit_1_2_2_step', 9, 1202],
  ['unit_1_2_4_step', 6, 1204],
  ['unit_1_2_5_step', 6, 1205],
  ['unit_1_2_6_step', 7, 1206],
  ['unit_2_1_3_step', 9, 2103],
  ['unit_2_1_4_step', 6, 2104],
  ['unit_2_1_6_step', 4, 2106],
  ['unit_2_2_3_step', 7, 2203],
  ['unit_2_2_4_step', 8, 2204],
  ['unit_4_1_2_step', 7, 4102],
  ['unit_4_1_3_step', 15, 4103],
  ['unit1_4_2_step', 10, 4201],
  ['unit3_4_2_step', 10, 4203],
  ['unit_5_1_1_step', 7, 5101],
  ['unit_5_1_2_step', 7, 5102],
  ['unit_5_1_4_step', 7, 5104],
  ['unit_5_1_5_step', 9, 5105],
  ['unit_5_1_6_step', 7, 5106],
  ['unit_5_2_1_step', 7, 5201],
  ['unit_5_2_2_step', 7, 5202],
  ['unit_5_2_4_step', 10, 5204],
  ['unit_6_1_1_step', 6, 6101],
  ['unit_6_1_3_step', 9, 6103],
  ['unit_6_1_6_step', 7, 6106],
  ['unit_6_2_1_step', 7, 6201],
  ['unit_6_2_2_step', 11, 6202],
  ['unit_6_2_5_step', 7, 6205],
  ['unit_1_1_1_step', 6, 1101],
  ['unit_1_1_2_step', 5, 1102],
  ['unit_1_1_4_step', 5, 1104],
  ['unit_1_1_5_step', 6, 1105],
  ['unit_1_2_1_step', 6, 1201],
  ['unit_1_2_3_step', 5, 1203],
  ['unit_2_1_1_step', 6, 2101],
  ['unit_2_1_2_step', 6, 2102],
  ['unit_2_1_5_step', 5, 2105],
  ['unit_2_2_1_step', 6, 2201],
  ['unit_2_2_5_step', 5, 2205],
  ['unit_2_2_6_step', 5, 2206],
  ['unit_4_1_1_step', 7, 4101],
  ['unit_4_1_4_step', 6, 4104],
  ['unit_4_1_5_step', 5, 4105],
  ['unit_4_1_6_step', 6, 4106],
  ['unit_4_2_2_step', 6, 4202],
  ['unit_4_2_4_step', 7, 4204],
  ['unit_4_2_5_step', 5, 4205],
  ['unit_4_2_6_step', 6, 4206],
  ['unit_5_1_3_step', 6, 5103],
  ['unit_5_2_3_step', 6, 5203],
  ['unit_5_2_5_step', 6, 5205],
  ['unit_5_2_6_step', 6, 5206],
  ['unit_6_1_2_step', 6, 6102],
  ['unit_6_1_4_step', 6, 6104],
  ['unit_6_1_5_step', 6, 6105],
  ['unit_6_2_3_step', 6, 6203],
  ['unit_6_2_4_step', 6, 6204],
  ['unit_6_2_6_step', 6, 6206],
];

/**
 * Returns true if the target renders in the 3x3 (9-problem) comprehensive grid in WorksheetView.
 */
export function isComprehensive3x3Target(target: TargetAnalysis): boolean {
  if (isSpecial2x4Target(target)) return false;
  const id = target.id;
  if (id.startsWith('semester_summary_')) return true;
  if (LEGACY_COMPREHENSIVE_IDS.has(id)) return true;

  const ch = target.chapterNumber ?? 0;
  for (const [prefix, minStep, unitId] of COMPREHENSIVE_START_RULES) {
    if (unitId !== undefined && target.unitId === unitId && ch >= minStep) {
      return true;
    }
    if (id.startsWith(prefix)) {
      const stepNum = parseInt(id.slice(prefix.length), 10);
      if (Number.isFinite(stepNum) ? stepNum >= minStep : ch >= minStep) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Guarantees a worksheet strictly outputs `desiredCount` distinct problems
 * (9 problems for 3x3 [종합] sheets, 10 problems for 2x5 standard sheets).
 */
function ensureProblemCount(
  initial: Problem[],
  regenerateFn: () => Problem[],
  desiredCount: number = 10
): Problem[] {
  const result = initial.filter(Boolean).slice(0, desiredCount);
  const usedKeys = new Set(result.map(getProblemDedupKey));

  let attempts = 0;
  while (result.length < desiredCount && attempts < 12) {
    attempts++;
    const extraBatch = regenerateFn();
    for (const candidate of extraBatch) {
      if (result.length >= desiredCount) break;
      const key = getProblemDedupKey(candidate);
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        result.push(candidate);
      }
    }
  }

  if (result.length < desiredCount && initial.length > 0) {
    const extraBatch = regenerateFn();
    for (const candidate of extraBatch) {
      if (result.length >= desiredCount) break;
      result.push(candidate);
    }
  }

  return result.slice(0, desiredCount).map((prob, idx) => ({
    ...prob,
    id: idx + 1,
  }));
}

/**
 * Prefix-to-generator lookup table (ordered from most specific prefix to shortest prefix)
 */
const UNIT_PREFIX_GENERATORS: ReadonlyArray<readonly [string, (stepId: string) => Problem[]]> = [
  ['unit_1_1_3_', generateUnit_1_1_3_Problems],
  ['unit_1_2_2_', generateUnit_1_2_2_Problems],
  ['unit_1_2_4_', generateUnit_1_2_4_Problems],
  ['unit_1_2_5_', generateUnit_1_2_5_Problems],
  ['unit_1_2_6_', generateUnit_1_2_6_Problems],
  ['unit_2_1_3_', generateUnit_2_1_3_Problems],
  ['unit_2_1_4_', generateUnit_2_1_4_Problems],
  ['unit_2_1_6_', generateUnit_2_1_6_Problems],
  ['unit_2_2_3_', generateUnit_2_2_3_Problems],
  ['unit_2_2_4_', generateUnit_2_2_4_Problems],
  ['unit1_3_1_', generateUnit1AdditionSubtractionProblems],
  ['unit2_3_1_', generateUnit2PlaneFiguresProblems],
  ['unit3_3_1_', generateUnit3DivisionProblems],
  ['unit4_3_1_', generateUnit4MultiplicationProblems],
  ['unit5_3_1_', generateUnit5LengthTimeProblems],
  ['unit6_3_1_', generateUnit6FractionDecimalProblems],
  ['unit_4_1_2_', generateUnit_4_1_2_Problems],
  ['unit_4_1_3_', generateUnit_4_1_3_Problems],
  ['unit1_4_2_', generateUnit1_4_2_Problems],
  ['unit3_4_2_', generateUnit3_4_2_Problems],
  ['unit_5_1_1_', generateUnit_5_1_1_Problems],
  ['unit_5_1_2_', generateUnit_5_1_2_Problems],
  ['unit_5_1_4_', generateUnit_5_1_4_Problems],
  ['unit_5_1_5_', generateUnit_5_1_5_Problems],
  ['unit_5_1_6_', generateUnit_5_1_6_Problems],
  ['unit_5_2_1_', generateUnit_5_2_1_Problems],
  ['unit_5_2_2_', generateUnit_5_2_2_Problems],
  ['unit_5_2_4_', generateUnit_5_2_4_Problems],
  ['unit_6_1_1_', generateUnit_6_1_1_Problems],
  ['unit_6_1_3_', generateUnit_6_1_3_Problems],
  ['unit_6_1_6_', generateUnit_6_1_6_Problems],
  ['unit_6_2_1_', generateUnit_6_2_1_Problems],
  ['unit_6_2_2_', generateUnit_6_2_2_Problems],
  ['unit_6_2_5_', generateUnit_6_2_5_Problems],
  ['unit_1_1_1_', generateUnit_1_1_1_Problems],
  ['unit_1_1_2_', generateUnit_1_1_2_Problems],
  ['unit_1_1_4_', generateUnit_1_1_4_Problems],
  ['unit_1_1_5_', generateUnit_1_1_5_Problems],
  ['unit_1_2_1_', generateUnit_1_2_1_Problems],
  ['unit_1_2_3_', generateUnit_1_2_3_Problems],
  ['unit_2_1_1_', generateUnit_2_1_1_Problems],
  ['unit_2_1_2_', generateUnit_2_1_2_Problems],
  ['unit_2_1_5_', generateUnit_2_1_5_Problems],
  ['unit_2_2_1_', generateUnit_2_2_1_Problems],
  ['unit_2_2_5_', generateUnit_2_2_5_Problems],
  ['unit_2_2_6_', generateUnit_2_2_6_Problems],
  ['unit_4_1_1_', generateUnit_4_1_1_Problems],
  ['unit_4_1_4_', generateUnit_4_1_4_Problems],
  ['unit_4_1_5_', generateUnit_4_1_5_Problems],
  ['unit_4_1_6_', generateUnit_4_1_6_Problems],
  ['unit_4_2_2_', generateUnit_4_2_2_Problems],
  ['unit_4_2_4_', generateUnit_4_2_4_Problems],
  ['unit_4_2_5_', generateUnit_4_2_5_Problems],
  ['unit_4_2_6_', generateUnit_4_2_6_Problems],
  ['unit_5_1_3_', generateUnit_5_1_3_Problems],
  ['unit_5_2_3_', generateUnit_5_2_3_Problems],
  ['unit_5_2_5_', generateUnit_5_2_5_Problems],
  ['unit_5_2_6_', generateUnit_5_2_6_Problems],
  ['unit_6_1_2_', generateUnit_6_1_2_Problems],
  ['unit_6_1_4_', generateUnit_6_1_4_Problems],
  ['unit_6_1_5_', generateUnit_6_1_5_Problems],
  ['unit_6_2_3_', generateUnit_6_2_3_Problems],
  ['unit_6_2_4_', generateUnit_6_2_4_Problems],
  ['unit_6_2_6_', generateUnit_6_2_6_Problems],
  ['unit1_', generateUnit1Problems],
  ['unit3_', generateUnit3Problems],
  ['unit4_', generateUnit4Problems],
  ['unit5_', generateUnit5Problems],
  ['unit6_', generateUnit6Problems],
];

/**
 * Core Cumulative Generator (2x5 10-problem standard / 3x3 9-problem [종합] / 2x4 8-problem [특화])
 */
export function generateCumulativeProblems(target: TargetAnalysis): Problem[] {
  // All managed [특화] steps (2x4, 8문항)
  if (isManagedSpecialStepId(target.id)) {
    return generateSpecialStepProblems(target.id);
  }

  // 3-2 Unit 4 수직선 [특화]
  if (target.id === 'unit4_step_numberline') {
    return generateNumberLineProblems();
  }

  const isEnlargedClock6 =
    target.id === 'unit_1_2_5_step06' || target.id === 'unit_1_2_5_step07';
  const desiredCount = isEnlargedClock6 ? 6 : isComprehensive3x3Target(target) ? 9 : 10;

  // Grade 2 Term 2 곱셈구구
  if (target.id.startsWith('g2_')) {
    const ws = getGrade2Worksheet(target.id);
    return convertGrade2WorksheetToProblems(ws);
  }

  // Table-driven dispatch for all modularized units
  for (const [prefix, genFn] of UNIT_PREFIX_GENERATORS) {
    if (target.id.startsWith(prefix)) {
      return ensureProblemCount(genFn(target.id), () => genFn(target.id), desiredCount);
    }
  }

  // If Target is 14단계 「계산이 맞는지 확인하기 (검산)」
  if (target.id === 'division_verification') {
    return generateDivisionVerificationProblems();
  }

  // If Target is Comprehensive Division (15, 16, 17번 · 3x3 9문항)
  if (target.id === 'twodigit_div_comprehensive') {
    return generateTwoDigitComprehensiveProblems().slice(0, 9);
  }
  if (target.id === 'threedigit_div_comprehensive') {
    return generateThreeDigitComprehensiveProblems().slice(0, 9);
  }
  if (target.id === 'all_div_comprehensive') {
    return generateAllDivisionComprehensiveProblems().slice(0, 9);
  }

  const problems: Problem[] = [];
  const usedKeys = new Set<string>();

  // Determine divisors to focus on (prefer divisor related to today's target)
  const candidateDivisors = target.id === 'twodigit_with_rem'
    ? [2, 3, 4, 5, 6, 7]
    : target.id === 'threedigit_no_borrow_with_rem'
    ? [2, 3, 4, 5]
    : (target.id === 'threedigit_quotient_twodigit_no_rem' || target.id === 'threedigit_quotient_twodigit_with_rem')
    ? [3, 4, 5, 6, 7, 8, 9]
    : (target.id === 'threedigit_zero_in_quotient_middle' || target.id === 'threedigit_zero_in_quotient_end')
    ? [3, 4, 5, 6, 7, 8]
    : [2, 3, 4, 5, 6, 7, 8, 9];
  const shuffledDivs = shuffle(candidateDivisors);
  const primaryDivisor = shuffledDivs[0];
  const secondaryDivisor = shuffledDivs[1] ?? primaryDivisor;
  const tertiaryDivisor = shuffledDivs[2] ?? primaryDivisor;
  const quaternaryDivisor = shuffledDivs[3] ?? secondaryDivisor;

  // -------------------------------------------------------------
  // 7~10번 [오늘목표]: Today's Target Division (4문항, 세로셈)
  // -------------------------------------------------------------
  const targetPairA = generateTargetDivisionPair(target, primaryDivisor, secondaryDivisor, usedKeys);
  const targetPairB = generateTargetDivisionPair(target, tertiaryDivisor, quaternaryDivisor, usedKeys);

  // Extract divisors actually used for coherent scaffolding
  const targetDivisor1 = targetPairA[0].num2 ?? 3;
  const targetDivisor2 = targetPairA[1].num2 ?? 4;

  // -------------------------------------------------------------
  // 5~6번 [누적복습]: Prerequisite Bridge Division (2문항, 세로셈)
  // -------------------------------------------------------------
  const reviewPair = generatePrerequisiteDivisionPair(target, targetDivisor1, targetDivisor2, usedKeys);

  // -------------------------------------------------------------
  // 1~4번 [선수학습]: 1~2번 뺄셈(2문항) + 3~4번 곱셈구구(2문항)
  // -------------------------------------------------------------
  const requiresBorrowing = target.prerequisiteRule.subtractionBorrowing || target.borrowing === 'exists';
  const stage1Problems = generateSubtractionPair(requiresBorrowing, usedKeys);
  const stage2Problems = generateMultiplicationPair(targetDivisor1, targetDivisor2, usedKeys);

  // Assemble strictly in 3-tier order (4 + 2 + 4 = 10문항):
  // 1~4번: 선수학습 (뺄셈 2 + 곱셈구구 2)
  // 5~6번: 누적복습 (직전 단계 나눗셈 2)
  // 7~10번: 오늘목표 (오늘 목표 나눗셈 4)
  problems.push({ ...stage1Problems[0], stage: 1, stageName: '선수학습' });
  problems.push({ ...stage1Problems[1], stage: 1, stageName: '선수학습' });
  problems.push({ ...stage2Problems[0], stage: 2, stageName: '선수학습' });
  problems.push({ ...stage2Problems[1], stage: 2, stageName: '선수학습' });
  problems.push({ ...reviewPair[0], stage: 3, stageName: '누적복습' });
  problems.push({ ...reviewPair[1], stage: 3, stageName: '누적복습' });
  problems.push({ ...targetPairA[0], stage: 4, stageName: '오늘목표' });
  problems.push({ ...targetPairA[1], stage: 4, stageName: '오늘목표' });
  problems.push({ ...targetPairB[0], stage: 5, stageName: '오늘목표' });
  problems.push({ ...targetPairB[1], stage: 5, stageName: '오늘목표' });

  // Re-index problem IDs 1 to 10 and ensure NO standalone 0 in any dividend or divisor
  return problems.map((prob, idx) => {
    let p = { ...prob, id: idx + 1 };

    // Final Absolute Constraint: Divisor and Dividend can NEVER be 0
    if (p.type === 'division' && ((p.num1 ?? 0) <= 0 || (p.num2 ?? 0) <= 1)) {
      const safeDivisor = (p.num2 && p.num2 >= 2) ? p.num2 : (idx % 2 === 0 ? 3 : 4);
      const safeQuotient = idx >= 6 ? (target.dividendDigits === 3 ? 123 : 15) : 12;
      const safeDividend = safeDivisor * safeQuotient;
      p.num1 = safeDividend;
      p.num2 = safeDivisor;
      p.answer = safeQuotient;
      p.remainder = 0;
      p.hasRemainder = false;
      p.displayStr = `${safeDividend} ÷ ${safeDivisor}`;
      p.answerStr = `${safeQuotient}`;
      p.steps = getDivisionSteps(safeDividend, safeDivisor);
    }

    // Constraint: When target is 2-digit division, prerequisite/review problems (1..6) can NEVER be 3-digit!
    if (p.type === 'division' && target.dividendDigits === 2 && p.stage <= 3 && (p.num1 ?? 0) >= 100) {
      const safeDivisor = (p.num2 && p.num2 >= 2) ? p.num2 : 3;
      const maxQ = Math.floor(99 / safeDivisor);
      const safeQuotient = Math.min(maxQ, 12 + (idx % 3));
      const safeDividend = safeDivisor * safeQuotient;
      p.num1 = safeDividend;
      p.num2 = safeDivisor;
      p.answer = safeQuotient;
      p.remainder = 0;
      p.hasRemainder = false;
      p.displayStr = `${safeDividend} ÷ ${safeDivisor}`;
      p.answerStr = `${safeQuotient}`;
      p.steps = getDivisionSteps(safeDividend, safeDivisor);
    }

    return p;
  });
}

/**
 * Stage 1: Subtraction (2 problems, vertical)
 */
function generateSubtractionPair(hasBorrowing: boolean, usedKeys: Set<string>): Problem[] {
  const result: Problem[] = [];

  for (let i = 0; i < 2; i++) {
    let minuend = 0;
    let subtrahend = 0;
    let attempts = 0;

    while (attempts < 100) {
      attempts++;
      if (hasBorrowing) {
        // Need borrowing: ones of minuend < ones of subtrahend
        const tensM = randomInt(3, 9);
        const onesM = randomInt(0, 6);
        const tensS = randomInt(1, tensM - 1);
        const onesS = randomInt(onesM + 1, 9);

        minuend = tensM * 10 + onesM;
        subtrahend = tensS * 10 + onesS;
      } else {
        // No borrowing: ones of minuend >= ones of subtrahend
        const tensM = randomInt(3, 9);
        const onesM = randomInt(2, 9);
        const tensS = randomInt(1, tensM - 1);
        const onesS = randomInt(0, onesM);

        minuend = tensM * 10 + onesM;
        subtrahend = tensS * 10 + onesS;
      }

      const key = `sub_${minuend}_${subtrahend}`;
      if (!usedKeys.has(key) && minuend > subtrahend) {
        usedKeys.add(key);
        break;
      }
    }

    const diff = minuend - subtrahend;
    const isBorrowing = hasSubtractionBorrowing(minuend, subtrahend);

    result.push({
      id: i + 1,
      stage: 1,
      stageName: '① 뺄셈',
      stageSubtitle: isBorrowing ? '받아내림이 있는 나눗셈 대비 뺄셈' : '나눗셈 기초 뺄셈 다지기',
      stageColor: 'amber',
      type: 'subtraction',
      format: 'vertical',
      num1: minuend,
      num2: subtrahend,
      answer: diff,
      hasBorrowing: isBorrowing,
      displayStr: `${minuend} - ${subtrahend}`,
      answerStr: `${diff}`,
    });
  }

  return result;
}

/**
 * Stage 2: Multiplication Tables (2 problems, horizontal)
 */
function generateMultiplicationPair(targetD1: number, targetD2: number, usedKeys: Set<string>): Problem[] {
  const result: Problem[] = [];
  const factorsA = [targetD1, targetD2];

  for (let i = 0; i < 2; i++) {
    let fA = factorsA[i] || randomInt(2, 9);
    let fB = randomInt(2, 9);
    let attempts = 0;

    while (attempts < 100) {
      attempts++;
      const key = `mul_${fA}_${fB}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        break;
      }
      fB = randomInt(2, 9);
    }

    const prod = fA * fB;
    result.push({
      id: i + 3,
      stage: 2,
      stageName: '② 곱셈구구',
      stageSubtitle: `${fA}단 구구단 연계 복습`,
      stageColor: 'emerald',
      type: 'multiplication',
      format: 'horizontal',
      num1: fA,
      num2: fB,
      answer: prod,
      displayStr: `${fA} × ${fB} = □`,
      answerStr: `${prod}`,
    });
  }

  return result;
}

/**
 * Stage 4: Prerequisite Division (2 problems, vertical)
 */
function generatePrerequisiteDivisionPair(
  target: TargetAnalysis,
  targetD1: number,
  targetD2: number,
  usedKeys: Set<string>
): Problem[] {
  const result: Problem[] = [];
  const reqType = target.prerequisiteRule.stage4Type;

  for (let i = 0; i < 2; i++) {
    let divisor = i === 0 ? targetD1 : targetD2;
    let dividend = 0;
    let quotient = 0;
    let remainder = 0;
    let attempts = 0;

    while (attempts < 100) {
      attempts++;

      if (reqType === 'single_digit_div') {
        quotient = randomInt(2, 9);
        dividend = divisor * quotient;
        remainder = 0;
      } else if (reqType === 'tens_div_one') {
        // e.g. 40 ÷ 2, 60 ÷ 3, 80 ÷ 4, 90 ÷ 3
        const qTens = randomInt(1, 4);
        dividend = divisor * qTens * 10;
        quotient = dividend / divisor;
        remainder = 0;
      } else if (reqType === 'twodigit_no_borrow_no_rem') {
        // e.g. 24 ÷ 2, 36 ÷ 3, 48 ÷ 4, 84 ÷ 4 (no borrowing, no remainder)
        const maxQT = Math.floor(9 / divisor);
        const qTens = randomInt(1, Math.max(1, maxQT));
        const maxQO = Math.floor(9 / divisor);
        const qOnes = randomInt(1, Math.max(1, maxQO));
        dividend = (divisor * qTens) * 10 + (divisor * qOnes);
        quotient = Math.floor(dividend / divisor);
        remainder = 0;
        if (dividend >= 100 || dividend < 10) continue;
      } else if (reqType === 'twodigit_borrow_no_rem') {
        // e.g. 72 ÷ 3 = 24, 56 ÷ 4 = 14, 45 ÷ 3 = 15, 84 ÷ 6 = 14
        const q = pickRandom([12, 13, 14, 15, 16, 17, 18, 23, 24, 25, 26]);
        const candDividend = divisor * q;
        if (candDividend >= 20 && candDividend <= 99 && hasDivisionBorrowing(candDividend, divisor)) {
          dividend = candDividend;
          quotient = q;
          remainder = 0;
        } else {
          continue;
        }
      } else if (reqType === 'threedigit_basic_no_rem') {
        // e.g. 246 ÷ 2, 369 ÷ 3
        const maxQH = Math.floor(9 / divisor);
        const qHundreds = randomInt(1, Math.max(1, maxQH));
        const maxQT = Math.floor(9 / divisor);
        const qTens = randomInt(1, Math.max(1, maxQT));
        const maxQO = Math.floor(9 / divisor);
        const qOnes = randomInt(1, Math.max(1, maxQO));
        dividend = (divisor * qHundreds) * 100 + (divisor * qTens) * 10 + (divisor * qOnes);
        quotient = Math.floor(dividend / divisor);
        remainder = 0;
      } else if (reqType === 'threedigit_quotient_twodigit_no_rem') {
        // e.g. 189 ÷ 3 = 63, 426 ÷ 6 = 71
        const safeD = (divisor >= 3 && divisor <= 9) ? divisor : (i === 0 ? 3 : 6);
        const minQ = Math.max(10, Math.ceil(100 / safeD));
        const maxQ = Math.min(99, Math.floor(999 / safeD));
        quotient = randomInt(minQ, maxQ);
        dividend = safeD * quotient;
        remainder = 0;
        const firstDigit = Math.floor(dividend / 100);
        if (dividend < 100 || dividend > 999 || firstDigit >= safeD || quotient < 10 || quotient > 99) continue;
      } else if (reqType === 'threedigit_quotient_twodigit_with_rem') {
        // e.g. 458 ÷ 7 = 65 ... 3, 539 ÷ 8 = 67 ... 3
        const safeD = (divisor >= 3 && divisor <= 9) ? divisor : (i === 0 ? 7 : 8);
        const minQ = Math.max(10, Math.ceil(100 / safeD));
        const maxQ = Math.min(99, Math.floor(998 / safeD));
        quotient = randomInt(minQ, maxQ);
        remainder = randomInt(1, safeD - 1);
        dividend = safeD * quotient + remainder;
        const firstDigit = Math.floor(dividend / 100);
        if (dividend < 100 || dividend > 999 || firstDigit >= safeD || quotient < 10 || quotient > 99) continue;
      } else if (reqType === 'threedigit_zero_in_quotient_middle') {
        // e.g. 915 ÷ 3 = 305, 412 ÷ 4 = 103
        const safeD = (divisor >= 3 && divisor <= 8) ? divisor : (i === 0 ? 3 : 4);
        const maxQH = Math.floor(9 / safeD);
        const qH = randomInt(1, Math.max(1, maxQH));
        const h = qH * safeD;
        const t = randomInt(1, safeD - 1);
        const u = randomInt(0, 9);
        dividend = h * 100 + t * 10 + u;
        quotient = Math.floor(dividend / safeD);
        remainder = dividend % safeD;
        const quotientTens = Math.floor(quotient / 10) % 10;
        const quotientOnes = quotient % 10;
        if (dividend < 100 || dividend > 999 || quotient < 100 || quotientTens !== 0 || quotientOnes === 0) continue;
      } else if (reqType === 'threedigit_zero_in_quotient_end') {
        // e.g. 962 ÷ 3 = 320 ... 2, 554 ÷ 5 = 110 ... 4
        const safeD = (divisor >= 3 && divisor <= 8) ? divisor : (i === 0 ? 3 : 5);
        const maxQBase = Math.floor(99 / safeD);
        const qTens = randomInt(11, Math.max(11, maxQBase));
        quotient = qTens * 10;
        remainder = randomInt(0, safeD - 1);
        dividend = safeD * quotient + remainder;
        const quotientOnes = quotient % 10;
        const dividendOnes = dividend % 10;
        if (dividend < 100 || dividend > 999 || quotient < 10 || quotientOnes !== 0 || dividendOnes !== remainder) continue;
      } else {
        // Generic fallback to safe 2-digit
        const maxQ = Math.min(24, Math.floor(99 / divisor));
        quotient = randomInt(11, Math.max(11, maxQ));
        dividend = divisor * quotient;
        remainder = 0;
      }

      // Absolute constraint: If target is 2-digit, Stage 4 MUST NEVER be 3-digit!
      if (target.dividendDigits === 2 && dividend >= 100) continue;
      if (dividend >= 1000 || dividend < 10) continue;

      const key = `div_${dividend}_${divisor}`;
      if (!usedKeys.has(key) && dividend > 0) {
        usedKeys.add(key);
        break;
      }
    }

    // Absolute Safety: Neither dividend nor divisor can EVER be 0 (단독 0 방지)
    // and if target is 2-digit, dividend MUST NOT exceed 99!
    if (dividend <= 0 || divisor <= 1 || (target.dividendDigits === 2 && dividend >= 100)) {
      const safeD = divisor >= 2 ? divisor : 3;
      if (reqType === 'threedigit_quotient_twodigit_no_rem') {
        dividend = i === 0 ? 189 : 426;
        divisor = i === 0 ? 3 : 6;
        quotient = Math.floor(dividend / divisor);
        remainder = 0;
      } else if (reqType === 'threedigit_quotient_twodigit_with_rem') {
        dividend = i === 0 ? 458 : 539;
        divisor = i === 0 ? 7 : 8;
        quotient = Math.floor(dividend / divisor);
        remainder = dividend % divisor;
      } else if (reqType === 'threedigit_zero_in_quotient_middle') {
        dividend = i === 0 ? 915 : 412;
        divisor = i === 0 ? 3 : 4;
        quotient = Math.floor(dividend / divisor);
        remainder = dividend % divisor;
      } else if (reqType === 'threedigit_zero_in_quotient_end') {
        dividend = i === 0 ? 962 : 554;
        divisor = i === 0 ? 3 : 5;
        quotient = Math.floor(dividend / divisor);
        remainder = dividend % divisor;
      } else if (target.dividendDigits === 3) {
        quotient = 122 + i * 5;
        dividend = safeD * quotient;
        remainder = 0;
      } else {
        const maxQ = Math.floor(99 / safeD);
        quotient = Math.min(maxQ, 12 + i * 2);
        dividend = safeD * quotient;
        remainder = 0;
      }
    }

    const hasRem = remainder > 0;
    const hasBor = hasDivisionBorrowing(dividend, divisor);
    const ansText = hasRem ? `${quotient} 나머지 ${remainder}` : `${quotient}`;

    result.push({
      id: i + 7,
      stage: 4,
      stageName: '④ 이전 단계 나눗셈',
      stageSubtitle: target.prerequisiteRule.stage4Description,
      stageColor: 'indigo',
      type: 'division',
      format: 'vertical',
      num1: dividend,
      num2: divisor,
      answer: quotient,
      remainder,
      hasRemainder: hasRem,
      hasBorrowing: hasBor,
      displayStr: `${dividend} ÷ ${divisor}`,
      answerStr: ansText,
      steps: getDivisionSteps(dividend, divisor),
    });
  }

  return result;
}

/**
 * Stage 5: Target Division (2 problems, vertical)
 */
function generateTargetDivisionPair(
  target: TargetAnalysis,
  targetD1: number,
  targetD2: number,
  usedKeys: Set<string>
): Problem[] {
  const result: Problem[] = [];

  for (let i = 0; i < 2; i++) {
    let divisor = i === 0 ? targetD1 : targetD2;
    let dividend = 0;
    let quotient = 0;
    let remainder = 0;
    let attempts = 0;

    while (attempts < 200) {
      attempts++;

      if (target.id === 'tens_div_one') {
        // e.g. 40 ÷ 2, 60 ÷ 3, 80 ÷ 4, 90 ÷ 3
        const qTens = randomInt(1, 4);
        dividend = (divisor * qTens) * 10;
        quotient = dividend / divisor;
        remainder = 0;
      } else if (target.id === 'twodigit_no_borrow_no_rem') {
        // e.g. 24 ÷ 2, 36 ÷ 3, 48 ÷ 4
        const qTens = randomInt(1, 3);
        const qOnes = randomInt(1, 4);
        dividend = (divisor * qTens) * 10 + (divisor * qOnes);
        quotient = Math.floor(dividend / divisor);
        remainder = 0;
      } else if (target.id === 'twodigit_borrow_no_rem') {
        // e.g. 72 ÷ 3 = 24, 56 ÷ 4 = 14, 45 ÷ 3 = 15, 84 ÷ 6 = 14
        const maxQ = Math.floor(99 / divisor);
        if (maxQ < 11) {
          divisor = pickRandom([3, 4, 5, 6]);
          continue;
        }
        const q = randomInt(11, maxQ);
        const cand = divisor * q;
        if (cand >= 20 && cand <= 99 && hasDivisionBorrowing(cand, divisor)) {
          dividend = cand;
          quotient = q;
          remainder = 0;
        } else {
          continue;
        }
      } else if (target.id === 'twodigit_with_rem') {
        // e.g. 37 ÷ 3 = 12 ... 1, 58 ÷ 4 = 14 ... 2, 73 ÷ 5 = 14 ... 3
        // [사용자 요청] 나눗셈④ 나머지가 있는 두 자리 수 ÷ 한 자리 수의 오늘목표(9, 10번)는 몫을 항상 두 자리(10 이상)로 생성
        const maxQ = Math.floor(98 / divisor);
        const minQ = 10;
        if (maxQ < minQ) continue;
        quotient = randomInt(minQ, maxQ);
        remainder = randomInt(1, divisor - 1);
        dividend = divisor * quotient + remainder;
        if (dividend < 10 || dividend > 99 || quotient < 10 || quotient > 99) continue;
      } else if (target.id === 'twodigit_borrow_with_rem') {
        // e.g. 75 ÷ 4 = 18 ... 3
        quotient = randomInt(11, 24);
        remainder = randomInt(1, divisor - 1);
        dividend = divisor * quotient + remainder;
        if (dividend < 20 || dividend > 99 || !hasDivisionBorrowing(dividend, divisor)) continue;
      } else if (target.id === 'threedigit_basic_no_rem') {
        // e.g. 246 ÷ 2, 369 ÷ 3, 484 ÷ 4
        const maxQH = Math.floor(9 / divisor);
        const qH = randomInt(1, Math.max(1, maxQH));
        const maxQT = Math.floor(9 / divisor);
        const qT = randomInt(1, Math.max(1, maxQT));
        const maxQO = Math.floor(9 / divisor);
        const qO = randomInt(1, Math.max(1, maxQO));
        dividend = (divisor * qH) * 100 + (divisor * qT) * 10 + (divisor * qO);
        quotient = Math.floor(dividend / divisor);
        remainder = 0;
      } else if (target.id === 'threedigit_borrow_no_rem') {
        // e.g. 324 ÷ 2 = 162, 516 ÷ 4 = 129, 435 ÷ 3 = 145
        const maxQ = Math.floor(999 / divisor);
        quotient = randomInt(Math.min(112, maxQ - 30), maxQ);
        dividend = divisor * quotient;
        remainder = 0;
        if (dividend < 100 || dividend > 999 || !hasDivisionBorrowing(dividend, divisor)) continue;
      } else if (target.id === 'threedigit_no_borrow_with_rem') {
        // e.g. 638 ÷ 3 = 212 ... 2, 849 ÷ 4 = 212 ... 1, 487 ÷ 4 = 121 ... 3
        const safeD = (divisor >= 2 && divisor <= 5) ? divisor : (i === 0 ? 3 : 4);
        const maxQH = Math.floor(9 / safeD);
        const qH = randomInt(1, Math.max(1, maxQH));
        const maxQT = Math.floor(9 / safeD);
        const qT = randomInt(1, Math.max(1, maxQT));
        const rem = randomInt(1, safeD - 1);
        const maxQU = Math.floor((9 - rem) / safeD);
        const qU = randomInt(1, Math.max(1, maxQU));
        const u = safeD * qU + rem;
        dividend = (safeD * qH) * 100 + (safeD * qT) * 10 + u;
        quotient = Math.floor(dividend / safeD);
        remainder = rem;
        if (dividend < 100 || dividend > 999 || hasDivisionBorrowing(dividend, safeD)) continue;
      } else if (target.id === 'threedigit_with_rem') {
        // e.g. 325 ÷ 2 = 162 ... 1, 518 ÷ 4 = 129 ... 2
        const maxQ = Math.floor(998 / divisor);
        quotient = randomInt(Math.min(112, maxQ - 30), maxQ);
        remainder = randomInt(1, divisor - 1);
        dividend = divisor * quotient + remainder;
        if (dividend < 100 || dividend > 999) continue;
      } else if (target.id === 'threedigit_quotient_twodigit_no_rem') {
        // e.g. 248 ÷ 4, 357 ÷ 7, 189 ÷ 3, 426 ÷ 6
        const safeD = (divisor >= 3 && divisor <= 9) ? divisor : pickRandom([3, 4, 6, 7]);
        const minQ = Math.max(10, Math.ceil(100 / safeD));
        const maxQ = Math.min(99, Math.floor(999 / safeD));
        quotient = randomInt(minQ, maxQ);
        dividend = safeD * quotient;
        remainder = 0;
        const firstDigit = Math.floor(dividend / 100);
        if (dividend < 100 || dividend > 999 || firstDigit >= safeD || quotient < 10 || quotient > 99) continue;
      } else if (target.id === 'threedigit_quotient_twodigit_with_rem') {
        // e.g. 269 ÷ 4 = 67 ... 1, 385 ÷ 6 = 64 ... 1, 458 ÷ 7 = 65 ... 3, 539 ÷ 8 = 67 ... 3
        const safeD = (divisor >= 3 && divisor <= 9) ? divisor : pickRandom([4, 6, 7, 8]);
        const minQ = Math.max(10, Math.ceil(100 / safeD));
        const maxQ = Math.min(99, Math.floor(998 / safeD));
        quotient = randomInt(minQ, maxQ);
        remainder = randomInt(1, safeD - 1);
        dividend = safeD * quotient + remainder;
        const firstDigit = Math.floor(dividend / 100);
        if (dividend < 100 || dividend > 999 || firstDigit >= safeD || quotient < 10 || quotient > 99) continue;
      } else if (target.id === 'threedigit_zero_in_quotient_middle') {
        // e.g. 618 ÷ 6 = 103, 825 ÷ 4 = 206 ... 1, 915 ÷ 3 = 305, 412 ÷ 4 = 103
        const safeD = (divisor >= 3 && divisor <= 8) ? divisor : pickRandom([3, 4, 6]);
        const maxQH = Math.floor(9 / safeD);
        const qH = randomInt(1, Math.max(1, maxQH));
        const h = qH * safeD;
        const t = randomInt(1, safeD - 1);
        const u = randomInt(0, 9);
        dividend = h * 100 + t * 10 + u;
        quotient = Math.floor(dividend / safeD);
        remainder = dividend % safeD;
        const quotientTens = Math.floor(quotient / 10) % 10;
        const quotientOnes = quotient % 10;
        if (dividend < 100 || dividend > 999 || quotient < 100 || quotientTens !== 0 || quotientOnes === 0) continue;
      } else if (target.id === 'threedigit_zero_in_quotient_end') {
        // e.g. 650 ÷ 5 = 130, 843 ÷ 4 = 210 ... 3, 962 ÷ 3 = 320 ... 2, 554 ÷ 5 = 110 ... 4
        const safeD = (divisor >= 3 && divisor <= 8) ? divisor : pickRandom([3, 4, 5]);
        const maxQBase = Math.floor(99 / safeD);
        const qTens = randomInt(11, Math.max(11, maxQBase));
        quotient = qTens * 10;
        remainder = i === 0 ? randomInt(1, safeD - 1) : pickRandom([0, randomInt(1, safeD - 1)]);
        dividend = safeD * quotient + remainder;
        const quotientOnes = quotient % 10;
        const dividendOnes = dividend % 10;
        if (dividend < 100 || dividend > 999 || quotient < 10 || quotientOnes !== 0 || dividendOnes !== remainder) continue;
      } else if (target.id === 'zero_in_quotient') {
        // e.g. 615 ÷ 3 = 205, 824 ÷ 4 = 206
        const maxQH = Math.floor(9 / divisor);
        const qH = randomInt(1, Math.max(1, maxQH));
        const qO = randomInt(1, 8);
        quotient = qH * 100 + qO; // Tens is 0!
        dividend = divisor * quotient;
        remainder = 0;
        if (dividend < 100 || dividend > 999) continue;
      } else if (target.id === 'zero_in_dividend') {
        // e.g. 408 ÷ 4 = 102, 609 ÷ 3 = 203
        const maxH = Math.floor(9 / divisor);
        const h = randomInt(1, Math.max(1, maxH)) * divisor;
        const o = randomInt(1, 2) * divisor;
        dividend = h * 100 + o; // Middle digit is 0
        quotient = Math.floor(dividend / divisor);
        remainder = 0;
        if (dividend < 100 || dividend > 999) continue;
      } else if (target.id === 'hundreds_div_one') {
        // e.g. 400 ÷ 2, 600 ÷ 3, 800 ÷ 4
        const maxQH = Math.floor(9 / divisor);
        const qH = randomInt(1, Math.max(1, maxQH));
        dividend = (divisor * qH) * 100;
        quotient = dividend / divisor;
        remainder = 0;
      } else if (target.id === 'threedigit_quotient_twodigit') {
        // e.g. 144 ÷ 3 = 48, 256 ÷ 4 = 64
        const maxQ = Math.floor(999 / divisor);
        quotient = randomInt(25, Math.min(85, maxQ));
        dividend = divisor * quotient;
        remainder = 0;
        // First digit of dividend must be strictly less than divisor!
        const firstDigit = Math.floor(dividend / 100);
        if (dividend < 100 || dividend > 999 || firstDigit >= divisor) continue;
      } else {
        // Generic 3-digit: strictly bounded within 100-999
        const maxQ = Math.floor(999 / divisor);
        quotient = randomInt(Math.min(110, maxQ - 20), maxQ);
        dividend = divisor * quotient;
        remainder = 0;
      }

      // Check remainder match
      if (target.remainder === 'none' && remainder !== 0) continue;
      if (target.remainder === 'exists' && remainder === 0) continue;

      // Check borrowing match
      const hasBor = hasDivisionBorrowing(dividend, divisor);
      if (target.borrowing === 'none' && hasBor) continue;
      if (target.borrowing === 'exists' && !hasBor) continue;

      // ABSOLUTE STRICT BOUND: 9번·10번 문제는 절대 1000 이상의 네 자리 수가 될 수 없음 (최대 999)
      if (dividend >= 1000 || dividend <= 0) continue;
      if (target.dividendDigits === 3 && (dividend < 100 || dividend > 999)) continue;
      if (target.dividendDigits === 2 && (dividend < 10 || dividend > 99)) continue;

      const key = `div_${dividend}_${divisor}`;
      if (!usedKeys.has(key) && dividend > 0) {
        usedKeys.add(key);
        break;
      }
      dividend = 0;
    }

    // Absolute Safety: Neither dividend nor divisor can EVER be 0 (단독 0 방지)
    if (dividend <= 0 || divisor <= 1 || (target.id === 'twodigit_with_rem' && quotient < 10)) {
      const safeD = (divisor >= 2 && divisor <= 7) ? divisor : 3;
      if (target.id === 'threedigit_quotient_twodigit_no_rem') {
        dividend = i === 0 ? 248 : 357;
        divisor = i === 0 ? 4 : 7;
        quotient = Math.floor(dividend / divisor);
        remainder = 0;
      } else if (target.id === 'threedigit_quotient_twodigit_with_rem') {
        dividend = i === 0 ? 269 : 385;
        divisor = i === 0 ? 4 : 6;
        quotient = Math.floor(dividend / divisor);
        remainder = dividend % divisor;
      } else if (target.id === 'threedigit_zero_in_quotient_middle') {
        dividend = i === 0 ? 618 : 825;
        divisor = i === 0 ? 6 : 4;
        quotient = Math.floor(dividend / divisor);
        remainder = dividend % divisor;
      } else if (target.id === 'threedigit_zero_in_quotient_end') {
        dividend = i === 0 ? 843 : 650;
        divisor = i === 0 ? 4 : 5;
        quotient = Math.floor(dividend / divisor);
        remainder = dividend % divisor;
      } else if (target.id === 'threedigit_no_borrow_with_rem') {
        dividend = i === 0 ? 638 : 849;
        divisor = i === 0 ? 3 : 4;
        quotient = 212;
        remainder = i === 0 ? 2 : 1;
      } else if (target.dividendDigits === 3) {
        divisor = safeD;
        quotient = 124 + i * 12;
        dividend = safeD * quotient;
        remainder = target.remainder === 'exists' ? 1 : 0;
        dividend += remainder;
      } else if (target.id === 'twodigit_with_rem') {
        divisor = safeD;
        quotient = 12 + i * 3;
        remainder = 1;
        dividend = safeD * quotient + remainder;
      } else {
        divisor = safeD;
        quotient = 14 + i * 3;
        remainder = target.remainder === 'exists' ? 1 : 0;
        dividend = safeD * quotient + remainder;
        while (usedKeys.has(`div_${dividend}_${divisor}`) && dividend + safeD < 100) {
          quotient += 1;
          dividend = safeD * quotient + remainder;
        }
        usedKeys.add(`div_${dividend}_${divisor}`);
      }
    }

    const hasRem = remainder > 0;
    const ansText = hasRem ? `${quotient} 나머지 ${remainder}` : `${quotient}`;

    result.push({
      id: i + 9,
      stage: 5,
      stageName: '⑤ 오늘의 연산',
      stageSubtitle: target.shortLabel,
      stageColor: 'rose',
      type: 'division',
      format: 'vertical',
      num1: dividend,
      num2: divisor,
      answer: quotient,
      remainder,
      hasRemainder: hasRem,
      hasBorrowing: hasDivisionBorrowing(dividend, divisor),
      displayStr: `${dividend} ÷ ${divisor}`,
      answerStr: ansText,
      steps: getDivisionSteps(dividend, divisor),
    });
  }

  return result;
}

/**
 * Helper to generate a single division by target type
 */
function generateSingleDivisionByType(
  typeId: string,
  preferredDivisor?: number,
  usedKeys: Set<string> = new Set()
): { dividend: number; divisor: number; quotient: number; remainder: number } {
  let attempts = 0;
  while (attempts < 200) {
    attempts++;
    const divisor = preferredDivisor || randomInt(2, 9);
    let dividend = 0;
    let quotient = 0;
    let remainder = 0;

    if (typeId === 'tens_div_one') {
      const safeD = (divisor >= 2 && divisor <= 5) ? divisor : randomInt(2, 5);
      const qTens = randomInt(1, 4);
      dividend = (safeD * qTens) * 10;
      quotient = dividend / safeD;
      remainder = 0;
      if (dividend < 10 || dividend > 99) continue;
      const key = `${dividend}_${safeD}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return { dividend, divisor: safeD, quotient, remainder };
      }
    } else if (typeId === 'twodigit_no_borrow_no_rem') {
      const safeD = (divisor >= 2 && divisor <= 4) ? divisor : randomInt(2, 4);
      const qTens = randomInt(1, 3);
      const qOnes = randomInt(1, 4);
      dividend = (safeD * qTens) * 10 + (safeD * qOnes);
      quotient = Math.floor(dividend / safeD);
      remainder = 0;
      if (dividend < 10 || dividend > 99 || hasDivisionBorrowing(dividend, safeD)) continue;
      const key = `${dividend}_${safeD}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return { dividend, divisor: safeD, quotient, remainder };
      }
    } else if (typeId === 'twodigit_borrow_no_rem') {
      const safeD = (divisor >= 3 && divisor <= 7) ? divisor : randomInt(3, 7);
      const q = pickRandom([12, 13, 14, 15, 16, 17, 18, 23, 24, 25, 26, 27]);
      const cand = safeD * q;
      if (cand >= 20 && cand <= 99 && hasDivisionBorrowing(cand, safeD)) {
        dividend = cand;
        quotient = q;
        remainder = 0;
        const key = `${dividend}_${safeD}`;
        if (!usedKeys.has(key)) {
          usedKeys.add(key);
          return { dividend, divisor: safeD, quotient, remainder };
        }
      }
    } else if (typeId === 'twodigit_with_rem') {
      const safeD = (divisor >= 3 && divisor <= 7) ? divisor : randomInt(3, 7);
      const maxQ = Math.floor(98 / safeD);
      if (maxQ < 10) continue;
      quotient = randomInt(10, maxQ);
      remainder = randomInt(1, safeD - 1);
      dividend = safeD * quotient + remainder;
      if (dividend < 10 || dividend > 99) continue;
      const key = `${dividend}_${safeD}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return { dividend, divisor: safeD, quotient, remainder };
      }
    } else if (typeId === 'twodigit_borrow_with_rem') {
      const safeD = (divisor >= 3 && divisor <= 7) ? divisor : randomInt(3, 7);
      const maxQ = Math.min(29, Math.floor(98 / safeD));
      if (maxQ < 12) continue;
      quotient = randomInt(12, maxQ);
      if (String(quotient).includes('0')) continue;
      remainder = randomInt(1, safeD - 1);
      dividend = safeD * quotient + remainder;
      if (dividend < 20 || dividend > 99 || !hasDivisionBorrowing(dividend, safeD)) continue;
      const key = `${dividend}_${safeD}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return { dividend, divisor: safeD, quotient, remainder };
      }
    } else if (typeId === 'threedigit_basic_no_rem') {
      const safeD = (divisor >= 2 && divisor <= 4) ? divisor : randomInt(2, 4);
      const maxQH = Math.floor(9 / safeD);
      const qH = randomInt(1, Math.max(1, maxQH));
      const maxQT = Math.floor(9 / safeD);
      const qT = randomInt(1, Math.max(1, maxQT));
      const maxQO = Math.floor(9 / safeD);
      const qO = randomInt(1, Math.max(1, maxQO));
      dividend = (safeD * qH) * 100 + (safeD * qT) * 10 + (safeD * qO);
      quotient = Math.floor(dividend / safeD);
      remainder = 0;
      if (dividend < 100 || dividend > 999 || hasDivisionBorrowing(dividend, safeD)) continue;
      const key = `${dividend}_${safeD}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return { dividend, divisor: safeD, quotient, remainder };
      }
    } else if (typeId === 'threedigit_borrow_no_rem') {
      const safeD = (divisor >= 2 && divisor <= 8) ? divisor : randomInt(2, 8);
      const maxQ = Math.floor(999 / safeD);
      quotient = randomInt(Math.min(112, maxQ - 20), maxQ);
      dividend = safeD * quotient;
      remainder = 0;
      if (dividend < 100 || dividend > 999 || !hasDivisionBorrowing(dividend, safeD)) continue;
      const key = `${dividend}_${safeD}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return { dividend, divisor: safeD, quotient, remainder };
      }
    } else if (typeId === 'threedigit_no_borrow_with_rem') {
      const safeD = (divisor >= 2 && divisor <= 5) ? divisor : pickRandom([3, 4]);
      const maxQH = Math.floor(9 / safeD);
      const qH = randomInt(1, Math.max(1, maxQH));
      const maxQT = Math.floor(9 / safeD);
      const qT = randomInt(1, Math.max(1, maxQT));
      const rem = randomInt(1, safeD - 1);
      const maxQU = Math.floor((9 - rem) / safeD);
      const qU = randomInt(1, Math.max(1, maxQU));
      const u = safeD * qU + rem;
      dividend = (safeD * qH) * 100 + (safeD * qT) * 10 + u;
      quotient = Math.floor(dividend / safeD);
      remainder = rem;
      if (dividend < 100 || dividend > 999 || hasDivisionBorrowing(dividend, safeD)) continue;
      const key = `${dividend}_${safeD}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return { dividend, divisor: safeD, quotient, remainder };
      }
    } else if (typeId === 'threedigit_with_rem') {
      const safeD = (divisor >= 2 && divisor <= 7) ? divisor : randomInt(2, 7);
      const maxQ = Math.floor(998 / safeD);
      if (maxQ < 112) continue;
      quotient = randomInt(112, maxQ);
      if (String(quotient).includes('0')) continue;
      remainder = randomInt(1, safeD - 1);
      dividend = safeD * quotient + remainder;
      if (dividend < 100 || dividend > 999 || !hasDivisionBorrowing(dividend, safeD)) continue;
      const key = `${dividend}_${safeD}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return { dividend, divisor: safeD, quotient, remainder };
      }
    } else if (typeId === 'threedigit_quotient_twodigit_no_rem') {
      const safeD = (divisor >= 3 && divisor <= 9) ? divisor : randomInt(3, 9);
      const minQ = Math.max(10, Math.ceil(100 / safeD));
      const maxQ = Math.min(99, Math.floor(999 / safeD));
      quotient = randomInt(minQ, maxQ);
      dividend = safeD * quotient;
      remainder = 0;
      const firstDigit = Math.floor(dividend / 100);
      if (dividend < 100 || dividend > 999 || firstDigit >= safeD || quotient < 10 || quotient > 99) continue;
      const key = `${dividend}_${safeD}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return { dividend, divisor: safeD, quotient, remainder };
      }
    } else if (typeId === 'threedigit_quotient_twodigit_with_rem') {
      const safeD = (divisor >= 3 && divisor <= 9) ? divisor : randomInt(4, 9);
      const minQ = Math.max(10, Math.ceil(100 / safeD));
      const maxQ = Math.min(99, Math.floor(998 / safeD));
      quotient = randomInt(minQ, maxQ);
      remainder = randomInt(1, safeD - 1);
      dividend = safeD * quotient + remainder;
      const firstDigit = Math.floor(dividend / 100);
      if (dividend < 100 || dividend > 999 || firstDigit >= safeD || quotient < 10 || quotient > 99) continue;
      const key = `${dividend}_${safeD}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return { dividend, divisor: safeD, quotient, remainder };
      }
    } else if (typeId === 'threedigit_zero_in_quotient_middle') {
      const safeD = (divisor >= 3 && divisor <= 8) ? divisor : pickRandom([3, 4, 6]);
      const maxQH = Math.floor(9 / safeD);
      const qH = randomInt(1, Math.max(1, maxQH));
      const h = qH * safeD;
      const t = randomInt(1, safeD - 1);
      const u = randomInt(0, 9);
      dividend = h * 100 + t * 10 + u;
      quotient = Math.floor(dividend / safeD);
      remainder = dividend % safeD;
      const quotientTens = Math.floor(quotient / 10) % 10;
      const quotientOnes = quotient % 10;
      if (dividend < 100 || dividend > 999 || quotient < 100 || quotientTens !== 0 || quotientOnes === 0) continue;
      const key = `${dividend}_${safeD}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return { dividend, divisor: safeD, quotient, remainder };
      }
    } else if (typeId === 'threedigit_zero_in_quotient_end') {
      const safeD = (divisor >= 3 && divisor <= 8) ? divisor : pickRandom([3, 4, 5]);
      const maxQBase = Math.floor(99 / safeD);
      const qTens = randomInt(11, Math.max(11, maxQBase));
      quotient = qTens * 10;
      remainder = randomInt(0, safeD - 1);
      dividend = safeD * quotient + remainder;
      const quotientOnes = quotient % 10;
      const dividendOnes = dividend % 10;
      if (dividend < 100 || dividend > 999 || quotient < 10 || quotientOnes !== 0 || dividendOnes !== remainder) continue;
      const key = `${dividend}_${safeD}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return { dividend, divisor: safeD, quotient, remainder };
      }
    } else if (typeId === 'zero_in_quotient') {
      const safeD = (divisor >= 2 && divisor <= 6) ? divisor : randomInt(2, 6);
      const maxQH = Math.floor(9 / safeD);
      const qH = randomInt(1, Math.max(1, maxQH));
      const qO = randomInt(1, 8);
      quotient = qH * 100 + qO;
      dividend = safeD * quotient;
      remainder = 0;
      if (dividend < 100 || dividend > 999) continue;
      const key = `${dividend}_${safeD}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return { dividend, divisor: safeD, quotient, remainder };
      }
    } else if (typeId === 'threedigit_quotient_twodigit') {
      const safeD = (divisor >= 3 && divisor <= 9) ? divisor : randomInt(3, 9);
      const maxQ = Math.floor(999 / safeD);
      quotient = randomInt(25, Math.min(85, maxQ));
      dividend = safeD * quotient;
      remainder = 0;
      const firstDigit = Math.floor(dividend / 100);
      if (dividend < 100 || dividend > 999 || firstDigit >= safeD) continue;
      const key = `${dividend}_${safeD}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        return { dividend, divisor: safeD, quotient, remainder };
      }
    }
  }

  // Safe fallback
  if (typeId === 'tens_div_one') return { dividend: 60, divisor: 3, quotient: 20, remainder: 0 };
  if (typeId === 'twodigit_no_borrow_no_rem') return { dividend: 48, divisor: 4, quotient: 12, remainder: 0 };
  if (typeId === 'twodigit_borrow_no_rem') return { dividend: 72, divisor: 3, quotient: 24, remainder: 0 };
  if (typeId === 'twodigit_with_rem') return { dividend: 37, divisor: 3, quotient: 12, remainder: 1 };
  if (typeId === 'twodigit_borrow_with_rem') return { dividend: 75, divisor: 4, quotient: 18, remainder: 3 };
  if (typeId === 'threedigit_basic_no_rem') return { dividend: 246, divisor: 2, quotient: 123, remainder: 0 };
  if (typeId === 'threedigit_borrow_no_rem') return { dividend: 324, divisor: 2, quotient: 162, remainder: 0 };
  if (typeId === 'threedigit_no_borrow_with_rem') return { dividend: 638, divisor: 3, quotient: 212, remainder: 2 };
  if (typeId === 'threedigit_with_rem') return { dividend: 325, divisor: 2, quotient: 162, remainder: 1 };
  if (typeId === 'threedigit_quotient_twodigit_no_rem') return { dividend: 248, divisor: 4, quotient: 62, remainder: 0 };
  if (typeId === 'threedigit_quotient_twodigit_with_rem') return { dividend: 269, divisor: 4, quotient: 67, remainder: 1 };
  if (typeId === 'threedigit_zero_in_quotient_middle') return { dividend: 618, divisor: 6, quotient: 103, remainder: 0 };
  if (typeId === 'threedigit_zero_in_quotient_end') return { dividend: 843, divisor: 4, quotient: 210, remainder: 3 };
  if (typeId === 'zero_in_quotient') return { dividend: 615, divisor: 3, quotient: 205, remainder: 0 };
  return { dividend: 144, divisor: 3, quotient: 48, remainder: 0 };
}

function makeDivisionProblem(
  id: number,
  subtitle: string,
  data: { dividend: number; divisor: number; quotient: number; remainder: number }
): Problem {
  const { dividend, divisor, quotient, remainder } = data;
  const hasRem = remainder > 0;
  const ansText = hasRem ? `${quotient} 나머지 ${remainder}` : `${quotient}`;
  const stageNum = 5;

  return {
    id,
    stage: stageNum,
    stageName: '나눗셈 종합',
    stageSubtitle: subtitle,
    stageColor: 'rose',
    type: 'division',
    format: 'vertical',
    num1: dividend,
    num2: divisor,
    answer: quotient,
    remainder,
    hasRemainder: hasRem,
    hasBorrowing: hasDivisionBorrowing(dividend, divisor),
    displayStr: `${dividend} ÷ ${divisor}`,
    answerStr: ansText,
    steps: getDivisionSteps(dividend, divisor),
  };
}

/**
 * 연산목표 14번: 계산이 맞는지 확인하기 (검산)
 * - 공식 형태: (나누는 수) × (몫) + (나머지) = (나누어지는 수)
 * - 문항 구성:
 *   * 몫과 나머지가 있는 (두 자리) ÷ (한 자리) 나눗셈 제시 후,
 *   * 검산식의 빈칸([      ])을 채워 계산이 맞는지 확인하는 가로 등식형 UI
 */
export function generateDivisionVerificationProblems(): Problem[] {
  const problems: Problem[] = [];
  const usedKeys = new Set<string>();

  for (let qIndex = 0; qIndex < 10; qIndex++) {
    let divisor = 3;
    let quotient = 12;
    let remainder = 1;
    let dividend = 37;
    let attempts = 0;

    while (attempts < 200) {
      attempts++;
      // 나누는 수 (한 자리 수: 3 ~ 8)
      divisor = randomInt(3, 8);
      // 몫 (두 자리 또는 한 자리: 11 ~ 25)
      quotient = randomInt(11, 25);
      // 나머지 (0 < remainder < divisor) -> 나머지가 반드시 있는 나눗셈으로 검산 의미 강화
      remainder = randomInt(1, divisor - 1);
      // 나누어지는 수
      dividend = divisor * quotient + remainder;

      const key = `${dividend}_${divisor}`;
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        break;
      }
    }

    const divExpression = `${dividend} ÷ ${divisor} = ${quotient} … ${remainder}`;

    // 문항 패턴 다양화 (빈칸 위치 순환: 나누어지는 수 / 나머지 / 몫)
    const pattern = qIndex % 3;

    let qText = '';
    let ansVal = 0;
    let patternDesc = '';

    if (pattern === 0) {
      // 패턴 A: 검산 결과(나누어지는 수) 채우기
      // 예: 77 ÷ 6 = 12 … 5  ➔  6 × 12 + 5 = [      ]
      qText = `${divExpression}<br>➔ 검산: ${divisor} × ${quotient} + ${remainder} = [      ]`;
      ansVal = dividend;
      patternDesc = '나누어지는 수 채우기';
    } else if (pattern === 1) {
      // 패턴 B: 검산식의 나머지 자리 채우기
      // 예: 77 ÷ 6 = 12 … 5  ➔  6 × 12 + [      ] = 77
      qText = `${divExpression}<br>➔ 검산: ${divisor} × ${quotient} + [      ] = ${dividend}`;
      ansVal = remainder;
      patternDesc = '나머지 자리 채우기';
    } else {
      // 패턴 C: 검산식의 곱셈(몫) 자리 채우기
      // 예: 77 ÷ 6 = 12 … 5  ➔  6 × [      ] + 5 = 77
      qText = `${divExpression}<br>➔ 검산: ${divisor} × [      ] + ${remainder} = ${dividend}`;
      ansVal = quotient;
      patternDesc = '몫 자리 채우기';
    }

    problems.push({
      id: qIndex + 1,
      stage: (Math.floor(qIndex / 2) + 1) as ProblemStage,
      stageName: '계산 확인 (검산)',
      stageSubtitle: patternDesc,
      stageColor: 'emerald',
      type: 'text-quiz',
      format: 'text',
      num1: dividend,
      num2: divisor,
      answer: ansVal,
      remainder,
      hasRemainder: true,
      hasBorrowing: hasDivisionBorrowing(dividend, divisor),
      displayStr: `${divExpression} ➔ 검산: ${ansVal}`,
      questionText: qText,
      answerStr: `${ansVal}`,
    });
  }

  return problems;
}

/**
 * 연산목표 15번: 두 자리 수 ÷ 한 자리 수 종합 (9문제 3×3 레이아웃)
 * - 1번(예시풀이 대표 문항): 몫에 0이 없고 받아내림·나머지가 모두 있는 가장 어려운 유형 출제
 */
export function generateTwoDigitComprehensiveProblems(): Problem[] {
  const problems: Problem[] = [];
  const usedKeys = new Set<string>();
  const configs = [
    { type: 'twodigit_borrow_with_rem', subtitle: '내림 & 나머지 나눗셈' },
    { type: 'tens_div_one', subtitle: '몇십 ÷ 몇' },
    { type: 'twodigit_no_borrow_no_rem', subtitle: '내림 없는 나눗셈' },
    { type: 'twodigit_no_borrow_no_rem', subtitle: '내림 없는 나눗셈' },
    { type: 'twodigit_borrow_no_rem', subtitle: '내림 있는 나눗셈' },
    { type: 'twodigit_borrow_no_rem', subtitle: '내림 있는 나눗셈' },
    { type: 'twodigit_with_rem', subtitle: '나머지 있는 나눗셈' },
    { type: 'twodigit_with_rem', subtitle: '나머지 있는 나눗셈' },
    { type: 'twodigit_borrow_with_rem', subtitle: '내림 & 나머지 나눗셈' },
  ];

  configs.forEach((cfg, idx) => {
    const data = generateSingleDivisionByType(cfg.type, undefined, usedKeys);
    problems.push(makeDivisionProblem(idx + 1, cfg.subtitle, data));
  });

  return problems;
}

/**
 * 연산목표 16번: 세 자리 수 ÷ 한 자리 수 종합 (9문제 3×3 레이아웃)
 * - 1번(예시풀이 대표 문항): 몫에 0이 없고 받아내림·나머지가 모두 있는 세 자리 나눗셈 출제
 */
export function generateThreeDigitComprehensiveProblems(): Problem[] {
  const problems: Problem[] = [];
  const usedKeys = new Set<string>();
  const configs = [
    { type: 'threedigit_with_rem', subtitle: '내림 & 나머지 세 자리 나눗셈' },
    { type: 'threedigit_basic_no_rem', subtitle: '기본 세 자리 나눗셈' },
    { type: 'threedigit_borrow_no_rem', subtitle: '내림 있는 세 자리 나눗셈' },
    { type: 'threedigit_no_borrow_with_rem', subtitle: '내림 없고 나머지 있는 나눗셈' },
    { type: 'threedigit_quotient_twodigit_no_rem', subtitle: '몫 두 자리 · 나머지X' },
    { type: 'threedigit_quotient_twodigit_with_rem', subtitle: '몫 두 자리 · 나머지O' },
    { type: 'threedigit_zero_in_quotient_middle', subtitle: '몫 가운데 0' },
    { type: 'threedigit_zero_in_quotient_end', subtitle: '몫 끝자리 0' },
    { type: 'threedigit_with_rem', subtitle: '내림 & 나머지 세 자리 나눗셈' },
  ];

  configs.forEach((cfg, idx) => {
    const data = generateSingleDivisionByType(cfg.type, undefined, usedKeys);
    problems.push(makeDivisionProblem(idx + 1, cfg.subtitle, data));
  });

  return problems;
}

/**
 * 연산목표 17번: 2단원 나눗셈 종합 (9문제 3×3 레이아웃)
 * - 1번(예시풀이 대표 문항): 몫에 0이 없고 받아내림·나머지가 모두 있는 세 자리 나눗셈 출제
 */
export function generateAllDivisionComprehensiveProblems(): Problem[] {
  const problems: Problem[] = [];
  const usedKeys = new Set<string>();
  const configs = [
    { type: 'threedigit_with_rem', subtitle: '내림 & 나머지 세 자리 수' },
    { type: 'twodigit_no_borrow_no_rem', subtitle: '내림 없는 두 자리 수' },
    { type: 'twodigit_borrow_no_rem', subtitle: '내림 있는 두 자리 수' },
    { type: 'twodigit_with_rem', subtitle: '나머지 있는 두 자리 수' },
    { type: 'twodigit_borrow_with_rem', subtitle: '내림 & 나머지 두 자리 수' },
    { type: 'threedigit_basic_no_rem', subtitle: '기본 세 자리 수' },
    { type: 'threedigit_borrow_no_rem', subtitle: '내림 있는 세 자리 수' },
    { type: 'threedigit_quotient_twodigit_with_rem', subtitle: '몫 두 자리 · 나머지O' },
    {
      type: Math.random() < 0.5 ? 'threedigit_zero_in_quotient_middle' : 'threedigit_zero_in_quotient_end',
      subtitle: '몫에 0이 있는 나눗셈',
    },
  ];

  configs.forEach((cfg, idx) => {
    const data = generateSingleDivisionByType(cfg.type, undefined, usedKeys);
    problems.push(makeDivisionProblem(idx + 1, cfg.subtitle, data));
  });

  return problems;
}

export type WorksheetMode = 'cumulative' | 'drill';

function getProblemDedupKey(p: Problem): string {
  if (p.numberLine) {
    const nl = p.numberLine;
    return `nl:${nl.mode}:${nl.fractionType}:${nl.maxWhole}:${nl.denom}:${nl.targetTicks}`;
  }
  if (p.mathVisual) {
    return `mv:${JSON.stringify(p.mathVisual)}:${p.questionText || p.displayStr}:${p.answerStr}`;
  }
  if (p.questionText) return `q:${p.questionText.trim()}`;
  if (p.horizontalExpr) return `h:${p.horizontalExpr.trim()}`;
  if (p.decimalMath) {
    return `dm:${p.decimalMath.topStr}${p.decimalMath.op}${p.decimalMath.bottomStr}`;
  }
  if (p.compoundMath) {
    const c = p.compoundMath;
    return `c:${c.val1Major}${c.unitMajor}${c.val1Minor}${c.unitMinor}${c.op}${c.val2Major}${c.unitMajor}${c.val2Minor}${c.unitMinor}`;
  }
  if (p.displayStr) return `d:${p.displayStr.trim()}:${p.answerStr}`;
  return `n:${p.type}:${p.num1}:${p.num2}:${p.answerStr}`;
}

/**
 * Focused Basic Drill Generator (기초연산 반복 모드)
 * Generates 10 fresh problems focused 100% on today's selected target skill
 * without prerequisite/review warm-up stages.
 */
export function generateFocusedDrillProblems(target: TargetAnalysis): Problem[] {
  const firstBatch = generateCumulativeProblems(target);

  // Grade 2 multiplication, all 17 [특화] steps (2x4 8문항), all 3x3 [종합] sheets (9문항),
  // and 2x5 comprehensive sheets (unit5_step09/unit5_step10) keep their native curated layout & count
  if (
    target.id.startsWith('g2_') ||
    isSpecial2x4Target(target) ||
    isComprehensive3x3Target(target) ||
    target.id === 'unit5_step09' ||
    target.id === 'unit5_step10'
  ) {
    return firstBatch;
  }

  // Extract today's target problems (7~10번 슬롯)
  const extractTargetProblems = (batch: Problem[]): Problem[] => {
    if (batch.length >= 10) return batch.slice(6, 10);
    const stage5 = batch.filter(p => p.stage === 5);
    if (stage5.length >= 2) return stage5;
    return batch.slice(-4);
  };

  const collected: Problem[] = [];
  const usedKeys = new Set<string>();

  const pushFromBatch = (batch: Problem[], allowDuplicates: boolean) => {
    const candidates = extractTargetProblems(batch);
    for (const prob of candidates) {
      if (collected.length >= 10) break;
      const key = getProblemDedupKey(prob);
      if (allowDuplicates || !usedKeys.has(key)) {
        usedKeys.add(key);
        collected.push(prob);
      }
    }
  };

  pushFromBatch(firstBatch, false);

  let attempts = 0;
  while (collected.length < 10 && attempts < 30) {
    attempts++;
    const nextBatch = generateCumulativeProblems(target);
    pushFromBatch(nextBatch, false);
  }

  // Fallback for steps with small finite template pools so we always fill 10 slots
  let fallbackAttempts = 0;
  while (collected.length < 10 && fallbackAttempts < 10) {
    fallbackAttempts++;
    const nextBatch = generateCumulativeProblems(target);
    pushFromBatch(nextBatch, true);
  }

  const is413MulStep =
    target.id === 'unit_4_1_3_step01' ||
    target.id === 'unit_4_1_3_step02' ||
    target.id === 'unit_4_1_3_step03' ||
    target.id === 'unit_4_1_3_step04' ||
    target.id === 'unit_4_1_3_step05';
  const is413DivStep =
    target.id === 'unit_4_1_3_step06' ||
    target.id === 'unit_4_1_3_step07' ||
    target.id === 'unit_4_1_3_step08' ||
    target.id === 'unit_4_1_3_step09' ||
    target.id === 'unit_4_1_3_step10' ||
    target.id === 'unit_4_1_3_step11' ||
    target.id === 'unit_4_1_3_step12' ||
    target.id === 'unit_4_1_3_step13' ||
    target.id === 'unit_4_1_3_step14';

  const is223CompoundStep =
    target.id === 'unit_2_2_3_step04' ||
    target.id === 'unit_2_2_3_step05' ||
    target.id === 'unit_2_2_3_step06';

  const isHalfVerticalMulAddUnit =
    target.id.startsWith('unit_1_2_6_') ||
    target.id.startsWith('unit_5_2_4_') ||
    is413MulStep ||
    is223CompoundStep;
  const isHalfVerticalDecDivUnit =
    target.id.startsWith('unit_6_1_3_') ||
    target.id.startsWith('unit_6_2_2_') ||
    is413DivStep;

  return collected.slice(0, 10).map((prob, idx) => {
    const canBeVertical =
      prob.type !== 'wordProblem' &&
      !prob.mathVisual &&
      (Boolean(prob.decimalMath) || Boolean(prob.compoundMath) || prob.format === 'vertical');

    let nextFormat = prob.format;
    if (canBeVertical) {
      if (isHalfVerticalMulAddUnit) {
        // 상단 1~4번(1~2행) 가로셈 · 하단 5~10번(3~5행) 세로셈
        nextFormat = idx < 4 ? 'horizontal' : 'vertical';
      } else if (isHalfVerticalDecDivUnit) {
        // 세로 나눗셈은 풀이 여백 확보를 위해 상단 1~6번(1~3행) 가로셈 · 하단 7~10번(4~5행) 세로셈
        nextFormat = idx < 6 ? 'horizontal' : 'vertical';
      }
    }

    const nextStage: ProblemStage =
      is413DivStep && nextFormat === 'vertical'
        ? idx < 8
          ? 4
          : 5
        : 5;

    return {
      ...prob,
      id: idx + 1,
      stage: nextStage,
      stageName: '반복연산',
      stageSubtitle: target.shortLabel,
      format: nextFormat,
      questionText:
        is223CompoundStep && nextFormat === 'horizontal'
          ? prob.questionText || prob.displayStr
          : is223CompoundStep && nextFormat === 'vertical'
          ? undefined
          : prob.questionText,
      horizontalExpr:
        nextFormat === 'horizontal' && !prob.compoundMath
          ? prob.horizontalExpr || prob.displayStr
          : undefined,
    };
  });
}

/**
 * Unified problem generator supporting both Cumulative (누적연산) and Focused Drill (반복연산)
 */
export function generateProblemsByMode(
  target: TargetAnalysis,
  mode: WorksheetMode
): Problem[] {
  return mode === 'drill'
    ? generateFocusedDrillProblems(target)
    : generateCumulativeProblems(target);
}
