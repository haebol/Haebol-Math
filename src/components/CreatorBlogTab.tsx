/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Copy,
  Check,
  Download,
  Image as ImageIcon,
  FileDown,
  Link2,
  BookOpen,
  Layers,
  Hash,
} from 'lucide-react';
import { GRADE_TERM_TABS, getUnitsForGrade, QuickUnitConfig } from '../services/unitCatalog';
import { getUnitConceptSheet } from '../services/conceptSheets';
import { WorksheetMode } from '../services/generator';
import { buildIntroBlogPost, buildUnitBlogPost, getGradeTermKorean } from '../services/blogContent';
import {
  BLOG_THUMBNAIL_THEMES,
  BlogThumbnailCard,
  BlogThumbnailThemeId,
  BlogThumbnailVariant,
  exportBlogThumbnailToPng,
} from './BlogThumbnailCard';

const INTRO_POST_URL_KEY = 'hb_blog_intro_url_v1';

function loadIntroPostUrl(): string {
  try {
    return localStorage.getItem(INTRO_POST_URL_KEY) || '';
  } catch {
    return '';
  }
}

export interface UnitPdfProgress {
  current: number;
  total: number;
  label: string;
}

interface CreatorBlogTabProps {
  defaultGradeTerm: string;
  defaultUnitId: number;
  onSelectUnit?: (gradeTerm: string, unitId: number) => void;
  onExportUnitPdf: (
    gradeTerm: string,
    unit: QuickUnitConfig,
    mode: WorksheetMode,
    includeAnswers: boolean
  ) => void;
  isExportingUnitPdf: boolean;
  unitPdfProgress: UnitPdfProgress | null;
}

export const CreatorBlogTab: React.FC<CreatorBlogTabProps> = ({
  defaultGradeTerm,
  defaultUnitId,
  onSelectUnit,
  onExportUnitPdf,
  isExportingUnitPdf,
  unitPdfProgress,
}) => {
  const [subMode, setSubMode] = useState<'intro' | 'unit'>('unit');
  const [selectedGradeTerm, setSelectedGradeTerm] = useState<string>(defaultGradeTerm);
  const [postVersion, setPostVersion] = useState<WorksheetMode>('cumulative');

  const gradeUnits = useMemo(
    () => getUnitsForGrade(selectedGradeTerm, postVersion),
    [selectedGradeTerm, postVersion]
  );
  const [selectedUnitId, setSelectedUnitId] = useState<number>(defaultUnitId);

  useEffect(() => {
    setSelectedGradeTerm(defaultGradeTerm);
    setSelectedUnitId(defaultUnitId);
  }, [defaultGradeTerm, defaultUnitId]);

  const activeUnit: QuickUnitConfig = useMemo(() => {
    return gradeUnits.find(u => u.id === selectedUnitId) || gradeUnits[0];
  }, [gradeUnits, selectedUnitId]);

  const activeConceptSheet = useMemo(
    () => getUnitConceptSheet(selectedGradeTerm, activeUnit.id),
    [selectedGradeTerm, activeUnit.id]
  );

  const [introPostUrl, setIntroPostUrl] = useState<string>(() => loadIntroPostUrl());
  const [selectedDeepLinkStep, setSelectedDeepLinkStep] = useState<string>('unit');
  const [copiedField, setCopiedField] = useState<'title' | 'body' | 'tags' | 'deeplink' | null>(null);
  const [isSavingImage, setIsSavingImage] = useState(false);
  const [selectedThemeId, setSelectedThemeId] = useState<BlogThumbnailThemeId>('sky');
  const [includeAnswersInPdf, setIncludeAnswersInPdf] = useState<boolean>(false);

  const exportThumbRef = useRef<HTMLDivElement>(null);

  const handleGradeChange = (nextGrade: string) => {
    setSelectedGradeTerm(nextGrade);
    setSelectedDeepLinkStep('unit');
    const units = getUnitsForGrade(nextGrade, postVersion);
    if (units[0]) {
      setSelectedUnitId(units[0].id);
      onSelectUnit?.(nextGrade, units[0].id);
    }
  };

  const handleUnitChange = (nextUnitId: number) => {
    setSelectedUnitId(nextUnitId);
    setSelectedDeepLinkStep('unit');
    onSelectUnit?.(selectedGradeTerm, nextUnitId);
  };

  const handleIntroUrlChange = (val: string) => {
    setIntroPostUrl(val);
    try {
      localStorage.setItem(INTRO_POST_URL_KEY, val);
    } catch {
      // Ignore storage quota errors
    }
  };

  const activePost = useMemo(() => {
    if (subMode === 'intro') {
      return buildIntroBlogPost();
    }
    return buildUnitBlogPost({
      gradeTerm: selectedGradeTerm,
      unit: activeUnit,
      mode: postVersion,
      introPostUrl,
    });
  }, [subMode, selectedGradeTerm, activeUnit, postVersion, introPostUrl]);

  const thumbnailVariant: BlogThumbnailVariant =
    subMode === 'intro'
      ? 'intro'
      : postVersion === 'cumulative'
      ? 'unit_cumulative'
      : 'unit_drill';

  const activeThemeId: BlogThumbnailThemeId = selectedThemeId;

  const directUnitUrl = useMemo(() => {
    const base = 'https://math.haebol.com/';
    const modeQuery = postVersion === 'drill' ? '&mode=drill' : '';
    const stepQuery =
      selectedDeepLinkStep === 'unit'
        ? ''
        : selectedDeepLinkStep === 'concept'
        ? '&step=concept'
        : `&step=${selectedDeepLinkStep}`;
    return `${base}?grade=${selectedGradeTerm}&unit=${activeUnit.id}${stepQuery}${modeQuery}`;
  }, [selectedGradeTerm, activeUnit.id, postVersion, selectedDeepLinkStep]);

  const handleCopy = async (text: string, field: 'title' | 'body' | 'tags' | 'deeplink') => {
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
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const handleDownloadThumbnail = async () => {
    if (isSavingImage) return;
    setIsSavingImage(true);
    try {
      const fileName =
        subMode === 'intro'
          ? '해볼수학_소개글_대표이미지.png'
          : `해볼수학_${selectedGradeTerm}_${activeUnit.shortName.replace(/[\s.]+/g, '_')}_${
              postVersion === 'cumulative' ? '누적연산' : '반복연산'
            }_대표이미지.png`;
      await exportBlogThumbnailToPng(
        {
          variant: thumbnailVariant,
          gradeTerm: selectedGradeTerm,
          unitShortName: activeUnit.shortName,
          stepCount: activeUnit.steps.length,
          themeId: activeThemeId,
        },
        fileName
      );
    } finally {
      setIsSavingImage(false);
    }
  };

  return (
    <div className="space-y-3 text-[#102340]">
      {/* Top 2-Mode Switcher */}
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-[4px] bg-[#E6EEF8] border border-[#C6D5E8]">
        <button
          type="button"
          onClick={() => setSubMode('intro')}
          className={`py-1.5 px-2.5 rounded-[3px] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            subMode === 'intro'
              ? 'bg-[#132B4F] text-white shadow-sm'
              : 'text-[#3E5573] hover:bg-white/70'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" />
          <span>1. 소개글</span>
        </button>
        <button
          type="button"
          onClick={() => setSubMode('unit')}
          className={`py-1.5 px-2.5 rounded-[3px] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            subMode === 'unit'
              ? 'bg-[#132B4F] text-white shadow-sm'
              : 'text-[#3E5573] hover:bg-white/70'
          }`}
        >
          <Layers className="w-3.5 h-3.5 shrink-0" />
          <span>2. 단원 공유글</span>
        </button>
      </div>

      {/* Wide 2-Column Content Grid on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(360px,460px)_1fr] gap-4 items-start">
      <div className="space-y-3">
      {/* Unit Controls */}
      {subMode === 'unit' && (
        <section className="p-3.5 rounded-[4px] bg-[#F4F7FC] border border-[#D0DCEB] space-y-2.5">
          {/* Grade + Unit Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-[#3E5573] mb-1">
                학년 · 학기
              </label>
              <select
                value={selectedGradeTerm}
                onChange={e => handleGradeChange(e.target.value)}
                className="w-full h-8.5 px-2.5 rounded-[3px] border border-[#B8C9DF] bg-white text-xs font-semibold text-[#102340] focus:border-[#132B4F] focus:outline-none"
              >
                {GRADE_TERM_TABS.map(tab => (
                  <option key={tab.id} value={tab.id}>
                    {tab.id} ({tab.top} {tab.sub})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#3E5573] mb-1">
                단원 ({activeUnit.steps.length}차시)
              </label>
              <select
                value={activeUnit.id}
                onChange={e => handleUnitChange(Number(e.target.value))}
                className="w-full h-8.5 px-2.5 rounded-[3px] border border-[#B8C9DF] bg-white text-xs font-semibold text-[#102340] focus:border-[#132B4F] focus:outline-none"
              >
                {gradeUnits.map(u => (
                  <option key={u.id} value={u.id}>
                    {u.shortName} ({u.steps.length}차시)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Version Toggle (기본값: 누적연산, 반복연산 전환 지원) */}
          <div className="grid grid-cols-2 border border-[#B8C9DF] rounded-[3px] overflow-hidden">
            <button
              type="button"
              onClick={() => setPostVersion('cumulative')}
              className={`py-1.5 text-xs cursor-pointer transition-colors ${
                postVersion === 'cumulative'
                  ? 'bg-[#132B4F] text-white font-bold'
                  : 'bg-white text-[#5A708D] font-medium hover:bg-[#F4F7FC]'
              }`}
            >
              누적연산
            </button>
            <button
              type="button"
              onClick={() => setPostVersion('drill')}
              className={`py-1.5 text-xs border-l border-[#B8C9DF] cursor-pointer transition-colors ${
                postVersion === 'drill'
                  ? 'bg-[#132B4F] text-white font-bold'
                  : 'bg-white text-[#5A708D] font-medium hover:bg-[#F4F7FC]'
              }`}
            >
              반복연산
            </button>
          </div>

          {/* Intro Link Input */}
          <div>
            <label className="flex items-center gap-1 text-[11px] font-bold text-[#3E5573] mb-1">
              <Link2 className="w-3 h-3 text-[#1E3F70]" />
              <span>1번 소개글 링크 (전체 자동 반영)</span>
            </label>
            <input
              type="url"
              value={introPostUrl}
              onChange={e => handleIntroUrlChange(e.target.value)}
              placeholder="https://blog.naver.com/..."
              className="w-full h-8 px-2.5 rounded-[3px] border border-[#B8C9DF] bg-white text-xs text-[#102340] placeholder:text-[#8CA0BA] focus:border-[#132B4F] focus:outline-none"
            />
          </div>

          {/* 1-Click Direct Deep-Link Copy for Blog Posts (단원 · 차시 · 개념 1장) */}
          <div className="pt-2 border-t border-[#D0DCEB] space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label className="flex items-center gap-1 text-[11px] font-bold text-[#3E5573]">
                <Link2 className="w-3 h-3 text-[#1E3F70]" />
                <span>블로그용 단원·차시 바로가기 링크</span>
              </label>
              <select
                value={selectedDeepLinkStep}
                onChange={e => setSelectedDeepLinkStep(e.target.value)}
                className="h-6.5 max-w-[170px] px-1.5 rounded-[3px] border border-[#B8C9DF] bg-white text-[11px] font-semibold text-[#132B4F] focus:border-[#132B4F] focus:outline-none"
              >
                <option value="unit">단원 전체 (1차시)</option>
                {activeConceptSheet && <option value="concept">개념 1장 바로가기</option>}
                {activeUnit.steps.map((s, idx) => (
                  <option key={s.id} value={String(idx + 1)}>
                    {idx + 1}차시 · {s.shortLabel || s.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                readOnly
                value={directUnitUrl}
                onFocus={e => e.currentTarget.select()}
                className="flex-1 min-w-0 h-8 px-2 rounded-[3px] border border-[#C6D5E8] bg-white text-[11px] font-mono text-[#132B4F]"
              />
              <button
                type="button"
                onClick={() => handleCopy(directUnitUrl, 'deeplink')}
                className={`h-8 px-2.5 rounded-[3px] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0 ${
                  copiedField === 'deeplink'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#132B4F] hover:bg-[#0E213D] text-white'
                }`}
              >
                {copiedField === 'deeplink' ? (
                  <>
                    <Check className="w-3 h-3" />
                    <span>복사됨</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>복사</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Full-Unit PDF Download Action */}
          <div className="pt-2 border-t border-[#D0DCEB] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-[#3E5573]">
                <strong className="text-[#132B4F]">
                  {getGradeTermKorean(selectedGradeTerm)} {activeUnit.shortName}
                </strong>{' '}
                ({activeUnit.steps.length}차시{includeAnswersInPdf ? '+정답' : ''}
                {activeConceptSheet ? '+개념1장' : ''})
              </div>
              <label className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#3E5573] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeAnswersInPdf}
                  onChange={e => setIncludeAnswersInPdf(e.target.checked)}
                  className="w-3.5 h-3.5 rounded border-[#9EB5D4] text-[#132B4F] cursor-pointer"
                />
                <span>통합 정답지 포함</span>
              </label>
            </div>
            <button
              type="button"
              disabled={isExportingUnitPdf}
              onClick={() =>
                onExportUnitPdf(selectedGradeTerm, activeUnit, postVersion, includeAnswersInPdf)
              }
              className="w-full h-9 px-3 rounded-[3px] border border-[#0E213D] bg-[#132B4F] hover:bg-[#0E213D] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-60"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>
                {isExportingUnitPdf && unitPdfProgress
                  ? `${unitPdfProgress.current}/${unitPdfProgress.total}장 생성 중`
                  : isExportingUnitPdf
                  ? 'PDF 준비 중...'
                  : includeAnswersInPdf
                  ? `전단원+정답${activeConceptSheet ? '+개념' : ''} PDF`
                  : `문제${activeConceptSheet ? '+개념1장' : ' 전단원'} PDF`}
              </span>
            </button>
          </div>
        </section>
      )}

      {/* Representative Thumbnail Preview & Download */}
      <section className="p-3 rounded-[4px] bg-white border border-[#D0DCEB] space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-[#1E3F70]" />
            <h3 className="text-xs font-bold text-[#102340]">
              대표이미지 (1080×1080)
            </h3>
          </div>
          <button
            type="button"
            disabled={isSavingImage}
            onClick={handleDownloadThumbnail}
            className="h-7.5 px-2.5 rounded-[3px] border border-[#0E213D] bg-[#132B4F] hover:bg-[#0E213D] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-50"
          >
            <Download className="w-3 h-3" />
            <span>{isSavingImage ? '저장 중...' : 'PNG 저장'}</span>
          </button>
        </div>

        {/* Pastel Color Theme Selector */}
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-[11px] font-bold text-[#3E5573]">테마</span>
          <div className="flex items-center gap-1.5">
            {(Object.keys(BLOG_THUMBNAIL_THEMES) as BlogThumbnailThemeId[]).map(tid => {
              const t = BLOG_THUMBNAIL_THEMES[tid];
              const isSelected = activeThemeId === tid;
              return (
                <button
                  key={tid}
                  type="button"
                  onClick={() => setSelectedThemeId(tid)}
                  className={`h-7 px-2 rounded-[4px] border text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-[#132B4F] bg-[#F4F7FC] text-[#102340] ring-1 ring-[#132B4F]'
                      : 'border-[#D0DCEB] bg-white text-[#5A708D] hover:bg-[#F8FAFD]'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                    style={{ backgroundColor: t.bg }}
                  />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp Scaled Preview */}
        <div className="flex justify-center py-2 bg-[#F4F7FC] rounded-[4px] border border-[#E1EAF5]">
          <div
            style={{ width: 270, height: 270, overflow: 'hidden', position: 'relative' }}
            className="rounded-[4px] shadow-sm"
          >
            <div
              style={{
                width: 540,
                height: 540,
                transform: 'scale(0.5)',
                transformOrigin: 'top left',
              }}
            >
              <BlogThumbnailCard
                variant={thumbnailVariant}
                gradeTerm={selectedGradeTerm}
                unitShortName={activeUnit.shortName}
                stepCount={activeUnit.steps.length}
                themeId={activeThemeId}
              />
            </div>
          </div>
        </div>
      </section>
      </div>

      {/* Blog Title + Body + Hashtags Copy Section (Right Wide Column) */}
      <section className="p-3.5 rounded-[4px] bg-white border border-[#D0DCEB] space-y-3 min-w-0">
        {/* Title */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-[#3E5573]">제목</span>
            <button
              type="button"
              onClick={() => handleCopy(activePost.title, 'title')}
              className="h-7 px-2.5 rounded-[3px] border border-[#B8C9DF] bg-[#F4F7FC] hover:bg-[#E6EEF8] text-[11px] font-bold text-[#132B4F] inline-flex items-center gap-1 cursor-pointer transition-colors"
            >
              {copiedField === 'title' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copiedField === 'title' ? '복사됨' : '복사'}</span>
            </button>
          </div>
          <div className="p-2.5 rounded-[3px] bg-[#F4F7FC] border border-[#D0DCEB] text-xs sm:text-[13px] font-bold text-[#102340] leading-snug select-all">
            {activePost.title}
          </div>
        </div>

        {/* Body */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-[#3E5573]">본문</span>
            <button
              type="button"
              onClick={() => handleCopy(activePost.body, 'body')}
              className="h-7 px-2.5 rounded-[3px] border border-[#0E213D] bg-[#132B4F] hover:bg-[#0E213D] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
            >
              {copiedField === 'body' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copiedField === 'body' ? '복사됨' : '전체 복사'}</span>
            </button>
          </div>
          <textarea
            readOnly
            value={activePost.body}
            rows={20}
            className="w-full p-3 rounded-[3px] border border-[#B8C9DF] bg-[#FCFDFE] text-xs sm:text-[13px] text-[#1D3250] leading-relaxed font-sans resize-y focus:outline-none focus:border-[#132B4F]"
          />
        </div>

        {/* Hashtags */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1 text-[11px] font-bold text-[#3E5573]">
              <Hash className="w-3 h-3 text-[#1E3F70]" />
              <span>태그</span>
            </span>
            <button
              type="button"
              onClick={() => handleCopy(activePost.hashtags, 'tags')}
              className="h-7 px-2.5 rounded-[3px] border border-[#B8C9DF] bg-[#F4F7FC] hover:bg-[#E6EEF8] text-[11px] font-bold text-[#132B4F] inline-flex items-center gap-1 cursor-pointer transition-colors"
            >
              {copiedField === 'tags' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copiedField === 'tags' ? '복사됨' : '복사'}</span>
            </button>
          </div>
          <div className="p-2.5 rounded-[3px] bg-[#F4F7FC] border border-[#D0DCEB] text-xs font-medium text-[#3E5573] leading-relaxed select-all">
            {activePost.hashtags}
          </div>
        </div>
      </section>
      </div>

      {/* Off-screen unscaled 540x540 Thumbnail Capture Target (exports crisp 1080x1080 PNG) */}
      <div
        aria-hidden="true"
        className="fixed -left-[99999px] top-0 pointer-events-none no-print"
      >
        <div ref={exportThumbRef}>
          <BlogThumbnailCard
            variant={thumbnailVariant}
            gradeTerm={selectedGradeTerm}
            unitShortName={activeUnit.shortName}
            stepCount={activeUnit.steps.length}
            themeId={activeThemeId}
          />
        </div>
      </div>
    </div>
  );
};
