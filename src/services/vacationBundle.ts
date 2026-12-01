/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ALL_GRADE_TERM_TABS, getUnitsForGrade, QuickUnitConfig } from './unitCatalog';
import { TargetAnalysis } from '../types/math';

export interface VacationBundleItemMeta {
  unitId: number;
  unitShortName: string;
  step: TargetAnalysis;
}

export interface VacationBundleConfig {
  selectedStepIds: string[];
  coverTitle: string;
  coverSubtitle: string;
  includeCover: boolean;
  includeAnswers: boolean;
}

export interface VacationSheetHeaderMeta {
  customHeaderTitle: string;
  customHeaderRight: string;
  pageNumberLabel: string;
}

const VACATION_STORAGE_PREFIX = 'hb_vacation_bundle_v2_';
const LEGACY_VACATION_STORAGE_PREFIX = 'hb_vacation_bundle_v1_';
const VACATION_SELECTED_GRADE_KEY = 'hb_vacation_selected_grade_v1';

/**
 * Non-arithmetic units excluded by default per grade-term:
 * - 3-1: 2. 평면도형
 * - 3-2: 3. 원, 6. 그림그래프
 * (Excluded units remain accessible under the "비연산 제외 단원" accordion if a teacher wants to include them.)
 */
export const EXCLUDED_NON_ARITHMETIC_UNITS: Record<string, number[]> = {
  '1-1': [2],
  '1-2': [3],
  '2-1': [2, 5],
  '2-2': [5, 6],
  '3-1': [2],
  '3-2': [3, 6],
  '4-1': [4, 5, 6],
  '4-2': [2, 4, 5, 6],
  '5-1': [3],
  '5-2': [3, 5, 6],
  '6-1': [2, 4, 5],
  '6-2': [3, 4, 6],
};

export function isNonArithmeticUnit(gradeTerm: string, unitId: number): boolean {
  const excluded = EXCLUDED_NON_ARITHMETIC_UNITS[gradeTerm] || [];
  return excluded.includes(unitId);
}

export function getGradeTermLabelKorean(gradeTerm: string): string {
  const [g, t] = gradeTerm.split('-');
  if (!g || !t) return gradeTerm;
  return `${g}학년 ${t}학기`;
}

export function isValidVacationGradeTerm(gradeTerm: string | null | undefined): gradeTerm is string {
  if (!gradeTerm) return false;
  return ALL_GRADE_TERM_TABS.some(t => t.id === gradeTerm);
}

export function loadSelectedVacationGradeTerm(fallback = '3-2'): string {
  try {
    const saved = localStorage.getItem(VACATION_SELECTED_GRADE_KEY);
    if (isValidVacationGradeTerm(saved)) return saved;
  } catch {
    // Ignore storage errors
  }
  return isValidVacationGradeTerm(fallback) ? fallback : '3-2';
}

export function saveSelectedVacationGradeTerm(gradeTerm: string): void {
  if (!isValidVacationGradeTerm(gradeTerm)) return;
  try {
    localStorage.setItem(VACATION_SELECTED_GRADE_KEY, gradeTerm);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Default auto-selection rule for every grade-term (1-1 through 6-2):
 * 1. Exclude non-arithmetic units (e.g., 3-1 평면도형, 3-2 원·그림그래프).
 * 2. From each remaining unit's cumulative steps, pick all `[종합]` worksheets
 *    EXCEPT the final unit-wide `[종합]` worksheet.
 *    (If a unit has only one `[종합]` worksheet, include that single sheet so the unit is represented.)
 */
export function getDefaultVacationStepIds(gradeTerm: string): string[] {
  const units = getUnitsForGrade(gradeTerm, 'cumulative');
  const ids: string[] = [];

  for (const unit of units) {
    if (isNonArithmeticUnit(gradeTerm, unit.id)) continue;
    const compSteps = unit.steps.filter(s => s.title.includes('[종합]'));
    const midComprehensive = compSteps.length > 1 ? compSteps.slice(0, -1) : compSteps;
    for (const step of midComprehensive) {
      ids.push(step.id);
    }
  }

  return ids;
}

export function getDefaultVacationBundleConfig(gradeTerm: string): VacationBundleConfig {
  const label = getGradeTermLabelKorean(gradeTerm);
  return {
    selectedStepIds: getDefaultVacationStepIds(gradeTerm),
    coverTitle: `${label} 연산 총복습`,
    coverSubtitle: '하루 한 장, 잊을 틈 없는 방학 누적연산 워크북',
    includeCover: true,
    includeAnswers: true,
  };
}

export function loadVacationBundleConfig(gradeTerm: string): VacationBundleConfig {
  const defaults = getDefaultVacationBundleConfig(gradeTerm);
  try {
    const rawV2 = localStorage.getItem(`${VACATION_STORAGE_PREFIX}${gradeTerm}`);
    const rawLegacy = !rawV2
      ? localStorage.getItem(`${LEGACY_VACATION_STORAGE_PREFIX}${gradeTerm}`)
      : null;
    const raw = rawV2 || rawLegacy;
    if (!raw) return defaults;

    const parsed = JSON.parse(raw) as Partial<VacationBundleConfig>;
    const allUnits = getUnitsForGrade(gradeTerm, 'cumulative');
    const allOrder = allUnits.flatMap(u => u.steps.map(s => s.id));
    const validIds = new Set(allOrder);

    let filteredIds = Array.isArray(parsed.selectedStepIds)
      ? parsed.selectedStepIds.filter(
          (id): id is string => typeof id === 'string' && validIds.has(id)
        )
      : defaults.selectedStepIds;

    // v1 -> v2 마이그레이션: 새로 추가된 3-2 4단원 [종합] 분수만큼은 얼마(unit4_step13)를 단원 순서에 맞춰 자동 포함
    if (!rawV2 && rawLegacy && gradeTerm === '3-2' && !filteredIds.includes('unit4_step13')) {
      filteredIds = [...filteredIds, 'unit4_step13'].sort(
        (a, b) => allOrder.indexOf(a) - allOrder.indexOf(b)
      );
    }

    return {
      selectedStepIds: filteredIds,
      coverTitle:
        typeof parsed.coverTitle === 'string' && parsed.coverTitle.trim()
          ? parsed.coverTitle
          : defaults.coverTitle,
      coverSubtitle:
        typeof parsed.coverSubtitle === 'string'
          ? parsed.coverSubtitle
          : defaults.coverSubtitle,
      includeCover:
        typeof parsed.includeCover === 'boolean' ? parsed.includeCover : defaults.includeCover,
      includeAnswers:
        typeof parsed.includeAnswers === 'boolean'
          ? parsed.includeAnswers
          : defaults.includeAnswers,
    };
  } catch {
    return defaults;
  }
}

export function saveVacationBundleConfig(
  gradeTerm: string,
  config: VacationBundleConfig
): void {
  try {
    localStorage.setItem(`${VACATION_STORAGE_PREFIX}${gradeTerm}`, JSON.stringify(config));
  } catch {
    // Ignore storage errors
  }
}

export function resolveVacationBundleItems(
  gradeTerm: string,
  selectedStepIds: string[]
): VacationBundleItemMeta[] {
  const units = getUnitsForGrade(gradeTerm, 'cumulative');
  const lookup = new Map<string, VacationBundleItemMeta>();
  for (const unit of units) {
    for (const step of unit.steps) {
      lookup.set(step.id, {
        unitId: unit.id,
        unitShortName: unit.shortName,
        step,
      });
    }
  }
  const items: VacationBundleItemMeta[] = [];
  for (const id of selectedStepIds) {
    const found = lookup.get(id);
    if (found) items.push(found);
  }
  return items;
}

export function cleanStepTitleForVacation(rawTitle: string): string {
  return rawTitle
    .replace(/^\d-\d\s+[^·]+·\s*/g, '')
    .replace(/^[①-⑳]\s*(\d+\.\s*)?/, '')
    .replace(/^\[종합\]\s*/, '')
    .replace(/^\d+\.\s*/, '')
    .trim();
}

export function buildVacationSheetHeader(
  gradeTerm: string,
  unitShortName: string,
  step: TargetAnalysis,
  pageIndex: number,
  totalPages: number
): VacationSheetHeaderMeta {
  const cleanStep = cleanStepTitleForVacation(step.shortLabel || step.title);
  const pageNo = pageIndex + 1;
  const paddedDay = String(pageNo).padStart(2, '0');
  const gradeShort = `${gradeTerm} 연산 총복습`;

  return {
    customHeaderTitle: `${gradeShort} | ${unitShortName} · ${cleanStep}`,
    customHeaderRight: `DAY ${paddedDay}`,
    pageNumberLabel: `${getGradeTermLabelKorean(gradeTerm)} 방학 총복습 · ${pageNo} / ${totalPages}쪽`,
  };
}

export interface VacationCoverUnitSummary {
  unitShortName: string;
  stepLabels: string[];
  startPage: number;
  endPage: number;
}

/**
 * Groups selected vacation items by consecutive unit spans for the cover page table of contents.
 */
export function buildVacationCoverToc(
  items: VacationBundleItemMeta[]
): VacationCoverUnitSummary[] {
  const groups: VacationCoverUnitSummary[] = [];
  items.forEach((item, idx) => {
    const pageNo = idx + 1;
    const cleanLabel = cleanStepTitleForVacation(item.step.shortLabel || item.step.title);
    const prev = groups[groups.length - 1];
    if (prev && prev.unitShortName === item.unitShortName) {
      prev.stepLabels.push(cleanLabel);
      prev.endPage = pageNo;
    } else {
      groups.push({
        unitShortName: item.unitShortName,
        stepLabels: [cleanLabel],
        startPage: pageNo,
        endPage: pageNo,
      });
    }
  });
  return groups;
}

export function getUnitGroupsForVacationPicker(gradeTerm: string): {
  arithmeticUnits: QuickUnitConfig[];
  excludedUnits: QuickUnitConfig[];
} {
  const units = getUnitsForGrade(gradeTerm, 'cumulative');
  const arithmeticUnits: QuickUnitConfig[] = [];
  const excludedUnits: QuickUnitConfig[] = [];
  for (const u of units) {
    if (isNonArithmeticUnit(gradeTerm, u.id)) {
      excludedUnits.push(u);
    } else {
      arithmeticUnits.push(u);
    }
  }
  return { arithmeticUnits, excludedUnits };
}

export interface VacationGradeSummary {
  id: string;
  label: string;
  defaultCount: number;
  savedCount: number;
}

export function getAllVacationGradeSummaries(): VacationGradeSummary[] {
  return ALL_GRADE_TERM_TABS.map(tab => {
    const defaults = getDefaultVacationStepIds(tab.id);
    const saved = loadVacationBundleConfig(tab.id);
    return {
      id: tab.id,
      label: tab.label,
      defaultCount: defaults.length,
      savedCount: saved.selectedStepIds.length,
    };
  });
}
