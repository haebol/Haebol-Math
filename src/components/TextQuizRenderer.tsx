/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Problem } from '../types/math';
import { renderTextWithFractions } from '../utils/fraction';
import { FractionVisualSvg } from './FractionVisualSvg';
import { MathVisualSvg } from './MathVisualSvg';
import { WORKSHEET_STYLE } from './masterCardStyle';

interface TextQuizRendererProps {
  problem: Problem;
  showAnswer?: boolean;
  studentAnswer?: string;
  onAnswerChange?: (val: string) => void;
  isPrint?: boolean;
  hideHeaderEquationPrompt?: boolean;
  isCompact3x3?: boolean;
}

interface AnswerBoxSpec {
  kind: 'fraction' | 'mixed-fraction' | 'number' | 'text';
  displayAnswer: string;
  unitSuffix: string;
}

const SIMPLE_UNITS_PATTERN =
  '(개|묶음|명|장|자루|봉지|조각|마리|권|송이|병|컵|배|원|%|살|회|층|칸|곳|시|분|초|cm|mm|m|km|mL|L|g|kg|t)';

/**
 * Automatically determines the best answer box shape & unit suffix
 * for elementary word problems (fraction box, mixed-fraction box, number + unit, or text box).
 */
function analyzeWordProblemAnswerBox(
  answerStr: string,
  questionText: string
): AnswerBoxSpec {
  const trimmedAns = String(answerStr || '').trim();

  // 1. Pure fraction (e.g. "3/5", "7/4")
  if (/^\d+\/\d+$/.test(trimmedAns)) {
    return {
      kind: 'fraction',
      displayAnswer: trimmedAns,
      unitSuffix: '',
    };
  }

  // 2. Mixed fraction (e.g. "1과 2/3", "2와 1/4", "2 1/4")
  if (/^\d+(?:[과와]\s*|\s+)\d+\/\d+$/.test(trimmedAns)) {
    return {
      kind: 'mixed-fraction',
      displayAnswer: trimmedAns,
      unitSuffix: '',
    };
  }

  // 3. Number with a single trailing unit in answerStr (e.g. "12개", "500 mL", "3묶음")
  const ansUnitRegex = new RegExp(`^(\\d+(?:\\.\\d+)?)\\s*${SIMPLE_UNITS_PATTERN}$`);
  const ansUnitMatch = trimmedAns.match(ansUnitRegex);
  if (ansUnitMatch) {
    return {
      kind: 'number',
      displayAnswer: ansUnitMatch[1],
      unitSuffix: ansUnitMatch[2],
    };
  }

  // 4. Bare number — check if the question explicitly asks "몇 <단위>일까요?"
  if (/^\d+(?:\.\d+)?$/.test(trimmedAns)) {
    const qUnitRegex = new RegExp(
      `몇\\s*${SIMPLE_UNITS_PATTERN}(?:일까요|인가요|입니까|일지|인지|\\?)`
    );
    const qUnitMatch = questionText.match(qUnitRegex);
    return {
      kind: 'number',
      displayAnswer: trimmedAns,
      unitSuffix: qUnitMatch ? qUnitMatch[1] : '',
    };
  }

  // 5. Text or compound answer (e.g. "가분수", "진분수", "원의 중심", "2 kg 300 g")
  return {
    kind: 'text',
    displayAnswer: trimmedAns,
    unitSuffix: '',
  };
}

/**
 * Renders pure math equations (e.g. "1/5 + 3/5 =", "2와 4/8 =", "6 + 3 =")
 * with generous symmetric horizontal breathing room around operators (+, −, =, ×, ÷)
 * so flex containers never collapse spaces between fractions and operators.
 */
function renderEquationWithFractions(expr: string): React.ReactNode {
  const parts = expr.split(/(\s*[+−\-=×÷]\s*)/g);
  return parts.map((part, idx) => {
    if (!part) return null;
    const trimmedOp = part.trim();
    if (/^[+−\-=×÷]$/.test(trimmedOp)) {
      const displayOp = trimmedOp === '-' ? '−' : trimmedOp;
      return (
        <span
          key={`op-${idx}`}
          className="inline-block mx-2 sm:mx-2.5 print:mx-1.5 leading-none select-none"
        >
          {displayOp}
        </span>
      );
    }
    return (
      <React.Fragment key={`seg-${idx}`}>
        {renderTextWithFractions(part)}
      </React.Fragment>
    );
  });
}

/**
 * Elementary math quiz renderer:
 * - Pure equations ending with '=' keep clean open writing space behind '=' (no cramped box)
 * - Mid-sentence inline blanks ([ ] / □) render as soft rounded boxes (taller when answer is a fraction)
 * - Standalone horizontal word problems automatically anchor a clean bottom-right `답: [   ]` box
 *   (fraction guide bar for fractions, auto unit suffix for unit questions, open workspace above)
 * - Comparison (○) and choice-circle (`O 하세요`) questions keep direct mark-on-item UI
 */
export const TextQuizRenderer: React.FC<TextQuizRendererProps> = ({
  problem,
  showAnswer = false,
  hideHeaderEquationPrompt = false,
  isCompact3x3 = false,
}) => {
  const rawText = (problem.questionText || problem.displayStr || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/\s*\(\s*○\s*안에\s*알맞은\s*부호\s*\)/g, '')
    .replace(/\s*\(\s*알맞은\s*>\s*,\s*<\s*를\s*쓰세요\s*\)/g, '')
    .replace(/\[\s*○\s*\]/g, '○')
    .replace(/\[\s*>\s*\/\s*<\s*\]/g, '○');
  const answerStr = String(problem.answerStr || '');

  // Detect blanks like [     ], [ ], or □
  const blankRegex = /(\[[^\]]*\]|□)/g;
  const hasInlineBlank = blankRegex.test(rawText);
  const trimmed = rawText.trim();
  const isEquationEndingWithEqual = trimmed.endsWith('=');
  const isComparisonQuestion =
    rawText.includes('○') &&
    !(problem.choiceItems && problem.choiceItems.length > 0) &&
    !rawText.includes('○표') &&
    !rawText.includes('○ 하세요');

  // Helper for balanced inline blank width (compact baseline matching 3-2 Unit 2, expanding for longer answers)
  const getInlineBoxWidthClass = (ansText: string, isFrac: boolean, isMixedFrac: boolean = false) => {
    if (isMixedFrac) return 'min-w-[92px] sm:min-w-[100px] print:min-w-[82px]';
    if (isFrac) return 'min-w-[66px] sm:min-w-[72px] print:min-w-[58px]';
    const len = ansText ? String(ansText).trim().length : 2;
    if (len <= 2) return 'min-w-[48px] sm:min-w-[54px] print:min-w-[42px]';
    if (len <= 4) return 'min-w-[72px] sm:min-w-[82px] print:min-w-[64px]';
    if (len <= 7) return 'min-w-[100px] sm:min-w-[114px] print:min-w-[88px]';
    return 'min-w-[132px] sm:min-w-[152px] print:min-w-[116px]';
  };

  // Master typography tokens from MasterQuestionCard
  const unifiedEqSize = isCompact3x3 ? WORKSHEET_STYLE.size3x3 : WORKSHEET_STYLE.size2x5;
  const unifiedWordSize = isCompact3x3 ? WORKSHEET_STYLE.wordSize3x3 : WORKSHEET_STYLE.wordSize2x5;
  const isWordText = /[가-힣a-zA-Z]/.test(rawText);
  const unifiedTextSize = isWordText ? unifiedWordSize : unifiedEqSize;

  // 1. Special Case: Handwriting practice (따라 써 보세요)
  if (rawText.includes('따라 써 보세요') || rawText.includes('따라써보세요')) {
    const isWeightTrace = rawText.includes('kg') || rawText.includes('g') || rawText.includes('t');
    const isCapacityTrace = rawText.includes('mL') || rawText.includes('L');

    return (
      <div className="w-full h-full flex-1 flex flex-col justify-between py-1">
        <p className={`font-sans tabular-nums font-medium tracking-normal ${unifiedTextSize} text-[#111827] leading-[1.5] break-keep`}>
          {renderTextWithFractions(rawText.replace(/\s*\(\s*[^)]+\s*\)\s*$/, ''))}
        </p>

        {/* Clean Handwriting Guide Line */}
        <div className="mt-2.5 w-full h-12 sm:h-14 border-b border-dashed border-stone-400 print:border-stone-500 flex items-center justify-around text-xl sm:text-2xl font-medium select-none">
          {isWeightTrace ? (
            <>
              <span className="text-stone-400 font-mono">kg</span>
              <span className="text-stone-300">|</span>
              <span className="text-stone-400 font-mono">g</span>
              <span className="text-stone-300">|</span>
              <span className="text-stone-400 font-mono">t</span>
            </>
          ) : isCapacityTrace ? (
            <>
              <span className="text-stone-400 font-mono">mL</span>
              <span className="text-stone-300">|</span>
              <span className="text-stone-400 font-mono">L</span>
            </>
          ) : (
            <span className="text-stone-400 font-mono">{renderTextWithFractions(answerStr)}</span>
          )}
        </div>
      </div>
    );
  }

  // 2. Special Case: Reading practice (읽어보세요)
  if (rawText.includes('읽어보세요')) {
    return (
      <div className="w-full h-full flex-1 flex flex-col justify-start py-1">
        <p className={`font-sans tabular-nums font-medium tracking-normal ${unifiedTextSize} text-[#111827] leading-[1.5] break-keep`}>
          {renderTextWithFractions(rawText)}
        </p>
        {showAnswer && (
          <div className={`mt-2 ${unifiedTextSize} font-medium text-[#1D4ED8] flex items-center`}>
            {renderTextWithFractions(answerStr)}
          </div>
        )}
        <div className="calc-space flex-1 w-full pointer-events-none min-h-[24px] print:min-h-[8mm]" />
      </div>
    );
  }

  // 3. Equation ending with '=' without inline blank
  //    - Single-line: e.g. "3 × 7 =", "450 + 950 ="
  //    - Multi-line prompt + equation: e.g. "대분수로 바꾸기\n3/2 ="
  if (isEquationEndingWithEqual && !hasInlineBlank) {
    const eqLines = trimmed.split('\n').map(l => l.trim()).filter(Boolean);
    const targetEqLine = eqLines[eqLines.length - 1] || trimmed;
    const isLongCompactEq = isCompact3x3 && targetEqLine.length >= 18;
    const effectiveEqSize = isLongCompactEq
      ? 'text-[15px] sm:text-[15.5px] print:text-[13px]'
      : unifiedEqSize;
    const numericEqSizeClass = `${effectiveEqSize} font-medium text-[#111827]`;
    const numericEqAnsClass = `text-[#1D4ED8] font-medium ${effectiveEqSize}`;

    if (eqLines.length > 1) {
      const promptLines = eqLines.slice(0, -1);
      const equationLine = eqLines[eqLines.length - 1];
      return (
        <div className="w-full flex-1 flex flex-col justify-start py-0.5 gap-1 min-w-0">
          {!hideHeaderEquationPrompt &&
            promptLines.map((pLine, pIdx) => (
              <div
                key={pIdx}
                className={`font-sans tabular-nums font-medium tracking-normal ${unifiedTextSize} text-[#111827] leading-[1.45] break-keep`}
              >
                {renderTextWithFractions(pLine)}
              </div>
            ))}
          <div className="w-full flex items-center justify-start pt-0.5 min-w-0 max-w-full overflow-x-auto no-scrollbar">
            <div
              className={`equation-row flex items-center flex-nowrap whitespace-nowrap gap-1 font-sans tabular-nums tracking-normal select-none min-w-0 ${numericEqSizeClass}`}
            >
              <span className="equation-expr flex items-center shrink-0 whitespace-nowrap">
                {renderEquationWithFractions(equationLine)}
              </span>
              {showAnswer ? (
                <span className={`${numericEqAnsClass} flex items-center shrink-0`}>
                  {renderTextWithFractions(answerStr)}
                </span>
              ) : (
                <span className="inline-block w-14 sm:w-16 shrink-0 select-none">&nbsp;</span>
              )}
            </div>
          </div>
          {problem.fractionVisual && (
            <div className="mt-1.5 shrink-0">
              <FractionVisualSvg spec={problem.fractionVisual} />
            </div>
          )}
          {problem.mathVisual && (
            <div className="mt-1.5 shrink-0">
              <MathVisualSvg spec={problem.mathVisual} showAnswer={showAnswer} compact variantSeed={problem.id} />
            </div>
          )}
          <div
            className={`calc-space flex-1 w-full pointer-events-none ${
              problem.fractionVisual || problem.mathVisual
                ? 'calc-space-compact min-h-[12px] print:min-h-[4mm]'
                : 'min-h-[28px] print:min-h-[10mm]'
            }`}
          />
        </div>
      );
    }

    return (
      <div className="w-full flex-1 flex flex-col justify-start py-1 gap-1 min-w-0">
        <div className="w-full flex items-center justify-start min-w-0 max-w-full overflow-x-auto no-scrollbar">
          <div
            className={`equation-row flex items-center flex-nowrap whitespace-nowrap gap-1 font-sans tabular-nums tracking-normal select-none min-w-0 ${numericEqSizeClass}`}
          >
            <span className="equation-expr flex items-center shrink-0 whitespace-nowrap">
              {renderEquationWithFractions(trimmed)}
            </span>
            {showAnswer ? (
              <span className={`${numericEqAnsClass} flex items-center shrink-0`}>
                {renderTextWithFractions(answerStr)}
              </span>
            ) : (
              <span className="inline-block w-14 sm:w-16 shrink-0 select-none">&nbsp;</span>
            )}
          </div>
        </div>
        {problem.fractionVisual && (
          <div className="mt-1.5 shrink-0">
            <FractionVisualSvg spec={problem.fractionVisual} />
          </div>
        )}
        {problem.mathVisual && (
          <div className="mt-1.5 shrink-0">
            <MathVisualSvg spec={problem.mathVisual} showAnswer={showAnswer} compact variantSeed={problem.id} />
          </div>
        )}
        <div
          className={`calc-space flex-1 w-full pointer-events-none ${
            problem.fractionVisual || problem.mathVisual
              ? 'calc-space-compact min-h-[10px] print:min-h-[3.5mm]'
              : 'min-h-[24px] print:min-h-[8mm]'
          }`}
        />
      </div>
    );
  }

  // 4. Question with inline blanks (e.g. 1t 300kg = □kg, 2300kg = □t □kg, 검산식, 문장제 with embedded [ ])
  //    Always uses natural line wrapping (never whitespace-nowrap) to guarantee zero right-edge clipping
  if (hasInlineBlank) {
    // 4-A. Pure unit-conversion equation without prose (e.g. "1t 300kg = □kg", "2300kg = □t □kg", "4t = □kg")
    // - Sizes each □ box tightly to its exact answer length (+ comfortable handwriting margin)
    // - In 3x3 layout, moves '=' cleanly onto line 2 whenever the single-line equation would feel cramped or wrap awkwardly
    const isPureUnitConversionEq =
      !rawText.includes('\n') &&
      !/[가-힣]/.test(rawText) &&
      rawText.includes('=') &&
      Boolean(problem.answerTemplate && problem.answerTemplate.slots.length > 0) &&
      !problem.fractionVisual &&
      !problem.mathVisual &&
      !problem.customSvg;

    if (isPureUnitConversionEq && problem.answerTemplate) {
      const lhsText = rawText.slice(0, rawText.indexOf('=')).trim();
      const slots = problem.answerTemplate.slots;

      const getFittedUnitBlankWidth = (slotAns: string) => {
        const len = String(slotAns || '').trim().length;
        if (len <= 1) return 'w-[28px] sm:w-[30px] print:w-[24px]';
        if (len === 2) return 'w-[38px] sm:w-[40px] print:w-[33px]';
        if (len === 3) return 'w-[48px] sm:w-[52px] print:w-[43px]';
        if (len === 4) return 'w-[60px] sm:w-[64px] print:w-[53px]';
        return 'w-[72px] sm:w-[76px] print:w-[64px]';
      };

      const lhsHasCompoundUnits = /\s/.test(lhsText);
      const estLhsPx = lhsText.length * 10;
      const estRhsPx = slots.reduce(
        (sum, s) => sum + (String(s.answer).trim().length * 10 + 22) + s.unit.length * 10 + 8,
        0
      );
      const shouldBreakBeforeEqual =
        isCompact3x3 &&
        (lhsHasCompoundUnits || slots.length >= 2 || estLhsPx + 22 + estRhsPx > 152);

      const renderUnitSlots = () => (
        <span className="inline-flex items-center gap-2">
          {slots.map((slot, sIdx) => (
            <span key={sIdx} className="inline-flex items-center whitespace-nowrap">
              <span
                className={`inline-flex items-center justify-center rounded-[4px] border-[1.5px] border-[#94A3B8] bg-[#FAFCFF] h-[30px] sm:h-[32px] print:h-[26px] leading-none ${getFittedUnitBlankWidth(
                  slot.answer
                )}`}
              >
                {showAnswer ? (
                  <span className={`${WORKSHEET_STYLE.answerText} ${unifiedEqSize} leading-none`}>
                    {slot.answer}
                  </span>
                ) : (
                  <span className="select-none text-transparent">&nbsp;</span>
                )}
              </span>
              <span className="ml-[3px]">{slot.unit}</span>
            </span>
          ))}
        </span>
      );

      if (shouldBreakBeforeEqual) {
        return (
          <div
            className={`w-full flex-1 flex flex-col justify-start py-1 gap-2 min-w-0 font-sans tabular-nums font-medium tracking-normal text-[#111827] ${unifiedEqSize}`}
          >
            <div className="whitespace-nowrap leading-snug">{lhsText}</div>
            <div className="inline-flex items-center whitespace-nowrap leading-none">
              <span className="mr-2 select-none">=</span>
              {renderUnitSlots()}
            </div>
            <div className="calc-space flex-1 w-full pointer-events-none min-h-[12px] print:min-h-[4mm]" />
          </div>
        );
      }

      return (
        <div
          className={`w-full flex-1 flex flex-col justify-start py-1.5 min-w-0 font-sans tabular-nums font-medium tracking-normal text-[#111827] ${unifiedEqSize}`}
        >
          <div className="inline-flex items-center whitespace-nowrap leading-none">
            <span>{lhsText}</span>
            <span className="mx-2 select-none">=</span>
            {renderUnitSlots()}
          </div>
          <div className="calc-space flex-1 w-full pointer-events-none min-h-[16px] print:min-h-[6mm]" />
        </div>
      );
    }

    const rawLines = rawText.split('\n').map(l => l.trim()).filter(Boolean);
    // Tokenize stacked fraction-with-blank-numerator (e.g. "2와 [ ]/5", "[ ]/6") before plain blanks
    const inlineTokenRegex =
      /((?<![/\d])\d+\s*[과와]\s*(?:\[[^\]]*\]|□)\s*\/\s*\d+(?!\d)|(?:\[[^\]]*\]|□)\s*\/\s*\d+(?!\d)|\[[^\]]*\]|□)/g;
    const parts = rawText.split(inlineTokenRegex);

    // Multi-blank answer extraction
    let ansTokens =
      problem.answerTemplate && problem.answerTemplate.slots.length > 0
        ? problem.answerTemplate.slots.map(s => s.answer)
        : [answerStr];
    if (problem.answerTemplate && problem.answerTemplate.slots.length > 0) {
      // Already populated from answerTemplate slots
    } else if (answerStr.includes('kg') && answerStr.includes('g')) {
      const m = answerStr.match(/(\d+)\s*kg\s*(\d+)\s*g/);
      if (m) ansTokens = [m[1], m[2]];
    } else if (answerStr.includes('L') && answerStr.includes('mL')) {
      const m = answerStr.match(/(\d+)\s*L\s*(\d+)\s*mL/i);
      if (m) ansTokens = [m[1], m[2]];
    } else if (answerStr.includes('t') && answerStr.includes('kg')) {
      const m = answerStr.match(/(\d+)\s*t\s*(\d+)\s*kg/);
      if (m) ansTokens = [m[1], m[2]];
    } else if (answerStr.includes('km') && answerStr.includes('m')) {
      const m = answerStr.match(/(\d+)\s*km\s*(\d+)\s*m/);
      if (m) ansTokens = [m[1], m[2]];
    } else if (answerStr.includes('cm') && answerStr.includes('mm')) {
      const m = answerStr.match(/(\d+)\s*cm\s*(\d+)\s*mm/);
      if (m) ansTokens = [m[1], m[2]];
    } else if (answerStr.includes('시') && answerStr.includes('분') && answerStr.includes('초')) {
      const m = answerStr.match(/(\d+)\s*시\s*(\d+)\s*분\s*(\d+)\s*초/);
      if (m) ansTokens = [m[1], m[2], m[3]];
    } else if (answerStr.includes('시') && answerStr.includes('분')) {
      const m = answerStr.match(/(\d+)\s*시\s*(\d+)\s*분/);
      if (m) ansTokens = [m[1], m[2]];
    } else if (answerStr.includes('분') && answerStr.includes('초')) {
      const m = answerStr.match(/(\d+)\s*분\s*(\d+)\s*초/);
      if (m) ansTokens = [m[1], m[2]];
    } else if (answerStr.includes(',')) {
      ansTokens = answerStr.split(',').map(s => s.trim());
    }

    let blankIdx = 0;

    // Helper: check if blank is a trailing blank right after '='
    const isTrailingAfterEqual = (arr: string[], idx: number) => {
      const prev = (arr[idx - 1] || '').trim();
      const rest = arr.slice(idx + 1).join('').trim();
      return prev.endsWith('=') && rest === '';
    };

    const renderFractionBlankNumerator = (
      whole: string | null,
      denom: string,
      currentAns: string,
      key: React.Key
    ) => {
      const numBox = (
        <span className="inline-flex items-center justify-center min-w-[32px] sm:min-w-[36px] print:min-w-[28px] h-[26px] sm:h-[28px] print:h-[22px] px-1 rounded-[3px] border-[1.5px] border-[#94A3B8] bg-[#FAFCFF] leading-none mb-[2px]">
          {showAnswer ? (
            <span className="text-[#1D4ED8] font-medium text-[1em] leading-none">
              {currentAns}
            </span>
          ) : (
            <span className="select-none text-transparent">&nbsp;</span>
          )}
        </span>
      );

      const fracNode = (
        <span className="frac select-none align-middle mx-0.5">
          <span className="num flex items-center justify-center">{numBox}</span>
          <span className="den">{denom}</span>
        </span>
      );

      if (whole !== null) {
        return (
          <span key={key} className="mixed-frac select-none align-middle mx-0.5">
            <span className="whole">{whole}</span>
            {fracNode}
          </span>
        );
      }

      return <React.Fragment key={key}>{fracNode}</React.Fragment>;
    };

    const renderCleanBlank = (
      currentAns: string,
      key: React.Key,
      isTrailingEq: boolean
    ) => {
      if (isTrailingEq) {
        return showAnswer ? (
          <span
            key={key}
            className={`text-[#1D4ED8] font-medium ${unifiedTextSize} inline-flex items-center px-1`}
          >
            {renderTextWithFractions(currentAns)}
          </span>
        ) : (
          <span key={key} className="inline-block w-12 sm:w-14 select-none">
            &nbsp;
          </span>
        );
      }

      const trimmedAns = String(currentAns || '').trim();
      const isFracAns = /^\d+\/\d+$/.test(trimmedAns);
      const isMixedAns = /^\d+(?:[과와]\s*|\s+)\d+\/\d+$/.test(trimmedAns);
      const minWidth = getInlineBoxWidthClass(currentAns, isFracAns, isMixedAns);

      return (
        <span
          key={key}
          className={`inline-flex items-center justify-center align-middle mx-1 px-1.5 rounded-[4px] border-[1.5px] border-[#94A3B8] bg-[#FAFCFF] relative leading-none ${minWidth} ${
            isFracAns || isMixedAns
              ? WORKSHEET_STYLE.answerBoxSize.inlineFractionBlank
              : 'h-[34px] sm:h-[36px] print:h-[28px] my-0.5'
          }`}
        >
          {showAnswer ? (
            <span
              className={`text-[#1D4ED8] font-medium ${unifiedTextSize} inline-flex items-center justify-center`}
            >
              {renderTextWithFractions(currentAns)}
            </span>
          ) : isFracAns ? (
            <span
              className="w-9 border-t border-dashed border-[#CBD5E1] select-none"
              aria-hidden="true"
            />
          ) : (
            <span className="select-none text-transparent">&nbsp;</span>
          )}
        </span>
      );
    };

    const renderInlineSegment = (arr: string[], segment: string, idx: number) => {
      const mixedBlankMatch = segment.match(/^(\d+)\s*[과와]\s*(?:\[[^\]]*\]|□)\s*\/\s*(\d+)$/);
      if (mixedBlankMatch) {
        const currentBlankNo = blankIdx++;
        const currentAns = ansTokens[currentBlankNo] || ansTokens[0] || answerStr;
        return renderFractionBlankNumerator(
          mixedBlankMatch[1],
          mixedBlankMatch[2],
          currentAns,
          idx
        );
      }

      const fracBlankMatch = segment.match(/^(?:\[[^\]]*\]|□)\s*\/\s*(\d+)$/);
      if (fracBlankMatch) {
        const currentBlankNo = blankIdx++;
        const currentAns = ansTokens[currentBlankNo] || ansTokens[0] || answerStr;
        return renderFractionBlankNumerator(null, fracBlankMatch[1], currentAns, idx);
      }

      const isBlank = segment.startsWith('[') || segment === '□';
      if (!isBlank) {
        const isPureOpExpr = !/[가-힣]/.test(segment) && /[+−\-=×÷]/.test(segment);
        return (
          <span key={idx} className="inline">
            {isPureOpExpr ? renderEquationWithFractions(segment) : renderTextWithFractions(segment)}
          </span>
        );
      }
      const currentBlankNo = blankIdx++;
      const currentAns = ansTokens[currentBlankNo] || ansTokens[0] || answerStr;
      return renderCleanBlank(currentAns, idx, isTrailingAfterEqual(arr, idx));
    };

    // Multi-line Question Layout
    if (rawLines.length > 1) {
      return (
        <div className="w-full flex-1 flex flex-col justify-start py-0.5 space-y-1 min-w-0">
          {rawLines.map((line, lIdx) => {
            const hasBlankInLine = /(\[[^\]]*\]|□)/.test(line);
            if (!hasBlankInLine) {
              const isLegend = line.startsWith('(') && (line.includes('★') || line.includes('☆'));
              const isGraph = line.includes('★') || line.includes('☆');
              return (
                <div
                  key={lIdx}
                  className={
                    isLegend
                      ? 'text-xs sm:text-sm font-medium text-[#132B4F] bg-[#E6EEF8]/80 border border-[#D0DCEB] px-2.5 py-0.5 rounded inline-block self-start break-keep'
                      : isGraph
                      ? `font-sans tabular-nums font-medium ${unifiedTextSize} text-[#111827] tracking-wider leading-[1.5] py-0.5 break-keep min-w-0 w-full`
                      : `font-sans tabular-nums font-medium tracking-normal ${unifiedTextSize} text-[#111827] leading-[1.6] break-keep min-w-0 w-full`
                  }
                >
                  {renderTextWithFractions(line)}
                </div>
              );
            }

            const lineParts = line.split(inlineTokenRegex);
            return (
              <div
                key={lIdx}
                className={`font-sans tabular-nums font-medium tracking-normal ${unifiedTextSize} text-[#111827] leading-[1.7] break-keep min-w-0 w-full`}
              >
                {lineParts.map((segment, sIdx) => renderInlineSegment(lineParts, segment, sIdx))}
              </div>
            );
          })}
          {problem.fractionVisual && (
            <div className="shrink-0 mt-1.5">
              <FractionVisualSvg spec={problem.fractionVisual} />
            </div>
          )}
          {problem.mathVisual && (
            <div className="shrink-0 mt-1.5">
              <MathVisualSvg spec={problem.mathVisual} showAnswer={showAnswer} compact variantSeed={problem.id} />
            </div>
          )}
          {!problem.mathVisual && problem.customSvg && (
            <div
              className="shrink-0 mt-1.5 origin-left scale-95 [&_svg]:!mx-0 [&_svg]:block"
              dangerouslySetInnerHTML={{ __html: problem.customSvg }}
            />
          )}
          <div className="calc-space flex-1 w-full pointer-events-none min-h-[12px] print:min-h-[4mm]" />
        </div>
      );
    }

    // Single-line with embedded inline blanks (equations, unit conversions, word problems)
    const hasVisual = Boolean(problem.fractionVisual || problem.mathVisual || problem.customSvg);
    return (
      <div className={`w-full flex-1 flex flex-col justify-start ${hasVisual ? 'py-0.5 gap-1' : 'py-1'} min-w-0`}>
        <div
          className={`font-sans tabular-nums font-medium tracking-normal ${unifiedTextSize} text-[#111827] leading-[1.7] break-keep min-w-0 w-full`}
        >
          {parts.map((segment, idx) => renderInlineSegment(parts, segment, idx))}
        </div>
        {problem.fractionVisual && (
          <div className="mt-1.5 shrink-0">
            <FractionVisualSvg spec={problem.fractionVisual} />
          </div>
        )}
        {problem.mathVisual && (
          <div className="mt-1.5 shrink-0">
            <MathVisualSvg spec={problem.mathVisual} showAnswer={showAnswer} compact variantSeed={problem.id} />
          </div>
        )}
        {!problem.mathVisual && problem.customSvg && (
          <div
            className="mt-1.5 shrink-0 origin-left scale-95 [&_svg]:!mx-0 [&_svg]:block"
            dangerouslySetInnerHTML={{ __html: problem.customSvg }}
          />
        )}
        <div
          className={`calc-space flex-1 w-full pointer-events-none ${
            hasVisual
              ? 'calc-space-compact min-h-[8px] print:min-h-[3mm]'
              : 'min-h-[16px] print:min-h-[6mm]'
          }`}
        />
      </div>
    );
  }

  // 5. Standalone Question without inline blank (word problems, comparisons, choice questions)
  const hasVisual = Boolean(problem.fractionVisual || problem.mathVisual || problem.customSvg);
  const hasChoices = Boolean(problem.choiceItems && problem.choiceItems.length > 0);
  const isDirectMarkQuestion =
    isComparisonQuestion ||
    hasChoices ||
    problem.mathVisual?.kind === 'number-bond' ||
    problem.mathVisual?.kind === 'add-sub-relation' ||
    rawText.includes('O 하세요') ||
    rawText.includes('○ 하세요') ||
    rawText.includes('색칠') ||
    rawText.includes('그려');

  const showWordProblemAnswerBox = !isDirectMarkQuestion;
  const answerBoxSpec = showWordProblemAnswerBox
    ? analyzeWordProblemAnswerBox(answerStr, rawText)
    : null;

  // 1.5x enlarged bottom-right answer boxes synced to WORKSHEET_STYLE master tokens
  const getAnswerBoxSizingClass = (spec: AnswerBoxSpec) => {
    if (spec.kind === 'fraction') {
      return WORKSHEET_STYLE.answerBoxSize.fraction;
    }
    if (spec.kind === 'mixed-fraction') {
      return WORKSHEET_STYLE.answerBoxSize.mixedFraction;
    }
    if (spec.kind === 'number') {
      return WORKSHEET_STYLE.answerBoxSize.number;
    }
    const len = spec.displayAnswer.length;
    if (len <= 4) return 'min-w-[122px] h-[44px] print:min-w-[108px] print:h-[38px] px-3';
    if (len <= 8) return 'min-w-[164px] h-[44px] print:min-w-[144px] print:h-[38px] px-3';
    return 'min-w-[196px] max-w-full h-[44px] print:min-w-[168px] print:h-[38px] px-3';
  };

  return (
    <div
      className={`w-full flex-1 flex flex-col justify-start ${
        hasVisual || hasChoices ? 'py-0.5 gap-1' : 'py-0.5 gap-1.5'
      } min-w-0`}
    >
      <div
        className={
          isComparisonQuestion
            ? `shrink-0 font-sans tabular-nums font-medium tracking-normal ${unifiedEqSize} text-[#111827] leading-relaxed py-1 break-keep flex flex-wrap items-center justify-start gap-x-1 gap-y-0.5 w-full min-w-0`
            : `shrink-0 font-sans tabular-nums font-medium tracking-normal ${unifiedTextSize} text-[#111827] ${
                hasVisual || hasChoices ? 'leading-[1.45]' : 'leading-[1.55]'
              } break-keep whitespace-pre-line w-full min-w-0`
        }
      >
        {renderTextWithFractions(rawText, isComparisonQuestion && showAnswer ? answerStr : undefined)}
      </div>

      {/* 3rd-grade friendly Fraction Visual Diagram */}
      {problem.fractionVisual && (
        <div className="shrink-0">
          <FractionVisualSvg spec={problem.fractionVisual} />
        </div>
      )}

      {/* Unified Math Visual Diagram (Number bond, Ten-frame, Grouped items, Plane figures, Circles, Ruler, Clock, etc.) */}
      {problem.mathVisual && (
        <div className="shrink-0">
          <MathVisualSvg spec={problem.mathVisual} showAnswer={showAnswer} variantSeed={problem.id} />
        </div>
      )}

      {/* Legacy inline SVG support */}
      {!problem.mathVisual && problem.customSvg && (
        <div
          className="shrink-0 origin-left scale-95 [&_svg]:!mx-0 [&_svg]:block"
          dangerouslySetInnerHTML={{ __html: problem.customSvg }}
        />
      )}

      {/* Clean Choice Box for Multiple-Choice Problems */}
      {hasChoices && problem.choiceItems && (
        <div
          className={`shrink-0 w-full rounded-[4px] border border-[#D0DCEB] bg-[#F8FAFD] px-2.5 py-2 flex flex-wrap items-center justify-around gap-x-3 gap-y-1.5 font-sans tabular-nums font-medium text-[#111827] ${unifiedTextSize}`}
        >
          {(() => {
            const trimmedAnswer = answerStr.trim();
            const hasExactChoice = problem.choiceItems.some(c => c.trim() === trimmedAnswer);
            const answerSet = hasExactChoice
              ? new Set([trimmedAnswer])
              : new Set(
                  trimmedAnswer
                    .split(',')
                    .map(s => s.trim())
                    .filter(Boolean)
                );
            return problem.choiceItems.map((choice, cIdx) => {
              const isCorrectChoice = showAnswer && answerSet.has(choice.trim());
              return (
                <span
                  key={cIdx}
                  className={`inline-flex items-center justify-center whitespace-nowrap px-1.5 py-0.5 transition-all ${
                    isCorrectChoice
                      ? 'rounded-full ring-2 ring-[#1D4ED8] text-[#1D4ED8] bg-blue-50/70'
                      : ''
                  }`}
                >
                  {renderTextWithFractions(choice)}
                </span>
              );
            });
          })()}
        </div>
      )}

      {/* Open student workspace between question/diagram and bottom-right answer box */}
      <div
        className={`calc-space flex-1 w-full pointer-events-none ${
          hasVisual && showWordProblemAnswerBox
            ? 'calc-space-micro min-h-[4px] print:min-h-[1.5mm]'
            : hasVisual || hasChoices
            ? 'calc-space-compact min-h-[8px] print:min-h-[3mm]'
            : 'min-h-[8px] print:min-h-[3mm]'
        }`}
      />

      {/* Automatic 1.5x enlarged bottom-right Answer Box with 2.5x breathing room from dashed borders */}
      {showWordProblemAnswerBox && answerBoxSpec && (
        <div className={WORKSHEET_STYLE.answerBoxWrap}>
          <span className="text-[13px] print:text-[11.5px] font-medium text-[#475569]">
            답
          </span>
          <span
            className={`inline-flex items-center justify-center rounded-[4px] border-[1.5px] border-[#94A3B8] bg-[#FAFCFF] ${getAnswerBoxSizingClass(
              answerBoxSpec
            )}`}
          >
            {showAnswer ? (
              <span
                className={`${WORKSHEET_STYLE.answerText} inline-flex items-center justify-center leading-none ${unifiedTextSize}`}
              >
                {renderTextWithFractions(answerBoxSpec.displayAnswer)}
              </span>
            ) : answerBoxSpec.kind === 'fraction' ? (
              <span
                className="w-11 border-t border-dashed border-[#CBD5E1]"
                aria-hidden="true"
              />
            ) : (
              <span className="text-transparent">&nbsp;</span>
            )}
          </span>
          {answerBoxSpec.unitSuffix && (
            <span className={`${unifiedTextSize} font-medium text-[#111827]`}>
              {answerBoxSpec.unitSuffix}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
