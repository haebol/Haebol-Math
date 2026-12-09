/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Problem } from '../types/math';
import { WORKSHEET_STYLE } from './masterCardStyle';
import { AutoFitWidth } from './AutoFitWidth';

interface HorizontalMathProps {
  problem: Problem;
  showAnswer?: boolean;
  size?: 'normal' | 'large' | 'compact';
  studentAnswer?: string;
  onAnswerChange?: (val: string) => void;
  isPrint?: boolean;
  documentMode?: boolean;
  pinsetArithmetic?: boolean;
  largeBoldArithmetic?: boolean;
}

/**
 * Elementary school horizontal math component
 * - Uses WORKSHEET_STYLE master typography tokens for all standard worksheets
 * - Preserves documentMode for Grade 2 multiplication sheet
 * - Supports pinsetArithmetic workbook typography (wider spacing, bolder & slightly larger digits)
 */
export const HorizontalMath: React.FC<HorizontalMathProps> = ({
  problem,
  showAnswer = false,
  size = 'normal',
  documentMode = false,
  pinsetArithmetic = false,
  largeBoldArithmetic = false,
}) => {
  const textSizeClass = documentMode
    ? 'text-[20px] sm:text-[21px] print:text-[17.5px] leading-[24px] print:leading-[20px]'
    : largeBoldArithmetic
    ? size === 'large'
      ? 'text-[26px] sm:text-[27px] print:text-[22.5px]'
      : size === 'compact'
      ? 'text-[22.5px] sm:text-[23.5px] print:text-[19.5px]'
      : 'text-[24.5px] sm:text-[25.5px] print:text-[21.5px]'
    : pinsetArithmetic
    ? size === 'large'
      ? 'text-[23px] sm:text-[24px] print:text-[20px]'
      : size === 'compact'
      ? 'text-[19px] sm:text-[19.5px] print:text-[16.5px]'
      : 'text-[21px] sm:text-[22px] print:text-[18.5px]'
    : size === 'large'
    ? 'text-[22px] sm:text-[23px] print:text-[19px]'
    : size === 'compact'
    ? WORKSHEET_STYLE.pureNumSize3x3
    : WORKSHEET_STYLE.pureNumSize2x5;

  const padClass = documentMode ? 'py-0' : 'py-1';
  const weightClass = documentMode
    ? 'font-semibold'
    : largeBoldArithmetic
    ? 'font-extrabold'
    : 'font-bold';
  const inkColorClass = largeBoldArithmetic ? 'text-[#050C18]' : 'text-[#0B172A]';
  const trackingClass = pinsetArithmetic ? 'tracking-[0.06em]' : 'tracking-normal';
  const opMarginClass = pinsetArithmetic
    ? size === 'compact'
      ? 'mx-1.5 sm:mx-2 print:mx-1.5'
      : 'mx-2.5 sm:mx-3 print:mx-2.5'
    : size === 'compact'
    ? 'mx-1.5'
    : 'mx-2';
  const opColorClass = documentMode
    ? 'text-stone-700 font-medium'
    : largeBoldArithmetic
    ? 'text-[#050C18] font-extrabold'
    : 'text-[#0B172A] font-bold';

  const opSymbol =
    problem.type === 'division'
      ? '÷'
      : problem.type === 'addition'
      ? '+'
      : problem.type === 'subtraction'
      ? '−'
      : '×';

  if (problem.horizontalExpr) {
    const expr = problem.horizontalExpr.replace(/\s*=\s*$/, '').replace(/\s-\s/g, ' − ');
    const ansText = String(problem.answerStr ?? problem.answer ?? '').trim();
    const isLongExpr = expr.length >= 22;
    return (
      <AutoFitWidth contentKey={`hm-expr-${problem.id}-${expr}-${showAnswer ? ansText : ''}-${size}`}>
        <div
          className={`inline-flex items-baseline font-sans tabular-nums ${weightClass} ${trackingClass} select-none ${textSizeClass} ${inkColorClass} ${padClass} flex-nowrap whitespace-nowrap justify-start`}
        >
          <span>{expr}</span>
          <span className={`${size === 'compact' && isLongExpr ? 'mx-1' : opMarginClass} ${opColorClass}`}>=</span>

          {showAnswer && (
            <span className={`${weightClass} ${trackingClass} text-[#1D4ED8] ml-0.5`}>
              {ansText}
            </span>
          )}
        </div>
      </AutoFitWidth>
    );
  }

  const stdAns = problem.answer ?? problem.answerStr;

  return (
    <AutoFitWidth contentKey={`hm-std-${problem.id}-${problem.num1}-${problem.num2}-${showAnswer ? stdAns : ''}-${size}`}>
      <div
        className={`inline-flex items-baseline font-sans tabular-nums ${weightClass} ${trackingClass} select-none ${textSizeClass} ${inkColorClass} ${padClass} flex-nowrap whitespace-nowrap`}
      >
        <span>{problem.num1}</span>
        <span className={`${opMarginClass} ${opColorClass}`}>{opSymbol}</span>
        <span>{problem.num2}</span>
        <span className={`${opMarginClass} ${opColorClass}`}>=</span>

        {showAnswer && (
          <span className={`${weightClass} ${trackingClass} text-[#1D4ED8] ml-0.5`}>
            {stdAns}
          </span>
        )}
      </div>
    </AutoFitWidth>
  );
};
