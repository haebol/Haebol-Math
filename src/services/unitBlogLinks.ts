/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QuickUnitConfig } from './unitCatalog';
import { WorksheetMode } from './generator';

export interface UnitBlogLinkEntry {
  /** 네이버 블로그 단원 전체 PDF 게시글 주소 (누적연산 기준 기본값) */
  blogUrl: string;
  /** 반복연산 전용 게시글이 별도로 있을 경우에만 입력 (비워두면 blogUrl 사용) */
  drillBlogUrl?: string;
  /** 전체 장수 수동 지정이 필요할 때만 입력 (생략 시 해당 단원 차시 수 자동 계산) */
  totalPages?: number;
}

/**
 * 단원별 네이버 블로그 전체 PDF 게시글 링크 관리표
 * - 키 형식: `${학년-학기}::${단원번호}` (예: '3-2::4' = 3학년 2학기 4단원 분수)
 * - 블로그 글 발행 후 해당 단원의 blogUrl 에 주소를 붙여넣으면 [전체 인쇄] 탭이 즉시 활성화됩니다.
 */
export const UNIT_BLOG_LINKS: Record<string, UnitBlogLinkEntry> = {
  // 2학년 2학기 · 2. 곱셈구구
  '2-2::2': {
    blogUrl: '',
  },
  // 3학년 2학기 · 4. 분수
  '3-2::4': {
    blogUrl: '',
  },
};

export interface ResolvedUnitBlogMeta {
  unitKey: string;
  blogUrl: string;
  worksheetPages: number;
  hasConcept: boolean;
  summaryText: string;
}

export function getUnitBlogPrintMeta(
  gradeTerm: string,
  unit: QuickUnitConfig,
  mode: WorksheetMode,
  hasConcept: boolean
): ResolvedUnitBlogMeta {
  const unitKey = `${gradeTerm}::${unit.id}`;
  const entry = UNIT_BLOG_LINKS[unitKey];
  const rawUrl =
    mode === 'drill' && entry?.drillBlogUrl?.trim()
      ? entry.drillBlogUrl.trim()
      : entry?.blogUrl?.trim() || '';

  const worksheetPages = entry?.totalPages ?? unit.steps.length;
  const conceptPart = hasConcept ? ' + 개념 1장' : '';
  const summaryText = `전체 ${worksheetPages}장 + 정답${conceptPart} PDF`;

  return {
    unitKey,
    blogUrl: rawUrl,
    worksheetPages,
    hasConcept,
    summaryText,
  };
}
