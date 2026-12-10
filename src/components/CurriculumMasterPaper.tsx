/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  FileDown,
  Image as ImageIcon,
  Table2,
  ClipboardCheck,
} from 'lucide-react';
import { domToCanvas } from 'modern-screenshot';
import {
  ALL_STRANDS,
  buildBlogUnitCatalogCopyText,
  buildMasterCurriculumCopyText,
  computeMasterCurriculumStats,
  CurriculumStrand,
  getMasterCurriculumBySemester,
  ResolvedMasterUnit,
} from '../services/masterCurriculum';
import {
  buildTextbookLessonsCopyText,
  TEXTBOOK_CURRICULUM_3_TO_6,
  TextbookSemesterPlan,
} from '../services/textbookCurriculum';
import { exportElementToPdf } from '../services/pdfService';
import { ScaledA4Sheet } from './ScaledA4Sheet';
import { formatCircledStepTitle } from '../utils/stepLabel';
import {
  getDefaultVacationStepIds,
  isVacationGradePolished,
  resolveVacationBundleItems,
} from '../services/vacationBundle';

interface CurriculumMasterPaperProps {
  onJumpToUnit?: (gradeTerm: string, unitId: number) => void;
}

type PaperViewMode = 'status' | 'blog_catalog' | 'textbook_lessons';
type StatusFilter = 'all' | 'built' | 'unbuilt';
type StrandFilter = 'all' | CurriculumStrand;

const STRAND_STYLES: Record<
  CurriculumStrand,
  { short: string; text: string; border: string; bg: string; dot: string }
> = {
  연산: {
    short: '연',
    text: 'text-[#1D4ED8]',
    border: 'border-[#BFDBFE]',
    bg: 'bg-[#EFF6FF]',
    dot: 'bg-[#2563EB]',
  },
  도형: {
    short: '도',
    text: 'text-[#7C3AED]',
    border: 'border-[#DDD6FE]',
    bg: 'bg-[#F5F3FF]',
    dot: 'bg-[#7C3AED]',
  },
  측정: {
    short: '측',
    text: 'text-[#B45309]',
    border: 'border-[#FDE68A]',
    bg: 'bg-[#FFFBEB]',
    dot: 'bg-[#D97706]',
  },
  기타: {
    short: '기',
    text: 'text-[#475569]',
    border: 'border-[#CBD5E1]',
    bg: 'bg-[#F8FAFC]',
    dot: 'bg-[#64748B]',
  },
};

interface StatusCheckBoxProps {
  checked: boolean;
  label: string;
  accent?: 'navy' | 'teal';
}

/**
 * Code-verified status checkbox (read-only indicator synchronized directly with
 * built modules in conceptSheets.ts, i18n.tsx, vacationBundle.ts, and masterCurriculum.ts).
 */
const StatusCheckBox: React.FC<StatusCheckBoxProps> = ({
  checked,
  label,
  accent = 'navy',
}) => {
  const checkedCls =
    accent === 'teal'
      ? 'bg-[#0F766E] border-[#0F766E] text-white'
      : 'bg-[#132B4F] border-[#132B4F] text-white';

  return (
    <span
      role="img"
      aria-label={`${label}: ${checked ? '완료' : '미제작'}`}
      title={`${label} — ${checked ? '제작 완료' : '미제작'}`}
      className={`w-[13px] h-[13px] rounded-[2.5px] border inline-flex items-center justify-center align-middle ${
        checked ? checkedCls : 'bg-white border-[#CBD5E1]'
      }`}
    >
      {checked && <Check className="w-[9.5px] h-[9.5px] stroke-[3.2]" />}
    </span>
  );
};

export const CurriculumMasterPaper: React.FC<CurriculumMasterPaperProps> = ({
  onJumpToUnit,
}) => {
  const paperRef = useRef<HTMLDivElement>(null);
  const blogPaperRef = useRef<HTMLDivElement>(null);
  const textbookPaperRef = useRef<HTMLDivElement>(null);
  const [paperView, setPaperView] = useState<PaperViewMode>('status');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [strandFilter, setStrandFilter] = useState<StrandFilter>('all');
  const [selectedTextbookTerm, setSelectedTextbookTerm] = useState<string>('3-1');
  const [includeAuxLessons, setIncludeAuxLessons] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isExportingPng, setIsExportingPng] = useState(false);
  const [copiedMode, setCopiedMode] = useState<
    'none' | 'summary' | 'full' | 'blog' | 'textbook'
  >('none');
  const [showStepDetails, setShowStepDetails] = useState(false);
  const [showVacationDetails, setShowVacationDetails] = useState(false);
  const [vacationTermFilter, setVacationTermFilter] = useState<'all' | '2' | '1'>('all');

  const semesters = useMemo(() => getMasterCurriculumBySemester(), []);
  const stats = useMemo(() => computeMasterCurriculumStats(semesters), [semesters]);

  const vacationSemesters = useMemo(() => {
    return semesters.map(sem => {
      const stepIds = getDefaultVacationStepIds(sem.gradeTerm);
      const items = resolveVacationBundleItems(sem.gradeTerm, stepIds);
      const unitStrandMap = new Map(sem.units.map(u => [u.unitId, u.strand]));

      const groupedUnits: Array<{
        unitId: number;
        unitName: string;
        strand: CurriculumStrand;
        pages: Array<{
          dayNo: number;
          stepId: string;
          circleOrColon: string;
          lessonTitle: string;
        }>;
      }> = [];

      items.forEach((item, idx) => {
        const last = groupedUnits[groupedUnits.length - 1];
        const pageEntry = {
          dayNo: idx + 1,
          stepId: item.step.id,
          circleOrColon: item.atomicTitle.circleNumber || ':',
          lessonTitle: item.atomicTitle.lessonTitle,
        };
        if (last && last.unitId === item.unitId) {
          last.pages.push(pageEntry);
        } else {
          groupedUnits.push({
            unitId: item.unitId,
            unitName: item.atomicTitle.unitName,
            strand: unitStrandMap.get(item.unitId) || '연산',
            pages: [pageEntry],
          });
        }
      });

      return {
        gradeTerm: sem.gradeTerm,
        term: sem.gradeTerm.endsWith('-2') ? ('2' as const) : ('1' as const),
        label: sem.label,
        isPolished: isVacationGradePolished(sem.gradeTerm),
        totalPages: items.length,
        groupedUnits,
      };
    });
  }, [semesters]);

  const totalVacationPagesAll = useMemo(
    () => vacationSemesters.reduce((acc, s) => acc + s.totalPages, 0),
    [vacationSemesters]
  );

  const filteredVacationSemesters = useMemo(() => {
    if (vacationTermFilter === 'all') return vacationSemesters;
    return vacationSemesters.filter(s => s.term === vacationTermFilter);
  }, [vacationSemesters, vacationTermFilter]);

  const activeTextbookSemesters = useMemo<TextbookSemesterPlan[]>(() => {
    if (selectedTextbookTerm === 'all') return TEXTBOOK_CURRICULUM_3_TO_6;
    return TEXTBOOK_CURRICULUM_3_TO_6.filter(s => s.gradeTerm === selectedTextbookTerm);
  }, [selectedTextbookTerm]);

  const matchesFilter = (u: ResolvedMasterUnit): boolean => {
    if (statusFilter === 'built' && !u.isBuilt) return false;
    if (statusFilter === 'unbuilt' && u.isBuilt) return false;
    if (strandFilter !== 'all' && u.strand !== strandFilter) return false;
    return true;
  };

  const hasActiveFilter = statusFilter !== 'all' || strandFilter !== 'all';

  const copyTextToClipboard = async (text: string) => {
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
  };

  const handleCopy = async (includeSteps: boolean) => {
    const text = buildMasterCurriculumCopyText(includeSteps);
    await copyTextToClipboard(text);
    setCopiedMode(includeSteps ? 'full' : 'summary');
    setTimeout(() => setCopiedMode('none'), 2000);
  };

  const handleCopyBlogCatalog = async () => {
    const text = buildBlogUnitCatalogCopyText();
    await copyTextToClipboard(text);
    setCopiedMode('blog');
    setTimeout(() => setCopiedMode('none'), 2000);
  };

  const handleCopyTextbookLessons = async () => {
    const text = buildTextbookLessonsCopyText(selectedTextbookTerm, includeAuxLessons);
    await copyTextToClipboard(text);
    setCopiedMode('textbook');
    setTimeout(() => setCopiedMode('none'), 2000);
  };

  const handleDownloadPdf = async () => {
    const targetEl =
      paperView === 'blog_catalog'
        ? blogPaperRef.current
        : paperView === 'textbook_lessons'
          ? textbookPaperRef.current
          : paperRef.current;
    if (!targetEl || isExporting) return;
    setIsExporting(true);
    try {
      const fileName =
        paperView === 'blog_catalog'
          ? '해볼수학_초등전학기_단원목차표_블로그용.pdf'
          : paperView === 'textbook_lessons'
            ? `해볼수학_교과서차시표_${selectedTextbookTerm}_천재한대희.pdf`
            : '해볼수학_전학기_단원현황표_A4_1장.pdf';
      await exportElementToPdf(targetEl, fileName);
    } catch (err) {
      console.error('Master paper PDF export failed:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownloadBlogPng = async () => {
    const targetEl =
      paperView === 'textbook_lessons' ? textbookPaperRef.current : blogPaperRef.current;
    if (!targetEl || isExportingPng) return;
    setIsExportingPng(true);
    try {
      const canvas = await domToCanvas(targetEl, {
        scale: 2,
        backgroundColor: '#ffffff',
      });
      const link = document.createElement('a');
      link.download =
        paperView === 'textbook_lessons'
          ? `해볼수학_교과서차시표_${selectedTextbookTerm}_천재한대희.png`
          : '해볼수학_초등전학기_단원목차표_블로그용.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Blog PNG export failed:', err);
    } finally {
      setIsExportingPng(false);
    }
  };

  return (
    <div className="space-y-3.5 text-[#102340]">
      {/* Table Mode Switcher: Internal Master Status vs Blog Unit Catalog vs Textbook Lesson Table */}
      <div className="max-w-[844px] mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex flex-wrap items-center p-1 rounded-[6px] bg-[#E6EEF8] border border-[#C6D5E8] gap-0.5">
          <button
            type="button"
            onClick={() => setPaperView('status')}
            className={`h-8.5 px-3 rounded-[4px] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              paperView === 'status'
                ? 'bg-[#132B4F] text-white shadow-xs'
                : 'text-[#3E5573] hover:bg-white/70'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
            <span>제작 현황표 (내부 관리)</span>
          </button>
          <button
            type="button"
            onClick={() => setPaperView('blog_catalog')}
            className={`h-8.5 px-3 rounded-[4px] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              paperView === 'blog_catalog'
                ? 'bg-[#132B4F] text-white shadow-xs'
                : 'text-[#3E5573] hover:bg-white/70'
            }`}
          >
            <Table2 className="w-3.5 h-3.5 shrink-0" />
            <span>블로그용 단원표 (학기·단원명만)</span>
          </button>
          <button
            type="button"
            onClick={() => setPaperView('textbook_lessons')}
            className={`h-8.5 px-3 rounded-[4px] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              paperView === 'textbook_lessons'
                ? 'bg-[#132B4F] text-white shadow-xs'
                : 'text-[#3E5573] hover:bg-white/70'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>교과서 차시표 (3~6학년 천재)</span>
          </button>
        </div>

        {paperView === 'blog_catalog' && (
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyBlogCatalog}
              className={`h-9 px-3 rounded-[5px] border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                copiedMode === 'blog'
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'border-[#CBD8EA] bg-white hover:bg-[#F4F7FC] text-[#132B4F]'
              }`}
            >
              {copiedMode === 'blog' ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedMode === 'blog' ? '복사됨' : '텍스트 복사'}</span>
            </button>

            <button
              type="button"
              disabled={isExportingPng}
              onClick={handleDownloadBlogPng}
              className="h-9 px-3 rounded-[5px] border border-[#132B4F] bg-white hover:bg-[#EDF3FB] text-[#132B4F] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap disabled:opacity-50"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>{isExportingPng ? '이미지 생성 중...' : '블로그용 PNG 저장'}</span>
            </button>

            <button
              type="button"
              disabled={isExporting}
              onClick={handleDownloadPdf}
              className="h-9 px-3.5 rounded-[5px] bg-[#132B4F] hover:bg-[#0E213D] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap disabled:opacity-50"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>{isExporting ? 'PDF 생성 중...' : 'A4 1장 PDF 저장'}</span>
            </button>
          </div>
        )}
      </div>

      {paperView === 'blog_catalog' ? (
        /* BLOG-READY CLEAN A4 TABLE: ONLY SEMESTER & UNIT TITLES (Zero internal status indicators) */
        <div className="pt-1 pb-2 px-1 sm:px-2 max-w-[844px] mx-auto">
          <ScaledA4Sheet baseWidth={794}>
            <div
              ref={blogPaperRef}
              className="worksheet-page flex flex-col justify-between bg-white px-6 py-5 rounded-[4px] shadow-[0_2px_12px_rgba(19,43,79,0.07)] border border-[#D0DCEB] text-[#102340]"
              style={{ minHeight: '1080px' }}
            >
              <div>
                <header className="flex items-end justify-between pb-2.5 mb-3.5 border-b-[2px] border-[#132B4F]">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/assets/mandu-mascot.png"
                      alt="해볼수학"
                      draggable={false}
                      className="w-7 h-7 object-contain shrink-0"
                    />
                    <div>
                      <h1 className="text-[18px] font-black tracking-tight text-[#132B4F] leading-tight">
                        초등 1~6학년 전 학기 수학 단원 목차표
                      </h1>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-[#5A708D] tabular-nums whitespace-nowrap">
                    1학년 1학기 ~ 6학년 2학기 · 전 12학기 {stats.totalUnits}단원
                  </span>
                </header>

                {/* 2-Column × 6-Row Semester Matrix (1학기 | 2학기) — Only Semester + Unit Name */}
                <div className="grid grid-cols-2 gap-x-3.5 gap-y-2.5">
                  {semesters.map(sem => (
                    <div
                      key={sem.gradeTerm}
                      className="border border-[#CBD8EA] rounded-[5px] overflow-hidden bg-white"
                    >
                      <div className="px-3 py-1.5 bg-[#F4F7FC] border-b border-[#D8E2F0] flex items-center justify-between">
                        <span className="text-[12.5px] font-black text-[#132B4F] tracking-tight">
                          {sem.label}
                        </span>
                        <span className="text-[10.5px] font-bold text-[#64748B] tabular-nums">
                          {sem.gradeTerm}
                        </span>
                      </div>
                      <ol className="divide-y divide-[#F1F5F9]">
                        {sem.units.map(u => (
                          <li
                            key={`${sem.gradeTerm}-${u.unitId}`}
                            className="px-3 py-[4.5px] flex items-baseline gap-1.5 text-[11.5px] leading-snug text-[#102340]"
                          >
                            <span className="font-extrabold text-[#1E3F70] tabular-nums shrink-0 w-3.5">
                              {u.unitId}.
                            </span>
                            <span className="font-semibold truncate">{u.title}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </div>

              <footer className="mt-3 pt-2 border-t border-[#D8E2F0] flex items-center justify-between text-[10px] text-[#64748B]">
                <span>초등 1~6학년 수학 전 학기 단원 안내</span>
                <span className="font-semibold text-[#3E5573]">해볼수학 · math.haebol.com</span>
              </footer>
            </div>
          </ScaledA4Sheet>
        </div>
      ) : paperView === 'textbook_lessons' ? (
        /* VERIFIED 2022 REVISION CHEONJAE (HAN DAE-HEE) GRADES 3-6 TEXTBOOK LESSON TABLE */
        <div className="max-w-[844px] mx-auto space-y-3">
          {/* Controls Bar: Semester Selector + Auxiliary Toggle + Copy/PNG/PDF */}
          <section className="bg-white border border-[#D0DCEB] rounded-[6px] p-3 sm:p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1">
                {TEXTBOOK_CURRICULUM_3_TO_6.map(sem => (
                  <button
                    key={sem.gradeTerm}
                    type="button"
                    onClick={() => setSelectedTextbookTerm(sem.gradeTerm)}
                    className={`h-8 px-2.5 rounded-[4px] border text-xs font-bold tabular-nums cursor-pointer transition-colors whitespace-nowrap ${
                      selectedTextbookTerm === sem.gradeTerm
                        ? 'bg-[#132B4F] border-[#132B4F] text-white'
                        : 'bg-[#F8FAFD] border-[#CBD8EA] text-[#3E5573] hover:bg-[#EDF3FB]'
                    }`}
                  >
                    {sem.gradeTerm}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedTextbookTerm('all')}
                  className={`h-8 px-2.5 rounded-[4px] border text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                    selectedTextbookTerm === 'all'
                      ? 'bg-[#132B4F] border-[#132B4F] text-white'
                      : 'bg-[#F8FAFD] border-[#CBD8EA] text-[#3E5573] hover:bg-[#EDF3FB]'
                  }`}
                >
                  3~6학년 전체
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyTextbookLessons}
                  className={`h-8.5 px-3 rounded-[5px] border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                    copiedMode === 'textbook'
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-[#CBD8EA] bg-white hover:bg-[#F4F7FC] text-[#132B4F]'
                  }`}
                >
                  {copiedMode === 'textbook' ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedMode === 'textbook'
                      ? '복사됨'
                      : selectedTextbookTerm === 'all'
                        ? '3~6학년 전체 복사'
                        : `${selectedTextbookTerm} 텍스트 복사`}
                  </span>
                </button>

                {selectedTextbookTerm !== 'all' && (
                  <>
                    <button
                      type="button"
                      disabled={isExportingPng}
                      onClick={handleDownloadBlogPng}
                      className="h-8.5 px-3 rounded-[5px] border border-[#132B4F] bg-white hover:bg-[#EDF3FB] text-[#132B4F] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap disabled:opacity-50"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>{isExportingPng ? '생성 중...' : 'PNG 저장'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={isExporting}
                      onClick={handleDownloadPdf}
                      className="h-8.5 px-3 rounded-[5px] bg-[#132B4F] hover:bg-[#0E213D] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap disabled:opacity-50"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>{isExporting ? '생성 중...' : 'PDF 저장'}</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E6EEF8] text-[11px] text-[#5A708D]">
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none font-semibold text-[#334155]">
                <input
                  type="checkbox"
                  checked={includeAuxLessons}
                  onChange={e => setIncludeAuxLessons(e.target.checked)}
                  className="w-3.5 h-3.5 rounded accent-[#132B4F] cursor-pointer"
                />
                <span>도입·놀이·세상·마무리 차시 포함</span>
              </label>
              <span className="font-medium">
                2022 개정 천재교육(한대희) 지도 계획 원문 기준 · 1~2학년(국정)은 자료 확인 후 추가 예정
              </span>
            </div>
          </section>

          {selectedTextbookTerm !== 'all' && activeTextbookSemesters[0] ? (
            /* SINGLE-SEMESTER CLEAN A4 SHEET FOR BLOG PNG / PDF EXPORT */
            <div className="pt-1 pb-2 px-1 sm:px-2">
              <ScaledA4Sheet baseWidth={794}>
                <div
                  ref={textbookPaperRef}
                  className="worksheet-page flex flex-col justify-between bg-white px-5 py-4 rounded-[4px] shadow-[0_2px_12px_rgba(19,43,79,0.07)] border border-[#D0DCEB] text-[#102340]"
                  style={{ minHeight: '1080px' }}
                >
                  <div>
                    <header className="flex items-end justify-between pb-2 mb-3 border-b-[2px] border-[#132B4F]">
                      <div className="flex items-center gap-2">
                        <img
                          src="/assets/mandu-mascot.png"
                          alt="해볼수학"
                          draggable={false}
                          className="w-6.5 h-6.5 object-contain shrink-0"
                        />
                        <div>
                          <h1 className="text-[16.5px] font-black tracking-tight text-[#132B4F] leading-tight">
                            초등 {activeTextbookSemesters[0].label} 수학 교과서 상세 차시표
                          </h1>
                        </div>
                      </div>
                      <span className="text-[10.5px] font-bold text-[#5A708D] whitespace-nowrap">
                        {activeTextbookSemesters[0].curriculumRevision} ·{' '}
                        {activeTextbookSemesters[0].publisher} 지도 계획 기준
                      </span>
                    </header>

                    <div className="space-y-2">
                      {activeTextbookSemesters[0].units.map(unit => {
                        const visibleLessons = includeAuxLessons
                          ? unit.lessons
                          : unit.lessons.filter(l => !l.isAuxiliary);
                        return (
                          <div
                            key={unit.unitId}
                            className="border border-[#CBD8EA] rounded-[5px] overflow-hidden bg-white"
                          >
                            <div className="px-3 py-1 bg-[#F4F7FC] border-b border-[#D8E2F0] flex items-center justify-between gap-2">
                              <span className="text-[12px] font-black text-[#132B4F]">
                                {unit.unitId}. {unit.title}
                              </span>
                              <span className="text-[10px] font-bold text-[#5A708D] tabular-nums">
                                총 {unit.totalPeriods}차시
                              </span>
                            </div>
                            <table className="w-full border-collapse text-[10.8px]">
                              <colgroup>
                                <col style={{ width: '56px' }} />
                                <col />
                              </colgroup>
                              <tbody className="divide-y divide-[#F1F5F9]">
                                {visibleLessons.map((lesson, idx) => (
                                  <tr
                                    key={`${unit.unitId}-${idx}`}
                                    className={lesson.isAuxiliary ? 'bg-[#FAFBFD] text-[#64748B]' : ''}
                                  >
                                    <td className="px-2 py-[3.5px] text-center font-bold text-[#475569] tabular-nums border-r border-[#F1F5F9] whitespace-nowrap">
                                      {lesson.period}
                                    </td>
                                    <td className="px-2.5 py-[3.5px] leading-snug">
                                      <span
                                        className={
                                          lesson.isAuxiliary
                                            ? 'font-medium text-[#64748B]'
                                            : 'font-bold text-[#102340]'
                                        }
                                      >
                                        {lesson.title}
                                      </span>
                                      {lesson.objectiveNote && (
                                        <span className="ml-1.5 text-[10px] font-semibold text-[#1D4ED8]">
                                          — {lesson.objectiveNote}
                                        </span>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                            {unit.unitObjectiveSummary && (
                              <div className="px-2.5 py-1 bg-[#F8FAFD] border-t border-[#E2EAF4] text-[9.5px] font-medium text-[#475569]">
                                ※ {unit.unitObjectiveSummary}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <footer className="mt-2.5 pt-1.5 border-t border-[#D8E2F0] flex items-center justify-between text-[9.5px] text-[#64748B]">
                    <span>
                      ※ 보조 설명은 지도 계획표의 단원 학습 목표와 1:1 확인된 내용만 표기했습니다.
                    </span>
                    <span className="font-semibold text-[#3E5573]">해볼수학 · math.haebol.com</span>
                  </footer>
                </div>
              </ScaledA4Sheet>
            </div>
          ) : (
            /* ALL 3~6 SEMESTERS CONTINUOUS VIEW */
            <div className="space-y-4">
              {activeTextbookSemesters.map(sem => (
                <section
                  key={sem.gradeTerm}
                  className="bg-white border border-[#D0DCEB] rounded-[6px] overflow-hidden"
                >
                  <div className="px-4 py-2.5 bg-[#132B4F] text-white flex items-center justify-between">
                    <h2 className="text-sm font-black tracking-tight">
                      {sem.label} ({sem.gradeTerm})
                    </h2>
                    <span className="text-[11px] font-semibold text-[#C6D5E8]">
                      {sem.curriculumRevision} · {sem.publisher}
                    </span>
                  </div>
                  <div className="p-3.5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {sem.units.map(unit => {
                      const visibleLessons = includeAuxLessons
                        ? unit.lessons
                        : unit.lessons.filter(l => !l.isAuxiliary);
                      return (
                        <div
                          key={unit.unitId}
                          className="border border-[#DCE6F4] rounded-[5px] overflow-hidden bg-white"
                        >
                          <div className="px-3 py-1.5 bg-[#F4F7FC] border-b border-[#E2EAF4] flex items-center justify-between">
                            <span className="text-xs font-extrabold text-[#132B4F]">
                              {unit.unitId}. {unit.title}
                            </span>
                            <span className="text-[10px] font-bold text-[#64748B] tabular-nums">
                              총 {unit.totalPeriods}차시
                            </span>
                          </div>
                          <ul className="divide-y divide-[#F1F5F9] text-[11.5px]">
                            {visibleLessons.map((lesson, idx) => (
                              <li
                                key={`${sem.gradeTerm}-${unit.unitId}-${idx}`}
                                className={`px-3 py-1.5 flex items-baseline gap-2 leading-snug ${
                                  lesson.isAuxiliary ? 'bg-[#FAFBFD] text-[#64748B]' : ''
                                }`}
                              >
                                <span className="text-[10.5px] font-bold text-[#64748B] tabular-nums shrink-0 w-11">
                                  {lesson.period}
                                </span>
                                <div className="min-w-0">
                                  <span
                                    className={
                                      lesson.isAuxiliary
                                        ? 'font-medium text-[#64748B]'
                                        : 'font-bold text-[#102340]'
                                    }
                                  >
                                    {lesson.title}
                                  </span>
                                  {lesson.objectiveNote && (
                                    <span className="block text-[10.5px] font-semibold text-[#1D4ED8] mt-0.5">
                                      — {lesson.objectiveNote}
                                    </span>
                                  )}
                                </div>
                              </li>
                            ))}
                          </ul>
                          {unit.unitObjectiveSummary && (
                            <div className="px-3 py-1.5 bg-[#F8FAFD] border-t border-[#E2EAF4] text-[10px] text-[#475569]">
                              ※ {unit.unitObjectiveSummary}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Top Toolbar: Filter + Copy + 1-Page A4 PDF */}
          <section className="bg-white border border-[#D0DCEB] rounded-[6px] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <div className="inline-flex items-center rounded-[5px] border border-[#CBD8EA] bg-[#F8FAFD] p-0.5">
            {(
              [
                { id: 'all', label: `전체 ${stats.totalUnits}` },
                { id: 'built', label: `제작완료 ${stats.builtUnits}` },
                { id: 'unbuilt', label: `미제작 ${stats.unbuiltUnits}` },
              ] as const
            ).map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={`h-7.5 px-2.5 rounded-[4px] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === opt.id
                    ? 'bg-[#132B4F] text-white'
                    : 'text-[#3E5573] hover:text-[#132B4F]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* 4-Strand Filter */}
          <div className="inline-flex items-center rounded-[5px] border border-[#CBD8EA] bg-[#F8FAFD] p-0.5 flex-wrap">
            <button
              type="button"
              onClick={() => setStrandFilter('all')}
              className={`h-7.5 px-2.5 rounded-[4px] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                strandFilter === 'all'
                  ? 'bg-[#132B4F] text-white'
                  : 'text-[#3E5573] hover:text-[#132B4F]'
              }`}
            >
              전 계통
            </button>
            {ALL_STRANDS.map(strand => (
              <button
                key={strand}
                type="button"
                onClick={() => setStrandFilter(strand)}
                className={`h-7.5 px-2.5 rounded-[4px] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  strandFilter === strand
                    ? 'bg-[#132B4F] text-white'
                    : 'text-[#3E5573] hover:text-[#132B4F]'
                }`}
              >
                {strand}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => handleCopy(false)}
            className={`h-9 px-3 rounded-[5px] border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              copiedMode === 'summary'
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'border-[#CBD8EA] bg-white hover:bg-[#F4F7FC] text-[#132B4F]'
            }`}
          >
            {copiedMode === 'summary' ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copiedMode === 'summary' ? '복사됨' : '현황표 복사'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy(true)}
            className={`h-9 px-3 rounded-[5px] border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              copiedMode === 'full'
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'border-[#CBD8EA] bg-white hover:bg-[#F4F7FC] text-[#132B4F]'
            }`}
          >
            {copiedMode === 'full' ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copiedMode === 'full' ? '복사됨' : '차시까지 복사'}</span>
          </button>

          <button
            type="button"
            disabled={isExporting}
            onClick={handleDownloadPdf}
            className="h-9 px-3.5 rounded-[5px] bg-[#132B4F] hover:bg-[#0E213D] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap disabled:opacity-50"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>{isExporting ? 'PDF 생성 중...' : 'A4 1장 PDF 저장'}</span>
          </button>
        </div>
      </section>

      {/* ONE-PAGE A4 MASTER PAPER (All 12 Semesters · 71 Units on 1 Crisp White A4 Sheet) */}
      <div className="pt-1 pb-2 px-1 sm:px-2 max-w-[844px] mx-auto">
        <ScaledA4Sheet baseWidth={794}>
          <div
            ref={paperRef}
            className="worksheet-page flex flex-col justify-between bg-white px-4 py-4 rounded-[4px] shadow-[0_2px_12px_rgba(19,43,79,0.07)] border border-[#D0DCEB] text-[#102340]"
            style={{ minHeight: '1080px' }}
          >
            {/* Paper Header */}
            <div>
              <header className="flex items-center justify-between pb-2 border-b-[2px] border-[#132B4F]">
                <div className="flex items-center gap-2">
                  <img
                    src="/assets/mandu-mascot.png"
                    alt="해볼수학"
                    draggable={false}
                    className="w-6 h-6 object-contain shrink-0"
                  />
                  <div>
                    <h1 className="text-[15.5px] font-black tracking-tight text-[#132B4F] leading-none">
                      해볼수학 초등 1~6학년 전 학기 단원·차시 현황표
                    </h1>
                  </div>
                </div>
                <div className="text-[11px] font-extrabold text-[#132B4F] tabular-nums flex items-center gap-2">
                  <span className="text-emerald-700">✓ 제작완료 {stats.builtUnits}</span>
                  <span className="text-[#CBD5E1]">·</span>
                  <span className="text-[#64748B]">미제작 {stats.unbuiltUnits}</span>
                  <span className="text-[#CBD5E1]">·</span>
                  <span className="text-[#1D4ED8]">총 {stats.totalSteps}차시</span>
                </div>
              </header>

              {/* Compact 4-Strand & Auto-Verified Milestone Legend Strip */}
              <div className="flex items-center justify-between py-1.5 mb-2 border-b border-[#E2EAF4] text-[9.5px]">
                <div className="flex items-center gap-2">
                  {ALL_STRANDS.map(strand => {
                    const st = STRAND_STYLES[strand];
                    const counts = stats.byStrand[strand];
                    return (
                      <span
                        key={strand}
                        className="inline-flex items-center gap-1 font-bold text-[#334155] tabular-nums"
                      >
                        <span className={`w-2 h-2 rounded-full ${st.dot}`} />
                        <span>
                          {st.short}({strand})
                        </span>
                        <span className="text-[#64748B] font-semibold">
                          {counts.built}/{counts.total}
                        </span>
                      </span>
                    );
                  })}
                </div>
                <div className="text-[#475569] font-semibold tabular-nums">
                  <span className="font-extrabold text-[#132B4F]">개</span>(개념 {stats.conceptCount}/{stats.totalUnits}) ·{' '}
                  <span className="font-extrabold text-[#132B4F]">영</span>(영문 {stats.englishCount}/{stats.totalUnits}) ·{' '}
                  <span className="font-extrabold text-[#0F766E]">방</span>(방학 {stats.vacationBookCount}/{stats.totalSemesters})
                </div>
              </div>

              {/* 2-Column × 6-Row Grade Matrix (Left: 1학기, Right: 2학기) */}
              <div className="grid grid-cols-2 gap-x-2.5 gap-y-2">
                {semesters.map(sem => (
                  <div
                    key={sem.gradeTerm}
                    className="border border-[#CBD8EA] rounded-[5px] overflow-hidden bg-white"
                  >
                    <table className="w-full table-fixed border-collapse">
                      <colgroup>
                        <col />
                        <col style={{ width: '20px' }} />
                        <col style={{ width: '22px' }} />
                        <col style={{ width: '22px' }} />
                        <col style={{ width: '22px' }} />
                        <col style={{ width: '24px' }} />
                      </colgroup>

                      {/* Semester Header + Aligned Column Labels (계 | 차 | 개 | 영 | 방) */}
                      <thead>
                        <tr className="bg-[#F4F7FC] border-b border-[#D8E2F0]">
                          <th
                            scope="col"
                            className="px-2 py-1 text-left font-normal"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[11px] font-black text-[#132B4F] tracking-tight whitespace-nowrap">
                                {sem.label}{' '}
                                <span className="text-[9.5px] font-bold text-[#5A708D] tabular-nums">
                                  ({sem.gradeTerm})
                                </span>
                              </span>
                              <span className="text-[9.5px] font-extrabold tabular-nums whitespace-nowrap">
                                <span className="text-emerald-700">{sem.builtCount}</span>
                                <span className="text-[#94A3B8]">/{sem.totalCount}</span>
                                {sem.totalSteps > 0 && (
                                  <span className="text-[#1D4ED8] ml-1">· {sem.totalSteps}</span>
                                )}
                              </span>
                            </div>
                          </th>
                          <th
                            scope="col"
                            title="계통 (연:연산 · 도:도형 · 측:측정 · 기:기타)"
                            className="py-1 text-center text-[9px] font-extrabold text-[#475569] border-l border-[#E2EAF4]"
                          >
                            계
                          </th>
                          <th
                            scope="col"
                            title="차시 수"
                            className="py-1 text-center text-[9px] font-extrabold text-[#475569] border-l border-[#E2EAF4]"
                          >
                            차
                          </th>
                          <th
                            scope="col"
                            title="개념한장 (단원별 자동 점검)"
                            className="py-1 text-center text-[9px] font-extrabold text-[#132B4F] border-l border-[#E2EAF4]"
                          >
                            개
                          </th>
                          <th
                            scope="col"
                            title="영문판 여부 (단원별 자동 점검)"
                            className="py-1 text-center text-[9px] font-extrabold text-[#132B4F] border-l border-[#E2EAF4]"
                          >
                            영
                          </th>
                          <th
                            scope="col"
                            title="방학책 (학기별 자동 점검)"
                            className="py-1 text-center text-[9px] font-extrabold text-[#0F766E] border-l border-[#CBD8EA] bg-[#EDF7F6]"
                          >
                            방
                          </th>
                        </tr>
                      </thead>

                      {/* Unit Rows + Semester-Spanning Checkbox for 방 */}
                      <tbody>
                        {sem.units.map((u, idx) => {
                          const matched = matchesFilter(u);
                          const st = STRAND_STYLES[u.strand];
                          const clickable = Boolean(u.isBuilt && onJumpToUnit);
                          const dimClass = hasActiveFilter && !matched ? 'opacity-20' : '';

                          return (
                            <tr
                              key={`${u.gradeTerm}-${u.unitId}`}
                              className={idx > 0 ? 'border-t border-[#F1F5F9]' : ''}
                            >
                              {/* Unit Name & Built Checkmark */}
                              <td className={`p-0 ${dimClass}`}>
                                {clickable ? (
                                  <button
                                    type="button"
                                    onClick={() => onJumpToUnit?.(u.gradeTerm, u.unitId)}
                                    title={`${sem.label} ${u.unitId}. ${u.title} 검수 화면으로 이동`}
                                    className="w-full px-1.5 py-[3.5px] flex items-center gap-1.5 text-left hover:bg-[#EAF1FB] transition-colors cursor-pointer"
                                  >
                                    <span
                                      className="w-3.5 h-3.5 rounded-[3px] bg-emerald-600 text-white inline-flex items-center justify-center shrink-0"
                                      aria-label="제작완료"
                                    >
                                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                                    </span>
                                    <span className="text-[10.5px] leading-tight font-bold text-[#102340] truncate">
                                      {u.unitId}. {u.title}
                                    </span>
                                  </button>
                                ) : (
                                  <div className="px-1.5 py-[3.5px] flex items-center gap-1.5">
                                    {u.isBuilt ? (
                                      <span
                                        className="w-3.5 h-3.5 rounded-[3px] bg-emerald-600 text-white inline-flex items-center justify-center shrink-0"
                                        aria-label="제작완료"
                                      >
                                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                                      </span>
                                    ) : (
                                      <span
                                        className="w-3.5 h-3.5 rounded-[3px] border border-[#CBD5E1] bg-white inline-block shrink-0"
                                        aria-label="미제작"
                                      />
                                    )}
                                    <span
                                      className={`text-[10.5px] leading-tight truncate ${
                                        u.isBuilt
                                          ? 'font-bold text-[#102340]'
                                          : 'font-medium text-[#94A3B8]'
                                      }`}
                                    >
                                      {u.unitId}. {u.title}
                                    </span>
                                  </div>
                                )}
                              </td>

                              {/* 계: 1-char Strand Badge */}
                              <td className={`text-center py-[3px] border-l border-[#F1F5F9] ${dimClass}`}>
                                <span
                                  title={u.strand}
                                  className={`inline-flex items-center justify-center w-[15px] h-[15px] rounded-[3px] border text-[9px] font-extrabold leading-none ${st.bg} ${st.border} ${st.text}`}
                                >
                                  {st.short}
                                </span>
                              </td>

                              {/* 차: Number-Only Step Count */}
                              <td
                                className={`text-center py-[3px] border-l border-[#F1F5F9] text-[10px] tabular-nums ${dimClass} ${
                                  u.isBuilt
                                    ? 'font-extrabold text-[#132B4F]'
                                    : 'font-medium text-[#B0BCCB]'
                                }`}
                              >
                                {u.isBuilt ? u.stepCount : '-'}
                              </td>

                              {/* 개: Unit-Level Concept Sheet Status */}
                              <td className={`text-center py-[3px] border-l border-[#F1F5F9] ${dimClass}`}>
                                <StatusCheckBox
                                  checked={u.hasConceptSheet}
                                  label={`${sem.gradeTerm} ${u.unitId}단원 개념한장`}
                                />
                              </td>

                              {/* 영: Unit-Level English Edition Status */}
                              <td className={`text-center py-[3px] border-l border-[#F1F5F9] ${dimClass}`}>
                                <StatusCheckBox
                                  checked={u.hasEnglishVersion}
                                  label={`${sem.gradeTerm} ${u.unitId}단원 영문판`}
                                />
                              </td>

                              {/* 방: Semester-Level Vacation Book Status (Merged Across Semester) */}
                              {idx === 0 && (
                                <td
                                  rowSpan={sem.units.length}
                                  className="text-center align-middle border-l border-[#CBD8EA] bg-[#F8FCFB]"
                                >
                                  <StatusCheckBox
                                    checked={sem.hasVacationBook}
                                    label={`${sem.label} 방학책`}
                                    accent="teal"
                                  />
                                </td>
                              )}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            </div>

            {/* Paper Footer */}
            <footer className="mt-2 pt-1.5 border-t border-[#D8E2F0] flex items-center justify-between text-[9.5px] text-[#64748B]">
              <span>
                전체 {stats.totalUnits}단원 중 {stats.builtUnits}단원 완료 ({Math.round((stats.builtUnits / stats.totalUnits) * 100)}%) · 개념한장 {stats.conceptCount} · 영문판 {stats.englishCount} · 방학책 {stats.vacationBookCount}/{stats.totalSemesters}
              </span>
              <span>© 해볼수학 (math.haebol.com)</span>
            </footer>
          </div>
        </ScaledA4Sheet>
      </div>

      {/* Expandable Full Step-by-Step Reference List (Screen-Only Below A4 Sheet) */}
      <section className="max-w-[844px] mx-auto bg-white border border-[#D0DCEB] rounded-[6px] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowStepDetails(prev => !prev)}
          className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#F8FAFD] transition-colors cursor-pointer"
        >
          <div>
            <span className="text-xs sm:text-[13px] font-extrabold text-[#132B4F]">
              제작 완료 {stats.builtUnits}개 단원 상세 차시 목록 ({stats.totalSteps}차시 전체 보기)
            </span>
            <span className="ml-2 text-[11px] text-[#64748B]">
              단원별 차시 제목 확인용
            </span>
          </div>
          {showStepDetails ? (
            <ChevronUp className="w-4 h-4 text-[#64748B] shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
          )}
        </button>

        {showStepDetails && (
          <div className="border-t border-[#E2EAF4] p-4 space-y-4">
            {semesters.map(sem => {
              const builtList = sem.units.filter(u => u.isBuilt);
              if (builtList.length === 0) return null;
              return (
                <div key={sem.gradeTerm} className="space-y-2">
                  <h3 className="text-xs font-black text-[#132B4F] border-b border-[#E2EAF4] pb-1">
                    {sem.label} ({sem.gradeTerm}) · {sem.builtCount}단원 {sem.totalSteps}차시
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {builtList.map(u => {
                      const st = STRAND_STYLES[u.strand];
                      return (
                        <div
                          key={`${u.gradeTerm}-${u.unitId}`}
                          className="border border-[#DCE6F4] rounded-[5px] p-2.5 bg-[#FAFBFD] space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => onJumpToUnit?.(u.gradeTerm, u.unitId)}
                              className="text-xs font-extrabold text-[#132B4F] hover:text-[#1D4ED8] hover:underline text-left cursor-pointer"
                            >
                              ✓ {u.unitId}. {u.title}
                            </button>
                            <span
                              className={`px-1.5 py-0.5 rounded-[3px] border text-[10px] font-bold ${st.bg} ${st.border} ${st.text}`}
                            >
                              {u.strand} · {u.stepCount}차시
                            </span>
                          </div>
                          <ol className="space-y-0.5 text-[11px] text-[#3E5573] pl-1">
                            {u.stepTitles.map((title, idx) => (
                              <li key={idx} className="truncate">
                                {formatCircledStepTitle(title, idx)}
                              </li>
                            ))}
                          </ol>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Expandable Vacation Bundle 12-Semester Detailed Lesson List (Screen-Only Below A4 Sheet) */}
      <section className="max-w-[844px] mx-auto bg-white border border-[#D0DCEB] rounded-[6px] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowVacationDetails(prev => !prev)}
          className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#F8FAFD] transition-colors cursor-pointer"
        >
          <div>
            <span className="text-xs sm:text-[13px] font-extrabold text-[#132B4F]">
              방학연산 {vacationSemesters.length}학기 단원 상세 차시 목록 ({totalVacationPagesAll}장 전체 보기)
            </span>
            <span className="ml-2 text-[11px] text-[#64748B]">
              2학기 6개 · 1학기 6개 방학연산 수록 차시 확인용
            </span>
          </div>
          {showVacationDetails ? (
            <ChevronUp className="w-4 h-4 text-[#64748B] shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
          )}
        </button>

        {showVacationDetails && (
          <div className="border-t border-[#E2EAF4] p-4 space-y-4">
            {/* Compact Term Filter (All 12 / 2nd Semester / 1st Semester) */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center p-0.5 rounded-[5px] bg-[#EEF4FB] border border-[#D0DCEB] gap-0.5">
                {(
                  [
                    { id: 'all', label: '전체 12학기' },
                    { id: '2', label: '2학기 (6개)' },
                    { id: '1', label: '1학기 (6개)' },
                  ] as const
                ).map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setVacationTermFilter(opt.id)}
                    className={`px-2.5 py-1 rounded-[4px] text-[11px] font-bold cursor-pointer transition-colors ${
                      vacationTermFilter === opt.id
                        ? 'bg-[#132B4F] text-white'
                        : 'text-[#3E5573] hover:bg-white/80'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-[#64748B]">
                규격 개편 완료 {vacationSemesters.filter(s => s.isPolished).length}/{vacationSemesters.length}학기
              </span>
            </div>

            {filteredVacationSemesters.map(sem => (
              <div key={`vac-${sem.gradeTerm}`} className="space-y-2">
                <div className="flex items-center justify-between gap-2 border-b border-[#E2EAF4] pb-1">
                  <h3 className="text-xs font-black text-[#132B4F]">
                    {sem.label} ({sem.gradeTerm}) · {sem.groupedUnits.length}단원 {sem.totalPages}장
                  </h3>
                  <span
                    className={`px-1.5 py-0.5 rounded-[3px] border text-[10px] font-bold ${
                      sem.isPolished
                        ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                        : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#64748B]'
                    }`}
                  >
                    {sem.isPolished ? '개편 완료' : '개편 전'}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {sem.groupedUnits.map(u => {
                    const st = STRAND_STYLES[u.strand];
                    return (
                      <div
                        key={`vac-${sem.gradeTerm}-${u.unitId}`}
                        className="border border-[#DCE6F4] rounded-[5px] p-2.5 bg-[#FAFBFD] space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onJumpToUnit?.(sem.gradeTerm, u.unitId)}
                            className="text-xs font-extrabold text-[#132B4F] hover:text-[#1D4ED8] hover:underline text-left cursor-pointer"
                          >
                            ✓ {u.unitId}. {u.unitName}
                          </button>
                          <span
                            className={`px-1.5 py-0.5 rounded-[3px] border text-[10px] font-bold shrink-0 ${st.bg} ${st.border} ${st.text}`}
                          >
                            {u.strand} · {u.pages.length}장
                          </span>
                        </div>
                        <ol className="space-y-0.5 text-[11px] text-[#3E5573] pl-1">
                          {u.pages.map(p => (
                            <li
                              key={p.stepId}
                              className="flex items-center gap-1.5 truncate"
                            >
                              <span className="text-[10px] font-bold text-[#64748B] tabular-nums shrink-0">
                                DAY {String(p.dayNo).padStart(2, '0')}
                              </span>
                              <span className="truncate">
                                {p.circleOrColon === ':' ? `: ${p.lessonTitle}` : `${p.circleOrColon} ${p.lessonTitle}`}
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
        </>
      )}
    </div>
  );
};
