/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ALL_GRADE_TERM_TABS, getUnitsForGrade } from './unitCatalog';
import { getUnitConceptSheet } from './conceptSheets';
import { isPublicUnitOpen } from './adminConfig';
import { hasEnglishUnitTranslation } from './i18n';
import { getDefaultVacationStepIds } from './vacationBundle';
import { formatCircledStepTitle } from '../utils/stepLabel';

export type CurriculumStrand = '연산' | '도형' | '측정' | '기타';

/**
 * 학기별 총정리표(총) 제작 완료 레지스트리 (현재 보류 — 동기화 해제).
 */
export const BUILT_SEMESTER_SUMMARY_SHEETS: ReadonlySet<string> = new Set<string>();

export interface MasterUnitBlueprint {
  gradeTerm: string;
  unitId: number;
  title: string;
  strand: CurriculumStrand;
}

export interface ResolvedMasterUnit extends MasterUnitBlueprint {
  isBuilt: boolean;
  isPublic: boolean;
  stepCount: number;
  stepTitles: string[];
  hasConceptSheet: boolean;
  hasEnglishVersion: boolean;
  appShortName?: string;
}

export interface ResolvedMasterSemester {
  gradeTerm: string;
  label: string;
  units: ResolvedMasterUnit[];
  builtCount: number;
  totalCount: number;
  totalSteps: number;
  hasVacationBook: boolean;
  hasSummarySheet: boolean;
}

/**
 * 초등 수학 1학년 1학기 ~ 6학년 2학기 전체 단원 마스터 목록 (총 71단원)
 * 계통도 4분류: 연산(수와 연산) / 도형 / 측정 / 기타(자료와 가능성 · 규칙성 · 비와 비율)
 */
export const MASTER_CURRICULUM_BLUEPRINT: Record<
  string,
  Array<{ unitId: number; title: string; strand: CurriculumStrand }>
> = {
  '1-1': [
    { unitId: 1, title: '9까지의 수', strand: '연산' },
    { unitId: 2, title: '여러 가지 모양', strand: '도형' },
    { unitId: 3, title: '덧셈과 뺄셈', strand: '연산' },
    { unitId: 4, title: '비교하기', strand: '측정' },
    { unitId: 5, title: '50까지의 수', strand: '연산' },
  ],
  '1-2': [
    { unitId: 1, title: '100까지의 수', strand: '연산' },
    { unitId: 2, title: '덧셈과 뺄셈(1)', strand: '연산' },
    { unitId: 3, title: '여러 가지 모양', strand: '도형' },
    { unitId: 4, title: '덧셈과 뺄셈(2)', strand: '연산' },
    { unitId: 5, title: '시계 보기와 규칙 찾기', strand: '측정' },
    { unitId: 6, title: '덧셈과 뺄셈(3)', strand: '연산' },
  ],
  '2-1': [
    { unitId: 1, title: '세 자리 수', strand: '연산' },
    { unitId: 2, title: '여러 가지 도형', strand: '도형' },
    { unitId: 3, title: '덧셈과 뺄셈', strand: '연산' },
    { unitId: 4, title: '길이 재기', strand: '측정' },
    { unitId: 5, title: '분류하기', strand: '기타' },
    { unitId: 6, title: '곱셈', strand: '연산' },
  ],
  '2-2': [
    { unitId: 1, title: '네 자리 수', strand: '연산' },
    { unitId: 2, title: '곱셈구구', strand: '연산' },
    { unitId: 3, title: '길이 재기', strand: '측정' },
    { unitId: 4, title: '시각과 시간', strand: '측정' },
    { unitId: 5, title: '표와 그래프', strand: '기타' },
    { unitId: 6, title: '규칙 찾기', strand: '기타' },
  ],
  '3-1': [
    { unitId: 1, title: '덧셈과 뺄셈', strand: '연산' },
    { unitId: 2, title: '평면도형', strand: '도형' },
    { unitId: 3, title: '나눗셈', strand: '연산' },
    { unitId: 4, title: '곱셈', strand: '연산' },
    { unitId: 5, title: '길이와 시간', strand: '측정' },
    { unitId: 6, title: '분수와 소수', strand: '연산' },
  ],
  '3-2': [
    { unitId: 1, title: '곱셈', strand: '연산' },
    { unitId: 2, title: '나눗셈', strand: '연산' },
    { unitId: 3, title: '원', strand: '도형' },
    { unitId: 4, title: '분수', strand: '연산' },
    { unitId: 5, title: '들이와 무게', strand: '측정' },
    { unitId: 6, title: '그림그래프', strand: '기타' },
  ],
  '4-1': [
    { unitId: 1, title: '큰 수', strand: '연산' },
    { unitId: 2, title: '각도', strand: '측정' },
    { unitId: 3, title: '곱셈과 나눗셈', strand: '연산' },
    { unitId: 4, title: '평면도형의 이동', strand: '도형' },
    { unitId: 5, title: '막대그래프', strand: '기타' },
    { unitId: 6, title: '규칙 찾기', strand: '기타' },
  ],
  '4-2': [
    { unitId: 1, title: '분수의 덧셈과 뺄셈', strand: '연산' },
    { unitId: 2, title: '삼각형', strand: '도형' },
    { unitId: 3, title: '소수의 덧셈과 뺄셈', strand: '연산' },
    { unitId: 4, title: '사각형', strand: '도형' },
    { unitId: 5, title: '꺾은선그래프', strand: '기타' },
    { unitId: 6, title: '다각형', strand: '도형' },
  ],
  '5-1': [
    { unitId: 1, title: '자연수의 혼합 계산', strand: '연산' },
    { unitId: 2, title: '약수와 배수', strand: '연산' },
    { unitId: 3, title: '규칙과 대응', strand: '기타' },
    { unitId: 4, title: '약분과 통분', strand: '연산' },
    { unitId: 5, title: '분수의 덧셈과 뺄셈', strand: '연산' },
    { unitId: 6, title: '다각형의 둘레와 넓이', strand: '측정' },
  ],
  '5-2': [
    { unitId: 1, title: '수의 범위와 어림하기', strand: '연산' },
    { unitId: 2, title: '분수의 곱셈', strand: '연산' },
    { unitId: 3, title: '합동과 대칭', strand: '도형' },
    { unitId: 4, title: '소수의 곱셈', strand: '연산' },
    { unitId: 5, title: '직육면체', strand: '도형' },
    { unitId: 6, title: '평균과 가능성', strand: '기타' },
  ],
  '6-1': [
    { unitId: 1, title: '분수의 나눗셈', strand: '연산' },
    { unitId: 2, title: '각기둥과 각뿔', strand: '도형' },
    { unitId: 3, title: '소수의 나눗셈', strand: '연산' },
    { unitId: 4, title: '비와 비율', strand: '기타' },
    { unitId: 5, title: '여러 가지 그래프', strand: '기타' },
    { unitId: 6, title: '직육면체의 부피와 겉넓이', strand: '측정' },
  ],
  '6-2': [
    { unitId: 1, title: '분수의 나눗셈', strand: '연산' },
    { unitId: 2, title: '소수의 나눗셈', strand: '연산' },
    { unitId: 3, title: '공간과 입체', strand: '도형' },
    { unitId: 4, title: '비례식과 비례배분', strand: '기타' },
    { unitId: 5, title: '원의 넓이', strand: '측정' },
    { unitId: 6, title: '원기둥, 원뿔, 구', strand: '도형' },
  ],
};

export const ALL_STRANDS: CurriculumStrand[] = ['연산', '도형', '측정', '기타'];

export function getMasterCurriculumBySemester(): ResolvedMasterSemester[] {
  return ALL_GRADE_TERM_TABS.map(tab => {
    const builtUnits = getUnitsForGrade(tab.id, 'cumulative');
    const builtMap = new Map(builtUnits.map(u => [u.id, u]));
    const blueprint = MASTER_CURRICULUM_BLUEPRINT[tab.id] || [];

    const units: ResolvedMasterUnit[] = blueprint.map(item => {
      const built = builtMap.get(item.unitId);
      const isBuilt = Boolean(built);
      const stepIds = built ? built.steps.map(s => s.id) : [];
      return {
        gradeTerm: tab.id,
        unitId: item.unitId,
        title: item.title,
        strand: item.strand,
        isBuilt,
        isPublic: isBuilt && isPublicUnitOpen(tab.id, item.unitId),
        stepCount: built ? built.steps.length : 0,
        stepTitles: built ? built.steps.map(s => s.title) : [],
        hasConceptSheet: isBuilt && Boolean(getUnitConceptSheet(tab.id, item.unitId)),
        hasEnglishVersion: isBuilt && hasEnglishUnitTranslation(tab.id, item.unitId, stepIds),
        appShortName: built?.shortName,
      };
    });

    return {
      gradeTerm: tab.id,
      label: tab.label,
      units,
      builtCount: units.filter(u => u.isBuilt).length,
      totalCount: units.length,
      totalSteps: units.reduce((acc, u) => acc + u.stepCount, 0),
      hasVacationBook: getDefaultVacationStepIds(tab.id).length > 0,
      hasSummarySheet: BUILT_SEMESTER_SUMMARY_SHEETS.has(tab.id),
    };
  });
}

export interface MasterCurriculumStats {
  totalUnits: number;
  builtUnits: number;
  unbuiltUnits: number;
  totalSteps: number;
  conceptCount: number;
  englishCount: number;
  vacationBookCount: number;
  summarySheetCount: number;
  totalSemesters: number;
  byStrand: Record<CurriculumStrand, { built: number; total: number }>;
}

export function computeMasterCurriculumStats(
  semesters: ResolvedMasterSemester[]
): MasterCurriculumStats {
  const byStrand: Record<CurriculumStrand, { built: number; total: number }> = {
    연산: { built: 0, total: 0 },
    도형: { built: 0, total: 0 },
    측정: { built: 0, total: 0 },
    기타: { built: 0, total: 0 },
  };
  let totalUnits = 0;
  let builtUnits = 0;
  let totalSteps = 0;
  let conceptCount = 0;
  let englishCount = 0;
  let vacationBookCount = 0;
  let summarySheetCount = 0;

  for (const sem of semesters) {
    if (sem.hasVacationBook) vacationBookCount++;
    if (sem.hasSummarySheet) summarySheetCount++;
    for (const u of sem.units) {
      totalUnits++;
      byStrand[u.strand].total++;
      if (u.isBuilt) {
        builtUnits++;
        totalSteps += u.stepCount;
        byStrand[u.strand].built++;
      }
      if (u.hasConceptSheet) conceptCount++;
      if (u.hasEnglishVersion) englishCount++;
    }
  }

  return {
    totalUnits,
    builtUnits,
    unbuiltUnits: totalUnits - builtUnits,
    totalSteps,
    conceptCount,
    englishCount,
    vacationBookCount,
    summarySheetCount,
    totalSemesters: semesters.length,
    byStrand,
  };
}

export function buildMasterCurriculumCopyText(includeStepDetails: boolean): string {
  const semesters = getMasterCurriculumBySemester();
  const stats = computeMasterCurriculumStats(semesters);
  const lines: string[] = [
    `[해볼수학 초등 1~6학년 전 학기 단원·차시 현황표]`,
    `전체 ${stats.totalUnits}단원 | 제작 완료 ${stats.builtUnits}단원 (✓) | 미제작 ${stats.unbuiltUnits}단원 | 누적 ${stats.totalSteps}차시`,
    `제작 점검: 개념한장(개) ${stats.conceptCount}/${stats.totalUnits} · 영문판(영) ${stats.englishCount}/${stats.totalUnits} · 방학책(방) ${stats.vacationBookCount}/${stats.totalSemesters}`,
    `계통별 완료: 연산 ${stats.byStrand['연산'].built}/${stats.byStrand['연산'].total} · 도형 ${stats.byStrand['도형'].built}/${stats.byStrand['도형'].total} · 측정 ${stats.byStrand['측정'].built}/${stats.byStrand['측정'].total} · 기타 ${stats.byStrand['기타'].built}/${stats.byStrand['기타'].total}`,
    '',
  ];

  for (const sem of semesters) {
    const semFlags = `방${sem.hasVacationBook ? '✓' : '□'}`;
    lines.push(`■ ${sem.label} (${sem.gradeTerm}) — ${sem.builtCount}/${sem.totalCount}단원 [${semFlags}]`);
    for (const u of sem.units) {
      const mark = u.isBuilt ? '[✓]' : '[ ]';
      const stepInfo = u.isBuilt ? ` ${u.stepCount}` : ' -';
      const unitFlags = `개${u.hasConceptSheet ? '✓' : '□'} 영${u.hasEnglishVersion ? '✓' : '□'}`;
      lines.push(`  ${mark} ${u.unitId}. ${u.title} [${u.strand}/${stepInfo}] (${unitFlags})`);
      if (includeStepDetails && u.isBuilt && u.stepTitles.length > 0) {
        u.stepTitles.forEach((st, idx) => {
          lines.push(`      - ${formatCircledStepTitle(st, idx)}`);
        });
      }
    }
    lines.push('');
  }

  return lines.join('\n').trim();
}

/**
 * 블로그 게시용 깔끔한 학기·단원명 전용 목차 텍스트 생성 (내부 제작 현황·기호 제외)
 */
export function buildBlogUnitCatalogCopyText(): string {
  const semesters = getMasterCurriculumBySemester();
  const lines: string[] = [
    '[초등 1~6학년 전 학기 수학 단원 목차]',
    '',
  ];

  for (const sem of semesters) {
    lines.push(`■ ${sem.label}`);
    for (const u of sem.units) {
      lines.push(`${u.unitId}. ${u.title}`);
    }
    lines.push('');
  }

  return lines.join('\n').trim();
}
