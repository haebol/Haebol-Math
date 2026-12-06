/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Problem } from '../types/math';
import { WORKSHEET_STYLE } from './masterCardStyle';

interface HorizontalMathProps {
  problem: Problem;
  showAnswer?: boolean;
  size?: 'normal' | 'large' | 'compact';
  studentAnswer?: string;
  onAnswerChange?: (val: string) => void;
  isPrint?: boolean;
  documentMode?: boolean;
  pinsetArithmetic?: boolean;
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
}) => {
  const textSizeClass = documentMode
    ? 'text-[20px] sm:text-[21px] print:text-[17.5px] leading-[24px] print:leading-[20px]'
    : pinsetArithmetic
    ? size === 'large'
      ? 'text-[23px] sm:text-[24px] print:text-[20px]'
      : size === 'compact'
      ? 'text-[19px] sm:text-[19.5px] print:text-[16.5px]'
      : 'text-[21px] sm:text-[22px] print:text-[18.5px]'
    : size === 'large'
    ? 'text-[21px] sm:text-[22px] print:text-[18px]'
    : size === 'compact'
    ? WORKSHEET_STYLE.size3x3
    : WORKSHEET_STYLE.size2x5;

  const padClass = documentMode ? 'py-0' : 'py-1';
  const weightClass = documentMode
    ? 'font-semibold'
    : pinsetArithmetic
    ? 'font-bold'
    : 'font-medium';
  const inkColorClass = pinsetArithmetic ? 'text-[#0B172A]' : 'text-[#111827]';
  const trackingClass = pinsetArithmetic ? 'tracking-[0.06em]' : 'tracking-normal';
  const opMarginClass = pinsetArithmetic ? 'mx-2.5 sm:mx-3 print:mx-2.5' : 'mx-2';
  const opColorClass = documentMode
    ? 'text-stone-700 font-medium'
    : pinsetArithmetic
    ? 'text-[#0B172A] font-bold'
    : 'text-[#111827] font-medium';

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
    const isLongExpr = expr.length >= 16;
    const exprSizeClass =
      size === 'compact' && isLongExpr
        ? 'text-[14.5px] sm:text-[15.5px] print:text-[13.5px] leading-snug'
        : textSizeClass;
    const blankWidthClass = size === 'compact' && isLongExpr ? 'w-8' : 'w-14';
    return (
      <div className={`inline-flex items-baseline font-sans tabular-nums ${weightClass} ${trackingClass} select-none ${exprSizeClass} ${inkColorClass} ${padClass} flex-wrap justify-start max-w-full`}>
        <span>{expr}</span>
        <span className={`${size === 'compact' && isLongExpr ? 'mx-1.5' : opMarginClass} ${opColorClass}`}>=</span>

        {showAnswer ? (
          <span className={`${weightClass} ${trackingClass} text-[#1D4ED8] ml-1`}>
            {problem.answerStr}
          </span>
        ) : (
          /* Clean open writing space behind = */
          <span className={`${blankWidthClass} inline-block`}></span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-baseline font-sans tabular-nums ${weightClass} ${trackingClass} select-none ${textSizeClass} ${inkColorClass} ${padClass}`}>
      <span>{problem.num1}</span>
      <span className={`${opMarginClass} ${opColorClass}`}>{opSymbol}</span>
      <span>{problem.num2}</span>
      <span className={`${opMarginClass} ${opColorClass}`}>=</span>

      {showAnswer ? (
        <span className={`${weightClass} ${trackingClass} text-[#1D4ED8] ml-1`}>
          {problem.answer ?? problem.answerStr}
        </span>
      ) : (
        /* Clean open writing space behind = */
        <span className="w-14 inline-block"></span>
      )}
    </div>
  );
};
