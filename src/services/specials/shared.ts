/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis } from '../../types/math';

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickUnique<T>(arr: T[], count: number): T[] {
  return shuffle(arr).slice(0, count);
}

/** Korean postposition helper for digits 0~99 */
export function hasBatchimNum(n: number): boolean {
  const last = Math.abs(n) % 10;
  // 0(영), 1(일), 3(삼), 6(육), 7(칠), 8(팔) -> 받침 있음 / 2(이), 4(사), 5(오), 9(구) -> 받침 없음
  // 10(십), 20(이십)... 끝이 0이면 십/백/천 모두 받침 있음
  if (n > 0 && last === 0) return true;
  return [0, 1, 3, 6, 7, 8].includes(last);
}

export function josaWaGwa(n: number): string {
  return hasBatchimNum(n) ? '과' : '와';
}

export function josaEulReul(n: number): string {
  return hasBatchimNum(n) ? '을' : '를';
}

export function makeSpecialTarget(
  id: string,
  unitId: number | undefined,
  chapterNumber: number | undefined,
  title: string,
  shortLabel: string,
  description: string,
  example: string
): TargetAnalysis {
  return {
    id,
    unitId,
    chapterNumber,
    title,
    shortLabel,
    dividendDigits: 2,
    dividendForm: 'twoDigit',
    divisorDigits: 1,
    remainder: 'none',
    borrowing: 'none',
    zeroInDividend: false,
    zeroInQuotient: false,
    description,
    example,
    prerequisiteDescription: '교실 단골 오개념·시각 모델 집중 특화 훈련 (2열 4행 · 8문항)',
    prerequisiteRule: {
      stage4Type: 'single_digit_div',
      stage4Description: shortLabel,
      subtractionBorrowing: false,
    },
  };
}

export function makeSpecialBase(
  id: number,
  stageName: string,
  partial: Partial<Problem> & { displayStr: string; answerStr: string }
): Problem {
  return {
    id,
    stage: id <= 4 ? 4 : 5,
    stageName,
    stageSubtitle: stageName,
    stageColor: id <= 4 ? 'indigo' : 'rose',
    type: 'text-quiz',
    format: 'text',
    ...partial,
  };
}
