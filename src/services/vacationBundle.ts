/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ALL_GRADE_TERM_TABS, getUnitsForGrade, QuickUnitConfig } from './unitCatalog';
import { TargetAnalysis } from '../types/math';
import { getCircledNumber } from '../utils/stepLabel';

export interface VacationAtomicTitle {
  /** 단원 번호 (예: 1, 2, 4, 5, 6) */
  unitNumber: number;
  /** 번호가 빠진 순수 단원명 (예: '100까지의 수', '분수의 덧셈과 뺄셈') */
  unitName: string;
  /** 묶음 내 동일 단원 2장 이상일 때 ①~⑳, 1장뿐이면 null (':' 구분 기호 자동 적용) */
  circleNumber: string | null;
  /** 정제된 방학연산 대표 차시명 */
  lessonTitle: string;
}

export interface VacationBundleItemMeta {
  unitId: number;
  unitShortName: string;
  step: TargetAnalysis;
  atomicTitle: VacationAtomicTitle;
}

export type VacationCoverStyleId =
  | 'winter_upper'
  | 'summer_upper'
  | 'winter_middle'
  | 'summer_middle'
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
    value === 'winter_middle' ||
    value === 'summer_middle' ||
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
  const isSummer = term === 1;
  if (grade >= 5) {
    return isSummer ? 'summer_upper' : 'winter_upper';
  }
  if (grade >= 3) {
    return isSummer ? 'summer_middle' : 'winter_middle';
  }
  return isSummer ? 'summer_lower' : 'winter_lower';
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
 * 2학기 6개 및 1-1 방학연산 규격 개편 완료 학기 레지스트리
 */
export const VACATION_POLISHED_GRADES: ReadonlySet<string> = new Set([
  '1-1',
  '1-2',
  '2-2',
  '3-2',
  '4-2',
  '5-2',
  '6-2',
]);

export function isVacationGradePolished(gradeTerm: string): boolean {
  return VACATION_POLISHED_GRADES.has(gradeTerm);
}

/**
 * Specific arithmetic-heavy `[종합]` steps extracted from otherwise excluded units
 * (e.g., 5-2 Unit 6 '평균과 가능성' excludes 가능성 but includes '[종합] 평균 구하기와 활용')
 * or additional final comprehensive steps included to complete a balanced 10-page workbook.
 */
export const EXTRA_INCLUDED_VACATION_STEP_IDS: Record<string, string[]> = {
  '1-1': ['unit_1_1_3_step09'],
  '2-1': ['unit_2_1_5_step06'],
  '4-1': ['unit_4_1_5_step06', 'unit_4_1_6_step07'],
  '4-2': ['unit_4_2_2_step07', 'unit_4_2_4_step08', 'unit_4_2_6_step07'],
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
    const lastCompTitle = compSteps[compSteps.length - 1]?.title || '';
    const isLastUnitWide = /단원|전체|총괄/.test(lastCompTitle);
    const midComprehensive =
      compSteps.length > 1 && isLastUnitWide ? compSteps.slice(0, -1) : compSteps;
    for (const step of midComprehensive) {
      ids.push(step.id);
    }
    // Include explicitly opted-in final comprehensive step (e.g., 1-1 Unit 3 step09 -> 10-page workbook)
    if (compSteps.length > 1 && isLastUnitWide) {
      const lastStep = compSteps[compSteps.length - 1];
      if (lastStep && extraSet.has(lastStep.id) && !ids.includes(lastStep.id)) {
        ids.push(lastStep.id);
      }
    }
  }

  return ids;
}

export function getDefaultVacationBundleConfig(gradeTerm: string): VacationBundleConfig {
  const [gStr] = gradeTerm.split('-');
  const gradeNum = parseInt(gStr || '3', 10);
  return {
    selectedStepIds: getDefaultVacationStepIds(gradeTerm),
    coverTitle: '해볼 방학 연산',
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
      // 1-1 방학연산 10쪽 규격 마이그레이션: 3단원 '덧셈과 뺄셈 혼합'(unit_1_1_3_step09) 자동 포함
      if (
        gradeTerm === '1-1' &&
        filteredIds.includes('unit_1_1_3_step11') &&
        !filteredIds.includes('unit_1_1_3_step09') &&
        filteredIds.length === 9
      ) {
        const idx11 = filteredIds.indexOf('unit_1_1_3_step11');
        filteredIds.splice(idx11 + 1, 0, 'unit_1_1_3_step09');
      }
      // 1-2 5단원 시계 보기 [종합] 2장 통일 마이그레이션 (step06 시각 읽기 + step07 시계 바늘 그리기)
      if (gradeTerm === '1-2') {
        const hadOldStep08 = parsed.selectedStepIds.includes('unit_1_2_5_step08');
        if (
          (hadOldStep08 || filteredIds.includes('unit_1_2_5_step06')) &&
          !filteredIds.includes('unit_1_2_5_step07')
        ) {
          const idx06 = filteredIds.indexOf('unit_1_2_5_step06');
          if (idx06 >= 0) {
            filteredIds.splice(idx06 + 1, 0, 'unit_1_2_5_step07');
          } else {
            filteredIds.push('unit_1_2_5_step06', 'unit_1_2_5_step07');
          }
        }
      }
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
      // 4-2 방학연산 10쪽 목차 재편 마이그레이션: 4단원 사각형(unit_4_2_4_step08) 1장 복원
      if (
        gradeTerm === '4-2' &&
        !filteredIds.includes('unit_4_2_4_step08') &&
        filteredIds.includes('unit_4_2_6_step07') &&
        filteredIds.length === 9
      ) {
        const idxPoly = filteredIds.indexOf('unit_4_2_6_step07');
        filteredIds.splice(idxPoly, 0, 'unit_4_2_4_step08');
      }
      // 5-2 4단원 · 6-1 3단원 · 6-2 2단원 개편 마이그레이션: 구 [종합] ID가 저장된 경우 신 [종합] ID로 치환
      const decimalUnitMigrations: Record<
        string,
        { legacyIds: Set<string>; newAllIds: Set<string>; replacementIds: string[] }
      > = {
        '5-2': {
          legacyIds: new Set(['unit_5_2_4_step07', 'unit_5_2_4_step08', 'unit_5_2_4_step09']),
          newAllIds: new Set(['unit_5_2_4_step11', 'unit_5_2_4_step12']),
          replacementIds: ['unit_5_2_4_step10', 'unit_5_2_4_step11'],
        },
        '6-1': {
          legacyIds: new Set(['unit_6_1_3_step07', 'unit_6_1_3_step08']),
          newAllIds: new Set(['unit_6_1_3_step10', 'unit_6_1_3_step11']),
          replacementIds: ['unit_6_1_3_step09', 'unit_6_1_3_step10', 'unit_6_1_3_step11'],
        },
        '6-2': {
          legacyIds: new Set([
            'unit_6_2_2_step07',
            'unit_6_2_2_step08',
            'unit_6_2_2_step09',
            'unit_6_2_2_step10',
          ]),
          newAllIds: new Set(['unit_6_2_2_step11', 'unit_6_2_2_step12', 'unit_6_2_2_step13']),
          replacementIds: ['unit_6_2_2_step11', 'unit_6_2_2_step12', 'unit_6_2_2_step13'],
        },
      };
      const decMig = decimalUnitMigrations[gradeTerm];
      if (decMig) {
        const hasLegacy = filteredIds.some(id => decMig.legacyIds.has(id));
        const hasNewComp = filteredIds.some(id => decMig.newAllIds.has(id));
        if (hasLegacy && !hasNewComp) {
          const removeSet = new Set([
            ...decMig.legacyIds,
            ...(gradeTerm === '5-2' ? ['unit_5_2_4_step10'] : []),
            ...(gradeTerm === '6-1' ? ['unit_6_1_3_step09'] : []),
          ]);
          let inserted = false;
          const migrated: string[] = [];
          for (const id of filteredIds) {
            if (removeSet.has(id)) {
              if (!inserted) {
                migrated.push(...decMig.replacementIds);
                inserted = true;
              }
            } else {
              migrated.push(id);
            }
          }
          filteredIds = migrated;
        }
      }
      // 5-2 방학연산 10쪽 재편 마이그레이션: [특화] 차시 제거 + 2단원 '세 분수의 곱셈'(step11) 및 5단원 '모서리 길이의 합'(step07) 자동 포함
      if (gradeTerm === '5-2') {
        filteredIds = filteredIds.filter(id => !id.endsWith('_special'));
        if (
          filteredIds.includes('unit_5_2_2_step10') &&
          !filteredIds.includes('unit_5_2_2_step11')
        ) {
          const idx10 = filteredIds.indexOf('unit_5_2_2_step10');
          filteredIds.splice(idx10 + 1, 0, 'unit_5_2_2_step11');
        }
        if (
          filteredIds.includes('unit_5_2_6_step06') &&
          !filteredIds.includes('unit_5_2_5_step07')
        ) {
          const idx6 = filteredIds.indexOf('unit_5_2_6_step06');
          filteredIds.splice(idx6, 0, 'unit_5_2_5_step07');
        }
      }
    } else {
      // v6 이하 -> v7 마이그레이션: 확충된 9~11장 표준 방학연산 구성을 기본 적용 (표지 설정 유지)
      filteredIds = defaults.selectedStepIds;
    }

    return {
      selectedStepIds: filteredIds,
      coverTitle:
        hasCoverV3 &&
        typeof parsed.coverTitle === 'string' &&
        parsed.coverTitle.trim() &&
        parsed.coverTitle.trim() !== '해볼, 방학 연산'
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

/**
 * 방학연산 공식 정제 차시명 단일 소스 (Single Source of Truth)
 * - 단원명 중복 제거, 수학 기호(−, ×, ÷, ↔, ·) 통일, A4 인쇄 헤더 한 줄 최적화 반영
 */
export const VACATION_ATOMIC_LESSON_TITLES: Record<string, string> = {
  // 1학년 1학기 (10장)
  unit_1_1_1_step07: '1~9 세기·크기 비교',
  unit_1_1_1_step08: '순서·1 큰 수·1 작은 수',
  unit_1_1_3_step10: '모으기와 가르기',
  unit_1_1_3_step07: '9 이하의 덧셈',
  unit_1_1_3_step08: '9 이하의 뺄셈',
  unit_1_1_3_step11: '0이 있는 계산·덧뺄셈 관계',
  unit_1_1_3_step09: '덧셈과 뺄셈 혼합',
  unit_1_1_4_step05: '길이·무게·넓이·들이 비교',
  unit_1_1_5_step06: '10~19·몇십 읽고 쓰기',
  unit_1_1_5_step07: '수의 순서·크기 비교',

  // 1학년 2학기 (10장)
  unit_1_2_1_step06: '100까지의 수 읽고 쓰기',
  unit_1_2_1_step07: '수의 순서·뛰어 세기',
  unit_1_2_2_step09: '두 자리 수의 덧셈',
  unit_1_2_2_step10: '두 자리 수의 뺄셈',
  unit_1_2_4_step06: '세 수의 덧셈과 뺄셈',
  unit_1_2_4_step07: '10 만들기·10에서 빼기',
  unit_1_2_5_step06: '시각 읽기',
  unit_1_2_5_step07: '시계 바늘 그리기',
  unit_1_2_6_step07: '받아올림이 있는 덧셈',
  unit_1_2_6_step08: '받아내림이 있는 뺄셈',

  // 2학년 2학기 (10장)
  unit_2_2_1_step06: '네 자리 수 읽고 쓰기',
  unit_2_2_1_step07: '자릿값·뛰어 세기',
  g2_s2_2345: '2~5단 곱셈구구',
  g2_s2_6789: '6~9단 곱셈구구',
  g2_s2_blank: '빈칸(□) 곱셈구구',
  unit_2_2_3_step07: 'm ↔ cm 단위 변환',
  unit_2_2_3_step08: '길이의 합과 차',
  unit_2_2_4_step08: '시계 1분 단위 읽기',
  unit_2_2_4_step09: '시간 ↔ 분 변환',
  unit_2_2_4_step11: '하루·달력 시간 계산',

  // 3학년 2학기 (10장)
  unit1_step10: '세 자리×한 자리',
  unit1_step11: '두 자리×두 자리',
  twodigit_div_comprehensive: '두 자리 수 나눗셈',
  threedigit_div_comprehensive: '세 자리 수 나눗셈',
  unit4_step13: '분수만큼은 얼마',
  unit4_step10: '가분수 ↔ 대분수',
  unit4_step11: '분수의 크기 비교',
  unit5_step09: '무게의 덧셈과 뺄셈',
  unit5_step10: '들이의 덧셈과 뺄셈',
  unit5_step11: '들이·무게 단위 변환',

  // 4학년 2학기 (10장)
  unit1_4_2_step10: '분수의 덧셈',
  unit1_4_2_step11: '분수의 뺄셈',
  unit1_4_2_step13: '자연수 − 분수',
  unit_4_2_2_step07: '변·각도 계산',
  unit3_4_2_step10: '소수 자릿값·크기 비교',
  unit3_4_2_step11: '소수의 덧셈',
  unit3_4_2_step12: '소수의 뺄셈',
  unit3_4_2_step14: '자릿수 다른 덧·뺄셈',
  unit_4_2_4_step08: '여러 가지 사각형 성질',
  unit_4_2_6_step07: '정다각형 둘레·대각선',

  // 5학년 2학기 (10장)
  unit_5_2_1_step07: '이상·이하·초과·미만',
  unit_5_2_1_step08: '올림·버림·반올림',
  unit_5_2_2_step07: '분수 × 자연수',
  unit_5_2_2_step08: '분수 × 분수',
  unit_5_2_2_step10: '대분수 × 대분수',
  unit_5_2_2_step11: '세 분수의 곱셈',
  unit_5_2_4_step10: '소수와 자연수의 곱셈',
  unit_5_2_4_step11: '소수 × 소수',
  unit_5_2_5_step07: '모서리 길이의 합',
  unit_5_2_6_step06: '평균 구하기',

  // 6학년 2학기 (10장)
  unit_6_2_1_step07: '진분수·자연수 ÷ 분수',
  unit_6_2_1_step08: '대분수 ÷ 분수',
  unit_6_2_2_step11: '소수 ÷ 소수',
  unit_6_2_2_step12: '자연수 ÷ 소수',
  unit_6_2_2_step13: '몫의 반올림·남는 양',
  unit_6_2_4_step06: '간단한 비·성질',
  unit_6_2_4_step07: '비례식 □·비례배분',
  unit_6_2_5_step07: '원주 구하기',
  unit_6_2_5_step08: '원의 넓이 구하기',
  unit_6_2_6_step09: '원기둥 전개도',
};

export function stripUnitNumberPrefix(unitShortName: string): string {
  return unitShortName.replace(/^\d+\.\s*/, '').trim();
}

export function cleanStepTitleForVacation(rawTitle: string): string {
  return rawTitle
    .replace(/^\d-\d\s+[^·]+·\s*/g, '')
    .replace(/^[①-⑳㉑-㉟]\s*(\d+\.\s*)?/, '')
    .replace(
      /^\[(?:종합|특화|Review|Special|Tổng hợp|Chuyên đề|পর্যালোচনা|বিশেষ)[^\]]*\]\s*/i,
      ''
    )
    .replace(/^\]\s*/, '')
    .replace(/^\d+\.\s*/, '')
    .trim();
}

export function getVacationAtomicLessonTitle(step: TargetAnalysis): string {
  return (
    VACATION_ATOMIC_LESSON_TITLES[step.id] ||
    cleanStepTitleForVacation(step.shortLabel || step.title)
  );
}

/**
 * 4개 원자적 필드(unitNumber, unitName, circleNumber, lessonTitle)로
 * 단원+차시 문자열을 단일 규격으로 조립
 * - 단원 내 2장 이상: `단원명 ① 차시명` / `단원번호. 단원명 ① 차시명`
 * - 단원 내 1장뿐:    `단원명 : 차시명` / `단원번호. 단원명 : 차시명`
 */
export function formatVacationUnitLesson(
  atomic: VacationAtomicTitle,
  includeUnitNumber: boolean
): string {
  const unitPart = includeUnitNumber
    ? `${atomic.unitNumber}. ${atomic.unitName}`
    : atomic.unitName;
  const separator = atomic.circleNumber ? ` ${atomic.circleNumber} ` : ' : ';
  return `${unitPart}${separator}${atomic.lessonTitle}`;
}

/** 드롭다운용 표기: `단원명 ① 차시명` (단원당 1차시: `단원명 : 차시명`) */
export function formatVacationDropdownTitle(atomic: VacationAtomicTitle): string {
  return formatVacationUnitLesson(atomic, false);
}

/** 학습지 최상단 헤더 표기: `[학년-학기] 해볼 방학 연산 | 단원번호. 단원명 ① 차시명` */
export function formatVacationHeaderTitle(
  gradeTerm: string,
  atomic: VacationAtomicTitle
): string {
  return `[${gradeTerm}] 해볼 방학 연산 | ${formatVacationUnitLesson(atomic, true)}`;
}

export function resolveVacationBundleItems(
  gradeTerm: string,
  selectedStepIds: string[]
): VacationBundleItemMeta[] {
  const units = getUnitsForGrade(gradeTerm, 'cumulative');
  const lookup = new Map<
    string,
    { unitId: number; unitShortName: string; step: TargetAnalysis }
  >();
  for (const unit of units) {
    for (const step of unit.steps) {
      lookup.set(step.id, {
        unitId: unit.id,
        unitShortName: unit.shortName,
        step,
      });
    }
  }

  const rawItems: Array<{ unitId: number; unitShortName: string; step: TargetAnalysis }> = [];
  for (const id of selectedStepIds) {
    const found = lookup.get(id);
    if (found) rawItems.push(found);
  }

  // 선택된 묶음 내에서 단원별 수록 장수를 세어, 2장 이상이면 ①②③..., 1장뿐이면 null(' : ') 부여
  const unitCounts = new Map<number, number>();
  for (const it of rawItems) {
    unitCounts.set(it.unitId, (unitCounts.get(it.unitId) || 0) + 1);
  }

  const unitSeqCursor = new Map<number, number>();
  return rawItems.map(it => {
    const totalInUnit = unitCounts.get(it.unitId) || 1;
    const seqIdx = unitSeqCursor.get(it.unitId) || 0;
    unitSeqCursor.set(it.unitId, seqIdx + 1);

    const atomicTitle: VacationAtomicTitle = {
      unitNumber: it.unitId,
      unitName: stripUnitNumberPrefix(it.unitShortName),
      circleNumber: totalInUnit >= 2 ? getCircledNumber(seqIdx) : null,
      lessonTitle: getVacationAtomicLessonTitle(it.step),
    };

    return {
      ...it,
      atomicTitle,
    };
  });
}

export function buildVacationSheetHeader(
  gradeTerm: string,
  unitShortName: string,
  step: TargetAnalysis,
  pageIndex: number,
  totalPages: number,
  atomicTitle?: VacationAtomicTitle
): VacationSheetHeaderMeta {
  const pageNo = pageIndex + 1;
  const paddedDay = String(pageNo).padStart(2, '0');
  const resolvedAtomic: VacationAtomicTitle = atomicTitle || {
    unitNumber: parseInt(unitShortName, 10) || 1,
    unitName: stripUnitNumberPrefix(unitShortName),
    circleNumber: null,
    lessonTitle: getVacationAtomicLessonTitle(step),
  };

  return {
    customHeaderTitle: formatVacationHeaderTitle(gradeTerm, resolvedAtomic),
    customHeaderRight: `DAY ${paddedDay}`,
    pageNumberLabel: `${getGradeTermLabelKorean(gradeTerm)} 해볼 방학 연산 · ${pageNo} / ${totalPages}쪽`,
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
    const cleanLabel = item.atomicTitle.lessonTitle;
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
