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
  isPublicGradeTermOpen,
  isPublicVacationGradeOpen,
  makeUnitKey,
} from '../services/adminConfig';
import { ALL_GRADE_TERM_TABS } from '../services/unitCatalog';
import {
  getLocalizedCoverStyleText,
  getLocalizedStepTitle,
  getLocalizedUnitShortName,
  useI18n,
} from '../services/i18n';
import { PublicVacationBundleState } from '../hooks/usePublicVacationBundle';
import { VACATION_COVER_STYLES } from './VacationCoverSheet';

interface GoalSelectorProps {
  currentTarget: TargetAnalysis;
  onSelectTarget: (target: TargetAnalysis) => void;
  gradeTerm?: string | null;
  onSelectGradeTerm?: (gradeTerm: string) => void;
  worksheetMode: WorksheetMode;
  onChangeWorksheetMode: (mode: WorksheetMode) => void;
  isConceptView?: boolean;
  hasConceptSheet?: boolean;
  onSelectConceptView?: () => void;
  isVacationView?: boolean;
  hasVacationBundle?: boolean;
  onSelectVacationView?: () => void;
  vacationState?: PublicVacationBundleState | null;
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
 * Classic waving stickman (J-man) character for Row 2 pill bar.
 */
const WavingJmanCharacter: React.FC<{ className?: string }> = ({
  className = 'w-[24px] h-[32px] sm:w-[27px] sm:h-[36px]',
}) => (
  <svg
    viewBox="0 0 36 48"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 select-none overflow-visible ${className}`}
  >
    <circle cx="18" cy="10" r="6.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.1" />
    <circle cx="15.8" cy="9.4" r="1.05" fill="#1E293B" />
    <circle cx="20.2" cy="9.4" r="1.05" fill="#1E293B" />
    <path d="M15.8 12.1 Q18 14.0 20.2 12.1" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="18" y1="16.2" x2="18" y2="31" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="18" y1="19.5" x2="10.5" y2="26.5" stroke="#1E293B" strokeWidth="2.0" strokeLinecap="round" />
    <g transform="translate(18, 19.5)">
      <line
        x1="0"
        y1="0"
        x2="0"
        y2="9.5"
        stroke="#1E293B"
        strokeWidth="2.0"
        strokeLinecap="round"
        className="jman-wave-arm"
      />
    </g>
    <line x1="18" y1="31" x2="12.5" y2="43.5" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" />
    <line x1="12.5" y1="43.5" x2="9.8" y2="43.8" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" />
    <line x1="18" y1="31" x2="23.5" y2="43.5" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" />
    <line x1="23.5" y1="43.5" x2="26.2" y2="43.8" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

/**
 * Clean 2-Tier Control Deck directly below Row 1 Deep Navy Banner:
 * - Row 2: Fixed Mode Pill Bar ([누적연산] [반복연산] [개념 1장] | [방학연산] + J-man)
 * - Row 3 (PC) / Rows 3-4 (Mobile):
 *   - Grade-Term Dropdown ([3-2 ▾])
 *   - Unit Dropdown ([4. 분수 ▾]) — replaced by Vacation Cover/School/Name inputs in Vacation Mode
 *   - Slim Ivory Step/Page Selector Bar ([‹] [Step Title · n/N ▾] [›])
 *   - Answer & Refresh Action Buttons
 */
export const GoalSelector: React.FC<GoalSelectorProps> = ({
  currentTarget,
  onSelectTarget,
  gradeTerm = '3-2',
  onSelectGradeTerm,
  worksheetMode,
  onChangeWorksheetMode,
  isConceptView = false,
  hasConceptSheet = false,
  onSelectConceptView,
  isVacationView = false,
  hasVacationBundle = false,
  onSelectVacationView,
  vacationState = null,
  showAllAnswers,
  setShowAllAnswers,
  showFirstTargetExample = false,
  setShowFirstTargetExample,
  onRegenerate,
  adminConfig,
}) => {
  const { lang, t } = useI18n();
  const activeGrade = gradeTerm || '3-2';
  const [isGradeDropdownOpen, setIsGradeDropdownOpen] = useState(false);
  const [isUnitDropdownOpen, setIsUnitDropdownOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isAnswerMenuOpen, setIsAnswerMenuOpen] = useState(false);
  const [isCoverMenuOpen, setIsCoverMenuOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const dropdownRowRef = useRef<HTMLDivElement>(null);
  const mobileGradeMenuRef = useRef<HTMLDivElement>(null);
  const desktopGradeMenuRef = useRef<HTMLDivElement>(null);
  const mobileUnitMenuRef = useRef<HTMLDivElement>(null);
  const desktopUnitMenuRef = useRef<HTMLDivElement>(null);
  const mobileAnswerMenuRef = useRef<HTMLDivElement>(null);
  const desktopAnswerMenuRef = useRef<HTMLDivElement>(null);
  const mobileCoverMenuRef = useRef<HTMLDivElement>(null);
  const desktopCoverMenuRef = useRef<HTMLDivElement>(null);
  const refreshTimerRef = useRef<number | null>(null);
  const isActiveVacation = Boolean(isVacationView && vacationState);

  const closeAllMenus = () => {
    setIsGradeDropdownOpen(false);
    setIsUnitDropdownOpen(false);
    setIsDropdownOpen(false);
    setIsAnswerMenuOpen(false);
    setIsCoverMenuOpen(false);
  };

  const units = useMemo(() => {
    const base = getPublicUnitsForGrade(activeGrade, worksheetMode);
    if (base.length === 0 && hasVacationBundle) {
      return [];
    }
    const resolved =
      base.length > 0 ? base : getPublicUnitsForGrade(DEFAULT_PUBLIC_GRADE_TERM, worksheetMode);
    return adminConfig ? applyUnitOrder(activeGrade, resolved, adminConfig) : resolved;
  }, [activeGrade, worksheetMode, adminConfig, hasVacationBundle]);

  const activeUnit = useMemo(() => {
    if (units.length === 0) return null;
    const found = units.find(u => u.steps.some(s => s.id === currentTarget.id));
    return found || units[0];
  }, [units, currentTarget.id]);

  const orderedSteps = useMemo(() => {
    if (!activeUnit) return [];
    const unitKey = makeUnitKey(activeGrade, activeUnit.id);
    return adminConfig
      ? applyStepOrder(unitKey, activeUnit.steps, adminConfig)
      : activeUnit.steps;
  }, [activeGrade, activeUnit, adminConfig]);

  const currentStepIdx = useMemo(() => {
    const idx = orderedSteps.findIndex(s => s.id === currentTarget.id);
    return idx >= 0 ? idx : 0;
  }, [orderedSteps, currentTarget.id]);

  const isGrade2_2 = activeGrade === '2-2' && activeUnit?.id === 2;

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

  const canGoPrev = isActiveVacation
    ? (vacationState?.activePageIndex ?? 0) > 0
    : prevStepIdx >= 0;
  const canGoNext = isActiveVacation
    ? (vacationState?.activePageIndex ?? 0) < (vacationState?.previewPages.length ?? 0) - 1
    : nextStepIdx >= 0;

  // Close any open dropdown/popover on outside click or Escape
  useEffect(() => {
    if (
      !isGradeDropdownOpen &&
      !isUnitDropdownOpen &&
      !isDropdownOpen &&
      !isAnswerMenuOpen &&
      !isCoverMenuOpen
    ) {
      return;
    }
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (isGradeDropdownOpen) {
        const inMobile = mobileGradeMenuRef.current?.contains(target);
        const inDesktop = desktopGradeMenuRef.current?.contains(target);
        if (!inMobile && !inDesktop) {
          setIsGradeDropdownOpen(false);
        }
      }
      if (isUnitDropdownOpen) {
        const inMobile = mobileUnitMenuRef.current?.contains(target);
        const inDesktop = desktopUnitMenuRef.current?.contains(target);
        if (!inMobile && !inDesktop) {
          setIsUnitDropdownOpen(false);
        }
      }
      if (isDropdownOpen) {
        const inDropdown = dropdownRowRef.current?.contains(target);
        if (!inDropdown) {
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
      if (isCoverMenuOpen) {
        const inMobile = mobileCoverMenuRef.current?.contains(target);
        const inDesktop = desktopCoverMenuRef.current?.contains(target);
        if (!inMobile && !inDesktop) {
          setIsCoverMenuOpen(false);
        }
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAllMenus();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [
    isGradeDropdownOpen,
    isUnitDropdownOpen,
    isDropdownOpen,
    isAnswerMenuOpen,
    isCoverMenuOpen,
  ]);

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current !== null) {
        window.clearTimeout(refreshTimerRef.current);
      }
    };
  }, []);

  const handleToggleDropdown = () => {
    setIsGradeDropdownOpen(false);
    setIsUnitDropdownOpen(false);
    setIsAnswerMenuOpen(false);
    setIsCoverMenuOpen(false);
    setIsDropdownOpen(prev => !prev);
  };

  const handlePickStep = (step: TargetAnalysis) => {
    onSelectTarget(step);
    setIsDropdownOpen(false);
  };

  const handlePrevStep = () => {
    if (isActiveVacation && vacationState) {
      vacationState.goPrevPage();
      return;
    }
    if (prevStepIdx < 0) return;
    onSelectTarget(orderedSteps[prevStepIdx]);
  };

  const handleNextStep = () => {
    if (isActiveVacation && vacationState) {
      vacationState.goNextPage();
      return;
    }
    if (nextStepIdx < 0) return;
    onSelectTarget(orderedSteps[nextStepIdx]);
  };

  const handleRegenerateClick = () => {
    if (isActiveVacation && vacationState) {
      vacationState.regenerateAll();
    } else {
      if (isConceptView) return;
      onRegenerate();
    }
    setIsRefreshing(true);
    if (refreshTimerRef.current !== null) {
      window.clearTimeout(refreshTimerRef.current);
    }
    refreshTimerRef.current = window.setTimeout(() => {
      setIsRefreshing(false);
      refreshTimerRef.current = null;
    }, 380);
  };

  const currentGradeFull = t.gradeLabelFull(activeGrade);

  const displayActiveUnitName = useMemo(() => {
    if (!activeUnit) return '';
    return getLocalizedUnitShortName(activeGrade, activeUnit.id, activeUnit.shortName, lang);
  }, [activeGrade, activeUnit, lang]);

  const renderGradeSelector = (
    gradeMenuRef: React.RefObject<HTMLDivElement | null>,
    isMobile: boolean = false
  ) => (
    <div ref={gradeMenuRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => {
          setIsUnitDropdownOpen(false);
          setIsDropdownOpen(false);
          setIsAnswerMenuOpen(false);
          setIsCoverMenuOpen(false);
          setIsGradeDropdownOpen(prev => !prev);
        }}
        aria-haspopup="listbox"
        aria-expanded={isGradeDropdownOpen}
        title={t.selectGradeTermTitle}
        className={`h-[28px] sm:h-[38px] ${
          isMobile && !isActiveVacation ? 'px-2.5' : 'px-2 sm:px-2.5'
        } rounded-md border flex items-center justify-center gap-1 tracking-tight transition-colors whitespace-nowrap cursor-pointer active:scale-95 ${
          isGradeDropdownOpen
            ? 'bg-[#132B4F] border-[#0E213D] text-white font-extrabold'
            : 'bg-white border-[#D0DCEB] text-[#132B4F] font-extrabold hover:bg-[#E6EEF8]'
        }`}
      >
        <span className="text-[11.5px] sm:text-[13px] leading-none tabular-nums">
          {isMobile && !isActiveVacation ? currentGradeFull : activeGrade}
        </span>
        <ChevronDown
          className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 transition-transform ${
            isGradeDropdownOpen ? 'rotate-180 text-white/90' : 'text-[#5A708D]'
          }`}
        />
      </button>

      {isGradeDropdownOpen && (
        <div
          role="listbox"
          aria-label={t.gradeDropdownHeading}
          className="absolute left-0 top-full mt-1.5 z-50 w-[268px] sm:w-[310px] bg-white border border-[#132B4F] rounded-[5px] shadow-[0_12px_28px_rgba(19,43,79,0.2)] p-2.5"
        >
          <div className="flex items-center justify-between px-0.5 mb-2">
            <span className="text-[11px] font-bold text-[#132B4F]">
              {t.gradeDropdownHeading}
            </span>
            <span className="text-[11px] font-medium text-[#6B809C]">
              {t.currentPrefix(currentGradeFull)}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {ALL_GRADE_TERM_TABS.map(tab => {
              const isSelected = activeGrade === tab.id;
              const isOpen = tab.enabled && isPublicGradeTermOpen(tab.id);
              const hasVac = isPublicVacationGradeOpen(tab.id);
              const labelText = t.gradeLabelFull(tab.id);

              if (!isOpen) {
                return (
                  <button
                    key={tab.id}
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="h-9 px-2 rounded-[4px] border border-[#E3E9F1] bg-[#F5F7FA] text-[#A0AAB8] text-[12px] font-medium flex items-center justify-center cursor-not-allowed whitespace-nowrap select-none"
                  >
                    <span className="tracking-tight">{labelText}</span>
                  </button>
                );
              }

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onSelectGradeTerm?.(tab.id);
                    setIsGradeDropdownOpen(false);
                  }}
                  title={labelText}
                  className={`h-9 px-2 rounded-[4px] border text-[12px] flex items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#132B4F] border-[#0E213D] text-white font-bold shadow-[0_1px_3px_rgba(19,43,79,0.18)]'
                      : 'bg-[#F4F7FC] border-[#D0DCEB] text-[#1E3F70] font-semibold hover:bg-[#E6EEF8] hover:text-[#132B4F]'
                  }`}
                >
                  <span className="tracking-tight">{labelText}</span>
                  {isActiveVacation && hasVac && (
                    <span
                      className={`text-[9.5px] px-1 py-0.2 rounded font-extrabold leading-tight ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-[#DBEAFE] text-[#1D4ED8]'
                      }`}
                    >
                      {t.vacationShortBadge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  const renderUnitSelector = (
    unitMenuRef: React.RefObject<HTMLDivElement | null>,
    isMobile: boolean = false
  ) => {
    if (!activeUnit || units.length === 0) return null;
    return (
      <div ref={unitMenuRef} className={`relative min-w-0 ${isMobile ? 'flex-1' : 'shrink'}`}>
        <button
          type="button"
          onClick={() => {
            setIsGradeDropdownOpen(false);
            setIsDropdownOpen(false);
            setIsAnswerMenuOpen(false);
            setIsCoverMenuOpen(false);
            setIsUnitDropdownOpen(prev => !prev);
          }}
          aria-haspopup="listbox"
          aria-expanded={isUnitDropdownOpen}
          title={displayActiveUnitName}
          className={`h-[28px] sm:h-[38px] px-2.5 ${
            isMobile ? 'w-full' : 'max-w-[152px]'
          } rounded-md border flex items-center justify-between gap-1.5 tracking-tight transition-colors whitespace-nowrap cursor-pointer active:scale-95 ${
            isUnitDropdownOpen
              ? 'bg-[#132B4F] border-[#0E213D] text-white font-extrabold'
              : 'bg-white border-[#D0DCEB] text-[#132B4F] font-extrabold hover:bg-[#E6EEF8]'
          }`}
        >
          <span className="text-[11.5px] sm:text-[13px] leading-none truncate">
            {displayActiveUnitName}
          </span>
          <ChevronDown
            className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 transition-transform ${
              isUnitDropdownOpen ? 'rotate-180 text-white/90' : 'text-[#5A708D]'
            }`}
          />
        </button>

        {isUnitDropdownOpen && (
          <div
            role="listbox"
            aria-label={t.unitTabsAria}
            className="absolute left-0 top-full mt-1.5 z-50 w-[224px] sm:w-[248px] bg-white border border-[#132B4F] rounded-[5px] shadow-[0_12px_28px_rgba(19,43,79,0.2)] overflow-hidden py-1"
          >
            <div className="px-3 py-1.5 border-b border-[#E6EEF8] bg-[#F4F7FC] flex items-center justify-between text-[11px]">
              <span className="font-extrabold text-[#132B4F]">{currentGradeFull}</span>
              <span className="text-[#64748B] font-medium">{t.unitsCount(units.length)}</span>
            </div>
            <div className="divide-y divide-[#EEF3FA] max-h-[50vh] overflow-y-auto">
              {units.map(unit => {
                const isSelected = activeUnit?.id === unit.id;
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
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onSelectTarget(firstStep);
                      setIsUnitDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-2 text-left text-[12.5px] flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#EEF4FC] text-[#132B4F] font-bold'
                        : 'text-[#243B5A] hover:bg-[#F4F7FC] font-medium'
                    }`}
                  >
                    <span className="truncate">{displayUnitName}</span>
                    <span className="inline-flex items-center gap-1.5 shrink-0">
                      <span className="text-[10.5px] text-[#64748B] font-medium">
                        {t.totalStepsCount(unitStepsOrdered.length)}
                      </span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#132B4F] shrink-0" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  const activeCoverMeta = useMemo(() => {
    if (!vacationState) return VACATION_COVER_STYLES[0];
    return (
      VACATION_COVER_STYLES.find(s => s.id === vacationState.coverStyle) ||
      VACATION_COVER_STYLES[0]
    );
  }, [vacationState]);

  const renderVacationLeftControls = (
    coverMenuRef: React.RefObject<HTMLDivElement | null>,
    isMobile: boolean = false
  ) => {
    if (!vacationState) return null;
    return (
      <div className={`flex items-center gap-1 ${isMobile ? 'flex-1 min-w-0' : 'shrink-0'}`}>
        {/* Compact Watercolor Cover Picker Popover */}
        <div ref={coverMenuRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => {
              setIsGradeDropdownOpen(false);
              setIsUnitDropdownOpen(false);
              setIsDropdownOpen(false);
              setIsAnswerMenuOpen(false);
              setIsCoverMenuOpen(prev => !prev);
            }}
            aria-haspopup="listbox"
            aria-expanded={isCoverMenuOpen}
            title={t.coverPickerBtnTitle}
            className={`h-[28px] sm:h-[38px] px-1.5 sm:px-2.5 rounded-md border flex items-center justify-center gap-1 sm:gap-1.5 tracking-tight transition-colors whitespace-nowrap cursor-pointer active:scale-95 ${
              isCoverMenuOpen
                ? 'bg-[#132B4F] border-[#0E213D] text-white font-extrabold'
                : 'bg-white border-[#D0DCEB] text-[#132B4F] font-bold hover:bg-[#E6EEF8]'
            }`}
          >
            <span
              className="w-3 h-4 sm:w-3.5 sm:h-4.5 rounded-[2px] overflow-hidden border border-black/15 shrink-0 block"
              style={{ backgroundImage: activeCoverMeta.fallbackGradient }}
            >
              <img
                src={activeCoverMeta.imageUrl}
                alt=""
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-full h-full object-cover"
              />
            </span>
            <span className="text-[11.5px] sm:text-[13px] leading-none">{t.coverBtn}</span>
            <ChevronDown
              className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 transition-transform ${
                isCoverMenuOpen ? 'rotate-180 text-white/90' : 'text-[#5A708D]'
              }`}
            />
          </button>

          {isCoverMenuOpen && (
            <div
              role="listbox"
              aria-label={t.coverPickerAria}
              className="absolute -left-12 sm:left-0 top-full mt-1.5 z-50 w-[296px] sm:w-[332px] bg-white border border-[#132B4F] rounded-[5px] shadow-[0_12px_28px_rgba(19,43,79,0.2)] p-2"
            >
              <div className="px-1 pb-1.5 mb-1.5 border-b border-[#E6EEF8] flex items-center justify-between text-[11px]">
                <span className="font-extrabold text-[#132B4F]">{t.coverPickerTitle}</span>
                <span className="text-[#64748B]">{t.coverPickerSub}</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {VACATION_COVER_STYLES.map(style => {
                  const selected = vacationState.coverStyle === style.id;
                  const localizedStyle = getLocalizedCoverStyleText(
                    style.id,
                    style.name,
                    style.shortDesc,
                    lang
                  );
                  return (
                    <button
                      key={style.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        vacationState.setCoverStyle(style.id);
                        setIsCoverMenuOpen(false);
                      }}
                      className={`flex items-center gap-2 p-1.5 rounded-[4px] border text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#EEF4FC] border-[#132B4F] ring-1 ring-[#132B4F]/20'
                          : 'bg-white border-[#D6E1EF] hover:bg-[#F4F7FC]'
                      }`}
                    >
                      <div
                        className="w-8 h-10 rounded-[2px] overflow-hidden shrink-0 border border-[#CBD5E1]"
                        style={{ backgroundImage: style.fallbackGradient }}
                      >
                        <img
                          src={style.imageUrl}
                          alt={localizedStyle.name}
                          referrerPolicy="no-referrer"
                          draggable={false}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11.5px] font-extrabold text-[#102340] leading-tight truncate">
                          {localizedStyle.name}
                        </div>
                        <div className="text-[10px] text-[#64748B] leading-tight mt-0.5 truncate">
                          {localizedStyle.shortDesc}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Inline School Name Input (blank prints handwritten underline) */}
        <input
          type="text"
          maxLength={10}
          value={vacationState.schoolName}
          onChange={e => vacationState.setSchoolName(e.target.value)}
          placeholder={t.schoolPlaceholder}
          aria-label={t.schoolAria}
          className={`h-[28px] sm:h-[38px] ${
            isMobile ? 'flex-1 min-w-[44px]' : 'w-[74px]'
          } px-1.5 sm:px-2 rounded-md border border-[#D0DCEB] bg-white text-[11.5px] sm:text-[12.5px] font-semibold text-[#102340] placeholder:text-[#8CA0BA] placeholder:font-medium focus:border-[#132B4F] focus:outline-none`}
        />

        {/* Inline Student Name Input (blank prints handwritten underline) */}
        <input
          type="text"
          maxLength={10}
          value={vacationState.studentName}
          onChange={e => vacationState.setStudentName(e.target.value)}
          placeholder={t.studentPlaceholder}
          aria-label={t.studentAria}
          className={`h-[28px] sm:h-[38px] ${
            isMobile ? 'flex-1 min-w-[42px]' : 'w-[66px]'
          } px-1.5 sm:px-2 rounded-md border border-[#D0DCEB] bg-white text-[11.5px] sm:text-[12.5px] font-semibold text-[#102340] placeholder:text-[#8CA0BA] placeholder:font-medium focus:border-[#132B4F] focus:outline-none`}
        />
      </div>
    );
  };

  const renderActionButtons = (menuRef: React.RefObject<HTMLDivElement | null>) => {
    if (isActiveVacation && vacationState) {
      const canToggleAnswer = vacationState.isOnWorksheetPage;
      const isShowingVacAnswer = canToggleAnswer && vacationState.showAnswers;
      return (
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            disabled={!canToggleAnswer}
            onClick={() => {
              if (!canToggleAnswer) return;
              vacationState.setShowAnswers(!vacationState.showAnswers);
            }}
            aria-pressed={isShowingVacAnswer}
            title={canToggleAnswer ? t.vacationAnswerTooltip : t.vacationAnswerDisabledTooltip}
            className={`h-[28px] sm:h-[38px] px-2 sm:px-3.5 rounded-md border flex items-center justify-center gap-1 tracking-tight transition-colors ${
              !canToggleAnswer
                ? 'bg-[#F5F7FA] border-[#E3E9F1] text-[#A0AAB8] font-medium cursor-not-allowed'
                : isShowingVacAnswer
                ? 'bg-[#E11D48] border-[#BE123C] text-white font-extrabold shadow-[0_1px_4px_rgba(225,29,72,0.28)] hover:bg-[#BE123C] cursor-pointer active:scale-95'
                : 'bg-white border-[#CBD8EA] text-[#1E3F70] hover:bg-[#EFF6FF] hover:border-[#2563EB]/40 font-extrabold cursor-pointer active:scale-95'
            }`}
          >
            <span className="text-[11.5px] sm:text-[13px] leading-none whitespace-nowrap">
              {isShowingVacAnswer ? t.answerHide : t.answerShow}
            </span>
          </button>

          <button
            type="button"
            onClick={handleRegenerateClick}
            aria-label={t.vacationRefreshAria}
            title={t.vacationRefreshAria}
            className="h-[28px] w-[28px] sm:h-[38px] sm:w-auto px-0 sm:px-3.5 rounded-md border border-[#CBD8EA] bg-white text-[#1E3F70] hover:bg-[#EFF6FF] hover:border-[#2563EB]/40 font-extrabold tracking-tight flex items-center justify-center gap-0 sm:gap-1.5 transition-colors cursor-pointer active:scale-95"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[#1E3F70] transition-transform duration-300 ${
                isRefreshing ? 'rotate-180' : ''
              }`}
            />
            <span className="hidden sm:inline text-[13px] leading-none whitespace-nowrap">
              {t.refreshBtn}
            </span>
          </button>
        </div>
      );
    }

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
              setIsGradeDropdownOpen(false);
              setIsUnitDropdownOpen(false);
              setIsDropdownOpen(false);
              setIsCoverMenuOpen(false);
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

  const isCumulativeActive = !isActiveVacation && !isConceptView && worksheetMode === 'cumulative';
  const isDrillActive = !isActiveVacation && !isConceptView && worksheetMode === 'drill';
  const isConceptActive = !isActiveVacation && isConceptView;

  return (
    <>
      {/* Row 2: Fixed Mode Selection Pill Bar (누적연산 / 반복연산 / 개념 1장 | 방학연산 + J-man) */}
      <div className="no-print px-2 sm:px-4">
        <div className="max-w-[820px] mx-auto">
          <div className="bg-white border-x border-b border-t-0 border-[#D6E1EF] rounded-b-lg px-2 sm:px-2.5 py-1 sm:py-2 shadow-[0_4px_12px_rgba(19,43,79,0.06)]">
            <div className="bg-[#EEF3FA] border border-[#DCE6F3] rounded-full h-[32px] sm:h-[40px] px-1.5 sm:px-4 flex items-center gap-1 sm:gap-1.5">
              <span aria-hidden="true" className="hidden sm:block w-[27px] shrink-0" />
              <div
                role="tablist"
                aria-label={t.modeGroupAria}
                className="flex-1 min-w-0 flex items-center justify-around sm:justify-around gap-0.5 sm:gap-2 overflow-x-auto no-scrollbar"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isCumulativeActive}
                  onClick={() => {
                    closeAllMenus();
                    onChangeWorksheetMode('cumulative');
                  }}
                  className={`h-[24px] sm:h-[30px] px-2 sm:px-4 rounded-full flex items-center justify-center transition-all whitespace-nowrap shrink-0 cursor-pointer text-[11.5px] sm:text-[13.5px] leading-none tracking-tight ${
                    isCumulativeActive
                      ? 'bg-[#132B4F] text-white font-black shadow-[0_1px_4px_rgba(19,43,79,0.2)]'
                      : 'text-[#2C4261] font-bold hover:text-[#132B4F] hover:bg-white/75'
                  }`}
                >
                  <span className="sm:hidden">{t.modeCumulativeMobile}</span>
                  <span className="hidden sm:inline">{t.modeCumulativeDesktop}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={isDrillActive}
                  onClick={() => {
                    closeAllMenus();
                    onChangeWorksheetMode('drill');
                  }}
                  className={`h-[24px] sm:h-[30px] px-2 sm:px-4 rounded-full flex items-center justify-center transition-all whitespace-nowrap shrink-0 cursor-pointer text-[11.5px] sm:text-[13.5px] leading-none tracking-tight ${
                    isDrillActive
                      ? 'bg-[#132B4F] text-white font-black shadow-[0_1px_4px_rgba(19,43,79,0.2)]'
                      : 'text-[#2C4261] font-bold hover:text-[#132B4F] hover:bg-white/75'
                  }`}
                >
                  <span className="sm:hidden">{t.modeDrillMobile}</span>
                  <span className="hidden sm:inline">{t.modeDrillDesktop}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  disabled={!hasConceptSheet}
                  aria-disabled={!hasConceptSheet}
                  aria-selected={isConceptActive}
                  title={hasConceptSheet ? t.modeConceptTitle : undefined}
                  onClick={() => {
                    if (!hasConceptSheet) return;
                    closeAllMenus();
                    onSelectConceptView?.();
                  }}
                  className={`h-[24px] sm:h-[30px] px-2 sm:px-4 rounded-full flex items-center justify-center transition-all whitespace-nowrap shrink-0 text-[11.5px] sm:text-[13.5px] leading-none tracking-tight ${
                    !hasConceptSheet
                      ? 'text-[#9AA8BC] font-medium cursor-not-allowed'
                      : isConceptActive
                      ? 'bg-[#132B4F] text-white font-black shadow-[0_1px_4px_rgba(19,43,79,0.2)] cursor-pointer'
                      : 'text-[#2C4261] font-bold hover:text-[#132B4F] hover:bg-white/75 cursor-pointer'
                  }`}
                >
                  <span className="sm:hidden">{t.modeConceptMobile}</span>
                  <span className="hidden sm:inline">{t.modeConceptDesktop}</span>
                </button>

                <span
                  aria-hidden="true"
                  className="w-px h-3.5 sm:h-4 bg-[#C6D5E8] shrink-0"
                />

                <button
                  type="button"
                  role="tab"
                  disabled={!hasVacationBundle || !onSelectVacationView}
                  aria-disabled={!hasVacationBundle || !onSelectVacationView}
                  aria-selected={isActiveVacation}
                  title={t.vacationTabTitle}
                  onClick={() => {
                    if (!hasVacationBundle || !onSelectVacationView) return;
                    closeAllMenus();
                    onSelectVacationView();
                  }}
                  className={`h-[24px] sm:h-[30px] px-2 sm:px-4 rounded-full flex items-center justify-center transition-all whitespace-nowrap shrink-0 text-[11.5px] sm:text-[13.5px] leading-none tracking-tight ${
                    !hasVacationBundle || !onSelectVacationView
                      ? 'text-[#9AA8BC] font-medium cursor-not-allowed'
                      : isActiveVacation
                      ? 'bg-[#132B4F] text-white font-black shadow-[0_1px_4px_rgba(19,43,79,0.2)] cursor-pointer'
                      : 'text-[#1D4ED8] font-extrabold hover:text-[#132B4F] hover:bg-white/80 cursor-pointer'
                  }`}
                >
                  {t.vacationTabLabel}
                </button>
              </div>
              <a
                href={`https://jm.haebol.com?lang=${encodeURIComponent(lang)}`}
                aria-label={t.jmanMathLinkTitle}
                title={t.jmanMathLinkTitle}
                className="inline-flex items-center justify-center shrink-0 transition-transform duration-200 hover:scale-110 active:scale-95"
              >
                <WavingJmanCharacter className="w-[22px] h-[30px] sm:w-[27px] sm:h-[36px]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Row 3: Grade + Unit (or Vacation Cover/School/Name) on LEFT + Answer/Refresh on RIGHT */}
      <div className="sm:hidden relative z-40 no-print px-2 mt-1.5">
        <div className="max-w-[820px] mx-auto flex items-center justify-between gap-1">
          <div className="flex items-center gap-1 min-w-0 flex-1">
            {renderGradeSelector(mobileGradeMenuRef, true)}
            {isActiveVacation
              ? renderVacationLeftControls(mobileCoverMenuRef, true)
              : renderUnitSelector(mobileUnitMenuRef, true)}
          </div>
          {renderActionButtons(mobileAnswerMenuRef)}
        </div>
      </div>

      {/* PC Row 3 / Mobile Row 4: Grade + Unit + Step Selector + Answer/Refresh */}
      <nav
        aria-label={isActiveVacation ? t.vacationNavAria : t.navAria}
        className="relative z-30 sm:z-40 no-print px-2 sm:px-4 mt-1 sm:mt-1.5 pb-0.5"
      >
        <div ref={dropdownRowRef} className="relative max-w-[820px] mx-auto">
          <div className="flex items-center justify-between gap-1">
            {/* Desktop Left: Grade Selector + Unit Selector (or Vacation Cover/School/Name) */}
            <div className="hidden sm:flex items-center gap-1 shrink-0">
              {renderGradeSelector(desktopGradeMenuRef)}
              {isActiveVacation
                ? renderVacationLeftControls(desktopCoverMenuRef)
                : renderUnitSelector(desktopUnitMenuRef)}
            </div>

            {/* Step / Vacation Page Selector Bar */}
            <div
              className={`flex-1 min-w-0 h-[32px] sm:h-[38px] bg-[#FFFBF0] rounded-md border flex items-center overflow-hidden shadow-[0_2px_6px_rgba(19,43,79,0.06)] transition-colors ${
                isDropdownOpen ? 'border-[#132B4F]' : 'border-[#E8DEC4]'
              }`}
            >
              {/* Quick Prev */}
              <button
                type="button"
                onClick={handlePrevStep}
                disabled={!canGoPrev}
                aria-label={isActiveVacation ? t.prevPageLabel : t.prevStepAria}
                title={isActiveVacation ? t.prevPageLabel : t.prevStepTitle}
                className="w-[26px] sm:w-[34px] h-full border-r border-[#EFE6CE] flex items-center justify-center text-[#132B4F] hover:bg-[#FDF3D7] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shrink-0 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>

              {/* Step / Page Dropdown Trigger */}
              <button
                type="button"
                onClick={handleToggleDropdown}
                aria-haspopup="listbox"
                aria-expanded={isDropdownOpen}
                className="flex-1 min-w-0 h-full px-2 sm:px-3 flex items-center justify-between gap-1.5 sm:gap-2 text-left bg-[#FFFBF0] hover:bg-[#FDF3D7] transition-colors cursor-pointer"
              >
                <span className="text-[12px] sm:text-[13.5px] font-black leading-none tracking-tight text-[#102340] truncate">
                  {isActiveVacation
                    ? vacationState?.activePage?.label || ''
                    : currentStepTitle}
                </span>
                <span className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                  <span className="px-1.5 sm:px-2 py-0.5 rounded-xs bg-white/90 border border-[#E8DEC4] text-[10.5px] sm:text-[11.5px] font-extrabold leading-none font-mono tabular-nums text-[#132B4F]">
                    {isActiveVacation
                      ? `${(vacationState?.activePageIndex ?? 0) + 1}/${vacationState?.previewPages.length ?? 0}`
                      : `${currentStepIdx + 1}/${orderedSteps.length}`}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#132B4F] transition-transform ${
                      isDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>

              {/* Quick Next */}
              <button
                type="button"
                onClick={handleNextStep}
                disabled={!canGoNext}
                aria-label={isActiveVacation ? t.nextPageLabel : t.nextStepAria}
                title={isActiveVacation ? t.nextPageLabel : t.nextStepTitle}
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

          {/* Full-Width Crisp-Squared Step / Vacation Page Dropdown Popover */}
          {isDropdownOpen && isActiveVacation && vacationState && (
            <div
              role="listbox"
              className="absolute left-0 right-0 top-full mt-1 z-50 bg-white border border-[#132B4F] rounded-[4px] shadow-[0_12px_28px_rgba(19,43,79,0.18)] max-h-[62vh] overflow-y-auto divide-y divide-[#E5EDF6]"
            >
              {vacationState.previewPages.map((page, idx) => {
                const isActive = idx === vacationState.activePageIndex;
                return (
                  <button
                    key={page.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => {
                      vacationState.setPreviewTarget(page.target);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-2 text-left text-xs sm:text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-[#E6EEF8] text-[#132B4F] font-bold'
                        : 'text-[#243B5A] hover:bg-[#F4F7FC]'
                    }`}
                  >
                    <span className="leading-snug truncate">{page.label}</span>
                    <span className="flex items-center gap-1.5 shrink-0">
                      {page.meta && (
                        <span className="text-[11px] text-[#64748B] font-medium whitespace-nowrap">
                          {page.meta}
                        </span>
                      )}
                      {isActive && <Check className="w-4 h-4 text-[#132B4F] shrink-0" />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {isDropdownOpen && !isActiveVacation && (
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
                              { id: `g2_s1_${dan}_1`, label: t.g2PartFront(dan) },
                              { id: `g2_s1_${dan}_2`, label: t.g2PartBack(dan) },
                              { id: `g2_s1_${dan}_3`, label: t.g2PartAll(dan) },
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
                                <span className="leading-snug truncate">
                                  {getLocalizedStepTitle(specialStep.id, specialStep.title, lang)}
                                </span>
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
