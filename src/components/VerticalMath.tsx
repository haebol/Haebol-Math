/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Problem } from '../types/math';
import { WORKSHEET_STYLE } from './masterCardStyle';

interface VerticalMathProps {
  problem: Problem;
  showAnswer?: boolean;
  showLongDivisionSteps?: boolean;
  showMultiplicationSteps?: boolean;
  showCarries?: boolean;
  isRedExample?: boolean;
  size?: 'normal' | 'large' | 'compact';
  studentAnswer?: string;
  onAnswerChange?: (val: string) => void;
  isPrint?: boolean;
  workbookStyle?: boolean;
  pinsetArithmetic?: boolean;
}

interface LongDivWorkRow {
  kind: 'work' | 'product' | 'remainder';
  text: string;
  endCol: number;
  drawLineBelow?: boolean;
}

export interface DecimalDivCell {
  ch: string;
  dotAfter: boolean;
}

/**
 * Computes aligned place-value columns for decimal vertical division (6-1 & 6-2),
 * accounting for decimal-point shift when the divisor is a decimal and trailing
 * zero-extension columns when the quotient extends beyond the dividend digits.
 */
export function buildDecimalDivisionLayout(
  dividendStr: string,
  divisorStr: string,
  quotientStr: string
): {
  totalCols: number;
  dividendCells: DecimalDivCell[];
  quotientCells: DecimalDivCell[];
} {
  const splitParts = (s: string) => {
    const cleaned = String(s).trim();
    const [intPart = '0', fracPart = ''] = cleaned.split('.');
    return { intPart, fracPart, hasDot: cleaned.includes('.') };
  };

  const dv = splitParts(dividendStr);
  const ds = splitParts(divisorStr);
  const q = splitParts(quotientStr);

  const shift = ds.fracPart.length;
  const shiftedOnesIdx = dv.intPart.length + shift - 1;
  const leftExtra = Math.max(0, q.intPart.length - (shiftedOnesIdx + 1));
  const divStart = leftExtra;
  const effOnesIdx = shiftedOnesIdx + leftExtra;

  const dvDigitCount = dv.intPart.length + dv.fracPart.length;
  const totalCols = Math.max(
    divStart + dvDigitCount,
    effOnesIdx + 1 + q.fracPart.length,
    2
  );

  const dividendCells: DecimalDivCell[] = Array.from({ length: totalCols }, () => ({
    ch: ' ',
    dotAfter: false,
  }));
  (dv.intPart + dv.fracPart).split('').forEach((d, i) => {
    dividendCells[divStart + i].ch = d;
  });
  if (dv.hasDot && dv.intPart.length > 0) {
    dividendCells[divStart + dv.intPart.length - 1].dotAfter = true;
  }

  const quotientCells: DecimalDivCell[] = Array.from({ length: totalCols }, () => ({
    ch: ' ',
    dotAfter: false,
  }));
  const qIntStart = effOnesIdx - q.intPart.length + 1;
  q.intPart.split('').forEach((d, i) => {
    if (qIntStart + i >= 0 && qIntStart + i < totalCols) {
      quotientCells[qIntStart + i].ch = d;
    }
  });
  if (q.hasDot && effOnesIdx >= 0 && effOnesIdx < totalCols) {
    quotientCells[effOnesIdx].dotAfter = true;
  }
  q.fracPart.split('').forEach((d, i) => {
    const col = effOnesIdx + 1 + i;
    if (col >= 0 && col < totalCols) {
      quotientCells[col].ch = d;
    }
  });

  return { totalCols, dividendCells, quotientCells };
}

function buildLongDivisionWorkRows(dividend: number, divisor: number): LongDivWorkRow[] {
  if (!Number.isFinite(dividend) || !Number.isFinite(divisor) || divisor <= 0) {
    return [];
  }
  const digits = String(Math.max(0, Math.floor(dividend))).split('').map(Number);
  const numCols = digits.length;
  const rows: LongDivWorkRow[] = [];
  let rem = 0;
  let hasStarted = false;

  for (let col = 0; col < numCols; col++) {
    const current = rem * 10 + digits[col];
    const qDigit = Math.floor(current / divisor);

    if (qDigit === 0) {
      rem = current;
      continue;
    }

    const product = qDigit * divisor;
    if (hasStarted) {
      rows.push({
        kind: 'work',
        text: String(current),
        endCol: col,
      });
    }
    rows.push({
      kind: 'product',
      text: String(product),
      endCol: col,
      drawLineBelow: true,
    });
    rem = current - product;
    hasStarted = true;
  }

  if (hasStarted) {
    rows.push({
      kind: 'remainder',
      text: String(rem),
      endCol: numCols - 1,
    });
  } else {
    rows.push({
      kind: 'product',
      text: '0',
      endCol: numCols - 1,
      drawLineBelow: true,
    });
    rows.push({
      kind: 'remainder',
      text: String(Math.max(0, Math.floor(dividend))),
      endCol: numCols - 1,
    });
  }

  return rows;
}

/**
 * 세로 덧셈 받아올림 계산 (pos: 일의 자리 = 0, 십의 자리 = 1, ...)
 */
function computeAdditionCarries(num1: number, num2: number, operandDigits: number): Map<number, string[]> {
  const map = new Map<number, string[]>();
  let carry = 0;
  for (let pos = 0; pos < operandDigits; pos++) {
    const d1 = Math.floor(num1 / Math.pow(10, pos)) % 10;
    const d2 = Math.floor(num2 / Math.pow(10, pos)) % 10;
    const nextCarry = Math.floor((d1 + d2 + carry) / 10);
    if (nextCarry > 0 && pos + 1 < operandDigits) {
      map.set(pos + 1, [String(nextCarry)]);
    }
    carry = nextCarry;
  }
  return map;
}

/**
 * 세로 뺄셈 받아내림 계산 (받아내림된 윗자리 감소 숫자 + 내림받은 자리 '10' 기록)
 */
function computeSubtractionBorrows(
  num1: number,
  num2: number
): { marksByPos: Map<number, string[]>; crossedPos: Set<number> } {
  const marksByPos = new Map<number, string[]>();
  const crossedPos = new Set<number>();
  if (num1 < num2) return { marksByPos, crossedPos };

  const d1 = String(Math.floor(num1))
    .split('')
    .reverse()
    .map(Number);

  const pushMark = (pos: number, label: string) => {
    const list = marksByPos.get(pos) || [];
    list.push(label);
    marksByPos.set(pos, list);
  };

  for (let pos = 0; pos < d1.length; pos++) {
    const b = Math.floor(num2 / Math.pow(10, pos)) % 10;
    if (d1[pos] < b) {
      let k = pos + 1;
      while (k < d1.length && d1[k] === 0) k++;
      if (k >= d1.length) break;
      d1[k] -= 1;
      crossedPos.add(k);
      pushMark(k, String(d1[k]));
      for (let m = k - 1; m > pos; m--) {
        d1[m] = 9;
        crossedPos.add(m);
        pushMark(m, '9');
      }
      d1[pos] += 10;
      pushMark(pos, '10');
    }
  }
  return { marksByPos, crossedPos };
}

interface MultiplicationStepPlan {
  isMultiStep: boolean;
  carriesByPos: Map<number, string[]>; // bottom-to-top: 두 번째 받아올림은 첫 번째 위로 쌓임
  partialAddCarries: Map<number, string[]>; // 부분곱 덧셈 시 발생하는 받아올림
  partialRow1: string;
  partialRow2: string;
}

/**
 * 세로 곱셈 받아올림 및 3행(부분곱 1 · 부분곱 2 · 최종 합) 풀이 계산
 * - 한 자리 × 두 자리(예: 8×27), 두 자리 × 한 자리(예: 27×8), 몇십 곱셈(예: 39×40),
 *   두 자리 × 두 자리(예: 57×52) 등 모든 세로 곱셈의 받아올림을 빠짐없이 계산
 * - 한 자리에서 받아올림이 겹치면 두 번째 받아올림을 배열 뒤에 추가해 위로 쌓아 표시
 */
function computeMultiplicationStepPlan(num1: number, num2: number): MultiplicationStepPlan {
  const carriesByPos = new Map<number, string[]>();
  const n1 = Math.max(0, Math.floor(num1));
  const n2 = Math.max(0, Math.floor(num2));

  const pushCarry = (pos: number, val: number) => {
    if (val <= 0) return;
    const list = carriesByPos.get(pos) || [];
    list.push(String(val));
    carriesByPos.set(pos, list);
  };

  const recordPass = (baseNum: number, multiplierDigit: number, shift = 0) => {
    if (multiplierDigit <= 0) return;
    const baseDigits = String(baseNum).length;
    let carry = 0;
    for (let pos = 0; pos < baseDigits; pos++) {
      const d = Math.floor(baseNum / Math.pow(10, pos)) % 10;
      const prod = d * multiplierDigit + carry;
      const nextCarry = Math.floor(prod / 10);
      if (nextCarry > 0 && pos + 1 < baseDigits) {
        pushCarry(pos + 1 + shift, nextCarry);
      }
      carry = nextCarry;
    }
  };

  const isMultiStep = n1 >= 10 && n2 >= 10 && n2 < 100 && n2 % 10 !== 0;

  if (isMultiStep) {
    const ones = n2 % 10;
    const tens = Math.floor(n2 / 10);
    recordPass(n1, ones, 0);
    recordPass(n1, tens, 1);
    const p1 = n1 * ones;
    const p2 = n1 * tens * 10;
    const partialAddCarries = computeAdditionCarries(
      p1,
      p2,
      Math.max(String(p1).length, String(p2).length)
    );
    return {
      isMultiStep: true,
      carriesByPos,
      partialAddCarries,
      partialRow1: String(p1),
      partialRow2: String(p2),
    };
  }

  if (n1 > 0 && n1 < 10 && n2 >= 10) {
    // 한 자리 × 두(세) 자리 (예: 8 × 27 → 8×7=56, 십의 자리에 받아올림 5 표시)
    recordPass(n2, n1, 0);
  } else if (n1 >= 10 && n2 > 0 && n2 < 10) {
    // 두(세) 자리 × 한 자리 (예: 47 × 3, 241 × 3)
    recordPass(n1, n2, 0);
  } else if (n1 >= 10 && n2 >= 10 && n2 % 10 === 0) {
    // 몇십/몇백 곱셈 (예: 24 × 30 → 4×30=120, 백의 자리에 받아올림 1 표시)
    const n2Str = String(n2);
    const trimmed = n2Str.replace(/0+$/, '');
    const trailingZeros = n2Str.length - trimmed.length;
    if (trimmed.length === 1) {
      recordPass(n1, Number(trimmed), trailingZeros);
    }
  }

  return {
    isMultiStep: false,
    carriesByPos,
    partialAddCarries: new Map<number, string[]>(),
    partialRow1: '',
    partialRow2: '',
  };
}

/**
 * Elementary school vertical math component (초등 정통 세로셈)
 * - Unified to WORKSHEET_STYLE master font size, weight (500), and color (#111827)
 */
export const VerticalMath: React.FC<VerticalMathProps> = ({
  problem,
  showAnswer = false,
  showLongDivisionSteps = false,
  showMultiplicationSteps = false,
  showCarries = false,
  isRedExample = false,
  size = 'normal',
  workbookStyle = false,
  pinsetArithmetic = false,
}) => {
  const isPureIntegerVertical = !problem.compoundMath && !problem.decimalMath;

  const slotWidth = pinsetArithmetic
    ? size === 'large'
      ? 'w-9'
      : size === 'compact'
      ? 'w-[26px] sm:w-[27px] print:w-[23px]'
      : 'w-[31px] sm:w-[33px] print:w-[28px]'
    : isPureIntegerVertical
    ? size === 'large'
      ? 'w-8'
      : size === 'compact'
      ? 'w-[22px] sm:w-[23px] print:w-[20px]'
      : 'w-[26px] sm:w-[28px] print:w-[24px]'
    : size === 'large'
    ? 'w-8'
    : size === 'compact'
    ? 'w-5'
    : 'w-6 sm:w-[26px]';

  const digitTextSize = pinsetArithmetic
    ? size === 'large'
      ? 'text-[23px] sm:text-[24px] print:text-[20px] leading-[1.22]'
      : size === 'compact'
      ? 'text-[19px] sm:text-[19.5px] print:text-[16.5px] leading-[1.22]'
      : 'text-[21px] sm:text-[22px] print:text-[18.5px] leading-[1.22]'
    : isPureIntegerVertical
    ? size === 'large'
      ? 'text-[22px] sm:text-[23px] print:text-[19px] leading-[1.22]'
      : size === 'compact'
      ? `${WORKSHEET_STYLE.pureNumSize3x3} leading-[1.22]`
      : `${WORKSHEET_STYLE.pureNumSize2x5} leading-[1.22]`
    : size === 'large'
    ? 'text-[21px] sm:text-[22px] print:text-[18px]'
    : size === 'compact'
    ? WORKSHEET_STYLE.size3x3
    : WORKSHEET_STYLE.size2x5;

  const digitWeight = pinsetArithmetic || isPureIntegerVertical ? 'font-bold' : 'font-semibold';
  const digitInk = 'text-[#0B172A]';
  const answerWeight = pinsetArithmetic || isPureIntegerVertical ? 'font-bold' : 'font-semibold';
  const guideDivider = 'border-l border-dashed border-[#B8C7DC] print:border-[#94A3B8]';


  // ----------------------------------------------------
  // 0. COMPOUND UNIT VERTICAL MATH (들이/무게 복합 단위 세로셈: kg g, t kg, L mL)
  // - 큰 단위(L, kg, t)가 0일 때는 숫자와 단위 칸을 깔끔하게 비워 자리 정렬 유지
  // - 작은 단위(mL, g, kg)가 2자리여도 고정폭 우측정렬로 백·십·일의 자리 정확히 맞춤
  // ----------------------------------------------------
  if (problem.compoundMath) {
    const c = problem.compoundMath;
    const compoundOp = c.op === '-' ? '−' : c.op;
    const majorUnitW = c.unitMajor.length >= 2 ? 'min-w-[24px]' : 'min-w-[14px]';
    const minorUnitW = c.unitMinor.length >= 2 ? 'min-w-[28px]' : 'min-w-[14px]';
    const majorValW = 'min-w-[26px] sm:min-w-[30px]';
    const minorValW = 'min-w-[42px] sm:min-w-[46px]';

    if (workbookStyle) {
      return (
        <div className="inline-flex flex-col items-end select-none font-sans tabular-nums py-0.5">
          {/* Top Operand */}
          <div className={`flex items-baseline justify-end ${digitTextSize} font-semibold text-[#0B172A] leading-snug`}>
            <span className="w-5 mr-1 shrink-0" />
            <span className={`inline-block ${majorValW} text-right tabular-nums font-semibold text-[#0B172A]`}>
              {c.val1Major > 0 ? c.val1Major : ''}
            </span>
            <span className={`inline-block font-sans ${digitTextSize} font-semibold text-[#0B172A] ml-1 mr-3 text-left ${majorUnitW}`}>
              {c.val1Major > 0 ? c.unitMajor : ''}
            </span>
            <span className={`inline-block ${minorValW} text-right tabular-nums font-semibold text-[#0B172A]`}>
              {c.val1Minor > 0 ? c.val1Minor : ''}
            </span>
            <span className={`inline-block font-sans ${digitTextSize} font-semibold text-[#0B172A] ml-1 text-left ${minorUnitW}`}>
              {c.val1Minor > 0 ? c.unitMinor : ''}
            </span>
          </div>

          {/* Bottom Operand */}
          <div className={`flex items-baseline justify-end ${digitTextSize} font-semibold text-[#0B172A] leading-snug`}>
            <span className={`w-5 mr-1 shrink-0 text-center text-[#0B172A] font-sans font-semibold ${digitTextSize} select-none`}>
              {compoundOp}
            </span>
            <span className={`inline-block ${majorValW} text-right tabular-nums font-semibold text-[#0B172A]`}>
              {c.val2Major > 0 ? c.val2Major : ''}
            </span>
            <span className={`inline-block font-sans ${digitTextSize} font-semibold text-[#0B172A] ml-1 mr-3 text-left ${majorUnitW}`}>
              {c.val2Major > 0 ? c.unitMajor : ''}
            </span>
            <span className={`inline-block ${minorValW} text-right tabular-nums font-semibold text-[#0B172A]`}>
              {c.val2Minor > 0 ? c.val2Minor : ''}
            </span>
            <span className={`inline-block font-sans ${digitTextSize} font-semibold text-[#0B172A] ml-1 text-left ${minorUnitW}`}>
              {c.val2Minor > 0 ? c.unitMinor : ''}
            </span>
          </div>

          {/* Dividing Line */}
          <div className="w-full border-b-[1.8px] border-stone-800 my-1.5" />

          {/* Answer Row: aligned unit columns with clean writing space */}
          <div className="flex items-center justify-end min-h-[34px]">
            <span className="w-5 mr-1 shrink-0" />
            <span className={`inline-flex items-center justify-end ${majorValW} h-[30px] border-b border-dashed border-stone-300 print:border-stone-400`}>
              {showAnswer && c.ansMajor > 0 && (
                <span className={`tabular-nums ${digitTextSize} ${WORKSHEET_STYLE.answerText}`}>
                  {c.ansMajor}
                </span>
              )}
            </span>
            <span className={`inline-block font-sans ${digitTextSize} font-semibold text-[#0B172A] ml-1 mr-3 text-left ${majorUnitW}`}>
              {!showAnswer || c.ansMajor > 0 ? c.unitMajor : ''}
            </span>
            <span className={`inline-flex items-center justify-end ${minorValW} h-[30px] border-b border-dashed border-stone-300 print:border-stone-400`}>
              {showAnswer && c.ansMinor > 0 && (
                <span className={`tabular-nums ${digitTextSize} ${WORKSHEET_STYLE.answerText}`}>
                  {c.ansMinor}
                </span>
              )}
            </span>
            <span className={`inline-block font-sans ${digitTextSize} font-semibold text-[#0B172A] ml-1 text-left ${minorUnitW}`}>
              {!showAnswer || c.ansMinor > 0 ? c.unitMinor : ''}
            </span>
          </div>
        </div>
      );
    }

    return (
      <div className="inline-flex flex-col items-end select-none font-sans tabular-nums py-1">
        {/* Top Operand */}
        <div className={`flex items-baseline justify-end ${digitTextSize} font-semibold text-[#0B172A]`}>
          <span className="w-5 sm:w-6 mr-1 shrink-0" />
          <span className={`inline-block ${majorValW} text-right tabular-nums font-semibold text-[#0B172A]`}>
            {c.val1Major > 0 ? c.val1Major : ''}
          </span>
          <span className={`inline-block font-sans ${digitTextSize} font-semibold text-[#0B172A] ml-1 mr-3 sm:mr-4 text-left ${majorUnitW}`}>
            {c.val1Major > 0 ? c.unitMajor : ''}
          </span>
          <span className={`inline-block ${minorValW} text-right tabular-nums font-semibold text-[#0B172A]`}>
            {c.val1Minor > 0 ? c.val1Minor : ''}
          </span>
          <span className={`inline-block font-sans ${digitTextSize} font-semibold text-[#0B172A] ml-1 text-left ${minorUnitW}`}>
            {c.val1Minor > 0 ? c.unitMinor : ''}
          </span>
        </div>

        {/* Bottom Operand */}
        <div className={`flex items-baseline justify-end ${digitTextSize} font-semibold text-[#0B172A]`}>
          <span className={`w-5 sm:w-6 mr-1 shrink-0 text-center text-[#0B172A] font-sans font-semibold ${digitTextSize} select-none`}>
            {compoundOp}
          </span>
          <span className={`inline-block ${majorValW} text-right tabular-nums font-semibold text-[#0B172A]`}>
            {c.val2Major > 0 ? c.val2Major : ''}
          </span>
          <span className={`inline-block font-sans ${digitTextSize} font-semibold text-[#0B172A] ml-1 mr-3 sm:mr-4 text-left ${majorUnitW}`}>
            {c.val2Major > 0 ? c.unitMajor : ''}
          </span>
          <span className={`inline-block ${minorValW} text-right tabular-nums font-semibold text-[#0B172A]`}>
            {c.val2Minor > 0 ? c.val2Minor : ''}
          </span>
          <span className={`inline-block font-sans ${digitTextSize} font-semibold text-[#0B172A] ml-1 text-left ${minorUnitW}`}>
            {c.val2Minor > 0 ? c.unitMinor : ''}
          </span>
        </div>

        {/* Dividing Line */}
        <div className="w-full border-b-2 border-stone-800 my-1" />

        {/* Answer Row */}
        <div className={`flex items-baseline justify-end min-h-[34px] ${digitTextSize} ${WORKSHEET_STYLE.answerText} tracking-normal`}>
          {showAnswer ? (
            <>
              <span className="w-5 sm:w-6 mr-1 shrink-0" />
              <span className={`inline-block ${majorValW} text-right tabular-nums font-semibold`}>
                {c.ansMajor > 0 ? c.ansMajor : ''}
              </span>
              <span className={`inline-block font-sans ${digitTextSize} font-semibold text-[#0B172A] ml-1 mr-3 sm:mr-4 text-left ${majorUnitW}`}>
                {c.ansMajor > 0 ? c.unitMajor : ''}
              </span>
              <span className={`inline-block ${minorValW} text-right tabular-nums font-semibold`}>
                {c.ansMinor > 0 ? c.ansMinor : ''}
              </span>
              <span className={`inline-block font-sans ${digitTextSize} font-semibold text-[#0B172A] ml-1 text-left ${minorUnitW}`}>
                {c.ansMinor > 0 ? c.unitMinor : ''}
              </span>
            </>
          ) : (
            <div className="h-8" />
          )}
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // 0-B. DECIMAL VERTICAL MATH (소수 덧뺄셈·곱셈·나눗셈 세로셈)
  // ----------------------------------------------------
  if (problem.decimalMath) {
    const dm = problem.decimalMath;

    // (1) 소수의 나눗셈 세로셈 (제수 ┌ 피제수, 몫은 지붕 위 + 자릿값 세로 점선 가이드)
    if (dm.op === '÷') {
      const dividendStr = String(dm.topStr).trim();
      const divisorStr = String(dm.bottomStr).trim();
      const quotientStr = String(dm.ansStr).trim();
      const { dividendCells, quotientCells } = buildDecimalDivisionLayout(
        dividendStr,
        divisorStr,
        quotientStr
      );

      const decDivSlotWidth =
        size === 'large'
          ? 'w-8'
          : size === 'compact'
          ? 'w-[24px] sm:w-[25px] print:w-[21px]'
          : 'w-[28px] sm:w-[30px] print:w-[25px]';
      const decAnsColor = isRedExample ? 'text-[#DC2626]' : WORKSHEET_STYLE.answerText;
      const decDivWorkHeight =
        size === 'compact'
          ? 'h-[66px] sm:h-[70px] print:h-[56px]'
          : 'h-[82px] sm:h-[88px] print:h-[66px]';

      return (
        <div className="inline-flex flex-col select-none font-sans tabular-nums pt-0 pb-1">
          {/* Top: Quotient Row with aligned place-value vertical dashed guides */}
          <div className="flex items-end">
            <div
              className={`min-w-[26px] shrink-0 text-transparent select-none pr-1.5 text-right font-semibold ${digitTextSize}`}
            >
              {divisorStr}
            </div>
            <div className="border-l-2 border-l-transparent px-1 flex items-stretch min-h-[26px] print:min-h-[22px]">
              {quotientCells.map((cell, idx) => (
                <span
                  key={`dq-${idx}`}
                  className={`relative inline-flex items-center justify-center ${decDivSlotWidth} ${
                    showAnswer ? '' : 'h-[26px] print:h-[22px]'
                  } text-center tabular-nums font-semibold ${decAnsColor} ${digitTextSize} ${
                    idx > 0 ? guideDivider : ''
                  }`}
                >
                  {showAnswer ? (
                    <>
                      <span>{cell.ch !== ' ' ? cell.ch : '\u00A0'}</span>
                      {cell.dotAfter && (
                        <span className="absolute -right-[3px] bottom-[1px] z-10 font-bold leading-none [text-shadow:0_0_2px_#fff,0_0_2px_#fff]">
                          .
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-transparent">&nbsp;</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Middle: Divisor + Bracket + Dividend with vertical dashed guides */}
          <div className="flex items-center">
            <div
              className={`min-w-[26px] shrink-0 tabular-nums font-semibold text-[#0B172A] text-right pr-1.5 ${digitTextSize}`}
            >
              {divisorStr}
            </div>
            <div className="relative border-t-2 border-l-2 border-[#0F172A] rounded-tl-sm px-1 pt-0.5 pb-0.5 flex items-stretch">
              {dividendCells.map((cell, idx) => (
                <span
                  key={`dd-${idx}`}
                  className={`relative inline-flex items-center justify-center ${decDivSlotWidth} text-center tabular-nums font-semibold text-[#0B172A] ${digitTextSize} ${
                    idx > 0 ? guideDivider : ''
                  }`}
                >
                  <span>{cell.ch !== ' ' ? cell.ch : '\u00A0'}</span>
                  {cell.dotAfter && (
                    <span className="absolute -right-[3px] bottom-[1px] z-10 font-bold leading-none [text-shadow:0_0_2px_#fff,0_0_2px_#fff]">
                      .
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom: Long-division workspace with continuous vertical dashed guides */}
          <div className="flex items-stretch">
            <div
              className={`min-w-[26px] shrink-0 text-transparent select-none pr-1.5 text-right font-semibold ${digitTextSize}`}
            >
              {divisorStr}
            </div>
            <div className="border-l-2 border-l-transparent px-1 flex items-stretch">
              {dividendCells.map((_, idx) => (
                <span
                  key={`dw-${idx}`}
                  className={`inline-block ${decDivSlotWidth} ${decDivWorkHeight} ${
                    idx > 0 ? guideDivider : ''
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      );
    }

    // (2) 소수의 곱셈 세로셈 (초등 교과서 규격: 오른쪽 끝자리 숫자 정렬)
    if (dm.op === '×') {
      interface DigitCell {
        ch: string;
        dotAfter: boolean;
      }
      const tokenizeRightAligned = (raw: string): DigitCell[] => {
        const cleaned = String(raw).trim();
        const cells: DigitCell[] = [];
        for (let i = 0; i < cleaned.length; i++) {
          const c = cleaned[i];
          if (c === '.') {
            if (cells.length > 0) {
              cells[cells.length - 1].dotAfter = true;
            }
          } else {
            cells.push({ ch: c, dotAfter: false });
          }
        }
        return cells;
      };

      const topCells = tokenizeRightAligned(dm.topStr);
      const botCells = tokenizeRightAligned(dm.bottomStr);
      const ansCells = tokenizeRightAligned(dm.ansStr);
      const maxCols = Math.max(topCells.length, botCells.length, ansCells.length);

      const padCells = (cells: DigitCell[]): DigitCell[] => {
        const padCount = Math.max(0, maxCols - cells.length);
        return [
          ...Array.from({ length: padCount }, () => ({ ch: ' ', dotAfter: false })),
          ...cells,
        ];
      };

      const mulSlotWidth =
        size === 'large'
          ? 'w-8'
          : size === 'compact'
          ? 'w-[22px]'
          : 'w-[26px] sm:w-[28px]';

      const decAnsColor = isRedExample ? 'text-[#DC2626]' : WORKSHEET_STYLE.answerText;
      const decCarryTextClass =
        size === 'compact'
          ? 'text-[10px] sm:text-[10.5px] print:text-[8.5px] leading-[1.05]'
          : 'text-[11px] sm:text-[11.5px] print:text-[9px] leading-[1.05]';

      const decTopInt = parseInt(String(dm.topStr).replace(/[^0-9]/g, ''), 10) || 0;
      const decBotInt = parseInt(String(dm.bottomStr).replace(/[^0-9]/g, ''), 10) || 0;
      const decMulCarries =
        showAnswer && showCarries
          ? computeMultiplicationStepPlan(decTopInt, decBotInt).carriesByPos
          : null;
      const hasDecMulCarries = Boolean(decMulCarries && decMulCarries.size > 0);

      const renderMulRow = (
        cells: DigitCell[],
        opLabel: string,
        textColorClass: string
      ) => (
        <div className="flex items-center justify-end">
          <span
            className={`w-4 mr-1 text-left text-[#0B172A] font-sans font-semibold ${digitTextSize} select-none`}
          >
            {opLabel}
          </span>
          <span className={`inline-block ${mulSlotWidth} shrink-0`} aria-hidden="true" />
          {padCells(cells).map((cell, idx) => (
            <span
              key={idx}
              className={`relative inline-flex items-baseline justify-center ${mulSlotWidth} text-center tabular-nums font-semibold ${textColorClass} ${digitTextSize}`}
            >
              <span>{cell.ch !== ' ' ? cell.ch : '\u00A0'}</span>
              {cell.dotAfter && (
                <span className="absolute -right-[2px] bottom-0 font-bold leading-none">
                  .
                </span>
              )}
            </span>
          ))}
        </div>
      );

      return (
        <div className="inline-flex flex-col items-end select-none font-sans tabular-nums py-0.5">
          {hasDecMulCarries && decMulCarries && (
            <div className="flex items-end justify-end">
              <span className="w-4 mr-1 shrink-0" />
              <span className={`inline-block ${mulSlotWidth} shrink-0`} />
              {Array.from({ length: maxCols }).map((_, idx) => {
                const posFromRight = maxCols - 1 - idx;
                const marks = decMulCarries.get(posFromRight) || [];
                return (
                  <span
                    key={`dm-c-${idx}`}
                    className={`inline-flex flex-col-reverse items-center justify-start ${mulSlotWidth} min-h-[12px] print:min-h-[10px]`}
                  >
                    {marks.map((m, mIdx) => (
                      <span
                        key={mIdx}
                        className={`font-sans tabular-nums font-bold ${decCarryTextClass} ${decAnsColor}`}
                      >
                        {m}
                      </span>
                    ))}
                  </span>
                );
              })}
            </div>
          )}
          {renderMulRow(topCells, '', 'text-[#0B172A]')}
          {renderMulRow(botCells, '×', 'text-[#0B172A]')}
          <div className="w-full border-b-2 border-stone-800 my-0.5" />
          <div className="min-h-[32px] flex items-center justify-end">
            {showAnswer ? (
              renderMulRow(ansCells, '', decAnsColor)
            ) : (
              <div className={size === 'compact' ? 'h-9' : 'h-10'} />
            )}
          </div>
        </div>
      );
    }

    // (3) 소수의 덧셈·뺄셈 세로셈 (소수점 일직선 정렬 + 3-2 곱셈과 동일한 자릿값 세로 점선 가이드)
    const opSign = dm.op === '-' ? '−' : '+';
    const splitDec = (s: string) => {
      const [intPart, fracPart = ''] = String(s).trim().split('.');
      return { intPart, fracPart, hasDot: String(s).includes('.') };
    };
    const top = splitDec(dm.topStr);
    const bot = splitDec(dm.bottomStr);
    const ans = splitDec(dm.ansStr);

    const maxInt = Math.max(top.intPart.length, bot.intPart.length, ans.intPart.length);
    const maxFrac = Math.max(top.fracPart.length, bot.fracPart.length, ans.fracPart.length);
    const totalDecDigits = maxInt + maxFrac;
    const decAnsColor = isRedExample ? 'text-[#DC2626]' : WORKSHEET_STYLE.answerText;
    const decSlotWidth =
      size === 'large'
        ? 'w-8'
        : size === 'compact'
        ? 'w-[24px] sm:w-[25px] print:w-[21px]'
        : 'w-[28px] sm:w-[30px] print:w-[25px]';
    const decCarryTextClass =
      size === 'compact'
        ? 'text-[10px] sm:text-[10.5px] print:text-[8.5px] leading-[1.05]'
        : 'text-[11px] sm:text-[11.5px] print:text-[9px] leading-[1.05]';

    const topScaled = parseInt(top.intPart + top.fracPart.padEnd(maxFrac, '0'), 10) || 0;
    const botScaled = parseInt(bot.intPart + bot.fracPart.padEnd(maxFrac, '0'), 10) || 0;
    const decAddCarries =
      showAnswer && showCarries && dm.op !== '-'
        ? computeAdditionCarries(topScaled, botScaled, totalDecDigits)
        : null;
    const decSubBorrows =
      showAnswer && showCarries && dm.op === '-'
        ? computeSubtractionBorrows(topScaled, botScaled)
        : null;
    const decCarryMap = dm.op === '-' ? decSubBorrows?.marksByPos ?? null : decAddCarries;
    const maxDecCarryStack = decCarryMap
      ? Math.max(0, ...Array.from(decCarryMap.values()).map(v => v.length))
      : 0;
    const decCarryMinH =
      maxDecCarryStack >= 2
        ? size === 'compact'
          ? 'min-h-[21px] print:min-h-[16px]'
          : 'min-h-[24px] print:min-h-[17px]'
        : size === 'compact'
        ? 'min-h-[13px] print:min-h-[10px]'
        : 'min-h-[15px] sm:min-h-[16px] print:min-h-[11px]';

    const renderRow = (
      part: { intPart: string; fracPart: string; hasDot: boolean },
      opLabel: string,
      textColorClass: string,
      extraRowClass = '',
      applyBorrows = false
    ) => {
      const intChars = part.intPart.padStart(maxInt, ' ').split('');
      const fracChars = part.fracPart.padEnd(maxFrac, ' ').split('');
      return (
        <div className="flex items-stretch justify-end">
          {/* col 0: operator column (no left dashed border) */}
          <span
            className={`inline-flex items-center justify-center ${decSlotWidth} text-center text-[#0B172A] font-sans font-semibold ${digitTextSize} ${extraRowClass} select-none`}
          >
            {opLabel || '\u00A0'}
          </span>
          {/* col 1: spacer column between operator and digits */}
          <span
            className={`inline-block ${decSlotWidth} shrink-0 ${guideDivider}`}
            aria-hidden="true"
          />
          {/* integer digit columns (decimal point sits cleanly on the boundary between ones & tenths) */}
          {intChars.map((ch, idx) => {
            const posFromRight = maxFrac + (maxInt - 1 - idx);
            const isCrossed = applyBorrows && Boolean(decSubBorrows?.crossedPos.has(posFromRight));
            const isOnesCol = idx === maxInt - 1;
            return (
              <span
                key={`i-${idx}`}
                className={`relative inline-flex items-center justify-center ${decSlotWidth} text-center tabular-nums font-semibold ${textColorClass} ${digitTextSize} ${extraRowClass} ${guideDivider}`}
              >
                {ch !== ' ' ? (
                  <span
                    className={
                      isCrossed
                        ? `line-through decoration-[1.8px] ${
                            isRedExample ? 'decoration-[#DC2626]' : 'decoration-[#1D4ED8]'
                          }`
                        : undefined
                    }
                  >
                    {ch}
                  </span>
                ) : (
                  '\u00A0'
                )}
                {isOnesCol && part.hasDot && (
                  <span className="absolute -right-[3px] bottom-[1px] z-10 font-bold leading-none [text-shadow:0_0_2px_#fff,0_0_2px_#fff]">
                    .
                  </span>
                )}
              </span>
            );
          })}
          {/* fractional digit columns */}
          {fracChars.map((ch, idx) => {
            const posFromRight = maxFrac - 1 - idx;
            const isCrossed = applyBorrows && Boolean(decSubBorrows?.crossedPos.has(posFromRight));
            return (
              <span
                key={`f-${idx}`}
                className={`inline-flex items-center justify-center ${decSlotWidth} text-center tabular-nums font-semibold ${textColorClass} ${digitTextSize} ${extraRowClass} ${guideDivider}`}
              >
                {ch !== ' ' ? (
                  <span
                    className={
                      isCrossed
                        ? `line-through decoration-[1.8px] ${
                            isRedExample ? 'decoration-[#DC2626]' : 'decoration-[#1D4ED8]'
                          }`
                        : undefined
                    }
                  >
                    {ch}
                  </span>
                ) : (
                  '\u00A0'
                )}
              </span>
            );
          })}
        </div>
      );
    };

    return (
      <div className="inline-flex flex-col items-end select-none font-sans tabular-nums py-0.5">
        {/* 1. 받아올림·받아내림 가이드 줄 (세로 점선 연속 연결) */}
        <div className="flex items-stretch justify-end">
          <span className={`inline-block ${decSlotWidth} shrink-0`} />
          <span className={`inline-block ${decSlotWidth} shrink-0 ${decCarryMinH} ${guideDivider}`} />
          {Array.from({ length: maxInt }).map((_, idx) => {
            const posFromRight = maxFrac + (maxInt - 1 - idx);
            const marks = decCarryMap?.get(posFromRight) || [];
            return (
              <span
                key={`di-c-${idx}`}
                className={`inline-flex flex-col-reverse items-center justify-start pb-[1px] ${decSlotWidth} ${decCarryMinH} ${guideDivider}`}
              >
                {marks.map((m, mIdx) => (
                  <span
                    key={mIdx}
                    className={`font-sans tabular-nums font-bold ${decCarryTextClass} ${decAnsColor}`}
                  >
                    {m}
                  </span>
                ))}
              </span>
            );
          })}
          {Array.from({ length: maxFrac }).map((_, idx) => {
            const posFromRight = maxFrac - 1 - idx;
            const marks = decCarryMap?.get(posFromRight) || [];
            return (
              <span
                key={`df-c-${idx}`}
                className={`inline-flex flex-col-reverse items-center justify-start pb-[1px] ${decSlotWidth} ${decCarryMinH} ${guideDivider}`}
              >
                {marks.map((m, mIdx) => (
                  <span
                    key={mIdx}
                    className={`font-sans tabular-nums font-bold ${decCarryTextClass} ${decAnsColor}`}
                  >
                    {m}
                  </span>
                ))}
              </span>
            );
          })}
        </div>

        {/* 2. 윗수 & 아랫수 */}
        {renderRow(top, '', 'text-[#0B172A]', '', true)}
        {renderRow(bot, opSign, 'text-[#0B172A]', 'pb-[2px]')}

        {/* 3. 가로 실선 (세로 점선과 빈틈없이 맞닿음) */}
        <div className="w-full border-b-[2px] border-[#0F172A] my-0" />

        {/* 4. 답 적는 공간 (세로 점선 가이드 연장) */}
        {showAnswer ? (
          renderRow(ans, '', decAnsColor, 'pt-[3px] pb-[2px]')
        ) : (
          <div className="flex items-stretch justify-end">
            <span className={`inline-block ${decSlotWidth} shrink-0`} />
            {Array.from({ length: 1 + maxInt + maxFrac }).map((_, idx) => (
              <span
                key={`da-guide-${idx}`}
                className={`inline-block ${decSlotWidth} ${
                  size === 'compact'
                    ? 'h-[32px] print:h-[26px]'
                    : 'h-[34px] sm:h-[36px] print:h-[26px]'
                } ${guideDivider}`}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // ----------------------------------------------------
  // 1. ADDITION, SUBTRACTION & VERTICAL MULTIPLICATION (세로 덧셈/뺄셈/곱셈)
  // ----------------------------------------------------
  if (problem.type === 'subtraction' || problem.type === 'addition' || problem.type === 'multiplication') {
    const opSign = problem.type === 'addition' ? '+' : problem.type === 'multiplication' ? '×' : '−';
    const num1Val = problem.num1 ?? 0;
    const num2Val = problem.num2 ?? 0;
    const ansVal = problem.answer ?? (problem.type === 'addition' ? num1Val + num2Val : problem.type === 'multiplication' ? num1Val * num2Val : num1Val - num2Val);
    const unitLabel = (problem as any).unitStr || '';
    const num1Str = num1Val.toString();
    const num2Str = num2Val.toString();
    const ansStr = ansVal.toString();
    const operandDigits = Math.max(num1Str.length, num2Str.length);
    // 모든 세로셈: col 0 = 연산 기호, col 1 = 기호와 숫자 사이 1칸 공백, cols 2.. = 피연산자 자릿수
    const displayCols = Math.max(operandDigits + 2, ansStr.length);
    const topChars = num1Str.padStart(displayCols, ' ').split('');
    const botChars = num2Str.padStart(displayCols, ' ').split('');
    const ansChars = ansStr.padStart(displayCols, ' ').split('');

    const mulPlan =
      problem.type === 'multiplication'
        ? computeMultiplicationStepPlan(num1Val, num2Val)
        : null;
    const isTwoStepMul = Boolean(mulPlan?.isMultiStep);
    const renderMulSteps = Boolean(showAnswer && showMultiplicationSteps && isTwoStepMul && mulPlan);

    const addCarries =
      showAnswer && showCarries && problem.type === 'addition'
        ? computeAdditionCarries(num1Val, num2Val, operandDigits)
        : null;
    const subBorrows =
      showAnswer && showCarries && problem.type === 'subtraction'
        ? computeSubtractionBorrows(num1Val, num2Val)
        : null;
    const activeCarryMap: Map<number, string[]> | null =
      showAnswer && showCarries
        ? problem.type === 'multiplication'
          ? mulPlan?.carriesByPos ?? null
          : problem.type === 'addition'
          ? addCarries
          : subBorrows?.marksByPos ?? null
        : null;
    const maxCarryStack = activeCarryMap
      ? Math.max(0, ...Array.from(activeCarryMap.values()).map(v => v.length))
      : 0;

    const stepAnsColor = isRedExample ? 'text-[#DC2626]' : WORKSHEET_STYLE.answerText;
    const stepBarColor = isRedExample ? 'border-[#DC2626]' : 'border-[#1D4ED8]';
    const partialDigitSize = pinsetArithmetic
      ? size === 'compact'
        ? 'text-[17.5px] sm:text-[18px] print:text-[15px] leading-[1.16]'
        : 'text-[19px] sm:text-[20px] print:text-[16.5px] leading-[1.16]'
      : size === 'compact'
      ? 'text-[16.5px] sm:text-[17px] print:text-[14px] leading-[1.16]'
      : 'text-[18px] sm:text-[19px] print:text-[15.5px] leading-[1.16]';
    const carryTextClass =
      size === 'compact'
        ? 'text-[10.5px] sm:text-[11px] print:text-[8.5px] leading-[1.05]'
        : 'text-[11.5px] sm:text-[12px] print:text-[9px] leading-[1.05]';

    const showGuides = pinsetArithmetic;
    const cellBorder = (idx: number) => (showGuides && idx >= 1 ? guideDivider : '');
    const showCarryRow = showGuides || maxCarryStack > 0;

    const renderCarryRow = () => {
      if (!showCarryRow) return null;
      const minHClass =
        maxCarryStack >= 2
          ? size === 'compact'
            ? 'min-h-[22px] print:min-h-[17px]'
            : 'min-h-[25px] print:min-h-[18px]'
          : size === 'compact'
          ? 'min-h-[13px] print:min-h-[11px]'
          : 'min-h-[16px] sm:min-h-[17px] print:min-h-[12px]';

      return (
        <div className="flex items-stretch justify-end">
          {topChars.map((_, idx) => {
            const posFromRight = displayCols - 1 - idx;
            const marks = activeCarryMap?.get(posFromRight) || [];
            return (
              <span
                key={`carry-${idx}`}
                className={`inline-flex flex-col-reverse items-center justify-start pb-[1px] ${slotWidth} ${minHClass} ${cellBorder(idx)}`}
              >
                {marks.map((m, mIdx) => (
                  <span
                    key={mIdx}
                    className={`font-sans tabular-nums font-bold ${carryTextClass} ${stepAnsColor}`}
                  >
                    {m}
                  </span>
                ))}
              </span>
            );
          })}
          {unitLabel && <span className="ml-1.5 min-w-[28px]" />}
        </div>
      );
    };

    return (
      <div className="inline-flex flex-col items-end select-none font-sans tabular-nums py-0.5">
        {/* 1. 받아올림·받아내림 공간 (겹치는 받아올림은 flex-col-reverse로 위로 쌓임) */}
        {renderCarryRow()}

        {/* 2. 윗수 */}
        <div className="flex items-stretch justify-end">
          {topChars.map((ch, idx) => {
            const posFromRight = displayCols - 1 - idx;
            const isCrossed = Boolean(subBorrows?.crossedPos.has(posFromRight));
            return (
              <span
                key={idx}
                className={`inline-flex items-center justify-center ${slotWidth} text-center tabular-nums ${digitWeight} ${digitInk} ${digitTextSize} ${cellBorder(idx)}`}
              >
                {ch !== ' ' ? (
                  <span
                    className={
                      isCrossed
                        ? `line-through decoration-[1.8px] ${
                            isRedExample ? 'decoration-[#DC2626]' : 'decoration-[#1D4ED8]'
                          }`
                        : undefined
                    }
                  >
                    {ch}
                  </span>
                ) : (
                  '\u00A0'
                )}
              </span>
            );
          })}
          {unitLabel && (
            <span className={`${digitTextSize} ${digitWeight} ${digitInk} ml-1.5 min-w-[28px] text-left`}>
              {unitLabel}
            </span>
          )}
        </div>

        {/* 3. 아랫수 + 연산 기호 (기호와 숫자 사이에 항상 1칸의 공백 확보) */}
        <div className="flex items-stretch justify-end">
          {botChars.map((ch, idx) => (
            <span
              key={idx}
              className={`inline-flex items-center justify-center ${slotWidth} text-center tabular-nums ${digitWeight} ${digitInk} ${digitTextSize} pb-[2px] ${
                idx === 0 ? 'select-none' : cellBorder(idx)
              }`}
            >
              {idx === 0 ? opSign : ch !== ' ' ? ch : '\u00A0'}
            </span>
          ))}
          {unitLabel && (
            <span className={`${digitTextSize} ${digitWeight} ${digitInk} ml-1.5 min-w-[28px] text-left`}>
              {unitLabel}
            </span>
          )}
        </div>

        {/* 4. 가로 실선 */}
        <div
          className={`w-full ${
            showGuides
              ? 'border-b-[2px] border-[#0F172A] my-0'
              : workbookStyle
              ? 'border-b-[1.8px] border-stone-800 my-1'
              : 'border-b-2 border-stone-800 my-0.5'
          }`}
        />

        {/* 5. 답 적는 공간 (몇십몇×몇십몇은 3행 풀이: 부분곱 1 → 부분곱 2 → 가로선 → 최종 합) */}
        {renderMulSteps && mulPlan ? (
          <div className="flex flex-col items-end w-full">
            {showCarries && mulPlan.partialAddCarries.size > 0 && (
              <div className="flex items-stretch justify-end">
                {topChars.map((_, idx) => {
                  const posFromRight = displayCols - 1 - idx;
                  const marks = mulPlan.partialAddCarries.get(posFromRight) || [];
                  return (
                    <span
                      key={`padd-c-${idx}`}
                      className={`inline-flex items-end justify-center ${slotWidth} h-[11px] print:h-[9px] ${cellBorder(idx)}`}
                    >
                      {marks.length > 0 ? (
                        <span className={`font-sans tabular-nums font-bold ${carryTextClass} ${stepAnsColor}`}>
                          {marks[0]}
                        </span>
                      ) : null}
                    </span>
                  );
                })}
                {unitLabel && <span className="ml-1.5 min-w-[28px]" />}
              </div>
            )}
            {[mulPlan.partialRow1, mulPlan.partialRow2].map((rowStr, pIdx) => {
              const pChars = rowStr.padStart(displayCols, ' ').split('');
              return (
                <div key={`p-${pIdx}`} className="flex items-stretch justify-end">
                  {pChars.map((ch, idx) => (
                    <span
                      key={idx}
                      className={`inline-flex items-center justify-center ${slotWidth} text-center tabular-nums ${stepAnsColor} ${answerWeight} ${partialDigitSize} ${
                        pIdx === 0 ? 'pt-[2px]' : 'pb-[2px]'
                      } ${cellBorder(idx)}`}
                    >
                      {ch !== ' ' ? ch : '\u00A0'}
                    </span>
                  ))}
                  {unitLabel && <span className="ml-1.5 min-w-[28px]" />}
                </div>
              );
            })}
            <div className={`w-full border-b-[1.8px] ${stepBarColor} my-0`} />
            <div className="flex items-stretch justify-end">
              {ansChars.map((ch, idx) => (
                <span
                  key={idx}
                  className={`inline-flex items-center justify-center ${slotWidth} text-center tabular-nums ${stepAnsColor} ${answerWeight} ${digitTextSize} pt-[2px] pb-[1px] ${cellBorder(idx)}`}
                >
                  {ch !== ' ' ? ch : '\u00A0'}
                </span>
              ))}
              {unitLabel && (
                <span className={`${digitTextSize} ${digitWeight} ${digitInk} ml-1.5 min-w-[28px] text-left`}>
                  {unitLabel}
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className={`flex items-stretch justify-end ${showGuides ? '' : 'min-h-[32px]'}`}>
            {showAnswer ? (
              ansChars.map((ch, idx) => (
                <span
                  key={idx}
                  className={`inline-flex items-center justify-center ${slotWidth} text-center tabular-nums ${stepAnsColor} ${answerWeight} ${digitTextSize} ${
                    showGuides ? 'pt-[3px] pb-[2px]' : ''
                  } ${cellBorder(idx)}`}
                >
                  {ch !== ' ' ? ch : '\u00A0'}
                </span>
              ))
            ) : showGuides ? (
              ansChars.map((_, idx) => (
                <span
                  key={`ans-guide-${idx}`}
                  className={`inline-block ${slotWidth} ${
                    isTwoStepMul
                      ? size === 'compact'
                        ? 'h-[62px] print:h-[50px]'
                        : 'h-[76px] sm:h-[82px] print:h-[58px]'
                      : size === 'compact'
                      ? 'h-[32px] print:h-[26px]'
                      : 'h-[34px] sm:h-[36px] print:h-[26px]'
                  } ${cellBorder(idx)}`}
                />
              ))
            ) : workbookStyle && unitLabel ? (
              <span className="inline-flex items-center border-b border-dashed border-stone-300 print:border-stone-400 h-7">
                {ansChars.map((_, idx) => (
                  <span key={idx} className={`inline-block ${slotWidth}`}>
                    &nbsp;
                  </span>
                ))}
              </span>
            ) : (
              <div className="h-7"></div>
            )}
            {unitLabel && (
              <span className={`${digitTextSize} ${digitWeight} ${digitInk} ml-1.5 min-w-[28px] text-left`}>
                {unitLabel}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  // ----------------------------------------------------
  // 2. DIVISION (정통 초등 세로 나눗셈)
  //
  //        [ 몫 (Quotient) - 각 자릿수 바로 위에 정확히 정렬! ]
  //       ┌──────────────
  //    제수│ 피제수 (Dividend)
  // ----------------------------------------------------
  const dividendNum = problem.num1 ?? 0;
  const divisorNum = problem.num2 ?? 1;
  const dividendStr = dividendNum.toString();
  const divisorStr = divisorNum.toString();
  const quotientStr = (problem.answer ?? 0).toString();
  const numDigits = dividendStr.length; // e.g. 2 or 3 digits

  const dividendDigits = dividendStr.split('');
  // Pad quotient with leading spaces so each quotient digit aligns over the exact place value
  const paddedQuotient = quotientStr.padStart(numDigits, ' ').split('');
  const renderFullSteps = showAnswer && showLongDivisionSteps;
  const workRows = renderFullSteps ? buildLongDivisionWorkRows(dividendNum, divisorNum) : [];
  const stepColorClass = isRedExample
    ? 'text-[#DC2626]'
    : WORKSHEET_STYLE.answerText;
  const stepBorderHex = isRedExample ? '#DC2626' : '#1D4ED8';
  const stepRowTextSize =
    workRows.length >= 5
      ? size === 'compact'
        ? pinsetArithmetic
          ? 'text-[16px] sm:text-[16.5px] print:text-[13.5px] leading-[1.14]'
          : 'text-[15.5px] sm:text-[16px] print:text-[13px] leading-[1.15]'
        : pinsetArithmetic
        ? 'text-[18px] sm:text-[18.5px] print:text-[14.5px] leading-[1.15]'
        : 'text-[17px] sm:text-[17.5px] print:text-[14px] leading-[1.15]'
      : `${digitTextSize} leading-[1.2]`;
  const divisorColMinW = pinsetArithmetic ? 'min-w-[26px]' : 'min-w-[24px]';
  const divBracketBorder = 'border-[#0F172A]';

  return (
    <div className="inline-flex flex-col select-none font-sans tabular-nums pt-0 pb-1">
      {/* 1. Top: Quotient Row - Each digit positioned directly above its place-value column */}
      <div className="flex items-end">
        {/* Spacer for divisor width + right padding */}
        <div className={`${divisorColMinW} shrink-0 text-transparent select-none pr-1.5 text-left ${digitWeight} ${digitTextSize}`}>
          {divisorStr}
        </div>

        {/* Quotient area: Left border spacer (matching bracket's border-l-2 and px-1) */}
        <div
          className={`border-l-2 border-l-transparent px-1 flex items-stretch ${
            renderFullSteps && size === 'compact'
              ? 'min-h-[22px]'
              : pinsetArithmetic
              ? 'min-h-[26px] print:min-h-[22px]'
              : 'min-h-[26px]'
          }`}
        >
          {showAnswer ? (
            <div className="flex items-stretch">
              {paddedQuotient.map((qChar, idx) => (
                <span
                  key={idx}
                  className={`inline-flex items-center justify-center ${slotWidth} text-center tabular-nums ${answerWeight} ${stepColorClass} ${
                    renderFullSteps && workRows.length >= 5
                      ? stepRowTextSize
                      : digitTextSize
                  } ${pinsetArithmetic && idx > 0 ? guideDivider : ''}`}
                >
                  {qChar !== ' ' ? qChar : '\u00A0'}
                </span>
              ))}
              {problem.hasRemainder && !renderFullSteps && (
                <span className={`text-xs font-sans ${WORKSHEET_STYLE.answerText} ${answerWeight} ml-1.5 whitespace-nowrap self-center`}>
                  (나머지 {problem.remainder})
                </span>
              )}
            </div>
          ) : pinsetArithmetic ? (
            <div className="flex items-stretch">
              {paddedQuotient.map((_, idx) => (
                <span
                  key={`q-guide-${idx}`}
                  className={`inline-block ${slotWidth} h-[26px] print:h-[22px] ${
                    idx > 0 ? guideDivider : ''
                  }`}
                />
              ))}
            </div>
          ) : (
            <div className="min-h-[26px]"></div>
          )}
        </div>
      </div>

      {/* 2. Middle: Divisor, Division Bracket, Dividend */}
      <div className="flex items-center">
        {/* Divisor (제수) */}
        <div
          className={`${divisorColMinW} shrink-0 tabular-nums ${digitWeight} ${digitInk} text-left pr-1.5 ${
            renderFullSteps && workRows.length >= 5
              ? stepRowTextSize
              : digitTextSize
          }`}
        >
          {divisorStr}
        </div>

        {/* Authentic Division bracket: Left bar (2px) and top horizontal line (2px) */}
        <div className={`relative border-t-2 border-l-2 ${divBracketBorder} rounded-tl-sm px-1 pt-0.5 pb-0.5 flex items-stretch`}>
          {dividendDigits.map((dChar, idx) => (
            <span
              key={idx}
              className={`inline-flex items-center justify-center ${slotWidth} text-center tabular-nums ${digitWeight} ${digitInk} ${
                renderFullSteps && workRows.length >= 5
                  ? stepRowTextSize
                  : digitTextSize
              } ${pinsetArithmetic && idx > 0 ? guideDivider : ''}`}
            >
              {dChar}
            </span>
          ))}
        </div>
      </div>

      {/* 3. Bottom: Full red long-division steps down to remainder OR open calculation workspace */}
      {renderFullSteps ? (
        <div className={`flex flex-col ${pinsetArithmetic ? 'mt-0' : 'mt-0.5'}`}>
          {workRows.map((row, rIdx) => {
            const cells = Array<string>(numDigits).fill(' ');
            const chars = row.text.split('');
            const startCol = Math.max(0, row.endCol - chars.length + 1);
            chars.forEach((ch, cIdx) => {
              const targetCol = startCol + cIdx;
              if (targetCol < numDigits) {
                cells[targetCol] = ch;
              }
            });

            return (
              <div key={rIdx} className="flex items-center">
                {/* Spacer matching divisor column */}
                <div
                  className={`${divisorColMinW} shrink-0 text-transparent select-none pr-1.5 text-left ${digitWeight} ${stepRowTextSize}`}
                >
                  {divisorStr}
                </div>

                {/* Aligned digit row matching dividend columns with explicit subtraction line */}
                <div
                  className={`border-l-2 border-l-transparent px-1 flex items-stretch ${
                    row.drawLineBelow ? 'pb-[2px] mb-[1px]' : ''
                  }`}
                  style={
                    row.drawLineBelow
                      ? { borderBottom: `1.8px solid ${stepBorderHex}` }
                      : undefined
                  }
                >
                  {cells.map((ch, cIdx) => (
                    <span
                      key={cIdx}
                      className={`inline-flex items-center justify-center ${slotWidth} text-center tabular-nums ${answerWeight} ${stepColorClass} ${stepRowTextSize} ${
                        pinsetArithmetic && cIdx > 0 ? guideDivider : ''
                      }`}
                    >
                      {ch !== ' ' ? ch : '\u00A0'}
                    </span>
                  ))}
                </div>

                {row.kind === 'remainder' && problem.hasRemainder && (
                  <span
                    className={`ml-1.5 text-[10.5px] print:text-[9px] font-bold whitespace-nowrap ${stepColorClass}`}
                  >
                    ← 나머지
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ) : pinsetArithmetic ? (
        <div className="flex items-stretch">
          <div className={`${divisorColMinW} shrink-0 text-transparent select-none pr-1.5 text-left ${digitWeight} ${digitTextSize}`}>
            {divisorStr}
          </div>
          <div className="border-l-2 border-l-transparent px-1 flex items-stretch">
            {dividendDigits.map((_, idx) => (
              <span
                key={`div-guide-${idx}`}
                className={`inline-block ${slotWidth} ${
                  size === 'compact'
                    ? 'h-[86px] print:h-[74px]'
                    : dividendStr.length >= 3
                    ? 'h-[98px] sm:h-[106px] print:h-[78px]'
                    : 'h-[82px] sm:h-[88px] print:h-[66px]'
                } ${idx > 0 ? guideDivider : ''}`}
              />
            ))}
          </div>
        </div>
      ) : (
        <div
          className={`vertical-div-workspace pl-9 mt-1 ${
            size === 'compact' ? 'vertical-div-workspace-compact' : ''
          }`}
          style={
            {
              '--div-space-h':
                size === 'compact'
                  ? '56px'
                  : problem.stage === 5
                  ? '165px'
                  : problem.stage === 4
                  ? '120px'
                  : dividendStr.length >= 3
                  ? '76px'
                  : '52px',
            } as React.CSSProperties
          }
        ></div>
      )}
    </div>
  );
};
