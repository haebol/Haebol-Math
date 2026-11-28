/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useMemo } from 'react';
import { TargetAnalysis, Problem } from './types/math';
import { UNIT4_STEPS } from './services/unit4Fraction';
import {
  getGrade2Worksheet,
  Grade2WorksheetData,
} from './services/multiplicationGrade2';
import { UNIT1_3_1_STEPS } from './services/unit1AdditionSubtraction';
import { UNIT_1_1_3_STEPS } from './services/unit1_1_3_AdditionSubtraction';
import { UNIT_1_2_2_STEPS } from './services/unit1_2_2_AdditionSubtraction';
import { UNIT_2_1_3_STEPS } from './services/unit2_1_3_AdditionSubtraction';
import { UNIT1_4_2_STEPS } from './services/unit1FractionAddSub4_2';
import { UNIT_5_1_2_STEPS } from './services/unit2_5_1_DivisorsMultiples';
import { UNIT_5_2_2_STEPS } from './services/unit2_5_2_FractionMul';
import { UNIT_6_1_1_STEPS } from './services/unit1_6_1_FractionDivNat';
import { UNIT_6_2_1_STEPS } from './services/unit1_6_2_FractionDivFrac';
import {
  generateProblemsByMode,
  WorksheetMode,
} from './services/generator';
import {
  triggerMultiPagePrint,
  PrintablePagePayload,
} from './services/printService';
import { getUnitConceptSheet, UnitConceptSheetConfig } from './services/conceptSheets';
import { exportElementToPdf, exportMultipleElementsToPdf } from './services/pdfService';
import {
  findStepByGradeAndId,
  findUnitForTarget,
  getGrade2StepsForMode,
  GRADE_TERM_TABS,
  QuickUnitConfig,
} from './services/unitCatalog';
import {
  AdminCatalogConfig,
  applyStepOrder,
  applyUnitOrder,
  getPublicUnitsForGrade,
  isPublicGradeTermOpen,
  isPublicUnitOpen,
  loadAdminConfig,
  makeUnitKey,
  saveAdminConfig,
} from './services/adminConfig';
import {
  getRecentUniqueSteps,
  loadHeaderConfig,
  loadPrintHistory,
  RecentPrintEntry,
  recordPrintHistory,
  WorksheetHeaderConfig,
} from './services/teacherPrefs';
import { Header } from './components/Header';
import { GoalSelector } from './components/GoalSelector';
import { HaebolFamilyFooter } from './components/HaebolFamilyFooter';
import { useI18n } from './services/i18n';
import { WorksheetView } from './components/WorksheetView';
import { ConceptSheetView } from './components/ConceptSheetView';
import { PrintOptionsModal, PrintJobOptions } from './components/PrintOptionsModal';
import { CreatorAdminModal, PdfExportVariant } from './components/CreatorAdminModal';
import { UnitPdfProgress } from './components/CreatorBlogTab';
import {
  AnswerSheetSection,
  ConsolidatedAnswerSheet,
} from './components/ConsolidatedAnswerSheet';

interface StagedWorksheetEntry {
  key: string;
  target: TargetAnalysis;
  problems: Problem[];
  grade2Worksheet?: Grade2WorksheetData;
  showAllAnswers: boolean;
  showFirstTargetExample?: boolean;
  includeTeacherAnswerPrint: boolean;
  isAnswerPrintPage: boolean;
  setBadgeLabel?: string;
}

interface ResolvedPrintJob {
  sheets: StagedWorksheetEntry[];
  consolidatedTitle?: string;
  consolidatedSections?: AnswerSheetSection[];
}

interface UnitPdfJob {
  fileName: string;
  mode: WorksheetMode;
  brandLabel: string;
  sheets: StagedWorksheetEntry[];
  consolidatedTitle: string;
  consolidatedSections: AnswerSheetSection[];
  conceptSheet?: UnitConceptSheetConfig | null;
}

function buildGrade2AnswerItems(ws: Grade2WorksheetData): AnswerSheetSection['answers'] {
  const items: AnswerSheetSection['answers'] = [];
  for (const sec of ws.sections) {
    for (const item of sec.items) {
      items.push({ num: item.id, answerStr: String(item.answer) });
    }
  }
  return items;
}

interface InitialRouteState {
  gradeTerm: string;
  mode: WorksheetMode;
  target: TargetAnalysis;
  isConceptView: boolean;
}

/**
 * URL 쿼리 파라미터 딥링크 파서
 * 지원 예시:
 * - ?unit=3-2-4&mode=cumulative&lesson=7         (복합 단원코드 + 차시)
 * - ?unit=2-2-2&mode=repeat&dan=6&part=front     (구구단 반복연산 단·앞/뒤/전체)
 * - ?grade=3-2&unit=4                            (기존 형식 호환: 3-2 4단원 누적 1차시)
 * - ?grade=3-2&unit=4&mode=drill&step=3          (기존 형식 호환: 반복연산 3차시)
 * - ?grade=3-2&unit=4&step=concept               (개념 1장 바로 열기)
 */
function resolveInitialRouteState(): InitialRouteState {
  const fallback: InitialRouteState = {
    gradeTerm: '3-2',
    mode: 'cumulative',
    target: UNIT4_STEPS[0],
    isConceptView: false,
  };

  if (typeof window === 'undefined') return fallback;

  try {
    const params = new URLSearchParams(window.location.search);
    const gradeParam = (params.get('grade') || '').trim();
    const unitParam = (params.get('unit') || '').trim();
    const stepParam = (params.get('lesson') || params.get('step') || '').trim();
    const modeParam = (params.get('mode') || '').trim().toLowerCase();
    const danParam = (params.get('dan') || '').trim();
    const partParam = (params.get('part') || '').trim().toLowerCase();

    if (!gradeParam && !unitParam && !stepParam && !modeParam && !danParam && !partParam) {
      return fallback;
    }

    // Parse compound unit format (e.g. unit=3-2-4 or unit=2-2-2) as well as legacy grade=3-2&unit=4
    let resolvedGradeParam = gradeParam;
    let resolvedUnitNum = NaN;
    const compoundUnitMatch = /^(\d+-\d+)-(\d+)$/.exec(unitParam);
    if (compoundUnitMatch) {
      resolvedGradeParam = compoundUnitMatch[1];
      resolvedUnitNum = parseInt(compoundUnitMatch[2], 10);
    } else if (unitParam) {
      resolvedUnitNum = parseInt(unitParam, 10);
    }

    const isConceptMode = modeParam === 'concept' || modeParam === '개념';
    const mode: WorksheetMode =
      modeParam === 'drill' ||
      modeParam === 'repeat' ||
      modeParam === '반복' ||
      modeParam === '반복연산' ||
      (!modeParam && Boolean(danParam))
        ? 'drill'
        : 'cumulative';

    const validGrade = GRADE_TERM_TABS.some(t => t.id === resolvedGradeParam)
      ? resolvedGradeParam
      : '3-2';
    if (!isPublicGradeTermOpen(validGrade)) return fallback;

    const units = getPublicUnitsForGrade(validGrade, mode);
    if (!units.length) return fallback;

    let chosenUnit: QuickUnitConfig | undefined;
    if (!Number.isNaN(resolvedUnitNum)) {
      chosenUnit = units.find(u => u.id === resolvedUnitNum);
      if (!chosenUnit) return fallback;
    } else {
      chosenUnit =
        validGrade === '3-2'
          ? units.find(u => u.id === 4) || units[0]
          : units[0];
    }

    if (!chosenUnit || !isPublicUnitOpen(validGrade, chosenUnit.id)) {
      return fallback;
    }

    let chosenTarget: TargetAnalysis = chosenUnit.steps[0] || UNIT4_STEPS[0];
    let openConcept = isConceptMode
      ? Boolean(getUnitConceptSheet(validGrade, chosenUnit.id))
      : false;

    if (!openConcept && validGrade === '2-2' && chosenUnit.id === 2 && (danParam || partParam)) {
      if (partParam === 'special' || partParam === '특화') {
        const specialMatch = chosenUnit.steps.find(s => s.id === 'unit_2_2_2_special');
        if (specialMatch) chosenTarget = specialMatch;
      } else {
        const danNum = parseInt(danParam, 10);
        if (!Number.isNaN(danNum) && danNum >= 2 && danNum <= 9) {
          const subStep =
            partParam === 'front' || partParam === '1' || partParam === '앞'
              ? 1
              : partParam === 'back' ||
                partParam === 'rear' ||
                partParam === '2' ||
                partParam === '뒤'
              ? 2
              : 3;
          const danId = `g2_s1_${danNum}_${subStep}`;
          const matchedDan = chosenUnit.steps.find(s => s.id === danId);
          if (matchedDan) chosenTarget = matchedDan;
        }
      }
    } else if (!openConcept && stepParam) {
      const lowerStep = stepParam.toLowerCase();
      if (lowerStep === 'concept' || lowerStep === '개념') {
        openConcept = Boolean(getUnitConceptSheet(validGrade, chosenUnit.id));
      } else {
        const stepIdx = parseInt(stepParam, 10);
        if (!Number.isNaN(stepIdx) && stepIdx >= 1 && stepIdx <= chosenUnit.steps.length) {
          chosenTarget = chosenUnit.steps[stepIdx - 1];
        } else {
          const matchedById = chosenUnit.steps.find(s => s.id === stepParam);
          if (matchedById) chosenTarget = matchedById;
        }
      }
    }

    return {
      gradeTerm: validGrade,
      mode,
      target: chosenTarget,
      isConceptView: openConcept,
    };
  } catch {
    return fallback;
  }
}

export default function App() {
  const { lang, t } = useI18n();
  const initialRoute = useMemo(() => resolveInitialRouteState(), []);

  // Start directly on Grade 3 Term 2, Unit 4 (분수) or URL query deep-link target
  const [selectedGradeTerm, setSelectedGradeTerm] = useState<string>(initialRoute.gradeTerm);
  const [worksheetMode, setWorksheetMode] = useState<WorksheetMode>(initialRoute.mode);
  const [currentTarget, setCurrentTarget] = useState<TargetAnalysis>(initialRoute.target);
  const [problems, setProblems] = useState<Problem[]>(() =>
    generateProblemsByMode(initialRoute.target, initialRoute.mode)
  );
  // Hold generated Grade 2 worksheet in state so screen, single-item refresh, and print answers match 1:1
  const [grade2Worksheet, setGrade2Worksheet] = useState<Grade2WorksheetData | undefined>(() =>
    initialRoute.target.id.startsWith('g2_')
      ? getGrade2Worksheet(initialRoute.target.id)
      : undefined
  );
  const [showAllAnswers, setShowAllAnswers] = useState<boolean>(false);
  const [showFirstTargetExample, setShowFirstTargetExample] = useState<boolean>(false);
  const [isConceptView, setIsConceptView] = useState<boolean>(initialRoute.isConceptView);

  // Teacher Preferences (Header Config + Print History)
  const [headerConfig] = useState<WorksheetHeaderConfig>(() => loadHeaderConfig());
  const [printHistory, setPrintHistory] = useState<RecentPrintEntry[]>(() => loadPrintHistory());

  // Print Options Popup + Hidden Multi-Page Print Staging
  const [isPrintModalOpen, setIsPrintModalOpen] = useState<boolean>(false);
  const [resolvedPrintJob, setResolvedPrintJob] = useState<ResolvedPrintJob | null>(null);
  const stagingRef = useRef<HTMLDivElement>(null);

  // Hidden Password-Protected Creator Admin Console + Catalog Config + PDF Export Staging
  const [isCreatorModalOpen, setIsCreatorModalOpen] = useState<boolean>(false);
  const [adminConfig, setAdminConfig] = useState<AdminCatalogConfig>(() => loadAdminConfig());
  const [activePdfJob, setActivePdfJob] = useState<PdfExportVariant | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);
  const pdfStagingRef = useRef<HTMLDivElement>(null);

  // Creator Blog Full-Unit Multi-Page PDF Export Staging
  const [unitPdfJob, setUnitPdfJob] = useState<UnitPdfJob | null>(null);
  const [isExportingUnitPdf, setIsExportingUnitPdf] = useState<boolean>(false);
  const [unitPdfProgress, setUnitPdfProgress] = useState<UnitPdfProgress | null>(null);
  const unitPdfStagingRef = useRef<HTMLDivElement>(null);

  const activeUnit = useMemo(
    () => findUnitForTarget(selectedGradeTerm, currentTarget.id, worksheetMode),
    [selectedGradeTerm, currentTarget.id, worksheetMode]
  );

  const activeConceptSheet = useMemo(
    () => getUnitConceptSheet(selectedGradeTerm, activeUnit.id),
    [selectedGradeTerm, activeUnit.id]
  );

  const recentUniqueSteps = useMemo(
    () => getRecentUniqueSteps(printHistory, 3),
    [printHistory]
  );

  // Persist admin catalog display order immediately to localStorage
  const handleUpdateAdminConfig = (next: AdminCatalogConfig) => {
    setAdminConfig(next);
    saveAdminConfig(next);
  };

  // Helper to apply a target + mode and keep Grade 2 worksheet state synced
  const loadProblemsForTarget = (target: TargetAnalysis, mode: WorksheetMode) => {
    setCurrentTarget(target);
    if (target.id.startsWith('g2_')) {
      const ws = getGrade2Worksheet(target.id);
      setGrade2Worksheet(ws);
      setProblems(generateProblemsByMode(target, mode));
    } else {
      setGrade2Worksheet(undefined);
      setProblems(generateProblemsByMode(target, mode));
    }
  };

  // Switch grade-term in 1 tap from the sticky menu bar (public open grade-terms only)
  const handleSelectGradeTerm = (gradeTerm: string) => {
    if (!isPublicGradeTermOpen(gradeTerm)) return;
    const publicUnits = getPublicUnitsForGrade(gradeTerm, worksheetMode);
    if (!publicUnits.length) return;

    setIsConceptView(false);
    setSelectedGradeTerm(gradeTerm);
    let initialTarget: TargetAnalysis = UNIT4_STEPS[0];
    if (gradeTerm === '1-1') {
      initialTarget = UNIT_1_1_3_STEPS[0];
    } else if (gradeTerm === '1-2') {
      initialTarget = UNIT_1_2_2_STEPS[0];
    } else if (gradeTerm === '2-1') {
      initialTarget = UNIT_2_1_3_STEPS[0];
    } else if (gradeTerm === '2-2') {
      initialTarget = getGrade2StepsForMode(worksheetMode)[0];
    } else if (gradeTerm === '3-1') {
      initialTarget = UNIT1_3_1_STEPS[0];
    } else if (gradeTerm === '3-2') {
      initialTarget = UNIT4_STEPS[0];
    } else if (gradeTerm === '4-2') {
      initialTarget = UNIT1_4_2_STEPS[0];
    } else if (gradeTerm === '5-1') {
      initialTarget = UNIT_5_1_2_STEPS[0];
    } else if (gradeTerm === '5-2') {
      initialTarget = UNIT_5_2_2_STEPS[0];
    } else if (gradeTerm === '6-1') {
      initialTarget = UNIT_6_1_1_STEPS[0];
    } else if (gradeTerm === '6-2') {
      initialTarget = UNIT_6_2_1_STEPS[0];
    }

    const orderedUnits = applyUnitOrder(gradeTerm, publicUnits, adminConfig);
    const hasCustomOrder = (adminConfig.unitOrderByGrade[gradeTerm]?.length || 0) > 0;
    const defaultUnit = orderedUnits.find(u => u.steps.some(s => s.id === initialTarget.id));

    if (hasCustomOrder || !defaultUnit) {
      const firstUnit = orderedUnits[0];
      const orderedSteps = applyStepOrder(
        makeUnitKey(gradeTerm, firstUnit.id),
        firstUnit.steps,
        adminConfig
      );
      initialTarget = orderedSteps[0] || firstUnit.steps[0];
    }

    loadProblemsForTarget(initialTarget, worksheetMode);
  };

  // Direct jump from Admin Console's preview pane to the learner view (open units only)
  const handleOpenInLearnerView = (
    gradeTerm: string,
    target: TargetAnalysis,
    mode: WorksheetMode
  ) => {
    const foundUnit = findUnitForTarget(gradeTerm, target.id, mode);
    if (!isPublicUnitOpen(gradeTerm, foundUnit.id)) return;
    setIsConceptView(false);
    setSelectedGradeTerm(gradeTerm);
    setWorksheetMode(mode);
    loadProblemsForTarget(target, mode);
  };

  // Switch between Cumulative (누적연산) and Focused Basic Drill (반복연산)
  const handleChangeWorksheetMode = (mode: WorksheetMode) => {
    setIsConceptView(false);
    setWorksheetMode(mode);
    if (selectedGradeTerm === '2-2' && activeUnit.id === 2) {
      const modeSteps = getGrade2StepsForMode(mode);
      const keepCurrent = modeSteps.some(s => s.id === currentTarget.id);
      const nextTarget = keepCurrent ? currentTarget : modeSteps[0];
      loadProblemsForTarget(nextTarget, mode);
      return;
    }
    loadProblemsForTarget(currentTarget, mode);
  };

  // Switch to A4 1-page core concept sheet when available for the active unit
  const handleSelectConceptView = () => {
    if (!activeConceptSheet) return;
    setIsConceptView(true);
  };

  // When target changes, regenerate problems and return to worksheet view
  const handleSelectTarget = (target: TargetAnalysis) => {
    setIsConceptView(false);
    loadProblemsForTarget(target, worksheetMode);
  };

  // Re-generate all numbers while keeping target and active mode
  const handleRegenerate = () => {
    loadProblemsForTarget(currentTarget, worksheetMode);
  };

  // Refresh ONLY a single item inside a Grade 2 multiplication section
  const handleRegenerateSingleGrade2Item = (sectionId: number, itemId: number) => {
    setGrade2Worksheet(prev => {
      const base = prev || getGrade2Worksheet(currentTarget.id);
      const secIdx = base.sections.findIndex(s => s.sectionId === sectionId);
      if (secIdx < 0) return base;
      const targetSec = base.sections[secIdx];
      const itemIdx = targetSec.items.findIndex(it => it.id === itemId);
      if (itemIdx < 0) return base;

      const currentItem = targetSec.items[itemIdx];
      let replacement = currentItem;

      for (let attempt = 0; attempt < 18; attempt++) {
        const fresh = getGrade2Worksheet(currentTarget.id);
        const freshSec = fresh.sections[secIdx];
        const cand = freshSec?.items[itemIdx] || freshSec?.items.find(it => it.id === itemId);
        if (cand && cand.displayStr !== currentItem.displayStr) {
          replacement = { ...cand, id: currentItem.id };
          break;
        }
      }

      const nextSections = base.sections.map((sec, sIdx) =>
        sIdx === secIdx
          ? {
              ...sec,
              items: sec.items.map((it, iIdx) => (iIdx === itemIdx ? replacement : it)),
            }
          : sec
      );

      return { ...base, sections: nextSections };
    });
  };

  // 1-tap jump to any recently printed step (skip if unit is not publicly open)
  const handleJumpToHistoryStep = (entry: RecentPrintEntry) => {
    const foundTarget = findStepByGradeAndId(entry.gradeTerm, entry.targetId);
    if (!foundTarget) return;
    const resolvedMode: WorksheetMode = foundTarget.id.startsWith('g2_s1_')
      ? 'drill'
      : foundTarget.id.startsWith('g2_s2_')
      ? 'cumulative'
      : entry.worksheetMode;
    const foundUnit = findUnitForTarget(entry.gradeTerm, foundTarget.id, resolvedMode);
    if (!isPublicUnitOpen(entry.gradeTerm, foundUnit.id)) {
      return;
    }
    setSelectedGradeTerm(entry.gradeTerm);
    setWorksheetMode(resolvedMode);
    loadProblemsForTarget(foundTarget, resolvedMode);
  };

  // Open print options modal for worksheets (disabled on concept view)
  const handleOpenPrintModal = () => {
    if (isConceptView) return;
    setIsPrintModalOpen(true);
  };

  // Build resolved print sheets for current screen OR custom/full unit bundle (+ concept sheet + consolidated answers)
  const handleConfirmPrint = (options: PrintJobOptions) => {
    setIsPrintModalOpen(false);

    const includeExample = Boolean(options.includeFirstTargetExample);

    if (options.mode === 'bundle') {
      const selectedIds = options.selectedStepIds || [];
      const selectedSteps = selectedIds
        .map(id => activeUnit.steps.find(s => s.id === id))
        .filter((s): s is TargetAnalysis => Boolean(s));

      const sheets: StagedWorksheetEntry[] = [];
      const consolidatedSections: AnswerSheetSection[] = [];

      selectedSteps.forEach((step, idx) => {
        const isCurrent = step.id === currentTarget.id;
        const isG2 = step.id.startsWith('g2_');
        const stepProblems = isG2
          ? []
          : isCurrent
          ? problems
          : generateProblemsByMode(step, worksheetMode);
        const stepG2 = isG2
          ? isCurrent
            ? grade2Worksheet || getGrade2Worksheet(step.id)
            : getGrade2Worksheet(step.id)
          : undefined;

        sheets.push({
          key: `bundle-${step.id}-${idx}`,
          target: step,
          problems: stepProblems,
          grade2Worksheet: stepG2,
          showAllAnswers: false,
          showFirstTargetExample: includeExample,
          includeTeacherAnswerPrint: false,
          isAnswerPrintPage: false,
        });

        consolidatedSections.push({
          label: `${idx + 1}. ${step.shortLabel || step.title}`,
          subLabel: activeUnit.shortName,
          answers: stepG2
            ? buildGrade2AnswerItems(stepG2)
            : stepProblems.map(p => ({ num: p.id, answerStr: p.answerStr })),
        });
      });

      const includeAnswers = Boolean(
        options.includeConsolidatedAnswers && consolidatedSections.length > 0
      );
      const totalPages = sheets.length + (includeAnswers ? 1 : 0);

      if (totalPages === 0) return;

      const modeKorean = worksheetMode === 'drill' ? '반복연산' : '누적연산';
      const updatedHistory = recordPrintHistory({
        gradeTerm: selectedGradeTerm,
        targetId: currentTarget.id,
        unitName: activeUnit.shortName,
        shortLabel: `${activeUnit.shortName} (${totalPages}장 묶음)`,
        worksheetMode,
        pageCount: totalPages,
        summary: `${totalPages}장 인쇄`,
      });
      setPrintHistory(updatedHistory);

      setResolvedPrintJob({
        sheets,
        consolidatedTitle: includeAnswers
          ? `${selectedGradeTerm}학기 ${activeUnit.shortName} (${modeKorean} · ${sheets.length}차시)`
          : undefined,
        consolidatedSections: includeAnswers ? consolidatedSections : undefined,
      });
      return;
    }

    const isG2 = currentTarget.id.startsWith('g2_');
    const g2Data = isG2 ? grade2Worksheet || getGrade2Worksheet(currentTarget.id) : undefined;
    const sheets: StagedWorksheetEntry[] = [
      {
        key: 'single-blank',
        target: currentTarget,
        problems,
        grade2Worksheet: g2Data,
        showAllAnswers: false,
        showFirstTargetExample: includeExample,
        includeTeacherAnswerPrint: false,
        isAnswerPrintPage: false,
      },
    ];

    if (options.includeFilledAnswersPage) {
      sheets.push({
        key: 'single-filled',
        target: currentTarget,
        problems,
        grade2Worksheet: g2Data,
        showAllAnswers: true,
        showFirstTargetExample: includeExample,
        includeTeacherAnswerPrint: false,
        isAnswerPrintPage: true,
      });
    }

    if (options.includeBottomStripPage) {
      sheets.push({
        key: 'single-bottom',
        target: currentTarget,
        problems,
        grade2Worksheet: g2Data,
        showAllAnswers: false,
        showFirstTargetExample: includeExample,
        includeTeacherAnswerPrint: true,
        isAnswerPrintPage: false,
      });
    }

    const updatedHistory = recordPrintHistory({
      gradeTerm: selectedGradeTerm,
      targetId: currentTarget.id,
      unitName: activeUnit.shortName,
      shortLabel: currentTarget.shortLabel || currentTarget.title,
      worksheetMode,
      pageCount: sheets.length,
      summary: `${sheets.length}장 인쇄`,
    });
    setPrintHistory(updatedHistory);

    setResolvedPrintJob({ sheets });
  };

  useEffect(() => {
    if (!resolvedPrintJob) return;

    const rafId = requestAnimationFrame(() => {
      const root = stagingRef.current;
      if (root) {
        const sheetNodes = Array.from(
          root.querySelectorAll('[data-staged-sheet="true"]')
        );
        const pages: PrintablePagePayload[] = sheetNodes.map(node => ({
          html: node.innerHTML,
          hasTeacherAnswers: node.classList.contains('has-teacher-answers'),
          isConsolidatedAnswer: node.classList.contains('consolidated-answer-sheet'),
        }));

        if (pages.length > 0) {
          triggerMultiPagePrint(pages);
        }
      }
      setResolvedPrintJob(null);
    });

    return () => cancelAnimationFrame(rafId);
  }, [resolvedPrintJob]);

  // Creator-only PDF export handler (triggered exclusively from CreatorAdminModal)
  const handleCreatorExportPdf = (variant: PdfExportVariant) => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    setActivePdfJob(variant);
  };

  useEffect(() => {
    if (!activePdfJob) return;

    let cancelled = false;
    const rafId = requestAnimationFrame(() => {
      requestAnimationFrame(async () => {
        if (cancelled) return;
        try {
          const root = pdfStagingRef.current;
          const sheetEl = root?.querySelector('[data-staged-sheet="true"]') as HTMLElement | null;
          if (sheetEl) {
            const modeLabel = worksheetMode === 'drill' ? '반복연산' : '누적연산';
            const variantSuffix =
              activePdfJob === 'filled_answers'
                ? '_정답지'
                : activePdfJob === 'bottom_strip'
                ? '_하단정답포함'
                : '_학습지';
            const sanitizedTitle = currentTarget.shortLabel.replace(/[\s/]+/g, '_');
            const fileName = `해볼수학_${modeLabel}_${sanitizedTitle}${variantSuffix}.pdf`;
            await exportElementToPdf(sheetEl, fileName);
          }
        } finally {
          if (!cancelled) {
            setActivePdfJob(null);
            setIsExportingPdf(false);
          }
        }
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [activePdfJob, currentTarget.shortLabel, worksheetMode]);

  // Creator Blog full-unit multi-page PDF bundle handler (all steps + optional consolidated answers + concept 1-page)
  const handleCreatorExportUnitPdf = (
    gradeTerm: string,
    unit: QuickUnitConfig,
    mode: WorksheetMode,
    includeAnswers = true
  ) => {
    if (isExportingUnitPdf) return;
    setIsExportingUnitPdf(true);

    const sheets: StagedWorksheetEntry[] = [];
    const consolidatedSections: AnswerSheetSection[] = [];

    unit.steps.forEach((step, idx) => {
      const isG2 = step.id.startsWith('g2_');
      const stepProblems = isG2 ? [] : generateProblemsByMode(step, mode);
      const stepG2 = isG2 ? getGrade2Worksheet(step.id) : undefined;

      sheets.push({
        key: `unit-pdf-${step.id}-${idx}`,
        target: step,
        problems: stepProblems,
        grade2Worksheet: stepG2,
        showAllAnswers: false,
        includeTeacherAnswerPrint: false,
        isAnswerPrintPage: false,
      });

      if (includeAnswers) {
        consolidatedSections.push({
          label: `${idx + 1}. ${step.shortLabel || step.title}`,
          subLabel: unit.shortName,
          answers: stepG2
            ? buildGrade2AnswerItems(stepG2)
            : stepProblems.map(p => ({ num: p.id, answerStr: p.answerStr })),
        });
      }
    });

    const modeKorean = mode === 'drill' ? '반복연산' : '누적연산';
    const brandLabel = mode === 'drill' ? '해볼수학 반복연산' : '해볼수학 누적연산';
    const cleanUnit = unit.shortName.replace(/[\s./]+/g, '_');
    const conceptSheet = getUnitConceptSheet(gradeTerm, unit.id);
    const answerTag = includeAnswers ? '+정답지' : '';
    const conceptTag = conceptSheet ? '+개념1장' : '';
    const fileName = `해볼수학_${gradeTerm}_${cleanUnit}_${modeKorean}_전단원(${unit.steps.length}차시${answerTag}${conceptTag}).pdf`;

    setUnitPdfProgress({
      current: 0,
      total: sheets.length + (includeAnswers ? 1 : 0) + (conceptSheet ? 1 : 0),
      label: `${gradeTerm} ${unit.shortName} (${modeKorean})`,
    });

    setUnitPdfJob({
      fileName,
      mode,
      brandLabel,
      sheets,
      consolidatedTitle: `${gradeTerm}학기 ${unit.shortName} (${modeKorean} · 전 ${unit.steps.length}차시)`,
      consolidatedSections,
      conceptSheet,
    });
  };

  useEffect(() => {
    if (!unitPdfJob) return;

    let cancelled = false;
    const rafId = requestAnimationFrame(() => {
      requestAnimationFrame(async () => {
        if (cancelled) return;
        try {
          const root = unitPdfStagingRef.current;
          if (root) {
            const sheetNodes = Array.from(
              root.querySelectorAll('[data-staged-sheet="true"]')
            ) as HTMLElement[];
            if (sheetNodes.length > 0) {
              await exportMultipleElementsToPdf(sheetNodes, unitPdfJob.fileName, (cur, total) => {
                if (!cancelled) {
                  setUnitPdfProgress({
                    current: cur,
                    total,
                    label: unitPdfJob.consolidatedTitle,
                  });
                }
              });
            }
          }
        } finally {
          if (!cancelled) {
            setUnitPdfJob(null);
            setIsExportingUnitPdf(false);
            setUnitPdfProgress(null);
          }
        }
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [unitPdfJob]);

  const currentWorksheetSummary = `${selectedGradeTerm}학기 · ${
    worksheetMode === 'drill' ? '반복연산' : '누적연산'
  } · ${currentTarget.shortLabel}`;

  const defaultBrandLabel =
    worksheetMode === 'drill' ? '해볼수학 반복연산' : '해볼수학 누적연산';

  return (
    <div className="min-h-screen print:min-h-0 print:h-auto print:bg-white bg-[#EFF4FA] text-[#102340] font-sans flex flex-col selection:bg-[#D5E2F2]">
      {isCreatorModalOpen ? (
        /* Full-Screen 3-Pane Admin Console (replaces popup; keeps hidden PDF staging mounted below) */
        <CreatorAdminModal
          isOpen={isCreatorModalOpen}
          onClose={() => setIsCreatorModalOpen(false)}
          onExportPdf={handleCreatorExportPdf}
          isExportingPdf={isExportingPdf}
          currentWorksheetLabel={currentWorksheetSummary}
          currentGradeTerm={selectedGradeTerm}
          currentUnitId={activeUnit.id}
          onExportUnitPdf={handleCreatorExportUnitPdf}
          isExportingUnitPdf={isExportingUnitPdf}
          unitPdfProgress={unitPdfProgress}
          adminConfig={adminConfig}
          onUpdateAdminConfig={handleUpdateAdminConfig}
          headerConfig={headerConfig}
          onOpenInLearnerView={handleOpenInLearnerView}
        />
      ) : (
        <>
          {/* Row 1: Deep Navy Hero Banner (Brand Title + Grade-Term Grid Selector + Print) */}
          <Header
            gradeTerm={selectedGradeTerm}
            onSelectGradeTerm={term => {
              handleSelectGradeTerm(term);
            }}
            onOpenCreatorTab={() => setIsCreatorModalOpen(true)}
            onPrint={handleOpenPrintModal}
            disablePrint={isConceptView && Boolean(activeConceptSheet)}
          />

          {/* Sticky Rows 2-4: Unit Pill Bar + Mode/Concept/Icon Controls + Ivory Step Selector */}
          <GoalSelector
            currentTarget={currentTarget}
            onSelectTarget={target => {
              handleSelectTarget(target);
            }}
            gradeTerm={selectedGradeTerm}
            worksheetMode={worksheetMode}
            onChangeWorksheetMode={mode => {
              handleChangeWorksheetMode(mode);
            }}
            isConceptView={isConceptView && Boolean(activeConceptSheet)}
            hasConceptSheet={Boolean(activeConceptSheet)}
            onSelectConceptView={() => {
              handleSelectConceptView();
            }}
            showAllAnswers={showAllAnswers}
            setShowAllAnswers={val => {
              setShowAllAnswers(val);
              if (val) setShowFirstTargetExample(false);
            }}
            showFirstTargetExample={showFirstTargetExample}
            setShowFirstTargetExample={val => {
              setShowFirstTargetExample(val);
              if (val) setShowAllAnswers(false);
            }}
            onRegenerate={handleRegenerate}
            recentSteps={recentUniqueSteps}
            onJumpToRecentStep={entry => {
              setIsConceptView(false);
              handleJumpToHistoryStep(entry);
            }}
            adminConfig={adminConfig}
          />

          {/* Main Content Area: 6-Cut Concept Sheet or Exact PC/A4 Worksheet */}
          <main className="flex-1 pb-8 print:p-0 print:m-0 print:min-h-0 print:flex-none">
            {isConceptView && activeConceptSheet ? (
              <ConceptSheetView sheet={activeConceptSheet} headerConfig={headerConfig} />
            ) : (
              <WorksheetView
                problems={problems}
                target={currentTarget}
                showAllAnswers={showAllAnswers}
                showFirstTargetExample={showFirstTargetExample}
                setShowAllAnswers={setShowAllAnswers}
                includeTeacherAnswerPrint={false}
                setIncludeTeacherAnswerPrint={() => {}}
                onRegenerate={handleRegenerate}
                onPrint={handleOpenPrintModal}
                onDownloadPdf={() => {}}
                isExportingPdf={false}
                worksheetMode={worksheetMode}
                headerConfig={headerConfig}
                pregeneratedGrade2Worksheet={grade2Worksheet}
                onRegenerateSingleGrade2Item={handleRegenerateSingleGrade2Item}
              />
            )}
          </main>

          {/* Haebol Family Footer (PC family links + compact mobile footer) */}
          <HaebolFamilyFooter
            currentSiteId="math"
            lang={lang}
            tagline={t.footerTagline}
            homeLabel={t.familyHomeLabel}
            mobileContent={t.footerText}
          />

          {/* Custom / Full Print Options Modal */}
          <PrintOptionsModal
            isOpen={isPrintModalOpen}
            onClose={() => setIsPrintModalOpen(false)}
            onConfirmPrint={handleConfirmPrint}
            worksheetTitle={currentTarget.shortLabel || currentTarget.title}
            currentTargetId={currentTarget.id}
            gradeTerm={selectedGradeTerm}
            activeUnit={activeUnit}
            worksheetMode={worksheetMode}
            showFirstTargetExampleDefault={showFirstTargetExample}
            adminConfig={adminConfig}
          />
        </>
      )}

      {/* Hidden Multi-Page Print Staging Area */}
      {resolvedPrintJob && (
        <div
          ref={stagingRef}
          aria-hidden="true"
          className="fixed -left-[99999px] top-0 w-[794px] opacity-0 pointer-events-none no-print"
        >
          {resolvedPrintJob.sheets.map(sheet => (
            <WorksheetView
              key={sheet.key}
              problems={sheet.problems}
              target={sheet.target}
              showAllAnswers={sheet.showAllAnswers}
              showFirstTargetExample={sheet.showFirstTargetExample}
              setShowAllAnswers={() => {}}
              includeTeacherAnswerPrint={sheet.includeTeacherAnswerPrint}
              setIncludeTeacherAnswerPrint={() => {}}
              onRegenerate={handleRegenerate}
              onPrint={handleOpenPrintModal}
              onDownloadPdf={() => {}}
              isAnswerPrintPage={sheet.isAnswerPrintPage}
              isPrintStaging={true}
              worksheetMode={worksheetMode}
              headerConfig={headerConfig}
              setBadgeLabel={sheet.setBadgeLabel}
              pregeneratedGrade2Worksheet={sheet.grade2Worksheet}
            />
          ))}

          {resolvedPrintJob.consolidatedSections &&
            resolvedPrintJob.consolidatedSections.length > 0 && (
              <ConsolidatedAnswerSheet
                title={resolvedPrintJob.consolidatedTitle || currentTarget.shortLabel}
                sections={resolvedPrintJob.consolidatedSections}
                headerConfig={headerConfig}
                defaultBrandLabel={defaultBrandLabel}
              />
            )}
        </div>
      )}

      {/* Hidden Creator-Only PDF Export Staging Area */}
      {activePdfJob && (
        <div
          ref={pdfStagingRef}
          aria-hidden="true"
          className="fixed -left-[12000px] top-0 w-[820px] bg-white -z-10 pointer-events-none no-print"
        >
          <WorksheetView
            problems={problems}
            target={currentTarget}
            showAllAnswers={activePdfJob === 'filled_answers'}
            setShowAllAnswers={() => {}}
            includeTeacherAnswerPrint={activePdfJob === 'bottom_strip'}
            setIncludeTeacherAnswerPrint={() => {}}
            onRegenerate={handleRegenerate}
            onPrint={handleOpenPrintModal}
            onDownloadPdf={() => {}}
            isAnswerPrintPage={activePdfJob === 'filled_answers'}
            isPrintStaging={true}
            worksheetMode={worksheetMode}
            headerConfig={headerConfig}
            pregeneratedGrade2Worksheet={grade2Worksheet}
          />
        </div>
      )}
      {/* Hidden Creator-Only Full-Unit Blog PDF Staging Area */}
      {unitPdfJob && (
        <div
          ref={unitPdfStagingRef}
          aria-hidden="true"
          className="fixed -left-[12000px] top-0 w-[820px] bg-white -z-10 pointer-events-none no-print"
        >
          {unitPdfJob.sheets.map(sheet => (
            <WorksheetView
              key={sheet.key}
              problems={sheet.problems}
              target={sheet.target}
              showAllAnswers={false}
              setShowAllAnswers={() => {}}
              includeTeacherAnswerPrint={false}
              setIncludeTeacherAnswerPrint={() => {}}
              onRegenerate={handleRegenerate}
              onPrint={handleOpenPrintModal}
              onDownloadPdf={() => {}}
              isAnswerPrintPage={false}
              isPrintStaging={true}
              worksheetMode={unitPdfJob.mode}
              headerConfig={headerConfig}
              pregeneratedGrade2Worksheet={sheet.grade2Worksheet}
            />
          ))}

          {unitPdfJob.consolidatedSections.length > 0 && (
            <ConsolidatedAnswerSheet
              title={unitPdfJob.consolidatedTitle}
              sections={unitPdfJob.consolidatedSections}
              headerConfig={headerConfig}
              defaultBrandLabel={unitPdfJob.brandLabel}
            />
          )}

          {unitPdfJob.conceptSheet && (
            <ConceptSheetView
              sheet={unitPdfJob.conceptSheet}
              headerConfig={headerConfig}
              isPrintStaging={true}
            />
          )}
        </div>
      )}
    </div>
  );
}
