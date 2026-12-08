/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export type HaebolSiteId = 'hub' | 'ko' | 'math' | 'jk' | 'jm';

export interface HaebolFamilySite {
  id: HaebolSiteId;
  name: string;
  nameEn: string;
  href: string;
  accentColor: string;
  supportedLangs: readonly string[];
}

export const HAEBOL_FAMILY_SITES: readonly HaebolFamilySite[] = [
  {
    id: 'hub',
    name: 'HAEBOL',
    nameEn: 'HAEBOL',
    href: 'https://haebol.com',
    accentColor: '#EAB308',
    supportedLangs: ['ko', 'en', 'vi', 'bn'],
  },
  {
    id: 'ko',
    name: '해볼한국어',
    nameEn: 'Haebol Korean',
    href: 'https://ko.haebol.com',
    accentColor: '#15803D',
    supportedLangs: ['ko', 'en', 'vi', 'bn'],
  },
  {
    id: 'math',
    name: '해볼수학',
    nameEn: 'Haebol Math',
    href: 'https://math.haebol.com',
    accentColor: '#0F172A',
    supportedLangs: ['ko', 'en', 'vi', 'bn'],
  },
  {
    id: 'jk',
    name: 'J-man한글',
    nameEn: 'J-man Hangul',
    href: 'https://jk.haebol.com',
    accentColor: '#DC2626',
    supportedLangs: ['ko', 'en', 'vi', 'bn'],
  },
  {
    id: 'jm',
    name: 'J-man수학',
    nameEn: 'J-man Math',
    href: 'https://jm.haebol.com',
    accentColor: '#7C3AED',
    supportedLangs: ['ko', 'en', 'vi', 'bn'],
  },
] as const;

export interface HaebolOfficialChannel {
  id: 'youtube' | 'blog';
  name: string;
  nameEn: string;
  subLabel: string;
  subLabelEn: string;
  subLabelVi: string;
  subLabelBn: string;
  href: string;
}

export const HAEBOL_OFFICIAL_CHANNELS: readonly HaebolOfficialChannel[] = [
  {
    id: 'youtube',
    name: '해볼클래스',
    nameEn: 'Haebol Class',
    subLabel: '영상으로 배우기',
    subLabelEn: 'Video Lessons',
    subLabelVi: 'Video bài giảng',
    subLabelBn: 'ভিডিও পাঠ',
    href: 'https://www.youtube.com/@haebolclass',
  },
  {
    id: 'blog',
    name: '해볼의 기록생활',
    nameEn: 'Haebol Blog',
    subLabel: '합본 PDF · 자료',
    subLabelEn: 'Bundle PDFs',
    subLabelVi: 'PDF tổng hợp',
    subLabelBn: 'বান্ডেল PDF',
    href: 'https://blog.naver.com/do_mandu',
  },
] as const;

const ACTIVE_SITE_TEXT_CLASS: Record<HaebolSiteId, string> = {
  hub: 'text-amber-600',
  ko: 'text-emerald-700',
  math: 'text-slate-900',
  jk: 'text-red-600',
  jm: 'text-violet-600',
};

interface HaebolFamilyFooterProps {
  currentSiteId: HaebolSiteId;
  lang: string;
  tagline: string;
  homeLabel?: string;
  mobileContent?: React.ReactNode;
}

export const HaebolFamilyFooter: React.FC<HaebolFamilyFooterProps> = ({
  currentSiteId,
  lang,
  tagline,
  homeLabel = '홈',
  mobileContent,
}) => {
  const currentSite = HAEBOL_FAMILY_SITES.find((site) => site.id === currentSiteId);
  const printTitle = currentSite
    ? lang === 'ko'
      ? currentSite.name
      : currentSite.nameEn
    : '해볼수학';

  return (
    <footer className="mt-auto bg-[#EFF4FA] print:bg-transparent font-body">
      {mobileContent && (
        <div className="no-print md:hidden border-t border-slate-200 max-w-[1200px] mx-auto px-3 sm:px-6 py-3 font-body flex items-center justify-center gap-2">
          <span className="text-[11px] text-slate-500 truncate min-w-0">
            {mobileContent}
          </span>
          <span className="h-2.5 w-px bg-slate-200 shrink-0" aria-hidden="true" />
          <div className="inline-flex items-center gap-1 shrink-0">
            {HAEBOL_OFFICIAL_CHANNELS.map((ch) => {
              const chLabel = lang === 'ko' ? ch.name : ch.nameEn;
              return (
              <a
                key={ch.id}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={chLabel}
                title={chLabel}
                className="w-5 h-5 inline-flex items-center justify-center text-slate-400 hover:text-slate-800 transition-colors"
              >
                {ch.id === 'youtube' ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3.5 h-3.5"
                    aria-hidden="true"
                  >
                    <rect x="2.5" y="5.5" width="19" height="13" rx="3" />
                    <polygon points="10 9.5 15.5 12 10 14.5 10 9.5" fill="currentColor" stroke="none" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3.5 h-3.5"
                    aria-hidden="true"
                  >
                    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
                    <path d="M8 7h8" />
                    <path d="M8 11h6" />
                  </svg>
                )}
              </a>
              );
            })}
          </div>
        </div>
      )}

      {/* PC: 상단 슬로건 + 하단 구분선 아래 패밀리 링크 및 공식 채널 */}
      <div className="no-print hidden md:block">
        <div className="max-w-[1200px] mx-auto px-6 py-5 text-center">
          <p className="text-[13px] font-medium tracking-[0.03em] text-slate-500">
            {tagline}
          </p>
        </div>

        <div className="border-t border-slate-200">
          <nav
            aria-label="haebol family sites"
            className="max-w-[1200px] mx-auto px-6 py-6 flex items-center justify-center gap-x-8 lg:gap-x-12 text-xs tracking-[0.06em]"
          >
            {HAEBOL_FAMILY_SITES.map((site) => {
              const label =
                site.id === 'hub'
                  ? homeLabel
                  : lang === 'ko'
                  ? site.name
                  : site.nameEn;

              if (site.id === currentSiteId) {
                return (
                  <span
                    key={site.id}
                    aria-current="page"
                    className={`font-bold whitespace-nowrap pb-0.5 border-b-2 border-current ${ACTIVE_SITE_TEXT_CLASS[site.id]}`}
                  >
                    {label}
                  </span>
                );
              }

              const targetLang = site.supportedLangs.includes(lang) ? lang : 'en';
              return (
                <a
                  key={site.id}
                  href={`${site.href}?lang=${encodeURIComponent(targetLang)}`}
                  className="text-slate-500 hover:text-slate-900 font-medium whitespace-nowrap pb-0.5 border-b-2 border-transparent hover:border-slate-300 transition-colors"
                >
                  {label}
                </a>
              );
            })}

            <a
              href="https://www.youtube.com/@haebolclass"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-900 font-normal whitespace-nowrap pb-0.5 border-b-2 border-transparent hover:border-slate-300 transition-colors"
            >
              {lang === 'ko' ? '유튜브' : 'YouTube'}
            </a>
            <a
              href="https://blog.naver.com/do_mandu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-900 font-normal whitespace-nowrap pb-0.5 border-b-2 border-transparent hover:border-slate-300 transition-colors"
            >
              {lang === 'ko'
                ? '블로그(합본 pdf)'
                : lang === 'vi'
                ? 'Blog (PDF)'
                : lang === 'bn'
                ? 'ব্লগ (PDF)'
                : 'Blog (Bundle PDF)'}
            </a>
          </nav>
        </div>
      </div>

      {/* 인쇄 전용 푸터 */}
      <div className="hidden print:block text-right text-[10px] text-slate-500 py-1.5">
        © {printTitle} (haebol.com) | {tagline}
      </div>
    </footer>
  );
};
