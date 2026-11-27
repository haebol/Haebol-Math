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
}

/**
 * Elementary school horizontal math component
 * - Uses WORKSHEET_STYLE master typography tokens for all standard worksheets
 * - Preserves documentMode for Grade 2 multiplication sheet
 */
export const HorizontalMath: React.FC<HorizontalMathProps> = ({
  problem,
  showAnswer = false,
  size = 'normal',
  documentMode = false,
}) => {
  const textSizeClass = documentMode
    ? 'text-[20px] sm:text-[21px] print:text-[17.5px] leading-[24px] print:leading-[20px]'
    : size === 'large'
    ? 'text-[21px] sm:text-[22px] print:text-[18px]'
    : size === 'compact'
    ? WORKSHEET_STYLE.size3x3
    : WORKSHEET_STYLE.size2x5;

  const padClass = documentMode ? 'py-0' : 'py-1';
  const weightClass = documentMode ? 'font-semibold' : 'font-medium';
  const opColorClass = documentMode ? 'text-stone-700 font-medium' : 'text-[#111827] font-medium';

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
      <div className={`inline-flex items-baseline font-sans tabular-nums ${weightClass} tracking-normal select-none ${exprSizeClass} text-[#111827] ${padClass} flex-wrap justify-start max-w-full`}>
        <span>{expr}</span>
        <span className={`${size === 'compact' && isLongExpr ? 'mx-1.5' : 'mx-2'} ${opColorClass}`}>=</span>

        {showAnswer ? (
          <span className={`${weightClass} text-[#1D4ED8] ml-1`}>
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
    <div className={`inline-flex items-baseline font-sans tabular-nums ${weightClass} tracking-normal select-none ${textSizeClass} text-[#111827] ${padClass}`}>
      <span>{problem.num1}</span>
      <span className={`mx-2 ${opColorClass}`}>{opSymbol}</span>
      <span>{problem.num2}</span>
      <span className={`mx-2 ${opColorClass}`}>=</span>

      {showAnswer ? (
        <span className={`${weightClass} text-[#1D4ED8] ml-1`}>
          {problem.answer ?? problem.answerStr}
        </span>
      ) : (
        /* Clean open writing space behind = */
        <span className="w-14 inline-block"></span>
      )}
    </div>
  );
};
