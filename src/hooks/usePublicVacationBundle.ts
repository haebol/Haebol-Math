/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Problem } from '../types/math';
import { generateProblemsByMode } from '../services/generator';
import {
  getGrade2Worksheet,
  Grade2WorksheetData,
} from '../services/multiplicationGrade2';
import {
  buildVacationCoverToc,
  buildVacationSheetHeader,
  cleanStepTitleForVacation,
  formatVacationDropdownTitle,
  getDefaultCoverStyleForGradeTerm,
  getDefaultVacationStepIds,
  getVacationAtomicLessonTitle,
  resolveVacationBundleItems,
  VacationCoverStyleId,
  VacationCoverUnitSummary,
} from '../services/vacationBundle';
import {
  getLocalizedStepTitle,
  getLocalizedUnitShortName,
  useI18n,
} from '../services/i18n';
import {
  VacationBundleExportPayload,
  VacationBundleSheetData,
} from '../components/VacationBundleTab';
import { AnswerSheetSection } from '../components/ConsolidatedAnswerSheet';

export type PublicVacationPageTarget =
  | { kind: 'cover' }
  | { kind: 'sheet'; stepId: string }
  | { kind: 'answers' };

export interface PublicVacationPageItem {
  id: string;
  target: PublicVacationPageTarget;
  label: string;
  meta?: string;
}

export interface PublicVacationBundleState {
  gradeTerm: string;
  gradeTermLabel: string;
  gradeNum: string;
  coverStyle: VacationCoverStyleId;
  setCoverStyle: (style: VacationCoverStyleId) => void;
  schoolName: string;
  setSchoolName: (val: string) => void;
  studentName: string;
  setStudentName: (val: string) => void;
  previewPages: PublicVacationPageItem[];
  activePageIndex: number;
  activePage: PublicVacationPageItem | null;
  activeSheetData: VacationBundleSheetData | null;
  isOnWorksheetPage: boolean;
  setPreviewTarget: (target: PublicVacationPageTarget) => void;
  goPrevPage: () => void;
  goNextPage: () => void;
  showAnswers: boolean;
  setShowAnswers: (val: boolean) => void;
  tocGroups: VacationCoverUnitSummary[];
  resolvedBundleSheets: VacationBundleSheetData[];
  consolidatedAnswerSections: AnswerSheetSection[];
  regenerateAll: () => void;
  buildExportPayload: (opts: {
    includeCover: boolean;
    includeAnswers: boolean;
  }) => VacationBundleExportPayload;
}

function extractGrade2Answers(ws: Grade2WorksheetData): AnswerSheetSection['answers'] {
  const items: AnswerSheetSection['answers'] = [];
  for (const sec of ws.sections) {
    for (const item of sec.items) {
      items.push({ num: item.id, answerStr: String(item.answer) });
    }
  }
  return items;
}

/**
 * Shared state hook for the public-facing Vacation Review Workbook view.
 * Connects Row 3 controls (Cover Picker, School, Name, Page Navigator, Answer Toggle, Regenerate),
 * Row 1 Print Modal (Include Cover, Include Answers, Print All), and the A4 stage cleanly.
 */
export function usePublicVacationBundle(
  gradeTerm: string,
  enabled: boolean
): PublicVacationBundleState {
  const { lang, t } = useI18n();
  const gradeTermLabel = t.gradeLabelFull(gradeTerm);
  const gradeNum = gradeTerm.split('-')[0] || '3';

  const [coverStyle, setCoverStyleState] = useState<VacationCoverStyleId>(() =>
    getDefaultCoverStyleForGradeTerm(gradeTerm)
  );
  const [schoolName, setSchoolNameState] = useState<string>('');
  const [studentName, setStudentNameState] = useState<string>('');
  const [problemsMap, setProblemsMap] = useState<Record<string, Problem[]>>({});
  const [grade2Map, setGrade2Map] = useState<Record<string, Grade2WorksheetData>>({});
  const [previewTarget, setPreviewTarget] = useState<PublicVacationPageTarget>({
    kind: 'cover',
  });
  const [showAnswers, setShowAnswers] = useState<boolean>(false);

  // Sync default cover style & reset preview page when gradeTerm changes
  useEffect(() => {
    setCoverStyleState(getDefaultCoverStyleForGradeTerm(gradeTerm));
    setPreviewTarget({ kind: 'cover' });
    setShowAnswers(false);
  }, [gradeTerm]);

  const defaultStepIds = useMemo(
    () => (enabled ? getDefaultVacationStepIds(gradeTerm) : []),
    [gradeTerm, enabled]
  );

  const bundleItems = useMemo(
    () => (enabled ? resolveVacationBundleItems(gradeTerm, defaultStepIds) : []),
    [gradeTerm, defaultStepIds, enabled]
  );

  const tocGroups = useMemo(
    () => buildVacationCoverToc(bundleItems),
    [bundleItems]
  );

  // Lazily generate & cache problems when Vacation mode is active so preview & print match 1:1
  useEffect(() => {
    if (!enabled || bundleItems.length === 0) return;

    setProblemsMap(prev => {
      let changed = false;
      const next = { ...prev };
      for (const item of bundleItems) {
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
      for (const item of bundleItems) {
        if (item.step.id.startsWith('g2_') && !next[item.step.id]) {
          next[item.step.id] = getGrade2Worksheet(item.step.id);
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [bundleItems, enabled]);

  const resolvedBundleSheets = useMemo<VacationBundleSheetData[]>(() => {
    if (!enabled) return [];
    const total = bundleItems.length;
    return bundleItems.map((item, idx) => {
      const localizedUnit = getLocalizedUnitShortName(
        gradeTerm,
        item.unitId,
        item.unitShortName,
        lang
      );
      const koCleanTitle = item.atomicTitle.lessonTitle;
      const localizedStep = cleanStepTitleForVacation(
        getLocalizedStepTitle(item.step.id, koCleanTitle, lang)
      );
      const headerMeta = buildVacationSheetHeader(
        gradeTerm,
        item.unitShortName,
        item.step,
        idx,
        total,
        item.atomicTitle
      );
      const localizedHeaderTitle =
        lang === 'ko'
          ? headerMeta.customHeaderTitle
          : t.vacationHeaderTitle(gradeTerm, localizedUnit, localizedStep);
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
        unitShortName: localizedUnit,
        target: item.step,
        problems: probs,
        grade2Worksheet: g2Data,
        customHeaderTitle: localizedHeaderTitle,
        customHeaderRight: headerMeta.customHeaderRight,
        pageNumberLabel: headerMeta.pageNumberLabel,
      };
    });
  }, [bundleItems, problemsMap, grade2Map, gradeTerm, enabled, lang, t]);

  const consolidatedAnswerSections = useMemo<AnswerSheetSection[]>(() => {
    return resolvedBundleSheets.map((sheet, idx) => {
      const koCleanTitle = getVacationAtomicLessonTitle(sheet.target);
      const localizedTitle =
        lang === 'ko'
          ? koCleanTitle
          : cleanStepTitleForVacation(getLocalizedStepTitle(sheet.target.id, koCleanTitle, lang));
      const pageLabel = t.vacationPageNumLabel(idx + 1);
      return {
        label: `DAY ${String(idx + 1).padStart(2, '0')} · ${localizedTitle}`,
        subLabel: `${sheet.unitShortName} (${pageLabel})`,
        pageLabel,
        answers: sheet.grade2Worksheet
          ? extractGrade2Answers(sheet.grade2Worksheet)
          : sheet.problems.map(p => ({ num: p.id, answerStr: p.answerStr })),
      };
    });
  }, [resolvedBundleSheets, lang, t]);

  const previewPages = useMemo<PublicVacationPageItem[]>(() => {
    if (!enabled) return [];
    const pages: PublicVacationPageItem[] = [
      {
        id: 'cover',
        target: { kind: 'cover' },
        label: t.vacationCoverPageLabel,
        meta: t.vacationCoverPageMeta,
      },
    ];

    bundleItems.forEach((item, idx) => {
      const koCleanTitle = item.atomicTitle.lessonTitle;
      const cleanTitle = cleanStepTitleForVacation(
        getLocalizedStepTitle(item.step.id, koCleanTitle, lang)
      );
      const localizedUnit = getLocalizedUnitShortName(
        gradeTerm,
        item.unitId,
        item.unitShortName,
        lang
      );
      pages.push({
        id: `sheet:${item.step.id}`,
        target: { kind: 'sheet', stepId: item.step.id },
        label:
          lang === 'ko'
            ? formatVacationDropdownTitle(item.atomicTitle)
            : `DAY ${String(idx + 1).padStart(2, '0')} · ${cleanTitle}`,
        meta: lang === 'ko' ? `DAY ${String(idx + 1).padStart(2, '0')}` : localizedUnit,
      });
    });

    if (bundleItems.length > 0) {
      pages.push({
        id: 'answers',
        target: { kind: 'answers' },
        label: t.vacationAnswerPageLabel(bundleItems.length),
        meta: t.vacationAnswerPageMeta,
      });
    }

    return pages;
  }, [bundleItems, enabled, gradeTerm, lang, t]);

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
  const activeStepId =
    activePage?.target.kind === 'sheet' ? activePage.target.stepId : null;
  const activeSheetData = activeStepId
    ? resolvedBundleSheets.find(s => s.stepId === activeStepId) || null
    : null;
  const isOnWorksheetPage = activePage?.target.kind === 'sheet';

  const setCoverStyle = useCallback((style: VacationCoverStyleId) => {
    setCoverStyleState(style);
    setPreviewTarget({ kind: 'cover' });
  }, []);

  const setSchoolName = useCallback((val: string) => {
    setSchoolNameState(val);
    setPreviewTarget({ kind: 'cover' });
  }, []);

  const setStudentName = useCallback((val: string) => {
    setStudentNameState(val);
    setPreviewTarget({ kind: 'cover' });
  }, []);

  const goPrevPage = useCallback(() => {
    if (activePageIndex <= 0) return;
    setPreviewTarget(previewPages[activePageIndex - 1].target);
  }, [activePageIndex, previewPages]);

  const goNextPage = useCallback(() => {
    if (activePageIndex >= previewPages.length - 1) return;
    setPreviewTarget(previewPages[activePageIndex + 1].target);
  }, [activePageIndex, previewPages]);

  const regenerateAll = useCallback(() => {
    if (bundleItems.length === 0) return;
    setProblemsMap(prev => {
      const next = { ...prev };
      for (const item of bundleItems) {
        if (!item.step.id.startsWith('g2_')) {
          next[item.step.id] = generateProblemsByMode(item.step, 'cumulative');
        }
      }
      return next;
    });
    setGrade2Map(prev => {
      const next = { ...prev };
      for (const item of bundleItems) {
        if (item.step.id.startsWith('g2_')) {
          next[item.step.id] = getGrade2Worksheet(item.step.id);
        }
      }
      return next;
    });
  }, [bundleItems]);

  const buildExportPayload = useCallback(
    (opts: { includeCover: boolean; includeAnswers: boolean }): VacationBundleExportPayload => ({
      gradeTerm,
      gradeTermLabel,
      coverTitle: t.vacationCoverDefaultTitle,
      coverSubtitle: '',
      coverStyle,
      coverGradeLabel: t.vacationCoverGradeOnly(gradeNum),
      showCoverNameLine: true,
      showCoverJman: true,
      coverSchoolName: schoolName.trim(),
      coverStudentGrade: schoolName.trim() || studentName.trim() ? gradeNum : '',
      coverStudentName: studentName.trim(),
      includeCover: opts.includeCover,
      includeAnswers: opts.includeAnswers,
      tocGroups,
      sheets: resolvedBundleSheets,
    }),
    [
      gradeTerm,
      gradeTermLabel,
      coverStyle,
      gradeNum,
      schoolName,
      studentName,
      tocGroups,
      resolvedBundleSheets,
      t,
    ]
  );

  return {
    gradeTerm,
    gradeTermLabel,
    gradeNum,
    coverStyle,
    setCoverStyle,
    schoolName,
    setSchoolName,
    studentName,
    setStudentName,
    previewPages,
    activePageIndex,
    activePage,
    activeSheetData,
    isOnWorksheetPage,
    setPreviewTarget,
    goPrevPage,
    goNextPage,
    showAnswers,
    setShowAnswers,
    tocGroups,
    resolvedBundleSheets,
    consolidatedAnswerSections,
    regenerateAll,
    buildExportPayload,
  };
}
