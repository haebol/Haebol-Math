/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  FileDown,
  ListChecks,
  Printer,
  RefreshCw,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Problem, TargetAnalysis } from '../types/math';
import { generateProblemsByMode } from '../services/generator';
import {
  getGrade2Worksheet,
  Grade2WorksheetData,
} from '../services/multiplicationGrade2';
import { WorksheetHeaderConfig } from '../services/teacherPrefs';
import { ALL_GRADE_TERM_TABS } from '../services/unitCatalog';
import { CustomSelectDropdown } from './CustomSelectDropdown';
import {
  buildVacationCoverToc,
  buildVacationSheetHeader,
  cleanStepTitleForVacation,
  getAllVacationGradeSummaries,
  getDefaultVacationBundleConfig,
  getGradeTermLabelKorean,
  getUnitGroupsForVacationPicker,
  loadSelectedVacationGradeTerm,
  loadVacationBundleConfig,
  resolveVacationBundleItems,
  saveSelectedVacationGradeTerm,
  saveVacationBundleConfig,
  VacationBundleConfig,
  VacationCoverStyleId,
  VacationCoverUnitSummary,
} from '../services/vacationBundle';
import {
  VACATION_COVER_STYLES,
  VacationCoverSheet,
} from './VacationCoverSheet';
import { WorksheetView } from './WorksheetView';
import { AnswerSheetSection, ConsolidatedAnswerSheet } from './ConsolidatedAnswerSheet';
import { UnitPdfProgress } from './CreatorBlogTab';

export interface VacationBundleSheetData {
  stepId: string;
  unitId: number;
  unitShortName: string;
  target: TargetAnalysis;
  problems: Problem[];
  grade2Worksheet?: Grade2WorksheetData;
  customHeaderTitle: string;
  customHeaderRight: string;
  pageNumberLabel: string;
}

export interface VacationBundleExportPayload {
  gradeTerm: string;
  gradeTermLabel: string;
  coverTitle: string;
  coverSubtitle: string;
  coverStyle: VacationCoverStyleId;
  coverGradeLabel: string;
  showCoverNameLine: boolean;
  showCoverJman: boolean;
  coverSchoolName?: string;
  coverStudentGrade?: string;
  coverStudentName?: string;
  includeCover: boolean;
  includeAnswers: boolean;
  tocGroups: VacationCoverUnitSummary[];
  sheets: VacationBundleSheetData[];
}

interface VacationBundleTabProps {
  initialGradeTerm?: string;
  headerConfig: WorksheetHeaderConfig;
  isExportingPdf: boolean;
  pdfProgress: UnitPdfProgress | null;
  onPrintVacationBundle: (payload: VacationBundleExportPayload) => void;
  onExportVacationBundlePdf: (payload: VacationBundleExportPayload) => void;
}

type PreviewTarget =
  | { kind: 'cover' }
  | { kind: 'sheet'; stepId: string }
  | { kind: 'answers' };

function extractGrade2Answers(ws: Grade2WorksheetData): AnswerSheetSection['answers'] {
  const items: AnswerSheetSection['answers'] = [];
  for (const sec of ws.sections) {
    for (const item of sec.items) {
      items.push({ num: item.id, answerStr: String(item.answer) });
    }
  }
  return items;
}

export const VacationBundleTab: React.FC<VacationBundleTabProps> = ({
  initialGradeTerm = '3-2',
  headerConfig,
  isExportingPdf,
  pdfProgress,
  onPrintVacationBundle,
  onExportVacationBundlePdf,
}) => {
  const [selectedGradeTerm, setSelectedGradeTerm] = useState<string>(() =>
    loadSelectedVacationGradeTerm(initialGradeTerm)
  );
  const gradeTerm = selectedGradeTerm;
  const gradeTermLabel = getGradeTermLabelKorean(gradeTerm);
  const defaultConfig = useMemo(() => getDefaultVacationBundleConfig(gradeTerm), [gradeTerm]);

  const [config, setConfig] = useState<VacationBundleConfig>(() =>
    loadVacationBundleConfig(selectedGradeTerm)
  );
  const [problemsMap, setProblemsMap] = useState<Record<string, Problem[]>>({});
  const [grade2Map, setGrade2Map] = useState<Record<string, Grade2WorksheetData>>({});
  const [previewTarget, setPreviewTarget] = useState<PreviewTarget>({ kind: 'cover' });
  const [showAnswersInPreview, setShowAnswersInPreview] = useState<boolean>(false);

  // Left-rail collapsible sections (keeps mobile & PC uncluttered)
  const [pickerOpen, setPickerOpen] = useState<boolean>(true);
  const [coverEditOpen, setCoverEditOpen] = useState<boolean>(true);
  const [expandedRegularUnits, setExpandedRegularUnits] = useState<Record<number, boolean>>({});
  const [showExcludedUnits, setShowExcludedUnits] = useState<boolean>(false);

  const handleSelectGradeTerm = (nextGrade: string) => {
    if (nextGrade === selectedGradeTerm) return;
    saveSelectedVacationGradeTerm(nextGrade);
    const nextConfig = loadVacationBundleConfig(nextGrade);
    setSelectedGradeTerm(nextGrade);
    setConfig(nextConfig);
    setPreviewTarget(nextConfig.includeCover ? { kind: 'cover' } : { kind: 'answers' });
    setExpandedRegularUnits({});
    setShowExcludedUnits(false);
    setShowAnswersInPreview(false);
  };

  // Persist active semester and its customization across refreshes & learner round-trips
  useEffect(() => {
    saveSelectedVacationGradeTerm(gradeTerm);
    saveVacationBundleConfig(gradeTerm, config);
  }, [gradeTerm, config]);

  // All 12 semesters summary badges (live count reflects active semester edits immediately)
  const allGradeSummaries = useMemo(() => {
    const base = getAllVacationGradeSummaries();
    return base.map(item =>
      item.id === gradeTerm
        ? { ...item, savedCount: config.selectedStepIds.length }
        : item
    );
  }, [gradeTerm, config.selectedStepIds.length]);

  const { arithmeticUnits, excludedUnits } = useMemo(
    () => getUnitGroupsForVacationPicker(gradeTerm),
    [gradeTerm]
  );

  const selectedItems = useMemo(
    () => resolveVacationBundleItems(gradeTerm, config.selectedStepIds),
    [gradeTerm, config.selectedStepIds]
  );

  // Lazily generate & cache problems (and Grade 2 multiplication sheets) so preview, print, and PDF match 100%
  useEffect(() => {
    setProblemsMap(prev => {
      let changed = false;
      const next = { ...prev };
      for (const item of selectedItems) {
        if (!item.step.id.startsWith('g2_') && !next[item.step.id]) {
          next[item.step.id] = generateProblemsByMode(item.step, 'cumulative');
          changed = true;
        }
      }
      return changed ? next : prev;
    });

    setGrade2Map(prev => {
      let changed = false;
      const next = { ...prev };
      for (const item of selectedItems) {
        if (item.step.id.startsWith('g2_') && !next[item.step.id]) {
          next[item.step.id] = getGrade2Worksheet(item.step.id);
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [selectedItems]);

  const selectedIdSet = useMemo(
    () => new Set(config.selectedStepIds),
    [config.selectedStepIds]
  );

  const tocGroups = useMemo(() => buildVacationCoverToc(selectedItems), [selectedItems]);

  // Build ordered previewable page list (Cover -> 1..N sheets -> Consolidated Answers)
  const previewPages = useMemo(() => {
    const pages: Array<{
      id: string;
      target: PreviewTarget;
      label: string;
      shortLabel: string;
    }> = [];

    if (config.includeCover) {
      pages.push({
        id: 'cover',
        target: { kind: 'cover' },
        label: '표지 · 방학 총복습',
        shortLabel: '표지',
      });
    }

    selectedItems.forEach((item, idx) => {
      const cleanTitle = cleanStepTitleForVacation(item.step.shortLabel || item.step.title);
      pages.push({
        id: `sheet:${item.step.id}`,
        target: { kind: 'sheet', stepId: item.step.id },
        label: `${idx + 1}쪽 · ${item.unitShortName} · ${cleanTitle}`,
        shortLabel: `${idx + 1}쪽`,
      });
    });

    if (config.includeAnswers && selectedItems.length > 0) {
      pages.push({
        id: 'answers',
        target: { kind: 'answers' },
        label: '통합 정답지',
        shortLabel: '정답지',
      });
    }

    return pages;
  }, [config.includeCover, config.includeAnswers, selectedItems]);

  // Resolve current preview index safely when items are toggled on/off
  const activePageIndex = useMemo(() => {
    const idx = previewPages.findIndex(p => {
      if (p.target.kind !== previewTarget.kind) return false;
      if (p.target.kind === 'sheet' && previewTarget.kind === 'sheet') {
        return p.target.stepId === previewTarget.stepId;
      }
      return true;
    });
    return idx >= 0 ? idx : 0;
  }, [previewPages, previewTarget]);

  const activePage = previewPages[activePageIndex] || null;

  const isCustomized = useMemo(() => {
    if (
      config.coverTitle !== defaultConfig.coverTitle ||
      config.coverSubtitle !== defaultConfig.coverSubtitle ||
      config.includeCover !== defaultConfig.includeCover ||
      config.includeAnswers !== defaultConfig.includeAnswers ||
      config.selectedStepIds.length !== defaultConfig.selectedStepIds.length
    ) {
      return true;
    }
    return config.selectedStepIds.some((id, i) => id !== defaultConfig.selectedStepIds[i]);
  }, [config, defaultConfig]);

  const toggleStep = (stepId: string) => {
    setConfig(prev => {
      const exists = prev.selectedStepIds.includes(stepId);
      if (exists) {
        return {
          ...prev,
          selectedStepIds: prev.selectedStepIds.filter(id => id !== stepId),
        };
      }
      // Insert in natural curriculum order relative to existing steps
      const allOrder = [...arithmeticUnits, ...excludedUnits].flatMap(u =>
        u.steps.map(s => s.id)
      );
      const nextIds = [...prev.selectedStepIds, stepId].sort(
        (a, b) => allOrder.indexOf(a) - allOrder.indexOf(b)
      );
      return { ...prev, selectedStepIds: nextIds };
    });
  };

  const removeStep = (stepId: string) => {
    setConfig(prev => ({
      ...prev,
      selectedStepIds: prev.selectedStepIds.filter(id => id !== stepId),
    }));
  };

  const moveStep = (index: number, delta: -1 | 1) => {
    const targetIndex = index + delta;
    if (targetIndex < 0 || targetIndex >= config.selectedStepIds.length) return;
    setConfig(prev => {
      const next = [...prev.selectedStepIds];
      const [moved] = next.splice(index, 1);
      next.splice(targetIndex, 0, moved);
      return { ...prev, selectedStepIds: next };
    });
  };

  const handleResetDefaults = () => {
    setConfig(defaultConfig);
    setPreviewTarget({ kind: 'cover' });
  };

  const handleRegenerateSingle = (step: TargetAnalysis) => {
    if (step.id.startsWith('g2_')) {
      setGrade2Map(prev => ({
        ...prev,
        [step.id]: getGrade2Worksheet(step.id),
      }));
      return;
    }
    setProblemsMap(prev => ({
      ...prev,
      [step.id]: generateProblemsByMode(step, 'cumulative'),
    }));
  };

  const handleRegenerateAll = () => {
    const nextProblems: Record<string, Problem[]> = { ...problemsMap };
    const nextG2: Record<string, Grade2WorksheetData> = { ...grade2Map };
    for (const item of selectedItems) {
      if (item.step.id.startsWith('g2_')) {
        nextG2[item.step.id] = getGrade2Worksheet(item.step.id);
      } else {
        nextProblems[item.step.id] = generateProblemsByMode(item.step, 'cumulative');
      }
    }
    setProblemsMap(nextProblems);
    setGrade2Map(nextG2);
  };

  // Build resolved sheets & consolidated answer sections using the exact live cache
  const resolvedBundleSheets = useMemo<VacationBundleSheetData[]>(() => {
    const total = selectedItems.length;
    return selectedItems.map((item, idx) => {
      const headerMeta = buildVacationSheetHeader(
        gradeTerm,
        item.unitShortName,
        item.step,
        idx,
        total
      );
      const isG2 = item.step.id.startsWith('g2_');
      const g2Data = isG2
        ? grade2Map[item.step.id] || getGrade2Worksheet(item.step.id)
        : undefined;
      const probs = isG2
        ? []
        : problemsMap[item.step.id] || generateProblemsByMode(item.step, 'cumulative');
      return {
        stepId: item.step.id,
        unitId: item.unitId,
        unitShortName: item.unitShortName,
        target: item.step,
        problems: probs,
        grade2Worksheet: g2Data,
        customHeaderTitle: headerMeta.customHeaderTitle,
        customHeaderRight: headerMeta.customHeaderRight,
        pageNumberLabel: headerMeta.pageNumberLabel,
      };
    });
  }, [selectedItems, problemsMap, grade2Map, gradeTerm]);

  const consolidatedAnswerSections = useMemo<AnswerSheetSection[]>(() => {
    return resolvedBundleSheets.map((sheet, idx) => ({
      label: `DAY ${String(idx + 1).padStart(2, '0')} · ${cleanStepTitleForVacation(
        sheet.target.shortLabel || sheet.target.title
      )}`,
      subLabel: `${sheet.unitShortName} (${idx + 1}쪽)`,
      pageLabel: `${idx + 1}쪽`,
      answers: sheet.grade2Worksheet
        ? extractGrade2Answers(sheet.grade2Worksheet)
        : sheet.problems.map(p => ({ num: p.id, answerStr: p.answerStr })),
    }));
  }, [resolvedBundleSheets]);

  const buildPayload = (): VacationBundleExportPayload => ({
    gradeTerm,
    gradeTermLabel,
    coverTitle: config.coverTitle.trim() || defaultConfig.coverTitle,
    coverSubtitle: '',
    coverStyle: config.coverStyle,
    coverGradeLabel: config.coverGradeLabel.trim(),
    showCoverNameLine: config.showCoverNameLine,
    showCoverJman: config.showCoverJman,
    includeCover: config.includeCover,
    includeAnswers: config.includeAnswers,
    tocGroups,
    sheets: resolvedBundleSheets,
  });

  const canExport = config.includeCover || resolvedBundleSheets.length > 0;
  const totalOutputPages =
    (config.includeCover ? 1 : 0) +
    resolvedBundleSheets.length +
    (config.includeAnswers && resolvedBundleSheets.length > 0 ? 1 : 0);

  const activeStepId =
    activePage?.target.kind === 'sheet' ? activePage.target.stepId : null;
  const activeSheetData = activeStepId
    ? resolvedBundleSheets.find(s => s.stepId === activeStepId) || null
    : null;

  const excludedLabelStr =
    excludedUnits.length > 0
      ? `${excludedUnits
          .map(u => u.shortName.replace(/^\d+\.\s*/, ''))
          .join('·')} 제외, `
      : '전 연산·측정 단원 ';

  const exampleRuleNote =
    gradeTerm === '3-2'
      ? '모든 장 1번(가분수↔대분수 1·2번, 분수만큼 4번) 빨간 예시풀이·풀이팁 자동 포함'
      : '모든 장 1번 빨간 예시풀이·풀이팁 자동 포함';

  return (
    <div className="space-y-3.5 text-[#102340]">
      {/* 12-Semester Selector Strip (1-1 through 6-2) */}
      <section className="bg-white border border-[#D0DCEB] rounded-[6px] p-3">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-extrabold text-[#132B4F]">
            학년·학기별 방학 문제집 선택 (초등 1~6학년 전 12학기)
          </span>
          <span className="text-[11px] font-semibold text-[#5A708D] hidden sm:inline">
            학기마다 구성·표지 설정이 개별 저장됩니다
          </span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-6 xl:grid-cols-12 gap-1.5">
          {ALL_GRADE_TERM_TABS.map(tab => {
            const summary = allGradeSummaries.find(s => s.id === tab.id);
            const isSelected = tab.id === gradeTerm;
            const count = summary ? summary.savedCount : 0;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectGradeTerm(tab.id)}
                className={`px-2 py-1.5 rounded-[5px] border text-center transition-colors cursor-pointer flex flex-col items-center justify-center leading-tight ${
                  isSelected
                    ? 'bg-[#132B4F] border-[#132B4F] text-white'
                    : 'bg-[#F8FAFD] border-[#D4DFEE] text-[#243B5A] hover:bg-[#EAF1FB] hover:border-[#9EB5D4]'
                }`}
              >
                <span className="text-xs font-extrabold tabular-nums">{tab.id}</span>
                <span
                  className={`text-[10px] font-semibold tabular-nums mt-0.5 ${
                    isSelected ? 'text-[#FCD34D]' : 'text-[#5A708D]'
                  }`}
                >
                  {count}장
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Top Action Summary Bar */}
      <section className="bg-white border border-[#D0DCEB] rounded-[6px] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <h2 className="text-[15px] sm:text-base font-extrabold text-[#102340]">
              {gradeTermLabel} 방학 연산 총복습 묶음
            </h2>
            <span className="text-xs font-semibold text-[#5A708D] tabular-nums">
              학습지 {resolvedBundleSheets.length}장
              {config.includeCover ? ' · 표지 포함' : ''}
              {config.includeAnswers && resolvedBundleSheets.length > 0 ? ' · 정답지 포함' : ''}
              {' '}· 총 {totalOutputPages}쪽
            </span>
          </div>
          <p className="text-xs text-[#5A708D]">
            기본값: {excludedLabelStr}중종합 {defaultConfig.selectedStepIds.length}장 자동 묶음 ·{' '}
            {exampleRuleNote}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {isCustomized && (
            <button
              type="button"
              onClick={handleResetDefaults}
              className="h-10 px-3 rounded-[5px] border border-[#CBD8EA] bg-white hover:bg-[#F4F7FC] text-xs font-semibold text-[#3E5573] inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>기본 구성 복원 ({defaultConfig.selectedStepIds.length}장)</span>
            </button>
          )}

          <button
            type="button"
            disabled={!canExport}
            onClick={() => onPrintVacationBundle(buildPayload())}
            className="h-10 px-4 rounded-[5px] bg-[#132B4F] hover:bg-[#0E213D] text-white text-xs sm:text-[13px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap disabled:opacity-50"
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span>묶음 바로 인쇄</span>
          </button>

          <button
            type="button"
            disabled={!canExport || isExportingPdf}
            onClick={() => onExportVacationBundlePdf(buildPayload())}
            className="h-10 px-4 rounded-[5px] border border-[#132B4F] bg-white hover:bg-[#EDF3FB] text-[#132B4F] text-xs sm:text-[13px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap disabled:opacity-50"
          >
            <FileDown className="w-4 h-4 shrink-0" />
            <span>
              {isExportingPdf && pdfProgress
                ? `PDF 생성 중 (${pdfProgress.current}/${pdfProgress.total})`
                : isExportingPdf
                ? 'PDF 준비 중...'
                : 'PDF로 저장'}
            </span>
          </button>
        </div>
      </section>

      {/* Main 2-Column Studio: Left Builder/Picker + Right Live A4 Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-[390px_1fr] xl:grid-cols-[410px_1fr] gap-4 items-start">
        {/* LEFT RAIL: Order List + Add/Remove Checklist + Cover Settings */}
        <div className="space-y-3.5">
          {/* 1. Current Bundle Page Order (Click any item to preview immediately) */}
          <section className="bg-white border border-[#D0DCEB] rounded-[6px] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#E2EAF4] flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#132B4F]" />
                <h3 className="text-xs sm:text-[13px] font-extrabold text-[#102340]">
                  현재 묶음 구성 (클릭해 미리보기)
                </h3>
              </div>
              <span className="text-[11px] font-bold text-[#1D4ED8] tabular-nums">
                {totalOutputPages}쪽
              </span>
            </div>

            {/* Cover & Answer toggles */}
            <div className="px-4 py-2.5 bg-[#F8FAFD] border-b border-[#E2EAF4] flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#243B5A] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={config.includeCover}
                  onChange={e =>
                    setConfig(prev => ({ ...prev, includeCover: e.target.checked }))
                  }
                  className="w-4 h-4 rounded border-[#9EB5D4] text-[#132B4F] cursor-pointer"
                />
                <span>표지 포함</span>
              </label>

              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#243B5A] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={config.includeAnswers}
                  onChange={e =>
                    setConfig(prev => ({ ...prev, includeAnswers: e.target.checked }))
                  }
                  className="w-4 h-4 rounded border-[#9EB5D4] text-[#132B4F] cursor-pointer"
                />
                <span>통합 정답지 포함</span>
              </label>
            </div>

            {/* Ordered Page List */}
            <div className="divide-y divide-[#EEF3FA] max-h-[340px] overflow-y-auto">
              {config.includeCover && (
                <button
                  type="button"
                  onClick={() => setPreviewTarget({ kind: 'cover' })}
                  className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    activePage?.target.kind === 'cover'
                      ? 'bg-[#EAF1FB] text-[#132B4F] font-bold'
                      : 'hover:bg-[#F8FAFD] text-[#243B5A]'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[11px] font-extrabold text-[#B45309] w-9 shrink-0">
                      표지
                    </span>
                    <span className="text-xs truncate">{config.coverTitle}</span>
                  </div>
                  <span className="text-[11px] text-[#64748B] shrink-0">미리보기</span>
                </button>
              )}

              {selectedItems.length === 0 ? (
                <div className="px-4 py-6 text-center text-xs text-[#64748B]">
                  선택된 학습지가 없습니다. 아래 목록에서 학습지를 체크해 추가해 주세요.
                </div>
              ) : (
                selectedItems.map((item, idx) => {
                  const isActive =
                    activePage?.target.kind === 'sheet' &&
                    activePage.target.stepId === item.step.id;
                  const cleanTitle = cleanStepTitleForVacation(
                    item.step.shortLabel || item.step.title
                  );
                  return (
                    <div
                      key={item.step.id}
                      className={`px-3 py-2 flex items-center justify-between gap-1.5 transition-colors ${
                        isActive ? 'bg-[#EAF1FB]' : 'hover:bg-[#F8FAFD]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewTarget({ kind: 'sheet', stepId: item.step.id })
                        }
                        className="flex-1 min-w-0 text-left flex items-center gap-2 cursor-pointer py-0.5"
                      >
                        <span className="text-[11px] font-extrabold text-[#132B4F] w-9 shrink-0 tabular-nums">
                          {idx + 1}쪽
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`text-xs truncate ${
                              isActive
                                ? 'font-bold text-[#132B4F]'
                                : 'font-semibold text-[#102340]'
                            }`}
                          >
                            {cleanTitle}
                          </div>
                          <div className="text-[11px] text-[#64748B] truncate">
                            {item.unitShortName}
                          </div>
                        </div>
                      </button>

                      <div className="flex items-center gap-0.5 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveStep(idx, -1)}
                          aria-label="위로 이동"
                          title="위로 이동"
                          className="w-7 h-7 rounded-[4px] hover:bg-white text-[#475569] disabled:opacity-30 flex items-center justify-center cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === selectedItems.length - 1}
                          onClick={() => moveStep(idx, 1)}
                          aria-label="아래로 이동"
                          title="아래로 이동"
                          className="w-7 h-7 rounded-[4px] hover:bg-white text-[#475569] disabled:opacity-30 flex items-center justify-center cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeStep(item.step.id)}
                          aria-label="묶음에서 빼기"
                          title="묶음에서 빼기"
                          className="w-7 h-7 rounded-[4px] hover:bg-rose-50 text-[#64748B] hover:text-rose-600 flex items-center justify-center cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}

              {config.includeAnswers && selectedItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => setPreviewTarget({ kind: 'answers' })}
                  className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    activePage?.target.kind === 'answers'
                      ? 'bg-[#EAF1FB] text-[#132B4F] font-bold'
                      : 'hover:bg-[#F8FAFD] text-[#243B5A]'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[11px] font-extrabold text-[#1D4ED8] w-9 shrink-0">
                      정답
                    </span>
                    <span className="text-xs truncate">
                      통합 정답지 ({selectedItems.length}장 전체)
                    </span>
                  </div>
                  <span className="text-[11px] text-[#64748B] shrink-0">미리보기</span>
                </button>
              )}
            </div>
          </section>

          {/* 2. Worksheet Picker: Add or Remove Any Step in Active Semester */}
          <section className="bg-white border border-[#D0DCEB] rounded-[6px] overflow-hidden">
            <button
              type="button"
              onClick={() => setPickerOpen(prev => !prev)}
              className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#F8FAFD] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-1.5">
                <ListChecks className="w-4 h-4 text-[#132B4F]" />
                <span className="text-xs sm:text-[13px] font-extrabold text-[#102340]">
                  학습지 넣기 · 빼기 (단원별 선택)
                </span>
              </div>
              {pickerOpen ? (
                <ChevronUp className="w-4 h-4 text-[#64748B]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#64748B]" />
              )}
            </button>

            {pickerOpen && (
              <div className="border-t border-[#E2EAF4] divide-y divide-[#EEF3FA] max-h-[480px] overflow-y-auto">
                {arithmeticUnits.map(unit => {
                  const compSteps = unit.steps.filter(s => s.title.includes('[종합]'));
                  const lastCompId =
                    compSteps.length > 1 ? compSteps[compSteps.length - 1].id : '';
                  const featuredSteps = unit.steps.filter(
                    s => s.title.includes('[종합]') || s.title.includes('[특화]')
                  );
                  const regularSteps = unit.steps.filter(
                    s => !s.title.includes('[종합]') && !s.title.includes('[특화]')
                  );
                  const showRegular = Boolean(expandedRegularUnits[unit.id]);
                  const selectedCountInUnit = unit.steps.filter(s =>
                    selectedIdSet.has(s.id)
                  ).length;

                  return (
                    <div key={unit.id} className="p-3.5 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#132B4F]">
                          {unit.shortName}
                        </span>
                        <span className="text-[11px] font-semibold text-[#5A708D] tabular-nums">
                          {selectedCountInUnit}장 선택
                        </span>
                      </div>

                      <div className="space-y-1">
                        {featuredSteps.map(step => {
                          const checked = selectedIdSet.has(step.id);
                          const isFinalUnitComp = Boolean(lastCompId) && step.id === lastCompId;
                          return (
                            <label
                              key={step.id}
                              className={`flex items-start gap-2 px-2 py-1.5 rounded-[4px] cursor-pointer transition-colors ${
                                checked ? 'bg-[#F0F5FC]' : 'hover:bg-[#F8FAFD]'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleStep(step.id)}
                                className="mt-0.5 w-4 h-4 rounded border-[#9EB5D4] text-[#132B4F] shrink-0 cursor-pointer"
                              />
                              <span className="text-xs text-[#102340] leading-snug flex-1 min-w-0">
                                <span className={checked ? 'font-bold' : 'font-medium'}>
                                  {step.shortLabel || step.title}
                                </span>
                                {isFinalUnitComp && (
                                  <span className="ml-1.5 text-[11px] text-[#64748B]">
                                    (기본 제외 · 단원 최종)
                                  </span>
                                )}
                              </span>
                            </label>
                          );
                        })}
                      </div>

                      {regularSteps.length > 0 && (
                        <div>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedRegularUnits(prev => ({
                                ...prev,
                                [unit.id]: !prev[unit.id],
                              }))
                            }
                            className="text-[11.5px] font-semibold text-[#1D4ED8] hover:underline inline-flex items-center gap-1 cursor-pointer pt-0.5"
                          >
                            {showRegular ? (
                              <>
                                <ChevronUp className="w-3.5 h-3.5" />
                                <span>일반 차시 접기</span>
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-3.5 h-3.5" />
                                <span>일반 차시 {regularSteps.length}개 더 보기</span>
                              </>
                            )}
                          </button>

                          {showRegular && (
                            <div className="mt-1.5 space-y-1 pl-1 border-t border-dashed border-[#E2EAF4] pt-1.5">
                              {regularSteps.map((step, rIdx) => {
                                const checked = selectedIdSet.has(step.id);
                                return (
                                  <label
                                    key={step.id}
                                    className={`flex items-start gap-2 px-2 py-1 rounded-[4px] cursor-pointer transition-colors ${
                                      checked ? 'bg-[#F0F5FC]' : 'hover:bg-[#F8FAFD]'
                                    }`}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => toggleStep(step.id)}
                                      className="mt-0.5 w-4 h-4 rounded border-[#9EB5D4] text-[#132B4F] shrink-0 cursor-pointer"
                                    />
                                    <span className="text-xs text-[#3E5573] leading-snug">
                                      {rIdx + 1}차시 · {step.shortLabel || step.title}
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Excluded non-arithmetic units (collapsed by default, still addable if desired) */}
                {excludedUnits.length > 0 && (
                  <div className="p-3.5 bg-[#FAFBFD]">
                    <button
                      type="button"
                      onClick={() => setShowExcludedUnits(prev => !prev)}
                      className="w-full flex items-center justify-between text-left text-xs font-semibold text-[#64748B] hover:text-[#132B4F] cursor-pointer"
                    >
                      <span>
                        비연산 제외 단원 ({excludedUnits.map(u => u.shortName).join(' · ')})
                      </span>
                      {showExcludedUnits ? (
                        <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                      )}
                    </button>

                    {showExcludedUnits && (
                      <div className="mt-2.5 space-y-3">
                        {excludedUnits.map(unit => (
                          <div key={unit.id} className="space-y-1">
                            <div className="text-[11.5px] font-bold text-[#475569]">
                              {unit.shortName}
                            </div>
                            {unit.steps.map(step => {
                              const checked = selectedIdSet.has(step.id);
                              return (
                                <label
                                  key={step.id}
                                  className="flex items-start gap-2 px-2 py-1 rounded-[4px] hover:bg-white cursor-pointer"
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleStep(step.id)}
                                    className="mt-0.5 w-4 h-4 rounded border-[#9EB5D4] text-[#132B4F] shrink-0 cursor-pointer"
                                  />
                                  <span className="text-xs text-[#475569] leading-snug">
                                    {step.shortLabel || step.title}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </section>

          {/* 3. Cover Customizer (4 Seasonal/Grade Styles + Grade Label + Title + Name Line) */}
          <section className="bg-white border border-[#D0DCEB] rounded-[6px] overflow-hidden">
            <button
              type="button"
              onClick={() => setCoverEditOpen(prev => !prev)}
              className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#F8FAFD] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-1.5">
                <SlidersHorizontal className="w-4 h-4 text-[#132B4F]" />
                <span className="text-xs sm:text-[13px] font-extrabold text-[#102340]">
                  표지 커스텀 (스타일·학년·제목)
                </span>
              </div>
              {coverEditOpen ? (
                <ChevronUp className="w-4 h-4 text-[#64748B]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#64748B]" />
              )}
            </button>

            {coverEditOpen && (
              <div className="p-4 border-t border-[#E2EAF4] space-y-4">
                {/* 4 Cover Style Picker (Winter/Summer x Upper/Lower) */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11.5px] font-extrabold text-[#132B4F]">
                      표지 스타일 선택 (4종)
                    </span>
                    <span className="text-[10.5px] font-medium text-[#64748B]">
                      겨울·여름 / 저·고학년
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {VACATION_COVER_STYLES.map(style => {
                      const isActive = config.coverStyle === style.id;
                      return (
                        <button
                          key={style.id}
                          type="button"
                          onClick={() => {
                            setConfig(prev => ({
                              ...prev,
                              includeCover: true,
                              coverStyle: style.id,
                            }));
                            setPreviewTarget({ kind: 'cover' });
                          }}
                          className={`group text-left rounded-[6px] border p-1.5 transition-all cursor-pointer ${
                            isActive
                              ? 'border-[#132B4F] ring-2 ring-[#132B4F]/15 bg-[#F4F8FE]'
                              : 'border-[#D0DCEB] bg-white hover:border-[#94A3B8]'
                          }`}
                        >
                          <div
                            className="w-full aspect-[3/4] rounded-[4px] overflow-hidden relative mb-1.5 border border-[#E2E8F0]"
                            style={{ backgroundImage: style.fallbackGradient }}
                          >
                            <img
                              src={style.imageUrl}
                              alt={style.name}
                              referrerPolicy="no-referrer"
                              draggable={false}
                              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                            />
                          </div>
                          <div className="px-0.5">
                            <div className="text-[11px] font-extrabold text-[#102340] leading-tight truncate">
                              {style.name}
                            </div>
                            <div className="text-[10px] font-medium text-[#64748B] leading-tight mt-0.5 truncate">
                              {style.shortDesc}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selectable Grade Label */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="vacation-cover-grade"
                      className="text-[11.5px] font-extrabold text-[#132B4F]"
                    >
                      표지 학년 선택
                    </label>
                    <span className="text-[10.5px] font-medium text-[#64748B]">
                      표시 안 함 또는 직접 입력 가능
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {[
                      { label: '표시 안 함', value: '' },
                      { label: gradeTermLabel, value: gradeTermLabel },
                      { label: '1학년', value: '1학년' },
                      { label: '2학년', value: '2학년' },
                      { label: '3학년', value: '3학년' },
                      { label: '4학년', value: '4학년' },
                      { label: '5학년', value: '5학년' },
                      { label: '6학년', value: '6학년' },
                      { label: '1·2학년', value: '1·2학년' },
                      { label: '3·4학년', value: '3·4학년' },
                      { label: '5·6학년', value: '5·6학년' },
                    ].map(opt => {
                      const active = config.coverGradeLabel.trim() === opt.value;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => {
                            setConfig(prev => ({
                              ...prev,
                              includeCover: true,
                              coverGradeLabel: opt.value,
                            }));
                            setPreviewTarget({ kind: 'cover' });
                          }}
                          className={`h-7 px-2 rounded-[4px] border text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#132B4F] border-[#132B4F] text-white'
                              : 'bg-white border-[#CBD8EA] text-[#3E5573] hover:bg-[#F4F8FE]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    id="vacation-cover-grade"
                    type="text"
                    value={config.coverGradeLabel}
                    onChange={e => {
                      setConfig(prev => ({
                        ...prev,
                        coverGradeLabel: e.target.value,
                      }));
                      setPreviewTarget({ kind: 'cover' });
                    }}
                    placeholder="예: 3학년, 3학년 2학기 (비우면 숨김)"
                    className="w-full h-8 px-2.5 rounded-[5px] border border-[#B8C9DF] bg-white text-xs font-semibold text-[#102340] focus:border-[#132B4F] focus:outline-none"
                  />
                </div>

                {/* Cover Main Title */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label
                      htmlFor="vacation-cover-title"
                      className="text-[11.5px] font-extrabold text-[#132B4F]"
                    >
                      표지 큰 제목
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setConfig(prev => ({
                          ...prev,
                          coverTitle: '해볼, 방학 연산',
                        }))
                      }
                      className="text-[10.5px] font-semibold text-[#2563EB] hover:underline cursor-pointer"
                    >
                      기본 제목으로
                    </button>
                  </div>
                  <input
                    id="vacation-cover-title"
                    type="text"
                    value={config.coverTitle}
                    onChange={e => {
                      setConfig(prev => ({ ...prev, coverTitle: e.target.value }));
                      setPreviewTarget({ kind: 'cover' });
                    }}
                    placeholder="해볼, 방학 연산"
                    className="w-full h-9 px-2.5 rounded-[5px] border border-[#B8C9DF] bg-white text-xs font-bold text-[#102340] focus:border-[#132B4F] focus:outline-none"
                  />
                </div>

                {/* Student Name Line & J-man Toggles */}
                <div className="flex flex-col gap-2 pt-0.5">
                  <label className="inline-flex items-center gap-2 text-xs font-bold text-[#1E3F70] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={config.showCoverNameLine}
                      onChange={e => {
                        setConfig(prev => ({
                          ...prev,
                          showCoverNameLine: e.target.checked,
                        }));
                        setPreviewTarget({ kind: 'cover' });
                      }}
                      className="w-4 h-4 accent-[#132B4F] rounded cursor-pointer"
                    />
                    <span>하단 학교·학년·이름란 표시</span>
                  </label>

                  <label className="inline-flex items-center gap-2 text-xs font-bold text-[#1E3F70] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={config.showCoverNameLine && config.showCoverJman}
                      onChange={e => {
                        const checked = e.target.checked;
                        setConfig(prev => ({
                          ...prev,
                          showCoverNameLine: checked ? true : prev.showCoverNameLine,
                          showCoverJman: checked,
                        }));
                        setPreviewTarget({ kind: 'cover' });
                      }}
                      className="w-4 h-4 accent-[#132B4F] rounded cursor-pointer"
                    />
                    <span>이름란 오른쪽 제이맨 캐릭터 표시</span>
                  </label>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* RIGHT STAGE: Interactive Live A4 Page Preview */}
        <div className="space-y-3 min-w-0">
          {/* Preview Navigation & Regeneration Toolbar */}
          <section className="bg-white border border-[#D0DCEB] rounded-[6px] p-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-1 min-w-[220px]">
              <button
                type="button"
                disabled={activePageIndex <= 0}
                onClick={() => {
                  const prev = previewPages[activePageIndex - 1];
                  if (prev) setPreviewTarget(prev.target);
                }}
                aria-label="이전 페이지"
                className="w-9 h-9 rounded-[5px] border border-[#B8C9DF] bg-white hover:bg-[#EDF3FB] text-[#132B4F] flex items-center justify-center shrink-0 disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <CustomSelectDropdown
                value={activePage?.id || ''}
                onChange={val => {
                  const matched = previewPages.find(p => p.id === val);
                  if (matched) setPreviewTarget(matched.target);
                }}
                ariaLabel="미리보기 페이지 선택"
                className="flex-1 min-w-0"
                triggerClassName="h-9 px-2.5 text-xs sm:text-[13px] font-bold text-[#102340]"
                options={previewPages.map((p, idx) => ({
                  value: p.id,
                  label: `[${idx + 1}/${previewPages.length}] ${p.label}`,
                }))}
              />

              <button
                type="button"
                disabled={activePageIndex >= previewPages.length - 1}
                onClick={() => {
                  const next = previewPages[activePageIndex + 1];
                  if (next) setPreviewTarget(next.target);
                }}
                aria-label="다음 페이지"
                className="w-9 h-9 rounded-[5px] border border-[#B8C9DF] bg-white hover:bg-[#EDF3FB] text-[#132B4F] flex items-center justify-center shrink-0 disabled:opacity-35 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {activeSheetData && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowAnswersInPreview(prev => !prev)}
                    className={`h-9 px-3 rounded-[5px] border text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                      showAnswersInPreview
                        ? 'bg-[#E11D48] border-[#BE123C] text-white'
                        : 'bg-white border-[#CBD8EA] text-[#1E3F70] hover:bg-[#EFF6FF]'
                    }`}
                  >
                    {showAnswersInPreview ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5 text-[#2563EB]" />
                    )}
                    <span>{showAnswersInPreview ? '정답 숨김' : '정답 보기'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRegenerateSingle(activeSheetData.target)}
                    className="h-9 px-3 rounded-[5px] border border-[#BFDBFE] bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>이 쪽 새 문제</span>
                  </button>
                </>
              )}

              {resolvedBundleSheets.length > 0 && (
                <button
                  type="button"
                  onClick={handleRegenerateAll}
                  className="h-9 px-3 rounded-[5px] border border-[#CBD8EA] bg-white hover:bg-[#F4F7FC] text-[#3E5573] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>전체 새 문제</span>
                </button>
              )}
            </div>
          </section>

          {/* Actual Crisp A4 Preview Canvas */}
          {!activePage ? (
            <div className="bg-white border border-[#D0DCEB] rounded-[6px] py-16 text-center text-sm text-[#64748B]">
              미리볼 페이지가 없습니다. 왼쪽에서 표지 또는 학습지를 선택해 주세요.
            </div>
          ) : activePage.target.kind === 'cover' ? (
            <VacationCoverSheet
              gradeTerm={gradeTerm}
              gradeTermLabel={gradeTermLabel}
              title={config.coverTitle.trim() || defaultConfig.coverTitle}
              coverStyle={config.coverStyle}
              gradeLabel={config.coverGradeLabel}
              showNameLine={config.showCoverNameLine}
              showJman={config.showCoverJman}
              tocGroups={tocGroups}
              totalWorksheetPages={resolvedBundleSheets.length}
              isPrintStaging={false}
            />
          ) : activePage.target.kind === 'answers' ? (
            <ConsolidatedAnswerSheet
              title={config.coverTitle.trim() || defaultConfig.coverTitle}
              sections={consolidatedAnswerSections}
              headerConfig={headerConfig}
              defaultBrandLabel="해볼수학 방학 총복습"
              variant="vacation_compact"
              isScreenPreview={true}
            />
          ) : activeSheetData ? (
            <WorksheetView
              problems={activeSheetData.problems}
              target={activeSheetData.target}
              showAllAnswers={showAnswersInPreview}
              showFirstTargetExample={true}
              forcedExampleProblemId={1}
              setShowAllAnswers={setShowAnswersInPreview}
              includeTeacherAnswerPrint={false}
              setIncludeTeacherAnswerPrint={() => {}}
              onRegenerate={() => handleRegenerateSingle(activeSheetData.target)}
              onPrint={() => onPrintVacationBundle(buildPayload())}
              onDownloadPdf={() => onExportVacationBundlePdf(buildPayload())}
              isExportingPdf={isExportingPdf}
              worksheetMode="cumulative"
              headerConfig={headerConfig}
              pregeneratedGrade2Worksheet={activeSheetData.grade2Worksheet}
              customHeaderTitle={activeSheetData.customHeaderTitle}
              customHeaderRight={activeSheetData.customHeaderRight}
              pageNumberLabel={activeSheetData.pageNumberLabel}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
};
