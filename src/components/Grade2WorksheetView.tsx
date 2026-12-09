/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { TargetAnalysis } from '../types/math';
import {
  getGrade2Worksheet,
  Grade2WorksheetData,
  MultiplicationItem,
} from '../services/multiplicationGrade2';
import {
  DEFAULT_HEADER_CONFIG,
  formatTodayCompactDate,
  WorksheetHeaderConfig,
} from '../services/teacherPrefs';
import { ScaledA4Sheet } from './ScaledA4Sheet';
import { ManduMascot } from './ManduMascot';
import {
  getLocalizedG2SectionBadge,
  getLocalizedG2SectionTitle,
  getLocalizedStepTitle,
  getLocalizedUnitShortName,
  useI18n,
} from '../services/i18n';

interface Grade2WorksheetViewProps {
  target: TargetAnalysis;
  showAllAnswers: boolean;
  showFirstTargetExample?: boolean;
  setShowAllAnswers: (val: boolean) => void;
  includeTeacherAnswerPrint: boolean;
  setIncludeTeacherAnswerPrint: (val: boolean) => void;
  onRegenerate: () => void;
  onPrint: () => void;
  onDownloadPdf?: () => void;
  isExportingPdf?: boolean;
  isAnswerPrintPage?: boolean;
  isPrintStaging?: boolean;
  worksheetMode?: 'cumulative' | 'drill';
  headerConfig?: WorksheetHeaderConfig;
  setBadgeLabel?: string;
  pregeneratedWorksheet?: Grade2WorksheetData;
  onRegenerateSingleGrade2Item?: (sectionId: number, itemId: number) => void;
  customHeaderTitle?: string;
  customHeaderRight?: string;
  pageNumberLabel?: string;
}

export const Grade2WorksheetView: React.FC<Grade2WorksheetViewProps> = ({
  target,
  showAllAnswers,
  showFirstTargetExample = false,
  includeTeacherAnswerPrint,
  isAnswerPrintPage = false,
  isPrintStaging = false,
  worksheetMode = 'cumulative',
  headerConfig = DEFAULT_HEADER_CONFIG,
  setBadgeLabel,
  pregeneratedWorksheet,
  onRegenerateSingleGrade2Item,
  customHeaderTitle,
  customHeaderRight,
  pageNumberLabel,
}) => {
  const { lang, t } = useI18n();
  const [studentAnswers, setStudentAnswers] = useState<Record<number, string>>({});

  const worksheet: Grade2WorksheetData = pregeneratedWorksheet || getGrade2Worksheet(target.id);
  const defaultModeBrand =
    worksheetMode === 'drill' ? t.worksheetBrandDrill : t.worksheetBrandCumulative;
  const brandLabel = headerConfig.customBrandName.trim() || defaultModeBrand;
  const localizedUnit2 = getLocalizedUnitShortName('2-2', 2, '2. 곱셈구구', lang);
  const localizedStepTitle = getLocalizedStepTitle(target.id, target.title, lang);
  const autoDateStr = headerConfig.dateMode === 'auto' ? formatTodayCompactDate() : '';

  const handleAnswerChange = (itemId: number, val: string) => {
    setStudentAnswers(prev => ({
      ...prev,
      [itemId]: val,
    }));
  };

  const handleRefreshOne = (sectionId: number, itemId: number) => {
    if (!onRegenerateSingleGrade2Item) return;
    setStudentAnswers(prev => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
    onRegenerateSingleGrade2Item(sectionId, itemId);
  };

  // Render a single problem item with adaptive print sizing based on section length
  const renderItem = (item: MultiplicationItem, itemCount: number) => {
    const isFirstExample = Boolean((showFirstTargetExample || showAllAnswers) && item.id === 1);
    const effectiveShowAnswer = showAllAnswers || isFirstExample;
    const isAnswered = studentAnswers[item.id] !== undefined && studentAnswers[item.id].trim() !== '';
    const studentAns = studentAnswers[item.id] || '';

    const exampleHint = isFirstExample
      ? item.type === 'blank'
        ? `${t.worksheetG2ExamplePrefix}: ${item.num1 ?? item.answer}×${item.num2 ?? item.answer}=${item.product ?? ''}`
        : item.num1 !== undefined && item.num2 !== undefined && (item.op || '×') === '×'
        ? t.worksheetG2ExampleSkip(item.num1, item.num2)
        : ''
      : '';

    // Adaptive line-spacing and box sizing to evenly fill A4 portrait page
    const printPy =
      itemCount <= 6
        ? 'py-2 print:py-2'
        : itemCount <= 9
        ? 'py-1.5 print:py-1.5'
        : 'py-1 print:py-1';

    const eqTextClass =
      itemCount <= 6
        ? 'text-[21px] sm:text-[23px] print:text-[19px]'
        : itemCount <= 9
        ? 'text-[20px] sm:text-[22px] print:text-[18px]'
        : 'text-[19px] sm:text-[20px] print:text-[17px]';

    const answerBoxSize =
      itemCount <= 6
        ? 'w-[58px] h-[40px] sm:w-[64px] sm:h-[42px] print:w-[54px] print:h-[36px]'
        : itemCount <= 9
        ? 'w-[54px] h-[38px] sm:w-[60px] sm:h-[40px] print:w-[50px] print:h-[34px]'
        : 'w-[50px] h-[34px] sm:w-[56px] sm:h-[36px] print:w-[46px] print:h-[30px]';

    const blankBoxSize =
      itemCount <= 6
        ? 'w-[48px] h-[40px] sm:w-[54px] sm:h-[42px] print:w-[46px] print:h-[36px]'
        : itemCount <= 9
        ? 'w-[46px] h-[38px] sm:w-[50px] sm:h-[40px] print:w-[42px] print:h-[34px]'
        : 'w-[42px] h-[34px] sm:w-[46px] sm:h-[36px] print:w-[40px] print:h-[30px]';

    const isRedExample = isFirstExample;

    const unifiedInputClass = (sizeClass: string) =>
      `no-print ${sizeClass} text-center font-sans tabular-nums ${eqTextClass} font-semibold rounded-[4px] border-[1.5px] transition-all shrink-0 ${
        isRedExample
          ? 'bg-[#FFF5F5] text-[#DC2626] border-[#FCA5A5]'
          : effectiveShowAnswer
          ? 'bg-blue-50/80 text-[#1D4ED8] border-[#60A5FA]'
          : isAnswered
          ? 'bg-emerald-50 text-emerald-900 border-emerald-500'
          : 'bg-[#FAFCFF] border-[#94A3B8] text-stone-900 focus:border-[#132B4F] focus:ring-2 focus:ring-[#DCE6F4]'
      }`;

    const unifiedPrintBoxClass = (sizeClass: string) =>
      `hidden print:inline-flex ${sizeClass} rounded-[4px] border-[1.5px] ${
        isRedExample
          ? 'border-[#FCA5A5] bg-[#FFF5F5] text-[#DC2626]'
          : effectiveShowAnswer
          ? 'border-[#94A3B8] bg-[#FAFCFF] text-[#1D4ED8]'
          : 'border-[#94A3B8] bg-[#FAFCFF] text-[#102340]'
      } items-center justify-center font-semibold font-sans tabular-nums ${eqTextClass} shrink-0`;

    const unifiedStagingBoxClass = (sizeClass: string) =>
      `inline-flex ${sizeClass} rounded-[4px] border-[1.5px] ${
        isRedExample
          ? 'border-[#FCA5A5] bg-[#FFF5F5] text-[#DC2626]'
          : effectiveShowAnswer
          ? 'border-[#94A3B8] bg-[#FAFCFF] text-[#1D4ED8]'
          : 'border-[#94A3B8] bg-[#FAFCFF] text-[#102340]'
      } items-center justify-center font-semibold font-sans tabular-nums ${eqTextClass} shrink-0`;

    const renderAnswerBox = (sizeClass: string) => {
      if (isPrintStaging) {
        return (
          <span className={unifiedStagingBoxClass(sizeClass)}>
            {effectiveShowAnswer ? item.answer : '\u00A0'}
          </span>
        );
      }
      return (
        <div className="relative inline-flex items-center justify-center shrink-0">
          <input
            type="text"
            value={effectiveShowAnswer ? item.answer : studentAns}
            onChange={e => handleAnswerChange(item.id, e.target.value)}
            placeholder=""
            className={unifiedInputClass(sizeClass)}
          />
          <span className={unifiedPrintBoxClass(sizeClass)}>
            {effectiveShowAnswer ? item.answer : ''}
          </span>
        </div>
      );
    };

    const renderProblemNumber = () =>
      !isPrintStaging && onRegenerateSingleGrade2Item ? (
        <button
          type="button"
          onClick={() => handleRefreshOne(item.sectionNum, item.id)}
          title={t.worksheetRefreshOneTitle}
          className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-[#5A708D] hover:text-[#132B4F] font-sans tabular-nums shrink-0 cursor-pointer transition-colors"
        >
          <span className="w-6 text-left">{item.id}.</span>
          <RefreshCw className="w-2.5 h-2.5 opacity-0 group-hover:opacity-80 no-print transition-opacity" />
        </button>
      ) : (
        <span className="text-[12px] print:text-[11px] font-semibold text-[#5A708D] font-sans tabular-nums w-6 shrink-0 text-left">
          {item.id}.
        </span>
      );

    // 1. 빈칸 구구단 (Blank Problem): 예: 2 × □ = 8 또는 □ × 2 = 8
    if (item.type === 'blank') {
      const isFirstBlank = item.blankPart === 'num1';
      const fixedNum = isFirstBlank ? item.num2 : item.num1;
      const product = item.product ?? (typeof item.answer === 'number' ? item.answer * (fixedNum ?? 1) : 0);

      return (
        <div
          key={item.id}
          className={`group flex items-center justify-start gap-2 ${printPy} px-1.5 hover:bg-[#F4F7FC] rounded-[4px] transition-colors border-b border-stone-200/60 last:border-b-0`}
        >
          {renderProblemNumber()}

          {/* Formula with unified rounded square box inside equation */}
          <div className={`flex items-center gap-2 ${eqTextClass} font-semibold text-stone-900 font-sans tabular-nums`}>
            {isFirstBlank ? (
              <>
                {renderAnswerBox(blankBoxSize)}
                <span className="text-stone-700 font-medium">×</span>
                <span>{fixedNum}</span>
                <span className="text-stone-700 font-medium">=</span>
                <span>{product}</span>
              </>
            ) : (
              <>
                <span>{fixedNum}</span>
                <span className="text-stone-700 font-medium">×</span>
                {renderAnswerBox(blankBoxSize)}
                <span className="text-stone-700 font-medium">=</span>
                <span>{product}</span>
              </>
            )}
          </div>
          {exampleHint && (
            <span className="ml-auto px-1.5 py-0.5 rounded bg-[#FFF5F5] border border-dashed border-[#FCA5A5] text-[#DC2626] text-[10px] print:text-[9px] font-bold whitespace-nowrap shrink-0">
              {exampleHint}
            </span>
          )}
        </div>
      );
    }

    // 2. 일반 가로셈 (덧셈, 순서대로, 반전, 거꾸로, 랜덤) — 네모칸을 '=' 바로 뒤에 배치
    const operator = item.op || (item.type === 'addition' ? '+' : '×');

    return (
      <div
        key={item.id}
        className={`group flex items-center justify-start gap-2 ${printPy} px-1.5 hover:bg-[#F4F7FC] rounded-[4px] transition-colors border-b border-stone-200/60 last:border-b-0`}
      >
        {renderProblemNumber()}

        <div className={`flex items-center gap-2 ${eqTextClass} font-semibold font-sans tabular-nums text-stone-900`}>
          {item.num1 !== undefined && item.num2 !== undefined ? (
            <>
              <span>{item.num1}</span>
              <span className="text-stone-700 font-medium">{operator}</span>
              <span>{item.num2}</span>
              <span className="text-stone-700 font-medium">=</span>
            </>
          ) : (
            <span>{item.displayStr}</span>
          )}
          {renderAnswerBox(answerBoxSize)}
        </div>
        {exampleHint && (
          <span className="ml-auto px-1.5 py-0.5 rounded bg-[#FFF5F5] border border-dashed border-[#FCA5A5] text-[#DC2626] text-[10px] print:text-[9px] font-bold whitespace-nowrap shrink-0">
            {exampleHint}
          </span>
        )}
      </div>
    );
  };

  const sheetContent = (
        <div
          id={isPrintStaging ? undefined : 'printable-worksheet'}
          data-staged-sheet={isPrintStaging ? 'true' : undefined}
          className={`worksheet-page ${includeTeacherAnswerPrint ? 'has-teacher-answers' : ''} flex flex-col bg-white p-6 rounded-[4px] shadow-[0_2px_12px_rgba(19,43,79,0.07)] border border-[#D0DCEB] print:p-0 print:border-none print:shadow-none print:rounded-none`}
        >
          <header className="border-b-2 border-[#132B4F] pt-0.5 pb-2.5 mb-3 print:pt-0 print:pb-2 print:mb-3 overflow-visible">
            <div className="flex items-center justify-between gap-3 text-[#102340] w-full overflow-visible">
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
                    {customHeaderTitle ||
                      `${brandLabel} | ${localizedUnit2} ${localizedStepTitle}`}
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

              {/* Vacation mode: DAY XX + Date blank; Regular mode: Grade-term + Name blank */}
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
                    <span className="font-bold text-[#102340]">
                      {t.gradeLabelFull('2-2')}
                    </span>
                    <span className="inline-flex items-center">
                      <span>{t.worksheetNameLabel} (</span>
                      <span className="inline-block w-[84px] print:w-[80px]">&nbsp;</span>
                      <span>)</span>
                    </span>
                    {autoDateStr && (
                      <span className="text-[11px] font-medium text-[#5A708D]">
                        {autoDateStr}
                      </span>
                    )}
                  </>
                )}
              </div>
            </div>
          </header>

          {/* Main Grid Container — Always 2 columns inside ScaledA4Sheet matching PC & A4 print */}
          <div
            className={`grade2-sections-grid flex-1 grid grid-cols-2 ${
              worksheet.sections.length === 6
                ? 'gap-3 print:gap-2.5'
                : 'gap-3.5 print:gap-3'
            }`}
          >
            {worksheet.sections.map(section => (
              <div
                key={section.sectionId}
                className="border-2 border-dashed border-[#B6C7DE] rounded-[4px] p-3.5 print:p-2.5 bg-white flex flex-col justify-between break-inside-avoid"
              >
                {/* Section Header */}
                <div className="border-b border-[#E5EDF6] pb-2 mb-2 print:pb-1.5 print:mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs print:text-xs font-bold text-[#132B4F] bg-[#E6EEF8]/85 px-1.5 py-0.5 rounded-[4px]">
                      [{getLocalizedG2SectionBadge(section.badge, lang)}]
                    </span>
                    <h3 className="text-sm print:text-sm font-bold text-stone-900 font-sans">
                      {getLocalizedG2SectionTitle(section.title, lang)}
                    </h3>
                  </div>
                </div>

                {/* Section Problem List */}
                <div className="flex-1 flex flex-col justify-between divide-y divide-stone-100">
                  {section.items.map(item => renderItem(item, section.items.length))}
                </div>
              </div>
            ))}
          </div>

          {/* Teacher Compact 1-Line Answer Strip */}
          {includeTeacherAnswerPrint && (
            <div className="teacher-answer-strip mt-2.5 pt-1.5 print:mt-1.5 print:pt-1 border-t border-dotted border-[#B6C7DE] text-[9.5px] print:text-[7.5px] leading-tight text-[#3E5573]">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-semibold text-[#132B4F] shrink-0">
                  {t.worksheetAnswerStripTag}
                </span>
                {worksheet.sections.map(section => (
                  <span key={section.sectionId} className="inline-flex flex-wrap items-center gap-x-1.5">
                    <span className="font-semibold text-[#132B4F]">
                      [{getLocalizedG2SectionBadge(section.badge, lang)}]
                    </span>
                    {section.items.map(item => (
                      <span key={`${section.sectionId}-${item.id}`} className="whitespace-nowrap">
                        {item.id}) <span className="text-[#1D4ED8] font-medium">{item.answer}</span>
                      </span>
                    ))}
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
