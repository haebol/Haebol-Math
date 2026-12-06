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
  SPECIAL_TARGETS_G1_2_EXTRA,
  generateSpecialProblemsG1_2Extra,
} from './specials/g1_2_extra';
import {
  SPECIAL_TARGETS_G3_4,
  generateSpecialProblemsG3_4,
} from './specials/g3_4';
import {
  SPECIAL_TARGETS_G4_EXTRA,
  generateSpecialProblemsG4Extra,
} from './specials/g4_extra';
import {
  SPECIAL_TARGETS_G5_6,
  generateSpecialProblemsG5_6,
} from './specials/g5_6';
import {
  SPECIAL_TARGETS_G5_6_EXTRA,
  generateSpecialProblemsG5_6Extra,
} from './specials/g5_6_extra';

export { hasBatchimNum, josaWaGwa, josaEulReul } from './specials/shared';

export const SPECIAL_TARGETS = {
  ...SPECIAL_TARGETS_G1_2,
  ...SPECIAL_TARGETS_G1_2_EXTRA,
  ...SPECIAL_TARGETS_G3_4,
  ...SPECIAL_TARGETS_G4_EXTRA,
  ...SPECIAL_TARGETS_G5_6,
  ...SPECIAL_TARGETS_G5_6_EXTRA,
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
 * Dispatches cleanly across grade-band modules (g1_2, g1_2_extra, g3_4, g4_extra, g5_6, g5_6_extra).
 */
export function generateSpecialStepProblems(targetId: string): Problem[] {
  return (
    generateSpecialProblemsG1_2(targetId) ??
    generateSpecialProblemsG1_2Extra(targetId) ??
    generateSpecialProblemsG3_4(targetId) ??
    generateSpecialProblemsG4Extra(targetId) ??
    generateSpecialProblemsG5_6(targetId) ??
    generateSpecialProblemsG5_6Extra(targetId) ??
    []
  );
}
