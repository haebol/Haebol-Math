/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Returns true if the spoken Korean reading of a number (or fraction numerator)
 * ends with a final consonant (받침).
 *
 * Sino-Korean digit endings:
 * 0 (영/십/백/천): 받침 O
 * 1 (일): 받침 O
 * 2 (이): 받침 X
 * 3 (삼): 받침 O
 * 4 (사): 받침 X
 * 5 (오): 받침 X
 * 6 (육): 받침 O
 * 7 (칠): 받침 O
 * 8 (팔): 받침 O
 * 9 (구): 받침 X
 */
export function hasBatchim(value: number | string): boolean {
  const str = String(value).trim();
  if (!str) return false;
  const lastDigitMatch = str.match(/(\d)\s*$/);
  if (lastDigitMatch) {
    const digit = Number(lastDigitMatch[1]);
    return digit === 0 || digit === 1 || digit === 3 || digit === 6 || digit === 7 || digit === 8;
  }
  const lastChar = str[str.length - 1];
  const code = lastChar.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) {
    return (code - 0xac00) % 28 !== 0;
  }
  return false;
}

export function eunNeun(value: number | string): '은' | '는' {
  return hasBatchim(value) ? '은' : '는';
}

export function eulReul(value: number | string): '을' | '를' {
  return hasBatchim(value) ? '을' : '를';
}

export function iGa(value: number | string): '이' | '가' {
  return hasBatchim(value) ? '이' : '가';
}

export function gwaWa(value: number | string): '과' | '와' {
  return hasBatchim(value) ? '과' : '와';
}

/**
 * Returns Korean instrumental/directional particle '로' or '으로'.
 * In Korean grammar, words with no batchim OR with ㄹ batchim take '로',
 * and all other batchim take '으로'.
 * - Digits: 0(영/십/백/천), 3(삼), 6(육) -> '으로'
 * - Digits: 1(일: ㄹ), 2(이), 4(사), 5(오), 7(칠: ㄹ), 8(팔: ㄹ), 9(구) -> '로'
 */
export function roEuro(value: number | string): '로' | '으로' {
  const str = String(value).trim();
  if (!str) return '로';
  const lastDigitMatch = str.match(/(\d)\s*$/);
  if (lastDigitMatch) {
    const digit = Number(lastDigitMatch[1]);
    return digit === 0 || digit === 3 || digit === 6 ? '으로' : '로';
  }
  const lastChar = str[str.length - 1];
  const code = lastChar.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) {
    const jong = (code - 0xac00) % 28;
    return jong === 0 || jong === 8 ? '로' : '으로';
  }
  return '로';
}
