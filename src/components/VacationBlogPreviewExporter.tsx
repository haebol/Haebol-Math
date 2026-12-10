/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Images, RefreshCw } from 'lucide-react';
import {
  buildVacationCoverToc,
  buildVacationSheetHeader,
  formatVacationDropdownTitle,
  getDefaultVacationBundleConfig,
  getGradeTermLabelKorean,
  getVacationAtomicLessonTitle,
  loadVacationBundleConfig,
  resolveVacationBundleItems,
  VacationCoverStyleId,
} from '../services/vacationBundle';
import { generateProblemsByMode } from '../services/generator';
import {
  getGrade2Worksheet,
  Grade2WorksheetData,
} from '../services/multiplicationGrade2';
import { loadHeaderConfig } from '../services/teacherPrefs';
import { Problem } from '../types/math';
import { exportElementsToPngWithWidth, PngExportItem } from '../services/pdfService';
import { CustomSelectDropdown } from './CustomSelectDropdown';
import { ScaledA4Sheet } from './ScaledA4Sheet';
import { VACATION_COVER_STYLES, VacationCoverSheet } from './VacationCoverSheet';
import { WorksheetView } from './WorksheetView';
import { AnswerSheetSection, ConsolidatedAnswerSheet } from './ConsolidatedAnswerSheet';

interface VacationBlogPreviewExporterProps {
  gradeTerm: string;
}

type ExportScope = 'all' | 'cover' | 'sheet' | 'answers';

interface ResolvedPreviewSheet {
  stepId: string;
  dayIndex: number;
  unitShortName: string;
  dropdownLabel: string;
  atomicTitle: ReturnType<typeof resolveVacationBundleItems>[number]['atomicTitle'];
  target: ReturnType<typeof resolveVacationBundleItems>[number]['step'];
  problems: Problem[];
  grade2Worksheet?: Grade2WorksheetData;
  customHeaderTitle: string;
  customHeaderRight: string;
  pageNumberLabel: string;
}

const TARGET_PNG_WIDTH = 600;

function extractGrade2Answers(ws: Grade2WorksheetData): AnswerSheetSection['answers'] {
  const items: AnswerSheetSection['answers'] = [];
  for (const sec of ws.sections) {
    for (const item of sec.items) {
      items.push({ num: item.id, answerStr: String(item.answer) });
    }
  }
  return items;
}

export const VacationBlogPreviewExporter: React.FC<VacationBlogPreviewExporterProps> = ({
  gradeTerm,
}) => {
  const headerConfig = useMemo(() => loadHeaderConfig(), []);
  const defaultConfig = useMemo(() => getDefaultVacationBundleConfig(gradeTerm), [gradeTerm]);
  const savedConfig = useMemo(() => loadVacationBundleConfig(gradeTerm), [gradeTerm]);

  const [coverStyle, setCoverStyle] = useState<VacationCoverStyleId>(savedConfig.coverStyle);
  const [selectedStepId, setSelectedStepId] = useState<string>('');
  const [regenSeed, setRegenSeed] = useState<number>(0);
  const [exportScope, setExportScope] = useState<ExportScope | null>(null);
  const [exportProgress, setExportProgress] = useState<{ current: number; total: number } | null>(
    null
  );

  const stagingRef = useRef<HTMLDivElement | null>(null);

  const bundleItems = useMemo(
    () => resolveVacationBundleItems(gradeTerm, savedConfig.selectedStepIds),
    [gradeTerm, savedConfig.selectedStepIds]
  );

  // Sync cover style & default selected sheet when semester changes
  useEffect(() => {
    setCoverStyle(savedConfig.coverStyle);
    setSelectedStepId(bundleItems[0]?.step.id || '');
  }, [gradeTerm, savedConfig.coverStyle, bundleItems]);

  // Generate fresh coherent problems for the entire semester bundle (so worksheet & 1-page answer key match 100%)
  const resolvedSheets = useMemo<ResolvedPreviewSheet[]>(() => {
    void regenSeed;
    const total = bundleItems.length;
    return bundleItems.map((item, idx) => {
      const headerMeta = buildVacationSheetHeader(
        gradeTerm,
        item.unitShortName,
        item.step,
        idx,
        total,
        item.atomicTitle
      );
      const isG2 = item.step.id.startsWith('g2_');
      const g2Data = isG2 ? getGrade2Worksheet(item.step.id) : undefined;
      const probs = isG2 ? [] : generateProblemsByMode(item.step, 'cumulative');
      return {
        stepId: item.step.id,
        dayIndex: idx,
        unitShortName: item.unitShortName,
        dropdownLabel: formatVacationDropdownTitle(item.atomicTitle),
        atomicTitle: item.atomicTitle,
        target: item.step,
        problems: probs,
        grade2Worksheet: g2Data,
        customHeaderTitle: headerMeta.customHeaderTitle,
        customHeaderRight: headerMeta.customHeaderRight,
        pageNumberLabel: headerMeta.pageNumberLabel,
      };
    });
  }, [bundleItems, gradeTerm, regenSeed]);

  const activeSheet = useMemo(() => {
    return resolvedSheets.find(s => s.stepId === selectedStepId) || resolvedSheets[0] || null;
  }, [resolvedSheets, selectedStepId]);

  const tocGroups = useMemo(() => buildVacationCoverToc(bundleItems), [bundleItems]);
  const gradeTermLabel = useMemo(() => getGradeTermLabelKorean(gradeTerm), [gradeTerm]);
  const coverTitle = savedConfig.coverTitle.trim() || defaultConfig.coverTitle;

  const consolidatedSections = useMemo<AnswerSheetSection[]>(() => {
    return resolvedSheets.map((sheet, idx) => ({
      label: `DAY ${String(idx + 1).padStart(2, '0')} · ${getVacationAtomicLessonTitle(
        sheet.target
      )}`,
      subLabel: `${sheet.unitShortName} (${idx + 1}쪽)`,
      pageLabel: `${idx + 1}쪽`,
      answers: sheet.grade2Worksheet
        ? extractGrade2Answers(sheet.grade2Worksheet)
        : sheet.problems.map(p => ({ num: p.id, answerStr: p.answerStr })),
    }));
  }, [resolvedSheets]);

  // Execute offscreen 600px aspect-preserving PNG capture whenever exportScope is triggered
  useEffect(() => {
    if (!exportScope) return;
    let cancelled = false;

    const runCapture = async () => {
      try {
        await new Promise<void>(resolve =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
        );
        if (cancelled || !stagingRef.current) return;

        const container = stagingRef.current;
        const items: PngExportItem[] = [];
        const dayStr = activeSheet ? String(activeSheet.dayIndex + 1).padStart(2, '0') : '01';

        const findSheetEl = (slot: string): HTMLElement | null => {
          const wrapper = container.querySelector<HTMLElement>(`[data-blog-png-slot="${slot}"]`);
          if (!wrapper) return null;
          return (
            wrapper.querySelector<HTMLElement>('[data-staged-sheet="true"]') ||
            wrapper.querySelector<HTMLElement>('.worksheet-page') ||
            (wrapper.firstElementChild as HTMLElement | null)
          );
        };

        if (exportScope === 'all' || exportScope === 'cover') {
          const el = findSheetEl('cover');
          if (el) {
            items.push({
              element: el,
              fileName: `해볼수학_${gradeTerm}_방학연산_01_표지_${TARGET_PNG_WIDTH}px.png`,
              framing: 'fullbleed',
              stripOuterShadow: true,
            });
          }
        }
        if (exportScope === 'all' || exportScope === 'sheet') {
          const el = findSheetEl('sheet');
          if (el) {
            items.push({
              element: el,
              fileName: `해볼수학_${gradeTerm}_방학연산_02_학습지_DAY${dayStr}_${TARGET_PNG_WIDTH}px.png`,
              framing: 'a4_margin',
              stripOuterShadow: true,
            });
          }
        }
        if (exportScope === 'all' || exportScope === 'answers') {
          const el = findSheetEl('answers');
          if (el) {
            items.push({
              element: el,
              fileName: `해볼수학_${gradeTerm}_방학연산_03_정답지_${TARGET_PNG_WIDTH}px.png`,
              framing: 'fullbleed',
              stripOuterShadow: false,
            });
          }
        }

        if (items.length > 0) {
          await exportElementsToPngWithWidth(items, TARGET_PNG_WIDTH, {
            borderColor: '#D0DCEB',
            onProgress: (current, total) => {
              if (!cancelled) setExportProgress({ current, total });
            },
          });
        }
      } finally {
        if (!cancelled) {
          setExportScope(null);
          setExportProgress(null);
        }
      }
    };

    runCapture();
    return () => {
      cancelled = true;
    };
  }, [exportScope, gradeTerm, activeSheet]);

  const isBusy = exportScope !== null;
  const activeDayBadge = activeSheet
    ? `DAY ${String(activeSheet.dayIndex + 1).padStart(2, '0')}`
    : 'DAY 01';

  return (
    <section className="p-4 rounded-[6px] bg-white border border-[#D0DCEB] space-y-3">
      {/* Header + 3-in-1 Download Button */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <Images className="w-4 h-4 text-[#1E3F70] shrink-0" />
            <span className="text-xs sm:text-[13px] font-bold text-[#102340] truncate">
              [사진 2] 미리보기 3종 (가로 600px)
            </span>
          </div>
          <p className="text-[11px] text-[#64748B] mt-0.5">
            표지 · 본문 3×3 학습지 · 1장 정답지 (원본 A4 비율 · 600×849 PNG)
          </p>
        </div>

        <button
          type="button"
          disabled={isBusy || !activeSheet}
          onClick={() => setExportScope('all')}
          className="h-9 px-3 rounded-[4px] bg-[#132B4F] hover:bg-[#0E213D] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>
            {exportScope === 'all' && exportProgress
              ? `${exportProgress.current}/${exportProgress.total} 저장 중...`
              : exportScope === 'all'
              ? '준비 중...'
              : '3장 모두 PNG'}
          </span>
        </button>
      </div>

      {/* Controls: Selectable 1 Worksheet + Cover Style + Regenerate */}
      <div className="space-y-2 pt-2 border-t border-[#E6EEF8]">
        <div>
          <label className="block text-[11px] font-bold text-[#3E5573] mb-1">
            미리보기 학습지 1장 선택
          </label>
          <div className="flex items-center gap-1.5">
            <CustomSelectDropdown
              value={activeSheet?.stepId || ''}
              onChange={val => setSelectedStepId(val)}
              ariaLabel="미리보기 학습지 1장 선택"
              className="flex-1 min-w-0"
              triggerClassName="h-8.5 px-2.5 text-xs font-semibold text-[#102340]"
              options={resolvedSheets.map((sheet, idx) => ({
                value: sheet.stepId,
                label: `DAY ${String(idx + 1).padStart(2, '0')} · ${sheet.dropdownLabel}`,
              }))}
            />
            <button
              type="button"
              disabled={isBusy}
              onClick={() => setRegenSeed(prev => prev + 1)}
              title="학습지·정답지 새 문제로 갱신"
              className="h-8.5 px-2.5 rounded-[4px] border border-[#CBD8EA] bg-white hover:bg-[#F4F7FC] text-[#3E5573] text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer disabled:opacity-50 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>새 문제</span>
            </button>
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-[#3E5573] mb-1">
            표지 디자인 (학기 기본 자동 · 변경 가능)
          </label>
          <CustomSelectDropdown
            value={coverStyle}
            onChange={val => setCoverStyle(val as VacationCoverStyleId)}
            ariaLabel="미리보기 표지 디자인 선택"
            triggerClassName="h-8.5 px-2.5 text-xs font-semibold text-[#102340]"
            options={VACATION_COVER_STYLES.map(st => ({
              value: st.id,
              label: `${st.name} (${st.shortDesc})`,
            }))}
          />
        </div>
      </div>

      {/* 3-Card Live Aspect-Preserving Miniature Preview Strip */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        {/* Card 1: Ink-saving Watercolor Cover */}
        <div className="flex flex-col gap-1.5 min-w-0">
          <div className="w-full aspect-[210/297] rounded-[4px] border border-[#CBD8EA] bg-white overflow-hidden shadow-2xs pointer-events-none select-none">
            <ScaledA4Sheet baseWidth={794}>
              <VacationCoverSheet
                gradeTerm={gradeTerm}
                gradeTermLabel={gradeTermLabel}
                title={coverTitle}
                coverStyle={coverStyle}
                gradeLabel={savedConfig.coverGradeLabel}
                showNameLine={savedConfig.showCoverNameLine}
                showJman={savedConfig.showCoverJman}
                tocGroups={tocGroups}
                totalWorksheetPages={resolvedSheets.length}
                isPrintStaging={true}
              />
            </ScaledA4Sheet>
          </div>
          <div className="flex items-center justify-between gap-1">
            <span className="text-[11px] font-bold text-[#132B4F] truncate">① 표지</span>
            <button
              type="button"
              disabled={isBusy}
              onClick={() => setExportScope('cover')}
              className="h-6.5 px-2 rounded-[4px] border border-[#B8C9DF] bg-[#F4F7FC] hover:bg-[#E6EEF8] text-[#132B4F] text-[10.5px] font-bold inline-flex items-center gap-0.5 cursor-pointer disabled:opacity-50 shrink-0"
            >
              <Download className="w-3 h-3" />
              <span>{exportScope === 'cover' ? '...' : 'PNG'}</span>
            </button>
          </div>
        </div>

        {/* Card 2: Selected 3x3 Worksheet */}
        <div className="flex flex-col gap-1.5 min-w-0">
          <div className="w-full aspect-[210/297] rounded-[4px] border border-[#CBD8EA] bg-white overflow-hidden shadow-2xs pointer-events-none select-none">
            {activeSheet && (
              <ScaledA4Sheet baseWidth={794}>
                <div className="p-3 bg-white w-[794px]">
                  <WorksheetView
                    problems={activeSheet.problems}
                    target={activeSheet.target}
                    showAllAnswers={false}
                    showFirstTargetExample={true}
                    forcedExampleProblemId={1}
                    setShowAllAnswers={() => {}}
                    includeTeacherAnswerPrint={false}
                    setIncludeTeacherAnswerPrint={() => {}}
                    includeAnswerQr={false}
                    onRegenerate={() => {}}
                    onPrint={() => {}}
                    onDownloadPdf={() => {}}
                    isPrintStaging={true}
                    worksheetMode="cumulative"
                    headerConfig={headerConfig}
                    pregeneratedGrade2Worksheet={activeSheet.grade2Worksheet}
                    customHeaderTitle={activeSheet.customHeaderTitle}
                    customHeaderRight={activeSheet.customHeaderRight}
                    pageNumberLabel={activeSheet.pageNumberLabel}
                  />
                </div>
              </ScaledA4Sheet>
            )}
          </div>
          <div className="flex items-center justify-between gap-1">
            <span className="text-[11px] font-bold text-[#132B4F] truncate">
              ② {activeDayBadge}
            </span>
            <button
              type="button"
              disabled={isBusy || !activeSheet}
              onClick={() => setExportScope('sheet')}
              className="h-6.5 px-2 rounded-[4px] border border-[#B8C9DF] bg-[#F4F7FC] hover:bg-[#E6EEF8] text-[#132B4F] text-[10.5px] font-bold inline-flex items-center gap-0.5 cursor-pointer disabled:opacity-50 shrink-0"
            >
              <Download className="w-3 h-3" />
              <span>{exportScope === 'sheet' ? '...' : 'PNG'}</span>
            </button>
          </div>
        </div>

        {/* Card 3: 1-Page Compact Answer Key */}
        <div className="flex flex-col gap-1.5 min-w-0">
          <div className="w-full aspect-[210/297] rounded-[4px] border border-[#CBD8EA] bg-white overflow-hidden shadow-2xs pointer-events-none select-none">
            <ScaledA4Sheet baseWidth={794}>
              <ConsolidatedAnswerSheet
                title={coverTitle}
                sections={consolidatedSections}
                headerConfig={headerConfig}
                defaultBrandLabel="해볼 방학 연산"
                variant="vacation_compact"
                isScreenPreview={false}
              />
            </ScaledA4Sheet>
          </div>
          <div className="flex items-center justify-between gap-1">
            <span className="text-[11px] font-bold text-[#132B4F] truncate">③ 정답지</span>
            <button
              type="button"
              disabled={isBusy || consolidatedSections.length === 0}
              onClick={() => setExportScope('answers')}
              className="h-6.5 px-2 rounded-[4px] border border-[#B8C9DF] bg-[#F4F7FC] hover:bg-[#E6EEF8] text-[#132B4F] text-[10.5px] font-bold inline-flex items-center gap-0.5 cursor-pointer disabled:opacity-50 shrink-0"
            >
              <Download className="w-3 h-3" />
              <span>{exportScope === 'answers' ? '...' : 'PNG'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Offscreen Full-Resolution A4 Staging Container (Mounted only during PNG export) */}
      {exportScope && (
        <div
          ref={stagingRef}
          aria-hidden="true"
          className="fixed -left-[12000px] top-0 w-[794px] bg-white -z-10 pointer-events-none no-print"
        >
          {(exportScope === 'all' || exportScope === 'cover') && (
            <div data-blog-png-slot="cover" className="w-[794px]">
              <VacationCoverSheet
                gradeTerm={gradeTerm}
                gradeTermLabel={gradeTermLabel}
                title={coverTitle}
                coverStyle={coverStyle}
                gradeLabel={savedConfig.coverGradeLabel}
                showNameLine={savedConfig.showCoverNameLine}
                showJman={savedConfig.showCoverJman}
                tocGroups={tocGroups}
                totalWorksheetPages={resolvedSheets.length}
                isPrintStaging={true}
              />
            </div>
          )}

          {(exportScope === 'all' || exportScope === 'sheet') && activeSheet && (
            <div data-blog-png-slot="sheet" className="w-[794px]">
              <WorksheetView
                problems={activeSheet.problems}
                target={activeSheet.target}
                showAllAnswers={false}
                showFirstTargetExample={true}
                forcedExampleProblemId={1}
                setShowAllAnswers={() => {}}
                includeTeacherAnswerPrint={false}
                setIncludeTeacherAnswerPrint={() => {}}
                includeAnswerQr={false}
                onRegenerate={() => {}}
                onPrint={() => {}}
                onDownloadPdf={() => {}}
                isPrintStaging={true}
                worksheetMode="cumulative"
                headerConfig={headerConfig}
                pregeneratedGrade2Worksheet={activeSheet.grade2Worksheet}
                customHeaderTitle={activeSheet.customHeaderTitle}
                customHeaderRight={activeSheet.customHeaderRight}
                pageNumberLabel={activeSheet.pageNumberLabel}
              />
            </div>
          )}

          {(exportScope === 'all' || exportScope === 'answers') && (
            <div data-blog-png-slot="answers" className="w-[794px]">
              <ConsolidatedAnswerSheet
                title={coverTitle}
                sections={consolidatedSections}
                headerConfig={headerConfig}
                defaultBrandLabel="해볼 방학 연산"
                variant="vacation_compact"
                isScreenPreview={false}
              />
            </div>
          )}
        </div>
      )}
    </section>
  );
};
