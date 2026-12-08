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

export type VacationCoverStyleId =
  | 'winter_upper'
  | 'summer_upper'
  | 'winter_lower'
  | 'summer_lower';

export interface VacationBundleConfig {
  selectedStepIds: string[];
  coverTitle: string;
  coverSubtitle: string;
  coverStyle: VacationCoverStyleId;
  coverGradeLabel: string;
  showCoverNameLine: boolean;
  showCoverJman: boolean;
  includeCover: boolean;
  includeAnswers: boolean;
}

export interface VacationSheetHeaderMeta {
  customHeaderTitle: string;
  customHeaderRight: string;
  pageNumberLabel: string;
}

const VACATION_STORAGE_PREFIX = 'hb_vacation_bundle_v7_';
const LEGACY_V6_STORAGE_PREFIX = 'hb_vacation_bundle_v6_';
const LEGACY_V5_STORAGE_PREFIX = 'hb_vacation_bundle_v5_';
const LEGACY_V4_STORAGE_PREFIX = 'hb_vacation_bundle_v4_';
const LEGACY_V3_STORAGE_PREFIX = 'hb_vacation_bundle_v3_';
const LEGACY_V2_STORAGE_PREFIX = 'hb_vacation_bundle_v2_';
const LEGACY_VACATION_STORAGE_PREFIX = 'hb_vacation_bundle_v1_';
const VACATION_SELECTED_GRADE_KEY = 'hb_vacation_selected_grade_v1';

export function isValidVacationCoverStyle(
  value: unknown
): value is VacationCoverStyleId {
  return (
    value === 'winter_upper' ||
    value === 'summer_upper' ||
    value === 'winter_lower' ||
    value === 'summer_lower'
  );
}

export function getDefaultCoverStyleForGradeTerm(
  gradeTerm: string
): VacationCoverStyleId {
  const [gStr, tStr] = gradeTerm.split('-');
  const grade = parseInt(gStr || '3', 10);
  const term = parseInt(tStr || '2', 10);
  const isUpper = grade >= 4;
  const isSummer = term === 1;
  if (isUpper && isSummer) return 'summer_upper';
  if (isUpper && !isSummer) return 'winter_upper';
  if (!isUpper && isSummer) return 'summer_lower';
  return 'winter_lower';
}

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
  '6-1': [2, 5],
  '6-2': [3, 6],
};

/**
 * Specific arithmetic-heavy `[종합]` steps extracted from otherwise excluded units
 * (e.g., 5-2 Unit 6 '평균과 가능성' excludes 가능성 but includes '[종합] 평균 구하기와 활용').
 */
export const EXTRA_INCLUDED_VACATION_STEP_IDS: Record<string, string[]> = {
  '2-1': ['unit_2_1_5_step06'],
  '4-1': ['unit_4_1_5_step06', 'unit_4_1_6_step07'],
  '4-2': ['unit_4_2_2_step07', 'unit_4_2_6_step07'],
  '5-2': ['unit_5_2_5_step07', 'unit_5_2_6_step06'],
  '6-1': ['unit_6_1_2_step09', 'unit_6_1_5_step06'],
  '6-2': ['unit_6_2_6_step09'],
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
 * 1. Exclude non-arithmetic units (e.g., 3-1 평면도형, 3-2 원·그림그래프),
 *    except explicitly extracted arithmetic `[종합]` steps in EXTRA_INCLUDED_VACATION_STEP_IDS.
 * 2. From each remaining unit's cumulative steps, pick all `[종합]` worksheets
 *    EXCEPT the final unit-wide `[종합]` worksheet.
 *    (If a unit has only one `[종합]` worksheet, include that single sheet so the unit is represented.)
 */
export function getDefaultVacationStepIds(gradeTerm: string): string[] {
  const units = getUnitsForGrade(gradeTerm, 'cumulative');
  const extraSet = new Set(EXTRA_INCLUDED_VACATION_STEP_IDS[gradeTerm] || []);
  const ids: string[] = [];

  for (const unit of units) {
    if (isNonArithmeticUnit(gradeTerm, unit.id)) {
      for (const step of unit.steps) {
        if (extraSet.has(step.id)) {
          ids.push(step.id);
        }
      }
      continue;
    }
    const compSteps = unit.steps.filter(s => s.title.includes('[종합]'));
    const midComprehensive = compSteps.length > 1 ? compSteps.slice(0, -1) : compSteps;
    for (const step of midComprehensive) {
      ids.push(step.id);
    }
  }

  return ids;
}

export function getDefaultVacationBundleConfig(gradeTerm: string): VacationBundleConfig {
  const [gStr] = gradeTerm.split('-');
  const gradeNum = parseInt(gStr || '3', 10);
  return {
    selectedStepIds: getDefaultVacationStepIds(gradeTerm),
    coverTitle: '해볼, 방학 연산',
    coverSubtitle: '',
    coverStyle: getDefaultCoverStyleForGradeTerm(gradeTerm),
    coverGradeLabel: `${gradeNum}학년`,
    showCoverNameLine: true,
    showCoverJman: true,
    includeCover: true,
    includeAnswers: true,
  };
}

export function loadVacationBundleConfig(gradeTerm: string): VacationBundleConfig {
  const defaults = getDefaultVacationBundleConfig(gradeTerm);
  try {
    const rawV7 = localStorage.getItem(`${VACATION_STORAGE_PREFIX}${gradeTerm}`);
    const rawV6 = !rawV7
      ? localStorage.getItem(`${LEGACY_V6_STORAGE_PREFIX}${gradeTerm}`)
      : null;
    const rawV5 = !rawV7 && !rawV6
      ? localStorage.getItem(`${LEGACY_V5_STORAGE_PREFIX}${gradeTerm}`)
      : null;
    const rawV4 = !rawV7 && !rawV6 && !rawV5
      ? localStorage.getItem(`${LEGACY_V4_STORAGE_PREFIX}${gradeTerm}`)
      : null;
    const rawV3 = !rawV7 && !rawV6 && !rawV5 && !rawV4
      ? localStorage.getItem(`${LEGACY_V3_STORAGE_PREFIX}${gradeTerm}`)
      : null;
    const rawV2 = !rawV7 && !rawV6 && !rawV5 && !rawV4 && !rawV3
      ? localStorage.getItem(`${LEGACY_V2_STORAGE_PREFIX}${gradeTerm}`)
      : null;
    const rawLegacy = !rawV7 && !rawV6 && !rawV5 && !rawV4 && !rawV3 && !rawV2
      ? localStorage.getItem(`${LEGACY_VACATION_STORAGE_PREFIX}${gradeTerm}`)
      : null;
    const raw = rawV7 || rawV6 || rawV5 || rawV4 || rawV3 || rawV2 || rawLegacy;
    if (!raw) return defaults;

    const parsed = JSON.parse(raw) as Partial<VacationBundleConfig>;
    const allUnits = getUnitsForGrade(gradeTerm, 'cumulative');
    const allOrder = allUnits.flatMap(u => u.steps.map(s => s.id));
    const validIds = new Set(allOrder);

    const isV7 = Boolean(rawV7);
    const hasCoverV3 = Boolean(rawV7 || rawV6 || rawV5 || rawV4 || rawV3);

    let filteredIds: string[];
    if (isV7 && Array.isArray(parsed.selectedStepIds)) {
      filteredIds = parsed.selectedStepIds.filter(
        (id): id is string => typeof id === 'string' && validIds.has(id)
      );
      // 4-1 3단원 18차시 개편 마이그레이션: 구 [종합] ID(step08/09/11/12)가 저장된 경우 신 [종합](step15/16)으로 치환
      if (gradeTerm === '4-1') {
        const legacy413Ids = new Set([
          'unit_4_1_3_step08',
          'unit_4_1_3_step09',
          'unit_4_1_3_step11',
          'unit_4_1_3_step12',
        ]);
        const hasLegacy = filteredIds.some(id => legacy413Ids.has(id));
        const hasNewComp =
          filteredIds.includes('unit_4_1_3_step15') ||
          filteredIds.includes('unit_4_1_3_step16') ||
          filteredIds.includes('unit_4_1_3_step17');
        if (hasLegacy && !hasNewComp) {
          let inserted = false;
          const migrated: string[] = [];
          for (const id of filteredIds) {
            if (legacy413Ids.has(id)) {
              if (!inserted) {
                migrated.push('unit_4_1_3_step15', 'unit_4_1_3_step16');
                inserted = true;
              }
            } else {
              migrated.push(id);
            }
          }
          filteredIds = migrated;
        }
      }
    } else {
      // v6 이하 -> v7 마이그레이션: 확충된 9~11장 표준 방학연산 구성을 기본 적용 (표지 설정 유지)
      filteredIds = defaults.selectedStepIds;
    }

    return {
      selectedStepIds: filteredIds,
      coverTitle:
        hasCoverV3 && typeof parsed.coverTitle === 'string' && parsed.coverTitle.trim()
          ? parsed.coverTitle
          : defaults.coverTitle,
      coverSubtitle: '',
      coverStyle: isValidVacationCoverStyle(parsed.coverStyle)
        ? parsed.coverStyle
        : defaults.coverStyle,
      coverGradeLabel:
        hasCoverV3 && typeof parsed.coverGradeLabel === 'string'
          ? parsed.coverGradeLabel
          : defaults.coverGradeLabel,
      showCoverNameLine:
        typeof parsed.showCoverNameLine === 'boolean'
          ? parsed.showCoverNameLine
          : defaults.showCoverNameLine,
      showCoverJman:
        typeof parsed.showCoverJman === 'boolean'
          ? parsed.showCoverJman
          : defaults.showCoverJman,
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
  const extraSet = new Set(EXTRA_INCLUDED_VACATION_STEP_IDS[gradeTerm] || []);
  const arithmeticUnits: QuickUnitConfig[] = [];
  const excludedUnits: QuickUnitConfig[] = [];
  for (const u of units) {
    const hasExtraIncluded = u.steps.some(s => extraSet.has(s.id));
    if (isNonArithmeticUnit(gradeTerm, u.id) && !hasExtraIncluded) {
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
