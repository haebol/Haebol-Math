/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useEffect, useId, useMemo, useState } from 'react';

export type LangCode = 'ko' | 'en' | 'vi' | 'bn';

export interface LangOption {
  code: LangCode;
  label: string;
  shortCode: string;
}

export const SUPPORTED_LANGS: readonly LangOption[] = [
  { code: 'ko', label: '한국어', shortCode: 'KO' },
  { code: 'en', label: 'English', shortCode: 'EN' },
  { code: 'vi', label: 'Tiếng Việt', shortCode: 'VI' },
  { code: 'bn', label: 'বাংলা', shortCode: 'BN' },
] as const;

const LANG_COOKIE_NAME = 'haebol_lang';
const LANG_STORAGE_KEY = 'haebol_lang';
const VALID_LANG_SET = new Set<string>(['ko', 'en', 'vi', 'bn']);

function normalizeLang(raw: string | null | undefined): LangCode | null {
  if (!raw) return null;
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned) return null;
  if (VALID_LANG_SET.has(cleaned)) return cleaned as LangCode;
  const prefix = cleaned.split(/[-_]/)[0];
  if (VALID_LANG_SET.has(prefix)) return prefix as LangCode;
  return null;
}

function readLangCookie(): LangCode | null {
  if (typeof document === 'undefined') return null;
  try {
    const cookies = document.cookie ? document.cookie.split(';') : [];
    for (const part of cookies) {
      const eqIdx = part.indexOf('=');
      if (eqIdx < 0) continue;
      const key = part.slice(0, eqIdx).trim();
      if (key === LANG_COOKIE_NAME) {
        const val = decodeURIComponent(part.slice(eqIdx + 1).trim());
        const parsed = normalizeLang(val);
        if (parsed) return parsed;
      }
    }
  } catch {
    // ignore malformed cookie
  }
  return null;
}

function readLangStorage(): LangCode | null {
  if (typeof window === 'undefined') return null;
  try {
    return normalizeLang(window.localStorage.getItem(LANG_STORAGE_KEY));
  } catch {
    return null;
  }
}

function detectBrowserLang(): LangCode | null {
  if (typeof navigator === 'undefined') return null;
  const candidates: string[] = [];
  if (Array.isArray(navigator.languages)) {
    candidates.push(...navigator.languages);
  }
  if (navigator.language) {
    candidates.push(navigator.language);
  }
  for (const cand of candidates) {
    const parsed = normalizeLang(cand);
    if (parsed) return parsed;
  }
  return null;
}

/**
 * Initial language detection priority:
 * 1. URL ?lang=
 * 2. haebol_lang cookie
 * 3. localStorage (haebol_lang)
 * 4. Browser language
 * 5. Default ('ko')
 */
export function detectInitialLang(): LangCode {
  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = normalizeLang(params.get('lang'));
      if (fromUrl) return fromUrl;
    } catch {
      // ignore URL parse issues
    }
  }

  const fromCookie = readLangCookie();
  if (fromCookie) return fromCookie;

  const fromStorage = readLangStorage();
  if (fromStorage) return fromStorage;

  const fromBrowser = detectBrowserLang();
  if (fromBrowser) return fromBrowser;

  return 'ko';
}

/**
 * Persist selected language simultaneously to haebol_lang cookie
 * (domain=.haebol.com; path=/; max-age=31536000; SameSite=Lax on haebol.com)
 * and localStorage.
 */
export function persistLang(lang: LangCode): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
    try {
      const host = typeof window !== 'undefined' ? window.location.hostname : '';
      if (host === 'haebol.com' || host.endsWith('.haebol.com')) {
        document.cookie = `${LANG_COOKIE_NAME}=${lang}; domain=.haebol.com; path=/; max-age=31536000; SameSite=Lax`;
      } else {
        document.cookie = `${LANG_COOKIE_NAME}=${lang}; path=/; max-age=31536000; SameSite=Lax`;
      }
    } catch {
      // ignore cookie restrictions
    }
  }

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage quota / privacy errors
    }
  }
}

/** Crisp circular SVG country flags matching the haebol.com hub dropdown */
export const CircularFlagIcon: React.FC<{ lang: LangCode; size?: number; className?: string }> = ({
  lang,
  size = 18,
  className = '',
}) => {
  const uid = useId();
  const clipId = `flag-clip-${lang}-${uid}`;

  if (lang === 'ko') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`shrink-0 rounded-full ring-1 ring-black/15 ${className}`}
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="12" cy="12" r="12" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <circle cx="12" cy="12" r="12" fill="#FFFFFF" />
          {/* Taegeuk (red upper / blue lower) */}
          <path d="M12 6.5 A5.5 5.5 0 0 1 17.5 12 A2.75 2.75 0 0 1 12 12 A2.75 2.75 0 0 0 6.5 12 A5.5 5.5 0 0 1 12 6.5 Z" fill="#CD2E3A" />
          <path d="M12 17.5 A5.5 5.5 0 0 1 6.5 12 A2.75 2.75 0 0 1 12 12 A2.75 2.75 0 0 0 17.5 12 A5.5 5.5 0 0 1 12 17.5 Z" fill="#0047A0" />
          {/* Four corner trigrams (minimalist crisp bars) */}
          <g stroke="#111827" strokeWidth="1.2" strokeLinecap="butt">
            {/* Top-left */}
            <g transform="translate(5.5 6.2) rotate(-45)">
              <line x1="-2.2" y1="-1.4" x2="2.2" y2="-1.4" />
              <line x1="-2.2" y1="0" x2="2.2" y2="0" />
              <line x1="-2.2" y1="1.4" x2="2.2" y2="1.4" />
            </g>
            {/* Top-right */}
            <g transform="translate(18.5 6.2) rotate(45)">
              <line x1="-2.2" y1="-1.4" x2="-0.4" y2="-1.4" />
              <line x1="0.4" y1="-1.4" x2="2.2" y2="-1.4" />
              <line x1="-2.2" y1="0" x2="2.2" y2="0" />
              <line x1="-2.2" y1="1.4" x2="-0.4" y2="1.4" />
              <line x1="0.4" y1="1.4" x2="2.2" y2="1.4" />
            </g>
            {/* Bottom-left */}
            <g transform="translate(5.5 17.8) rotate(45)">
              <line x1="-2.2" y1="-1.4" x2="2.2" y2="-1.4" />
              <line x1="-2.2" y1="0" x2="-0.4" y2="0" />
              <line x1="0.4" y1="0" x2="2.2" y2="0" />
              <line x1="-2.2" y1="1.4" x2="2.2" y2="1.4" />
            </g>
            {/* Bottom-right */}
            <g transform="translate(18.5 17.8) rotate(-45)">
              <line x1="-2.2" y1="-1.4" x2="-0.4" y2="-1.4" />
              <line x1="0.4" y1="-1.4" x2="2.2" y2="-1.4" />
              <line x1="-2.2" y1="0" x2="-0.4" y2="0" />
              <line x1="0.4" y1="0" x2="2.2" y2="0" />
              <line x1="-2.2" y1="1.4" x2="-0.4" y2="1.4" />
              <line x1="0.4" y1="1.4" x2="2.2" y2="1.4" />
            </g>
          </g>
        </g>
      </svg>
    );
  }

  if (lang === 'en') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`shrink-0 rounded-full ring-1 ring-black/15 ${className}`}
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="12" cy="12" r="12" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect width="24" height="24" fill="#FFFFFF" />
          <rect y="0" width="24" height="2.4" fill="#B22234" />
          <rect y="4.8" width="24" height="2.4" fill="#B22234" />
          <rect y="9.6" width="24" height="2.4" fill="#B22234" />
          <rect y="14.4" width="24" height="2.4" fill="#B22234" />
          <rect y="19.2" width="24" height="2.4" fill="#B22234" />
          <rect width="12.5" height="12" fill="#3C3B6E" />
          <g fill="#FFFFFF">
            <circle cx="3" cy="3" r="0.85" />
            <circle cx="6.2" cy="3" r="0.85" />
            <circle cx="9.4" cy="3" r="0.85" />
            <circle cx="4.6" cy="6" r="0.85" />
            <circle cx="7.8" cy="6" r="0.85" />
            <circle cx="3" cy="9" r="0.85" />
            <circle cx="6.2" cy="9" r="0.85" />
            <circle cx="9.4" cy="9" r="0.85" />
          </g>
        </g>
      </svg>
    );
  }

  if (lang === 'vi') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`shrink-0 rounded-full ring-1 ring-black/15 ${className}`}
      >
        <circle cx="12" cy="12" r="12" fill="#DA251D" />
        <polygon
          points="12,5.6 13.7,10.5 18.8,10.5 14.6,13.6 16.2,18.5 12,15.5 7.8,18.5 9.4,13.6 5.2,10.5 10.3,10.5"
          fill="#FFCD00"
        />
      </svg>
    );
  }

  // bn (Bangladesh)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`shrink-0 rounded-full ring-1 ring-black/15 ${className}`}
    >
      <circle cx="12" cy="12" r="12" fill="#006A4E" />
      <circle cx="10.8" cy="12" r="5.6" fill="#F42A41" />
    </svg>
  );
};

export interface UiMessages {
  // Header
  prevTerm: string;
  nextTerm: string;
  selectGradeTermTitle: string;
  gradeDropdownHeading: string;
  currentPrefix: (label: string) => string;
  printBtn: string;
  printBtnTitle: string;
  langSelectorAria: string;
  familyMenuLabel: string;
  familyHomeLabel: string;
  gradeLabelFull: (gradeTerm: string) => string;
  gradeLabelShort: (gradeTerm: string) => string;

  // GoalSelector
  unitTabsAria: string;
  navAria: string;
  modeGroupAria: string;
  modeCumulativeMobile: string;
  modeCumulativeDesktop: string;
  modeDrillMobile: string;
  modeDrillDesktop: string;
  modeConceptMobile: string;
  modeConceptDesktop: string;
  modeConceptTitle: string;
  answerShow: string;
  answerHide: string;
  answerExampleShort: string;
  answerAriaShow: string;
  answerAriaHide: string;
  answerAriaExample: string;
  answerTooltipNormal: string;
  notUsedInConcept: string;
  answerMenuHide: string;
  answerMenuExample: string;
  answerMenuExampleSub: string;
  answerMenuAll: string;
  refreshBtn: string;
  refreshAria: string;
  refreshTooltip: string;
  prevStepAria: string;
  prevStepTitle: string;
  nextStepAria: string;
  nextStepTitle: string;
  conceptShortcutTitle: string;
  conceptShortcutSub: string;
  g2DrillHeader: string;
  g2CumulativeHeader: string;
  totalStepsCount: (n: number) => string;
  conceptCardTooltip: (titles: string) => string;
  jmanMathLinkTitle: string;

  // PrintOptionsModal
  printModalTitle: string;
  closeAria: string;
  modeBadgeCumulative: string;
  modeBadgeDrill: string;
  optExampleSolution: string;
  optFilledAnswers: string;
  optBottomStrip: string;
  basketTitle: string;
  basketSub: string;
  selectAll: string;
  selectCurrentOnly: string;
  clearAll: string;
  selectedPagesCount: (n: number) => string;
  optConsolidatedAnswers: string;
  currentStepBadge: string;
  printCurrentSingle: string;
  printCurrentMulti: (n: number) => string;
  printSelectedBtn: (n: number) => string;
  printFullBtn: (n: number) => string;

  // Concept lightbox UI chrome
  zoomCardTitle: (title: string) => string;

  // Footer
  footerTagline: string;
  footerText: string;
}

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBnNum(n: number | string): string {
  return String(n).replace(/\d/g, d => BENGALI_DIGITS[Number(d)] ?? d);
}

function parseGradeTerm(gt: string): [string, string] {
  const [g = '3', t = '2'] = gt.split('-');
  return [g, t];
}

export const UI_MESSAGES: Record<LangCode, UiMessages> = {
  ko: {
    prevTerm: '이전 학기',
    nextTerm: '다음 학기',
    selectGradeTermTitle: '학년·학기 선택',
    gradeDropdownHeading: '학년 · 학기 선택',
    currentPrefix: label => `현재 ${label}`,
    printBtn: '인쇄',
    printBtnTitle: 'A4 학습지 인쇄 설정 열기',
    langSelectorAria: '언어 선택',
    familyMenuLabel: 'HAEBOL 패밀리 앱',
    familyHomeLabel: '홈',
    gradeLabelFull: gt => {
      const [g, t] = parseGradeTerm(gt);
      return `${g}학년 ${t}학기`;
    },
    gradeLabelShort: gt => {
      const [g, t] = parseGradeTerm(gt);
      return `${g}학년 ${t}학기`;
    },

    unitTabsAria: '단원 선택',
    navAria: '단원·모드·학습지 선택',
    modeGroupAria: '학습 모드 선택',
    modeCumulativeMobile: '누적연산',
    modeCumulativeDesktop: '누적 연산',
    modeDrillMobile: '반복연산',
    modeDrillDesktop: '반복 연산',
    modeConceptMobile: '개념 1장',
    modeConceptDesktop: '개념 1장',
    modeConceptTitle: '단원 핵심 개념 1장 (잉크절약 컬러 6컷 · A4 1장)',
    answerShow: '정답',
    answerHide: '숨김',
    answerExampleShort: '예시',
    answerAriaShow: '정답 보기',
    answerAriaHide: '정답 숨기기',
    answerAriaExample: '예시풀이 켜짐',
    answerTooltipNormal: '정답 / 첫 문제 예시풀이 선택',
    notUsedInConcept: '개념 1장에서는 사용하지 않습니다',
    answerMenuHide: '정답 숨김 (기본 문제지)',
    answerMenuExample: '예시풀이 미리보기',
    answerMenuExampleSub: '첫 오늘목표 빨간 풀이 + 파란 답',
    answerMenuAll: '전체 정답 보기',
    refreshBtn: '바꾸기',
    refreshAria: '새 문제로 바꾸기',
    refreshTooltip: '새로운 숫자로 문제 바꾸기',
    prevStepAria: '이전 단계',
    prevStepTitle: '이전 단계 학습지',
    nextStepAria: '다음 단계',
    nextStepTitle: '다음 단계 학습지',
    conceptShortcutTitle: '개념 1장 바로가기',
    conceptShortcutSub: '선생님이 없어도 혼자 풀 수 있어요 (A4 1장)',
    g2DrillHeader: '반복연산 · 한 단씩 연습 (2~9단 + 특화)',
    g2CumulativeHeader: '누적연산 · 누적 구구단 (묶음·특화·종합)',
    totalStepsCount: n => `총 ${n}차시`,
    conceptCardTooltip: titles => `개념 1장 포카 수록: ${titles} (클릭하면 개념 1장으로 이동)`,
    jmanMathLinkTitle: 'J-man수학 바로가기',

    printModalTitle: '학습지 인쇄',
    closeAria: '닫기',
    modeBadgeCumulative: '누적연산',
    modeBadgeDrill: '반복연산',
    optExampleSolution: '첫 오늘목표 예시풀이 포함 (빨간 풀이 + 파란 답)',
    optFilledAnswers: '원본 정답지 함께 인쇄 (+1장)',
    optBottomStrip: '하단 한 줄 정답 버전 함께 인쇄 (+1장)',
    basketTitle: '원하는 차시 골라 인쇄',
    basketSub: '(통합정답지 포함)',
    selectAll: '전체 선택',
    selectCurrentOnly: '현재 차시만',
    clearAll: '해제',
    selectedPagesCount: n => `선택 ${n}장`,
    optConsolidatedAnswers: '통합 정답지 (+1장)',
    currentStepBadge: '현재',
    printCurrentSingle: '현재 1장 인쇄',
    printCurrentMulti: n => `현재 인쇄 (${n}장)`,
    printSelectedBtn: n => `선택 인쇄 (${n}장)`,
    printFullBtn: n => `전체 인쇄 (${n}장)`,

    zoomCardTitle: title => `${title} 크게 보기`,
    footerTagline: '잊을 틈 없는 누적연산',
    footerText: '해볼수학 haebol.com | 잊을 틈 없는 누적연산',
  },

  en: {
    prevTerm: 'Previous Term',
    nextTerm: 'Next Term',
    selectGradeTermTitle: 'Select Grade & Term',
    gradeDropdownHeading: 'Select Grade & Term',
    currentPrefix: label => `Current: ${label}`,
    printBtn: 'Print',
    printBtnTitle: 'Open A4 worksheet print options',
    langSelectorAria: 'Select Language',
    familyMenuLabel: 'HAEBOL Family Apps',
    familyHomeLabel: 'Home',
    gradeLabelFull: gt => {
      const [g, t] = parseGradeTerm(gt);
      return `Grade ${g} · Term ${t}`;
    },
    gradeLabelShort: gt => {
      const [g, t] = parseGradeTerm(gt);
      return `G${g} · T${t}`;
    },

    unitTabsAria: 'Select Unit',
    navAria: 'Select unit, mode, and worksheet',
    modeGroupAria: 'Select study mode',
    modeCumulativeMobile: 'Cumulative',
    modeCumulativeDesktop: 'Cumulative',
    modeDrillMobile: 'Drill',
    modeDrillDesktop: 'Drill',
    modeConceptMobile: 'Concept',
    modeConceptDesktop: 'Concept',
    modeConceptTitle: '1-Page Core Concept Sheet (6 visual cards)',
    answerShow: 'Answers',
    answerHide: 'Hide',
    answerExampleShort: 'Sample',
    answerAriaShow: 'Show answers',
    answerAriaHide: 'Hide answers',
    answerAriaExample: 'Sample solution active',
    answerTooltipNormal: 'Choose Answers or 1st Sample Solution',
    notUsedInConcept: 'Not available on Concept Sheet',
    answerMenuHide: 'Hide Answers (Blank Sheet)',
    answerMenuExample: 'Sample Solution Preview',
    answerMenuExampleSub: '1st goal: red guide + blue answer',
    answerMenuAll: 'Show All Answers',
    refreshBtn: 'Refresh',
    refreshAria: 'Generate new problems',
    refreshTooltip: 'Regenerate with new numbers',
    prevStepAria: 'Previous lesson',
    prevStepTitle: 'Previous lesson worksheet',
    nextStepAria: 'Next lesson',
    nextStepTitle: 'Next lesson worksheet',
    conceptShortcutTitle: 'Open 1-Page Concept',
    conceptShortcutSub: 'Self-study visual guide (A4 1 page)',
    g2DrillHeader: 'Drill · Single Table Practice (2–9 + Special)',
    g2CumulativeHeader: 'Cumulative · Times Tables (Grouped + Review)',
    totalStepsCount: n => `${n} lessons`,
    conceptCardTooltip: titles => `Included in Concept Sheet: ${titles} (Click to open)`,
    jmanMathLinkTitle: 'Go to J-man Math',

    printModalTitle: 'Print Worksheet',
    closeAria: 'Close',
    modeBadgeCumulative: 'Cumulative',
    modeBadgeDrill: 'Drill',
    optExampleSolution: 'Include 1st goal sample (red guide + blue answer)',
    optFilledAnswers: 'Add full answer sheet (+1 page)',
    optBottomStrip: 'Add bottom answer-strip version (+1 page)',
    basketTitle: 'Select lessons to print',
    basketSub: '(incl. answer key)',
    selectAll: 'Select All',
    selectCurrentOnly: 'Current Only',
    clearAll: 'Clear',
    selectedPagesCount: n => `${n} selected`,
    optConsolidatedAnswers: 'Combined Answer Key (+1 page)',
    currentStepBadge: 'Current',
    printCurrentSingle: 'Print 1 Page',
    printCurrentMulti: n => `Print Current (${n}p)`,
    printSelectedBtn: n => `Print Selected (${n}p)`,
    printFullBtn: n => `Print Unit (${n}p)`,

    zoomCardTitle: title => `Zoom in: ${title}`,
    footerTagline: 'Cumulative math, before you forget',
    footerText: 'Haebol Math haebol.com | Cumulative math, before you forget',
  },

  vi: {
    prevTerm: 'Học kỳ trước',
    nextTerm: 'Học kỳ sau',
    selectGradeTermTitle: 'Chọn lớp và học kỳ',
    gradeDropdownHeading: 'Chọn Lớp · Học kỳ',
    currentPrefix: label => `Hiện tại: ${label}`,
    printBtn: 'In',
    printBtnTitle: 'Mở tùy chọn in phiếu A4',
    langSelectorAria: 'Chọn ngôn ngữ',
    familyMenuLabel: 'Ứng dụng HAEBOL',
    familyHomeLabel: 'Trang chủ',
    gradeLabelFull: gt => {
      const [g, t] = parseGradeTerm(gt);
      return `Lớp ${g} · HK${t}`;
    },
    gradeLabelShort: gt => {
      const [g, t] = parseGradeTerm(gt);
      return `L${g}·HK${t}`;
    },

    unitTabsAria: 'Chọn chương',
    navAria: 'Chọn chương, chế độ và phiếu bài tập',
    modeGroupAria: 'Chọn chế độ học',
    modeCumulativeMobile: 'Tích lũy',
    modeCumulativeDesktop: 'Tích lũy',
    modeDrillMobile: 'Luyện tập',
    modeDrillDesktop: 'Luyện tập',
    modeConceptMobile: 'Khái niệm',
    modeConceptDesktop: 'Khái niệm',
    modeConceptTitle: 'Tóm tắt khái niệm 1 trang (6 thẻ minh họa)',
    answerShow: 'Đáp án',
    answerHide: 'Ẩn',
    answerExampleShort: 'Mẫu',
    answerAriaShow: 'Xem đáp án',
    answerAriaHide: 'Ẩn đáp án',
    answerAriaExample: 'Đang bật lời giải mẫu',
    answerTooltipNormal: 'Chọn xem đáp án / lời giải mẫu câu đầu',
    notUsedInConcept: 'Không dùng ở trang Khái niệm',
    answerMenuHide: 'Ẩn đáp án (Phiếu trống)',
    answerMenuExample: 'Xem trước lời giải mẫu',
    answerMenuExampleSub: 'Mục tiêu đầu: giải đỏ + đáp án xanh',
    answerMenuAll: 'Xem tất cả đáp án',
    refreshBtn: 'Đổi số',
    refreshAria: 'Tạo đề mới',
    refreshTooltip: 'Đổi sang bộ số mới',
    prevStepAria: 'Bài trước',
    prevStepTitle: 'Phiếu bài học trước',
    nextStepAria: 'Bài tiếp theo',
    nextStepTitle: 'Phiếu bài học tiếp theo',
    conceptShortcutTitle: 'Mở Khái niệm 1 trang',
    conceptShortcutSub: 'Tự học dễ dàng không cần giáo viên (1 trang A4)',
    g2DrillHeader: 'Luyện tập · Từng bảng nhân (2~9 + Chuyên đề)',
    g2CumulativeHeader: 'Tích lũy · Bảng cửu chương (Nhóm · Tổng hợp)',
    totalStepsCount: n => `Tổng ${n} bài`,
    conceptCardTooltip: titles => `Có trong Khái niệm 1 trang: ${titles} (Nhấn để mở)`,
    jmanMathLinkTitle: 'Mở J-man Math',

    printModalTitle: 'In phiếu bài tập',
    closeAria: 'Đóng',
    modeBadgeCumulative: 'Tích lũy',
    modeBadgeDrill: 'Luyện tập',
    optExampleSolution: 'Kèm lời giải mẫu câu đầu (giải đỏ + đáp án xanh)',
    optFilledAnswers: 'In thêm trang đáp án đầy đủ (+1 trang)',
    optBottomStrip: 'In thêm bản đáp án nhỏ cuối trang (+1 trang)',
    basketTitle: 'Chọn bài muốn in',
    basketSub: '(kèm đáp án tổng hợp)',
    selectAll: 'Chọn tất cả',
    selectCurrentOnly: 'Chỉ bài này',
    clearAll: 'Bỏ chọn',
    selectedPagesCount: n => `Chọn ${n} trang`,
    optConsolidatedAnswers: 'Bảng đáp án tổng hợp (+1 trang)',
    currentStepBadge: 'Hiện tại',
    printCurrentSingle: 'In 1 trang này',
    printCurrentMulti: n => `In trang này (${n} tr.)`,
    printSelectedBtn: n => `In đã chọn (${n} tr.)`,
    printFullBtn: n => `In cả chương (${n} tr.)`,

    zoomCardTitle: title => `Phóng to: ${title}`,
    footerTagline: 'Toán tích lũy, không kịp quên',
    footerText: 'Haebol Math haebol.com | Toán tích lũy, không kịp quên',
  },

  bn: {
    prevTerm: 'আগের পর্ব',
    nextTerm: 'পরের পর্ব',
    selectGradeTermTitle: 'শ্রেণি ও পর্ব নির্বাচন',
    gradeDropdownHeading: 'শ্রেণি · পর্ব নির্বাচন',
    currentPrefix: label => `বর্তমান: ${label}`,
    printBtn: 'প্রিন্ট',
    printBtnTitle: 'A4 ওয়ার্কশিট প্রিন্ট সেটিংস খুলুন',
    langSelectorAria: 'ভাষা নির্বাচন',
    familyMenuLabel: 'HAEBOL ফ্যামিলি অ্যাপ',
    familyHomeLabel: 'হোম',
    gradeLabelFull: gt => {
      const [g, t] = parseGradeTerm(gt);
      return `শ্রেণি ${toBnNum(g)} · পর্ব ${toBnNum(t)}`;
    },
    gradeLabelShort: gt => {
      const [g, t] = parseGradeTerm(gt);
      return `শ্রেণি ${toBnNum(g)}·${toBnNum(t)}`;
    },

    unitTabsAria: 'অধ্যায় নির্বাচন',
    navAria: 'অধ্যায়, মোড ও ওয়ার্কশিট নির্বাচন',
    modeGroupAria: 'শেখার মোড নির্বাচন',
    modeCumulativeMobile: 'ক্রমান্বয়',
    modeCumulativeDesktop: 'ক্রমান্বয়',
    modeDrillMobile: 'অনুশীলন',
    modeDrillDesktop: 'অনুশীলন',
    modeConceptMobile: 'ধারণা',
    modeConceptDesktop: 'ধারণা ১-পাতা',
    modeConceptTitle: 'মূল ধারণা ১-পাতা শিট (৬টি ভিজ্যুয়াল কার্ড)',
    answerShow: 'উত্তর',
    answerHide: 'লুকান',
    answerExampleShort: 'নমুনা',
    answerAriaShow: 'উত্তর দেখুন',
    answerAriaHide: 'উত্তর লুকান',
    answerAriaExample: 'নমুনা সমাধান চালু',
    answerTooltipNormal: 'উত্তর বা প্রথম নমুনা সমাধান নির্বাচন করুন',
    notUsedInConcept: 'ধারণা পাতায় প্রযোজ্য নয়',
    answerMenuHide: 'উত্তর লুকান (ফাঁকা শিট)',
    answerMenuExample: 'নমুনা সমাধান প্রিভিউ',
    answerMenuExampleSub: '১ম লক্ষ্য: লাল সমাধান + নীল উত্তর',
    answerMenuAll: 'সব উত্তর দেখুন',
    refreshBtn: 'নতুন',
    refreshAria: 'নতুন প্রশ্ন তৈরি করুন',
    refreshTooltip: 'নতুন সংখ্যা দিয়ে প্রশ্ন পরিবর্তন করুন',
    prevStepAria: 'আগের ধাপ',
    prevStepTitle: 'আগের ধাপের ওয়ার্কশিট',
    nextStepAria: 'পরের ধাপ',
    nextStepTitle: 'পরের ধাপের ওয়ার্কশিট',
    conceptShortcutTitle: 'ধারণা ১-পাতা খুলুন',
    conceptShortcutSub: 'শিক্ষক ছাড়াই নিজে শিখতে পারবেন (A4 ১ পাতা)',
    g2DrillHeader: 'অনুশীলন · একক নামতা চর্চা (২–৯ + বিশেষ)',
    g2CumulativeHeader: 'ক্রমান্বয় · নামতা অনুশীলন (গুচ্ছ · সামগ্রিক)',
    totalStepsCount: n => `মোট ${toBnNum(n)}টি ধাপ`,
    conceptCardTooltip: titles => `ধারণা শিটে অন্তর্ভুক্ত: ${titles} (খুলতে ক্লিক করুন)`,
    jmanMathLinkTitle: 'J-man Math খুলুন',

    printModalTitle: 'ওয়ার্কশিট প্রিন্ট',
    closeAria: 'বন্ধ করুন',
    modeBadgeCumulative: 'ক্রমান্বয়',
    modeBadgeDrill: 'অনুশীলন',
    optExampleSolution: '১ম লক্ষ্যের নমুনা সমাধান যোগ করুন (লাল সমাধান + নীল উত্তর)',
    optFilledAnswers: 'সম্পূর্ণ উত্তরপত্রসহ প্রিন্ট (+১ পাতা)',
    optBottomStrip: 'নিচে ছোট এক লাইনের উত্তরসহ প্রিন্ট (+১ পাতা)',
    basketTitle: 'পছন্দমতো ধাপ বেছে প্রিন্ট',
    basketSub: '(সমন্বিত উত্তরপত্রসহ)',
    selectAll: 'সব নির্বাচন',
    selectCurrentOnly: 'শুধু বর্তমান',
    clearAll: 'বাতিল',
    selectedPagesCount: n => `নির্বাচিত ${toBnNum(n)} পাতা`,
    optConsolidatedAnswers: 'সমন্বিত উত্তরপত্র (+১ পাতা)',
    currentStepBadge: 'বর্তমান',
    printCurrentSingle: 'বর্তমান ১ পাতা প্রিন্ট',
    printCurrentMulti: n => `বর্তমান প্রিন্ট (${toBnNum(n)} পাতা)`,
    printSelectedBtn: n => `নির্বাচিত প্রিন্ট (${toBnNum(n)} পাতা)`,
    printFullBtn: n => `সম্পূর্ণ অধ্যায় (${toBnNum(n)} পাতা)`,

    zoomCardTitle: title => `বড় করে দেখুন: ${title}`,
    footerTagline: 'ভুলে যাওয়ার আগেই ক্রমান্বয় গণিত',
    footerText: 'হাইবোল গণিত haebol.com | ভুলে যাওয়ার আগেই ক্রমান্বয় গণিত',
  },
};

/** Translated unit menu names (UI navigation tabs only; worksheet content remains Korean) */
const UNIT_SHORT_NAME_MAP: Record<string, Record<Exclude<LangCode, 'ko'>, string>> = {
  '1-1::3': { en: '3. Add & Subtract', vi: '3. Cộng và trừ', bn: '৩. যোগ ও বিয়োগ' },
  '1-2::2': { en: '2. Add & Sub (1)', vi: '2. Cộng và trừ (1)', bn: '২. যোগ ও বিয়োগ (১)' },
  '1-2::4': { en: '4. Add & Sub (2)', vi: '4. Cộng và trừ (2)', bn: '৪. যোগ ও বিয়োগ (২)' },
  '1-2::5': { en: '5. Telling Time', vi: '5. Xem đồng hồ', bn: '৫. ঘড়ি দেখা' },
  '1-2::6': { en: '6. Add & Sub (3)', vi: '6. Cộng và trừ (3)', bn: '৬. যোগ ও বিয়োগ (৩)' },
  '2-1::3': { en: '3. Add & Subtract', vi: '3. Cộng và trừ', bn: '৩. যোগ ও বিয়োগ' },
  '2-1::4': { en: '4. Measuring Length', vi: '4. Đo độ dài', bn: '৪. দৈর্ঘ্য পরিমাপ' },
  '2-1::6': { en: '6. Multiplication', vi: '6. Phép nhân', bn: '৬. গুণ' },
  '2-2::2': { en: '2. Times Tables', vi: '2. Bảng cửu chương', bn: '২. গুণের নামতা' },
  '2-2::3': { en: '3. Measuring Length', vi: '3. Đo độ dài', bn: '৩. দৈর্ঘ্য পরিমাপ' },
  '2-2::4': { en: '4. Time & Duration', vi: '4. Giờ và thời gian', bn: '৪. সময়' },
  '3-1::1': { en: '1. Add & Subtract', vi: '1. Cộng và trừ', bn: '১. যোগ ও বিয়োগ' },
  '3-1::2': { en: '2. Plane Figures', vi: '2. Hình phẳng', bn: '২. সমতল জ্যামিতি' },
  '3-1::3': { en: '3. Division', vi: '3. Phép chia', bn: '৩. ভাগ' },
  '3-1::4': { en: '4. Multiplication', vi: '4. Phép nhân', bn: '৪. গুণ' },
  '3-1::5': { en: '5. Length & Time', vi: '5. Độ dài & Thời gian', bn: '৫. দৈর্ঘ্য ও সময়' },
  '3-1::6': { en: '6. Fractions & Decimals', vi: '6. Phân số & Số thập phân', bn: '৬. ভগ্নাংশ ও দশমিক' },
  '3-2::1': { en: '1. Multiplication', vi: '1. Phép nhân', bn: '১. গুণ' },
  '3-2::2': { en: '2. Division', vi: '2. Phép chia', bn: '২. ভাগ' },
  '3-2::3': { en: '3. Circles', vi: '3. Hình tròn', bn: '৩. বৃত্ত' },
  '3-2::4': { en: '4. Fractions', vi: '4. Phân số', bn: '৪. ভগ্নাংশ' },
  '3-2::5': { en: '5. Capacity & Weight', vi: '5. Dung tích & Khối lượng', bn: '৫. ধারণক্ষমতা ও ওজন' },
  '3-2::6': { en: '6. Pictographs', vi: '6. Biểu đồ tranh', bn: '৬. চিত্রলেখ' },
  '4-1::2': { en: '2. Angles', vi: '2. Góc', bn: '২. কোণ' },
  '4-1::3': { en: '3. Multiply & Divide', vi: '3. Nhân và chia', bn: '৩. গুণ ও ভাগ' },
  '4-2::1': { en: '1. Fraction Add & Sub', vi: '1. Cộng trừ phân số', bn: '১. ভগ্নাংশের যোগ-বিয়োগ' },
  '4-2::3': { en: '3. Decimal Add & Sub', vi: '3. Cộng trừ số thập phân', bn: '৩. দশমিকের যোগ-বিয়োগ' },
  '5-1::1': { en: '1. Mixed Operations', vi: '1. Phép tính hỗn hợp', bn: '১. মিশ্র হিসাব' },
  '5-1::2': { en: '2. Factors & Multiples', vi: '2. Ước và bội', bn: '২. গুণনীয়ক ও গুণিতক' },
  '5-1::4': { en: '4. Simplify & Common Denom.', vi: '4. Rút gọn & Quy đồng', bn: '৪. লঘিষ্ঠকরণ ও সমহর' },
  '5-1::5': { en: '5. Fraction Add & Sub', vi: '5. Cộng trừ phân số', bn: '৫. ভগ্নাংশের যোগ-বিয়োগ' },
  '5-1::6': { en: '6. Perimeter & Area', vi: '6. Chu vi & Diện tích', bn: '৬. পরিসীমা ও ক্ষেত্রফল' },
  '5-2::1': { en: '1. Ranges & Rounding', vi: '1. Phạm vi & Làm tròn', bn: '১. সীমা ও আসন্নমান' },
  '5-2::2': { en: '2. Fraction Multiply', vi: '2. Nhân phân số', bn: '২. ভগ্নাংশের গুণ' },
  '5-2::4': { en: '4. Decimal Multiply', vi: '4. Nhân số thập phân', bn: '৪. দশমিকের গুণ' },
  '6-1::1': { en: '1. Fraction Division', vi: '1. Chia phân số', bn: '১. ভগ্নাংশের ভাগ' },
  '6-1::3': { en: '3. Decimal Division', vi: '3. Chia số thập phân', bn: '৩. দশমিকের ভাগ' },
  '6-1::6': { en: '6. Volume & Surface Area', vi: '6. Thể tích & Diện tích', bn: '৬. আয়তন ও পৃষ্ঠতল' },
  '6-2::1': { en: '1. Fraction Division', vi: '1. Chia phân số', bn: '১. ভগ্নাংশের ভাগ' },
  '6-2::2': { en: '2. Decimal Division', vi: '2. Chia số thập phân', bn: '২. দশমিকের ভাগ' },
  '6-2::5': { en: '5. Area of Circles', vi: '5. Diện tích hình tròn', bn: '৫. বৃত্তের ক্ষেত্রফল' },
};

export function getLocalizedUnitShortName(
  gradeTerm: string,
  unitId: number,
  koreanFallback: string,
  lang: LangCode
): string {
  if (lang === 'ko') return koreanFallback;
  const entry = UNIT_SHORT_NAME_MAP[`${gradeTerm}::${unitId}`];
  return entry?.[lang] || koreanFallback;
}

/**
 * English-only step titles for all non-Korean users (en / vi / bn).
 * Expanded progressively as each unit is unlocked for public release.
 */
const STEP_TITLE_EN_MAP: Record<string, string> = {
  // 3-2 Unit 4: Fractions (4. 분수 · 13 steps)
  unit4_step01: 'Express as Fractions (Count)',
  unit4_step02: 'Express as Fractions (Groups)',
  unit4_step03: 'Fraction of a Number (1/5 of 20)',
  unit4_step04: 'Fraction of a Number (3/5 of 20)',
  unit4_step05: 'Types of Fractions (Proper·Improper·Mixed)',
  unit4_step06: 'Mixed Number → Improper Fraction',
  unit4_step07: 'Improper Fraction → Mixed Number',
  unit4_step08: 'Compare Fractions (Same Denominator)',
  unit4_step09: 'Compare Mixed & Improper Fractions',
  unit4_step_numberline: '[Special] Fractions on a Number Line',
  unit4_step13: '[Review] Fraction of a Number (3/5 of 10)',
  unit4_step10: '[Review] Improper ↔ Mixed Fractions',
  unit4_step11: '[Review] Comparing Fractions',
  unit4_step12: '[Review] Unit 4 Full Fractions',
};

export function getLocalizedStepTitle(
  stepId: string | undefined | null,
  koreanFallback: string,
  lang: LangCode
): string {
  if (lang === 'ko' || !stepId) return koreanFallback;
  return STEP_TITLE_EN_MAP[stepId] || koreanFallback;
}

/**
 * Bilingual (Korean + English) worksheet stage headers for non-Korean users.
 * Preserves Korean school math terminology while clarifying each stage immediately.
 */
const ROLE_LABEL_EN_MAP: Record<string, string> = {
  선수학습: '선수학습 · Warm-up',
  누적복습: '누적복습 · Review',
  오늘목표: "오늘목표 · Today's Goal",
  반복연산: '반복연산 · Drill',
  '분수 읽기': '분수 읽기 · Read Fractions',
  '화살표 표시': '화살표 표시 · Mark Arrows',
  '특화 집중': '특화 집중 · Special Focus',
  '오개념 점검': '오개념 점검 · Mistake Check',
};

export function getLocalizedRoleLabel(koreanLabel: string, lang: LangCode): string {
  if (lang === 'ko') return koreanLabel;
  return ROLE_LABEL_EN_MAP[koreanLabel] || koreanLabel;
}

interface LanguageContextValue {
  lang: LangCode;
  setLang: (next: LangCode) => void;
  t: UiMessages;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'ko',
  setLang: () => {},
  t: UI_MESSAGES.ko,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LangCode>(() => detectInitialLang());

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const setLang = (next: LangCode) => {
    setLangState(next);
    persistLang(next);
  };

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: UI_MESSAGES[lang],
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useI18n(): LanguageContextValue {
  return useContext(LanguageContext);
}
