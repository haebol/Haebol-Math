/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Printer,
} from 'lucide-react';
import { ALL_GRADE_TERM_TABS } from '../services/unitCatalog';
import { isPublicGradeTermOpen } from '../services/adminConfig';
import { ManduMascot } from './ManduMascot';

interface HeaderProps {
  gradeTerm: string;
  onSelectGradeTerm: (gradeTerm: string) => void;
  onOpenCreatorTab: () => void;
  onPrint: () => void;
  disablePrint?: boolean;
}

const GRADE_TERM_DESCRIPTIONS: Record<string, string> = {
  '1-1': '1학년 1학기',
  '1-2': '1학년 2학기',
  '2-1': '2학년 1학기',
  '2-2': '2학년 2학기',
  '3-1': '3학년 1학기',
  '3-2': '3학년 2학기',
  '4-1': '4학년 1학기',
  '4-2': '4학년 2학기',
  '5-1': '5학년 1학기',
  '5-2': '5학년 2학기',
  '6-1': '6학년 1학기',
  '6-2': '6학년 2학기',
};

/**
 * Row 1: Compact Deep Navy Hero Banner (#132B4F) with floating Mandu mascot + white brand title on the left
 * (double-tap title opens hidden Creator Tab) and two crisp controls on the right:
 * 1) Grade-Term Selector (opens full-width 2-row x 6-col Grid Popup covering 1-1 ~ 6-2)
 * 2) Print Button (opens Teacher Print Options Modal)
 */
export const Header: React.FC<HeaderProps> = ({
  gradeTerm,
  onSelectGradeTerm,
  onOpenCreatorTab,
  onPrint,
  disablePrint = false,
}) => {
  const [isGradeDropdownOpen, setIsGradeDropdownOpen] = useState(false);

  const lastTapRef = useRef<number>(0);
  const gradeDropdownRef = useRef<HTMLDivElement>(null);

  // Supports both desktop double-click and mobile fast double-tap (within 450ms)
  const handleTitleTap = () => {
    const now = Date.now();
    if (now - lastTapRef.current <= 450) {
      lastTapRef.current = 0;
      onOpenCreatorTab();
    } else {
      lastTapRef.current = now;
    }
  };

  // Close grade selector grid popup on outside click or Escape
  useEffect(() => {
    if (!isGradeDropdownOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (gradeDropdownRef.current && !gradeDropdownRef.current.contains(e.target as Node)) {
        setIsGradeDropdownOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsGradeDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isGradeDropdownOpen]);

  const currentGradeLabel = GRADE_TERM_DESCRIPTIONS[gradeTerm] || `${gradeTerm}학기`;
  const enabledGradeTabs = ALL_GRADE_TERM_TABS.filter(
    t => t.enabled && isPublicGradeTermOpen(t.id)
  );
  const currentGradeIdx = enabledGradeTabs.findIndex(t => t.id === gradeTerm);
  const canGoPrevGrade = currentGradeIdx > 0;
  const canGoNextGrade = currentGradeIdx >= 0 && currentGradeIdx < enabledGradeTabs.length - 1;

  const handlePrevGrade = () => {
    if (!canGoPrevGrade) return;
    onSelectGradeTerm(enabledGradeTabs[currentGradeIdx - 1].id);
    setIsGradeDropdownOpen(false);
  };

  const handleNextGrade = () => {
    if (!canGoNextGrade) return;
    onSelectGradeTerm(enabledGradeTabs[currentGradeIdx + 1].id);
    setIsGradeDropdownOpen(false);
  };

  return (
    <header className="relative z-50 no-print pt-1 sm:pt-1.5 px-2 sm:px-3">
      <div
        ref={gradeDropdownRef}
        className="relative max-w-[820px] mx-auto"
      >
        {/* Row 1: Deep Navy Banner with balanced vertical room for floating Mandu */}
        <div className="bg-[#132B4F] text-white rounded-t-[4px] px-3 sm:px-4 min-h-[44px] sm:min-h-[46px] py-1.5 flex items-center justify-between gap-2 shadow-[0_4px_12px_rgba(19,43,79,0.1)] overflow-visible">
          {/* Left: Floating Mandu Mascot + Bold White Brand Title */}
          <div className="flex items-center gap-1.5 min-w-0 select-none overflow-visible">
            <ManduMascot variant="header" />
            <h1
              onClick={handleTitleTap}
              className="text-[15.5px] sm:text-[18px] leading-snug font-extrabold tracking-tight text-white whitespace-nowrap cursor-default"
            >
              해볼수학
            </h1>
          </div>

          {/* Right: 1) Grade-Term Selector (< [3학년 2학기 ▾] >) + 2) Print Button */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div
              className={`h-7 sm:h-7.5 rounded-[4px] border flex items-center overflow-hidden transition-colors ${
                isGradeDropdownOpen
                  ? 'bg-white/25 border-white/50 text-white'
                  : 'bg-white/12 border-white/25 text-white'
              }`}
            >
              <button
                type="button"
                onClick={handlePrevGrade}
                disabled={!canGoPrevGrade}
                aria-label="이전 학기"
                title="이전 학기"
                className="w-6 sm:w-7 h-full border-r border-white/20 flex items-center justify-center text-white hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shrink-0 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setIsGradeDropdownOpen(prev => !prev)}
                aria-haspopup="listbox"
                aria-expanded={isGradeDropdownOpen}
                title="학년·학기 선택"
                className="h-full px-2 sm:px-2.5 flex items-center gap-1 text-[11.5px] sm:text-[12px] font-bold hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{currentGradeLabel}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#C7DCF6] transition-transform ${
                    isGradeDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={handleNextGrade}
                disabled={!canGoNextGrade}
                aria-label="다음 학기"
                title="다음 학기"
                className="w-6 sm:w-7 h-full border-l border-white/20 flex items-center justify-center text-white hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shrink-0 transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              disabled={disablePrint}
              aria-disabled={disablePrint}
              onClick={() => !disablePrint && onPrint()}
              title={disablePrint ? undefined : 'A4 학습지 인쇄 설정 열기'}
              className={`h-7 sm:h-7.5 px-2 sm:px-3 rounded-[4px] text-[11.5px] sm:text-[12px] font-extrabold flex items-center gap-1 transition-colors whitespace-nowrap ${
                disablePrint
                  ? 'bg-white/20 text-white/45 border border-white/15 cursor-not-allowed select-none'
                  : 'bg-white hover:bg-[#E6EEF8] text-[#132B4F] shadow-[0_1px_4px_rgba(0,0,0,0.14)] cursor-pointer active:scale-95'
              }`}
            >
              <Printer
                className={`w-3.5 h-3.5 shrink-0 ${
                  disablePrint ? 'text-white/45' : 'text-[#132B4F]'
                }`}
              />
              <span>인쇄</span>
            </button>
          </div>
        </div>

        {/* 2-Column x 6-Row Grid Popup for Grade-Term Selection (1-1 ~ 6-2) */}
        {isGradeDropdownOpen && (
          <div className="absolute left-0 right-0 sm:left-auto sm:right-0 sm:w-[320px] top-full mt-1 z-50 bg-white border border-[#132B4F] rounded-[4px] shadow-[0_12px_28px_rgba(19,43,79,0.2)] p-2.5">
            <div className="flex items-center justify-between px-0.5 mb-2">
              <span className="text-[11px] font-bold text-[#132B4F]">
                학년 · 학기 선택
              </span>
              <span className="text-[11px] font-medium text-[#6B809C]">
                현재 {currentGradeLabel}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {ALL_GRADE_TERM_TABS.map(tab => {
                const isSelected = gradeTerm === tab.id;
                const isOpen = tab.enabled && isPublicGradeTermOpen(tab.id);
                if (!isOpen) {
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="h-9 px-2.5 rounded-[4px] border border-[#E3E9F1] bg-[#F5F7FA] text-[#A0AAB8] text-[12.5px] font-medium flex items-center justify-center cursor-not-allowed whitespace-nowrap select-none"
                    >
                      <span className="tracking-tight">{tab.label}</span>
                    </button>
                  );
                }

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      onSelectGradeTerm(tab.id);
                      setIsGradeDropdownOpen(false);
                    }}
                    title={tab.label}
                    className={`h-9 px-2.5 rounded-[4px] border text-[12.5px] flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#132B4F] border-[#0E213D] text-white font-bold shadow-[0_1px_3px_rgba(19,43,79,0.18)]'
                        : 'bg-[#F4F7FC] border-[#D0DCEB] text-[#1E3F70] font-semibold hover:bg-[#E6EEF8] hover:text-[#132B4F]'
                    }`}
                  >
                    <span className="tracking-tight">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
