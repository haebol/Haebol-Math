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
  size?: 'normal' | 'large' | 'compact';
  studentAnswer?: string;
  onAnswerChange?: (val: string) => void;
  isPrint?: boolean;
  workbookStyle?: boolean;
}

/**
 * Elementary school vertical math component (초등 정통 세로셈)
 * - Unified to WORKSHEET_STYLE master font size, weight (500), and color (#111827)
 */
export const VerticalMath: React.FC<VerticalMathProps> = ({
  problem,
  showAnswer = false,
  size = 'normal',
  workbookStyle = false,
}) => {
  const slotWidth = size === 'large' ? 'w-8' : size === 'compact' ? 'w-5' : 'w-6 sm:w-[26px]';
  const digitTextSize =
    size === 'large'
      ? 'text-[21px] sm:text-[22px] print:text-[18px]'
      : size === 'compact'
      ? WORKSHEET_STYLE.size3x3
      : WORKSHEET_STYLE.size2x5;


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
          <div className={`flex items-baseline justify-end ${digitTextSize} font-medium text-[#111827] leading-snug`}>
            <span className="w-5 mr-1 shrink-0" />
            <span className={`inline-block ${majorValW} text-right tabular-nums font-medium text-[#111827]`}>
              {c.val1Major > 0 ? c.val1Major : ''}
            </span>
            <span className={`inline-block font-sans ${digitTextSize} font-medium text-[#111827] ml-1 mr-3 text-left ${majorUnitW}`}>
              {c.val1Major > 0 ? c.unitMajor : ''}
            </span>
            <span className={`inline-block ${minorValW} text-right tabular-nums font-medium text-[#111827]`}>
              {c.val1Minor > 0 ? c.val1Minor : ''}
            </span>
            <span className={`inline-block font-sans ${digitTextSize} font-medium text-[#111827] ml-1 text-left ${minorUnitW}`}>
              {c.val1Minor > 0 ? c.unitMinor : ''}
            </span>
          </div>

          {/* Bottom Operand */}
          <div className={`flex items-baseline justify-end ${digitTextSize} font-medium text-[#111827] leading-snug`}>
            <span className={`w-5 mr-1 shrink-0 text-center text-[#111827] font-sans font-medium ${digitTextSize} select-none`}>
              {compoundOp}
            </span>
            <span className={`inline-block ${majorValW} text-right tabular-nums font-medium text-[#111827]`}>
              {c.val2Major > 0 ? c.val2Major : ''}
            </span>
            <span className={`inline-block font-sans ${digitTextSize} font-medium text-[#111827] ml-1 mr-3 text-left ${majorUnitW}`}>
              {c.val2Major > 0 ? c.unitMajor : ''}
            </span>
            <span className={`inline-block ${minorValW} text-right tabular-nums font-medium text-[#111827]`}>
              {c.val2Minor > 0 ? c.val2Minor : ''}
            </span>
            <span className={`inline-block font-sans ${digitTextSize} font-medium text-[#111827] ml-1 text-left ${minorUnitW}`}>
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
            <span className={`inline-block font-sans ${digitTextSize} font-medium text-[#111827] ml-1 mr-3 text-left ${majorUnitW}`}>
              {!showAnswer || c.ansMajor > 0 ? c.unitMajor : ''}
            </span>
            <span className={`inline-flex items-center justify-end ${minorValW} h-[30px] border-b border-dashed border-stone-300 print:border-stone-400`}>
              {showAnswer && c.ansMinor > 0 && (
                <span className={`tabular-nums ${digitTextSize} ${WORKSHEET_STYLE.answerText}`}>
                  {c.ansMinor}
                </span>
              )}
            </span>
            <span className={`inline-block font-sans ${digitTextSize} font-medium text-[#111827] ml-1 text-left ${minorUnitW}`}>
              {!showAnswer || c.ansMinor > 0 ? c.unitMinor : ''}
            </span>
          </div>
        </div>
      );
    }

    return (
      <div className="inline-flex flex-col items-end select-none font-sans tabular-nums py-1">
        {/* Top Operand */}
        <div className={`flex items-baseline justify-end ${digitTextSize} font-medium text-[#111827]`}>
          <span className="w-5 sm:w-6 mr-1 shrink-0" />
          <span className={`inline-block ${majorValW} text-right tabular-nums font-medium text-[#111827]`}>
            {c.val1Major > 0 ? c.val1Major : ''}
          </span>
          <span className={`inline-block font-sans ${digitTextSize} font-medium text-[#111827] ml-1 mr-3 sm:mr-4 text-left ${majorUnitW}`}>
            {c.val1Major > 0 ? c.unitMajor : ''}
          </span>
          <span className={`inline-block ${minorValW} text-right tabular-nums font-medium text-[#111827]`}>
            {c.val1Minor > 0 ? c.val1Minor : ''}
          </span>
          <span className={`inline-block font-sans ${digitTextSize} font-medium text-[#111827] ml-1 text-left ${minorUnitW}`}>
            {c.val1Minor > 0 ? c.unitMinor : ''}
          </span>
        </div>

        {/* Bottom Operand */}
        <div className={`flex items-baseline justify-end ${digitTextSize} font-medium text-[#111827]`}>
          <span className={`w-5 sm:w-6 mr-1 shrink-0 text-center text-[#111827] font-sans font-medium ${digitTextSize} select-none`}>
            {compoundOp}
          </span>
          <span className={`inline-block ${majorValW} text-right tabular-nums font-medium text-[#111827]`}>
            {c.val2Major > 0 ? c.val2Major : ''}
          </span>
          <span className={`inline-block font-sans ${digitTextSize} font-medium text-[#111827] ml-1 mr-3 sm:mr-4 text-left ${majorUnitW}`}>
            {c.val2Major > 0 ? c.unitMajor : ''}
          </span>
          <span className={`inline-block ${minorValW} text-right tabular-nums font-medium text-[#111827]`}>
            {c.val2Minor > 0 ? c.val2Minor : ''}
          </span>
          <span className={`inline-block font-sans ${digitTextSize} font-medium text-[#111827] ml-1 text-left ${minorUnitW}`}>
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
              <span className={`inline-block ${majorValW} text-right tabular-nums font-medium`}>
                {c.ansMajor > 0 ? c.ansMajor : ''}
              </span>
              <span className={`inline-block font-sans ${digitTextSize} font-medium text-[#111827] ml-1 mr-3 sm:mr-4 text-left ${majorUnitW}`}>
                {c.ansMajor > 0 ? c.unitMajor : ''}
              </span>
              <span className={`inline-block ${minorValW} text-right tabular-nums font-medium`}>
                {c.ansMinor > 0 ? c.ansMinor : ''}
              </span>
              <span className={`inline-block font-sans ${digitTextSize} font-medium text-[#111827] ml-1 text-left ${minorUnitW}`}>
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

    // (1) 소수의 나눗셈 세로셈 (제수 ┌ 피제수, 몫은 지붕 위)
    if (dm.op === '÷') {
      const dividendStr = String(dm.topStr).trim();
      const divisorStr = String(dm.bottomStr).trim();
      const quotientStr = String(dm.ansStr).trim();
      const workspaceMinH = size === 'compact' ? '44px' : '90px';

      return (
        <div className="inline-flex flex-col select-none font-sans tabular-nums pt-0 pb-1">
          {/* Top: Quotient Row */}
          <div className="flex items-end">
            <div
              className={`min-w-[24px] shrink-0 text-transparent select-none pr-1.5 text-right ${digitTextSize}`}
            >
              {divisorStr}
            </div>
            <div className="border-l-2 border-transparent px-2.5 flex items-center justify-end min-w-[78px] min-h-[26px]">
              {showAnswer ? (
                <span
                  className={`tabular-nums tracking-[0.12em] ${WORKSHEET_STYLE.answerText} ${digitTextSize}`}
                >
                  {quotientStr}
                </span>
              ) : (
                <div className="min-h-[26px]" />
              )}
            </div>
          </div>

          {/* Middle: Divisor + Bracket + Dividend */}
          <div className="flex items-center">
            <div
              className={`min-w-[24px] shrink-0 tabular-nums font-medium text-[#111827] text-right pr-1.5 ${digitTextSize}`}
            >
              {divisorStr}
            </div>
            <div className="relative border-t-2 border-l-2 border-stone-800 rounded-tl-sm px-2.5 pt-0.5 pb-0.5 min-w-[78px] flex items-center justify-end">
              <span
                className={`tabular-nums tracking-[0.14em] font-medium text-[#111827] ${digitTextSize}`}
              >
                {dividendStr}
              </span>
            </div>
          </div>

          {/* Bottom: Long-division workspace */}
          <div className="pl-9 mt-1" style={{ minHeight: workspaceMinH }} />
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

      const renderMulRow = (
        cells: DigitCell[],
        opLabel: string,
        textColorClass: string
      ) => (
        <div className="flex items-center justify-end">
          <span
            className={`w-4 mr-1 text-left text-[#111827] font-sans font-medium ${digitTextSize} select-none`}
          >
            {opLabel}
          </span>
          {padCells(cells).map((cell, idx) => (
            <span
              key={idx}
              className={`relative inline-flex items-baseline justify-center ${mulSlotWidth} text-center tabular-nums font-medium ${textColorClass} ${digitTextSize}`}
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
          {renderMulRow(topCells, '', 'text-[#111827]')}
          {renderMulRow(botCells, '×', 'text-[#111827]')}
          <div className="w-full border-b-2 border-stone-800 my-0.5" />
          <div className="min-h-[32px] flex items-center justify-end">
            {showAnswer ? (
              renderMulRow(ansCells, '', WORKSHEET_STYLE.answerText)
            ) : (
              <div className={size === 'compact' ? 'h-9' : 'h-10'} />
            )}
          </div>
        </div>
      );
    }

    // (3) 소수의 덧셈·뺄셈 세로셈 (소수점 일직선 정렬 — 4-2 3단원 기존 유지)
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
    const showDotCol = maxFrac > 0;

    const renderRow = (
      part: { intPart: string; fracPart: string; hasDot: boolean },
      opLabel: string,
      textColorClass: string,
      isHiddenAnswer = false
    ) => {
      const intChars = part.intPart.padStart(maxInt, ' ').split('');
      const fracChars = part.fracPart.padEnd(maxFrac, ' ').split('');
      return (
        <div className="flex items-center justify-end">
          <span className={`w-4 mr-1 text-left text-[#111827] font-sans font-medium ${digitTextSize} select-none`}>
            {opLabel}
          </span>
          {!isHiddenAnswer ? (
            <>
              {intChars.map((ch, idx) => (
                <span
                  key={`i-${idx}`}
                  className={`inline-block ${slotWidth} text-center tabular-nums font-medium ${textColorClass} ${digitTextSize}`}
                >
                  {ch !== ' ' ? ch : '\u00A0'}
                </span>
              ))}
              {showDotCol && (
                <span
                  className={`inline-block w-2.5 text-center font-medium ${textColorClass} ${digitTextSize}`}
                >
                  {part.hasDot ? '.' : '\u00A0'}
                </span>
              )}
              {fracChars.map((ch, idx) => (
                <span
                  key={`f-${idx}`}
                  className={`inline-block ${slotWidth} text-center tabular-nums font-medium ${textColorClass} ${digitTextSize}`}
                >
                  {ch !== ' ' ? ch : '\u00A0'}
                </span>
              ))}
            </>
          ) : (
            <div className="h-7" />
          )}
        </div>
      );
    };

    return (
      <div className="inline-flex flex-col items-end select-none font-sans tabular-nums py-0.5">
        {renderRow(top, '', 'text-[#111827]')}
        {renderRow(bot, opSign, 'text-[#111827]')}
        <div className="w-full border-b-2 border-stone-800 my-0.5" />
        <div className="min-h-[32px] flex items-center justify-end">
          {showAnswer
            ? renderRow(ans, '', WORKSHEET_STYLE.answerText)
            : <div className="h-7" />}
        </div>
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
    const numDigits = Math.max(num1Str.length, num2Str.length, ansStr.length);

    const pad1 = num1Str.padStart(numDigits, ' ').split('');
    const pad2 = num2Str.padStart(numDigits, ' ').split('');
    const padAns = ansStr.padStart(numDigits, ' ').split('');

    return (
      <div className="inline-flex flex-col items-end select-none font-sans tabular-nums py-0.5">
        {/* Top Operand Row */}
        <div className="flex items-center justify-end">
          <span className="w-4 mr-1"></span>
          {pad1.map((ch, idx) => (
            <span
              key={idx}
              className={`inline-block ${slotWidth} text-center tabular-nums font-medium text-[#111827] ${digitTextSize}`}
            >
              {ch !== ' ' ? ch : '\u00A0'}
            </span>
          ))}
          {unitLabel && <span className={`${digitTextSize} font-medium text-[#111827] ml-1.5 min-w-[28px] text-left`}>{unitLabel}</span>}
        </div>

        {/* Bottom Operand Row with operator sign */}
        <div className="flex items-center justify-end">
          <span className={`w-4 mr-1 text-left text-[#111827] font-sans font-medium ${digitTextSize} select-none`}>{opSign}</span>
          {pad2.map((ch, idx) => (
            <span
              key={idx}
              className={`inline-block ${slotWidth} text-center tabular-nums font-medium text-[#111827] ${digitTextSize}`}
            >
              {ch !== ' ' ? ch : '\u00A0'}
            </span>
          ))}
          {unitLabel && <span className={`${digitTextSize} font-medium text-[#111827] ml-1.5 min-w-[28px] text-left`}>{unitLabel}</span>}
        </div>

        {/* Dividing Line */}
        <div className={`w-full ${workbookStyle ? 'border-b-[1.8px] border-stone-800 my-1' : 'border-b-2 border-stone-800 my-0.5'}`} />

        {/* Answer Row (Place-value aligned directly under digits) */}
        <div className="flex items-center justify-end min-h-[32px]">
          <span className="w-4 mr-1"></span>
          {showAnswer ? (
            padAns.map((ch, idx) => (
              <span
                key={idx}
                className={`inline-block ${slotWidth} text-center tabular-nums ${WORKSHEET_STYLE.answerText} ${digitTextSize}`}
              >
                {ch !== ' ' ? ch : '\u00A0'}
              </span>
            ))
          ) : workbookStyle && unitLabel ? (
            <span className="inline-flex items-center border-b border-dashed border-stone-300 print:border-stone-400 h-7">
              {padAns.map((_, idx) => (
                <span key={idx} className={`inline-block ${slotWidth}`}>
                  &nbsp;
                </span>
              ))}
            </span>
          ) : (
            <div className="h-7"></div>
          )}
          {unitLabel && (
            <span className={`${digitTextSize} font-medium text-[#111827] ml-1.5 min-w-[28px] text-left`}>
              {unitLabel}
            </span>
          )}
        </div>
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
  const dividendStr = (problem.num1 ?? 0).toString();
  const divisorStr = (problem.num2 ?? 1).toString();
  const quotientStr = (problem.answer ?? 0).toString();
  const numDigits = dividendStr.length; // e.g. 2 or 3 digits

  const dividendDigits = dividendStr.split('');
  // Pad quotient with leading spaces so each quotient digit aligns over the exact place value
  // e.g. dividend "24", quotient "8" -> padded: [" ", "8"] (8 is right above 4)
  // e.g. dividend "144", quotient "48" -> padded: [" ", "4", "8"] (4 over 4, 8 over 4)
  // e.g. dividend "324", quotient "162" -> padded: ["1", "6", "2"] (1 over 3, 6 over 2, 2 over 4)
  const paddedQuotient = quotientStr.padStart(numDigits, ' ').split('');

  return (
    <div className="inline-flex flex-col select-none font-sans tabular-nums pt-0 pb-1">
      {/* 1. Top: Quotient Row - Each digit positioned directly above its place-value column */}
      <div className="flex items-end">
        {/* Spacer for divisor width + right padding */}
        <div className={`min-w-[22px] shrink-0 text-transparent select-none pr-1.5 text-left ${digitTextSize}`}>
          {divisorStr}
        </div>

        {/* Quotient area: Left border spacer (matching bracket's border-l-2 and px-1) */}
        <div className="border-l-2 border-transparent px-1 flex items-center min-h-[26px]">
          {showAnswer ? (
            <div className="flex items-center">
              {paddedQuotient.map((qChar, idx) => (
                <span
                  key={idx}
                  className={`inline-block ${slotWidth} text-center tabular-nums ${WORKSHEET_STYLE.answerText} ${digitTextSize}`}
                >
                  {qChar !== ' ' ? qChar : '\u00A0'}
                </span>
              ))}
              {problem.hasRemainder && (
                <span className={`text-xs font-sans ${WORKSHEET_STYLE.answerText} ml-1.5 whitespace-nowrap self-center`}>
                  (나머지 {problem.remainder})
                </span>
              )}
            </div>
          ) : (
            <div className="min-h-[26px]"></div>
          )}
        </div>
      </div>

      {/* 2. Middle: Divisor, Division Bracket, Dividend */}
      <div className="flex items-center">
        {/* Divisor (제수) */}
        <div className={`min-w-[22px] shrink-0 tabular-nums font-medium text-[#111827] text-left pr-1.5 ${digitTextSize}`}>
          {divisorStr}
        </div>

        {/* Authentic Division bracket: Left bar (2px) and top horizontal line (2px) */}
        <div className="relative border-t-2 border-l-2 border-stone-800 rounded-tl-sm px-1 pt-0.5 pb-0.5 flex items-center">
          {dividendDigits.map((dChar, idx) => (
            <span
              key={idx}
              className={`inline-block ${slotWidth} text-center tabular-nums font-medium text-[#111827] ${digitTextSize}`}
            >
              {dChar}
            </span>
          ))}
        </div>
      </div>

      {/* 3. Bottom: Calculation workspace (CSS var lets 3x3 and @media print flex cleanly without overflow) */}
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
    </div>
  );
};
