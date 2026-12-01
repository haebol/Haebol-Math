/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { renderTextWithFractions } from '../utils/fraction';
import { formatTodayCompactDate, WorksheetHeaderConfig } from '../services/teacherPrefs';
import { ManduMascot } from './ManduMascot';
import { ScaledA4Sheet } from './ScaledA4Sheet';

export interface AnswerSheetSection {
  label: string;
  subLabel?: string;
  answers: Array<{
    num: string | number;
    answerStr: string;
  }>;
}

interface ConsolidatedAnswerSheetProps {
  title: string;
  sections: AnswerSheetSection[];
  headerConfig: WorksheetHeaderConfig;
  defaultBrandLabel: string;
  /** When true, wraps the answer sheet in ScaledA4Sheet with subtle screen border for live preview */
  isScreenPreview?: boolean;
}

/**
 * Clean monochrome A4 consolidated answer sheet for multi-set (3/5 sheets) or step-pack batch printing.
 */
export const ConsolidatedAnswerSheet: React.FC<ConsolidatedAnswerSheetProps> = ({
  title,
  sections,
  headerConfig,
  defaultBrandLabel,
  isScreenPreview = false,
}) => {
  const brandLabel = headerConfig.customBrandName.trim() || defaultBrandLabel;
  const dateLabel = headerConfig.dateMode === 'auto' ? formatTodayCompactDate() : '';

  const sheetContent = (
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
            <span>{brandLabel} | 통합 정답지 - {title}</span>
          </div>
        </div>
        <div className="text-xs font-semibold text-[#5A708D] whitespace-nowrap shrink-0">
          {dateLabel ? `출력일: ${dateLabel}` : `총 ${sections.length}장 분량`}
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
                isDense && sections.length > 6 ? 'px-2.5 py-2 print:px-2.5 print:py-2' : 'p-2.5 print:p-2.5'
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
        <span>© 해볼수학 (haebol.com) | 잊을 틈 없는 누적연산</span>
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
