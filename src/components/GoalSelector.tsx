/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { getGrade2TargetPreset } from '../services/multiplicationGrade2';
import { SPECIAL_TARGETS } from '../services/specialSteps';
import { RecentPrintEntry } from '../services/teacherPrefs';
import { WorksheetMode } from '../services/generator';
import { TargetAnalysis } from '../types/math';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  Eye,
  EyeOff,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import {
  AdminCatalogConfig,
  DEFAULT_PUBLIC_GRADE_TERM,
  applyStepOrder,
  applyUnitOrder,
  getPublicUnitsForGrade,
  makeUnitKey,
} from '../services/adminConfig';
import { getLocalizedStepTitle, getLocalizedUnitShortName, useI18n } from '../services/i18n';

interface GoalSelectorProps {
  currentTarget: TargetAnalysis;
  onSelectTarget: (target: TargetAnalysis) => void;
  gradeTerm?: string | null;
  worksheetMode: WorksheetMode;
  onChangeWorksheetMode: (mode: WorksheetMode) => void;
  isConceptView?: boolean;
  hasConceptSheet?: boolean;
  onSelectConceptView?: () => void;
  showAllAnswers: boolean;
  setShowAllAnswers: (val: boolean) => void;
  showFirstTargetExample?: boolean;
  setShowFirstTargetExample?: (val: boolean) => void;
  onRegenerate: () => void;
  recentSteps?: RecentPrintEntry[];
  onJumpToRecentStep?: (entry: RecentPrintEntry) => void;
  adminConfig?: AdminCatalogConfig;
}

const CIRCLED_NUMS = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫', '⑬', '⑭', '⑮', '⑯', '⑰', '⑱', '⑲', '⑳'];

function formatGoalTitle(rawTitle: string | undefined | null, idx: number): string {
  if (!rawTitle) return `${CIRCLED_NUMS[idx] || idx + 1}`;
  const clean = rawTitle
    .replace(/^[①-⑳]\s*(\d+\.\s*)?/, '')
    .replace(/^\d+\.\s*/, '')
    .trim();
  const circle = CIRCLED_NUMS[idx] || `${idx + 1}`;
  return `${circle} ${clean}`;
}

/** High-contrast pure-white J-man character SVG for dark navy banner legibility */
const WhiteJmanIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 select-none ${className}`}
  >
    {/* Hair curl */}
    <path
      d="M12.1 2.2 C13.3 1.8, 13.8 3.0, 12.6 3.7"
      stroke="#FFFFFF"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Head outline */}
    <circle cx="12" cy="7.5" r="3.7" stroke="#FFFFFF" strokeWidth="1.65" />
    {/* Eyes & smile */}
    <circle cx="10.7" cy="7.0" r="0.65" fill="#FFFFFF" />
    <circle cx="13.3" cy="7.0" r="0.65" fill="#FFFFFF" />
    <path
      d="M10.4 8.7 Q12 10.0 13.6 8.7"
      stroke="#FFFFFF"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    {/* Body & waving arms */}
    <path
      d="M12 11.2 L12 16.9 M12 13.1 L7.6 15.0 M12 13.1 L16.2 11.0 M12 16.9 L8.5 20.8 M12 16.9 L15.5 20.8"
      stroke="#FFFFFF"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Hands */}
    <circle cx="6.8" cy="15.3" r="0.95" stroke="#FFFFFF" strokeWidth="1.35" />
    <circle cx="17.0" cy="10.6" r="0.95" stroke="#FFFFFF" strokeWidth="1.35" />
    {/* Shoes */}
    <ellipse cx="7.5" cy="21.2" rx="1.85" ry="0.95" fill="#FFFFFF" />
    <ellipse cx="16.5" cy="21.2" rx="1.85" ry="0.95" fill="#FFFFFF" />
  </svg>
);

/**
 * Transparent cutout J-man character for Row 2 pill bar (no circular border/bg).
 * Proportions match the official J-man reference with a naturally lengthened
 * raised right arm that gently waves hello.
 */
const WavingJmanCharacter: React.FC<{ className?: string }> = ({
  className = 'w-[26px] h-[30px] sm:w-[30px] sm:h-[36px]',
}) => (
  <svg
    viewBox="0 0 32 38"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 select-none overflow-visible ${className}`}
  >
    {/* Hair curl */}
    <path
      d="M14.4 4.8 C15.7 2.9, 17.6 3.5, 16.9 5.3"
      stroke="#141926"
      strokeWidth="1.55"
      strokeLinecap="round"
    />
    {/* Round white face with crisp dark outline */}
    <circle cx="15" cy="10.2" r="5.1" fill="#FFFFFF" stroke="#141926" strokeWidth="1.9" />
    {/* Eyes & smile */}
    <circle cx="13.3" cy="9.7" r="0.9" fill="#141926" />
    <circle cx="16.7" cy="9.7" r="0.9" fill="#141926" />
    <path
      d="M12.9 11.9 Q15 13.4 17.1 11.9"
      stroke="#141926"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    {/* Torso */}
    <line
      x1="15"
      y1="15.3"
      x2="15"
      y2="24.2"
      stroke="#141926"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    {/* Left arm + white hand */}
    <line
      x1="15"
      y1="18.2"
      x2="8.1"
      y2="22.3"
      stroke="#141926"
      strokeWidth="2.0"
      strokeLinecap="round"
    />
    <circle cx="6.9" cy="23.0" r="1.7" fill="#FFFFFF" stroke="#141926" strokeWidth="1.5" />
    {/* Raised right arm + white hand (lengthened & gently waving around shoulder pivot) */}
    <g transform="translate(15 18.2)">
      <g className="jman-wave-arm">
        <line
          x1="0"
          y1="0"
          x2="7.7"
          y2="-5.1"
          stroke="#141926"
          strokeWidth="2.0"
          strokeLinecap="round"
        />
        <circle cx="9.0" cy="-6.0" r="1.7" fill="#FFFFFF" stroke="#141926" strokeWidth="1.5" />
      </g>
    </g>
    {/* Wide cheerful stance legs */}
    <path
      d="M15 24.2 L10.2 27.6 L7.0 31.8"
      stroke="#141926"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 24.2 L19.8 27.6 L23.0 31.8"
      stroke="#141926"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Purple oval shoes */}
    <ellipse cx="6.0" cy="32.6" rx="3.0" ry="1.55" fill="#8B2CE2" stroke="#141926" strokeWidth="1.5" />
    <ellipse cx="24.0" cy="32.6" rx="3.0" ry="1.55" fill="#8B2CE2" stroke="#141926" strokeWidth="1.5" />
  </svg>
);

/**
 * Compact 3-Row Control Deck right below Row 1 Deep Navy Banner:
 * - Row 2: Reference-matched Unit Pill Bar (compact rounded-b-xl tray)
 * - Row 3: Crisp squared Mode Tabs ([누적연산] [반복연산]) on LEFT + Answer/Refresh Icons on RIGHT
 * - Row 4: Crisp squared Slim Step Selector Bar ([‹] [Step Title · n/N ▾] [›])
 */
export const GoalSelector: React.FC<GoalSelectorProps> = ({
  currentTarget,
  onSelectTarget,
  gradeTerm = '3-2',
  worksheetMode,
  onChangeWorksheetMode,
  isConceptView = false,
  hasConceptSheet = false,
  onSelectConceptView,
  showAllAnswers,
  setShowAllAnswers,
  showFirstTargetExample = false,
  setShowFirstTargetExample,
  onRegenerate,
  recentSteps = [],
  onJumpToRecentStep,
  adminConfig,
}) => {
  const { lang, t } = useI18n();
  const activeGrade = gradeTerm || '3-2';
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isAnswerMenuOpen, setIsAnswerMenuOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const dropdownRowRef = useRef<HTMLDivElement>(null);
  const unitBarRef = useRef<HTMLDivElement>(null);
  const mobileAnswerMenuRef = useRef<HTMLDivElement>(null);
  const desktopAnswerMenuRef = useRef<HTMLDivElement>(null);
  const refreshTimerRef = useRef<number | null>(null);

  const units = useMemo(() => {
    const base = getPublicUnitsForGrade(activeGrade, worksheetMode);
    const resolved =
      base.length > 0 ? base : getPublicUnitsForGrade(DEFAULT_PUBLIC_GRADE_TERM, worksheetMode);
    return adminConfig ? applyUnitOrder(activeGrade, resolved, adminConfig) : resolved;
  }, [activeGrade, worksheetMode, adminConfig]);

  const activeUnit = useMemo(() => {
    const found = units.find(u => u.steps.some(s => s.id === currentTarget.id));
    return found || units[0];
  }, [units, currentTarget.id]);

  const orderedSteps = useMemo(() => {
    const unitKey = makeUnitKey(activeGrade, activeUnit.id);
    return adminConfig
      ? applyStepOrder(unitKey, activeUnit.steps, adminConfig)
      : activeUnit.steps;
  }, [activeGrade, activeUnit, adminConfig]);

  const currentStepIdx = useMemo(() => {
    const idx = orderedSteps.findIndex(s => s.id === currentTarget.id);
    return idx >= 0 ? idx : 0;
  }, [orderedSteps, currentTarget.id]);

  const isGrade2_2 = activeGrade === '2-2' && activeUnit.id === 2;

  const currentStepTitle = useMemo(() => {
    if (isGrade2_2) {
      const baseTitle = getLocalizedStepTitle(
        currentTarget.id,
        currentTarget.shortLabel || currentTarget.title,
        lang
      );
      if (worksheetMode === 'cumulative') {
        return formatGoalTitle(baseTitle, currentStepIdx);
      }
      return baseTitle;
    }
    const baseTitle = getLocalizedStepTitle(currentTarget.id, currentTarget.title, lang);
    return formatGoalTitle(baseTitle, currentStepIdx);
  }, [isGrade2_2, worksheetMode, currentTarget.id, currentTarget.shortLabel, currentTarget.title, currentStepIdx, lang]);

  const prevStepIdx = currentStepIdx > 0 ? currentStepIdx - 1 : -1;
  const nextStepIdx = currentStepIdx < orderedSteps.length - 1 ? currentStepIdx + 1 : -1;

  const canGoPrev = prevStepIdx >= 0;
  const canGoNext = nextStepIdx >= 0;

  // Close step dropdown or answer menu on outside click or Escape
  useEffect(() => {
    if (!isDropdownOpen && !isAnswerMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (isDropdownOpen) {
        const inDropdown = dropdownRowRef.current?.contains(target);
        const inUnitBar = unitBarRef.current?.contains(target);
        if (!inDropdown && !inUnitBar) {
          setIsDropdownOpen(false);
        }
      }
      if (isAnswerMenuOpen) {
        const inMobile = mobileAnswerMenuRef.current?.contains(target);
        const inDesktop = desktopAnswerMenuRef.current?.contains(target);
        if (!inMobile && !inDesktop) {
          setIsAnswerMenuOpen(false);
        }
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsDropdownOpen(false);
        setIsAnswerMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isDropdownOpen, isAnswerMenuOpen]);

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current !== null) {
        window.clearTimeout(refreshTimerRef.current);
      }
    };
  }, []);

  const handleToggleDropdown = () => {
    setIsDropdownOpen(prev => !prev);
  };

  const handlePickStep = (step: TargetAnalysis) => {
    onSelectTarget(step);
    setIsDropdownOpen(false);
  };

  const handlePrevStep = () => {
    if (prevStepIdx < 0) return;
    onSelectTarget(orderedSteps[prevStepIdx]);
  };

  const handleNextStep = () => {
    if (nextStepIdx < 0) return;
    onSelectTarget(orderedSteps[nextStepIdx]);
  };

  const handleRegenerateClick = () => {
    if (isConceptView) return;
    onRegenerate();
    setIsRefreshing(true);
    if (refreshTimerRef.current !== null) {
      window.clearTimeout(refreshTimerRef.current);
    }
    refreshTimerRef.current = window.setTimeout(() => {
      setIsRefreshing(false);
      refreshTimerRef.current = null;
    }, 380);
  };

  const pcTrackingClass = lang === 'ko' ? 'sm:tracking-[0.06em]' : '';

  const modeButtons = (
    <div
      role="group"
      aria-label={t.modeGroupAria}
      className="flex items-center gap-1 shrink-0"
    >
      <button
        type="button"
        onClick={() => onChangeWorksheetMode('cumulative')}
        aria-pressed={!isConceptView && worksheetMode === 'cumulative'}
        className={`h-[28px] sm:h-[38px] px-2 sm:px-3.5 sm:min-w-[84px] rounded-md text-[11.5px] sm:text-[13px] leading-none tracking-tight inline-flex items-center justify-center transition-colors whitespace-nowrap cursor-pointer border active:scale-95 ${
          !isConceptView && worksheetMode === 'cumulative'
            ? 'bg-[#132B4F] border-[#0E213D] text-white font-extrabold'
            : 'bg-white border-[#D0DCEB] text-[#132B4F] font-bold hover:bg-[#E6EEF8]'
        }`}
      >
        <span className="sm:hidden">{t.modeCumulativeMobile}</span>
        <span className="hidden sm:inline">{t.modeCumulativeDesktop}</span>
      </button>

      <button
        type="button"
        onClick={() => onChangeWorksheetMode('drill')}
        aria-pressed={!isConceptView && worksheetMode === 'drill'}
        className={`h-[28px] sm:h-[38px] px-2 sm:px-3.5 sm:min-w-[84px] rounded-md text-[11.5px] sm:text-[13px] leading-none tracking-tight inline-flex items-center justify-center transition-colors whitespace-nowrap cursor-pointer border active:scale-95 ${
          !isConceptView && worksheetMode === 'drill'
            ? 'bg-[#132B4F] border-[#0E213D] text-white font-extrabold'
            : 'bg-white border-[#D0DCEB] text-[#132B4F] font-bold hover:bg-[#E6EEF8]'
        }`}
      >
        <span className="sm:hidden">{t.modeDrillMobile}</span>
        <span className="hidden sm:inline">{t.modeDrillDesktop}</span>
      </button>

      <button
        type="button"
        disabled={!hasConceptSheet}
        aria-disabled={!hasConceptSheet}
        aria-pressed={isConceptView}
        onClick={() => hasConceptSheet && onSelectConceptView?.()}
        title={hasConceptSheet ? t.modeConceptTitle : undefined}
        className={`h-[28px] sm:h-[38px] px-2 sm:px-3.5 sm:min-w-[84px] rounded-md text-[11.5px] sm:text-[13px] leading-none tracking-tight inline-flex items-center justify-center transition-colors whitespace-nowrap border ${
          !hasConceptSheet
            ? 'bg-[#F5F7FA] border-[#E3E9F1] text-[#A0AAB8] font-medium cursor-not-allowed'
            : isConceptView
            ? 'bg-[#132B4F] border-[#0E213D] text-white font-extrabold cursor-pointer active:scale-95'
            : 'bg-white border-[#D0DCEB] text-[#132B4F] font-bold hover:bg-[#E6EEF8] cursor-pointer active:scale-95'
        }`}
      >
        <span className="sm:hidden">{t.modeConceptMobile}</span>
        <span className="hidden sm:inline">{t.modeConceptDesktop}</span>
      </button>
    </div>
  );

  const renderActionButtons = (menuRef: React.RefObject<HTMLDivElement | null>) => {
    const activeAnswerMode: 'none' | 'example' | 'all' = isConceptView
      ? 'none'
      : showAllAnswers
      ? 'all'
      : showFirstTargetExample
      ? 'example'
      : 'none';

    return (
      <div className="flex items-center gap-1 shrink-0">
        {/* Upgraded Answer Button: 3-mode popover (숨김/예시풀이/전체정답) for all units */}
        <div ref={menuRef} className="relative">
          <button
            type="button"
            disabled={isConceptView}
            onClick={() => {
              if (isConceptView) return;
              setIsAnswerMenuOpen(prev => !prev);
            }}
            aria-pressed={activeAnswerMode !== 'none'}
            aria-haspopup="menu"
            aria-expanded={isAnswerMenuOpen}
            aria-label={
              activeAnswerMode === 'all'
                ? t.answerAriaHide
                : activeAnswerMode === 'example'
                ? t.answerAriaExample
                : t.answerAriaShow
            }
            title={isConceptView ? t.notUsedInConcept : t.answerTooltipNormal}
            className={`h-[28px] sm:h-[38px] px-2 sm:px-3.5 rounded-md border flex items-center justify-center gap-0.5 sm:gap-1.5 tracking-tight transition-colors ${
              isConceptView
                ? 'bg-[#F5F7FA] border-[#E3E9F1] text-[#A0AAB8] font-medium cursor-not-allowed'
                : activeAnswerMode === 'all'
                ? 'bg-[#E11D48] border-[#BE123C] text-white font-extrabold shadow-[0_1px_4px_rgba(225,29,72,0.28)] hover:bg-[#BE123C] cursor-pointer active:scale-95'
                : activeAnswerMode === 'example'
                ? 'bg-[#DC2626] border-[#B91C1C] text-white font-extrabold shadow-[0_1px_4px_rgba(220,38,38,0.26)] hover:bg-[#B91C1C] cursor-pointer active:scale-95'
                : 'bg-white border-[#CBD8EA] text-[#1E3F70] hover:bg-[#EFF6FF] hover:border-[#2563EB]/40 font-extrabold cursor-pointer active:scale-95'
            }`}
          >
            <span className="text-[11.5px] sm:text-[13px] leading-none whitespace-nowrap">
              {activeAnswerMode === 'all'
                ? t.answerHide
                : activeAnswerMode === 'example'
                ? t.answerExampleShort
                : t.answerShow}
            </span>
            {!isConceptView && (
              <ChevronDown
                className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 transition-transform ${
                  isAnswerMenuOpen ? 'rotate-180' : ''
                } ${activeAnswerMode !== 'none' ? 'text-white/90' : 'text-[#5A708D]'}`}
              />
            )}
          </button>

          {/* 전 단원 공통: 정답·예시풀이 3모드 드롭다운 */}
          {!isConceptView && isAnswerMenuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-full mt-1.5 z-50 w-[252px] bg-white border border-[#132B4F] rounded-[5px] shadow-[0_12px_28px_rgba(19,43,79,0.2)] overflow-hidden py-1"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setShowAllAnswers(false);
                  setShowFirstTargetExample?.(false);
                  setIsAnswerMenuOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-[12px] flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                  activeAnswerMode === 'none'
                    ? 'bg-[#EEF4FC] text-[#132B4F] font-bold'
                    : 'text-[#243B5A] hover:bg-[#F4F7FC] font-medium'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <EyeOff className="w-3.5 h-3.5 text-[#5A708D] shrink-0" />
                  <span>{t.answerMenuHide}</span>
                </span>
                {activeAnswerMode === 'none' && <Check className="w-3.5 h-3.5 text-[#132B4F] shrink-0" />}
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setShowAllAnswers(false);
                  setShowFirstTargetExample?.(true);
                  setIsAnswerMenuOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-[12px] flex items-center justify-between gap-2 cursor-pointer transition-colors border-t border-[#EEF3FA] ${
                  activeAnswerMode === 'example'
                    ? 'bg-[#FFF5F5] text-[#991B1B] font-bold'
                    : 'text-[#243B5A] hover:bg-[#FFF8F8] font-medium'
                }`}
              >
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
                    <span>{t.answerMenuExample}</span>
                  </div>
                  <p className="text-[10.5px] text-[#DC2626]/85 mt-0.5 pl-5 font-medium">
                    {t.answerMenuExampleSub}
                  </p>
                </div>
                {activeAnswerMode === 'example' && <Check className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />}
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setShowFirstTargetExample?.(false);
                  setShowAllAnswers(true);
                  setIsAnswerMenuOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-[12px] flex items-center justify-between gap-2 cursor-pointer transition-colors border-t border-[#EEF3FA] ${
                  activeAnswerMode === 'all'
                    ? 'bg-[#EFF6FF] text-[#1D4ED8] font-bold'
                    : 'text-[#243B5A] hover:bg-[#F4F7FC] font-medium'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span>{t.answerMenuAll}</span>
                </span>
                {activeAnswerMode === 'all' && <Check className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />}
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          disabled={isConceptView}
          onClick={handleRegenerateClick}
          aria-label={t.refreshAria}
          title={isConceptView ? t.notUsedInConcept : t.refreshTooltip}
          className={`h-[28px] w-[28px] sm:h-[38px] sm:w-auto px-0 sm:px-3.5 rounded-md border font-extrabold tracking-tight flex items-center justify-center gap-0 sm:gap-1.5 transition-colors ${
            isConceptView
              ? 'bg-[#F5F7FA] border-[#E3E9F1] text-[#A0AAB8] font-medium cursor-not-allowed'
              : 'bg-white border-[#CBD8EA] text-[#1E3F70] hover:bg-[#EFF6FF] hover:border-[#2563EB]/40 cursor-pointer active:scale-95'
          }`}
        >
          <RefreshCw
            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform duration-300 ${
              isConceptView ? 'text-[#A0AAB8]' : 'text-[#1E3F70]'
            } ${isRefreshing ? 'rotate-180' : ''}`}
          />
          <span className="hidden sm:inline text-[13px] leading-none whitespace-nowrap">
            {t.refreshBtn}
          </span>
        </button>
      </div>
    );
  };

  return (
    <>
      {/* Row 2: Compact Unit Selection Pill Bar (non-sticky, flush under Row 1) */}
      <div ref={unitBarRef} className="no-print px-2 sm:px-4">
        <div className="max-w-[820px] mx-auto">
          <div className="bg-white border-x border-b border-t-0 border-[#D6E1EF] rounded-b-lg px-2 sm:px-2.5 py-1 sm:py-2 shadow-[0_4px_12px_rgba(19,43,79,0.06)]">
            <div className="bg-[#EEF3FA] border border-[#DCE6F3] rounded-full h-[32px] sm:h-[40px] px-2 sm:px-4 flex items-center gap-1 sm:gap-1.5">
              {units.length <= 4 && (
                <span aria-hidden="true" className="w-[26px] sm:w-[32px] shrink-0" />
              )}
              <div
                role="tablist"
                aria-label={t.unitTabsAria}
                className={`flex-1 min-w-0 flex items-center gap-0.5 sm:gap-1.5 overflow-x-auto no-scrollbar ${
                  units.length <= 4 ? 'justify-around' : 'justify-start sm:justify-between'
                }`}
              >
                {units.map(unit => {
                  const isSelected = activeUnit.id === unit.id;
                  const unitKey = makeUnitKey(activeGrade, unit.id);
                  const unitStepsOrdered = adminConfig
                    ? applyStepOrder(unitKey, unit.steps, adminConfig)
                    : unit.steps;
                  const firstStep = unitStepsOrdered[0] || unit.steps[0];
                  const displayUnitName = getLocalizedUnitShortName(
                    activeGrade,
                    unit.id,
                    unit.shortName,
                    lang
                  );

                  return (
                    <button
                      key={unit.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => {
                        if (activeUnit.id !== unit.id) {
                          onSelectTarget(firstStep);
                          setIsDropdownOpen(false);
                        } else {
                          setIsDropdownOpen(prev => !prev);
                        }
                      }}
                      className={`h-[24px] sm:h-[30px] px-2.5 sm:px-3.5 rounded-full flex items-center justify-center transition-all whitespace-nowrap shrink-0 cursor-pointer text-[12px] sm:text-[13.5px] leading-none tracking-tight ${
                        isSelected
                          ? 'bg-[#132B4F] text-white font-black shadow-[0_1px_4px_rgba(19,43,79,0.2)]'
                          : 'text-[#2C4261] font-bold hover:text-[#132B4F] hover:bg-white/70'
                      }`}
                    >
                      {displayUnitName}
                    </button>
                  );
                })}
              </div>
              <a
                href={`https://jm.haebol.com?lang=${encodeURIComponent(lang)}`}
                aria-label={t.jmanMathLinkTitle}
                title={t.jmanMathLinkTitle}
                className="inline-flex items-center justify-center shrink-0 transition-transform duration-200 hover:scale-110 active:scale-95"
              >
                <WavingJmanCharacter className="w-[26px] h-[30px] sm:w-[30px] sm:h-[36px]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Row 3: Mode Tabs + Answer/Refresh Buttons */}
      <div className="sm:hidden no-print px-2 mt-1.5">
        <div className="max-w-[820px] mx-auto flex items-center justify-between gap-1">
          {modeButtons}
          {renderActionButtons(mobileAnswerMenuRef)}
        </div>
      </div>

      {/* PC Row 3 / Mobile Row 4: Mode & Step Control Bar (non-sticky; Row 1 stays sticky) */}
      <nav
        aria-label={t.navAria}
        className="relative z-40 no-print px-2 sm:px-4 mt-1 sm:mt-1.5 pb-0.5"
      >
        <div ref={dropdownRowRef} className="relative max-w-[820px] mx-auto">
          <div className="flex items-center justify-between gap-1">
            {/* Desktop Left: Mode Toggle Buttons */}
            <div className="hidden sm:flex items-center shrink-0">
              {modeButtons}
            </div>

            {/* Step Selector Bar */}
            <div
              className={`flex-1 min-w-0 h-[32px] sm:h-[38px] bg-[#FFFBF0] rounded-md border flex items-center overflow-hidden shadow-[0_2px_6px_rgba(19,43,79,0.06)] transition-colors ${
                isDropdownOpen ? 'border-[#132B4F]' : 'border-[#E8DEC4]'
              }`}
            >
              {/* Quick Prev Step */}
              <button
                type="button"
                onClick={handlePrevStep}
                disabled={!canGoPrev}
                aria-label={t.prevStepAria}
                title={t.prevStepTitle}
                className="w-[26px] sm:w-[34px] h-full border-r border-[#EFE6CE] flex items-center justify-center text-[#132B4F] hover:bg-[#FDF3D7] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shrink-0 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>

              {/* Step Dropdown Trigger */}
              <button
                type="button"
                onClick={handleToggleDropdown}
                aria-haspopup="listbox"
                aria-expanded={isDropdownOpen}
                className="flex-1 min-w-0 h-full px-2 sm:px-3 flex items-center justify-between gap-1.5 sm:gap-2 text-left bg-[#FFFBF0] hover:bg-[#FDF3D7] transition-colors cursor-pointer"
              >
                <span className="text-[12px] sm:text-[13.5px] font-black leading-none tracking-tight text-[#102340] truncate">
                  {currentStepTitle}
                </span>
                <span className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                  <span className="px-1.5 sm:px-2 py-0.5 rounded-xs bg-white/90 border border-[#E8DEC4] text-[10.5px] sm:text-[11.5px] font-extrabold leading-none font-mono tabular-nums text-[#132B4F]">
                    {currentStepIdx + 1}/{orderedSteps.length}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#132B4F] transition-transform ${
                      isDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>

              {/* Quick Next Step */}
              <button
                type="button"
                onClick={handleNextStep}
                disabled={!canGoNext}
                aria-label={t.nextStepAria}
                title={t.nextStepTitle}
                className="w-[26px] sm:w-[34px] h-full border-l border-[#EFE6CE] flex items-center justify-center text-[#132B4F] hover:bg-[#FDF3D7] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shrink-0 transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>

            {/* Desktop Right: Answer & Refresh Buttons */}
            <div className="hidden sm:flex items-center shrink-0">
              {renderActionButtons(desktopAnswerMenuRef)}
            </div>
          </div>

          {/* Full-Width Crisp-Squared Step Dropdown Popover */}
          {isDropdownOpen && (
            <div className="absolute left-0 right-0 top-full mt-1 z-50 bg-white border border-[#132B4F] rounded-[4px] shadow-[0_12px_28px_rgba(19,43,79,0.18)] max-h-[62vh] flex flex-col overflow-hidden">
              {/* Top Quick Shortcut: 개념 1장 바로가기 (not numbered as 0단원 so page count stays exact) */}
              {hasConceptSheet && onSelectConceptView && (
                <div className="px-2.5 py-2 bg-[#F4F7FC] border-b border-[#D0DCEB] shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectConceptView();
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full px-2.5 py-1.5 rounded-[4px] border flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                      isConceptView
                        ? 'bg-[#132B4F] border-[#0E213D] text-white'
                        : 'bg-white border-[#CBD8EA] text-[#132B4F] hover:bg-[#E6EEF8] hover:border-[#132B4F]/40'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      {isConceptView ? (
                        <WhiteJmanIcon className="w-5 h-5" />
                      ) : (
                        <img
                          src="/assets/zolaman-icon.png"
                          alt=""
                          draggable={false}
                          className="w-5 h-5 object-contain shrink-0 select-none"
                        />
                      )}
                      <span className="inline-flex items-center gap-1.5 min-w-0">
                        <span className="text-xs sm:text-[13px] font-bold whitespace-nowrap">
                          {t.conceptShortcutTitle}
                        </span>
                        <span
                          className={`text-[10.5px] sm:text-[11px] truncate ${
                            isConceptView ? 'text-[#BFD4F0]' : 'text-[#5A708D]'
                          }`}
                        >
                          {t.conceptShortcutSub}
                        </span>
                      </span>
                    </span>
                    {isConceptView ? (
                      <Check className="w-4 h-4 text-white shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-[#1E3F70] shrink-0" />
                    )}
                  </button>
                </div>
              )}

              {isGrade2_2 ? (
                <>
                  <div className="px-3 py-1.5 border-b border-[#D0DCEB] bg-[#F4F7FC] text-[11px] font-bold text-[#3E5573] flex items-center justify-between shrink-0">
                    <span>
                      {worksheetMode === 'drill'
                        ? t.g2DrillHeader
                        : t.g2CumulativeHeader}
                    </span>
                    <span className="text-[10.5px] font-medium text-[#6B809C]">
                      {t.totalStepsCount(orderedSteps.length)}
                    </span>
                  </div>

                  <div className="overflow-y-auto p-2.5">
                    {worksheetMode === 'drill' ? (
                      <div className="space-y-2.5">
                        <div className="grid grid-cols-3 gap-1.5">
                          {[2, 3, 4, 5, 6, 7, 8, 9]
                            .flatMap(dan => [
                              { id: `g2_s1_${dan}_1`, label: `${dan}단 앞` },
                              { id: `g2_s1_${dan}_2`, label: `${dan}단 뒤` },
                              { id: `g2_s1_${dan}_3`, label: `${dan}단 전체` },
                            ])
                            .map(item => {
                              const isActive = !isConceptView && currentTarget.id === item.id;
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => handlePickStep(getGrade2TargetPreset(item.id))}
                                  className={`h-9 px-2 rounded-[4px] border text-xs sm:text-[13px] flex items-center justify-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                                    isActive
                                      ? 'bg-[#132B4F] border-[#0E213D] text-white font-bold'
                                      : 'bg-[#F4F7FC] border-[#D0DCEB] text-[#1E3F70] font-medium hover:bg-[#E6EEF8] hover:text-[#132B4F]'
                                  }`}
                                >
                                  <span className="whitespace-nowrap">{item.label}</span>
                                  {isActive && <Check className="w-3.5 h-3.5 text-white shrink-0" />}
                                </button>
                              );
                            })}
                        </div>

                        {/* [특화] 곱셈의 원리 — 반복연산에서도 바로 선택 가능 */}
                        <div className="pt-2 border-t border-[#E5EDF6]">
                          {(() => {
                            const specialStep = SPECIAL_TARGETS.unit_2_2_2_special;
                            const isActive = !isConceptView && currentTarget.id === specialStep.id;
                            return (
                              <button
                                type="button"
                                onClick={() => handlePickStep(specialStep)}
                                className={`w-full px-3 py-2 rounded-[4px] border text-left text-xs sm:text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                                  isActive
                                    ? 'bg-[#132B4F] border-[#0E213D] text-white font-bold'
                                    : 'bg-[#FFFDF5] border-[#E8DEC4] text-[#132B4F] font-semibold hover:bg-[#F7F1DF]'
                                }`}
                              >
                                <span className="leading-snug truncate">{specialStep.title}</span>
                                {isActive && <Check className="w-4 h-4 text-white shrink-0" />}
                              </button>
                            );
                          })()}
                        </div>
                      </div>
                    ) : (
                      <div className="divide-y divide-[#E5EDF6]">
                        {orderedSteps.map((step, idx) => {
                          const isActive = !isConceptView && currentTarget.id === step.id;
                          return (
                            <button
                              key={step.id}
                              type="button"
                              onClick={() => handlePickStep(step)}
                              className={`w-full px-3 py-2 text-left text-xs sm:text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                                isActive
                                  ? 'bg-[#E6EEF8] text-[#132B4F] font-bold'
                                  : 'text-[#243B5A] hover:bg-[#F4F7FC]'
                              }`}
                            >
                              <span className="leading-snug">
                                {formatGoalTitle(
                                  getLocalizedStepTitle(step.id, step.shortLabel || step.title, lang),
                                  idx
                                )}
                              </span>
                              {isActive && <Check className="w-4 h-4 text-[#132B4F] shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="overflow-y-auto divide-y divide-[#E5EDF6]">
                  {orderedSteps.map((step, idx) => {
                    const isActive = !isConceptView && currentTarget.id === step.id;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => handlePickStep(step)}
                        className={`w-full px-3 py-2 text-left text-xs sm:text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-[#E6EEF8] text-[#132B4F] font-bold'
                            : 'text-[#243B5A] hover:bg-[#F4F7FC]'
                        }`}
                      >
                        <span className="leading-snug truncate">
                          {formatGoalTitle(getLocalizedStepTitle(step.id, step.title, lang), idx)}
                        </span>
                        {isActive && <Check className="w-4 h-4 text-[#132B4F] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </>
  );
};
