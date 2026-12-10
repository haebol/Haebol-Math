/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { Problem, TargetAnalysis } from '../types/math';
import { Grade2WorksheetData } from '../services/multiplicationGrade2';
import { findUnitMetaByTargetId, getGrade2StepsForMode } from '../services/unitCatalog';
import { isSpecial2x4Target } from '../services/specialSteps';
import { isComprehensive3x3Target } from '../services/generator';
import { ManduMascot } from './ManduMascot';
import {
  DEFAULT_HEADER_CONFIG,
  formatTodayCompactDate,
  WorksheetHeaderConfig,
} from '../services/teacherPrefs';
import { MasterQuestionCard, analyzeWorksheetCard, computeSheet3x3Indents } from './MasterQuestionCard';
import { Grade2WorksheetView } from './Grade2WorksheetView';
import { ScaledA4Sheet } from './ScaledA4Sheet';
import { renderTextWithFractions } from '../utils/fraction';
import { getCircledNumber, stripStepNumberPrefix } from '../utils/stepLabel';
import {
  buildRedSolvingGuide,
  getExampleProblemIds,
} from '../services/unit4FractionHelpers';
import {
  getLocalizedRoleLabel,
  getLocalizedStepTitle,
  getLocalizedUnitShortName,
  useI18n,
} from '../services/i18n';
import {
  buildAnswerQrUrl,
  buildDecodedQrAnswerKey,
  buildQrSvgData,
  DecodedQrAnswerKey,
  isAnswerQrPilotWorksheet,
} from '../services/qrAnswerKey';

interface WorksheetViewProps {
  problems: Problem[];
  target: TargetAnalysis;
  showAllAnswers: boolean;
  showFirstTargetExample?: boolean;
  setShowAllAnswers: (val: boolean) => void;
  includeTeacherAnswerPrint: boolean;
  setIncludeTeacherAnswerPrint: (val: boolean) => void;
  onRegenerate: () => void;
  onPrint: () => void;
  onDownloadPdf: () => void;
  isExportingPdf?: boolean;
  isAnswerPrintPage?: boolean;
  isPrintStaging?: boolean;
  worksheetMode?: 'cumulative' | 'drill';
  headerConfig?: WorksheetHeaderConfig;
  setBadgeLabel?: string;
  pregeneratedGrade2Worksheet?: Grade2WorksheetData;
  onRegenerateSingleGrade2Item?: (sectionId: number, itemId: number) => void;
  /** Optional overrides used for bundled workbooks (e.g. vacation review bundle) */
  customHeaderTitle?: string;
  customHeaderRight?: string;
  pageNumberLabel?: string;
  /** Forces a specific problem ID (e.g. 1 in vacation bundles) to show red example solution + tip */
  forcedExampleProblemId?: number | null;
  /** Optional toggle for pilot top-right answer-verification QR (defaults to true on pilot step) */
  includeAnswerQr?: boolean;
  /** Opens the in-app mobile answer-key screen when the user clicks the QR on screen */
  onOpenAnswerQr?: (data: DecodedQrAnswerKey) => void;
}

interface ResolvedWorksheetRow {
  rowClass: string;
  minHeightPx: number;
  problems: (Problem | undefined)[];
}

function hasRowVisual(pair: (Problem | undefined)[]): boolean {
  return pair.some(p => Boolean(p?.fractionVisual || p?.mathVisual || p?.customSvg));
}

function hasRowDivVertical(pair: (Problem | undefined)[]): boolean {
  return pair.some(p => p?.type === 'division' && p?.format === 'vertical');
}

function hasRowNaturalDivVertical(pair: (Problem | undefined)[]): boolean {
  return pair.some(p => p?.type === 'division' && p?.format === 'vertical' && !p?.decimalMath);
}

/**
 * Automatic content-driven row height & layout resolver for all 71 units.
 * Replaces per-unit hardcoded layout tables while preserving exact A4 1-page print fit.
 */
function resolveWorksheetRows(
  problems: Problem[],
  isSpecial2x4: boolean,
  worksheetMode: 'cumulative' | 'drill'
): ResolvedWorksheetRow[] {
  if (isSpecial2x4) {
    return [0, 2, 4, 6].map((startIdx, idx) => ({
      rowClass: `worksheet-row-nl-${idx + 1}`,
      minHeightPx: 210,
      problems: [problems[startIdx], problems[startIdx + 1]],
    }));
  }

  const pairs = [0, 2, 4, 6, 8].map(startIdx => [problems[startIdx], problems[startIdx + 1]]);
  const sheetHasDivVert = pairs.some(hasRowDivVertical);

  if (worksheetMode === 'drill') {
    return pairs.map((pair, rIdx) => {
      const rowDivVert = hasRowDivVertical(pair);
      const rowVisual = hasRowVisual(pair);
      const minHeightPx = rowDivVert
        ? 195
        : sheetHasDivVert && !rowVisual
        ? 92
        : rowVisual
        ? 164
        : 138;
      return {
        rowClass: `worksheet-row-drill-${rIdx + 1}`,
        minHeightPx,
        problems: pair,
      };
    });
  }

  // Standard 2x5 Cumulative layout (1~4 선수학습, 5~6 누적복습, 7~10 오늘목표)
  const hasLowerDivVert = pairs.slice(3).some(hasRowDivVertical);

  return pairs.map((pair, rIdx) => {
    const rowDivVert = hasRowDivVertical(pair);
    const rowNatDivVert = hasRowNaturalDivVertical(pair);
    const rowVisual = hasRowVisual(pair);
    const rowVertical = pair.some(p => p?.format === 'vertical');
    const rowTwoByTwoMul = pair.some(isMultiDigitVerticalMul);

    let minHeightPx: number;
    if (rowNatDivVert) {
      minHeightPx = hasLowerDivVert
        ? rIdx === 4
          ? 260
          : rIdx === 3
          ? 195
          : 128
        : 185;
    } else if (rowDivVert) {
      minHeightPx = hasLowerDivVert ? (rIdx >= 3 ? 195 : 128) : 185;
    } else if (rowTwoByTwoMul && !hasLowerDivVert) {
      minHeightPx = 185;
    } else if (rowVisual) {
      minHeightPx = rIdx >= 3 ? 148 : rIdx === 2 ? 125 : 118;
    } else if (sheetHasDivVert && hasLowerDivVert) {
      // Keep top warm-up rows compact when lower rows hold tall vertical long division
      minHeightPx = rIdx === 0 ? 75 : rIdx === 1 ? 70 : rIdx === 2 ? 88 : 130;
    } else if (rowVertical) {
      minHeightPx = rIdx >= 3 ? 145 : 148;
    } else if (sheetHasDivVert) {
      // Non-division unit containing vertical division in warm-up/review: compact horizontal warm-ups
      minHeightPx = rIdx <= 2 ? 74 : 130;
    } else {
      minHeightPx = rIdx >= 3 ? 130 : rIdx === 2 ? 95 : 85;
    }

    return {
      rowClass: `worksheet-row-${rIdx + 1}`,
      minHeightPx,
      problems: pair,
    };
  });
}

function isMultiDigitVerticalMul(p?: Problem): boolean {
  return Boolean(
    p &&
      p.type === 'multiplication' &&
      p.format === 'vertical' &&
      !p.mathVisual &&
      (p.num1 ?? 0) >= 10 &&
      (p.num2 ?? 0) >= 10
  );
}

export const WorksheetView: React.FC<WorksheetViewProps> = ({
  problems,
  target,
  showAllAnswers,
  showFirstTargetExample = false,
  setShowAllAnswers,
  includeTeacherAnswerPrint,
  setIncludeTeacherAnswerPrint,
  onRegenerate,
  onPrint,
  onDownloadPdf,
  isExportingPdf = false,
  isAnswerPrintPage = false,
  isPrintStaging = false,
  worksheetMode = 'cumulative',
  headerConfig = DEFAULT_HEADER_CONFIG,
  setBadgeLabel,
  pregeneratedGrade2Worksheet,
  onRegenerateSingleGrade2Item,
  customHeaderTitle,
  customHeaderRight,
  pageNumberLabel,
  forcedExampleProblemId,
  includeAnswerQr = true,
  onOpenAnswerQr,
}) => {
  const { lang, t } = useI18n();
  const [studentAnswers, setStudentAnswers] = useState<Record<number, string>>({});

  const showPilotAnswerQr =
    !target.id.startsWith('g2_') &&
    includeAnswerQr !== false &&
    !showAllAnswers &&
    !isAnswerPrintPage &&
    problems.length > 0 &&
    isAnswerQrPilotWorksheet(target.id, worksheetMode);

  const pilotAnswerQr = useMemo(() => {
    if (!showPilotAnswerQr) return null;
    const url = buildAnswerQrUrl(target.id, problems);
    return {
      url,
      svg: buildQrSvgData(url),
    };
  }, [showPilotAnswerQr, target.id, problems]);

  // Grade 2 Term 2 곱셈구구 uses its dedicated compact drill/cumulative view
  if (target.id.startsWith('g2_')) {
    return (
      <Grade2WorksheetView
        target={target}
        showAllAnswers={showAllAnswers}
        showFirstTargetExample={showFirstTargetExample || showAllAnswers}
        setShowAllAnswers={setShowAllAnswers}
        includeTeacherAnswerPrint={includeTeacherAnswerPrint}
        setIncludeTeacherAnswerPrint={setIncludeTeacherAnswerPrint}
        onRegenerate={onRegenerate}
        onPrint={onPrint}
        onDownloadPdf={onDownloadPdf}
        isExportingPdf={isExportingPdf}
        isAnswerPrintPage={isAnswerPrintPage}
        isPrintStaging={isPrintStaging}
        worksheetMode={worksheetMode}
        headerConfig={headerConfig}
        setBadgeLabel={setBadgeLabel}
        pregeneratedWorksheet={pregeneratedGrade2Worksheet}
        onRegenerateSingleGrade2Item={onRegenerateSingleGrade2Item}
        customHeaderTitle={customHeaderTitle}
        customHeaderRight={customHeaderRight}
        pageNumberLabel={pageNumberLabel}
      />
    );
  }

  const matchedMeta = findUnitMetaByTargetId(target.id);
  const matchedUnit = matchedMeta?.unit || null;
  const matchedUnitKey =
    matchedMeta && matchedUnit ? `${matchedMeta.gradeTerm}::${matchedUnit.id}` : '';
  const isPinsetArithmeticUnit =
    matchedMeta?.gradeTerm === '3-2' &&
    (matchedUnit?.id === 1 || matchedUnit?.id === 2);
  // 1학년(1-1·1-2) 순수 연산 단원: 초등 1학년 가독성을 위해 숫자 크기·굵기 강화
  const isGrade1PureArithmetic =
    (matchedMeta?.gradeTerm === '1-1' && matchedUnit?.id === 3) ||
    (matchedMeta?.gradeTerm === '1-2' &&
      (matchedUnit?.id === 2 || matchedUnit?.id === 4 || matchedUnit?.id === 6));
  // 저학년(1-1 ~ 2-2) 종합·방학연산 문장제 텍스트 가독성 확대 플래그
  const isLowerGradeTerm =
    matchedMeta?.gradeTerm === '1-1' ||
    matchedMeta?.gradeTerm === '1-2' ||
    matchedMeta?.gradeTerm === '2-1' ||
    matchedMeta?.gradeTerm === '2-2';
  // 자연수 및 소수의 덧셈·뺄셈·곱셈 순수 연산 [종합]/[방학연산] 차시 (세로셈 자릿값 보조 점선 일괄 적용)
  const PURE_ADD_SUB_MUL_COMP_IDS = new Set([
    'unit_1_1_3_step07',
    'unit_1_1_3_step08',
    'unit_1_1_3_step09',
    'unit_1_2_2_step09',
    'unit_1_2_2_step10',
    'unit_1_2_2_step11',
    'unit_1_2_4_step06',
    'unit_1_2_4_step07',
    'unit_1_2_4_step08',
    'unit_1_2_6_step07',
    'unit_1_2_6_step08',
    'unit_1_2_6_step09',
    'unit_2_1_3_step09',
    'unit_2_1_3_step10',
    'unit_2_1_3_step11',
    'unit_2_1_3_step12',
    'unit1_3_1_step10',
    'unit1_3_1_step11',
    'unit1_3_1_step12',
    'unit4_3_1_step06',
    'unit4_3_1_step07',
    'unit4_3_1_step08',
    'unit1_step10',
    'unit1_step11',
    'unit1_step12',
    'unit_4_1_3_step15',
    'unit3_4_2_step11',
    'unit3_4_2_step12',
    'unit3_4_2_step14',
    'unit_5_2_4_step10',
    'unit_5_2_4_step11',
    'unit_5_2_4_step12',
  ]);
  const isPureAddSubMulCompSheet = PURE_ADD_SUB_MUL_COMP_IDS.has(target.id);
  const isEnlargedClock2x3 =
    target.id === 'unit_1_2_5_step06' || target.id === 'unit_1_2_5_step07';
  // 자연수 순수 사칙연산 단원(소수·분수 제외): 풀이팁 박스 없이 세로셈 전체 풀이 + 받아올림/받아내림으로 직관 안내
  const isPureNaturalArithmeticUnit =
    target.id !== 'unit_1_1_3_step10' &&
    [
      '1-1::3',
      '1-2::2',
      '1-2::4',
      '1-2::6',
      '2-1::3',
      '2-2::2',
      '3-1::1',
      '3-1::3',
      '3-1::4',
      '3-2::1',
      '3-2::2',
      '4-1::3',
    ].includes(matchedUnitKey);
  const unitShortLabel =
    matchedUnit && matchedMeta
      ? getLocalizedUnitShortName(matchedMeta.gradeTerm, matchedUnit.id, matchedUnit.shortName, lang)
      : '';
  const gradeTermLabel = matchedMeta
    ? lang === 'ko'
      ? t.gradeLabelFull(matchedMeta.gradeTerm)
      : t.gradeLabelShort(matchedMeta.gradeTerm)
    : '';
  const targetPresetIdx =
    matchedMeta?.gradeTerm === '2-2' && matchedUnit?.id === 2
      ? getGrade2StepsForMode(worksheetMode).findIndex(p => p.id === target.id)
      : matchedUnit
      ? matchedUnit.steps.findIndex(p => p.id === target.id)
      : -1;
  const targetNumberPrefix = targetPresetIdx >= 0 ? getCircledNumber(targetPresetIdx) : '';

  const cleanTargetTitleKo = stripStepNumberPrefix(target.title);
  const cleanTargetTitle = getLocalizedStepTitle(target.id, cleanTargetTitleKo, lang);

  const handleAnswerChange = (problemId: number, val: string) => {
    setStudentAnswers(prev => ({
      ...prev,
      [problemId]: val,
    }));
  };

  const isFractionNumberLine = target.id === 'unit4_step_numberline';
  const isSpecial2x4 = isSpecial2x4Target(target);
  const is3x3Layout = !isSpecial2x4 && isComprehensive3x3Target(target);

  const rows = resolveWorksheetRows(problems, isSpecial2x4, worksheetMode);
  const sheetHasDivRows =
    !isSpecial2x4 &&
    (worksheetMode === 'drill'
      ? rows.some(r => hasRowDivVertical(r.problems))
      : rows.slice(3).some(r => hasRowDivVertical(r.problems)));
  const sheetHasTwoByTwoMul =
    !isSpecial2x4 &&
    !sheetHasDivRows &&
    (worksheetMode === 'drill'
      ? rows.some(r => r.problems.some(isMultiDigitVerticalMul))
      : rows.slice(3).some(r => r.problems.some(isMultiDigitVerticalMul)));
  const sheetHasNonDivVerticalSolve =
    !isSpecial2x4 &&
    !sheetHasDivRows &&
    !sheetHasTwoByTwoMul &&
    rows.some(r => r.problems.some(p => p?.format === 'vertical'));

  const sheetCardKinds = problems
    .filter((p): p is Problem => Boolean(p))
    .map(p => analyzeWorksheetCard(p).cardKind);
  const sheetHasWord = sheetCardKinds.includes('word');
  const sheetHasVertical = sheetCardKinds.includes('vertical');
  const sheet3x3Indents = is3x3Layout
    ? computeSheet3x3Indents(problems, sheetCardKinds)
    : undefined;

  // 전 단원 공통: 예시풀이 문항 결정 (다중 예시풀이 지원: 예) unit4_step10 → 1·2번, unit4_step13 → 4번)
  const exampleProblemIdSet = new Set(
    getExampleProblemIds(problems, target, worksheetMode, {
      showFirstTargetExample: showFirstTargetExample || showAllAnswers,
      forcedExampleProblemId,
    })
  );

  const defaultModeBrand =
    worksheetMode === 'drill' ? t.worksheetBrandDrill : t.worksheetBrandCumulative;
  const brandSheetPrefix = headerConfig.customBrandName.trim() || defaultModeBrand;
  const autoDateStr = headerConfig.dateMode === 'auto' ? formatTodayCompactDate() : '';

  const sheetContent = (
    <div
      id={isPrintStaging ? undefined : 'printable-worksheet'}
      data-staged-sheet={isPrintStaging ? 'true' : undefined}
      className={`worksheet-page unified-worksheet-sheet ${includeTeacherAnswerPrint ? 'has-teacher-answers' : ''} flex flex-col bg-white p-6 rounded-[4px] shadow-[0_2px_12px_rgba(19,43,79,0.07)] border border-[#D0DCEB] print:p-0 print:border-none print:shadow-none print:rounded-none`}
    >
      {/* Printable Header — Single row matching PC & A4 print */}
      <header
        className={`border-b-2 border-[#132B4F] ${
          pilotAnswerQr
            ? 'pt-0 pb-1.5 mb-2.5 print:pt-0 print:pb-1 print:mb-1.5'
            : 'pt-0.5 pb-2.5 mb-3 print:pt-0 print:pb-1.5 print:mb-1.5'
        } overflow-visible`}
      >
        <div className="flex items-center justify-between gap-2.5 text-[#102340] overflow-visible">
          <div className="flex items-center gap-1.5 min-w-0 overflow-visible">
            <ManduMascot variant="worksheet" isStatic={isPrintStaging} />
            <div
              className={`${
                lang === 'ko'
                  ? customHeaderTitle && customHeaderTitle.length >= 34
                    ? 'text-[14px] sm:text-[14.5px] print:text-[12.5px]'
                    : 'text-[15px] print:text-[13.5px]'
                  : 'text-[13.5px] print:text-[12.5px]'
              } font-bold tracking-tight font-sans leading-snug whitespace-nowrap truncate`}
            >
              <span>
                {customHeaderTitle ? (
                  customHeaderTitle
                ) : (
                  <>
                    {brandSheetPrefix} |{' '}
                    {unitShortLabel ? `${unitShortLabel} ` : ''}
                    {targetNumberPrefix ? `${targetNumberPrefix} ` : ''}
                    {cleanTargetTitle}
                  </>
                )}
              </span>
              {setBadgeLabel && (
                <span className="ml-1.5 text-xs font-extrabold text-[#3E5573]">
                  ({setBadgeLabel})
                </span>
              )}
              {isAnswerPrintPage && (
                <span className="ml-1.5 text-[#1D4ED8] font-extrabold">
                  {t.worksheetAnswerKeyTag}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs print:text-[11.5px] font-semibold text-[#102340] tracking-tight whitespace-nowrap shrink-0">
            {customHeaderRight ? (
              <>
                <span className="font-extrabold text-[#132B4F] tabular-nums">
                  {customHeaderRight}
                </span>
                <span className="inline-flex items-center text-[#3E5573]">
                  {lang === 'ko' ? (
                    <>
                      <span>날짜 (</span>
                      <span className="inline-block w-[30px]">&nbsp;</span>
                      <span>월</span>
                      <span className="inline-block w-[30px]">&nbsp;</span>
                      <span>일)</span>
                    </>
                  ) : (
                    <span>{t.vacationDateLine}</span>
                  )}
                </span>
              </>
            ) : (
              <>
                {gradeTermLabel && (
                  <span className="font-bold text-[#102340]">
                    {gradeTermLabel}
                  </span>
                )}
                <span className="inline-flex items-center">
                  <span>{t.worksheetNameLabel} (</span>
                  <span
                    className={`inline-block ${
                      pilotAnswerQr
                        ? 'w-[66px] print:w-[62px]'
                        : 'w-[84px] print:w-[80px]'
                    }`}
                  >
                    &nbsp;
                  </span>
                  <span>)</span>
                </span>
                {autoDateStr && (
                  <span className="text-[11px] font-medium text-[#5A708D]">
                    {autoDateStr}
                  </span>
                )}
              </>
            )}

            {/* Answer-Check QR in top-right header (div instead of button so @media print never hides it) */}
            {pilotAnswerQr && (
              <div
                role={!isPrintStaging && onOpenAnswerQr ? 'button' : undefined}
                tabIndex={!isPrintStaging && onOpenAnswerQr ? 0 : undefined}
                onClick={() => {
                  if (!isPrintStaging && onOpenAnswerQr) {
                    onOpenAnswerQr(buildDecodedQrAnswerKey(target.id, problems));
                  }
                }}
                onKeyDown={e => {
                  if (
                    !isPrintStaging &&
                    onOpenAnswerQr &&
                    (e.key === 'Enter' || e.key === ' ')
                  ) {
                    e.preventDefault();
                    onOpenAnswerQr(buildDecodedQrAnswerKey(target.id, problems));
                  }
                }}
                title={t.qrBadgeTitle}
                className={`answer-qr-badge inline-flex items-center gap-1 pl-1 pr-0.5 py-0.5 rounded-[4px] border border-[#CBD8EA] bg-white shrink-0 ${
                  !isPrintStaging && onOpenAnswerQr
                    ? 'cursor-pointer hover:border-[#132B4F] transition-colors'
                    : 'cursor-default'
                }`}
              >
                <span className="flex flex-col items-center justify-center text-[8px] print:text-[6.5px] font-extrabold text-[#3E5573] leading-[1.08] select-none">
                  <span>{t.qrBadgeTop}</span>
                  <span>{t.qrBadgeBottom}</span>
                </span>
                <svg
                  viewBox={`0 0 ${pilotAnswerQr.svg.viewBoxSize} ${pilotAnswerQr.svg.viewBoxSize}`}
                  className="w-[34px] h-[34px] print:w-[10mm] print:h-[10mm] block shrink-0"
                  role="img"
                  aria-label={t.qrBadgeAria}
                  shapeRendering="crispEdges"
                >
                  <rect
                    width={pilotAnswerQr.svg.viewBoxSize}
                    height={pilotAnswerQr.svg.viewBoxSize}
                    fill="#FFFFFF"
                  />
                  <path d={pilotAnswerQr.svg.path} fill="#102340" />
                </svg>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Grid Layout: 2x3 (enlarged 1-2 Clock comprehensive), 3x3 (9 problems) or 2x5 / 2x4 */}
      {isEnlargedClock2x3 ? (
        <div
          id="worksheet-container"
          className="problems-grid flex-1 min-h-0 grid grid-cols-2 grid-rows-3 gap-3 print:gap-2.5 w-full min-h-[860px] print:min-h-0"
        >
          {problems.map(prob => {
            if (!prob) return null;
            const isExampleCard = exampleProblemIdSet.has(prob.id);
            const exampleGuideText = isExampleCard
              ? buildRedSolvingGuide(prob, target)
              : undefined;
            return (
              <MasterQuestionCard
                key={prob.id}
                problem={prob}
                layout="3x3"
                sheetHasWord={sheetHasWord}
                sheetHasVertical={sheetHasVertical}
                showAllAnswers={showAllAnswers}
                isExampleCard={isExampleCard}
                exampleGuideText={exampleGuideText}
                pinsetArithmetic={false}
                lowerGradeLargeWord={isLowerGradeTerm}
                studentAnswer={studentAnswers[prob.id]}
                onAnswerChange={val => handleAnswerChange(prob.id, val)}
              />
            );
          })}
        </div>
      ) : is3x3Layout ? (
        <div id="worksheet-container" className="problems-grid grid-3x3 w-full">
          {problems.map(prob => {
            if (!prob) return null;
            const isExampleCard = exampleProblemIdSet.has(prob.id);
            const exampleGuideText =
              isExampleCard && !isPureNaturalArithmeticUnit
                ? buildRedSolvingGuide(prob, target)
                : undefined;
            return (
              <MasterQuestionCard
                key={prob.id}
                problem={prob}
                layout="3x3"
                sheetHasWord={sheetHasWord}
                sheetHasVertical={sheetHasVertical}
                sheet3x3Indents={sheet3x3Indents}
                showAllAnswers={showAllAnswers}
                isExampleCard={isExampleCard}
                exampleGuideText={exampleGuideText}
                pinsetArithmetic={isPinsetArithmeticUnit || isPureAddSubMulCompSheet}
                largeBoldArithmetic={isGrade1PureArithmetic}
                lowerGradeLargeWord={isLowerGradeTerm}
                studentAnswer={studentAnswers[prob.id]}
                onAnswerChange={val => handleAnswerChange(prob.id, val)}
              />
            );
          })}
        </div>
      ) : (
        <div
          id="worksheet-container"
          className={`problems-grid grid-2x5 worksheet-grid ${
            !isSpecial2x4 && rows.some(r => hasRowVisual(r.problems)) ? 'has-visual-rows' : ''
          } ${
            sheetHasTwoByTwoMul ? 'has-two-by-two-mul' : ''
          } ${
            sheetHasDivRows ? 'has-div-rows' : ''
          } ${
            sheetHasNonDivVerticalSolve ? 'has-vertical-solve' : ''
          } border-2 border-dashed border-[#B6C7DE] rounded-[4px] overflow-hidden divide-y-2 divide-dashed divide-[#B6C7DE] bg-white`}
        >
          {rows.map((row, rowIdx) => {
            const rowHasVisual = !isSpecial2x4 && hasRowVisual(row.problems);
            const rowHasVertical = row.problems.some(p => p?.format === 'vertical');
            const isCompactPrereq =
              !isSpecial2x4 &&
              worksheetMode !== 'drill' &&
              !rowHasVisual &&
              !rowHasVertical &&
              rowIdx <= 1;
            const rowHasTwoByTwoMul = row.problems.some(isMultiDigitVerticalMul);
            const rowHasDivVert = hasRowDivVertical(row.problems);
            const rowIsHorizOnly = row.problems.every(p => !p || p.format === 'horizontal');
            const mulSpacingClass = sheetHasTwoByTwoMul
              ? rowHasTwoByTwoMul
                ? 'two-by-two-mul-row'
                : !rowHasVisual && rowIsHorizOnly
                ? 'compact-for-mul-row-horiz'
                : !rowHasVisual
                ? 'compact-for-mul-row'
                : ''
              : '';
            const divSpacingClass =
              sheetHasDivRows && !sheetHasTwoByTwoMul
                ? rowHasDivVert
                  ? 'div-row'
                  : !rowHasVisual && rowIsHorizOnly
                  ? 'compact-for-div-row-horiz'
                  : !rowHasVisual
                  ? 'compact-for-div-row'
                  : ''
                : '';
            const verticalSolveClass = sheetHasNonDivVerticalSolve
              ? rowHasDivVert || rowHasTwoByTwoMul
                ? 'vertical-solve-row-tall'
                : rowHasVertical
                ? 'vertical-solve-row'
                : !rowHasVisual && rowIsHorizOnly
                ? 'compact-for-vertical-horiz'
                : ''
              : '';
            const effectiveMinHeightPx = sheetHasTwoByTwoMul
              ? rowHasTwoByTwoMul
                ? 220
                : rowHasVisual
                ? row.minHeightPx
                : rowIsHorizOnly
                ? 72
                : 108
              : sheetHasNonDivVerticalSolve
              ? rowHasDivVert || rowHasTwoByTwoMul
                ? 185
                : rowHasVertical
                ? 155
                : !rowHasVisual && rowIsHorizOnly
                ? 72
                : row.minHeightPx
              : row.minHeightPx;

            return (
              <div
                key={rowIdx}
                className={`worksheet-row worksheet-row-responsive grid grid-cols-2 divide-x-2 divide-dashed divide-[#B6C7DE] break-inside-avoid ${row.rowClass} ${
                  rowHasVisual ? 'visual-row' : isCompactPrereq ? 'compact-prereq-row' : ''
                } ${mulSpacingClass} ${divSpacingClass} ${verticalSolveClass}`}
                style={{ '--row-min-h': `${effectiveMinHeightPx}px` } as React.CSSProperties}
              >
                {row.problems.map(prob => {
                  if (!prob) return null;
                  const rawRoleLabel = isFractionNumberLine
                    ? prob.id <= 4
                      ? '분수 읽기'
                      : '화살표 표시'
                    : isSpecial2x4
                    ? prob.stageName || (prob.id <= 4 ? '특화 집중' : '오개념 점검')
                    : worksheetMode === 'drill'
                    ? '반복연산'
                    : prob.id <= 4
                    ? '선수학습'
                    : prob.id <= 6
                    ? '누적복습'
                    : '오늘목표';
                  const roleLabel = getLocalizedRoleLabel(rawRoleLabel, lang);

                  const isExampleCard = exampleProblemIdSet.has(prob.id);
                  const exampleGuideText =
                    isExampleCard && !isPureNaturalArithmeticUnit
                      ? buildRedSolvingGuide(prob, target)
                      : undefined;

                  return (
                    <MasterQuestionCard
                      key={prob.id}
                      problem={prob}
                      layout="2x5"
                      roleLabel={roleLabel}
                      sheetHasWord={sheetHasWord}
                      sheetHasVertical={sheetHasVertical}
                      showAllAnswers={showAllAnswers}
                      isExampleCard={isExampleCard}
                      exampleGuideText={exampleGuideText}
                      pinsetArithmetic={isPinsetArithmeticUnit}
                      largeBoldArithmetic={isGrade1PureArithmetic}
                      minHeightPx={effectiveMinHeightPx}
                      studentAnswer={studentAnswers[prob.id]}
                      onAnswerChange={val => handleAnswerChange(prob.id, val)}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
      )}

      {/* Teacher Compact 1-Line Answer Strip */}
      {includeTeacherAnswerPrint && (
        <div className="teacher-answer-strip mt-2 pt-1.5 print:mt-1 print:pt-1 border-t border-dotted border-[#B6C7DE] text-[9.5px] print:text-[8px] leading-tight text-[#3E5573]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="font-semibold text-[#132B4F] shrink-0">
              {t.worksheetAnswerStripTag}
            </span>
            {problems.map(prob => (
              <span key={prob.id} className="inline-flex items-center gap-0.5 whitespace-nowrap">
                <span className="font-semibold text-[#132B4F]">{prob.id})</span>
                <span className="text-[#1D4ED8] font-medium">{renderTextWithFractions(prob.answerStr)}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Worksheet Footer Note */}
      <footer className="font-body mt-2 pt-1 flex items-center justify-between gap-2 text-[10.5px] font-medium text-[#64748B] print:text-[8.5px] print:text-[#475569] print:mt-1 print:pt-0.5">
        {pageNumberLabel ? (
          <span className="font-sans font-bold text-[#132B4F] tabular-nums">
            {pageNumberLabel}
          </span>
        ) : (
          <span />
        )}
        <span>{t.worksheetFooterBrand}</span>
      </footer>
    </div>
  );

  if (isPrintStaging) {
    return sheetContent;
  }

  return (
    <div className="pt-1 pb-2 px-2 sm:pt-1.5 sm:pb-3 sm:px-3 max-w-[844px] mx-auto print:p-0 print:m-0 print:max-w-none">
      <ScaledA4Sheet baseWidth={794}>{sheetContent}</ScaledA4Sheet>
    </div>
  );
};
