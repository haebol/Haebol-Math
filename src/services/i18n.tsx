/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useEffect, useId, useMemo, useState } from 'react';
import { STEP_TITLES_EN_G1_2 } from './i18n/steps_g1_2';
import { STEP_TITLES_EN_G3_4 } from './i18n/steps_g3_4';
import { STEP_TITLES_EN_G5_6 } from './i18n/steps_g5_6';
import { STEP_TITLES_VI_G1_2 } from './i18n/steps_g1_2_vi';
import { STEP_TITLES_VI_G3_4 } from './i18n/steps_g3_4_vi';
import { STEP_TITLES_VI_G5_6 } from './i18n/steps_g5_6_vi';
import { STEP_TITLES_BN_G1_2 } from './i18n/steps_g1_2_bn';
import { STEP_TITLES_BN_G3_4 } from './i18n/steps_g3_4_bn';
import { STEP_TITLES_BN_G5_6 } from './i18n/steps_g5_6_bn';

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
  brandTitle: string;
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
  g2PartFront: (dan: number) => string;
  g2PartBack: (dan: number) => string;
  g2PartAll: (dan: number) => string;
  totalStepsCount: (n: number) => string;
  unitsCount: (n: number) => string;
  vacationShortBadge: string;
  conceptCardTooltip: (titles: string) => string;
  jmanMathLinkTitle: string;
  vacationTabLabel: string;
  vacationTabTitle: string;

  // Vacation inline bar & cover picker
  coverBtn: string;
  coverPickerBtnTitle: string;
  coverPickerAria: string;
  coverPickerTitle: string;
  coverPickerSub: string;
  schoolPlaceholder: string;
  schoolAria: string;
  studentPlaceholder: string;
  studentAria: string;
  vacationAnswerTooltip: string;
  vacationAnswerDisabledTooltip: string;
  vacationRefreshAria: string;
  vacationNavAria: string;
  prevPageLabel: string;
  nextPageLabel: string;
  vacationCoverDefaultTitle: string;
  vacationCoverEyebrow: string;
  vacationCoverGradeOnly: (gradeNum: string) => string;
  vacationCoverSchoolSuffix: string;
  vacationCoverGradeSuffix: string;
  vacationCoverNameLabel: string;
  vacationCoverPageLabel: string;
  vacationCoverPageMeta: string;
  vacationAnswerPageLabel: (totalSheets: number) => string;
  vacationAnswerPageMeta: string;
  vacationHeaderTitle: (gradeTerm: string, unitShort: string, stepTitle: string) => string;
  vacationDateLine: string;
  vacationPageNumLabel: (pageNum: number) => string;

  // PrintOptionsModal
  printModalTitle: string;
  printVacationTitle: string;
  printVacationSelectHeading: string;
  printVacationSheetsCount: (n: number) => string;
  printOptCover: string;
  printOptCoverSub: string;
  printOptVacAnswers: string;
  printOptVacAnswersSub: (n: number) => string;
  printSummaryCover: string;
  printSummaryBody: (n: number) => string;
  printSummaryAnswer: string;
  printSummaryTotal: (n: number) => string;
  printAllAtOnceBtn: string;
  closeAria: string;
  printSectionWorksheet: string;
  printOptExample1: string;
  printOptAnswerQr: string;
  printSectionAnswer: string;
  printOptInlineAnswer: string;
  printOptSeparateAnswer: string;
  printCurrentPageBtn: string;
  printUnitBlogPdfBtn: string;

  // Worksheet / Concept / Consolidated Answer Sheet chrome
  worksheetBrandCumulative: string;
  worksheetBrandDrill: string;
  worksheetBrandVacation: string;
  worksheetAnswerKeyTag: string;
  worksheetNameLabel: string;
  worksheetDateLabel: string;
  worksheetAnswerStripTag: string;
  worksheetFooterBrand: string;
  worksheetBadgeChallenge: string;
  worksheetBadgeExample: string;
  worksheetTipTag: string;
  worksheetAnswerWord: string;
  worksheetRefreshOneTitle: string;
  worksheetG2ExampleSkip: (n1: number, n2: number) => string;
  worksheetG2ExamplePrefix: string;
  qrBadgeTop: string;
  qrBadgeBottom: string;
  qrBadgeTitle: string;
  qrBadgeAria: string;
  conceptHeaderSuffix: string;
  conceptMemoLabel: string;
  conceptMoreCardsLead: string;
  consolidatedAnswerTitle: string;
  consolidatedPrintDate: (dateStr: string) => string;
  consolidatedTotalSheets: (n: number) => string;

  // QR Answer Key View
  qrPageTitle: string;
  qrBackToSheetBtn: string;
  qrMakeSheetBtn: string;
  qrNewSheetPrintBtn: string;
  qrGateHeading: string;
  qrGateDescLine1: string;
  qrGateDescLine2: (n: number) => string;
  qrRevealBtn: string;
  qrHideBtn: string;
  qrItemNum: (n: number) => string;
  qrStepNum: (n: number) => string;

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
    brandTitle: '해볼수학',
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
    g2PartFront: dan => `${dan}단 앞`,
    g2PartBack: dan => `${dan}단 뒤`,
    g2PartAll: dan => `${dan}단 전체`,
    totalStepsCount: n => `총 ${n}차시`,
    unitsCount: n => `${n}개 단원`,
    vacationShortBadge: '방학',
    conceptCardTooltip: titles => `개념 1장 포카 수록: ${titles} (클릭하면 개념 1장으로 이동)`,
    jmanMathLinkTitle: 'J-man수학 바로가기',
    vacationTabLabel: '방학연산',
    vacationTabTitle: '방학 연산 총복습 묶음 (표지 선택 · 새 문제 생성 · 인쇄/PDF)',

    coverBtn: '표지',
    coverPickerBtnTitle: '방학연산 표지 6종 선택',
    coverPickerAria: '표지 디자인 6종',
    coverPickerTitle: '표지 선택',
    coverPickerSub: '겨울 · 여름 / 저·중·고학년',
    schoolPlaceholder: '학교',
    schoolAria: '표지 학교 이름',
    studentPlaceholder: '이름',
    studentAria: '표지 학생 이름',
    vacationAnswerTooltip: '현재 쪽 정답 보기/숨기기',
    vacationAnswerDisabledTooltip: '표지·정답지에서는 사용 안 함',
    vacationRefreshAria: '방학연산 전체 새 문제로 바꾸기',
    vacationNavAria: '방학연산 학기·표지 및 쪽 이동',
    prevPageLabel: '이전 쪽',
    nextPageLabel: '다음 쪽',
    vacationCoverDefaultTitle: '해볼 방학 연산',
    vacationCoverEyebrow: '해볼수학 | 잊을 틈 없는 누적연산',
    vacationCoverGradeOnly: g => `${g}학년`,
    vacationCoverSchoolSuffix: '초등학교',
    vacationCoverGradeSuffix: '학년',
    vacationCoverNameLabel: '이름',
    vacationCoverPageLabel: '표지 · 해볼 방학 연산',
    vacationCoverPageMeta: '표지',
    vacationAnswerPageLabel: n => `1장 압축 정답지 (전 ${n}장)`,
    vacationAnswerPageMeta: '정답지',
    vacationHeaderTitle: (gt, unitShort, stepTitle) =>
      `[${gt}] 해볼 방학 연산 | ${unitShort} : ${stepTitle}`,
    vacationDateLine: '날짜 (      월      일)',
    vacationPageNumLabel: n => `${n}쪽`,

    printModalTitle: '학습지 인쇄',
    printVacationTitle: '방학연산 인쇄',
    printVacationSelectHeading: '인쇄 구성 선택',
    printVacationSheetsCount: n => `본문 ${n}장`,
    printOptCover: '표지 포함',
    printOptCoverSub: '선택한 수채화 표지 + 학교·이름 (1장)',
    printOptVacAnswers: '정답지 포함',
    printOptVacAnswersSub: n => `전 ${n}장 1장 압축 정답지 (1장)`,
    printSummaryCover: '표지 1',
    printSummaryBody: n => `본문 ${n}`,
    printSummaryAnswer: '정답지 1',
    printSummaryTotal: n => `총 ${n}쪽`,
    printAllAtOnceBtn: '한 번에 인쇄',
    closeAria: '닫기',
    printSectionWorksheet: '1) 문제지 인쇄',
    printOptExample1: '예시풀이 1개 포함',
    printOptAnswerQr: '정답 확인 QR코드 포함 (상단 우측)',
    printSectionAnswer: '2) 정답지 인쇄',
    printOptInlineAnswer: '문제지에 정답 표기',
    printOptSeparateAnswer: '정답만 따로 인쇄',
    printCurrentPageBtn: '현재 페이지 인쇄',
    printUnitBlogPdfBtn: '단원 전체 PDF (블로그)',

    worksheetBrandCumulative: '해볼수학 누적연산',
    worksheetBrandDrill: '해볼수학 반복연산',
    worksheetBrandVacation: '해볼 방학 연산',
    worksheetAnswerKeyTag: '(정답지)',
    worksheetNameLabel: '이름',
    worksheetDateLabel: '날짜',
    worksheetAnswerStripTag: '[정답]',
    worksheetFooterBrand: '© 해볼수학 (haebol.com) | 잊을 틈 없는 누적연산',
    worksheetBadgeChallenge: '도전',
    worksheetBadgeExample: '예시풀이',
    worksheetTipTag: '[풀이팁]',
    worksheetAnswerWord: '답',
    worksheetRefreshOneTitle: '이 문제만 새로고침',
    worksheetG2ExampleSkip: (n1, n2) => `예시: ${n1}씩 ${n2}번`,
    worksheetG2ExamplePrefix: '예시',
    qrBadgeTop: '정',
    qrBadgeBottom: '답',
    qrBadgeTitle: '정답 확인 QR코드 (클릭해서 미리보기 · 인쇄 후 스캔)',
    qrBadgeAria: '정답 확인 QR코드',
    conceptHeaderSuffix: '핵심 개념 1장',
    conceptMemoLabel: '메모',
    conceptMoreCardsLead: '더 많은 수학 개념 카드를 보고 싶다면,',
    consolidatedAnswerTitle: '통합 정답지',
    consolidatedPrintDate: d => `출력일: ${d}`,
    consolidatedTotalSheets: n => `총 ${n}장 분량`,

    qrPageTitle: '해볼수학 정답 확인',
    qrBackToSheetBtn: '학습지로 돌아가기',
    qrMakeSheetBtn: '학습지 만들기',
    qrNewSheetPrintBtn: '새 학습지 무료 인쇄',
    qrGateHeading: '채점할 준비가 되었나요?',
    qrGateDescLine1: '아이가 스스로 답을 미리 보지 않도록',
    qrGateDescLine2: n => `아래 버튼을 누르면 이 학습지의 정답 ${n}문항이 열립니다.`,
    qrRevealBtn: '정답 확인하기',
    qrHideBtn: '정답 가리기',
    qrItemNum: n => `${n}번`,
    qrStepNum: n => `${n}차시`,

    zoomCardTitle: title => `${title} 크게 보기`,
    footerTagline: '잊을 틈 없는 누적연산',
    footerText: '해볼수학 haebol.com | 잊을 틈 없는 누적연산',
  },

  en: {
    brandTitle: 'Haebol Math',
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
    g2PartFront: dan => `×${dan} (1–5)`,
    g2PartBack: dan => `×${dan} (6–9)`,
    g2PartAll: dan => `×${dan} Full`,
    totalStepsCount: n => `${n} lessons`,
    unitsCount: n => `${n} units`,
    vacationShortBadge: 'Break',
    conceptCardTooltip: titles => `Included in Concept Sheet: ${titles} (Click to open)`,
    jmanMathLinkTitle: 'Go to J-man Math',
    vacationTabLabel: 'Vacation',
    vacationTabTitle: 'Vacation Review Workbook (Choose cover · Regenerate · Print/PDF)',

    coverBtn: 'Cover',
    coverPickerBtnTitle: 'Choose from 6 vacation workbook covers',
    coverPickerAria: '6 Cover Designs',
    coverPickerTitle: 'Cover Design',
    coverPickerSub: 'Winter · Summer / Grades',
    schoolPlaceholder: 'School',
    schoolAria: 'Cover school name',
    studentPlaceholder: 'Name',
    studentAria: 'Cover student name',
    vacationAnswerTooltip: 'Show or hide answers for this page',
    vacationAnswerDisabledTooltip: 'Not used on Cover or Answer Key',
    vacationRefreshAria: 'Regenerate all vacation workbook problems',
    vacationNavAria: 'Vacation workbook grade, cover and page navigation',
    prevPageLabel: 'Previous page',
    nextPageLabel: 'Next page',
    vacationCoverDefaultTitle: 'Haebol Vacation Math',
    vacationCoverEyebrow: 'Haebol Math | Cumulative math, before you forget',
    vacationCoverGradeOnly: g => `Grade ${g}`,
    vacationCoverSchoolSuffix: 'School',
    vacationCoverGradeSuffix: 'Grade',
    vacationCoverNameLabel: 'Name',
    vacationCoverPageLabel: 'Cover · Haebol Vacation Math',
    vacationCoverPageMeta: 'Cover',
    vacationAnswerPageLabel: n => `1-Page Answer Key (${n} sheets)`,
    vacationAnswerPageMeta: 'Answers',
    vacationHeaderTitle: (gt, unitShort, stepTitle) =>
      `${gt} Vacation Review | ${unitShort} · ${stepTitle}`,
    vacationDateLine: 'Date (     /     )',
    vacationPageNumLabel: n => `p.${n}`,

    printModalTitle: 'Print Worksheet',
    printVacationTitle: 'Print Vacation Pack',
    printVacationSelectHeading: 'Select Pages to Print',
    printVacationSheetsCount: n => `${n} sheets`,
    printOptCover: 'Include Cover',
    printOptCoverSub: 'Selected watercolor cover + school & name (1p)',
    printOptVacAnswers: 'Include Answer Key',
    printOptVacAnswersSub: n => `Compact 1-page key for all ${n} sheets (1p)`,
    printSummaryCover: 'Cover 1',
    printSummaryBody: n => `Sheets ${n}`,
    printSummaryAnswer: 'Answers 1',
    printSummaryTotal: n => `Total ${n}p`,
    printAllAtOnceBtn: 'Print All',
    closeAria: 'Close',
    printSectionWorksheet: '1) Worksheet Print',
    printOptExample1: 'Include 1 Sample Solution',
    printOptAnswerQr: 'Include Answer QR Code (Top Right)',
    printSectionAnswer: '2) Answer Key Print',
    printOptInlineAnswer: 'Print Answers on Worksheet',
    printOptSeparateAnswer: 'Print Separate Answer Key',
    printCurrentPageBtn: 'Print This Page',
    printUnitBlogPdfBtn: 'Full Unit PDF (Blog)',

    worksheetBrandCumulative: 'Haebol Cumulative',
    worksheetBrandDrill: 'Haebol Drill',
    worksheetBrandVacation: 'Haebol Vacation Review',
    worksheetAnswerKeyTag: '(Answer Key)',
    worksheetNameLabel: 'Name',
    worksheetDateLabel: 'Date',
    worksheetAnswerStripTag: '[Answers]',
    worksheetFooterBrand: '© Haebol Math (haebol.com) | Cumulative math, before you forget',
    worksheetBadgeChallenge: 'Bonus',
    worksheetBadgeExample: 'Example',
    worksheetTipTag: '[Tip]',
    worksheetAnswerWord: 'Ans',
    worksheetRefreshOneTitle: 'Refresh only this problem',
    worksheetG2ExampleSkip: (n1, n2) => `Ex: ${n1} × ${n2}`,
    worksheetG2ExamplePrefix: 'Ex',
    qrBadgeTop: 'Q',
    qrBadgeBottom: 'R',
    qrBadgeTitle: 'Answer Key QR Code (Click to preview · Scan after printing)',
    qrBadgeAria: 'Answer Key QR Code',
    conceptHeaderSuffix: '1-Page Core Concepts',
    conceptMemoLabel: 'Notes',
    conceptMoreCardsLead: 'Want more visual math concept cards? Visit',
    consolidatedAnswerTitle: 'Answer Key',
    consolidatedPrintDate: d => `Date: ${d}`,
    consolidatedTotalSheets: n => `${n} sheets`,

    qrPageTitle: 'Haebol Math Answer Key',
    qrBackToSheetBtn: 'Back to Sheet',
    qrMakeSheetBtn: 'Make Worksheet',
    qrNewSheetPrintBtn: 'Print New Worksheet',
    qrGateHeading: 'Ready to check answers?',
    qrGateDescLine1: 'To prevent accidental peeking,',
    qrGateDescLine2: n => `tap the button below to reveal all ${n} answers for this sheet.`,
    qrRevealBtn: 'Reveal Answers',
    qrHideBtn: 'Hide Answers',
    qrItemNum: n => `#${n}`,
    qrStepNum: n => `Lesson ${n}`,

    zoomCardTitle: title => `Zoom in: ${title}`,
    footerTagline: 'Cumulative math, before you forget',
    footerText: 'Haebol Math haebol.com | Cumulative math, before you forget',
  },

  vi: {
    brandTitle: 'Haebol Math',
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
    g2PartFront: dan => `Bảng ${dan} (1–5)`,
    g2PartBack: dan => `Bảng ${dan} (6–9)`,
    g2PartAll: dan => `Cả bảng ${dan}`,
    totalStepsCount: n => `Tổng ${n} bài`,
    unitsCount: n => `${n} chương`,
    vacationShortBadge: 'Nghỉ',
    conceptCardTooltip: titles => `Có trong Khái niệm 1 trang: ${titles} (Nhấn để mở)`,
    jmanMathLinkTitle: 'Mở J-man Math',
    vacationTabLabel: 'Ôn nghỉ',
    vacationTabTitle: 'Bộ bài ôn tập kỳ nghỉ (Chọn bìa · Đổi đề · In/PDF)',

    coverBtn: 'Bìa',
    coverPickerBtnTitle: 'Chọn 1 trong 6 mẫu bìa ôn tập',
    coverPickerAria: '6 mẫu bìa màu nước',
    coverPickerTitle: 'Chọn mẫu bìa',
    coverPickerSub: 'Mùa đông · Mùa hè / Lớp',
    schoolPlaceholder: 'Trường',
    schoolAria: 'Tên trường trên bìa',
    studentPlaceholder: 'Tên',
    studentAria: 'Tên học sinh trên bìa',
    vacationAnswerTooltip: 'Hiện hoặc ẩn đáp án trang này',
    vacationAnswerDisabledTooltip: 'Không dùng ở trang Bìa hoặc Đáp án',
    vacationRefreshAria: 'Đổi đề mới cho toàn bộ tập ôn tập',
    vacationNavAria: 'Chọn lớp, mẫu bìa và chuyển trang ôn tập',
    prevPageLabel: 'Trang trước',
    nextPageLabel: 'Trang sau',
    vacationCoverDefaultTitle: 'Haebol Toán Nghỉ Hè·Đông',
    vacationCoverEyebrow: 'Haebol Math | Toán tích lũy, không kịp quên',
    vacationCoverGradeOnly: g => `Lớp ${g}`,
    vacationCoverSchoolSuffix: 'Tiểu học',
    vacationCoverGradeSuffix: 'Lớp',
    vacationCoverNameLabel: 'Họ tên',
    vacationCoverPageLabel: 'Bìa · Haebol Toán ôn nghỉ',
    vacationCoverPageMeta: 'Bìa',
    vacationAnswerPageLabel: n => `Đáp án gọn 1 trang (Cả ${n} phiếu)`,
    vacationAnswerPageMeta: 'Đáp án',
    vacationHeaderTitle: (gt, unitShort, stepTitle) =>
      `Ôn tập ${gt} | ${unitShort} · ${stepTitle}`,
    vacationDateLine: 'Ngày (     /     )',
    vacationPageNumLabel: n => `Tr.${n}`,

    printModalTitle: 'In phiếu bài tập',
    printVacationTitle: 'In tập ôn nghỉ',
    printVacationSelectHeading: 'Chọn trang cần in',
    printVacationSheetsCount: n => `${n} phiếu`,
    printOptCover: 'Kèm trang bìa',
    printOptCoverSub: 'Bìa màu nước đã chọn + Trường & Tên (1 tr)',
    printOptVacAnswers: 'Kèm trang đáp án',
    printOptVacAnswersSub: n => `Đáp án gọn 1 trang cho cả ${n} phiếu (1 tr)`,
    printSummaryCover: 'Bìa 1',
    printSummaryBody: n => `Bài ${n}`,
    printSummaryAnswer: 'Đáp án 1',
    printSummaryTotal: n => `Tổng ${n} tr`,
    printAllAtOnceBtn: 'In tất cả',
    closeAria: 'Đóng',
    printSectionWorksheet: '1) In phiếu bài tập',
    printOptExample1: 'Kèm 1 lời giải mẫu',
    printOptAnswerQr: 'Kèm mã QR xem đáp án (góc trên phải)',
    printSectionAnswer: '2) In đáp án',
    printOptInlineAnswer: 'In đáp án ngay trên phiếu',
    printOptSeparateAnswer: 'In riêng trang đáp án',
    printCurrentPageBtn: 'In trang hiện tại',
    printUnitBlogPdfBtn: 'PDF cả chương (Blog)',

    worksheetBrandCumulative: 'Haebol Tích lũy',
    worksheetBrandDrill: 'Haebol Luyện tập',
    worksheetBrandVacation: 'Haebol Ôn tập kỳ nghỉ',
    worksheetAnswerKeyTag: '(Đáp án)',
    worksheetNameLabel: 'Tên',
    worksheetDateLabel: 'Ngày',
    worksheetAnswerStripTag: '[Đáp án]',
    worksheetFooterBrand: '© Haebol Math (haebol.com) | Toán tích lũy, không kịp quên',
    worksheetBadgeChallenge: 'Thử thách',
    worksheetBadgeExample: 'Bài mẫu',
    worksheetTipTag: '[Mẹo giải]',
    worksheetAnswerWord: 'ĐS',
    worksheetRefreshOneTitle: 'Đổi riêng câu này',
    worksheetG2ExampleSkip: (n1, n2) => `Mẫu: ${n1} × ${n2}`,
    worksheetG2ExamplePrefix: 'Mẫu',
    qrBadgeTop: 'Q',
    qrBadgeBottom: 'R',
    qrBadgeTitle: 'Mã QR xem đáp án (Nhấn xem trước · Quét sau khi in)',
    qrBadgeAria: 'Mã QR xem đáp án',
    conceptHeaderSuffix: 'Khái niệm cốt lõi 1 trang',
    conceptMemoLabel: 'Ghi chú',
    conceptMoreCardsLead: 'Muốn xem thêm thẻ khái niệm toán học? Ghé',
    consolidatedAnswerTitle: 'Bảng đáp án tổng hợp',
    consolidatedPrintDate: d => `Ngày in: ${d}`,
    consolidatedTotalSheets: n => `Tổng ${n} phiếu`,

    qrPageTitle: 'Xem đáp án Haebol Math',
    qrBackToSheetBtn: 'Quay lại phiếu',
    qrMakeSheetBtn: 'Tạo phiếu bài tập',
    qrNewSheetPrintBtn: 'In phiếu mới miễn phí',
    qrGateHeading: 'Sẵn sàng chấm bài chưa?',
    qrGateDescLine1: 'Để học sinh không vô tình nhìn trước đáp án,',
    qrGateDescLine2: n => `nhấn nút bên dưới để mở đáp án ${n} câu của phiếu này.`,
    qrRevealBtn: 'Xem đáp án',
    qrHideBtn: 'Ẩn đáp án',
    qrItemNum: n => `Câu ${n}`,
    qrStepNum: n => `Bài ${n}`,

    zoomCardTitle: title => `Phóng to: ${title}`,
    footerTagline: 'Toán tích lũy, không kịp quên',
    footerText: 'Haebol Math haebol.com | Toán tích lũy, không kịp quên',
  },

  bn: {
    brandTitle: 'Haebol Math',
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
    g2PartFront: dan => `${toBnNum(dan)}-এর (১–৫)`,
    g2PartBack: dan => `${toBnNum(dan)}-এর (৬–৯)`,
    g2PartAll: dan => `${toBnNum(dan)} সম্পূর্ণ`,
    totalStepsCount: n => `মোট ${toBnNum(n)}টি ধাপ`,
    unitsCount: n => `${toBnNum(n)}টি অধ্যায়`,
    vacationShortBadge: 'ছুটি',
    conceptCardTooltip: titles => `ধারণা শিটে অন্তর্ভুক্ত: ${titles} (খুলতে ক্লিক করুন)`,
    jmanMathLinkTitle: 'J-man Math খুলুন',
    vacationTabLabel: 'ছুটির বই',
    vacationTabTitle: 'ছুটির পুনরাবৃত্তি বই (কভার নির্বাচন · নতুন প্রশ্ন · প্রিন্ট/PDF)',

    coverBtn: 'কভার',
    coverPickerBtnTitle: '৬টি ছুটির বইয়ের কভার নির্বাচন',
    coverPickerAria: '৬টি কভার ডিজাইন',
    coverPickerTitle: 'কভার নির্বাচন',
    coverPickerSub: 'শীত · গ্রীষ্ম / শ্রেণি',
    schoolPlaceholder: 'স্কুল',
    schoolAria: 'কভারের স্কুলের নাম',
    studentPlaceholder: 'নাম',
    studentAria: 'কভারের শিক্ষার্থীর নাম',
    vacationAnswerTooltip: 'এই পাতার উত্তর দেখুন/লুকান',
    vacationAnswerDisabledTooltip: 'কভার ও উত্তরপত্রে প্রযোজ্য নয়',
    vacationRefreshAria: 'ছুটির বইয়ের সব প্রশ্ন নতুন করুন',
    vacationNavAria: 'ছুটির বই শ্রেণি, কভার ও পাতা নেভিগেশন',
    prevPageLabel: 'আগের পাতা',
    nextPageLabel: 'পরের পাতা',
    vacationCoverDefaultTitle: 'হ্যাবল ছুটির গণিত',
    vacationCoverEyebrow: 'হ্যাবল গণিত | ভুলে যাওয়ার আগেই ক্রমান্বয় গণিত',
    vacationCoverGradeOnly: g => `শ্রেণি ${toBnNum(g)}`,
    vacationCoverSchoolSuffix: 'প্রাথমিক বিদ্যালয়',
    vacationCoverGradeSuffix: 'শ্রেণি',
    vacationCoverNameLabel: 'নাম',
    vacationCoverPageLabel: 'কভার · হ্যাবল ছুটির গণিত',
    vacationCoverPageMeta: 'কভার',
    vacationAnswerPageLabel: n => `১-পাতার উত্তরপত্র (মোট ${toBnNum(n)} পাতা)`,
    vacationAnswerPageMeta: 'উত্তরপত্র',
    vacationHeaderTitle: (gt, unitShort, stepTitle) =>
      `${toBnNum(gt)} ছুটির পুনরাবৃত্তি | ${unitShort} · ${stepTitle}`,
    vacationDateLine: 'তারিখ (     /     )',
    vacationPageNumLabel: n => `পৃ.${toBnNum(n)}`,

    printModalTitle: 'ওয়ার্কশিট প্রিন্ট',
    printVacationTitle: 'ছুটির বই প্রিন্ট',
    printVacationSelectHeading: 'প্রিন্টের পাতা নির্বাচন',
    printVacationSheetsCount: n => `মূল ${toBnNum(n)} পাতা`,
    printOptCover: 'কভার যোগ করুন',
    printOptCoverSub: 'নির্বাচিত কভার + স্কুল ও নাম (১ পাতা)',
    printOptVacAnswers: 'উত্তরপত্র যোগ করুন',
    printOptVacAnswersSub: n => `মোট ${toBnNum(n)} পাতার ১-পাতা উত্তরপত্র (১ পাতা)`,
    printSummaryCover: 'কভার ১',
    printSummaryBody: n => `পাতা ${toBnNum(n)}`,
    printSummaryAnswer: 'উত্তরপত্র ১',
    printSummaryTotal: n => `মোট ${toBnNum(n)} পাতা`,
    printAllAtOnceBtn: 'একসাথে প্রিন্ট',
    closeAria: 'বন্ধ করুন',
    printSectionWorksheet: '১) প্রশ্নপত্র প্রিন্ট',
    printOptExample1: '১টি নমুনা সমাধান যোগ করুন',
    printOptAnswerQr: 'উত্তর দেখার QR কোড যোগ করুন (ডান উপরে)',
    printSectionAnswer: '২) উত্তরপত্র প্রিন্ট',
    printOptInlineAnswer: 'প্রশ্নপত্রে উত্তর দেখান',
    printOptSeparateAnswer: 'আলাদা উত্তরপত্র প্রিন্ট',
    printCurrentPageBtn: 'এই পাতা প্রিন্ট',
    printUnitBlogPdfBtn: 'সম্পূর্ণ অধ্যায় PDF (ব্লগ)',

    worksheetBrandCumulative: 'হ্যাবল ক্রমান্বয়',
    worksheetBrandDrill: 'হ্যাবল অনুশীলন',
    worksheetBrandVacation: 'হ্যাবল ছুটির পুনরাবৃত্তি',
    worksheetAnswerKeyTag: '(উত্তরপত্র)',
    worksheetNameLabel: 'নাম',
    worksheetDateLabel: 'তারিখ',
    worksheetAnswerStripTag: '[উত্তর]',
    worksheetFooterBrand: '© হ্যাবল গণিত (haebol.com) | ভুলে যাওয়ার আগেই ক্রমান্বয় গণিত',
    worksheetBadgeChallenge: 'চ্যালেঞ্জ',
    worksheetBadgeExample: 'নমুনা',
    worksheetTipTag: '[সমাধান টিপস]',
    worksheetAnswerWord: 'উত্তর',
    worksheetRefreshOneTitle: 'শুধু এই প্রশ্ন পরিবর্তন করুন',
    worksheetG2ExampleSkip: (n1, n2) => `নমুনা: ${n1} × ${n2}`,
    worksheetG2ExamplePrefix: 'নমুনা',
    qrBadgeTop: 'উ',
    qrBadgeBottom: 'ত্ত',
    qrBadgeTitle: 'উত্তর দেখার QR কোড (প্রিভিউ করতে ক্লিক করুন · প্রিন্টের পর স্ক্যান)',
    qrBadgeAria: 'উত্তর দেখার QR কোড',
    conceptHeaderSuffix: 'মূল ধারণা ১-পাতা',
    conceptMemoLabel: 'নোট',
    conceptMoreCardsLead: 'আরও গণিতের ধারণা কার্ড দেখতে ভিজিট করুন',
    consolidatedAnswerTitle: 'সমন্বিত উত্তরপত্র',
    consolidatedPrintDate: d => `তারিখ: ${d}`,
    consolidatedTotalSheets: n => `মোট ${toBnNum(n)} পাতা`,

    qrPageTitle: 'হ্যাবল গণিত উত্তর যাচাই',
    qrBackToSheetBtn: 'শিটে ফিরে যান',
    qrMakeSheetBtn: 'ওয়ার্কশিট তৈরি',
    qrNewSheetPrintBtn: 'নতুন শিট ফ্রি প্রিন্ট',
    qrGateHeading: 'খাতা দেখার জন্য প্রস্তুত?',
    qrGateDescLine1: 'শিক্ষার্থী যেন আগে থেকেই উত্তর না দেখে,',
    qrGateDescLine2: n => `নিচের বোতামে চাপলে এই শিটের ${toBnNum(n)}টি উত্তর দেখা যাবে।`,
    qrRevealBtn: 'উত্তর দেখুন',
    qrHideBtn: 'উত্তর লুকান',
    qrItemNum: n => `${toBnNum(n)} নং`,
    qrStepNum: n => `ধাপ ${toBnNum(n)}`,

    zoomCardTitle: title => `বড় করে দেখুন: ${title}`,
    footerTagline: 'ভুলে যাওয়ার আগেই ক্রমান্বয় গণিত',
    footerText: 'হ্যাবল গণিত haebol.com | ভুলে যাওয়ার আগেই ক্রমান্বয় গণিত',
  },
};

/** Translated unit menu names for ALL 71 units (UI navigation tabs; worksheet content remains Korean) */
const UNIT_SHORT_NAME_MAP: Record<string, Record<Exclude<LangCode, 'ko'>, string>> = {
  // Grade 1 Term 1 (5 units)
  '1-1::1': { en: '1. Numbers to 9', vi: '1. Các số đến 9', bn: '১. ৯ পর্যন্ত সংখ্যা' },
  '1-1::2': { en: '2. Shapes Around Us', vi: '2. Các hình dạng', bn: '২. বিভিন্ন আকার' },
  '1-1::3': { en: '3. Add & Subtract', vi: '3. Cộng và trừ', bn: '৩. যোগ ও বিয়োগ' },
  '1-1::4': { en: '4. Comparing', vi: '4. So sánh', bn: '৪. তুলনা করা' },
  '1-1::5': { en: '5. Numbers to 50', vi: '5. Các số đến 50', bn: '৫. ৫০ পর্যন্ত সংখ্যা' },
  // Grade 1 Term 2 (6 units)
  '1-2::1': { en: '1. Numbers to 100', vi: '1. Các số đến 100', bn: '১. ১০০ পর্যন্ত সংখ্যা' },
  '1-2::2': { en: '2. Add & Sub (1)', vi: '2. Cộng và trừ (1)', bn: '২. যোগ ও বিয়োগ (১)' },
  '1-2::3': { en: '3. Flat Shapes', vi: '3. Các hình phẳng', bn: '৩. বিভিন্ন আকৃতি' },
  '1-2::4': { en: '4. Add & Sub (2)', vi: '4. Cộng và trừ (2)', bn: '৪. যোগ ও বিয়োগ (২)' },
  '1-2::5': { en: '5. Time & Patterns', vi: '5. Xem đồng hồ & Quy luật', bn: '৫. ঘড়ি দেখা ও ধারা' },
  '1-2::6': { en: '6. Add & Sub (3)', vi: '6. Cộng và trừ (3)', bn: '৬. যোগ ও বিয়োগ (৩)' },
  // Grade 2 Term 1 (6 units)
  '2-1::1': { en: '1. Three-Digit Numbers', vi: '1. Số có ba chữ số', bn: '১. তিন অঙ্কের সংখ্যা' },
  '2-1::2': { en: '2. Various Shapes', vi: '2. Các hình cơ bản', bn: '২. বিভিন্ন জ্যামিতিক আকার' },
  '2-1::3': { en: '3. Add & Subtract', vi: '3. Cộng và trừ', bn: '৩. যোগ ও বিয়োগ' },
  '2-1::4': { en: '4. Measuring Length', vi: '4. Đo độ dài', bn: '৪. দৈর্ঘ্য পরিমাপ' },
  '2-1::5': { en: '5. Classifying', vi: '5. Phân loại', bn: '৫. শ্রেণিবিন্যাস' },
  '2-1::6': { en: '6. Multiplication', vi: '6. Phép nhân', bn: '৬. গুণ' },
  // Grade 2 Term 2 (6 units)
  '2-2::1': { en: '1. Four-Digit Numbers', vi: '1. Số có bốn chữ số', bn: '১. চার অঙ্কের সংখ্যা' },
  '2-2::2': { en: '2. Times Tables', vi: '2. Bảng cửu chương', bn: '২. গুণের নামতা' },
  '2-2::3': { en: '3. Measuring Length', vi: '3. Đo độ dài', bn: '৩. দৈর্ঘ্য পরিমাপ' },
  '2-2::4': { en: '4. Time & Duration', vi: '4. Giờ và thời gian', bn: '৪. সময়' },
  '2-2::5': { en: '5. Tables & Graphs', vi: '5. Bảng và biểu đồ', bn: '৫. সারণি ও লেখচিত্র' },
  '2-2::6': { en: '6. Finding Patterns', vi: '6. Tìm quy luật', bn: '৬. ধারা খোঁজা' },
  // Grade 3 Term 1 (6 units)
  '3-1::1': { en: '1. Add & Subtract', vi: '1. Cộng và trừ', bn: '১. যোগ ও বিয়োগ' },
  '3-1::2': { en: '2. Plane Figures', vi: '2. Hình phẳng', bn: '২. সমতল জ্যামিতি' },
  '3-1::3': { en: '3. Division', vi: '3. Phép chia', bn: '৩. ভাগ' },
  '3-1::4': { en: '4. Multiplication', vi: '4. Phép nhân', bn: '৪. গুণ' },
  '3-1::5': { en: '5. Length & Time', vi: '5. Độ dài & Thời gian', bn: '৫. দৈর্ঘ্য ও সময়' },
  '3-1::6': { en: '6. Fractions & Decimals', vi: '6. Phân số & Số thập phân', bn: '৬. ভগ্নাংশ ও দশমিক' },
  // Grade 3 Term 2 (6 units)
  '3-2::1': { en: '1. Multiplication', vi: '1. Phép nhân', bn: '১. গুণ' },
  '3-2::2': { en: '2. Division', vi: '2. Phép chia', bn: '২. ভাগ' },
  '3-2::3': { en: '3. Circles', vi: '3. Hình tròn', bn: '৩. বৃত্ত' },
  '3-2::4': { en: '4. Fractions', vi: '4. Phân số', bn: '৪. ভগ্নাংশ' },
  '3-2::5': { en: '5. Capacity & Weight', vi: '5. Dung tích & Khối lượng', bn: '৫. ধারণক্ষমতা ও ওজন' },
  '3-2::6': { en: '6. Pictographs', vi: '6. Biểu đồ tranh', bn: '৬. চিত্রলেখ' },
  // Grade 4 Term 1 (6 units)
  '4-1::1': { en: '1. Large Numbers', vi: '1. Số lớn', bn: '১. বড় সংখ্যা' },
  '4-1::2': { en: '2. Angles', vi: '2. Góc', bn: '২. কোণ' },
  '4-1::3': { en: '3. Multiply & Divide', vi: '3. Nhân và chia', bn: '৩. গুণ ও ভাগ' },
  '4-1::4': { en: '4. Moving Figures', vi: '4. Dịch chuyển hình phẳng', bn: '৪. আকৃতির স্থানান্তর' },
  '4-1::5': { en: '5. Bar Graphs', vi: '5. Biểu đồ cột', bn: '৫. স্তম্ভলেখ' },
  '4-1::6': { en: '6. Finding Patterns', vi: '6. Tìm quy luật', bn: '৬. ধারা খোঁজা' },
  // Grade 4 Term 2 (6 units)
  '4-2::1': { en: '1. Fraction Add & Sub', vi: '1. Cộng trừ phân số', bn: '১. ভগ্নাংশের যোগ-বিয়োগ' },
  '4-2::2': { en: '2. Triangles', vi: '2. Tam giác', bn: '২. ত্রিভুজ' },
  '4-2::3': { en: '3. Decimal Add & Sub', vi: '3. Cộng trừ số thập phân', bn: '৩. দশমিকের যোগ-বিয়োগ' },
  '4-2::4': { en: '4. Quadrilaterals', vi: '4. Tứ giác', bn: '৪. চতুর্ভুজ' },
  '4-2::5': { en: '5. Line Graphs', vi: '5. Biểu đồ đường', bn: '৫. রেখাচিত্র' },
  '4-2::6': { en: '6. Polygons', vi: '6. Đa giác', bn: '৬. বহুভুজ' },
  // Grade 5 Term 1 (6 units)
  '5-1::1': { en: '1. Mixed Operations', vi: '1. Phép tính hỗn hợp', bn: '১. মিশ্র হিসাব' },
  '5-1::2': { en: '2. Factors & Multiples', vi: '2. Ước và bội', bn: '২. গুণনীয়ক ও গুণিতক' },
  '5-1::3': { en: '3. Rules & Relations', vi: '3. Quy luật & Tương ứng', bn: '৩. নিয়ম ও সম্পর্ক' },
  '5-1::4': { en: '4. Simplify & Common Denom.', vi: '4. Rút gọn & Quy đồng', bn: '৪. লঘিষ্ঠকরণ ও সমহর' },
  '5-1::5': { en: '5. Fraction Add & Sub', vi: '5. Cộng trừ phân số', bn: '৫. ভগ্নাংশের যোগ-বিয়োগ' },
  '5-1::6': { en: '6. Perimeter & Area', vi: '6. Chu vi & Diện tích', bn: '৬. পরিসীমা ও ক্ষেত্রফল' },
  // Grade 5 Term 2 (6 units)
  '5-2::1': { en: '1. Ranges & Rounding', vi: '1. Phạm vi & Làm tròn', bn: '১. সীমা ও আসন্নমান' },
  '5-2::2': { en: '2. Fraction Multiply', vi: '2. Nhân phân số', bn: '২. ভগ্নাংশের গুণ' },
  '5-2::3': { en: '3. Congruence & Symmetry', vi: '3. Bằng nhau & Đối xứng', bn: '৩. সর্বসমতা ও প্রতিসাম্য' },
  '5-2::4': { en: '4. Decimal Multiply', vi: '4. Nhân số thập phân', bn: '৪. দশমিকের গুণ' },
  '5-2::5': { en: '5. Rectangular Prisms', vi: '5. Hình hộp chữ nhật', bn: '৫. আয়তাকার ঘনবস্তু' },
  '5-2::6': { en: '6. Mean & Probability', vi: '6. Trung bình & Xác suất', bn: '৬. গড় ও সম্ভাবনা' },
  // Grade 6 Term 1 (6 units)
  '6-1::1': { en: '1. Fraction Division', vi: '1. Chia phân số', bn: '১. ভগ্নাংশের ভাগ' },
  '6-1::2': { en: '2. Prisms & Pyramids', vi: '2. Hình lăng trụ & Chóp', bn: '২. প্রিজম ও পিরামিড' },
  '6-1::3': { en: '3. Decimal Division', vi: '3. Chia số thập phân', bn: '৩. দশমিকের ভাগ' },
  '6-1::4': { en: '4. Ratio & Percent', vi: '4. Tỉ số & Tỉ lệ phần trăm', bn: '৪. অনুপাত ও শতকরা' },
  '6-1::5': { en: '5. Various Graphs', vi: '5. Các loại biểu đồ', bn: '৫. বিভিন্ন লেখচিত্র' },
  '6-1::6': { en: '6. Volume & Surface Area', vi: '6. Thể tích & Diện tích', bn: '৬. আয়তন ও পৃষ্ঠতল' },
  // Grade 6 Term 2 (6 units)
  '6-2::1': { en: '1. Fraction Division', vi: '1. Chia phân số', bn: '১. ভগ্নাংশের ভাগ' },
  '6-2::2': { en: '2. Decimal Division', vi: '2. Chia số thập phân', bn: '২. দশমিকের ভাগ' },
  '6-2::3': { en: '3. Space & Solids', vi: '3. Không gian & Khối lập phương', bn: '৩. স্থান ও ঘনবস্তু' },
  '6-2::4': { en: '4. Proportions & Sharing', vi: '4. Tỉ lệ thức & Chia tỉ lệ', bn: '৪. সমানুপাত ও আনুপাতিক ভাগ' },
  '6-2::5': { en: '5. Area of Circles', vi: '5. Diện tích hình tròn', bn: '৫. বৃত্তের ক্ষেত্রফল' },
  '6-2::6': { en: '6. Cylinder, Cone & Sphere', vi: '6. Hình trụ, Nón & Cầu', bn: '৬. সিলিন্ডার, শঙ্কু ও গোলক' },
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
 * Localized step titles for English (en), Vietnamese (vi), and Bengali (bn) across all 71 units.
 * Split by grade band in src/services/i18n/steps_*.ts.
 */
const STEP_TITLE_EN_MAP: Record<string, string> = {
  ...STEP_TITLES_EN_G1_2,
  ...STEP_TITLES_EN_G3_4,
  ...STEP_TITLES_EN_G5_6,
};

const STEP_TITLE_VI_MAP: Record<string, string> = {
  ...STEP_TITLES_VI_G1_2,
  ...STEP_TITLES_VI_G3_4,
  ...STEP_TITLES_VI_G5_6,
};

const STEP_TITLE_BN_MAP: Record<string, string> = {
  ...STEP_TITLES_BN_G1_2,
  ...STEP_TITLES_BN_G3_4,
  ...STEP_TITLES_BN_G5_6,
};

export function getLocalizedStepTitle(
  stepId: string | undefined | null,
  koreanFallback: string,
  lang: LangCode
): string {
  if (lang === 'ko' || !stepId) return koreanFallback;
  if (lang === 'vi') return STEP_TITLE_VI_MAP[stepId] || STEP_TITLE_EN_MAP[stepId] || koreanFallback;
  if (lang === 'bn') return STEP_TITLE_BN_MAP[stepId] || STEP_TITLE_EN_MAP[stepId] || koreanFallback;
  return STEP_TITLE_EN_MAP[stepId] || koreanFallback;
}

/**
 * Returns true when a unit has both its English menu label and full English step title coverage.
 */
export function hasEnglishUnitTranslation(
  gradeTerm: string,
  unitId: number,
  stepIds: readonly string[]
): boolean {
  if (stepIds.length === 0) return false;
  const unitEntry = UNIT_SHORT_NAME_MAP[`${gradeTerm}::${unitId}`];
  if (!unitEntry?.en) return false;
  return stepIds.every(id => Boolean(STEP_TITLE_EN_MAP[id]));
}

/**
 * Localized worksheet stage headers for English, Vietnamese, and Bengali users.
 */
const ROLE_LABEL_MAP: Record<string, Record<Exclude<LangCode, 'ko'>, string>> = {
  선수학습: { en: 'Warm-up', vi: 'Khởi động', bn: 'প্রস্তুতি' },
  누적복습: { en: 'Review', vi: 'Ôn tập', bn: 'পুনরাবৃত্তি' },
  오늘목표: { en: "Today's Goal", vi: 'Mục tiêu hôm nay', bn: 'আজকের লক্ষ্য' },
  반복연산: { en: 'Drill', vi: 'Luyện tập', bn: 'অনুশীলন' },
  단원종합: { en: 'Unit Review', vi: 'Tổng hợp chương', bn: 'অধ্যায় পর্যালোচনা' },
  종합평가: { en: 'Summary Check', vi: 'Kiểm tra tổng hợp', bn: 'সামগ্রিক মূল্যায়ন' },
  핵심복습: { en: 'Core Review', vi: 'Ôn trọng tâm', bn: 'মূল পুনরাবৃত্তি' },
  개념확인: { en: 'Concept Check', vi: 'Kiểm tra khái niệm', bn: 'ধারণা যাচাই' },
  '분수 읽기': { en: 'Read Fractions', vi: 'Đọc phân số', bn: 'ভগ্নাংশ পড়া' },
  '화살표 표시': { en: 'Mark Arrows', vi: 'Đánh dấu mũi tên', bn: 'তীর চিহ্নিত করা' },
  '특화 집중': { en: 'Special Focus', vi: 'Tập trung chuyên đề', bn: 'বিশেষ অনুশীলন' },
  '오개념 점검': { en: 'Mistake Check', vi: 'Kiểm tra lỗi sai', bn: 'ভুল যাচাই' },
};

export function getLocalizedRoleLabel(koreanLabel: string, lang: LangCode): string {
  if (lang === 'ko') return koreanLabel;
  return ROLE_LABEL_MAP[koreanLabel]?.[lang] || koreanLabel;
}

const COVER_STYLE_I18N: Record<
  string,
  Record<Exclude<LangCode, 'ko'>, { name: string; shortDesc: string }>
> = {
  winter_upper: {
    en: { name: 'Winter · Upper', shortDesc: 'Starry sky · Watercolor' },
    vi: { name: 'Mùa đông · Lớp lớn', shortDesc: 'Bầu trời sao · Màu nước' },
    bn: { name: 'শীতকালীন · উচ্চ শ্রেণি', shortDesc: 'তারার আকাশ · জলরং' },
  },
  summer_upper: {
    en: { name: 'Summer · Upper', shortDesc: 'Teal ocean · Paper boat' },
    vi: { name: 'Mùa hè · Lớp lớn', shortDesc: 'Biển xanh · Thuyền giấy' },
    bn: { name: 'গ্রীষ্মকালীন · উচ্চ শ্রেণি', shortDesc: 'নীল সমুদ্র · কাগজের নৌকা' },
  },
  winter_middle: {
    en: { name: 'Winter · Middle', shortDesc: 'Twilight moon · Lantern' },
    vi: { name: 'Mùa đông · Lớp giữa', shortDesc: 'Trăng sao · Đèn lồng' },
    bn: { name: 'শীতকালীন · মধ্যম শ্রেণি', shortDesc: 'চাঁদ-তারা · লণ্ঠন' },
  },
  summer_middle: {
    en: { name: 'Summer · Middle', shortDesc: 'Breezy clouds · Seashell' },
    vi: { name: 'Mùa hè · Lớp giữa', shortDesc: 'Mây xanh · Vỏ ốc' },
    bn: { name: 'গ্রীষ্মকালীন · মধ্যম শ্রেণি', shortDesc: 'নীল মেঘ · শঙ্খ' },
  },
  winter_lower: {
    en: { name: 'Winter · Lower', shortDesc: 'Snowy sky · Snowman' },
    vi: { name: 'Mùa đông · Lớp nhỏ', shortDesc: 'Trời tuyết · Người tuyết' },
    bn: { name: 'শীতকালীন · নিম্ন শ্রেণি', shortDesc: 'তুষার আকাশ · স্নোম্যান' },
  },
  summer_lower: {
    en: { name: 'Summer · Lower', shortDesc: 'Clear clouds · Pinwheel' },
    vi: { name: 'Mùa hè · Lớp nhỏ', shortDesc: 'Mây trời · Chong chóng' },
    bn: { name: 'গ্রীষ্মকালীন · নিম্ন শ্রেণি', shortDesc: 'স্বচ্ছ মেঘ · চরকি' },
  },
};

export function getLocalizedCoverStyleText(
  styleId: string,
  fallbackName: string,
  fallbackDesc: string,
  lang: LangCode
): { name: string; shortDesc: string } {
  if (lang === 'ko') return { name: fallbackName, shortDesc: fallbackDesc };
  return COVER_STYLE_I18N[styleId]?.[lang] || { name: fallbackName, shortDesc: fallbackDesc };
}

const G2_BADGE_MAP: Record<string, Record<Exclude<LangCode, 'ko'>, string>> = {
  덧셈: { en: 'Add', vi: 'Cộng', bn: 'যোগ' },
  순서대로: { en: 'In Order', vi: 'Theo thứ tự', bn: 'ক্রমানুসারে' },
  반전: { en: 'Swapped', vi: 'Đảo ngược', bn: 'উল্টো ক্রম' },
  거꾸로: { en: 'Reverse', vi: 'Đếm ngược', bn: 'বিপরীত' },
  랜덤: { en: 'Random', vi: 'Ngẫu nhiên', bn: 'এলোমেলো' },
  빈칸: { en: 'Blanks', vi: 'Ô trống', bn: 'খালি ঘর' },
  '뒤 빈칸': { en: '2nd Blank', vi: 'Ô trống sau', bn: 'পরের খালি ঘর' },
  '앞 빈칸': { en: '1st Blank', vi: 'Ô trống trước', bn: 'আগের খালি ঘর' },
  '혼합 구구단': { en: 'Mixed', vi: 'Hỗn hợp', bn: 'মিশ্র' },
  '혼합 + 빈칸': { en: 'Mixed + □', vi: 'Hỗn hợp + □', bn: 'মিশ্র + □' },
};

export function getLocalizedG2SectionBadge(badge: string, lang: LangCode): string {
  if (lang === 'ko') return badge;
  return G2_BADGE_MAP[badge]?.[lang] || badge;
}

export function getLocalizedG2SectionTitle(title: string, lang: LangCode): string {
  if (lang === 'ko') return title;
  const circleMatch = /^([①-⑩])\s*(.+)$/.exec(title.trim());
  const prefix = circleMatch ? `${circleMatch[1]} ` : '';
  const body = circleMatch ? circleMatch[2] : title.trim();

  const skipAdd = /^(\d+)씩 더하기$/.exec(body);
  if (skipAdd) {
    const d = skipAdd[1];
    if (lang === 'en') return `${prefix}Skip-Add by ${d}`;
    if (lang === 'vi') return `${prefix}Cộng thêm ${d}`;
    return `${prefix}${toBnNum(d)} করে যোগ`;
  }
  const danTable = /^(\d+)단 구구단$/.exec(body);
  if (danTable) {
    const d = danTable[1];
    if (lang === 'en') return `${prefix}Table of ${d}`;
    if (lang === 'vi') return `${prefix}Bảng nhân ${d}`;
    return `${prefix}${toBnNum(d)}-এর নামতা`;
  }

  const fixedMap: Record<string, Record<Exclude<LangCode, 'ko'>, string>> = {
    '반전 구구단': { en: 'Swapped Factors', vi: 'Đổi chỗ thừa số', bn: 'উল্টো গুণনীয়ক' },
    '거꾸로 구구단': { en: 'Reverse Order', vi: 'Bảng nhân ngược', bn: 'উল্টো ক্রমে নামতা' },
    '랜덤 구구단': { en: 'Random Order', vi: 'Bảng nhân ngẫu nhiên', bn: 'এলোমেলো নামতা' },
    '빈칸 구구단': { en: 'Missing Factor (□)', vi: 'Điền ô trống (□)', bn: 'খালি ঘর (□) নামতা' },
    '순서대로 구구단': { en: 'In-Order Tables', vi: 'Bảng nhân theo thứ tự', bn: 'ক্রমানুসারে নামতা' },
    '뒤 빈칸(× □) 구구단 (15문항)': {
      en: '2nd Blank (× □) · 15 items',
      vi: 'Ô trống sau (× □) · 15 câu',
      bn: 'পরের খালি ঘর (× □) · ১৫টি',
    },
    '앞 빈칸(□ ×) 구구단 (15문항)': {
      en: '1st Blank (□ ×) · 15 items',
      vi: 'Ô trống trước (□ ×) · 15 câu',
      bn: 'আগের খালি ঘর (□ ×) · ১৫টি',
    },
    '혼합 구구단 (15문항)': {
      en: 'Mixed Tables · 15 items',
      vi: 'Bảng nhân hỗn hợp · 15 câu',
      bn: 'মিশ্র নামতা · ১৫টি',
    },
    '혼합 & 빈칸 구구단 (15문항)': {
      en: 'Mixed & Blanks · 15 items',
      vi: 'Hỗn hợp & Ô trống · 15 câu',
      bn: 'মিশ্র ও খালি ঘর · ১৫টি',
    },
  };

  const mapped = fixedMap[body]?.[lang];
  return mapped ? `${prefix}${mapped}` : title;
}

export function getLocalizedConceptUnitName(
  gradeTerm: string,
  unitId: number,
  fallbackKo: string,
  lang: LangCode
): string {
  if (lang === 'ko') return fallbackKo;
  const full = getLocalizedUnitShortName(gradeTerm, unitId, fallbackKo, lang);
  return full.replace(/^[0-9০-৯]+\.\s*/, '').trim() || fallbackKo;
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
