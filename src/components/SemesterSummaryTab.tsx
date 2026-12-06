/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useRef, useState } from 'react';
import {
  BookOpenCheck,
  Check,
  Copy,
  Eye,
  EyeOff,
  FileDown,
  FileSpreadsheet,
  RefreshCw,
} from 'lucide-react';
import { ALL_GRADE_TERM_TABS } from '../services/unitCatalog';
import {
  generateSemesterSummaryProblems,
  getSemesterSummaryGuide,
  getSemesterSummaryTarget,
} from '../services/semesterSummary';
import type { CurriculumStrand } from '../services/masterCurriculum';
import { exportElementToPdf } from '../services/pdfService';
import { WorksheetHeaderConfig } from '../services/teacherPrefs';
import { ScaledA4Sheet } from './ScaledA4Sheet';
import { WorksheetView } from './WorksheetView';

interface SemesterSummaryTabProps {
  initialGradeTerm?: string;
  headerConfig: WorksheetHeaderConfig;
}

type SummaryViewMode = 'guide' | 'worksheet';

const STRAND_BADGE: Record<
  CurriculumStrand,
  { text: string; border: string; bg: string }
> = {
  연산: {
    text: 'text-[#1D4ED8]',
    border: 'border-[#BFDBFE]',
    bg: 'bg-[#EFF6FF]',
  },
  도형: {
    text: 'text-[#6D28D9]',
    border: 'border-[#DDD6FE]',
    bg: 'bg-[#F5F3FF]',
  },
  측정: {
    text: 'text-[#B45309]',
    border: 'border-[#FDE68A]',
    bg: 'bg-[#FFFBEB]',
  },
  기타: {
    text: 'text-[#334155]',
    border: 'border-[#CBD5E1]',
    bg: 'bg-[#F8FAFC]',
  },
};

export const SemesterSummaryTab: React.FC<SemesterSummaryTabProps> = ({
  initialGradeTerm = '3-2',
  headerConfig,
}) => {
  const validInitial = ALL_GRADE_TERM_TABS.some(t => t.id === initialGradeTerm)
    ? initialGradeTerm
    : '3-2';

  const [gradeTerm, setGradeTerm] = useState<string>(validInitial);
  const [viewMode, setViewMode] = useState<SummaryViewMode>('guide');
  const [showAnswers, setShowAnswers] = useState<boolean>(false);
  const [seed, setSeed] = useState<number>(0);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<boolean>(false);

  const guideSheetRef = useRef<HTMLDivElement>(null);
  const worksheetWrapRef = useRef<HTMLDivElement>(null);

  const guide = useMemo(() => getSemesterSummaryGuide(gradeTerm), [gradeTerm]);
  const summaryTarget = useMemo(
    () => getSemesterSummaryTarget(gradeTerm),
    [gradeTerm]
  );

  const summaryProblems = useMemo(() => {
    void seed;
    return generateSemesterSummaryProblems(gradeTerm);
  }, [gradeTerm, seed]);

  const handleCopyGuideText = async () => {
    const lines: string[] = [
      `[해볼수학 | ${guide.label} 핵심 총정리표]`,
      guide.subtitle,
      '',
    ];
    for (const u of guide.units) {
      lines.push(`${u.unitId}단원. ${u.title} [${u.strand}]`);
      lines.push(`  • 핵심 개념: ${u.keyConcepts}`);
      lines.push(`  • 대표 예시: ${u.coreExample}`);
      lines.push(`  • 주의 함정: ${u.watchOut}`);
    }
    const text = lines.join('\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 1800);
  };

  const handleDownloadPdf = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      if (viewMode === 'guide') {
        if (!guideSheetRef.current) return;
        await exportElementToPdf(
          guideSheetRef.current,
          `해볼수학_${gradeTerm}_핵심_총정리표_A4.pdf`
        );
      } else {
        const wsPage = worksheetWrapRef.current?.querySelector(
          '.worksheet-page'
        ) as HTMLElement | null;
        const targetEl = wsPage || worksheetWrapRef.current;
        if (!targetEl) return;
        await exportElementToPdf(
          targetEl,
          `해볼수학_${gradeTerm}_학기총괄학습지_${showAnswers ? '정답' : '문제'}.pdf`
        );
      }
    } catch (err) {
      console.error('Semester summary PDF export failed:', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="max-w-[920px] mx-auto space-y-3.5 text-[#102340]">
      {/* Top Control Bar */}
      <section className="bg-white border border-[#D0DCEB] rounded-[6px] p-3.5 sm:p-4 space-y-3">
        {/* Row 1: 12-Semester Selector */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold text-[#3E5573]">
              학년 · 학기 선택 (전 12학기 71단원 완비)
            </span>
            <span className="text-[11px] font-bold text-[#0F766E] tabular-nums">
              {guide.label} · {guide.units.length}개 단원
            </span>
          </div>
          <div className="grid grid-cols-6 sm:grid-cols-12 gap-1">
            {ALL_GRADE_TERM_TABS.map(tab => {
              const active = gradeTerm === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setGradeTerm(tab.id);
                    setShowAnswers(false);
                  }}
                  className={`h-8.5 rounded-[4px] border text-xs font-extrabold tabular-nums transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#132B4F] border-[#0E213D] text-white'
                      : 'bg-[#F8FAFD] border-[#CBD8EA] text-[#334155] hover:bg-[#EAF1FB]'
                  }`}
                >
                  {tab.id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: Mode Switcher + Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[#E2EAF4]">
          <div className="inline-flex items-center rounded-[5px] border border-[#CBD8EA] bg-[#F8FAFD] p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('guide')}
              className={`h-8.5 px-3 rounded-[4px] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                viewMode === 'guide'
                  ? 'bg-[#132B4F] text-white'
                  : 'text-[#3E5573] hover:bg-white'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>핵심 총정리표 (A4 1장)</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('worksheet')}
              className={`h-8.5 px-3 rounded-[4px] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                viewMode === 'worksheet'
                  ? 'bg-[#132B4F] text-white'
                  : 'text-[#3E5573] hover:bg-white'
              }`}
            >
              <BookOpenCheck className="w-3.5 h-3.5" />
              <span>학기 총괄 학습지 (3×3 · 9문항)</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {viewMode === 'guide' ? (
              <button
                type="button"
                onClick={handleCopyGuideText}
                className={`h-9 px-3 rounded-[5px] border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                  copiedText
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-white border-[#CBD8EA] text-[#132B4F] hover:bg-[#F4F7FC]'
                }`}
              >
                {copiedText ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedText ? '복사됨' : '텍스트 복사'}</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setShowAnswers(prev => !prev)}
                  className={`h-9 px-3 rounded-[5px] border text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                    showAnswers
                      ? 'bg-[#E11D48] border-[#BE123C] text-white'
                      : 'bg-white border-[#CBD8EA] text-[#1E3F70] hover:bg-[#EFF6FF]'
                  }`}
                >
                  {showAnswers ? (
                    <EyeOff className="w-3.5 h-3.5" />
                  ) : (
                    <Eye className="w-3.5 h-3.5 text-[#2563EB]" />
                  )}
                  <span>{showAnswers ? '정답 숨김' : '정답 보기'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSeed(s => s + 1)}
                  className="h-9 px-3 rounded-[5px] border border-[#BFDBFE] bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>새 문제</span>
                </button>
              </>
            )}

            <button
              type="button"
              disabled={isExporting}
              onClick={handleDownloadPdf}
              className="h-9 px-3.5 rounded-[5px] bg-[#132B4F] hover:bg-[#0E213D] disabled:opacity-55 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>{isExporting ? 'PDF 생성 중...' : 'A4 PDF 저장'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main A4 Preview Surface */}
      {viewMode === 'guide' ? (
        <ScaledA4Sheet baseWidth={794}>
          <div
            ref={guideSheetRef}
            className="worksheet-page bg-white border border-[#D0DCEB] shadow-xs px-7 py-6 flex flex-col justify-between"
            style={{ minHeight: '1122px', width: '794px' }}
          >
            <div className="space-y-4">
              {/* Crisp Ink-Saving Header */}
              <header className="pb-3 border-b-2 border-[#132B4F] flex items-end justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-block px-2 py-0.5 rounded-[3px] bg-[#132B4F] text-white text-[11px] font-extrabold tracking-tight">
                      해볼수학
                    </span>
                    <span className="text-xs font-bold text-[#1D4ED8]">
                      초등 {guide.label} · 전 {guide.units.length}개 단원 핵심 총정리표
                    </span>
                  </div>
                  <h1 className="text-[22px] font-black tracking-tight text-[#102340] leading-tight">
                    {guide.label} 수학 핵심 한눈에 정리
                  </h1>
                  <p className="text-[12px] font-semibold text-[#475569]">
                    {guide.subtitle}
                  </p>
                </div>

                <div className="shrink-0 text-right space-y-1.5 pb-0.5">
                  <div className="text-[11.5px] font-bold text-[#334155]">
                    이름: <span className="inline-block w-24 border-b border-[#64748B]" />
                  </div>
                  <div className="text-[11px] font-semibold text-[#64748B]">
                    복습 완료일: ____월 ____일
                  </div>
                </div>
              </header>

              {/* Unit Summary Cards (Clean Pure-White Ink-Saving Layout) */}
              <div className="space-y-2.5">
                {guide.units.map(u => {
                  const badge = STRAND_BADGE[u.strand];
                  return (
                    <article
                      key={u.unitId}
                      className="border border-[#CBD5E1] rounded-[6px] bg-white overflow-hidden"
                    >
                      {/* Unit Title Strip */}
                      <div className="px-3.5 py-2 border-b border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="inline-flex items-center justify-center w-5.5 h-5.5 rounded-[4px] bg-[#132B4F] text-white text-[11.5px] font-black shrink-0 tabular-nums">
                            {u.unitId}
                          </span>
                          <h2 className="text-[14px] font-extrabold text-[#102340] truncate">
                            {u.title}
                          </h2>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className={`px-2 py-0.5 rounded-[3px] border text-[10.5px] font-extrabold ${badge.bg} ${badge.border} ${badge.text}`}
                          >
                            {u.strand}
                          </span>
                          <span className="text-[10.5px] font-semibold text-[#64748B]">
                            ☐ 이해 완료
                          </span>
                        </div>
                      </div>

                      {/* 3-Row Compact Structured Detail */}
                      <div className="px-3.5 py-2.5 space-y-1.5 text-[12px] leading-[1.48]">
                        <div className="flex items-start gap-2">
                          <span className="w-[54px] shrink-0 text-[11px] font-extrabold text-[#132B4F] pt-[1px]">
                            핵심 개념
                          </span>
                          <p className="text-[#1E293B] font-medium flex-1">
                            {u.keyConcepts}
                          </p>
                        </div>

                        <div className="flex items-start gap-2">
                          <span className="w-[54px] shrink-0 text-[11px] font-extrabold text-[#1D4ED8] pt-[1px]">
                            대표 예시
                          </span>
                          <p className="text-[#0F172A] font-bold flex-1">
                            {u.coreExample}
                          </p>
                        </div>

                        <div className="flex items-start gap-2">
                          <span className="w-[54px] shrink-0 text-[11px] font-extrabold text-[#BE123C] pt-[1px]">
                            주의 함정
                          </span>
                          <p className="text-[#475569] font-medium flex-1">
                            {u.watchOut}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Compact Printable Footer */}
            <footer className="mt-4 pt-2.5 border-t border-[#CBD5E1] flex items-center justify-between text-[10.5px] font-semibold text-[#64748B]">
              <span>
                활용 팁: 단원별 ‘주의 함정’을 읽고 오른쪽 ☐에 체크한 뒤, ‘학기 총괄 학습지(9문항)’로 최종 점검하세요.
              </span>
              <span className="font-bold text-[#334155]">
                © 해볼수학 (haebol.com) · {guide.gradeTerm}
              </span>
            </footer>
          </div>
        </ScaledA4Sheet>
      ) : (
        <div ref={worksheetWrapRef} className="w-full">
          <WorksheetView
            problems={summaryProblems}
            target={summaryTarget}
            showAllAnswers={showAnswers}
            setShowAllAnswers={setShowAnswers}
            includeTeacherAnswerPrint={false}
            setIncludeTeacherAnswerPrint={() => {}}
            onRegenerate={() => setSeed(s => s + 1)}
            onPrint={() => {}}
            onDownloadPdf={handleDownloadPdf}
            isExportingPdf={isExporting}
            worksheetMode="cumulative"
            headerConfig={headerConfig}
            customHeaderTitle={`${guide.label} 전 단원 핵심 총괄 평가`}
            customHeaderRight="전 단원 9문항 · 3×3"
          />
        </div>
      )}
    </div>
  );
};
