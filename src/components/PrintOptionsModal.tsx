/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Printer, X, ChevronDown, Layers } from 'lucide-react';
import { QuickUnitConfig } from '../services/unitCatalog';
import { WorksheetMode } from '../services/generator';
import { AdminCatalogConfig, applyStepOrder, makeUnitKey } from '../services/adminConfig';
import { getLocalizedStepTitle, getLocalizedUnitShortName, useI18n } from '../services/i18n';

export interface PrintJobOptions {
  mode: 'current' | 'bundle';
  includeFirstTargetExample: boolean;
  includeFilledAnswersPage: boolean;
  includeBottomStripPage: boolean;
  selectedStepIds?: string[];
  includeConsolidatedAnswers?: boolean;
}

interface PrintOptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmPrint: (options: PrintJobOptions) => void;
  worksheetTitle: string;
  currentTargetId: string;
  gradeTerm: string;
  activeUnit: QuickUnitConfig;
  worksheetMode: WorksheetMode;
  showFirstTargetExampleDefault?: boolean;
  adminConfig?: AdminCatalogConfig;
}

const CIRCLED_NUMS = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫', '⑬', '⑭', '⑮', '⑯', '⑰', '⑱', '⑲', '⑳'];

function formatStepLabel(rawTitle: string | undefined | null, idx: number): string {
  if (!rawTitle) return `${CIRCLED_NUMS[idx] || idx + 1}`;
  const clean = rawTitle
    .replace(/^[①-⑳]\s*(\d+\.\s*)?/, '')
    .replace(/^\d+\.\s*/, '')
    .trim();
  const circle = CIRCLED_NUMS[idx] || `${idx + 1}`;
  return `${circle} ${clean}`;
}

export const PrintOptionsModal: React.FC<PrintOptionsModalProps> = ({
  isOpen,
  onClose,
  onConfirmPrint,
  worksheetTitle,
  currentTargetId,
  gradeTerm,
  activeUnit,
  worksheetMode,
  showFirstTargetExampleDefault = false,
  adminConfig,
}) => {
  const { lang, t } = useI18n();
  const [includeFirstTargetExample, setIncludeFirstTargetExample] = useState<boolean>(
    showFirstTargetExampleDefault
  );
  const [includeFilledAnswersPage, setIncludeFilledAnswersPage] = useState<boolean>(false);
  const [includeBottomStripPage, setIncludeBottomStripPage] = useState<boolean>(false);

  // 자유 커스텀 장바구니 상태 (차시 선택 + 통합 정답지)
  const [isBasketOpen, setIsBasketOpen] = useState<boolean>(false);
  const [selectedStepIds, setSelectedStepIds] = useState<string[]>([]);
  const [includeConsolidatedAnswers, setIncludeConsolidatedAnswers] = useState<boolean>(true);

  const unlockedSteps = useMemo(() => {
    const unitKey = makeUnitKey(gradeTerm, activeUnit.id);
    return adminConfig
      ? applyStepOrder(unitKey, activeUnit.steps, adminConfig)
      : activeUnit.steps;
  }, [gradeTerm, activeUnit, adminConfig]);

  useEffect(() => {
    if (!isOpen) return;
    setIncludeFirstTargetExample(showFirstTargetExampleDefault);
    setIsBasketOpen(false);
    setSelectedStepIds(unlockedSteps.map(s => s.id));
    setIncludeConsolidatedAnswers(true);

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose, showFirstTargetExampleDefault, unlockedSteps]);

  if (!isOpen) return null;

  const totalCurrentPages =
    1 + (includeFilledAnswersPage ? 1 : 0) + (includeBottomStripPage ? 1 : 0);

  const fullUnitTotalPages =
    unlockedSteps.length + (unlockedSteps.length > 0 ? 1 : 0);

  const customTotalPages =
    selectedStepIds.length +
    (selectedStepIds.length > 0 && includeConsolidatedAnswers ? 1 : 0);

  const toggleStepId = (id: string) => {
    setSelectedStepIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handlePrintCurrent = () => {
    onConfirmPrint({
      mode: 'current',
      includeFirstTargetExample,
      includeFilledAnswersPage,
      includeBottomStripPage,
    });
  };

  const handlePrintFullOrCustom = () => {
    if (!isBasketOpen) {
      onConfirmPrint({
        mode: 'bundle',
        includeFirstTargetExample,
        includeFilledAnswersPage: false,
        includeBottomStripPage: false,
        selectedStepIds: unlockedSteps.map(s => s.id),
        includeConsolidatedAnswers: unlockedSteps.length > 0,
      });
      return;
    }

    if (customTotalPages <= 0) return;

    // Preserve unit step order
    const orderedSelectedIds = unlockedSteps
      .map(s => s.id)
      .filter(id => selectedStepIds.includes(id));

    onConfirmPrint({
      mode: 'bundle',
      includeFirstTargetExample,
      includeFilledAnswersPage: false,
      includeBottomStripPage: false,
      selectedStepIds: orderedSelectedIds,
      includeConsolidatedAnswers: orderedSelectedIds.length > 0 && includeConsolidatedAnswers,
    });
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0F2442]/45 backdrop-blur-[2px] p-3.5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] max-h-[88vh] flex flex-col rounded-[6px] bg-white border border-[#C6D5E8] shadow-[0_20px_50px_rgba(15,36,66,0.24)] overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-4 py-3 bg-[#132B4F] text-white flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <Printer className="w-4 h-4 text-[#A9C7EC] shrink-0" />
            <h2 className="text-[14.5px] font-bold tracking-tight truncate">
              {t.printModalTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="w-7 h-7 rounded-[4px] flex items-center justify-center text-[#C4D5EB] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-3.5 space-y-2.5 overflow-y-auto flex-1">
          {/* Current Worksheet Strip */}
          <div className="px-3 py-2 rounded-[4px] bg-[#F5F8FC] border border-[#DCE6F3] flex items-center justify-between gap-2">
            <span className="text-[12.5px] font-bold text-[#102340] truncate">
              {getLocalizedUnitShortName(gradeTerm, activeUnit.id, activeUnit.shortName, lang)} ·{' '}
              {getLocalizedStepTitle(currentTargetId, worksheetTitle, lang)}
            </span>
            <span className="text-[10.5px] font-bold px-1.5 py-0.5 rounded-[3px] bg-[#E3EDF9] text-[#132B4F] shrink-0">
              {worksheetMode === 'drill' ? t.modeBadgeDrill : t.modeBadgeCumulative}
            </span>
          </div>

          {/* Crisp 1-Line Answer/Example Checkboxes */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-2.5 px-2.5 py-2 rounded-[4px] border border-[#FECACA] hover:border-[#F87171] bg-[#FFF8F8] cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={includeFirstTargetExample}
                onChange={e => setIncludeFirstTargetExample(e.target.checked)}
                className="w-4 h-4 rounded border-[#F87171] text-[#DC2626] focus:ring-[#DC2626] cursor-pointer shrink-0"
              />
              <span className="text-[12.5px] font-bold text-[#991B1B] truncate">
                {t.optExampleSolution}
              </span>
            </label>

            <label className="flex items-center gap-2.5 px-2.5 py-2 rounded-[4px] border border-[#D4E0EE] hover:border-[#9EB5D4] bg-white cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={includeFilledAnswersPage}
                onChange={e => setIncludeFilledAnswersPage(e.target.checked)}
                className="w-4 h-4 rounded border-[#9EB5D4] text-[#132B4F] focus:ring-[#132B4F] cursor-pointer shrink-0"
              />
              <span className="text-[12.5px] font-bold text-[#102340] truncate">
                {t.optFilledAnswers}
              </span>
            </label>

            <label className="flex items-center gap-2.5 px-2.5 py-2 rounded-[4px] border border-[#D4E0EE] hover:border-[#9EB5D4] bg-white cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={includeBottomStripPage}
                onChange={e => setIncludeBottomStripPage(e.target.checked)}
                className="w-4 h-4 rounded border-[#9EB5D4] text-[#132B4F] focus:ring-[#132B4F] cursor-pointer shrink-0"
              />
              <span className="text-[12.5px] font-bold text-[#102340] truncate">
                {t.optBottomStrip}
              </span>
            </label>
          </div>

          {/* Custom Basket Section (차시 + 통합정답지 자유 선택) */}
          <div className="rounded-[4px] border border-[#C6D5E8] bg-[#F8FAFD] overflow-hidden">
            <button
              type="button"
              onClick={() => setIsBasketOpen(prev => !prev)}
              aria-expanded={isBasketOpen}
              className="w-full px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF4FC] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <Layers className="w-3.5 h-3.5 text-[#132B4F] shrink-0" />
                <span className="text-[12.5px] font-bold text-[#132B4F] truncate">
                  {t.basketTitle}
                </span>
                <span className="text-[10.5px] font-semibold text-[#5A708D] whitespace-nowrap">
                  {t.basketSub}
                </span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#4A6282] shrink-0 transition-transform ${
                  isBasketOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isBasketOpen && (
              <div className="border-t border-[#D6E2F0] bg-white p-2.5 space-y-2">
                {/* Quick Select Actions */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedStepIds(unlockedSteps.map(s => s.id));
                        setIncludeConsolidatedAnswers(true);
                      }}
                      className="h-6 px-2 rounded-[3px] border border-[#CBD8EA] bg-[#F4F7FC] hover:bg-[#E6EEF8] text-[11px] font-bold text-[#132B4F] cursor-pointer"
                    >
                      {t.selectAll}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedStepIds([currentTargetId]);
                        setIncludeConsolidatedAnswers(false);
                      }}
                      className="h-6 px-2 rounded-[3px] border border-[#CBD8EA] bg-white hover:bg-[#F4F7FC] text-[11px] font-semibold text-[#4A6282] cursor-pointer"
                    >
                      {t.selectCurrentOnly}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedStepIds([]);
                        setIncludeConsolidatedAnswers(false);
                      }}
                      className="h-6 px-2 rounded-[3px] border border-[#CBD8EA] bg-white hover:bg-[#F4F7FC] text-[11px] font-semibold text-[#64748B] cursor-pointer"
                    >
                      {t.clearAll}
                    </button>
                  </div>
                  <span className="text-[11px] font-extrabold text-[#132B4F] tabular-nums">
                    {t.selectedPagesCount(customTotalPages)}
                  </span>
                </div>

                {/* Add-on: 통합 정답지 */}
                <div>
                  <label
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[3px] border text-[11.5px] font-bold transition-colors ${
                      selectedStepIds.length > 0
                        ? includeConsolidatedAnswers
                          ? 'bg-[#EEF4FC] border-[#93B4DC] text-[#132B4F] cursor-pointer'
                          : 'bg-white border-[#D4E0EE] text-[#4A6282] cursor-pointer'
                        : 'bg-[#F6F8FA] border-[#E5E9F0] text-[#94A3B8] cursor-not-allowed'
                    }`}
                  >
                    <input
                      type="checkbox"
                      disabled={selectedStepIds.length === 0}
                      checked={selectedStepIds.length > 0 && includeConsolidatedAnswers}
                      onChange={e => setIncludeConsolidatedAnswers(e.target.checked)}
                      className="w-3.5 h-3.5 rounded border-[#9EB5D4] text-[#132B4F] cursor-pointer disabled:cursor-not-allowed shrink-0"
                    />
                    <span className="truncate">{t.optConsolidatedAnswers}</span>
                  </label>
                </div>

                {/* Step Checklist */}
                <div className="max-h-[168px] overflow-y-auto rounded-[4px] border border-[#DCE6F3] divide-y divide-[#EEF3FA]">
                  {unlockedSteps.map((step, idx) => {
                    const checked = selectedStepIds.includes(step.id);
                    const isCurrent = step.id === currentTargetId;
                    return (
                      <label
                        key={step.id}
                        className={`flex items-center gap-2 px-2.5 py-1.5 text-[12px] cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#F4F8FD] text-[#102340] font-semibold'
                            : 'bg-white text-[#5A708D] hover:bg-[#F8FAFD]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleStepId(step.id)}
                          className="w-3.5 h-3.5 rounded border-[#9EB5D4] text-[#132B4F] cursor-pointer shrink-0"
                        />
                        <span className="truncate flex-1">
                          {formatStepLabel(
                            getLocalizedStepTitle(step.id, step.shortLabel || step.title, lang),
                            idx
                          )}
                        </span>
                        {isCurrent && (
                          <span className="px-1.5 py-0.2 rounded bg-[#132B4F] text-white text-[9.5px] font-bold shrink-0">
                            {t.currentStepBadge}
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Actions: [현재 1장 인쇄] | [전체 인쇄] (or [선택 인쇄]) side by side */}
        <div className="px-3.5 py-3 border-t border-[#DCE6F3] bg-[#F8FAFD] grid grid-cols-2 gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrintCurrent}
            className="h-10 px-3 rounded-[4px] bg-[#132B4F] hover:bg-[#0D203B] text-white text-[12.5px] sm:text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5 shrink-0" />
            <span>
              {totalCurrentPages === 1
                ? t.printCurrentSingle
                : t.printCurrentMulti(totalCurrentPages)}
            </span>
          </button>

          <button
            type="button"
            disabled={isBasketOpen && customTotalPages <= 0}
            onClick={handlePrintFullOrCustom}
            className={`h-10 px-3 rounded-[4px] border text-[12.5px] sm:text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
              isBasketOpen && customTotalPages <= 0
                ? 'bg-[#E2E8F0] border-[#CBD5E1] text-[#94A3B8] cursor-not-allowed'
                : isBasketOpen
                ? 'bg-[#1E40AF] border-[#1E3A8A] hover:bg-[#1D4ED8] text-white cursor-pointer'
                : 'bg-white border-[#132B4F] hover:bg-[#EEF4FC] text-[#132B4F] cursor-pointer'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span>
              {isBasketOpen
                ? t.printSelectedBtn(customTotalPages)
                : t.printFullBtn(fullUnitTotalPages)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
