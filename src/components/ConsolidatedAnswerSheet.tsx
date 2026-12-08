/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useLayoutEffect, useRef, useState } from 'react';
import { renderTextWithFractions } from '../utils/fraction';
import { formatTodayCompactDate, WorksheetHeaderConfig } from '../services/teacherPrefs';
import { ManduMascot } from './ManduMascot';
import { ScaledA4Sheet } from './ScaledA4Sheet';
import { useI18n } from '../services/i18n';

export interface AnswerSheetSection {
  label: string;
  subLabel?: string;
  /** Short page indicator (e.g. "1쪽", "2쪽") used by vacation_compact single-page answer sheets */
  pageLabel?: string;
  answers: Array<{
    num: string | number;
    answerStr: string;
  }>;
}

export type ConsolidatedAnswerVariant = 'default' | 'vacation_compact';

interface ConsolidatedAnswerSheetProps {
  title: string;
  sections: AnswerSheetSection[];
  headerConfig: WorksheetHeaderConfig;
  defaultBrandLabel: string;
  /** 'vacation_compact' renders a borderless, titleless, guaranteed single-A4-page key (page + item num + answer only) */
  variant?: ConsolidatedAnswerVariant;
  /** When true, wraps the answer sheet in ScaledA4Sheet with subtle screen border for live preview */
  isScreenPreview?: boolean;
}

/**
 * Clean monochrome A4 consolidated answer sheet for multi-set (3/5 sheets), step-pack batch printing,
 * and ultra-minimal single-page vacation workbook answer keys.
 */
export const ConsolidatedAnswerSheet: React.FC<ConsolidatedAnswerSheetProps> = ({
  title,
  sections,
  headerConfig,
  defaultBrandLabel,
  variant = 'default',
  isScreenPreview = false,
}) => {
  const { t } = useI18n();
  const brandLabel = headerConfig.customBrandName.trim() || defaultBrandLabel;
  const dateLabel = headerConfig.dateMode === 'auto' ? formatTodayCompactDate() : '';

  const outerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [fitScale, setFitScale] = useState(1);

  const totalPages = sections.length;
  const totalAnswers = sections.reduce((sum, s) => sum + s.answers.length, 0);

  // Adaptive density for vacation_compact so any number of selected pages fits cleanly on ONE A4 sheet
  const isTwoCol = totalPages > 22 || totalAnswers > 300;
  const density: 'comfortable' | 'medium' | 'dense' =
    isTwoCol
      ? 'dense'
      : totalPages > 14 || totalAnswers > 175
      ? 'medium'
      : 'comfortable';

  useLayoutEffect(() => {
    if (variant !== 'vacation_compact') {
      setFitScale(1);
      return;
    }
    const outer = outerRef.current;
    const inner = contentRef.current;
    if (!outer || !inner) return;

    // Reset before measuring natural flow height inside 794x1123 A4 canvas
    inner.style.transform = '';
    inner.style.width = '';
    const availableH = Math.max(200, outer.clientHeight - 40);
    const naturalH = inner.scrollHeight;
    if (naturalH > availableH) {
      const ratio = Math.max(0.48, (availableH - 4) / naturalH);
      setFitScale(ratio);
    } else {
      setFitScale(1);
    }
  }, [variant, sections, totalPages, totalAnswers]);

  const sheetContent =
    variant === 'vacation_compact' ? (
      <div
        ref={outerRef}
        data-staged-sheet={isScreenPreview ? undefined : 'true'}
        className={`worksheet-page consolidated-answer-sheet single-page-answer-sheet bg-white text-[#102340] w-full h-[1123px] max-h-[1123px] print:h-[273mm] print:max-h-[273mm] overflow-hidden ${
          isScreenPreview
            ? 'rounded-[4px] shadow-[0_2px_12px_rgba(19,43,79,0.07)] border border-[#D0DCEB]'
            : ''
        }`}
      >
        <div
          ref={contentRef}
          className="px-6 py-5 print:px-1 print:py-1"
          style={
            fitScale < 1
              ? {
                  transform: `scale(${fitScale.toFixed(4)})`,
                  transformOrigin: 'top left',
                  width: `${(100 / fitScale).toFixed(2)}%`,
                }
              : undefined
          }
        >
          <div
            className={
              isTwoCol
                ? 'grid grid-cols-2 gap-x-7 gap-y-1.5 items-start'
                : density === 'medium'
                ? 'flex flex-col gap-y-2'
                : 'flex flex-col gap-y-3'
            }
          >
            {sections.map((sec, idx) => (
              <div
                key={idx}
                className={`flex items-baseline ${
                  density === 'dense'
                    ? 'gap-2 text-[10px] leading-[1.38]'
                    : density === 'medium'
                    ? 'gap-2.5 text-[11px] leading-[1.48]'
                    : 'gap-3 text-[12.5px] leading-[1.58]'
                }`}
              >
                <span
                  className={`font-extrabold text-[#102340] tabular-nums shrink-0 ${
                    density === 'dense' ? 'w-[28px]' : 'w-[34px]'
                  }`}
                >
                  {sec.pageLabel || t.vacationPageNumLabel(idx + 1)}
                </span>
                <div
                  className={`flex-1 min-w-0 flex flex-wrap items-baseline ${
                    density === 'dense'
                      ? 'gap-x-2.5 gap-y-0.5'
                      : density === 'medium'
                      ? 'gap-x-3 gap-y-0.5'
                      : 'gap-x-3.5 gap-y-1'
                  }`}
                >
                  {sec.answers.map((item, aIdx) => (
                    <span
                      key={aIdx}
                      className="inline-flex items-baseline gap-1 whitespace-nowrap"
                    >
                      <span className="font-semibold text-[#475569] tabular-nums">
                        {item.num})
                      </span>
                      <span className="font-bold text-[#1D4ED8]">
                        {renderTextWithFractions(item.answerStr)}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ) : (
      <div
        data-staged-sheet={isScreenPreview ? undefined : 'true'}
        className={`worksheet-page consolidated-answer-sheet flex flex-col bg-white p-6 print:p-0 text-[#102340] ${
          isScreenPreview
            ? 'rounded-[4px] shadow-[0_2px_12px_rgba(19,43,79,0.07)] border border-[#D0DCEB] min-h-[1080px]'
            : ''
        }`}
      >
        <header className="border-b-2 border-[#132B4F] pb-2 mb-3.5 print:pb-1.5 print:mb-3 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <ManduMascot variant="worksheet" isStatic={true} />
            <div className="text-[15px] print:text-[13.5px] font-extrabold tracking-tight truncate">
              <span>
                {brandLabel} | {t.consolidatedAnswerTitle} - {title}
              </span>
            </div>
          </div>
          <div className="text-xs font-semibold text-[#5A708D] whitespace-nowrap shrink-0">
            {dateLabel
              ? t.consolidatedPrintDate(dateLabel)
              : t.consolidatedTotalSheets(sections.length)}
          </div>
        </header>

        <div
          className={`consolidated-cards-body flex flex-col ${
            sections.length > 6 ? 'gap-2 print:gap-2' : 'gap-2.5 print:gap-2.5'
          }`}
        >
          {sections.map((sec, idx) => {
            const isDense = sec.answers.length > 15;
            return (
              <div
                key={idx}
                className={`border border-[#B6C7DE] rounded-[4px] ${
                  isDense && sections.length > 6
                    ? 'px-2.5 py-2 print:px-2.5 print:py-2'
                    : 'p-2.5 print:p-2.5'
                } break-inside-avoid bg-white`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#D0DCEB] pb-1 mb-1.5">
                  <span className="text-xs sm:text-sm font-extrabold text-[#132B4F]">
                    {sec.label}
                  </span>
                  {sec.subLabel && (
                    <span className="text-[11px] font-medium text-[#5A708D]">
                      {sec.subLabel}
                    </span>
                  )}
                </div>

                <div
                  className={`grid ${
                    isDense
                      ? sections.length > 6
                        ? 'grid-cols-6 gap-x-2.5 gap-y-1'
                        : 'grid-cols-6 gap-x-2.5 gap-y-1.5'
                      : 'grid-cols-5 gap-x-3 gap-y-2'
                  } text-xs print:text-[11px] leading-snug`}
                >
                  {sec.answers.map((item, aIdx) => (
                    <div
                      key={aIdx}
                      className="flex items-baseline gap-1 border-b border-[#EEF3FA] pb-0.5 min-w-0"
                    >
                      <span className="font-bold text-[#5A708D] shrink-0">
                        {item.num})
                      </span>
                      <span className="font-bold text-[#1D4ED8] break-words">
                        {renderTextWithFractions(item.answerStr)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <footer className="font-body mt-auto pt-2 flex items-center justify-end text-right text-[10.5px] font-medium text-[#64748B] print:text-[8.5px] print:text-[#475569] shrink-0">
          <span>{t.worksheetFooterBrand}</span>
        </footer>
      </div>
    );

  if (isScreenPreview) {
    return (
      <div className="pt-1 pb-2 px-2 sm:pt-1.5 sm:pb-3 sm:px-3 max-w-[844px] mx-auto print:p-0 print:m-0 print:max-w-none">
        <ScaledA4Sheet baseWidth={794}>{sheetContent}</ScaledA4Sheet>
      </div>
    );
  }

  return sheetContent;
};
