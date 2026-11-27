/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { renderTextWithFractions } from '../utils/fraction';
import { formatTodayCompactDate, WorksheetHeaderConfig } from '../services/teacherPrefs';
import { ManduMascot } from './ManduMascot';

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
}

/**
 * Clean monochrome A4 consolidated answer sheet for multi-set (3/5 sheets) or step-pack batch printing.
 */
export const ConsolidatedAnswerSheet: React.FC<ConsolidatedAnswerSheetProps> = ({
  title,
  sections,
  headerConfig,
  defaultBrandLabel,
}) => {
  const brandLabel = headerConfig.customBrandName.trim() || defaultBrandLabel;
  const dateLabel = headerConfig.dateMode === 'auto' ? formatTodayCompactDate() : '';

  return (
    <div
      data-staged-sheet="true"
      className="worksheet-page consolidated-answer-sheet bg-white p-6 print:p-0 text-[#102340]"
    >
      <header className="border-b-2 border-[#132B4F] pb-2 mb-4 print:pb-1.5 print:mb-3 flex items-center justify-between gap-2">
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

      <div className="space-y-3 print:space-y-2.5">
        {sections.map((sec, idx) => (
          <div
            key={idx}
            className="border border-[#B6C7DE] rounded-[4px] p-3 print:p-2.5 break-inside-avoid bg-white"
          >
            <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#D0DCEB] pb-1.5 mb-2">
              <span className="text-xs sm:text-sm font-extrabold text-[#132B4F]">
                {sec.label}
              </span>
              {sec.subLabel && (
                <span className="text-[11px] font-medium text-[#5A708D]">
                  {sec.subLabel}
                </span>
              )}
            </div>

            <div className="grid grid-cols-5 gap-x-3 gap-y-2 text-xs print:text-[11px] leading-snug">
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
        ))}
      </div>

      <footer className="mt-4 pt-2 border-t border-[#E5EDF6] flex items-center justify-start text-[11px] font-medium text-[#5A708D] print:text-[8.5px]">
        <span>해볼수학 haebol.com</span>
      </footer>
    </div>
  );
};
