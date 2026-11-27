/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WorksheetMode } from './generator';

const HEADER_CONFIG_KEY = 'hb_math_header_config_v1';
const PRINT_HISTORY_KEY = 'hb_math_print_history_v1';
const MAX_HISTORY_ITEMS = 15;

export interface WorksheetHeaderConfig {
  /** Custom classroom/academy title; empty string uses default ('해볼수학 누적연산' / '해볼수학 반복연산') */
  customBrandName: string;
  /** 'blank' prints underline blanks, 'auto' fills today's date automatically */
  dateMode: 'blank' | 'auto';
  /** Whether to show the '학교:' field in the worksheet header */
  showSchoolField: boolean;
}

export const DEFAULT_HEADER_CONFIG: WorksheetHeaderConfig = {
  customBrandName: '',
  dateMode: 'blank',
  showSchoolField: false,
};

export interface RecentPrintEntry {
  id: string;
  gradeTerm: string;
  targetId: string;
  unitName: string;
  shortLabel: string;
  worksheetMode: WorksheetMode;
  pageCount: number;
  summary: string;
  printedAt: number;
}

export function loadHeaderConfig(): WorksheetHeaderConfig {
  try {
    const raw = localStorage.getItem(HEADER_CONFIG_KEY);
    if (!raw) return { ...DEFAULT_HEADER_CONFIG };
    const parsed = JSON.parse(raw) as Partial<WorksheetHeaderConfig>;
    return {
      customBrandName: typeof parsed.customBrandName === 'string' ? parsed.customBrandName : '',
      dateMode: parsed.dateMode === 'auto' ? 'auto' : 'blank',
      showSchoolField: false,
    };
  } catch {
    return { ...DEFAULT_HEADER_CONFIG };
  }
}

export function saveHeaderConfig(config: WorksheetHeaderConfig): void {
  try {
    localStorage.setItem(HEADER_CONFIG_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors
  }
}

export function formatTodayCompactDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}. ${m}. ${d}.`;
}

export function loadPrintHistory(): RecentPrintEntry[] {
  try {
    const raw = localStorage.getItem(PRINT_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is RecentPrintEntry =>
        item &&
        typeof item.gradeTerm === 'string' &&
        typeof item.targetId === 'string' &&
        typeof item.shortLabel === 'string'
    );
  } catch {
    return [];
  }
}

export function recordPrintHistory(
  entry: Omit<RecentPrintEntry, 'id' | 'printedAt'>
): RecentPrintEntry[] {
  const prev = loadPrintHistory();
  const nextItem: RecentPrintEntry = {
    ...entry,
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    printedAt: Date.now(),
  };
  const updated = [nextItem, ...prev].slice(0, MAX_HISTORY_ITEMS);
  try {
    localStorage.setItem(PRINT_HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }
  return updated;
}

export function clearPrintHistory(): void {
  try {
    localStorage.removeItem(PRINT_HISTORY_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Returns up to `limit` most recently printed distinct steps (deduplicated by gradeTerm + targetId).
 */
export function getRecentUniqueSteps(
  history: RecentPrintEntry[],
  limit = 3
): RecentPrintEntry[] {
  const seen = new Set<string>();
  const result: RecentPrintEntry[] = [];
  for (const item of history) {
    const key = `${item.gradeTerm}::${item.targetId}`;
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(item);
    if (result.length >= limit) break;
  }
  return result;
}

export function formatRelativeTimeKorean(timestamp: number): string {
  const diffMs = Date.now() - timestamp;
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return '방금 전';
  if (diffMin < 60) return `${diffMin}분 전`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}시간 전`;
  const date = new Date(timestamp);
  return `${date.getMonth() + 1}/${date.getDate()}`;
}
