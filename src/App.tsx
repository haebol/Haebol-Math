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
  getUnitsForGrade,
  GRADE_TERM_TABS,
  QuickUnitConfig,
} from './services/unitCatalog';
import {
  AdminCatalogConfig,
  applyStepOrder,
  applyUnitOrder,
  DEFAULT_PUBLIC_GRADE_TERM,
  DEFAULT_PUBLIC_VACATION_GRADE_TERM,
  getPublicUnitsForGrade,
  getPublicVacationGrades,
  isPublicGradeTermOpen,
  isPublicUnitOpen,
  isPublicVacationGradeOpen,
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
import {
  getLocalizedStepTitle,
  getLocalizedUnitShortName,
  useI18n,
} from './services/i18n';
import { WorksheetView } from './components/WorksheetView';
import { ConceptSheetView } from './components/ConceptSheetView';
import {
  PrintOptionsModal,
  PrintJobOptions,
  VacationPrintJobOptions,
} from './components/PrintOptionsModal';
import { CreatorAdminModal, PdfExportVariant } from './components/CreatorAdminModal';
import { hasStoredAdminToken } from './services/adminAuth';
import { VacationCoverSheet } from './components/VacationCoverSheet';
import { VacationBundleExportPayload } from './components/VacationBundleTab';
import { PublicVacationView } from './components/PublicVacationView';
import { usePublicVacationBundle } from './hooks/usePublicVacationBundle';
import {
  cleanStepTitleForVacation,
  getVacationAtomicLessonTitle,
  VacationCoverStyleId,
  VacationCoverUnitSummary,
} from './services/vacationBundle';
import { UnitPdfProgress } from './components/CreatorBlogTab';
import {
  AnswerSheetSection,
  ConsolidatedAnswerSheet,
  ConsolidatedAnswerVariant,
} from './components/ConsolidatedAnswerSheet';
import { QrAnswerKeyView } from './components/QrAnswerKeyView';
import {
  DecodedQrAnswerKey,
  isAnswerQrPilotWorksheet,
  parseAnswerQrFromSearch,
} from './services/qrAnswerKey';

interface VacationCoverPayload {
  gradeTerm?: string;
  gradeTermLabel: string;
  title: string;
  subtitle: string;
  coverStyle: VacationCoverStyleId;
  gradeLabel: string;
  showNameLine: boolean;
  showJman: boolean;
  schoolName?: string;
  studentGradeText?: string;
  studentName?: string;
  tocGroups: VacationCoverUnitSummary[];
  totalWorksheetPages: number;
}

interface StagedWorksheetEntry {
  key: string;
  target: TargetAnalysis;
  problems: Problem[];
  grade2Worksheet?: Grade2WorksheetData;
  showAllAnswers: boolean;
  showFirstTargetExample?: boolean;
  forcedExampleProblemId?: number | null;
  includeTeacherAnswerPrint: boolean;
  isAnswerPrintPage: boolean;
  setBadgeLabel?: string;
  customHeaderTitle?: string;
  customHeaderRight?: string;
  pageNumberLabel?: string;
  includeAnswerQr?: boolean;
}

interface ResolvedPrintJob {
  sheets: StagedWorksheetEntry[];
  mode?: WorksheetMode;
  brandLabel?: string;
  vacationCover?: VacationCoverPayload | null;
  consolidatedTitle?: string;
  consolidatedSections?: AnswerSheetSection[];
  consolidatedVariant?: ConsolidatedAnswerVariant;
}

interface UnitPdfJob {
  fileName: string;
  mode: WorksheetMode;
  brandLabel: string;
  sheets: StagedWorksheetEntry[];
  consolidatedTitle: string;
  consolidatedSections: AnswerSheetSection[];
  consolidatedVariant?: ConsolidatedAnswerVariant;
  conceptSheet?: UnitConceptSheetConfig | null;
  vacationCover?: VacationCoverPayload | null;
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
  isVacationView: boolean;
}

/**
 * URL 쿼리 파라미터 딥링크 파서
 * 지원 예시:
 * - ?grade=3-2&mode=vacation                     (방학연산 공개 탭 바로 열기)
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
    isVacationView: false,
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

    // Vacation workbook deep-link: ?mode=vacation or ?grade=3-2&mode=vacation
    if (
      modeParam === 'vacation' ||
      modeParam === '방학' ||
      modeParam === '방학연산'
    ) {
      const targetVacGrade =
        gradeParam && isPublicVacationGradeOpen(gradeParam)
          ? gradeParam
          : DEFAULT_PUBLIC_VACATION_GRADE_TERM;
      if (isPublicVacationGradeOpen(targetVacGrade)) {
        const publicUnits = getPublicUnitsForGrade(targetVacGrade, 'cumulative');
        const fallbackTarget = publicUnits[0]?.steps[0] || UNIT4_STEPS[0];
        return {
          gradeTerm: targetVacGrade,
          mode: 'cumulative',
          target: fallbackTarget,
          isConceptView: false,
          isVacationView: true,
        };
      }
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
    if (!units.length) {
      if (isPublicVacationGradeOpen(validGrade)) {
        return {
          gradeTerm: validGrade,
          mode: 'cumulative',
          target: UNIT4_STEPS[0],
          isConceptView: false,
          isVacationView: true,
        };
      }
      return fallback;
    }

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
      isVacationView: false,
    };
  } catch {
    return fallback;
  }
}

export default function App() {
  const { lang, t } = useI18n();
  const [qrAnswerKey, setQrAnswerKey] = useState<DecodedQrAnswerKey | null>(() =>
    typeof window !== 'undefined' ? parseAnswerQrFromSearch(window.location.search) : null
  );
  const [isQrFromUrl, setIsQrFromUrl] = useState<boolean>(() =>
    typeof window !== 'undefined' ? Boolean(parseAnswerQrFromSearch(window.location.search)) : false
  );
  const handleOpenInAppAnswerQr = (data: DecodedQrAnswerKey) => {
    setIsQrFromUrl(false);
    setQrAnswerKey(data);
  };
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
  const [isVacationView, setIsVacationView] = useState<boolean>(initialRoute.isVacationView);

  // Teacher Preferences (Header Config + Print History)
  const [headerConfig] = useState<WorksheetHeaderConfig>(() => loadHeaderConfig());
  const [printHistory, setPrintHistory] = useState<RecentPrintEntry[]>(() => loadPrintHistory());

  // Print Options Popup + Hidden Multi-Page Print Staging
  const [isPrintModalOpen, setIsPrintModalOpen] = useState<boolean>(false);
  const [resolvedPrintJob, setResolvedPrintJob] = useState<ResolvedPrintJob | null>(null);
  const stagingRef = useRef<HTMLDivElement>(null);

  // Hidden Password-Protected Creator Admin Console + Catalog Config + PDF Export Staging
  const [isCreatorModalOpen, setIsCreatorModalOpenState] = useState<boolean>(() => {
    try {
      const searchParams =
        typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
      const hasStudentDeepLink = Boolean(
        searchParams &&
          (searchParams.has('grade') ||
            searchParams.has('unit') ||
            searchParams.has('mode'))
      );
      if (hasStudentDeepLink) return false;
      return (
        sessionStorage.getItem('hb_creator_open_v1') === '1' &&
        hasStoredAdminToken()
      );
    } catch {
      return false;
    }
  });
  const setIsCreatorModalOpen = (open: boolean) => {
    setIsCreatorModalOpenState(open);
    try {
      if (open) {
        sessionStorage.setItem('hb_creator_open_v1', '1');
      } else {
        sessionStorage.removeItem('hb_creator_open_v1');
      }
    } catch {
      // ignore storage errors
    }
  };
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

  const hasVacationBundle = isPublicVacationGradeOpen(selectedGradeTerm);
  const isActiveVacationView = isVacationView && hasVacationBundle;
  const publicVacation = usePublicVacationBundle(selectedGradeTerm, isActiveVacationView);

  // Switch grade-term in 1 tap from the sticky menu bar (public open grade-terms only)
  const handleSelectGradeTerm = (gradeTerm: string) => {
    if (!isPublicGradeTermOpen(gradeTerm)) return;
    const publicUnits = getPublicUnitsForGrade(gradeTerm, worksheetMode);
    const hasVacation = isPublicVacationGradeOpen(gradeTerm);

    setIsConceptView(false);
    setSelectedGradeTerm(gradeTerm);

    if (publicUnits.length === 0) {
      if (hasVacation) {
        setIsVacationView(true);
      }
      return;
    }

    if (isVacationView && hasVacation) {
      return;
    }

    setIsVacationView(false);

    const orderedUnits = applyUnitOrder(gradeTerm, publicUnits, adminConfig);
    const hasCustomOrder = (adminConfig.unitOrderByGrade[gradeTerm]?.length || 0) > 0;
    const preferredUnit =
      !hasCustomOrder && gradeTerm === '3-2'
        ? orderedUnits.find(u => u.id === 4) || orderedUnits[0]
        : orderedUnits[0];
    const orderedSteps = applyStepOrder(
      makeUnitKey(gradeTerm, preferredUnit.id),
      preferredUnit.steps,
      adminConfig
    );
    const initialTarget =
      gradeTerm === '2-2' && preferredUnit.id === 2 && !hasCustomOrder
        ? getGrade2StepsForMode(worksheetMode)[0] || orderedSteps[0]
        : orderedSteps[0] || preferredUnit.steps[0];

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
    setIsVacationView(false);
    setSelectedGradeTerm(gradeTerm);
    setWorksheetMode(mode);
    loadProblemsForTarget(target, mode);
  };

  // Switch between Cumulative (누적연산) and Focused Basic Drill (반복연산)
  const handleChangeWorksheetMode = (mode: WorksheetMode) => {
    setIsConceptView(false);
    setIsVacationView(false);
    setWorksheetMode(mode);
    const publicUnits = getPublicUnitsForGrade(selectedGradeTerm, mode);
    if (publicUnits.length === 0) {
      const fallbackUnits = getPublicUnitsForGrade(DEFAULT_PUBLIC_GRADE_TERM, mode);
      const fallbackUnit = fallbackUnits.find(u => u.id === 4) || fallbackUnits[0];
      if (fallbackUnit) {
        setSelectedGradeTerm(DEFAULT_PUBLIC_GRADE_TERM);
        loadProblemsForTarget(fallbackUnit.steps[0], mode);
        return;
      }
    }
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
    setIsVacationView(false);
    setIsConceptView(true);
  };

  // Switch to Public Lightweight Vacation Review Workbook view (auto-hops to default open vacation grade if current grade has none)
  const handleSelectVacationView = () => {
    if (!isPublicVacationGradeOpen(selectedGradeTerm)) {
      const openVacGrades = getPublicVacationGrades();
      if (openVacGrades.length === 0) return;
      const targetVacGrade = openVacGrades.includes(DEFAULT_PUBLIC_VACATION_GRADE_TERM)
        ? DEFAULT_PUBLIC_VACATION_GRADE_TERM
        : openVacGrades[0];
      setSelectedGradeTerm(targetVacGrade);
    }
    setIsConceptView(false);
    setIsVacationView(true);
  };

  // When target changes, regenerate problems and return to worksheet view
  const handleSelectTarget = (target: TargetAnalysis) => {
    setIsConceptView(false);
    setIsVacationView(false);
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
    setIsVacationView(false);
    setSelectedGradeTerm(entry.gradeTerm);
    setWorksheetMode(resolvedMode);
    loadProblemsForTarget(foundTarget, resolvedMode);
  };

  // Open print options modal for both normal worksheets and public vacation workbook
  const handleOpenPrintModal = () => {
    if (isActiveVacationView) {
      setIsPrintModalOpen(true);
      return;
    }
    if (isConceptView) return;
    setIsPrintModalOpen(true);
  };

  // Confirm multi-page print from PrintOptionsModal in vacation mode (cover/answers checkboxes)
  const handleConfirmVacationPrint = (options: VacationPrintJobOptions) => {
    setIsPrintModalOpen(false);
    handlePrintVacationBundle(publicVacation.buildExportPayload(options));
  };

  // Build resolved print sheets for current screen (with optional inline or separate answer sheet)
  const handleConfirmPrint = (options: PrintJobOptions) => {
    setIsPrintModalOpen(false);

    const includeExample = Boolean(options.includeFirstTargetExample);
    const includeAnswerQr = Boolean(options.includeAnswerQr);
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
        includeAnswerQr,
      },
    ];

    if (options.answerPrintMode === 'inline') {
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

    const localizedUnitName = getLocalizedUnitShortName(
      selectedGradeTerm,
      activeUnit.id,
      activeUnit.shortName,
      lang
    );
    const localizedStepLabel = getLocalizedStepTitle(
      currentTarget.id,
      currentTarget.shortLabel || currentTarget.title,
      lang
    );

    const separateAnswerSections: AnswerSheetSection[] | undefined =
      options.answerPrintMode === 'separate'
        ? [
            {
              label: localizedStepLabel,
              subLabel: localizedUnitName,
              answers: g2Data
                ? buildGrade2AnswerItems(g2Data)
                : problems.map(p => ({ num: p.id, answerStr: p.answerStr })),
            },
          ]
        : undefined;

    const totalPages = sheets.length + (separateAnswerSections ? 1 : 0);
    const updatedHistory = recordPrintHistory({
      gradeTerm: selectedGradeTerm,
      targetId: currentTarget.id,
      unitName: activeUnit.shortName,
      shortLabel: currentTarget.shortLabel || currentTarget.title,
      worksheetMode,
      pageCount: totalPages,
      summary: `${totalPages}장 인쇄`,
    });
    setPrintHistory(updatedHistory);

    setResolvedPrintJob({
      sheets,
      consolidatedTitle: separateAnswerSections
        ? `${t.gradeLabelFull(selectedGradeTerm)} ${localizedUnitName} · ${localizedStepLabel}`
        : undefined,
      consolidatedSections: separateAnswerSections,
    });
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
          isSinglePageAnswer: node.classList.contains('single-page-answer-sheet'),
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
    includeAnswers = true,
    bundleLabel?: string,
    customConceptSheet?: UnitConceptSheetConfig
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
    const defaultConcept = getUnitConceptSheet(gradeTerm, unit.id);
    const conceptSheet = customConceptSheet !== undefined ? customConceptSheet : defaultConcept;
    const answerTag = includeAnswers ? '+정답지' : '';
    const conceptTag = conceptSheet ? '+개념1장' : '';
    const scopeTag = bundleLabel ? bundleLabel : '전단원';
    const fileName = `해볼수학_${gradeTerm}_${cleanUnit}_${modeKorean}_${scopeTag}(${unit.steps.length}차시${answerTag}${conceptTag}).pdf`;

    setUnitPdfProgress({
      current: 0,
      total: sheets.length + (includeAnswers ? 1 : 0) + (conceptSheet ? 1 : 0),
      label: `${gradeTerm} ${unit.shortName} (${modeKorean}${bundleLabel ? ` · ${bundleLabel}` : ''})`,
    });

    setUnitPdfJob({
      fileName,
      mode,
      brandLabel,
      sheets,
      consolidatedTitle: `${gradeTerm}학기 ${unit.shortName} (${modeKorean} · ${
        bundleLabel ? `${bundleLabel} ${unit.steps.length}차시` : `전 ${unit.steps.length}차시`
      })`,
      consolidatedSections,
      conceptSheet,
    });
  };

  const buildVacationStagedBundle = (payload: VacationBundleExportPayload) => {
    const sheets: StagedWorksheetEntry[] = payload.sheets.map((s, idx) => ({
      key: `vacation-sheet-${s.stepId}-${idx}`,
      target: s.target,
      problems: s.problems,
      grade2Worksheet: s.grade2Worksheet,
      showAllAnswers: false,
      showFirstTargetExample: true,
      forcedExampleProblemId: 1,
      includeTeacherAnswerPrint: false,
      includeAnswerQr: false,
      isAnswerPrintPage: false,
      customHeaderTitle: s.customHeaderTitle,
      customHeaderRight: s.customHeaderRight,
      pageNumberLabel: s.pageNumberLabel,
    }));

    const consolidatedSections: AnswerSheetSection[] =
      payload.includeAnswers && payload.sheets.length > 0
        ? payload.sheets.map((s, idx) => {
            const koCleanTitle = getVacationAtomicLessonTitle(s.target);
            const localizedStepLabel =
              lang === 'ko'
                ? koCleanTitle
                : cleanStepTitleForVacation(
                    getLocalizedStepTitle(s.stepId, koCleanTitle, lang)
                  );
            const pageStr = t.vacationPageNumLabel(idx + 1);
            return {
              label: `DAY ${String(idx + 1).padStart(2, '0')} · ${localizedStepLabel}`,
              subLabel: `${s.unitShortName} (${pageStr})`,
              pageLabel: pageStr,
              answers: s.grade2Worksheet
                ? buildGrade2AnswerItems(s.grade2Worksheet)
                : s.problems.map(p => ({ num: p.id, answerStr: p.answerStr })),
            };
          })
        : [];

    const vacationCover: VacationCoverPayload | null = payload.includeCover
      ? {
          gradeTerm: payload.gradeTerm,
          gradeTermLabel: payload.gradeTermLabel,
          title: payload.coverTitle,
          subtitle: payload.coverSubtitle,
          coverStyle: payload.coverStyle,
          gradeLabel: payload.coverGradeLabel,
          showNameLine: payload.showCoverNameLine,
          showJman: payload.showCoverJman,
          schoolName: payload.coverSchoolName,
          studentGradeText: payload.coverStudentGrade,
          studentName: payload.coverStudentName,
          tocGroups: payload.tocGroups,
          totalWorksheetPages: payload.sheets.length,
        }
      : null;

    return { sheets, consolidatedSections, vacationCover };
  };

  const handlePrintVacationBundle = (payload: VacationBundleExportPayload) => {
    const { sheets, consolidatedSections, vacationCover } =
      buildVacationStagedBundle(payload);
    if (!vacationCover && sheets.length === 0) return;

    setResolvedPrintJob({
      sheets,
      mode: 'cumulative',
      brandLabel: t.worksheetBrandVacation,
      vacationCover,
      consolidatedTitle: payload.coverTitle,
      consolidatedSections: consolidatedSections.length > 0 ? consolidatedSections : undefined,
      consolidatedVariant: 'vacation_compact',
    });
  };

  const handleExportVacationBundlePdf = (payload: VacationBundleExportPayload) => {
    if (isExportingUnitPdf) return;
    const { sheets, consolidatedSections, vacationCover } =
      buildVacationStagedBundle(payload);
    if (!vacationCover && sheets.length === 0) return;

    setIsExportingUnitPdf(true);

    const bundleParts: string[] = [];
    if (vacationCover) bundleParts.push('표지');
    bundleParts.push(`${sheets.length}장`);
    if (consolidatedSections.length > 0) bundleParts.push('정답지');
    const fileName = `해볼수학_${payload.gradeTerm}_방학연산_묶음(${bundleParts.join('+')}).pdf`;

    setUnitPdfProgress({
      current: 0,
      total:
        (vacationCover ? 1 : 0) +
        sheets.length +
        (consolidatedSections.length > 0 ? 1 : 0),
      label: payload.coverTitle,
    });

    setUnitPdfJob({
      fileName,
      mode: 'cumulative',
      brandLabel: t.worksheetBrandVacation,
      sheets,
      consolidatedTitle: payload.coverTitle,
      consolidatedSections,
      consolidatedVariant: 'vacation_compact',
      conceptSheet: null,
      vacationCover,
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
    worksheetMode === 'drill' ? t.worksheetBrandDrill : t.worksheetBrandCumulative;

  const handleCloseAnswerQr = () => {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('ak')) {
        url.searchParams.delete('ak');
        window.history.replaceState({}, '', url.pathname + url.search);
      }
    } catch {
      // ignore history errors
    }
    setIsQrFromUrl(false);
    setQrAnswerKey(null);
  };

  if (qrAnswerKey && isQrFromUrl) {
    return (
      <QrAnswerKeyView
        data={qrAnswerKey}
        onGoHome={handleCloseAnswerQr}
        isInAppPreview={false}
      />
    );
  }

  return (
    <div className="min-h-screen print:min-h-0 print:h-auto print:bg-white bg-[#EFF4FA] text-[#102340] font-sans flex flex-col selection:bg-[#D5E2F2]">
      {qrAnswerKey && !isQrFromUrl && (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-[#F3F6FB] no-print">
          <QrAnswerKeyView
            data={qrAnswerKey}
            onGoHome={handleCloseAnswerQr}
            isInAppPreview={true}
          />
        </div>
      )}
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
          onPrintVacationBundle={handlePrintVacationBundle}
          onExportVacationBundlePdf={handleExportVacationBundlePdf}
          onOpenAnswerQr={handleOpenInAppAnswerQr}
        />
      ) : (
        <>
          {/* Row 1: Deep Navy Hero Banner (Brand Title + Print + Language) */}
          <Header
            onOpenCreatorTab={() => setIsCreatorModalOpen(true)}
            onPrint={handleOpenPrintModal}
            disablePrint={!isVacationView && isConceptView && Boolean(activeConceptSheet)}
          />

          {/* Row 2: Fixed Mode Bar (누적연산 / 반복연산 / 개념 1장 / 방학연산) + Row 3: Grade / Unit / Step / Actions */}
          <GoalSelector
            currentTarget={currentTarget}
            onSelectTarget={target => {
              handleSelectTarget(target);
            }}
            gradeTerm={selectedGradeTerm}
            onSelectGradeTerm={term => {
              handleSelectGradeTerm(term);
            }}
            worksheetMode={worksheetMode}
            onChangeWorksheetMode={mode => {
              handleChangeWorksheetMode(mode);
            }}
            isConceptView={!isVacationView && isConceptView && Boolean(activeConceptSheet)}
            hasConceptSheet={Boolean(activeConceptSheet)}
            onSelectConceptView={() => {
              handleSelectConceptView();
            }}
            isVacationView={isActiveVacationView}
            hasVacationBundle={getPublicVacationGrades().length > 0}
            onSelectVacationView={handleSelectVacationView}
            vacationState={isActiveVacationView ? publicVacation : null}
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
              setIsVacationView(false);
              handleJumpToHistoryStep(entry);
            }}
            adminConfig={adminConfig}
          />

          {/* Main Content Area: Public Vacation Workbook, 6-Cut Concept Sheet, or Exact PC/A4 Worksheet */}
          <main className="flex-1 pb-8 print:p-0 print:m-0 print:min-h-0 print:flex-none">
            {isActiveVacationView ? (
              <PublicVacationView
                vacationState={publicVacation}
                headerConfig={headerConfig}
                onOpenPrintModal={handleOpenPrintModal}
              />
            ) : isConceptView && activeConceptSheet ? (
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
                onOpenAnswerQr={handleOpenInAppAnswerQr}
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

          {/* Single-Page & Vacation Print Options Modal */}
          <PrintOptionsModal
            isOpen={isPrintModalOpen}
            onClose={() => setIsPrintModalOpen(false)}
            onConfirmPrint={handleConfirmPrint}
            showFirstTargetExampleDefault={showFirstTargetExample}
            supportsAnswerQr={isAnswerQrPilotWorksheet(currentTarget.id, worksheetMode)}
            vacationMode={isActiveVacationView}
            vacationGradeLabel={publicVacation.gradeTermLabel}
            vacationSheetCount={publicVacation.resolvedBundleSheets.length}
            onConfirmVacationPrint={handleConfirmVacationPrint}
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
          {resolvedPrintJob.vacationCover && (
            <VacationCoverSheet
              gradeTerm={resolvedPrintJob.vacationCover.gradeTerm}
              gradeTermLabel={resolvedPrintJob.vacationCover.gradeTermLabel}
              title={resolvedPrintJob.vacationCover.title}
              coverStyle={resolvedPrintJob.vacationCover.coverStyle}
              gradeLabel={resolvedPrintJob.vacationCover.gradeLabel}
              showNameLine={resolvedPrintJob.vacationCover.showNameLine}
              showJman={resolvedPrintJob.vacationCover.showJman}
              schoolName={resolvedPrintJob.vacationCover.schoolName}
              studentGradeText={resolvedPrintJob.vacationCover.studentGradeText}
              studentName={resolvedPrintJob.vacationCover.studentName}
              tocGroups={resolvedPrintJob.vacationCover.tocGroups}
              totalWorksheetPages={resolvedPrintJob.vacationCover.totalWorksheetPages}
              isPrintStaging={true}
            />
          )}
          {resolvedPrintJob.sheets.map(sheet => (
            <WorksheetView
              key={sheet.key}
              problems={sheet.problems}
              target={sheet.target}
              showAllAnswers={sheet.showAllAnswers}
              showFirstTargetExample={sheet.showFirstTargetExample}
              forcedExampleProblemId={sheet.forcedExampleProblemId}
              setShowAllAnswers={() => {}}
              includeTeacherAnswerPrint={sheet.includeTeacherAnswerPrint}
              setIncludeTeacherAnswerPrint={() => {}}
              onRegenerate={handleRegenerate}
              onPrint={handleOpenPrintModal}
              onDownloadPdf={() => {}}
              isAnswerPrintPage={sheet.isAnswerPrintPage}
              isPrintStaging={true}
              worksheetMode={resolvedPrintJob.mode || worksheetMode}
              headerConfig={headerConfig}
              setBadgeLabel={sheet.setBadgeLabel}
              pregeneratedGrade2Worksheet={sheet.grade2Worksheet}
              customHeaderTitle={sheet.customHeaderTitle}
              customHeaderRight={sheet.customHeaderRight}
              pageNumberLabel={sheet.pageNumberLabel}
              includeAnswerQr={sheet.includeAnswerQr}
            />
          ))}

          {resolvedPrintJob.consolidatedSections &&
            resolvedPrintJob.consolidatedSections.length > 0 && (
              <ConsolidatedAnswerSheet
                title={resolvedPrintJob.consolidatedTitle || currentTarget.shortLabel}
                sections={resolvedPrintJob.consolidatedSections}
                headerConfig={headerConfig}
                defaultBrandLabel={resolvedPrintJob.brandLabel || defaultBrandLabel}
                variant={resolvedPrintJob.consolidatedVariant || 'default'}
              />
            )}
        </div>
      )}

      {/* Hidden Creator-Only PDF Export Staging Area */}
      {activePdfJob && (
        <div
          ref={pdfStagingRef}
          aria-hidden="true"
          className="fixed -left-[12000px] top-0 w-[794px] bg-white -z-10 pointer-events-none no-print"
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
          className="fixed -left-[12000px] top-0 w-[794px] bg-white -z-10 pointer-events-none no-print"
        >
          {unitPdfJob.vacationCover && (
            <VacationCoverSheet
              gradeTerm={unitPdfJob.vacationCover.gradeTerm}
              gradeTermLabel={unitPdfJob.vacationCover.gradeTermLabel}
              title={unitPdfJob.vacationCover.title}
              coverStyle={unitPdfJob.vacationCover.coverStyle}
              gradeLabel={unitPdfJob.vacationCover.gradeLabel}
              showNameLine={unitPdfJob.vacationCover.showNameLine}
              showJman={unitPdfJob.vacationCover.showJman}
              schoolName={unitPdfJob.vacationCover.schoolName}
              studentGradeText={unitPdfJob.vacationCover.studentGradeText}
              studentName={unitPdfJob.vacationCover.studentName}
              tocGroups={unitPdfJob.vacationCover.tocGroups}
              totalWorksheetPages={unitPdfJob.vacationCover.totalWorksheetPages}
              isPrintStaging={true}
            />
          )}
          {unitPdfJob.sheets.map(sheet => (
            <WorksheetView
              key={sheet.key}
              problems={sheet.problems}
              target={sheet.target}
              showAllAnswers={false}
              showFirstTargetExample={sheet.showFirstTargetExample}
              forcedExampleProblemId={sheet.forcedExampleProblemId}
              setShowAllAnswers={() => {}}
              includeTeacherAnswerPrint={false}
              setIncludeTeacherAnswerPrint={() => {}}
              includeAnswerQr={sheet.includeAnswerQr}
              onRegenerate={handleRegenerate}
              onPrint={handleOpenPrintModal}
              onDownloadPdf={() => {}}
              isAnswerPrintPage={false}
              isPrintStaging={true}
              worksheetMode={unitPdfJob.mode}
              headerConfig={headerConfig}
              pregeneratedGrade2Worksheet={sheet.grade2Worksheet}
              customHeaderTitle={sheet.customHeaderTitle}
              customHeaderRight={sheet.customHeaderRight}
              pageNumberLabel={sheet.pageNumberLabel}
            />
          ))}

          {unitPdfJob.consolidatedSections.length > 0 && (
            <ConsolidatedAnswerSheet
              title={unitPdfJob.consolidatedTitle}
              sections={unitPdfJob.consolidatedSections}
              headerConfig={headerConfig}
              defaultBrandLabel={unitPdfJob.brandLabel}
              variant={unitPdfJob.consolidatedVariant || 'default'}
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
