/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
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
  RotateCcw,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  RefreshCw,
  CalendarRange,
  CheckCircle2,
  Circle,
  ExternalLink,
  SlidersHorizontal,
} from 'lucide-react';
import { GRADE_TERM_TABS, getUnitsForGrade, QuickUnitConfig } from '../services/unitCatalog';
import { CustomSelectDropdown } from './CustomSelectDropdown';
import { formatCircledStepTitle } from '../utils/stepLabel';
import {
  getUnitConceptSheet,
  getG2DrillSplitConceptSheet,
  UnitConceptSheetConfig,
} from '../services/conceptSheets';
import { WorksheetMode } from '../services/generator';
import {
  buildIntroBlogPost,
  buildUnitBlogPost,
  buildVacationBlogPost,
  getGradeTermKorean,
} from '../services/blogContent';
import {
  buildVacationCoverToc,
  getDefaultVacationStepIds,
  resolveVacationBundleItems,
} from '../services/vacationBundle';
import { isPublicVacationGradeOpen } from '../services/adminConfig';
import {
  convertBlogTextToNaverHtml,
  copyBlogWithRichFormat,
} from '../utils/blogClipboard';
import {
  BLOG_THUMBNAIL_THEMES,
  BlogThumbnailCard,
  BlogThumbnailThemeId,
  BlogThumbnailVariant,
  exportBlogThumbnailToPng,
  getDefaultThemeForVariant,
} from './BlogThumbnailCard';
import { VacationBlogPreviewExporter } from './VacationBlogPreviewExporter';

const INTRO_POST_URL_KEY = 'hb_blog_intro_url_v1';
const BLOG_WORKSPACE_STATE_KEY = 'hb_blog_workspace_v1';
const BLOG_DRAFTS_STORAGE_KEY = 'hb_blog_drafts_v1';
const BLOG_PUBLISHED_STORAGE_KEY = 'hb_blog_published_v1';

type BlogChapterMode = 'intro' | 'unit' | 'vacation';

interface BlogWorkspaceState {
  subMode: BlogChapterMode;
  selectedGradeTerm: string;
  selectedUnitId: number;
  postVersion: WorksheetMode;
  selectedDeepLinkStep: string;
  selectedThemeId: BlogThumbnailThemeId;
  includeAnswersInPdf: boolean;
}

interface BlogDraftEntry {
  title: string;
  body: string;
  hashtags: string;
}

type BlogDraftMap = Record<string, BlogDraftEntry>;
type BlogPublishedMap = Record<string, boolean>;

function loadIntroPostUrl(): string {
  try {
    return localStorage.getItem(INTRO_POST_URL_KEY) || '';
  } catch {
    return '';
  }
}

function loadWorkspaceState(
  fallbackGradeTerm: string,
  fallbackUnitId: number
): BlogWorkspaceState {
  const defaults: BlogWorkspaceState = {
    subMode: 'unit',
    selectedGradeTerm: fallbackGradeTerm,
    selectedUnitId: fallbackUnitId,
    postVersion: 'cumulative',
    selectedDeepLinkStep: 'unit',
    selectedThemeId: 'sky',
    includeAnswersInPdf: false,
  };
  try {
    const raw = localStorage.getItem(BLOG_WORKSPACE_STATE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<BlogWorkspaceState>;
    const validGrade = GRADE_TERM_TABS.some(t => t.id === parsed.selectedGradeTerm)
      ? (parsed.selectedGradeTerm as string)
      : fallbackGradeTerm;
    const validVersion: WorksheetMode =
      parsed.postVersion === 'drill' ? 'drill' : 'cumulative';
    const validSubMode: BlogChapterMode =
      parsed.subMode === 'intro' ||
      parsed.subMode === 'unit' ||
      parsed.subMode === 'vacation'
        ? parsed.subMode
        : 'unit';
    const validTheme: BlogThumbnailThemeId =
      parsed.selectedThemeId && parsed.selectedThemeId in BLOG_THUMBNAIL_THEMES
        ? parsed.selectedThemeId
        : 'sky';
    return {
      subMode: validSubMode,
      selectedGradeTerm: validGrade,
      selectedUnitId:
        typeof parsed.selectedUnitId === 'number' ? parsed.selectedUnitId : fallbackUnitId,
      postVersion: validVersion,
      selectedDeepLinkStep:
        typeof parsed.selectedDeepLinkStep === 'string'
          ? parsed.selectedDeepLinkStep
          : 'unit',
      selectedThemeId: validTheme,
      includeAnswersInPdf: Boolean(parsed.includeAnswersInPdf),
    };
  } catch {
    return defaults;
  }
}

function saveWorkspaceState(state: BlogWorkspaceState): void {
  try {
    localStorage.setItem(BLOG_WORKSPACE_STATE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function loadBlogDrafts(): BlogDraftMap {
  try {
    const raw = localStorage.getItem(BLOG_DRAFTS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as BlogDraftMap) : {};
  } catch {
    return {};
  }
}

function saveBlogDrafts(drafts: BlogDraftMap): void {
  try {
    localStorage.setItem(BLOG_DRAFTS_STORAGE_KEY, JSON.stringify(drafts));
  } catch {
    // Ignore storage quota errors
  }
}

function loadPublishedMap(): BlogPublishedMap {
  try {
    const raw = localStorage.getItem(BLOG_PUBLISHED_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as BlogPublishedMap) : {};
  } catch {
    return {};
  }
}

function savePublishedMap(map: BlogPublishedMap): void {
  try {
    localStorage.setItem(BLOG_PUBLISHED_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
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
  onExportUnitPdf: (
    gradeTerm: string,
    unit: QuickUnitConfig,
    mode: WorksheetMode,
    includeAnswers: boolean,
    bundleLabel?: string,
    customConceptSheet?: UnitConceptSheetConfig
  ) => void;
  isExportingUnitPdf: boolean;
  unitPdfProgress: UnitPdfProgress | null;
  onOpenVacationTab?: (gradeTerm: string) => void;
}

export const CreatorBlogTab: React.FC<CreatorBlogTabProps> = ({
  defaultGradeTerm,
  defaultUnitId,
  onExportUnitPdf,
  isExportingUnitPdf,
  unitPdfProgress,
  onOpenVacationTab,
}) => {
  const initialWorkspace = useMemo(
    () => loadWorkspaceState(defaultGradeTerm, defaultUnitId),
    // Only read saved workspace once on mount so learner-screen switches never overwrite it
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [subMode, setSubMode] = useState<BlogChapterMode>(initialWorkspace.subMode);
  const [selectedGradeTerm, setSelectedGradeTerm] = useState<string>(
    initialWorkspace.selectedGradeTerm
  );
  const [postVersion, setPostVersion] = useState<WorksheetMode>(initialWorkspace.postVersion);
  const [selectedUnitId, setSelectedUnitId] = useState<number>(initialWorkspace.selectedUnitId);
  const [selectedDeepLinkStep, setSelectedDeepLinkStep] = useState<string>(
    initialWorkspace.selectedDeepLinkStep
  );
  const [selectedThemeId, setSelectedThemeId] = useState<BlogThumbnailThemeId>(
    initialWorkspace.selectedThemeId
  );
  const [includeAnswersInPdf, setIncludeAnswersInPdf] = useState<boolean>(
    initialWorkspace.includeAnswersInPdf
  );

  const [introPostUrl, setIntroPostUrl] = useState<string>(() => loadIntroPostUrl());
  const [drafts, setDrafts] = useState<BlogDraftMap>(() => loadBlogDrafts());
  const [publishedMap, setPublishedMap] = useState<BlogPublishedMap>(() => loadPublishedMap());
  const [showIntroUrlHelp, setShowIntroUrlHelp] = useState<boolean>(false);
  const [mobileThumbOpen, setMobileThumbOpen] = useState<boolean>(false);
  const [thumbCustomizeOpen, setThumbCustomizeOpen] = useState<boolean>(false);
  const [customThumbTitle, setCustomThumbTitle] = useState<string>('');
  const [customThumbSub, setCustomThumbSub] = useState<string>('');
  const [copiedField, setCopiedField] = useState<
    'all' | 'title' | 'body' | 'tags' | 'deeplink' | null
  >(null);
  const [isSavingImage, setIsSavingImage] = useState(false);
  const [activePdfScope, setActivePdfScope] = useState<'all' | '2-5' | '6-9' | null>(null);

  const gradeUnits = useMemo(
    () => getUnitsForGrade(selectedGradeTerm, postVersion),
    [selectedGradeTerm, postVersion]
  );

  const activeUnit: QuickUnitConfig = useMemo(() => {
    return gradeUnits.find(u => u.id === selectedUnitId) || gradeUnits[0];
  }, [gradeUnits, selectedUnitId]);

  const activeConceptSheet = useMemo(
    () => getUnitConceptSheet(selectedGradeTerm, activeUnit.id),
    [selectedGradeTerm, activeUnit.id]
  );

  // Persist workspace selection state continuously
  useEffect(() => {
    saveWorkspaceState({
      subMode,
      selectedGradeTerm,
      selectedUnitId: activeUnit.id,
      postVersion,
      selectedDeepLinkStep,
      selectedThemeId,
      includeAnswersInPdf,
    });
  }, [
    subMode,
    selectedGradeTerm,
    activeUnit.id,
    postVersion,
    selectedDeepLinkStep,
    selectedThemeId,
    includeAnswersInPdf,
  ]);

  useEffect(() => {
    if (!isExportingUnitPdf) {
      setActivePdfScope(null);
    }
  }, [isExportingUnitPdf]);

  const g2DrillBundles = useMemo(() => {
    if (selectedGradeTerm !== '2-2' || activeUnit.id !== 2 || postVersion !== 'drill') {
      return null;
    }
    const steps2to5 = activeUnit.steps.filter(s => /^g2_s1_[2-5]_/.test(s.id));
    const steps6to9 = activeUnit.steps.filter(s => /^g2_s1_[6-9]_/.test(s.id));
    if (steps2to5.length === 0 || steps6to9.length === 0) return null;
    return {
      low: { ...activeUnit, steps: steps2to5 },
      high: { ...activeUnit, steps: steps6to9 },
    };
  }, [selectedGradeTerm, activeUnit, postVersion]);

  const vacationMeta = useMemo(() => {
    const defaultIds = getDefaultVacationStepIds(selectedGradeTerm);
    const items = resolveVacationBundleItems(selectedGradeTerm, defaultIds);
    const tocGroups = buildVacationCoverToc(items);
    return { items, tocGroups, sheetCount: items.length };
  }, [selectedGradeTerm]);

  const handleChapterChange = (nextMode: BlogChapterMode) => {
    setSubMode(nextMode);
    setCustomThumbTitle('');
    setCustomThumbSub('');
    const nextVariant: BlogThumbnailVariant =
      nextMode === 'intro'
        ? 'intro'
        : nextMode === 'vacation'
        ? 'vacation'
        : postVersion === 'cumulative'
        ? 'unit_cumulative'
        : 'unit_drill';
    setSelectedThemeId(getDefaultThemeForVariant(nextVariant));
  };

  const handleGradeChange = (nextGrade: string) => {
    setSelectedGradeTerm(nextGrade);
    setSelectedDeepLinkStep('unit');
    setCustomThumbTitle('');
    setCustomThumbSub('');
    const units = getUnitsForGrade(nextGrade, postVersion);
    if (units[0]) {
      setSelectedUnitId(units[0].id);
    }
  };

  const handleUnitChange = (nextUnitId: number) => {
    setSelectedUnitId(nextUnitId);
    setSelectedDeepLinkStep('unit');
    setCustomThumbTitle('');
    setCustomThumbSub('');
  };

  const handleSyncFromLearner = () => {
    setSubMode('unit');
    setSelectedGradeTerm(defaultGradeTerm);
    setSelectedUnitId(defaultUnitId);
    setSelectedDeepLinkStep('unit');
    setCustomThumbTitle('');
    setCustomThumbSub('');
  };

  const handleIntroUrlChange = (val: string) => {
    setIntroPostUrl(val);
    try {
      localStorage.setItem(INTRO_POST_URL_KEY, val);
    } catch {
      // Ignore storage quota errors
    }
  };

  const generatedPost = useMemo(() => {
    if (subMode === 'intro') {
      return buildIntroBlogPost();
    }
    if (subMode === 'vacation') {
      return buildVacationBlogPost({
        gradeTerm: selectedGradeTerm,
        introPostUrl,
      });
    }
    return buildUnitBlogPost({
      gradeTerm: selectedGradeTerm,
      unit: activeUnit,
      mode: postVersion,
      introPostUrl,
    });
  }, [subMode, selectedGradeTerm, activeUnit, postVersion, introPostUrl]);

  const draftKey =
    subMode === 'intro'
      ? 'intro'
      : subMode === 'vacation'
      ? `vacation:${selectedGradeTerm}`
      : `unit:${selectedGradeTerm}:${activeUnit.id}:${postVersion}`;

  const savedDraft = drafts[draftKey];
  const isDraftCustomized = Boolean(savedDraft);
  const isCurrentPublished = Boolean(publishedMap[draftKey]);
  const totalPublishedCount = useMemo(
    () => Object.values(publishedMap).filter(Boolean).length,
    [publishedMap]
  );

  const togglePublishedStatus = () => {
    setPublishedMap(prev => {
      const next = { ...prev };
      if (next[draftKey]) {
        delete next[draftKey];
      } else {
        next[draftKey] = true;
      }
      savePublishedMap(next);
      return next;
    });
  };

  const currentTitle = savedDraft ? savedDraft.title : generatedPost.title;
  const currentBody = savedDraft ? savedDraft.body : generatedPost.body;
  const currentHashtags = savedDraft ? savedDraft.hashtags : generatedPost.hashtags;

  const bodyCharCount = currentBody.replace(/\s+/g, '').length;
  const tagCount = currentHashtags
    .split(/\s+/)
    .map(t => t.trim())
    .filter(t => t.startsWith('#') && t.length > 1).length;

  const updateDraftField = (field: keyof BlogDraftEntry, value: string) => {
    setDrafts(prev => {
      const base: BlogDraftEntry = prev[draftKey] || {
        title: generatedPost.title,
        body: generatedPost.body,
        hashtags: generatedPost.hashtags,
      };
      const next: BlogDraftMap = {
        ...prev,
        [draftKey]: {
          ...base,
          [field]: value,
        },
      };
      saveBlogDrafts(next);
      return next;
    });
  };

  const handleResetDraft = () => {
    setDrafts(prev => {
      const next = { ...prev };
      delete next[draftKey];
      saveBlogDrafts(next);
      return next;
    });
  };

  const thumbnailVariant: BlogThumbnailVariant =
    subMode === 'intro'
      ? 'intro'
      : subMode === 'vacation'
      ? 'vacation'
      : postVersion === 'cumulative'
      ? 'unit_cumulative'
      : 'unit_drill';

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

  const directVacationUrl = `https://math.haebol.com/?grade=${selectedGradeTerm}&mode=vacation`;
  const isVacationPublicOpen = isPublicVacationGradeOpen(selectedGradeTerm);

  const handleCopy = async (
    text: string,
    field: 'all' | 'title' | 'body' | 'tags' | 'deeplink',
    richHtml?: string
  ) => {
    if (richHtml) {
      await copyBlogWithRichFormat(text, richHtml);
    } else {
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
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleDownloadThumbnail = async () => {
    if (isSavingImage) return;
    setIsSavingImage(true);
    try {
      const fileName =
        subMode === 'intro'
          ? '해볼수학_소개글_대표이미지.png'
          : subMode === 'vacation'
          ? `해볼수학_${selectedGradeTerm}_방학연산묶음_대표이미지.png`
          : `해볼수학_${selectedGradeTerm}_${activeUnit.shortName.replace(/[\s.]+/g, '_')}_${
              postVersion === 'cumulative' ? '누적연산' : '반복연산'
            }_대표이미지.png`;
      await exportBlogThumbnailToPng(
        {
          variant: thumbnailVariant,
          gradeTerm: selectedGradeTerm,
          unitShortName: activeUnit.shortName,
          stepCount: activeUnit.steps.length,
          vacationSheetCount: vacationMeta.sheetCount,
          customMainTitle: customThumbTitle,
          customSubText: customThumbSub,
          themeId: selectedThemeId,
        },
        fileName
      );
    } finally {
      setIsSavingImage(false);
    }
  };

  const isDifferentFromLearner =
    subMode === 'unit' &&
    (selectedGradeTerm !== defaultGradeTerm || activeUnit.id !== defaultUnitId);

  const currentChapterSummaryLabel =
    subMode === 'intro'
      ? '서비스 소개글 초안'
      : subMode === 'vacation'
      ? `${getGradeTermKorean(selectedGradeTerm)} 방학연산 묶음 (${vacationMeta.sheetCount}장)`
      : `${getGradeTermKorean(selectedGradeTerm)} ${activeUnit.shortName} (${
          postVersion === 'drill' ? '반복연산' : '누적연산'
        })`;

  return (
    <div className="space-y-4 text-[#102340]">
      {/* Top 3-Chapter Segmented Switcher + Published Progress */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="grid grid-cols-3 gap-1 p-1 rounded-[6px] bg-[#E6EEF8] border border-[#C6D5E8] w-full lg:w-auto">
          <button
            type="button"
            onClick={() => handleChapterChange('intro')}
            className={`h-9 px-3 rounded-[4px] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              subMode === 'intro'
                ? 'bg-[#132B4F] text-white shadow-xs'
                : 'text-[#3E5573] hover:bg-white/70'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>1. 소개글</span>
          </button>
          <button
            type="button"
            onClick={() => handleChapterChange('unit')}
            className={`h-9 px-3 rounded-[4px] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              subMode === 'unit'
                ? 'bg-[#132B4F] text-white shadow-xs'
                : 'text-[#3E5573] hover:bg-white/70'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span>2. 단원 공유글</span>
          </button>
          <button
            type="button"
            onClick={() => handleChapterChange('vacation')}
            className={`h-9 px-3 rounded-[4px] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              subMode === 'vacation'
                ? 'bg-[#132B4F] text-white shadow-xs'
                : 'text-[#3E5573] hover:bg-white/70'
            }`}
          >
            <CalendarRange className="w-3.5 h-3.5 shrink-0" />
            <span>3. 방학연산 묶음</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="h-9 px-3 rounded-[5px] border border-[#D0DCEB] bg-white text-xs font-bold text-[#3E5573] inline-flex items-center gap-1.5 tabular-nums whitespace-nowrap">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>발행 완료 {totalPublishedCount}편</span>
          </div>

          {isDifferentFromLearner && (
            <button
              type="button"
              onClick={handleSyncFromLearner}
              className="h-9 px-3 rounded-[5px] border border-[#B8C9DF] bg-white hover:bg-[#F4F7FC] text-xs font-semibold text-[#132B4F] inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>학습자 화면 단원 ({defaultGradeTerm})</span>
            </button>
          )}
        </div>
      </div>

      {/* Responsive 2-Column Workspace on Desktop, Clean Stacked Flow on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] xl:grid-cols-[430px_1fr] gap-4 items-start">
        {/* LEFT RAIL: Unit Controls + PDF Export + Thumbnail */}
        <div className="space-y-4">
          {subMode === 'unit' && (
            <section className="p-4 rounded-[6px] bg-white border border-[#D0DCEB] space-y-3.5">
              {/* Grade + Unit Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-[#3E5573] mb-1">
                    학년 · 학기
                  </label>
                  <CustomSelectDropdown
                    value={selectedGradeTerm}
                    onChange={val => handleGradeChange(val)}
                    ariaLabel="학년 · 학기 선택"
                    options={GRADE_TERM_TABS.map(tab => ({
                      value: tab.id,
                      label: `${tab.id} (${tab.top} ${tab.sub})`,
                    }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3E5573] mb-1 tabular-nums">
                    단원 ({activeUnit.steps.length}차시)
                  </label>
                  <CustomSelectDropdown
                    value={String(activeUnit.id)}
                    onChange={val => handleUnitChange(Number(val))}
                    ariaLabel="단원 선택"
                    options={gradeUnits.map(u => ({
                      value: String(u.id),
                      label: u.shortName,
                      meta: `${u.steps.length}차시`,
                    }))}
                  />
                </div>
              </div>

              {/* Mode Toggle */}
              <div className="grid grid-cols-2 border border-[#B8C9DF] rounded-[5px] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setPostVersion('cumulative')}
                  className={`h-10 text-xs cursor-pointer transition-colors ${
                    postVersion === 'cumulative'
                      ? 'bg-[#132B4F] text-white font-bold'
                      : 'bg-white text-[#5A708D] font-semibold hover:bg-[#F4F7FC]'
                  }`}
                >
                  누적연산
                </button>
                <button
                  type="button"
                  onClick={() => setPostVersion('drill')}
                  className={`h-10 text-xs border-l border-[#B8C9DF] cursor-pointer transition-colors ${
                    postVersion === 'drill'
                      ? 'bg-[#132B4F] text-white font-bold'
                      : 'bg-white text-[#5A708D] font-semibold hover:bg-[#F4F7FC]'
                  }`}
                >
                  반복연산
                </button>
              </div>

              {/* Full-Unit PDF Download Action (Primary workflow placed prominently!) */}
              <div className="pt-3 border-t border-[#E2EAF4] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs text-[#3E5573] tabular-nums">
                    <strong className="text-[#132B4F]">
                      {getGradeTermKorean(selectedGradeTerm)} {activeUnit.shortName}
                    </strong>{' '}
                    · {activeUnit.steps.length}차시
                    {includeAnswersInPdf ? ' + 정답' : ''}
                    {activeConceptSheet ? ' + 개념1장' : ''}
                  </div>
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3E5573] cursor-pointer select-none min-h-[28px]">
                    <input
                      type="checkbox"
                      checked={includeAnswersInPdf}
                      onChange={e => setIncludeAnswersInPdf(e.target.checked)}
                      className="w-4 h-4 rounded border-[#9EB5D4] text-[#132B4F] cursor-pointer"
                    />
                    <span>통합 정답지 포함</span>
                  </label>
                </div>

                <button
                  type="button"
                  disabled={isExportingUnitPdf}
                  onClick={() => {
                    setActivePdfScope('all');
                    onExportUnitPdf(selectedGradeTerm, activeUnit, postVersion, includeAnswersInPdf);
                  }}
                  className="w-full h-11 px-4 rounded-[5px] bg-[#132B4F] hover:bg-[#0E213D] text-white text-xs sm:text-[13px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-60 whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4 shrink-0" />
                  <span>
                    {isExportingUnitPdf && activePdfScope === 'all' && unitPdfProgress
                      ? `${unitPdfProgress.current}/${unitPdfProgress.total}장 생성 중`
                      : isExportingUnitPdf && activePdfScope === 'all'
                      ? 'PDF 준비 중...'
                      : includeAnswersInPdf
                      ? `전단원+정답${activeConceptSheet ? '+개념1장' : ''} PDF`
                      : `문제${activeConceptSheet ? '+개념1장' : ' 전단원'} PDF`}
                  </span>
                </button>

                {/* 구구단 반복연산 한정: 2~5단 / 6~9단 분할 묶음 PDF 2종 */}
                {g2DrillBundles && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={isExportingUnitPdf}
                      onClick={() => {
                        setActivePdfScope('2-5');
                        onExportUnitPdf(
                          selectedGradeTerm,
                          g2DrillBundles.low,
                          postVersion,
                          includeAnswersInPdf,
                          '2~5단',
                          getG2DrillSplitConceptSheet('2-5')
                        );
                      }}
                      className="h-10 px-2.5 rounded-[5px] border border-[#132B4F] bg-white hover:bg-[#EDF3FB] text-[#132B4F] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors disabled:opacity-60 whitespace-nowrap"
                    >
                      <FileDown className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        {isExportingUnitPdf && activePdfScope === '2-5' && unitPdfProgress
                          ? `${unitPdfProgress.current}/${unitPdfProgress.total}장`
                          : isExportingUnitPdf && activePdfScope === '2-5'
                          ? '생성 중...'
                          : `2~5단 (${g2DrillBundles.low.steps.length}차시)`}
                      </span>
                    </button>
                    <button
                      type="button"
                      disabled={isExportingUnitPdf}
                      onClick={() => {
                        setActivePdfScope('6-9');
                        onExportUnitPdf(
                          selectedGradeTerm,
                          g2DrillBundles.high,
                          postVersion,
                          includeAnswersInPdf,
                          '6~9단',
                          getG2DrillSplitConceptSheet('6-9')
                        );
                      }}
                      className="h-10 px-2.5 rounded-[5px] border border-[#132B4F] bg-white hover:bg-[#EDF3FB] text-[#132B4F] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors disabled:opacity-60 whitespace-nowrap"
                    >
                      <FileDown className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        {isExportingUnitPdf && activePdfScope === '6-9' && unitPdfProgress
                          ? `${unitPdfProgress.current}/${unitPdfProgress.total}장`
                          : isExportingUnitPdf && activePdfScope === '6-9'
                          ? '생성 중...'
                          : `6~9단 (${g2DrillBundles.high.steps.length}차시)`}
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {/* 1-Click Direct Deep-Link Copy */}
              <div className="pt-3 border-t border-[#E2EAF4] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="flex items-center gap-1 text-xs font-bold text-[#3E5573] whitespace-nowrap">
                    <Link2 className="w-3.5 h-3.5 text-[#1E3F70]" />
                    <span>바로가기 링크</span>
                  </label>
                  <CustomSelectDropdown
                    value={selectedDeepLinkStep}
                    onChange={val => setSelectedDeepLinkStep(val)}
                    ariaLabel="바로가기 링크 대상 선택"
                    className="w-[195px] max-w-[60%]"
                    triggerClassName="h-8 px-2 text-xs font-semibold text-[#132B4F]"
                    menuClassName="min-w-[230px]"
                    align="right"
                    options={[
                      { value: 'unit', label: '단원 전체 (①)' },
                      ...(activeConceptSheet
                        ? [{ value: 'concept', label: '개념 1장 바로가기' }]
                        : []),
                      ...activeUnit.steps.map((s, idx) => ({
                        value: String(idx + 1),
                        label: formatCircledStepTitle(s.shortLabel || s.title, idx),
                      })),
                    ]}
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    readOnly
                    value={directUnitUrl}
                    onFocus={e => e.currentTarget.select()}
                    className="flex-1 min-w-0 h-9 px-2.5 rounded-[4px] border border-[#C6D5E8] bg-[#F8FAFD] text-xs font-mono text-[#132B4F]"
                  />
                  <button
                    type="button"
                    onClick={() => handleCopy(directUnitUrl, 'deeplink')}
                    className={`h-9 px-3 rounded-[4px] text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0 whitespace-nowrap ${
                      copiedField === 'deeplink'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#132B4F] hover:bg-[#0E213D] text-white'
                    }`}
                  >
                    {copiedField === 'deeplink' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>복사됨</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>복사</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Intro Link Input with compact collapsible help */}
              <div className="pt-3 border-t border-[#E2EAF4] space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="flex items-center gap-1 text-xs font-bold text-[#3E5573]">
                    <Link2 className="w-3.5 h-3.5 text-[#1E3F70]" />
                    <span>1번 소개글 링크 (자동반영)</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowIntroUrlHelp(prev => !prev)}
                    className="text-[11px] font-semibold text-[#5A708D] hover:text-[#132B4F] inline-flex items-center gap-0.5 cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>안내</span>
                  </button>
                </div>
                {showIntroUrlHelp && (
                  <p className="text-[11.5px] text-[#475569] bg-[#F4F7FC] border border-[#DCE6F3] rounded-[4px] p-2.5 leading-relaxed">
                    블로그에 작성한 해볼수학 서비스 소개글 주소를 넣어두면 모든 단원 공유글 하단에
                    소개글 링크가 자동으로 삽입됩니다.
                  </p>
                )}
                <input
                  type="url"
                  value={introPostUrl}
                  onChange={e => handleIntroUrlChange(e.target.value)}
                  placeholder="https://blog.naver.com/..."
                  className="w-full h-9 px-2.5 rounded-[4px] border border-[#B8C9DF] bg-white text-xs text-[#102340] placeholder:text-[#8CA0BA] focus:border-[#132B4F] focus:outline-none"
                />
              </div>
            </section>
          )}

          {subMode === 'vacation' && (
            <section className="p-4 rounded-[6px] bg-white border border-[#D0DCEB] space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#3E5573] mb-1">
                  학년 · 학기 (전 12학기)
                </label>
                <CustomSelectDropdown
                  value={selectedGradeTerm}
                  onChange={val => handleGradeChange(val)}
                  ariaLabel="방학 학년 · 학기 선택"
                  options={GRADE_TERM_TABS.map(tab => ({
                    value: tab.id,
                    label: `${tab.id} (${tab.top} ${tab.sub})`,
                  }))}
                />
              </div>

              <div className="space-y-3">
                <div className="p-3 rounded-[5px] bg-[#F8FAFD] border border-[#DCE6F3] space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-extrabold text-[#132B4F]">
                      {getGradeTermKorean(selectedGradeTerm)} 방학연산 묶음
                    </span>
                    <span className="font-bold text-[#1D4ED8] tabular-nums">
                      표지 + {vacationMeta.sheetCount}장 + 1장 정답지
                    </span>
                  </div>
                  <ul className="space-y-1 text-[11.5px] text-[#3E5573] leading-snug">
                    {vacationMeta.tocGroups.map(group => (
                      <li key={`${group.unitShortName}-${group.startPage}`} className="truncate">
                        • {group.unitShortName} (
                        {group.startPage === group.endPage
                          ? `${group.startPage}쪽`
                          : `${group.startPage}~${group.endPage}쪽`}
                        )
                      </li>
                    ))}
                  </ul>
                  {onOpenVacationTab && (
                    <button
                      type="button"
                      onClick={() => onOpenVacationTab(selectedGradeTerm)}
                      className="w-full h-10 px-3 rounded-[5px] bg-[#132B4F] hover:bg-[#0E213D] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      <span>방학용 묶음 탭에서 PDF 저장 ({selectedGradeTerm})</span>
                    </button>
                  )}
                </div>

                {/* 1-Click Direct Vacation Deep-Link Copy */}
                <div className="pt-2.5 border-t border-[#E2EAF4] space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1 text-xs font-bold text-[#3E5573]">
                      <Link2 className="w-3.5 h-3.5 text-[#1E3F70]" />
                      <span>방학연산 바로가기 링크</span>
                    </span>
                    <span
                      className={`text-[11px] font-bold ${
                        isVacationPublicOpen ? 'text-emerald-700' : 'text-[#64748B]'
                      }`}
                    >
                      {isVacationPublicOpen ? '홈페이지 공개 중' : '공개 전 (관리자 전용)'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      readOnly
                      value={directVacationUrl}
                      onFocus={e => e.currentTarget.select()}
                      className="flex-1 min-w-0 h-9 px-2.5 rounded-[4px] border border-[#C6D5E8] bg-[#F8FAFD] text-xs font-mono text-[#132B4F]"
                    />
                    <button
                      type="button"
                      onClick={() => handleCopy(directVacationUrl, 'deeplink')}
                      className={`h-9 px-3 rounded-[4px] text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0 whitespace-nowrap ${
                        copiedField === 'deeplink'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#132B4F] hover:bg-[#0E213D] text-white'
                      }`}
                    >
                      {copiedField === 'deeplink' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>복사됨</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>복사</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Shared Intro Link Input */}
              <div className="pt-3 border-t border-[#E2EAF4] space-y-1.5">
                <label className="flex items-center gap-1 text-xs font-bold text-[#3E5573]">
                  <Link2 className="w-3.5 h-3.5 text-[#1E3F70]" />
                  <span>1번 소개글 링크 (본문 자동반영)</span>
                </label>
                <input
                  type="url"
                  value={introPostUrl}
                  onChange={e => handleIntroUrlChange(e.target.value)}
                  placeholder="https://blog.naver.com/..."
                  className="w-full h-9 px-2.5 rounded-[4px] border border-[#B8C9DF] bg-white text-xs text-[#102340] placeholder:text-[#8CA0BA] focus:border-[#132B4F] focus:outline-none"
                />
              </div>
            </section>
          )}

          {/* Representative Thumbnail Section (Compact foldable preview on mobile, always open on desktop) */}
          <section className="p-4 rounded-[6px] bg-white border border-[#D0DCEB] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setMobileThumbOpen(prev => !prev)}
                className="flex items-center gap-1.5 text-left lg:pointer-events-none cursor-pointer"
              >
                <ImageIcon className="w-4 h-4 text-[#1E3F70] shrink-0" />
                <span className="text-xs sm:text-[13px] font-bold text-[#102340] whitespace-nowrap">
                  대표이미지 (1080×1080)
                </span>
                <span className="lg:hidden text-[#64748B]">
                  {mobileThumbOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </span>
              </button>
              <button
                type="button"
                disabled={isSavingImage}
                onClick={handleDownloadThumbnail}
                className="h-9 px-3 rounded-[4px] bg-[#132B4F] hover:bg-[#0E213D] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isSavingImage ? '저장 중...' : 'PNG 저장'}</span>
              </button>
            </div>

            <div className={`${mobileThumbOpen ? 'block' : 'hidden'} lg:block space-y-3`}>
              {/* Pastel Color Theme Selector */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#5A708D]">테마</span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {(Object.keys(BLOG_THUMBNAIL_THEMES) as BlogThumbnailThemeId[]).map(tid => {
                    const t = BLOG_THUMBNAIL_THEMES[tid];
                    const isSelected = selectedThemeId === tid;
                    return (
                      <button
                        key={tid}
                        type="button"
                        onClick={() => setSelectedThemeId(tid)}
                        className={`h-8 px-2.5 rounded-[4px] border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                          isSelected
                            ? 'border-[#132B4F] bg-[#EDF3FB] text-[#102340] font-bold'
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

              {/* Optional Custom Thumbnail Text Override */}
              <div className="border-t border-[#E6EEF8] pt-2.5">
                <button
                  type="button"
                  onClick={() => setThumbCustomizeOpen(prev => !prev)}
                  className="w-full flex items-center justify-between text-xs font-semibold text-[#3E5573] hover:text-[#132B4F] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>대표이미지 문구 직접 수정 (선택)</span>
                  </span>
                  {thumbCustomizeOpen ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
                {thumbCustomizeOpen && (
                  <div className="mt-2 space-y-2">
                    <input
                      type="text"
                      value={customThumbTitle}
                      onChange={e => setCustomThumbTitle(e.target.value)}
                      placeholder="중앙 큰 제목 직접 입력 (비우면 자동)"
                      className="w-full h-8.5 px-2.5 rounded-[4px] border border-[#B8C9DF] bg-[#FCFDFE] text-xs text-[#102340] focus:border-[#132B4F] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={customThumbSub}
                      onChange={e => setCustomThumbSub(e.target.value)}
                      placeholder="하단 보조 문구 직접 입력 (비우면 자동)"
                      className="w-full h-8.5 px-2.5 rounded-[4px] border border-[#B8C9DF] bg-[#FCFDFE] text-xs text-[#102340] focus:border-[#132B4F] focus:outline-none"
                    />
                    {(customThumbTitle || customThumbSub) && (
                      <button
                        type="button"
                        onClick={() => {
                          setCustomThumbTitle('');
                          setCustomThumbSub('');
                        }}
                        className="text-[11px] font-bold text-[#1D4ED8] hover:underline cursor-pointer"
                      >
                        자동 문구로 되돌리기
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Crisp Scaled Preview */}
              <div className="flex justify-center py-2.5 bg-[#F4F7FC] rounded-[5px] border border-[#E1EAF5]">
                <div
                  style={{ width: 250, height: 250, overflow: 'hidden', position: 'relative' }}
                  className="rounded-[4px] shadow-xs"
                >
                  <div
                    style={{
                      width: 540,
                      height: 540,
                      transform: 'scale(0.463)',
                      transformOrigin: 'top left',
                    }}
                  >
                    <BlogThumbnailCard
                      variant={thumbnailVariant}
                      gradeTerm={selectedGradeTerm}
                      unitShortName={activeUnit.shortName}
                      stepCount={activeUnit.steps.length}
                      vacationSheetCount={vacationMeta.sheetCount}
                      customMainTitle={customThumbTitle}
                      customSubText={customThumbSub}
                      themeId={selectedThemeId}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {subMode === 'vacation' && (
            <VacationBlogPreviewExporter gradeTerm={selectedGradeTerm} />
          )}
        </div>

        {/* RIGHT WORKSPACE: Editable Auto-Saving Blog Post Editor */}
        <section className="p-4 sm:p-5 rounded-[6px] bg-white border border-[#D0DCEB] space-y-4 min-w-0">
          {/* Draft Status Header + Published Toggle + SEO Counter + 1-Click Copy All */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2EAF4]">
            <div className="space-y-0.5 min-w-0">
              <div className="text-xs text-[#5A708D] flex flex-wrap items-center gap-1.5">
                <span className="font-bold text-[#102340]">{currentChapterSummaryLabel}</span>
                <span className="text-[#CBD5E1]">·</span>
                <span>{isDraftCustomized ? '수정본 자동 저장됨' : '직접 수정 가능'}</span>
              </div>
              <div className="text-[11px] font-semibold text-[#64748B] tabular-nums">
                본문 공백 제외 {bodyCharCount.toLocaleString()}자 · 해시태그 {tagCount}개
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={togglePublishedStatus}
                className={`h-8.5 px-2.5 rounded-[4px] border text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                  isCurrentPublished
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                    : 'border-[#CBD8EA] bg-white hover:bg-[#F4F7FC] text-[#3E5573]'
                }`}
              >
                {isCurrentPublished ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Circle className="w-3.5 h-3.5 text-[#94A3B8]" />
                )}
                <span>{isCurrentPublished ? '발행 완료' : '발행 체크'}</span>
              </button>
              {isDraftCustomized && (
                <button
                  type="button"
                  onClick={handleResetDraft}
                  className="h-8.5 px-2.5 rounded-[4px] border border-[#CBD8EA] bg-white hover:bg-[#F4F7FC] text-xs font-semibold text-[#3E5573] inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>기본 양식 복원</span>
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    `${currentTitle.trim()}\n\n${currentBody.trim()}\n\n${currentHashtags.trim()}`,
                    'all',
                    convertBlogTextToNaverHtml(currentBody, {
                      title: currentTitle,
                      hashtags: currentHashtags,
                    })
                  )
                }
                className={`h-8.5 px-3 rounded-[4px] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                  copiedField === 'all'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#132B4F] hover:bg-[#0E213D] text-white'
                }`}
              >
                {copiedField === 'all' ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedField === 'all' ? '서식 포함 복사됨' : '제목·본문·태그 서식 복사'}</span>
              </button>
            </div>
          </div>

          {/* Editable Title */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="blog-draft-title" className="text-xs font-bold text-[#3E5573]">
                제목
              </label>
              <button
                type="button"
                onClick={() => handleCopy(currentTitle, 'title')}
                className={`h-8 px-3 rounded-[4px] border text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                  copiedField === 'title'
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-[#B8C9DF] bg-[#F4F7FC] hover:bg-[#E6EEF8] text-[#132B4F]'
                }`}
              >
                {copiedField === 'title' ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedField === 'title' ? '복사됨' : '복사'}</span>
              </button>
            </div>
            <input
              id="blog-draft-title"
              type="text"
              value={currentTitle}
              onChange={e => updateDraftField('title', e.target.value)}
              className="w-full h-10 px-3 rounded-[5px] bg-[#FCFDFE] border border-[#B8C9DF] focus:border-[#132B4F] focus:outline-none text-[13px] sm:text-sm font-bold text-[#102340]"
            />
          </div>

          {/* Editable Body */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="blog-draft-body" className="text-xs font-bold text-[#3E5573]">
                본문
              </label>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    currentBody,
                    'body',
                    convertBlogTextToNaverHtml(currentBody)
                  )
                }
                className={`h-8 px-3 rounded-[4px] text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                  copiedField === 'body'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#132B4F] hover:bg-[#0E213D] text-white'
                }`}
              >
                {copiedField === 'body' ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedField === 'body' ? '서식 복사됨' : '본문 서식 복사'}</span>
              </button>
            </div>
            <textarea
              id="blog-draft-body"
              value={currentBody}
              onChange={e => updateDraftField('body', e.target.value)}
              rows={18}
              className="w-full p-3.5 rounded-[5px] border border-[#B8C9DF] bg-[#FCFDFE] text-[13px] sm:text-sm text-[#1D3250] leading-relaxed font-sans resize-y focus:outline-none focus:border-[#132B4F]"
            />
          </div>

          {/* Editable Hashtags */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="blog-draft-tags"
                className="flex items-center gap-1 text-xs font-bold text-[#3E5573]"
              >
                <Hash className="w-3.5 h-3.5 text-[#1E3F70]" />
                <span>태그</span>
              </label>
              <button
                type="button"
                onClick={() => handleCopy(currentHashtags, 'tags')}
                className={`h-8 px-3 rounded-[4px] border text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                  copiedField === 'tags'
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-[#B8C9DF] bg-[#F4F7FC] hover:bg-[#E6EEF8] text-[#132B4F]'
                }`}
              >
                {copiedField === 'tags' ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedField === 'tags' ? '복사됨' : '복사'}</span>
              </button>
            </div>
            <textarea
              id="blog-draft-tags"
              value={currentHashtags}
              onChange={e => updateDraftField('hashtags', e.target.value)}
              rows={2}
              className="w-full p-2.5 rounded-[5px] bg-[#FCFDFE] border border-[#B8C9DF] focus:border-[#132B4F] focus:outline-none text-xs sm:text-[13px] font-medium text-[#3E5573] leading-relaxed resize-y"
            />
          </div>
        </section>
      </div>
    </div>
  );
};
