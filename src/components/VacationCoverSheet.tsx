/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ScaledA4Sheet } from './ScaledA4Sheet';
import { VacationCoverUnitSummary } from '../services/vacationBundle';

interface VacationCoverSheetProps {
  gradeTerm?: string; // e.g. "1-1" .. "6-2"
  gradeTermLabel: string; // e.g. "3학년 2학기"
  title?: string; // e.g. "3학년 2학기 연산 총복습"
  subtitle?: string; // e.g. "하루 한 장, 잊을 틈 없는 방학 누적연산 워크북"
  tocGroups?: VacationCoverUnitSummary[];
  totalWorksheetPages?: number;
  isPrintStaging?: boolean;
}

type CoverIconKind =
  | 'addsub'
  | 'muldiv'
  | 'fraction'
  | 'decimal'
  | 'clock'
  | 'measure'
  | 'geometry'
  | 'mixed';

function pickCoverIconKind(label: string): CoverIconKind {
  if (label.includes('시계') || label.includes('시각') || label.includes('시간')) return 'clock';
  if (label.includes('들이') || label.includes('무게') || label.includes('길이')) return 'measure';
  if (label.includes('분수') || label.includes('약분') || label.includes('통분')) return 'fraction';
  if (label.includes('소수')) return 'decimal';
  if (
    label.includes('각도') ||
    label.includes('넓이') ||
    label.includes('부피') ||
    label.includes('도형') ||
    label.includes('원')
  ) {
    return 'geometry';
  }
  if (label.includes('혼합') || label.includes('약수') || label.includes('범위') || label.includes('어림')) {
    return 'mixed';
  }
  if (label.includes('곱셈') || label.includes('나눗셈') || label.includes('구구')) return 'muldiv';
  return 'addsub';
}

function renderTopicIcon(kind: CoverIconKind): React.ReactNode {
  switch (kind) {
    case 'addsub':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" stroke="#132B4F" strokeWidth="1.5" />
          <path d="M7 9.5H12M9.5 7V12" stroke="#3B82F6" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M13 15.5H17.5" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'muldiv':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="#132B4F" strokeWidth="1.5" />
          <path d="M8.5 8.5L15.5 15.5M15.5 8.5L8.5 15.5" stroke="#3B82F6" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'fraction':
      return (
        <svg width="22" height="18" viewBox="0 0 26 18" fill="none">
          <rect x="1" y="3" width="24" height="12" rx="2" stroke="#132B4F" strokeWidth="1.5" />
          <line x1="9" y1="3" x2="9" y2="15" stroke="#132B4F" strokeWidth="1.4" />
          <line x1="17" y1="3" x2="17" y2="15" stroke="#132B4F" strokeWidth="1.4" />
          <path d="M3 13L7 5" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'decimal':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect x="2.5" y="3.5" width="19" height="17" rx="3" stroke="#132B4F" strokeWidth="1.5" />
          <text x="6" y="15.5" fill="#132B4F" fontSize="10" fontWeight="800" fontFamily="sans-serif">
            0
          </text>
          <circle cx="13.2" cy="14.5" r="1.5" fill="#F59E0B" />
          <text x="15.5" y="15.5" fill="#3B82F6" fontSize="10" fontWeight="800" fontFamily="sans-serif">
            1
          </text>
        </svg>
      );
    case 'clock':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="#132B4F" strokeWidth="1.5" />
          <path d="M12 7V12L15.8 14.2" stroke="#3B82F6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="1.2" fill="#F59E0B" />
        </svg>
      );
    case 'measure':
      return (
        <svg width="19" height="20" viewBox="0 0 22 24" fill="none">
          <path
            d="M5 4H17L16 20C15.9 21.1 15 22 13.9 22H8.1C7 22 6.1 21.1 6 20L5 4Z"
            stroke="#132B4F"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="7.5" y1="10" x2="11" y2="10" stroke="#3B82F6" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="7.8" y1="14" x2="12" y2="14" stroke="#3B82F6" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="8" y1="18" x2="11" y2="18" stroke="#F59E0B" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'geometry':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M12 3.5L21 19.5H3L12 3.5Z" stroke="#132B4F" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 3.5V19.5" stroke="#3B82F6" strokeWidth="1.3" strokeDasharray="2.5 2" />
          <path d="M12 16.5H15V19.5" stroke="#F59E0B" strokeWidth="1.4" />
        </svg>
      );
    case 'mixed':
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M7.5 5C5.2 7.5 5.2 16.5 7.5 19" stroke="#132B4F" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M16.5 5C18.8 7.5 18.8 16.5 16.5 19" stroke="#132B4F" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M9.5 12H14.5M12 9.5V14.5" stroke="#3B82F6" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
  }
}

function getGradeNumberFromProps(gradeTerm?: string, gradeTermLabel?: string): number {
  const src = gradeTerm || gradeTermLabel || '3-2';
  const m = src.match(/(\d)/);
  return m ? parseInt(m[1], 10) : 3;
}

function getGradeBandCopy(gradeNum: number): {
  missionTagline: string;
  manduLine1: string;
  manduLine2: string;
} {
  if (gradeNum <= 2) {
    return {
      missionTagline: '하루 1장씩 차근차근! 방학 기초 연산 미션',
      manduLine1: '만두랑 하루 1장씩!',
      manduLine2: '별 도장 다 모아 보자!',
    };
  }
  if (gradeNum >= 5) {
    return {
      missionTagline: '개념부터 실전까지, 하루 1장 연산 완성 미션',
      manduLine1: '하루 1장 꾸준히 도전!',
      manduLine2: '고학년 연산도 완벽 정복!',
    };
  }
  return {
    missionTagline: '스스로 끝내는 방학 하루 1장 연산 미션',
    manduLine1: '하루 1장씩만 해볼까?',
    manduLine2: '끝까지 완주 파이팅!',
  };
}

function buildCoverTopicChips(tocGroups: VacationCoverUnitSummary[]): Array<{ label: string; kind: CoverIconKind }> {
  const uniqueNames: string[] = [];
  for (const g of tocGroups) {
    const clean = g.unitShortName.replace(/^\d+\.\s*/, '').trim();
    if (clean && !uniqueNames.includes(clean)) {
      uniqueNames.push(clean);
    }
  }
  if (uniqueNames.length === 0) {
    return [
      { label: '핵심 연산', kind: 'addsub' },
      { label: '누적 복습', kind: 'muldiv' },
      { label: '하루 1장', kind: 'mixed' },
    ];
  }
  return uniqueNames.slice(0, 4).map(label => ({
    label,
    kind: pickCoverIconKind(label),
  }));
}

/**
 * Playful, warm, ink-saving white A4 cover sheet designed for
 * Haebol Math elementary (Grades 1–6) vacation review workbooks.
 * Pure white base for zero ink waste, dotted notebook hero accents,
 * dynamic unit icons, Mandu mascot speech bubble, Day-by-Day star stamp board, and friendly nameplate.
 */
export const VacationCoverSheet: React.FC<VacationCoverSheetProps> = ({
  gradeTerm,
  gradeTermLabel = '3학년 2학기',
  title = '3학년 2학기 연산 총복습',
  subtitle = '하루 한 장, 잊을 틈 없는 방학 누적연산 워크북',
  tocGroups = [],
  totalWorksheetPages = 0,
  isPrintStaging = false,
}) => {
  const gradeNum = getGradeNumberFromProps(gradeTerm, gradeTermLabel);
  const bandCopy = getGradeBandCopy(gradeNum);
  const topicChips = buildCoverTopicChips(tocGroups);

  const stampCount = Math.min(Math.max(totalWorksheetPages, 0), 15);
  const stampColsClass =
    stampCount <= 2
      ? 'grid-cols-2'
      : stampCount === 3
      ? 'grid-cols-3'
      : stampCount === 4
      ? 'grid-cols-4'
      : stampCount === 5
      ? 'grid-cols-5'
      : stampCount <= 8
      ? 'grid-cols-4'
      : 'grid-cols-5';

  const sheetContent = (
    <div
      data-staged-sheet={isPrintStaging ? 'true' : undefined}
      className="worksheet-page vacation-cover-sheet flex flex-col bg-white p-6 rounded-[4px] shadow-[0_2px_12px_rgba(19,43,79,0.07)] border border-[#D0DCEB] print:p-0 print:border-none print:shadow-none print:rounded-none text-[#102340]"
      style={{ minHeight: '1080px' }}
    >
      {/* Pure-White Workbook Cover Sheet */}
      <div className="flex-1 flex flex-col justify-between bg-white relative overflow-hidden px-3 py-2 print:px-2 print:py-1">
        {/* TOP BRAND STRIP — Clean Workbook Header */}
        <header className="flex items-center justify-between pb-3.5 border-b-[2px] border-[#132B4F]">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/mandu-mascot.png"
              alt="해볼수학 만두 캐릭터"
              draggable={false}
              className="w-8 h-8 object-contain select-none shrink-0"
            />
            <div className="flex items-baseline gap-2">
              <span className="text-[18px] font-black tracking-tight text-[#132B4F] leading-none">
                해볼수학
              </span>
              <span className="text-[11.5px] font-semibold text-[#5A708D] leading-none">
                잊을 틈 없는 누적연산
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[12px] font-bold text-[#132B4F] tabular-nums">
            <span className="text-[#D97706]">초등 {gradeTermLabel}</span>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              ·
            </span>
            <span>방학 워크북</span>
            {totalWorksheetPages > 0 && (
              <>
                <span className="text-[#CBD5E1]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#1D4ED8] font-extrabold">
                  총 {totalWorksheetPages}일 완성
                </span>
              </>
            )}
          </div>
        </header>

        {/* HERO STAGE — Light Study-Notebook Dot Grid + Title Lockup + Cheering Mandu */}
        <section
          className="relative rounded-[14px] border-[1.5px] border-[#CBD8EA] px-7 py-7 my-4 overflow-hidden bg-white"
          style={{
            backgroundImage: 'radial-gradient(#DCE7F5 1.15px, transparent 1.15px)',
            backgroundSize: '18px 18px',
          }}
        >
          {/* Decorative Minimal Ink-Saving Math Line-Art Corner Motifs */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 44"
            className="w-[104px] h-[38px] absolute top-3.5 right-4 pointer-events-none select-none"
            fill="none"
          >
            <path
              d="M16 14V26M10 20H22"
              stroke="#3B82F6"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M36 20H48"
              stroke="#F59E0B"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M62 15L72 25M72 15L62 25"
              stroke="#132B4F"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M86 20H98"
              stroke="#3B82F6"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <circle cx="92" cy="14.5" r="1.6" fill="#3B82F6" />
            <circle cx="92" cy="25.5" r="1.6" fill="#3B82F6" />
            <path
              d="M111 8L112.6 12.2L117 13.8L112.6 15.4L111 19.6L109.4 15.4L105 13.8L109.4 12.2L111 8Z"
              stroke="#F59E0B"
              strokeWidth="1.4"
              fill="none"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-[1fr_210px] gap-6 items-center">
            {/* Left: Main Editorial Title + Highlighter Wave + Dynamic Subject Line Icons */}
            <div className="space-y-3.5 bg-white/85 rounded-[10px] py-2 pr-2">
              <div className="flex items-center gap-2 text-[13px] font-extrabold text-[#D97706] tracking-tight">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M10 2L12.1 7.1L17.6 7.5L13.4 11.1L14.7 16.5L10 13.6L5.3 16.5L6.6 11.1L2.4 7.5L7.9 7.1L10 2Z"
                    stroke="#F59E0B"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                    fill="#FEF3C7"
                  />
                </svg>
                <span>{bandCopy.missionTagline}</span>
              </div>

              <div className="relative inline-block">
                <h1 className="text-[36px] font-black tracking-tight text-[#132B4F] leading-[1.18] break-keep">
                  {title}
                </h1>
                {/* Playful Hand-Drawn Warm Amber Underline Wave */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 14"
                  className="w-full max-w-[320px] h-[12px] mt-1.5"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3 9C55 3 118 12 184 6C236 2 282 9 317 5"
                    stroke="#F59E0B"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {subtitle.trim() && (
                <p className="text-[14.5px] font-semibold text-[#475569] leading-relaxed break-keep">
                  {subtitle}
                </p>
              )}

              {/* Dynamic Math Subject Line-Art Row (Pure Outlines reflecting selected units) */}
              <div
                aria-hidden="true"
                className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11.5px] font-bold text-[#3E5573]"
              >
                {topicChips.map((chip, idx) => (
                  <React.Fragment key={`${chip.label}-${idx}`}>
                    {idx > 0 && <span className="text-[#CBD5E1]">·</span>}
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      {renderTopicIcon(chip.kind)}
                      <span>{chip.label}</span>
                    </span>
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Right: Cheering Mandu Mascot + Speech Bubble */}
            <div className="flex flex-col items-center justify-center">
              {/* Crisp Outlined Speech Bubble */}
              <div className="relative bg-white border-[1.8px] border-[#132B4F] rounded-[12px] px-3.5 py-2.5 mb-3 text-center max-w-[200px]">
                <p className="text-[12px] font-extrabold text-[#132B4F] leading-[1.4] break-keep">
                  {bandCopy.manduLine1}
                  <br />
                  <span className="text-[#D97706]">{bandCopy.manduLine2}</span>
                </p>
                {/* Speech bubble pointer tail */}
                <svg
                  aria-hidden="true"
                  width="18"
                  height="11"
                  viewBox="0 0 18 11"
                  className="absolute -bottom-[10px] left-1/2 -translate-x-1/2"
                  fill="none"
                >
                  <path d="M2 0L9 9.5L16 0" fill="#FFFFFF" />
                  <path
                    d="M2 0.5L9 9.5L16 0.5"
                    stroke="#132B4F"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Mascot inside playful dashed sunburst frame (pure white interior) */}
              <div className="relative w-[132px] h-[132px] flex items-center justify-center">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 140 140"
                  className="absolute inset-0 w-full h-full"
                  fill="none"
                >
                  <circle
                    cx="70"
                    cy="70"
                    r="62"
                    fill="#FFFFFF"
                    stroke="#F59E0B"
                    strokeWidth="2.2"
                    strokeDasharray="7 5"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r="54"
                    fill="#FFFFFF"
                    stroke="#BFDBFE"
                    strokeWidth="1.2"
                  />
                </svg>
                <img
                  src="/assets/mandu-mascot.png"
                  alt="해볼수학 캐릭터"
                  draggable={false}
                  className="relative z-10 w-[96px] h-[96px] object-contain select-none"
                />
              </div>
            </div>
          </div>
        </section>

        {/* MIDDLE STAGE — Mission Roadmap & Day-by-Day Star Stamp Board */}
        <section className="rounded-[14px] border-[1.8px] border-[#132B4F] bg-white overflow-hidden my-2">
          {/* Thin crisp top header bar (pure white with navy bottom line — zero dark ink fill) */}
          <div className="px-5 py-3 border-b-[1.5px] border-[#132B4F] flex items-center justify-between gap-2 bg-white">
            <div className="flex items-center gap-2">
              <svg
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="2.5"
                  y="3.5"
                  width="15"
                  height="13.5"
                  rx="2.5"
                  stroke="#132B4F"
                  strokeWidth="1.7"
                />
                <path
                  d="M6.5 2V5M13.5 2V5M2.5 8H17.5"
                  stroke="#132B4F"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M7 12.2L9.2 14.3L13.4 10.2"
                  stroke="#D97706"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <h2 className="text-[14px] font-black text-[#132B4F] tracking-tight">
                방학 완주 미션표 &amp; 목차
              </h2>
            </div>
            <span className="text-[11.5px] font-bold text-[#5A708D]">
              하루 1장 풀고 아래 별(☆)을 색칠해 보세요!
            </span>
          </div>

          <div className="p-5 space-y-4">
            {/* 2-Column Clean Unit Table of Contents */}
            {tocGroups.length > 0 && (
              <div
                className={`grid ${
                  tocGroups.length >= 3 ? 'grid-cols-2' : 'grid-cols-1'
                } gap-x-6 gap-y-2.5`}
              >
                {tocGroups.map((group, gIdx) => {
                  const pageRange =
                    group.startPage === group.endPage
                      ? `${group.startPage}쪽`
                      : `${group.startPage}~${group.endPage}쪽`;
                  return (
                    <div
                      key={`${group.unitShortName}-${gIdx}`}
                      className="flex items-start justify-between gap-2.5 pb-2 border-b border-dashed border-[#D8E2F0]"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-[12.5px] font-extrabold text-[#132B4F] leading-snug">
                          {group.unitShortName}
                        </div>
                        <div className="text-[11px] font-medium text-[#475569] leading-[1.4] mt-0.5 break-keep">
                          {group.stepLabels.join(' · ')}
                        </div>
                      </div>
                      <span className="text-[11.5px] font-extrabold text-[#1D4ED8] shrink-0 tabular-nums pt-0.5">
                        {pageRange}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Day-by-Day Star Stamp Board (Ink-Saving Pure White Outlined Boxes) */}
            {stampCount > 0 && (
              <div className="pt-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11.5px] font-extrabold text-[#132B4F]">
                    완주 도장판 (DAY 01 ~ DAY {String(totalWorksheetPages).padStart(2, '0')})
                  </span>
                  {totalWorksheetPages > stampCount && (
                    <span className="text-[11px] font-semibold text-[#64748B] tabular-nums">
                      +{totalWorksheetPages - stampCount}일 더
                    </span>
                  )}
                </div>

                <div className={`grid ${stampColsClass} gap-2`}>
                  {Array.from({ length: stampCount }).map((_, idx) => {
                    const dayNum = String(idx + 1).padStart(2, '0');
                    const isLastDay = idx === stampCount - 1 && totalWorksheetPages <= stampCount;
                    return (
                      <div
                        key={dayNum}
                        className={`rounded-[8px] border-[1.4px] ${
                          isLastDay
                            ? 'border-[#F59E0B]'
                            : 'border-[#9EB5D4]'
                        } bg-white px-2 py-2 flex flex-col items-center justify-center gap-1`}
                      >
                        <span
                          className={`text-[10px] font-extrabold tabular-nums leading-none ${
                            isLastDay ? 'text-[#D97706]' : 'text-[#3E5573]'
                          }`}
                        >
                          {isLastDay ? `DAY ${dayNum} 완주!` : `DAY ${dayNum}`}
                        </span>
                        {/* Outlined Star for Kids to Color In */}
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M12 2.8L14.7 8.4L20.8 9.2L16.3 13.5L17.4 19.6L12 16.7L6.6 19.6L7.7 13.5L3.2 9.2L9.3 8.4L12 2.8Z"
                            stroke={isLastDay ? '#F59E0B' : '#94A3B8'}
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                            fill="#FFFFFF"
                          />
                        </svg>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* BOTTOM STAGE — Friendly Elementary Student Nameplate + Official Site Info */}
        <div className="space-y-4 mt-2">
          {/* "내 책 이름표" Notebook Sticker Card (Pure White + Crisp Navy & Gold Accent) */}
          <section className="rounded-[14px] border-[1.8px] border-[#132B4F] bg-white overflow-hidden">
            {/* Warm Yellow Accent Top Line (minimal ink, 4px hairline) */}
            <div className="h-[4px] bg-[#F59E0B]" aria-hidden="true" />
            <div className="px-6 py-4 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[13px] font-black text-[#132B4F]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M14.2 3.2L16.8 5.8L7.2 15.4L3.5 16.5L4.6 12.8L14.2 3.2Z"
                      stroke="#132B4F"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>이 책의 주인</span>
                </div>
                <span className="text-[11px] font-semibold text-[#64748B]">
                  예쁘게 내 이름과 방학 다짐을 적어 보세요
                </span>
              </div>

              <div className="grid grid-cols-2 gap-x-7 gap-y-3.5 text-[13.5px] font-bold text-[#102340]">
                {/* School */}
                <div className="flex items-end gap-2">
                  <span className="text-[#3E5573] shrink-0">학교</span>
                  <div className="flex-1 border-b-[1.5px] border-[#64748B] h-6" />
                  <span className="text-[12.5px] font-semibold text-[#3E5573] shrink-0">
                    초등학교
                  </span>
                </div>

                {/* Grade & Class */}
                <div className="flex items-end gap-2">
                  <span className="text-[#3E5573] shrink-0">학년·반</span>
                  <div className="flex-1 border-b-[1.5px] border-[#64748B] h-6" />
                  <span className="text-[12.5px] font-semibold text-[#3E5573] shrink-0">
                    학년
                  </span>
                  <div className="w-12 border-b-[1.5px] border-[#64748B] h-6" />
                  <span className="text-[12.5px] font-semibold text-[#3E5573] shrink-0">
                    반
                  </span>
                </div>

                {/* Student Name */}
                <div className="flex items-end gap-2">
                  <span className="text-[#3E5573] shrink-0">이름</span>
                  <div className="flex-1 border-b-[1.5px] border-[#64748B] h-6" />
                </div>

                {/* Vacation Resolution / Promise */}
                <div className="flex items-end gap-2">
                  <span className="text-[#D97706] shrink-0">방학 다짐</span>
                  <div className="flex-1 border-b-[1.5px] border-dashed border-[#94A3B8] h-6" />
                </div>
              </div>
            </div>
          </section>

          {/* Official Haebol Math Footer */}
          <footer className="pt-2.5 border-t border-[#D8E2F0] flex flex-col items-center gap-0.5 text-center">
            <div className="text-[11.5px] font-bold text-[#132B4F] tracking-tight">
              해볼수학 <span className="font-semibold text-[#1D4ED8]">math.haebol.com</span>
              <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">
                ·
              </span>
              해볼 허브 <span className="font-semibold text-[#475569]">haebol.com</span>
            </div>
            <div className="font-body text-[10.5px] text-[#64748B]">
              유튜브 해볼클래스 · 블로그 해볼의 기록생활 · 가정·수업용 무료 출력 가능 (상업적 이용 금지)
            </div>
          </footer>
        </div>
      </div>
    </div>
  );

  if (isPrintStaging) {
    return sheetContent;
  }

  return (
    <div className="pt-1 pb-2 px-2 sm:pt-1.5 sm:pb-3 sm:px-3 max-w-[844px] mx-auto print:p-0 print:m-0 print:max-w-none">
      <ScaledA4Sheet baseWidth={794}>{sheetContent}</ScaledA4Sheet>
    </div>
  );
};
