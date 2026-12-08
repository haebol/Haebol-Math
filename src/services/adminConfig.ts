/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TargetAnalysis } from '../types/math';
import { GRADE_TERM_TABS, getUnitsForGrade, QuickUnitConfig } from './unitCatalog';

export type CurriculumDomainId = 'calc' | 'measure' | 'geometry_data';

export interface CurriculumDomainInfo {
  id: CurriculumDomainId;
  label: string;
  shortLabel: string;
}

export const CURRICULUM_DOMAINS: readonly CurriculumDomainInfo[] = [
  { id: 'calc', label: '수와 연산', shortLabel: '연산' },
  { id: 'measure', label: '측정 (시각·길이·각도·넓이)', shortLabel: '측정' },
  { id: 'geometry_data', label: '도형 · 자료', shortLabel: '도형·자료' },
] as const;

/**
 * 코드 기반 학습자 화면 공개 단원 화이트리스트 ("학년-학기::단원번호")
 * 추후 단원을 추가 공개할 때 이 배열에 한 줄만 추가하세요. (예: '2-2::2')
 */
export const PUBLIC_OPEN_UNIT_KEYS: readonly string[] = [
  '2-2::2', // 2학년 2학기 2. 곱셈구구
  '3-2::4', // 3학년 2학기 4. 분수
];

/**
 * 코드 기반 홈페이지 공개 방학연산 학기 화이트리스트 ("학년-학기")
 * 추후 다른 학기 방학연산을 공개할 때 이 배열에 한 줄만 추가하세요. (예: '2-2', '4-2')
 */
export const PUBLIC_OPEN_VACATION_GRADES: readonly string[] = [
  '3-2', // 3학년 2학기 방학연산
];

const PUBLIC_OPEN_UNIT_KEY_SET = new Set<string>(PUBLIC_OPEN_UNIT_KEYS);
const PUBLIC_OPEN_VACATION_GRADE_SET = new Set<string>(PUBLIC_OPEN_VACATION_GRADES);

export const DEFAULT_PUBLIC_GRADE_TERM = '3-2';
export const DEFAULT_PUBLIC_UNIT_ID = 4;
export const DEFAULT_PUBLIC_VACATION_GRADE_TERM = '3-2';

export interface AdminCatalogConfig {
  version: 1;
  /** Custom unit display order per gradeTerm: { "3-2": [4, 1, 2, ...] } */
  unitOrderByGrade: Record<string, number[]>;
  /** Custom step display order per unitKey: { "3-2::4": ["unit4_step1", ...] } */
  stepOrderByUnit: Record<string, string[]>;
}

const ADMIN_CONFIG_STORAGE_KEY = 'hb_admin_catalog_config_v1';

export const DEFAULT_ADMIN_CONFIG: AdminCatalogConfig = {
  version: 1,
  unitOrderByGrade: {},
  stepOrderByUnit: {},
};

export function makeUnitKey(gradeTerm: string, unitId: number): string {
  return `${gradeTerm}::${unitId}`;
}

export function isPublicUnitOpen(gradeTerm: string, unitId: number): boolean {
  return PUBLIC_OPEN_UNIT_KEY_SET.has(makeUnitKey(gradeTerm, unitId));
}

export function isPublicVacationGradeOpen(gradeTerm: string): boolean {
  return PUBLIC_OPEN_VACATION_GRADE_SET.has(gradeTerm);
}

export function getPublicVacationGrades(): string[] {
  return [...PUBLIC_OPEN_VACATION_GRADES];
}

export function isPublicGradeTermOpen(gradeTerm: string): boolean {
  if (isPublicVacationGradeOpen(gradeTerm)) return true;
  const units = getUnitsForGrade(gradeTerm);
  return units.some(u => isPublicUnitOpen(gradeTerm, u.id));
}

export function getPublicUnitsForGrade(
  gradeTerm: string,
  mode: 'cumulative' | 'drill' = 'cumulative'
): QuickUnitConfig[] {
  return getUnitsForGrade(gradeTerm, mode).filter(u => isPublicUnitOpen(gradeTerm, u.id));
}

export function getPublicCatalogSummary(): {
  totalUnits: number;
  openUnits: number;
} {
  let totalUnits = 0;
  let openUnits = 0;
  for (const tab of GRADE_TERM_TABS) {
    const units = getUnitsForGrade(tab.id);
    for (const u of units) {
      totalUnits += 1;
      if (isPublicUnitOpen(tab.id, u.id)) {
        openUnits += 1;
      }
    }
  }
  return { totalUnits, openUnits };
}

export function getUnitDomain(gradeTerm: string, unit: QuickUnitConfig): CurriculumDomainId {
  const key = makeUnitKey(gradeTerm, unit.id);
  // Explicit classification for measurement units
  const measureKeys = new Set([
    '1-1::4', // 비교하기
    '1-2::5', // 시계 보기
    '2-1::4', // 길이 재기
    '2-2::3', // 길이 재기
    '2-2::4', // 시각과 시간
    '3-1::5', // 길이와 시간
    '3-2::5', // 들이와 무게
    '4-1::2', // 각도
    '5-1::6', // 다각형의 둘레와 넓이
    '5-2::1', // 수의 범위와 어림하기
    '6-1::6', // 직육면체의 부피와 겉넓이
    '6-2::5', // 원의 넓이
  ]);
  if (measureKeys.has(key)) return 'measure';

  // Explicit classification for geometry & data units
  const geoDataKeys = new Set([
    '1-1::2', // 여러 가지 모양
    '1-2::3', // 여러 가지 모양
    '2-1::2', // 여러 가지 도형
    '2-1::5', // 분류하기
    '2-2::5', // 표와 그래프
    '2-2::6', // 규칙 찾기
    '3-1::2', // 평면도형
    '3-2::3', // 원
    '3-2::6', // 그림그래프
    '4-1::4', // 평면도형의 이동
    '4-1::5', // 막대그래프
    '4-1::6', // 규칙 찾기
    '4-2::2', // 삼각형
    '4-2::4', // 사각형
    '4-2::5', // 꺾은선그래프
    '4-2::6', // 다각형
    '5-1::3', // 규칙과 대응
    '5-2::3', // 합동과 대칭
    '5-2::5', // 직육면체
    '5-2::6', // 평균과 가능성
    '6-1::2', // 각기둥과 각뿔
    '6-1::4', // 비와 비율
    '6-1::5', // 여러 가지 그래프
    '6-2::3', // 공간과 입체
    '6-2::4', // 비례식과 비례배분
    '6-2::6', // 원기둥, 원뿔, 구
  ]);
  if (geoDataKeys.has(key)) return 'geometry_data';

  // Keyword fallback for any future units
  const name = `${unit.shortName} ${unit.fullName}`;
  if (/비교하기|시계|시각|시간|길이|들이|무게|각도|넓이|둘레|부피|범위|어림/.test(name)) return 'measure';
  if (/모양|도형|삼각형|사각형|다각형|합동|대칭|직육면체|각기둥|공간|원기둥|원|그래프|자료|분류|표|규칙|평균|비와|비례/.test(name)) return 'geometry_data';
  return 'calc';
}

function sanitizeConfig(raw: unknown): AdminCatalogConfig | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;

  const unitOrderByGrade: Record<string, number[]> = {};
  if (obj.unitOrderByGrade && typeof obj.unitOrderByGrade === 'object') {
    for (const [k, v] of Object.entries(obj.unitOrderByGrade as Record<string, unknown>)) {
      if (Array.isArray(v)) {
        unitOrderByGrade[k] = Array.from(
          new Set(v.filter((n): n is number => typeof n === 'number' && Number.isFinite(n)))
        );
      }
    }
  }

  const stepOrderByUnit: Record<string, string[]> = {};
  if (obj.stepOrderByUnit && typeof obj.stepOrderByUnit === 'object') {
    for (const [k, v] of Object.entries(obj.stepOrderByUnit as Record<string, unknown>)) {
      if (Array.isArray(v)) {
        stepOrderByUnit[k] = Array.from(
          new Set(v.filter((s): s is string => typeof s === 'string'))
        );
      }
    }
  }

  return {
    version: 1,
    unitOrderByGrade,
    stepOrderByUnit,
  };
}

export function loadAdminConfig(): AdminCatalogConfig {
  try {
    const raw = localStorage.getItem(ADMIN_CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_ADMIN_CONFIG;
    const parsed = JSON.parse(raw);
    const sanitized = sanitizeConfig(parsed) || DEFAULT_ADMIN_CONFIG;
    // Strip any legacy lock keys stored in localStorage
    if (
      parsed &&
      typeof parsed === 'object' &&
      ('lockedUnitKeys' in parsed || 'lockedStepIds' in parsed)
    ) {
      saveAdminConfig(sanitized);
    }
    return sanitized;
  } catch {
    return DEFAULT_ADMIN_CONFIG;
  }
}

export function saveAdminConfig(config: AdminCatalogConfig): void {
  try {
    localStorage.setItem(ADMIN_CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

export function parseAdminConfigJson(jsonText: string): {
  config: AdminCatalogConfig | null;
  error?: string;
} {
  const trimmed = jsonText.trim();
  if (!trimmed) {
    return { config: null, error: '붙여넣을 JSON 설정 내용이 비어 있습니다.' };
  }
  try {
    const parsed = JSON.parse(trimmed);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { config: null, error: '올바른 관리자 설정 JSON 형식이 아닙니다.' };
    }
    const sanitized = sanitizeConfig(parsed);
    if (!sanitized) {
      return { config: null, error: '설정 데이터를 해석할 수 없습니다.' };
    }
    return { config: sanitized };
  } catch {
    return { config: null, error: 'JSON 문법 오류입니다. 복사한 전체 텍스트를 그대로 붙여넣어 주세요.' };
  }
}

export function applyUnitOrder(
  gradeTerm: string,
  units: QuickUnitConfig[],
  config: AdminCatalogConfig
): QuickUnitConfig[] {
  const savedOrder = config.unitOrderByGrade[gradeTerm];
  if (!savedOrder || savedOrder.length === 0) return units;
  const orderMap = new Map(savedOrder.map((id, idx) => [id, idx]));
  return [...units].sort((a, b) => {
    const ia = orderMap.has(a.id) ? orderMap.get(a.id)! : Number.MAX_SAFE_INTEGER;
    const ib = orderMap.has(b.id) ? orderMap.get(b.id)! : Number.MAX_SAFE_INTEGER;
    return ia - ib;
  });
}

export function applyStepOrder(
  unitKey: string,
  steps: TargetAnalysis[],
  config: AdminCatalogConfig
): TargetAnalysis[] {
  const savedOrder = config.stepOrderByUnit[unitKey];
  if (!savedOrder || savedOrder.length === 0) return steps;
  const orderMap = new Map(savedOrder.map((id, idx) => [id, idx]));
  return [...steps].sort((a, b) => {
    const ia = orderMap.has(a.id) ? orderMap.get(a.id)! : Number.MAX_SAFE_INTEGER;
    const ib = orderMap.has(b.id) ? orderMap.get(b.id)! : Number.MAX_SAFE_INTEGER;
    return ia - ib;
  });
}

export function moveUnitOrderConfig(
  config: AdminCatalogConfig,
  gradeTerm: string,
  orderedUnitIds: number[],
  index: number,
  direction: 'up' | 'down'
): AdminCatalogConfig {
  const targetIdx = direction === 'up' ? index - 1 : index + 1;
  if (targetIdx < 0 || targetIdx >= orderedUnitIds.length) return config;
  const next = [...orderedUnitIds];
  [next[index], next[targetIdx]] = [next[targetIdx], next[index]];
  return {
    ...config,
    unitOrderByGrade: {
      ...config.unitOrderByGrade,
      [gradeTerm]: next,
    },
  };
}

export function moveStepOrderConfig(
  config: AdminCatalogConfig,
  unitKey: string,
  orderedStepIds: string[],
  index: number,
  direction: 'up' | 'down'
): AdminCatalogConfig {
  const targetIdx = direction === 'up' ? index - 1 : index + 1;
  if (targetIdx < 0 || targetIdx >= orderedStepIds.length) return config;
  const next = [...orderedStepIds];
  [next[index], next[targetIdx]] = [next[targetIdx], next[index]];
  return {
    ...config,
    stepOrderByUnit: {
      ...config.stepOrderByUnit,
      [unitKey]: next,
    },
  };
}
