/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis } from '../types/math';
import {
  SPECIAL_TARGETS_G1_2,
  generateSpecialProblemsG1_2,
} from './specials/g1_2';
import {
  SPECIAL_TARGETS_G3_4,
  generateSpecialProblemsG3_4,
} from './specials/g3_4';
import {
  SPECIAL_TARGETS_G5_6,
  generateSpecialProblemsG5_6,
} from './specials/g5_6';

export { hasBatchimNum, josaWaGwa, josaEulReul } from './specials/shared';

export const SPECIAL_TARGETS = {
  ...SPECIAL_TARGETS_G1_2,
  ...SPECIAL_TARGETS_G3_4,
  ...SPECIAL_TARGETS_G5_6,
} as const;

const SPECIAL_ID_SET = new Set<string>([
  'unit4_step_numberline',
  ...Object.keys(SPECIAL_TARGETS),
]);

export function isSpecial2x4Target(target: TargetAnalysis): boolean {
  return SPECIAL_ID_SET.has(target.id);
}

export function isManagedSpecialStepId(targetId: string): boolean {
  return targetId in SPECIAL_TARGETS;
}

/**
 * Generates 8 scaffolded problems (2 columns × 4 rows) for each unit's [특화] worksheet.
 * Dispatches cleanly across grade-band modules (g1_2, g3_4, g5_6).
 */
export function generateSpecialStepProblems(targetId: string): Problem[] {
  return (
    generateSpecialProblemsG1_2(targetId) ??
    generateSpecialProblemsG3_4(targetId) ??
    generateSpecialProblemsG5_6(targetId) ??
    []
  );
}
