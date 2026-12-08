/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Problem } from '../types/math';
import { renderTextWithFractions } from '../utils/fraction';
import { WORKSHEET_STYLE } from './masterCardStyle';

interface NumberLineProblemRendererProps {
  problem: Problem;
  showAnswer?: boolean;
  isPrint?: boolean;
}

export const NumberLineProblemRenderer: React.FC<NumberLineProblemRendererProps> = ({
  problem,
  showAnswer = false,
}) => {
  const spec = problem.numberLine;
  if (!spec) return null;

  const { mode, maxWhole, denom, targetTicks, fractionType, showJumpArc } = spec;
  const totalTicks = maxWhole * denom;
  const wholePart = Math.floor(targetTicks / denom);
  const remPart = targetTicks % denom;

  // Compact width on 'read' mode so stacked fraction answer boxes sit cleanly to the right (card 3-2-4-15 style)
  // Full width on 'mark' mode so students have maximal room to find the tick and draw an arrow
  const isRead = mode === 'read';
  const isMixedRead = isRead && fractionType === 'mixed';
  const svgW = isRead ? (isMixedRead ? 230 : 260) : 332;
  const svgH = isRead ? 96 : 108;
  const padX = 14;
  const lineW = svgW - padX * 2;
  const dx = lineW / totalTicks;
  const lineY = isRead ? 64 : 74;
  const targetX = padX + targetTicks * dx;

  // Answer display components for 'read' mode
  const answerNumerator = fractionType === 'mixed' ? remPart : targetTicks;
  const answerDenominator = denom;

  // For 'mark' mode answer overlay label
  const markAnswerLabel =
    fractionType === 'mixed'
      ? `${wholePart}과 ${remPart}/${denom}`
      : `${targetTicks}/${denom}`;

  const renderNumberLineSvg = () => {
    const ticks: React.ReactNode[] = [];
    for (let i = 0; i <= totalTicks; i++) {
      const x = padX + i * dx;
      const isWhole = i % denom === 0;
      const wholeVal = i / denom;

      ticks.push(
        <line
          key={`tick-${i}`}
          x1={x}
          y1={isWhole ? lineY - 11 : lineY - 6.5}
          x2={x}
          y2={isWhole ? lineY + 11 : lineY + 6.5}
          stroke={isWhole ? '#111827' : '#374151'}
          strokeWidth={isWhole ? 2.6 : 1.7}
          strokeLinecap="round"
        />
      );

      if (isWhole) {
        ticks.push(
          <text
            key={`lbl-${i}`}
            x={x}
            y={lineY + 27}
            textAnchor="middle"
            fontSize="16"
            fontWeight="800"
            fill="#0C0A09"
            fontFamily="'Pretendard Variable', 'Noto Sans KR', sans-serif"
          >
            {wholeVal}
          </text>
        );
      }
    }

    // Dashed whole-unit jump arcs for Q4 mixed fraction (inspired by concept card 3-2-4-16)
    const jumpArcs: React.ReactNode[] = [];
    if (isRead && showJumpArc && wholePart >= 1) {
      for (let w = 0; w < wholePart; w++) {
        const x1 = padX + w * denom * dx + 3;
        const x2 = padX + (w + 1) * denom * dx - 3;
        const midX = (x1 + x2) / 2;
        const ctrlY = lineY - 36;
        jumpArcs.push(
          <g key={`arc-${w}`}>
            <path
              d={`M ${x1} ${lineY - 12} Q ${midX} ${ctrlY} ${x2} ${lineY - 12}`}
              fill="none"
              stroke="#52525B"
              strokeWidth="1.9"
              strokeDasharray="4 3"
              strokeLinecap="round"
            />
            <polygon
              points={`${x2 + 1.5},${lineY - 11} ${x2 - 5.5},${lineY - 13.5} ${x2 - 2},${lineY - 18.5}`}
              fill="#52525B"
            />
          </g>
        );
      }
    }

    // Downward arrow pointing at targetX (always shown in 'read' mode; shown in blue when showAnswer in 'mark' mode)
    const showArrow = isRead || showAnswer;
    const arrowColor = isRead ? '#111827' : '#1D4ED8';
    const arrowTopY = isRead ? 16 : 30;
    const arrowTipY = lineY - 11;

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${svgW} ${svgH}`}
        className="w-full h-auto block select-none overflow-visible"
        role="img"
        aria-label="분수 수직선"
      >
        {/* Main horizontal line */}
        <line
          x1={padX}
          y1={lineY}
          x2={svgW - padX}
          y2={lineY}
          stroke="#111827"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Tick marks & whole number labels */}
        {ticks}

        {/* Optional whole-unit jump arc(s) for mixed fraction reading */}
        {jumpArcs}

        {/* Target arrow & point */}
        {showArrow && (
          <g>
            {/* Arrow shaft */}
            <line
              x1={targetX}
              y1={arrowTopY}
              x2={targetX}
              y2={arrowTipY - 7}
              stroke={arrowColor}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* Arrow head */}
            <polygon
              points={`${targetX},${arrowTipY} ${targetX - 5.8},${arrowTipY - 9.5} ${targetX + 5.8},${arrowTipY - 9.5}`}
              fill={arrowColor}
            />
            {/* Exact point dot on the number line */}
            <circle
              cx={targetX}
              cy={lineY}
              r={isRead ? 4 : 4.4}
              fill={arrowColor}
            />
            {/* Blue fraction label above arrow when showing answer in 'mark' mode */}
            {!isRead && showAnswer && (
              <g>
                {fractionType === 'mixed' ? (
                  <g>
                    <text
                      x={targetX - 10}
                      y={20}
                      textAnchor="end"
                      fontSize="14.5"
                      fontWeight="800"
                      fill="#1D4ED8"
                      fontFamily="'Pretendard Variable', 'Noto Sans KR', sans-serif"
                    >
                      {wholePart}
                    </text>
                    <text
                      x={targetX + 3}
                      y={11.5}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="800"
                      fill="#1D4ED8"
                      fontFamily="'Pretendard Variable', 'Noto Sans KR', sans-serif"
                    >
                      {remPart}
                    </text>
                    <line
                      x1={targetX - 5}
                      y1={15}
                      x2={targetX + 11}
                      y2={15}
                      stroke="#1D4ED8"
                      strokeWidth="1.6"
                    />
                    <text
                      x={targetX + 3}
                      y={26}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="800"
                      fill="#1D4ED8"
                      fontFamily="'Pretendard Variable', 'Noto Sans KR', sans-serif"
                    >
                      {denom}
                    </text>
                  </g>
                ) : (
                  <g>
                    <text
                      x={targetX}
                      y={11.5}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="800"
                      fill="#1D4ED8"
                      fontFamily="'Pretendard Variable', 'Noto Sans KR', sans-serif"
                    >
                      {targetTicks}
                    </text>
                    <line
                      x1={targetX - 8}
                      y1={15}
                      x2={targetX + 8}
                      y2={15}
                      stroke="#1D4ED8"
                      strokeWidth="1.6"
                    />
                    <text
                      x={targetX}
                      y={26}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="800"
                      fill="#1D4ED8"
                      fontFamily="'Pretendard Variable', 'Noto Sans KR', sans-serif"
                    >
                      {denom}
                    </text>
                  </g>
                )}
              </g>
            )}
          </g>
        )}
      </svg>
    );
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-between py-0 pr-1">
      {/* Problem prompt */}
      <div className={`font-sans tabular-nums font-semibold tracking-normal ${WORKSHEET_STYLE.wordSize2x5} text-[#0B172A] leading-[1.45] break-keep`}>
        {renderTextWithFractions(problem.questionText || problem.displayStr)}
      </div>

      {/* Main visual area */}
      {isRead ? (
        <div className="flex items-center justify-between gap-2.5 my-auto pt-2 pb-1 w-full">
          {/* Number Line (Left) */}
          <div className="flex-1 min-w-0">
            {renderNumberLineSvg()}
          </div>

          {/* Textbook-style Stacked Dashed Fraction Answer Box (Right, spacious 1.5x for 3rd graders) */}
          <div className="shrink-0 flex items-center gap-1.5 pl-1">
            {fractionType === 'mixed' && (
              <div
                className={`w-[42px] h-[42px] print:w-[40px] print:h-[40px] border-[1.8px] border-dashed border-stone-500 print:border-stone-700 rounded-[4px] bg-stone-50/40 print:bg-white flex items-center justify-center ${WORKSHEET_STYLE.size2x5} font-semibold tabular-nums ${
                  showAnswer ? WORKSHEET_STYLE.answerText : 'text-transparent'
                }`}
              >
                {showAnswer ? wholePart : '0'}
              </div>
            )}
            <div className="flex flex-col items-center">
              <div
                className={`w-[42px] h-[30px] print:w-[40px] print:h-[28px] border-[1.8px] border-dashed border-stone-500 print:border-stone-700 rounded-[4px] bg-stone-50/40 print:bg-white flex items-center justify-center ${WORKSHEET_STYLE.size2x5} font-semibold tabular-nums ${
                  showAnswer ? WORKSHEET_STYLE.answerText : 'text-transparent'
                }`}
              >
                {showAnswer ? answerNumerator : '0'}
              </div>
              <div className="w-[46px] print:w-[44px] h-[2px] bg-[#0B172A] my-[3.5px] rounded-full" />
              <div
                className={`w-[42px] h-[30px] print:w-[40px] print:h-[28px] border-[1.8px] border-dashed border-stone-500 print:border-stone-700 rounded-[4px] bg-stone-50/40 print:bg-white flex items-center justify-center ${WORKSHEET_STYLE.size2x5} font-semibold tabular-nums ${
                  showAnswer ? WORKSHEET_STYLE.answerText : 'text-transparent'
                }`}
              >
                {showAnswer ? answerDenominator : '0'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full my-auto pt-3 pb-1 flex flex-col items-center">
          <div className="w-full max-w-[336px]">
            {renderNumberLineSvg()}
          </div>
          {showAnswer && (
            <div className="sr-only">{markAnswerLabel}</div>
          )}
        </div>
      )}
    </div>
  );
};
