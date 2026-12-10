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
import { AutoFitWidth } from './AutoFitWidth';
import { useI18n } from '../services/i18n';

interface TextQuizRendererProps {
  problem: Problem;
  showAnswer?: boolean;
  studentAnswer?: string;
  onAnswerChange?: (val: string) => void;
  isPrint?: boolean;
  hideHeaderEquationPrompt?: boolean;
  isCompact3x3?: boolean;
  inlineWithNumber?: boolean;
  inlinePrefix?: React.ReactNode;
  largeBoldArithmetic?: boolean;
  lowerGradeLargeWord?: boolean;
}

interface AnswerBoxSpec {
  kind: 'fraction' | 'mixed-fraction' | 'number' | 'text';
  displayAnswer: string;
  unitSuffix: string;
}

const SIMPLE_UNITS_PATTERN =
  '(km²|m²|cm²|mm²|m³|cm³|시간|개월|주일|묶음|조각|마리|자루|봉지|송이|개|명|장|권|병|컵|배|원|%|살|회|층|칸|곳|시|분|초|일|년|°|도|cm|mm|km|mL|kg|m|L|g|t)';

const INLINE_FOLLOWING_UNITS = [
  'km²', 'm²', 'cm²', 'mm²',
  'm³', 'cm³',
  'km', 'cm', 'mm', 'mL', 'kg',
  '시간', '개월', '주일', '묶음', '조각', '마리', '자루', '봉지', '송이',
  'm', 'L', 'g', 't',
  '시', '분', '초', '일', '년',
  '°', '도', '%', '개', '명', '원', '배', '칸', '권', '장', '병', '컵', '살', '회', '층', '곳',
];

/**
 * Splits compound-unit or comma-separated answers across multiple inline blanks
 * (e.g. "3 m 60 cm" -> ["3", "60"], "1시간 35분" -> ["1", "35"], "1일 12시간" -> ["1", "12"]).
 */
export function extractBlankAnswerTokens(
  rawText: string,
  answerStr: string,
  answerTemplate?: Problem['answerTemplate']
): string[] {
  if (answerTemplate && answerTemplate.slots.length > 0) {
    return answerTemplate.slots.map(s => s.answer);
  }

  const trimmedAns = String(answerStr || '').trim();
  const blankCount = (rawText.match(/\[[^\]]*\]|□/g) || []).length;
  if (blankCount < 2) {
    return [trimmedAns];
  }

  const compoundPatterns: RegExp[] = [
    // 3-part time (시 분 초)
    /(\d+(?:\.\d+)?)\s*시\s*(\d+(?:\.\d+)?)\s*분\s*(\d+(?:\.\d+)?)\s*초/,
    // 2-part calendar / time (most specific first)
    /(\d+(?:\.\d+)?)\s*년\s*(\d+(?:\.\d+)?)\s*개월/,
    /(\d+(?:\.\d+)?)\s*주일\s*(\d+(?:\.\d+)?)\s*일/,
    /(\d+(?:\.\d+)?)\s*일\s*(\d+(?:\.\d+)?)\s*시간/,
    /(\d+(?:\.\d+)?)\s*시간\s*(\d+(?:\.\d+)?)\s*분/,
    /(\d+(?:\.\d+)?)\s*시\s*(\d+(?:\.\d+)?)\s*분/,
    /(\d+(?:\.\d+)?)\s*분\s*(\d+(?:\.\d+)?)\s*초/,
    // 2-part weight / capacity / length (longer unit names first)
    /(\d+(?:\.\d+)?)\s*t\s*(\d+(?:\.\d+)?)\s*kg/,
    /(\d+(?:\.\d+)?)\s*kg\s*(\d+(?:\.\d+)?)\s*g/,
    /(\d+(?:\.\d+)?)\s*L\s*(\d+(?:\.\d+)?)\s*mL/i,
    /(\d+(?:\.\d+)?)\s*km\s*(\d+(?:\.\d+)?)\s*m(?![a-zA-Z])/,
    /(\d+(?:\.\d+)?)\s*cm\s*(\d+(?:\.\d+)?)\s*mm/,
    /(\d+(?:\.\d+)?)\s*m\s*(\d+(?:\.\d+)?)\s*cm/,
  ];

  for (const regex of compoundPatterns) {
    const m = trimmedAns.match(regex);
    if (m) {
      return m.slice(1);
    }
  }

  if (trimmedAns.includes(',')) {
    return trimmedAns.split(',').map(s => s.trim());
  }

  return [trimmedAns];
}

/**
 * Removes a duplicated trailing unit from an answer rendered inside an inline blank
 * when the text immediately following the blank already displays that same unit
 * (e.g. "[ 3 m ] m" -> "[ 3 ] m", "[ 600 cm ] cm" -> "[ 600 ] cm", "[ 75° ]°" -> "[ 75 ]°").
 */
export function stripDuplicatedFollowingUnit(ans: string, nextSegment: string): string {
  const trimmedAns = String(ans || '').trim();
  const trimmedNext = String(nextSegment || '').trimStart();
  if (!trimmedAns || !trimmedNext) return trimmedAns;

  for (const unit of INLINE_FOLLOWING_UNITS) {
    const isAsciiUnit = /^[a-zA-Z]+$/.test(unit);
    let nextStartsWithUnit = false;

    if (isAsciiUnit) {
      if (trimmedNext.startsWith(unit)) {
        const afterChar = trimmedNext.slice(unit.length, unit.length + 1);
        nextStartsWithUnit = !afterChar || !/[a-zA-Z²³]/.test(afterChar);
      }
    } else if (unit === '시' || unit === '분' || unit === '일') {
      if (trimmedNext.startsWith(unit)) {
        const afterChar = trimmedNext.slice(unit.length, unit.length + 1);
        if (unit === '시' && afterChar === '간') nextStartsWithUnit = false;
        else if (unit === '분' && /[수모자율]/.test(afterChar)) nextStartsWithUnit = false;
        else if (unit === '일' && /[까입인]/.test(afterChar)) nextStartsWithUnit = false;
        else nextStartsWithUnit = true;
      }
    } else {
      nextStartsWithUnit = trimmedNext.startsWith(unit);
    }

    if (!nextStartsWithUnit) continue;

    const escapedUnit = unit.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const ansRegex = new RegExp(`^([\\d.,/\\s]+(?:[과와]\\s*\\d+\\/\\d+)?)\\s*${escapedUnit}$`);
    const m = trimmedAns.match(ansRegex);
    if (m) {
      return m[1].trim();
    }
  }

  return trimmedAns;
}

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
function renderEquationWithFractions(
  expr: string,
  compact: boolean = false
): React.ReactNode {
  const parts = expr.split(/(\s*[+−\-=×÷]\s*)/g);
  const opSpacingClass = compact
    ? 'mx-1 sm:mx-1.5 print:mx-1'
    : 'mx-2 sm:mx-2.5 print:mx-1.5';
  return parts.map((part, idx) => {
    if (!part) return null;
    const trimmedOp = part.trim();
    if (/^[+−\-=×÷]$/.test(trimmedOp)) {
      const displayOp = trimmedOp === '-' ? '−' : trimmedOp;
      return (
        <span
          key={`op-${idx}`}
          className={`inline-block ${opSpacingClass} leading-none select-none`}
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
  inlineWithNumber = false,
  inlinePrefix,
  largeBoldArithmetic = false,
  lowerGradeLargeWord = false,
}) => {
  const { t } = useI18n();
  const rawText = (problem.questionText || problem.displayStr || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/\s*\(\s*○\s*안에\s*알맞은\s*부호\s*\)/g, '')
    .replace(/\s*\(\s*알맞은\s*>\s*,\s*<\s*를\s*쓰세요\s*\)/g, '')
    .replace(/\[\s*○\s*\]/g, '○')
    .replace(/\[\s*>\s*\/\s*<\s*\]/g, '○');
  const answerStr = String(problem.answerStr || '');

  // Detect blanks like [     ], [ ], or □
  // Note: "□ 안에 알맞은 수" referencing a table/diagram blank should keep □ literal and render a bottom-right answer box.
  const blankRegex = /(\[[^\]]*\]|□)/g;
  const isBoxPhraseOnly =
    !/\[[^\]]*\]/.test(rawText) &&
    /□\s*안에/.test(rawText) &&
    rawText.replace(/□\s*안에/g, '').indexOf('□') === -1;
  const hasInlineBlank = !isBoxPhraseOnly && blankRegex.test(rawText);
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
  const unifiedPureNumSize = isCompact3x3
    ? WORKSHEET_STYLE.pureNumSize3x3
    : WORKSHEET_STYLE.pureNumSize2x5;
  const plainWordLen = rawText
    .replace(/\[[^\]]*\]|□/g, '  ')
    .replace(/\s+/g, ' ')
    .trim().length;
  const hasVisualOrChoiceInCard = Boolean(
    problem.fractionVisual ||
      problem.mathVisual ||
      problem.customSvg ||
      (problem.choiceItems && problem.choiceItems.length > 0)
  );
  const isDenseLowerWord =
    plainWordLen > 42 || (hasVisualOrChoiceInCard && plainWordLen > 34);
  const unifiedWordSize = isCompact3x3
    ? lowerGradeLargeWord
      ? inlineWithNumber
        ? isDenseLowerWord
          ? 'text-[16.5px] sm:text-[17px] print:text-[14px]'
          : 'text-[17.5px] sm:text-[18px] print:text-[15px]'
        : 'text-[18.5px] sm:text-[19px] print:text-[15.5px]'
      : inlineWithNumber
      ? WORKSHEET_STYLE.inlineWordSize3x3
      : WORKSHEET_STYLE.wordSize3x3
    : WORKSHEET_STYLE.wordSize2x5;
  const isWordText = /[가-힣a-zA-Z]/.test(rawText);
  const largeBoldPureNumSize = isCompact3x3
    ? 'text-[22.5px] sm:text-[23.5px] print:text-[19.5px]'
    : 'text-[24.5px] sm:text-[25.5px] print:text-[21.5px]';
  const unifiedTextSize = isWordText
    ? unifiedWordSize
    : largeBoldArithmetic
    ? largeBoldPureNumSize
    : unifiedEqSize;

  // 1. Special Case: Handwriting practice (따라 써 보세요)
  if (rawText.includes('따라 써 보세요') || rawText.includes('따라써보세요')) {
    const isWeightTrace = rawText.includes('kg') || rawText.includes('g') || rawText.includes('t');
    const isCapacityTrace = rawText.includes('mL') || rawText.includes('L');

    return (
      <div className={`w-full h-full flex-1 flex flex-col justify-between ${inlineWithNumber ? 'pt-0 pb-1' : 'py-1'}`}>
        <p className={`font-sans tabular-nums font-semibold tracking-normal ${unifiedTextSize} text-[#0B172A] leading-[1.45] break-keep`}>
          {inlinePrefix}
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
      <div className={`w-full h-full flex-1 flex flex-col justify-start ${inlineWithNumber ? 'pt-0 pb-1' : 'py-1'}`}>
        <p className={`font-sans tabular-nums font-semibold tracking-normal ${unifiedTextSize} text-[#0B172A] leading-[1.45] break-keep`}>
          {inlinePrefix}
          {renderTextWithFractions(rawText)}
        </p>
        {showAnswer && (
          <div className={`mt-2 ${unifiedTextSize} font-semibold text-[#1D4ED8] flex items-center`}>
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
    const opCount = (targetEqLine.match(/[+−\-=×÷]/g) || []).length;
    const fracCount = (targetEqLine.match(/\d+\s*\/\s*\d+/g) || []).length;
    const mixedCount = (targetEqLine.match(/\d+\s*[과와]\s*\d+\s*\/\s*\d+/g) || []).length;

    const hasFractionInEq = fracCount > 0 || mixedCount > 0;
    const isPureNumericEq =
      !hasFractionInEq &&
      !/[가-힣a-zA-Z]/.test(targetEqLine) &&
      !/[가-힣a-zA-Z]/.test(showAnswer ? answerStr : '');
    const useCompactOpSpacing =
      isCompact3x3 &&
      (hasFractionInEq
        ? true
        : isPureNumericEq
        ? targetEqLine.length >= 16
        : opCount >= 3 || targetEqLine.length >= 14);
    // 모든 문항(예시풀이 포함)이 동일한 기준 글씨 크기·굵기(font-bold)를 유지하여 들쑥날쑥 방지.
    // 1-2 순수 연산 차시는 초1 가독성을 위해 한 단계 더 크고 진하게(font-extrabold) 표기.
    // 한 줄 폭을 초과하는 초장문 수식만 AutoFitWidth가 줄바꿈 없이 자연스럽게 맞춤.
    const useLargeBoldEq = largeBoldArithmetic && isPureNumericEq;
    const effectiveEqSize = useLargeBoldEq
      ? largeBoldPureNumSize
      : isPureNumericEq
      ? unifiedPureNumSize
      : unifiedEqSize;
    const eqWeightClass = useLargeBoldEq ? 'font-extrabold' : 'font-bold';
    const eqInkClass = useLargeBoldEq ? 'text-[#050C18]' : 'text-[#0B172A]';
    const numericEqSizeClass = `${effectiveEqSize} ${eqWeightClass} ${eqInkClass}`;
    const numericEqAnsClass = `text-[#1D4ED8] ${eqWeightClass} ${effectiveEqSize}`;

    if (eqLines.length > 1) {
      const promptLines = eqLines.slice(0, -1);
      const equationLine = eqLines[eqLines.length - 1];
      return (
        <div className={`w-full flex-1 flex flex-col justify-start ${inlineWithNumber ? 'pt-0 pb-0.5' : 'py-0.5'} gap-1 min-w-0`}>
          {!hideHeaderEquationPrompt &&
            promptLines.map((pLine, pIdx) => (
              <div
                key={pIdx}
                className={`font-sans tabular-nums font-semibold tracking-normal ${unifiedTextSize} text-[#0B172A] leading-[1.45] break-keep`}
              >
                {pIdx === 0 && inlinePrefix}
                {renderTextWithFractions(pLine)}
              </div>
            ))}
          <AutoFitWidth
            className="pt-0.5"
            contentKey={`eq-m-${problem.id}-${equationLine}-${showAnswer ? answerStr : ''}-${isCompact3x3}`}
          >
            <div
              className={`equation-row inline-flex items-center flex-nowrap whitespace-nowrap gap-1 font-sans tabular-nums tracking-normal select-none ${numericEqSizeClass}`}
            >
              <span className="equation-expr flex items-center shrink-0 whitespace-nowrap">
                {renderEquationWithFractions(equationLine, useCompactOpSpacing)}
              </span>
              {showAnswer && (
                <span className={`${numericEqAnsClass} flex items-center shrink-0`}>
                  {renderTextWithFractions(answerStr)}
                </span>
              )}
            </div>
          </AutoFitWidth>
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
        <AutoFitWidth
          contentKey={`eq-s-${problem.id}-${trimmed}-${showAnswer ? answerStr : ''}-${isCompact3x3}`}
        >
          <div
            className={`equation-row inline-flex items-center flex-nowrap whitespace-nowrap gap-1 font-sans tabular-nums tracking-normal select-none ${numericEqSizeClass}`}
          >
            <span className="equation-expr flex items-center shrink-0 whitespace-nowrap">
              {renderEquationWithFractions(trimmed, useCompactOpSpacing)}
            </span>
            {showAnswer && (
              <span className={`${numericEqAnsClass} flex items-center shrink-0`}>
                {renderTextWithFractions(answerStr)}
              </span>
            )}
          </div>
        </AutoFitWidth>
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
    // 4-A. Pure unit-conversion equation without prose (e.g. "3 m 5 cm = □ cm", "1시간 55분 = □분", "30시간 = 1일 □시간")
    // - Sizes each □ box tightly to its exact answer length (+ comfortable handwriting margin)
    // - In 3x3 layout, moves '=' cleanly onto line 2 whenever the single-line equation would feel cramped or wrap awkwardly
    const nonUnitHangul = rawText.replace(/시간|주일|개월|[분초일년]/g, '');
    const isPureUnitConversionEq =
      !rawText.includes('\n') &&
      !/[가-힣]/.test(nonUnitHangul) &&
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
        if (!isCompact3x3) {
          if (len <= 2) return 'min-w-[48px] sm:min-w-[54px] print:min-w-[42px] px-1.5';
          if (len <= 4) return 'min-w-[68px] sm:min-w-[76px] print:min-w-[60px] px-1.5';
          return 'min-w-[88px] sm:min-w-[96px] print:min-w-[76px] px-2';
        }
        if (len <= 1) return 'w-[30px] sm:w-[32px] print:w-[26px]';
        if (len === 2) return 'w-[40px] sm:w-[44px] print:w-[35px]';
        if (len === 3) return 'w-[50px] sm:w-[54px] print:w-[45px]';
        if (len === 4) return 'w-[60px] sm:w-[64px] print:w-[53px]';
        return 'w-[72px] sm:w-[76px] print:w-[64px]';
      };

      const lhsHasCompoundUnits = /\s/.test(lhsText) || /[가-힣].*\d/.test(lhsText);
      const hasSlotPrefix = slots.some(s => Boolean(s.prefix));
      const estLhsPx = lhsText.length * 10;
      const estRhsPx = slots.reduce(
        (sum, s) =>
          sum +
          (s.prefix ? s.prefix.length * 12 + 8 : 0) +
          (String(s.answer).trim().length * 10 + 22) +
          s.unit.length * 11 +
          8,
        0
      );
      const shouldBreakBeforeEqual =
        isCompact3x3 &&
        (lhsHasCompoundUnits ||
          hasSlotPrefix ||
          slots.length >= 2 ||
          estLhsPx + 22 + estRhsPx > 148);

      const renderUnitSlots = () => (
        <span className={`inline-flex items-center ${isCompact3x3 ? 'gap-2' : 'gap-2.5'}`}>
          {slots.map((slot, sIdx) => {
            const cleanSlotAns = stripDuplicatedFollowingUnit(slot.answer, slot.unit);
            return (
              <span key={sIdx} className="inline-flex items-center whitespace-nowrap">
                {slot.prefix && (
                  <span className={isCompact3x3 ? 'mr-1.5' : 'mr-2'}>{slot.prefix}</span>
                )}
                <span
                  className={`inline-flex items-center justify-center rounded-[4px] border-[1.5px] border-[#94A3B8] bg-[#FAFCFF] ${
                    isCompact3x3
                      ? 'h-[36px] sm:h-[38px] print:h-[31px]'
                      : 'h-[40px] sm:h-[42px] print:h-[34px]'
                  } leading-none ${getFittedUnitBlankWidth(cleanSlotAns)}`}
                >
                  {showAnswer ? (
                    <span className={`${WORKSHEET_STYLE.answerText} ${unifiedEqSize} leading-none`}>
                      {cleanSlotAns}
                    </span>
                  ) : (
                    <span className="select-none text-transparent">&nbsp;</span>
                  )}
                </span>
                <span className={isCompact3x3 ? 'ml-[3px]' : 'ml-1.5'}>{slot.unit}</span>
              </span>
            );
          })}
        </span>
      );

      if (shouldBreakBeforeEqual) {
        return (
          <div
            className={`w-full flex-1 flex flex-col justify-start py-1 gap-2 min-w-0 font-sans tabular-nums font-bold tracking-normal text-[#0B172A] ${unifiedEqSize}`}
          >
            <AutoFitWidth contentKey={`unit-b1-${problem.id}-${lhsText}`}>
              <div className="whitespace-nowrap leading-snug">{lhsText}</div>
            </AutoFitWidth>
            <AutoFitWidth contentKey={`unit-b2-${problem.id}-${showAnswer}-${answerStr}`}>
              <div className="inline-flex items-center whitespace-nowrap leading-none">
                <span className="mr-2 select-none">=</span>
                {renderUnitSlots()}
              </div>
            </AutoFitWidth>
            <div className="calc-space flex-1 w-full pointer-events-none min-h-[12px] print:min-h-[4mm]" />
          </div>
        );
      }

      return (
        <div
          className={`w-full flex-1 flex flex-col justify-start py-1.5 min-w-0 font-sans tabular-nums font-bold tracking-normal text-[#0B172A] ${unifiedEqSize}`}
        >
          <AutoFitWidth contentKey={`unit-s-${problem.id}-${lhsText}-${showAnswer}-${answerStr}`}>
            <div className="inline-flex items-center whitespace-nowrap leading-none">
              <span>{lhsText}</span>
              <span className="mx-2 select-none">=</span>
              {renderUnitSlots()}
            </div>
          </AutoFitWidth>
          <div className="calc-space flex-1 w-full pointer-events-none min-h-[16px] print:min-h-[6mm]" />
        </div>
      );
    }

    const rawLines = rawText.split('\n').map(l => l.trim()).filter(Boolean);
    // Tokenize stacked fraction-with-blank-numerator (e.g. "2와 [ ]/5", "[ ]/6") before plain blanks
    const inlineTokenRegex =
      /((?<![/\d])\d+\s*[과와]\s*(?:\[[^\]]*\]|□)\s*\/\s*\d+(?!\d)|(?:\[[^\]]*\]|□)\s*\/\s*\d+(?!\d)|\[[^\]]*\]|□)/g;
    const parts = rawText.split(inlineTokenRegex);

    // Multi-blank answer extraction (supports all compound length/weight/capacity/time units + comma lists)
    const ansTokens = extractBlankAnswerTokens(rawText, answerStr, problem.answerTemplate);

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
            <span className="text-[#1D4ED8] font-bold text-[1em] leading-none">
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
            className={`text-[#1D4ED8] font-bold ${unifiedTextSize} inline-flex items-center px-1`}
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
      const isLargeBlank = Boolean(problem.largeInlineBlank) && !isFracAns && !isMixedAns;
      const hasHangulAns = /[가-힣]/.test(trimmedAns);
      const minWidth = isLargeBlank
        ? hasHangulAns
          ? 'min-w-[116px] sm:min-w-[126px] print:min-w-[104px]'
          : 'min-w-[82px] sm:min-w-[88px] print:min-w-[72px]'
        : getInlineBoxWidthClass(currentAns, isFracAns, isMixedAns);

      return (
        <span
          key={key}
          className={`inline-flex items-center justify-center align-middle mx-1 px-1.5 max-w-full rounded-[4px] border-[1.5px] border-[#94A3B8] bg-[#FAFCFF] relative leading-none ${minWidth} ${
            isFracAns || isMixedAns
              ? WORKSHEET_STYLE.answerBoxSize.inlineFractionBlank
              : isLargeBlank
              ? 'h-[50px] sm:h-[54px] print:h-[42px] my-1'
              : lowerGradeLargeWord && isCompact3x3
              ? 'h-[39px] sm:h-[41px] print:h-[33px] my-0.5'
              : 'h-[36px] sm:h-[38px] print:h-[30px] my-0.5'
          }`}
        >
          {showAnswer ? (
            <span
              className={`text-[#1D4ED8] font-bold ${unifiedTextSize} inline-flex items-center justify-center`}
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
      const rawCurrentAns = ansTokens[currentBlankNo] || ansTokens[0] || answerStr;
      const currentAns = stripDuplicatedFollowingUnit(rawCurrentAns, arr[idx + 1] || '');
      return renderCleanBlank(currentAns, idx, isTrailingAfterEqual(arr, idx));
    };

    // Multi-line Question Layout
    if (rawLines.length > 1) {
      return (
        <div className={`w-full flex-1 flex flex-col justify-start ${inlineWithNumber ? 'pt-0 pb-0.5 space-y-1.5' : 'py-0.5 space-y-1'} min-w-0`}>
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
                      ? `font-sans tabular-nums font-semibold ${unifiedTextSize} text-[#0B172A] tracking-wider leading-[1.5] py-0.5 break-keep min-w-0 w-full`
                      : `font-sans tabular-nums font-semibold tracking-normal ${unifiedTextSize} text-[#0B172A] ${inlineWithNumber ? 'leading-[1.45]' : 'leading-[1.6]'} break-keep min-w-0 w-full`
                  }
                >
                  {lIdx === 0 && inlinePrefix}
                  {renderTextWithFractions(line)}
                </div>
              );
            }

            const lineParts = line.split(inlineTokenRegex);
            return (
              <div
                key={lIdx}
                className={`font-sans tabular-nums font-semibold tracking-normal ${unifiedTextSize} text-[#0B172A] ${
                  problem.largeInlineBlank
                    ? 'leading-[2.0]'
                    : lowerGradeLargeWord && isCompact3x3
                    ? 'leading-[1.78]'
                    : 'leading-[1.7]'
                } break-keep min-w-0 w-full`}
              >
                {lIdx === 0 && inlinePrefix}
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
      <div className={`w-full flex-1 flex flex-col justify-start ${inlineWithNumber ? 'pt-0 pb-0.5 gap-1' : hasVisual ? 'py-0.5 gap-1' : 'py-1'} min-w-0`}>
        <div
          className={`font-sans tabular-nums ${
            largeBoldArithmetic && !isWordText
              ? 'font-extrabold text-[#050C18]'
              : lowerGradeLargeWord && isCompact3x3 && !inlineWithNumber
              ? 'font-bold text-[#050C18]'
              : 'font-semibold text-[#0B172A]'
          } tracking-normal ${unifiedTextSize} ${
            problem.largeInlineBlank
              ? lowerGradeLargeWord && isCompact3x3
                ? 'leading-[2.0]'
                : 'leading-[2.15]'
              : inlineWithNumber
              ? lowerGradeLargeWord && isCompact3x3
                ? 'leading-[1.52]'
                : 'leading-[1.55]'
              : 'leading-[1.7]'
          } break-keep min-w-0 w-full`}
        >
          {inlinePrefix}
          {parts.map((segment, idx) => renderInlineSegment(parts, segment, idx))}
        </div>
        {problem.fractionVisual && (
          <div className="mt-1.5 shrink-0">
            <FractionVisualSvg spec={problem.fractionVisual} />
          </div>
        )}
        {problem.mathVisual && (
          <div
            className={
              problem.mathVisual.kind === 'shape-2d-set' ||
              (problem.mathVisual.kind === 'solid-3d' && problem.mathVisual.enlarged)
                ? 'mt-2 shrink-0 w-full flex justify-center px-1.5 py-0.5'
                : problem.mathVisual.kind === 'pattern-table'
                ? 'mt-4 sm:mt-[18px] print:mt-3.5 shrink-0 w-full min-w-0 pr-0.5'
                : 'mt-1.5 shrink-0'
            }
          >
            <MathVisualSvg spec={problem.mathVisual} showAnswer={showAnswer} compact variantSeed={problem.id} />
          </div>
        )}
        {!problem.mathVisual && problem.customSvg && (
          <div
            className={
              problem.customSvg.includes('data-centered="true"')
                ? 'mt-1.5 shrink-0 w-full flex justify-center px-1 py-0.5 [&_svg]:block'
                : 'mt-1.5 shrink-0 origin-left scale-95 [&_svg]:!mx-0 [&_svg]:block'
            }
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
    problem.mathVisual?.kind === 'vertical-skip-count' ||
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
    if (isCompact3x3) {
      if (len <= 4) return 'min-w-[88px] max-w-full h-[40px] print:min-w-[78px] print:h-[34px] px-2.5';
      if (len <= 8) return 'min-w-[116px] max-w-full h-[40px] print:min-w-[102px] print:h-[34px] px-2.5';
      return 'min-w-[128px] max-w-full min-h-[40px] py-1 print:min-w-[112px] print:min-h-[34px] px-2';
    }
    if (len <= 4) return 'min-w-[122px] h-[44px] print:min-w-[108px] print:h-[38px] px-3';
    if (len <= 8) return 'min-w-[164px] h-[44px] print:min-w-[144px] print:h-[38px] px-3';
    return 'min-w-[196px] max-w-full h-[44px] print:min-w-[168px] print:h-[38px] px-3';
  };

  const isPureNumComparison =
    isComparisonQuestion &&
    !/\d+\s*\/\s*\d+/.test(rawText) &&
    !/[가-힣a-zA-Z]/.test(rawText.replace(/○/g, ''));
  const isPureNumericChoices = Boolean(
    problem.choiceItems &&
      problem.choiceItems.length > 0 &&
      problem.choiceItems.every(c => /^[\d.,\s]+$/.test(c.trim()))
  );

  return (
    <div
      className={`w-full flex-1 flex flex-col justify-start ${
        inlineWithNumber
          ? 'pt-0 pb-0.5 gap-1.5'
          : hasVisual || hasChoices
          ? 'py-0.5 gap-1'
          : 'py-0.5 gap-1.5'
      } min-w-0`}
    >
      <div
        className={
          isComparisonQuestion
            ? `shrink-0 font-sans tabular-nums font-bold ${
                isPureNumComparison
                  ? lowerGradeLargeWord && isCompact3x3
                    ? 'text-[21.5px] sm:text-[22.5px] print:text-[18.5px]'
                    : unifiedPureNumSize
                  : unifiedEqSize
              } tracking-normal text-[#0B172A] leading-relaxed py-1 break-keep flex flex-wrap items-center justify-start gap-x-1 gap-y-0.5 w-full min-w-0`
            : `shrink-0 font-sans tabular-nums font-semibold tracking-normal ${unifiedTextSize} text-[#0B172A] ${
                lowerGradeLargeWord && isCompact3x3
                  ? isDenseLowerWord
                    ? 'leading-[1.38]'
                    : 'leading-[1.42]'
                  : inlineWithNumber || hasVisual || hasChoices
                  ? 'leading-[1.45]'
                  : 'leading-[1.55]'
              } break-keep whitespace-pre-line w-full min-w-0`
        }
      >
        {inlinePrefix}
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
        <div
          className={
            problem.mathVisual.kind === 'shape-2d-set' ||
            (problem.mathVisual.kind === 'solid-3d' && problem.mathVisual.enlarged)
              ? 'shrink-0 w-full flex justify-center px-1.5 py-1'
              : problem.mathVisual.kind === 'pattern-table'
              ? 'mt-3 sm:mt-3.5 print:mt-2.5 shrink-0 w-full min-w-0 pr-0.5'
              : 'shrink-0'
          }
        >
          <MathVisualSvg
            spec={problem.mathVisual}
            showAnswer={showAnswer}
            compact={isCompact3x3}
            variantSeed={problem.id}
          />
        </div>
      )}

      {/* Legacy inline SVG support */}
      {!problem.mathVisual && problem.customSvg && (
        <div
          className={
            problem.customSvg.includes('data-centered="true"')
              ? 'shrink-0 w-full flex justify-center px-1 py-1 [&_svg]:block'
              : 'shrink-0 origin-left scale-95 [&_svg]:!mx-0 [&_svg]:block'
          }
          dangerouslySetInnerHTML={{ __html: problem.customSvg }}
        />
      )}

      {/* Clean Choice Box for Multiple-Choice Problems */}
      {hasChoices && problem.choiceItems && (
        <div
          className={`shrink-0 w-full rounded-[4px] border border-[#D0DCEB] bg-[#F8FAFD] px-2.5 flex items-center justify-around font-sans tabular-nums ${
            isPureNumericChoices && problem.choiceItems.length <= 4
              ? 'flex-nowrap gap-x-2 min-h-[72px] print:min-h-[60px] py-2 font-bold'
              : isPureNumericChoices
              ? 'flex-wrap gap-x-3 gap-y-1.5 py-2 font-bold'
              : 'flex-wrap gap-x-3 gap-y-1.5 py-2 font-semibold'
          } text-[#0B172A] ${
            lowerGradeLargeWord && isCompact3x3 && !isPureNumericChoices
              ? 'text-[15.5px] sm:text-[16px] print:text-[13px]'
              : unifiedTextSize
          }`}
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
      {showWordProblemAnswerBox && problem.answerTemplate && problem.answerTemplate.slots.length > 0 ? (
        <div className={isCompact3x3 ? WORKSHEET_STYLE.answerBoxWrap3x3 : WORKSHEET_STYLE.answerBoxWrap}>
          {(problem.answerTemplate.prefix ?? t.worksheetAnswerWord) !== '' && (
            <span className="text-[13px] print:text-[11.5px] font-medium text-[#475569] shrink-0 mr-0.5">
              {problem.answerTemplate.prefix ?? t.worksheetAnswerWord}
            </span>
          )}
          {problem.answerTemplate.slots.map((slot, sIdx) => {
            const isTightMulti3x3 = isCompact3x3 && problem.answerTemplate!.slots.length >= 2;
            const slotLabelSize = isTightMulti3x3
              ? 'text-[13px] sm:text-[13.5px] print:text-[11.5px]'
              : unifiedTextSize;
            return (
              <React.Fragment key={sIdx}>
                {slot.prefix && (
                  <span
                    className={`${slotLabelSize} font-bold text-[#0B172A] shrink-0 whitespace-nowrap ${
                      sIdx > 0 ? (isTightMulti3x3 ? 'ml-1.5 mr-0.5' : 'ml-2 mr-1') : 'mr-0.5'
                    }`}
                  >
                    {slot.prefix}
                  </span>
                )}
                <span
                  className={`inline-flex items-center justify-center rounded-[4px] border-[1.5px] border-[#94A3B8] bg-[#FAFCFF] ${
                    isTightMulti3x3
                      ? 'min-w-[42px] sm:min-w-[46px] print:min-w-[36px] h-[34px] print:h-[28px] px-1.5'
                      : 'min-w-[54px] sm:min-w-[60px] print:min-w-[46px] h-[40px] print:h-[34px] px-2'
                  } ${!slot.prefix && sIdx > 0 ? (isTightMulti3x3 ? 'ml-1' : 'ml-1.5') : ''}`}
                >
                  {showAnswer ? (
                    <span
                      className={`${WORKSHEET_STYLE.answerText} font-bold inline-flex items-center justify-center leading-none ${
                        isTightMulti3x3 ? 'text-[14.5px] sm:text-[15px] print:text-[12.5px]' : unifiedTextSize
                      }`}
                    >
                      {slot.answer}
                    </span>
                  ) : (
                    <span className="text-transparent">&nbsp;</span>
                  )}
                </span>
                {slot.unit && (
                  <span className={`${slotLabelSize} font-bold text-[#0B172A] shrink-0 whitespace-nowrap`}>
                    {slot.unit}
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      ) : showWordProblemAnswerBox && problem.wideAnswerBox && answerBoxSpec ? (
        <div className="w-full flex items-center justify-start gap-1.5 pt-1 mt-auto min-w-0">
          <span className="text-[13px] print:text-[11.5px] font-medium text-[#475569] shrink-0">
            {t.worksheetAnswerWord}
          </span>
          <span className="flex-1 min-w-0 h-[44px] sm:h-[46px] print:h-[38px] px-2 rounded-[4px] border-[1.5px] border-[#94A3B8] bg-[#FAFCFF] inline-flex items-center justify-center overflow-hidden">
            {showAnswer ? (
              <AutoFitWidth contentKey={`wide-ans-${problem.id}-${answerBoxSpec.displayAnswer}`}>
                <span
                  className={`${WORKSHEET_STYLE.answerText} font-bold whitespace-nowrap leading-none text-[15px] sm:text-[16px] print:text-[13.5px]`}
                >
                  {renderTextWithFractions(answerBoxSpec.displayAnswer)}
                </span>
              </AutoFitWidth>
            ) : (
              <span className="text-transparent">&nbsp;</span>
            )}
          </span>
        </div>
      ) : (
        showWordProblemAnswerBox &&
        answerBoxSpec && (
          <div className={isCompact3x3 ? WORKSHEET_STYLE.answerBoxWrap3x3 : WORKSHEET_STYLE.answerBoxWrap}>
            <span className="text-[13px] print:text-[11.5px] font-medium text-[#475569] shrink-0">
              {t.worksheetAnswerWord}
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
              <span className={`${unifiedTextSize} font-semibold text-[#0B172A]`}>
                {answerBoxSpec.unitSuffix}
              </span>
            )}
          </div>
        )
      )}
    </div>
  );
};
