/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Problem } from '../types/math';
import { renderTextWithFractions } from '../utils/fraction';
import { VerticalMath } from './VerticalMath';
import { HorizontalMath } from './HorizontalMath';
import { NumberLineProblemRenderer } from './NumberLineProblemRenderer';
import { TextQuizRenderer } from './TextQuizRenderer';
import { AutoFitWidth } from './AutoFitWidth';
import { useI18n } from '../services/i18n';
import {
  WORKSHEET_STYLE,
  CardKind,
  AnalyzedCard,
  Sheet3x3Indents,
  extractHeaderEquationPrompt,
  computeSheet3x3Indents,
  getHorizontalAlignClass,
  analyzeWorksheetCard,
  startsWithTextPrompt,
} from './masterCardStyle';

export {
  WORKSHEET_STYLE,
  extractHeaderEquationPrompt,
  computeSheet3x3Indents,
  getHorizontalAlignClass,
  analyzeWorksheetCard,
  startsWithTextPrompt,
};
export type { CardKind, AnalyzedCard, Sheet3x3Indents };

interface MasterQuestionCardProps {
  problem: Problem;
  layout: '2x5' | '3x3';
  sheetHasWord: boolean;
  sheetHasVertical?: boolean;
  sheet3x3Indents?: Sheet3x3Indents;
  showAllAnswers: boolean;
  isExampleCard?: boolean;
  exampleGuideText?: string;
  pinsetArithmetic?: boolean;
  largeBoldArithmetic?: boolean;
  lowerGradeLargeWord?: boolean;
  roleLabel?: string;
  minHeightPx?: number;
  studentAnswer?: string;
  onAnswerChange?: (val: string) => void;
}

/**
 * 전 학년(1~6학년, 12학기) 모든 단원이 단일 규격으로 사용하는 마스터 문항 카드 (MasterQuestionCard)
 * - 단원별 개별 스타일·래퍼 없이 오직 WORKSHEET_STYLE 규격만 적용
 * - 상단 번호·배지·전환 안내·정답 배지
 * - 상하정렬 고정 + 시트 단위 5대 좌우정렬 규칙 적용
 * - 세로셈 / 가로셈 / 수직선 / 미니 곱셈표 / 문장제·분수·도식 자동 분기 렌더링
 */
export const MasterQuestionCard: React.FC<MasterQuestionCardProps> = ({
  problem,
  layout,
  sheetHasWord,
  sheetHasVertical = false,
  sheet3x3Indents,
  showAllAnswers,
  isExampleCard = false,
  exampleGuideText,
  pinsetArithmetic = false,
  largeBoldArithmetic = false,
  lowerGradeLargeWord = false,
  roleLabel,
  minHeightPx,
  studentAnswer,
  onAnswerChange,
}) => {
  const { t } = useI18n();
  const is3x3 = layout === '3x3';
  const isExample = isExampleCard || Boolean(exampleGuideText);
  const effectiveShowAnswer = showAllAnswers || isExample;
  const analyzed = analyzeWorksheetCard(problem);
  const {
    isVerticalProblem,
    isMiniTable,
    useHorizontalMath,
    isDirectTextQuiz,
    headerEquationPrompt,
    cardKind,
  } = analyzed;
  const inlineNumberWithText = is3x3 && startsWithTextPrompt(problem, analyzed);
  const isVerticalRounding =
    isVerticalProblem &&
    problem.decimalMath?.op === '÷' &&
    (problem.questionText || problem.displayStr || '').includes('반올림');
  const horizontalAlignClass = getHorizontalAlignClass(
    cardKind,
    sheetHasWord,
    is3x3,
    sheetHasVertical,
    sheet3x3Indents
  );

  const renderMiniTableProblem = () => {
    const divisor = problem.miniTable?.divisor ?? problem.num2 ?? 2;
    let cols = problem.miniTable?.cols;

    if (!cols) {
      const quotient =
        typeof problem.answer === 'number'
          ? problem.answer
          : parseInt(problem.answerStr, 10) || 4;
      let qStart = quotient - 1;
      if (qStart < 1) qStart = 1;
      if (qStart > 7) qStart = 7;
      cols = [qStart, qStart + 1, qStart + 2];
    }

    const dividend =
      problem.num1 ??
      divisor * (typeof problem.answer === 'number' ? problem.answer : cols[1]);

    return (
      <div className={`w-full ${WORKSHEET_STYLE.vertical.quizWrap} gap-2 select-none`}>
        <div className="flex justify-start">
          <table className="border-collapse text-[12.5px] text-center bg-white border border-stone-300 rounded overflow-hidden">
            <tbody>
              <tr className="bg-slate-50 border-b border-stone-300">
                <td className="px-2.5 py-0.5 border-r border-stone-300 font-medium text-[#475569]">
                  ×
                </td>
                {cols.map(c => (
                  <td
                    key={c}
                    className="px-2.5 py-0.5 border-r last:border-r-0 border-stone-300 font-semibold text-[#0B172A] tabular-nums"
                  >
                    {c}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-2.5 py-0.5 border-r border-stone-300 font-semibold bg-slate-50/70 text-[#0B172A] tabular-nums">
                  {divisor}
                </td>
                {cols.map(c => (
                  <td
                    key={c}
                    className="px-2.5 py-0.5 border-r last:border-r-0 border-stone-300 font-semibold text-[#0B172A] tabular-nums"
                  >
                    {divisor * c}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <AutoFitWidth
          contentKey={`mini-${problem.id}-${dividend}-${divisor}-${effectiveShowAnswer ? problem.answerStr : ''}`}
        >
          <div
            className={`inline-flex items-center justify-start gap-2 whitespace-nowrap font-sans tabular-nums font-bold tracking-normal text-[#0B172A] ${
              is3x3 ? WORKSHEET_STYLE.pureNumSize3x3 : WORKSHEET_STYLE.pureNumSize2x5
            }`}
          >
            <span>{dividend}</span>
            <span>÷</span>
            <span>{divisor}</span>
            <span>=</span>
            <span className="inline-flex items-center justify-center min-w-[58px] h-[40px] print:min-w-[50px] print:h-[34px] rounded-[4px] border-[1.5px] border-[#94A3B8] bg-[#FAFCFF]">
              {effectiveShowAnswer ? (
                <span
                  className={`${WORKSHEET_STYLE.pureNumAnswerText} ${
                    is3x3 ? WORKSHEET_STYLE.pureNumSize3x3 : WORKSHEET_STYLE.pureNumSize2x5
                  }`}
                >
                  {problem.answerStr}
                </span>
              ) : (
                <span className="text-transparent">&nbsp;</span>
              )}
            </span>
          </div>
        </AutoFitWidth>
        <div className="calc-space flex-1 w-full pointer-events-none min-h-[10px] print:min-h-[3mm]" />
      </div>
    );
  };

  const renderBody = () => {
    if (isMiniTable) {
      return renderMiniTableProblem();
    }

    if (isVerticalProblem) {
      const showDivSteps =
        effectiveShowAnswer && (problem.type === 'division' || problem.decimalMath?.op === '÷');
      const showMulSteps =
        effectiveShowAnswer && (problem.type === 'multiplication' || problem.decimalMath?.op === '×');
      const showArithmeticCarries =
        isExample && !problem.compoundMath;
      const isPureArithmeticVertical = pinsetArithmetic && !problem.compoundMath;
      const hasDecimalGuides = Boolean(problem.decimalMath);
      return (
        <>
          <AutoFitWidth
            contentKey={`vert-${problem.id}-${problem.num1}-${problem.num2}-${effectiveShowAnswer}-${isExample}-${is3x3}`}
          >
            <VerticalMath
              problem={problem}
              showAnswer={effectiveShowAnswer}
              showLongDivisionSteps={showDivSteps}
              showMultiplicationSteps={showMulSteps}
              showCarries={showArithmeticCarries}
              isRedExample={isExample}
              pinsetArithmetic={isPureArithmeticVertical}
              largeBoldArithmetic={largeBoldArithmetic}
              size={is3x3 ? 'compact' : 'normal'}
              isPrint={true}
              studentAnswer={studentAnswer}
              onAnswerChange={onAnswerChange}
            />
          </AutoFitWidth>
          {is3x3 && (
            <div
              className={`flex-1 w-full pointer-events-none ${
                isExample || isPureArithmeticVertical || hasDecimalGuides || showDivSteps || showMulSteps
                  ? 'min-h-[4px] print:min-h-[1.5mm]'
                  : 'min-h-[50px] print:min-h-[30mm]'
              }`}
            />
          )}
        </>
      );
    }

    if (problem.numberLine) {
      return <NumberLineProblemRenderer problem={problem} showAnswer={effectiveShowAnswer} isPrint={true} />;
    }

    if (useHorizontalMath) {
      return (
        <div
          className={`w-full min-w-0 ${
            is3x3 ? WORKSHEET_STYLE.vertical.horizWrap3x3 : WORKSHEET_STYLE.vertical.horizWrap2x5
          }`}
        >
          <HorizontalMath
            problem={problem}
            showAnswer={effectiveShowAnswer}
            pinsetArithmetic={pinsetArithmetic}
            largeBoldArithmetic={largeBoldArithmetic}
            size={is3x3 ? 'compact' : 'normal'}
            isPrint={true}
            studentAnswer={studentAnswer}
            onAnswerChange={onAnswerChange}
          />
        </div>
      );
    }

    const inlineBadges =
      inlineNumberWithText && problem.isChallenge ? (
        <span className="inline-flex items-center align-middle mr-1.5 gap-1">
          <span className="font-semibold text-rose-600 text-[10.5px] leading-tight shrink-0">
            {t.worksheetBadgeChallenge}
          </span>
        </span>
      ) : undefined;

    return (
      <TextQuizRenderer
        problem={problem}
        showAnswer={effectiveShowAnswer}
        studentAnswer={studentAnswer}
        onAnswerChange={onAnswerChange}
        isPrint={true}
        hideHeaderEquationPrompt={Boolean(headerEquationPrompt)}
        isCompact3x3={is3x3}
        inlineWithNumber={inlineNumberWithText}
        inlinePrefix={inlineBadges}
        largeBoldArithmetic={largeBoldArithmetic}
        lowerGradeLargeWord={lowerGradeLargeWord}
      />
    );
  };

  const renderRedExampleBox = () => {
    if (!exampleGuideText) return null;
    const lines = exampleGuideText
      .split('\n')
      .map(l => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return null;
    return (
      <div
        className={`example-tip-box mt-1 ${
          is3x3 ? 'px-1.5 py-1.5 gap-1' : 'px-2 py-1.5 gap-1.5'
        } rounded-[4px] bg-[#FFF5F5] border border-dashed border-[#FCA5A5] text-[#DC2626] text-[10.5px] sm:text-[11px] print:text-[9px] font-semibold leading-[1.35] break-keep [overflow-wrap:break-word] w-full min-w-0 shrink-0 flex items-start`}
      >
        <span className="font-extrabold shrink-0 whitespace-nowrap leading-[1.35]">
          {t.worksheetTipTag}
        </span>
        <div className="min-w-0 flex-1 space-y-0.5 [overflow-wrap:break-word]">
          {lines.map((line, idx) => (
            <div key={idx} className="leading-[1.35] min-w-0 [overflow-wrap:break-word]">
              {renderTextWithFractions(line, undefined, { plainCircle: true })}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderVerticalRoundingAnswerBox = () => {
    if (!isVerticalRounding) return null;
    const ansText = String(problem.answerStr || problem.decimalMath?.ansStr || '').trim();
    const ansColorClass = isExample ? 'text-[#DC2626]' : WORKSHEET_STYLE.answerText;
    return (
      <div
        className={`shrink-0 w-full flex items-center justify-end gap-1.5 mt-auto pt-1 ${
          is3x3
            ? 'pr-[10px] pb-[6px] sm:pr-[12px] sm:pb-[8px] print:pr-[8px] print:pb-[5px]'
            : 'pr-[16px] pb-[10px] sm:pr-[20px] sm:pb-[12px] print:pr-[14px] print:pb-[8px]'
        } select-none`}
      >
        <span className="text-[12.5px] print:text-[11px] font-medium text-[#475569] shrink-0">
          {t.worksheetAnswerWord}
        </span>
        <span className="inline-flex items-center justify-center min-w-[74px] sm:min-w-[82px] print:min-w-[66px] h-[34px] sm:h-[36px] print:h-[29px] px-2.5 rounded-[4px] border-[1.5px] border-[#94A3B8] bg-[#FAFCFF]">
          {effectiveShowAnswer ? (
            <span
              className={`${ansColorClass} font-bold tabular-nums leading-none ${
                is3x3 ? WORKSHEET_STYLE.size3x3 : WORKSHEET_STYLE.size2x5
              }`}
            >
              {ansText}
            </span>
          ) : (
            <span className="text-transparent">&nbsp;</span>
          )}
        </span>
      </div>
    );
  };

  const isRedExampleCard = isExample;

  if (is3x3) {
    if (inlineNumberWithText) {
      return (
        <div
          className={`group problem-card ${isRedExampleCard ? 'example-red-card' : ''} border-2 border-dashed border-[#B6C7DE] rounded-[4px] ${WORKSHEET_STYLE.vertical.card} h-full relative bg-white min-h-[250px] print:min-h-0 min-w-0 overflow-hidden`}
        >
          <div className="flex-1 flex items-stretch gap-1.5 w-full min-w-0 min-h-0 pr-0.5">
            <span
              className={`self-start shrink-0 tabular-nums font-semibold text-[#132B4F] leading-[1.42] select-none ${
                lowerGradeLargeWord
                  ? 'text-[14px] sm:text-[14.5px] print:text-[12px] pt-[3px] print:pt-[2px]'
                  : 'text-[12.5px] sm:text-[13px] print:text-[11px] pt-[2px] print:pt-[1.5px]'
              }`}
            >
              {problem.id}.
            </span>
            <div className="flex-1 flex flex-col justify-start min-w-0 min-h-0">
              {renderBody()}
            </div>
          </div>
          {renderRedExampleBox()}
        </div>
      );
    }

    return (
      <div
        className={`group problem-card ${isRedExampleCard ? 'example-red-card' : ''} border-2 border-dashed border-[#B6C7DE] rounded-[4px] ${WORKSHEET_STYLE.vertical.card} h-full relative bg-white min-h-[250px] print:min-h-0 min-w-0 overflow-hidden`}
      >
        <div className="flex items-center justify-between text-[#5A708D] text-[11px] mb-1">
          <div className="flex items-center min-w-0">
            <span className="inline-flex items-center text-[11px] font-medium text-[#5A708D] min-w-0">
              <span className="inline-block mr-1.5 shrink-0 tabular-nums font-semibold text-[#132B4F] text-left">
                {problem.id}.
              </span>
              {problem.isChallenge && (
                <span className="font-semibold text-rose-600 mr-1 shrink-0">
                  {t.worksheetBadgeChallenge}
                </span>
              )}
              {headerEquationPrompt && (
                <span className="font-semibold text-[#132B4F] truncate ml-1">
                  {headerEquationPrompt}
                </span>
              )}
            </span>
          </div>
        </div>

        <div
          className={`flex-1 flex flex-col justify-start ${WORKSHEET_STYLE.vertical.area3x3} w-full min-h-0 items-start ${horizontalAlignClass}`}
        >
          {renderBody()}
        </div>
        {renderVerticalRoundingAnswerBox()}
        {renderRedExampleBox()}
      </div>
    );
  }

  return (
    <div
      className={`group problem-card problem-card-responsive ${isRedExampleCard ? 'example-red-card' : ''} ${WORKSHEET_STYLE.vertical.card} h-full relative min-w-0 overflow-hidden`}
      style={
        minHeightPx !== undefined
          ? ({ '--row-min-h': `${minHeightPx}px` } as React.CSSProperties)
          : undefined
      }
    >
      <div className="flex items-center justify-between gap-2 text-[11px] leading-tight mb-1.5 print:mb-1 shrink-0">
        <span className="inline-flex items-center text-[11px] font-medium text-[#5A708D] tracking-tight truncate">
          <span className="inline-block mr-1.5 shrink-0 tabular-nums font-semibold text-[#132B4F]">
            {problem.id}.
          </span>
          {roleLabel && <span className="shrink-0">{roleLabel}</span>}
          {headerEquationPrompt && (
            <span className="ml-1.5 text-[11.5px] print:text-[10.5px] font-semibold text-[#1E3F70] truncate">
              · {headerEquationPrompt}
            </span>
          )}
        </span>
      </div>

      <div
        className={`${
          isDirectTextQuiz ? 'flex-1 flex flex-col justify-start min-h-0' : 'flex-none flex'
        } items-start justify-start ${horizontalAlignClass} ${WORKSHEET_STYLE.vertical.area2x5} w-full`}
      >
        {renderBody()}
      </div>

      {!isDirectTextQuiz && !exampleGuideText && (
        <div
          className={`calc-space flex-1 w-full pointer-events-none ${
            (pinsetArithmetic ||
              Boolean(problem.decimalMath && problem.decimalMath.op !== '×') ||
              showAllAnswers ||
              isExample) &&
            isVerticalProblem
              ? 'calc-space-micro min-h-[6px] print:min-h-[1.5mm]'
              : problem.fractionVisual ||
                problem.mathVisual ||
                problem.customSvg ||
                (problem.choiceItems && problem.choiceItems.length > 0)
              ? 'calc-space-compact min-h-[16px] print:min-h-[5mm]'
              : 'min-h-[36px] print:min-h-[14mm]'
          }`}
        />
      )}

      {renderVerticalRoundingAnswerBox()}
      {renderRedExampleBox()}
    </div>
  );
};
