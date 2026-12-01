/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Printer, X, ExternalLink } from 'lucide-react';
import { useI18n } from '../services/i18n';

export type AnswerPrintMode = 'none' | 'inline' | 'separate';

export interface PrintJobOptions {
  includeFirstTargetExample: boolean;
  answerPrintMode: AnswerPrintMode;
}

interface PrintOptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmPrint: (options: PrintJobOptions) => void;
  showFirstTargetExampleDefault?: boolean;
}

export const PrintOptionsModal: React.FC<PrintOptionsModalProps> = ({
  isOpen,
  onClose,
  onConfirmPrint,
  showFirstTargetExampleDefault = false,
}) => {
  const { t } = useI18n();
  const [includeFirstTargetExample, setIncludeFirstTargetExample] = useState<boolean>(
    showFirstTargetExampleDefault
  );
  const [answerPrintMode, setAnswerPrintMode] = useState<AnswerPrintMode>('none');

  useEffect(() => {
    if (!isOpen) return;
    setIncludeFirstTargetExample(showFirstTargetExampleDefault);
    setAnswerPrintMode('none');

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose, showFirstTargetExampleDefault]);

  if (!isOpen) return null;

  const handlePrintCurrent = () => {
    onConfirmPrint({
      includeFirstTargetExample,
      answerPrintMode,
    });
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0F2442]/45 backdrop-blur-[2px] p-3.5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[420px] flex flex-col rounded-[6px] bg-white border border-[#C6D5E8] shadow-[0_20px_50px_rgba(15,36,66,0.24)] overflow-hidden"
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
        <div className="p-4 space-y-3.5">
          {/* 1) 문제지 인쇄 */}
          <div className="space-y-1.5">
            <p className="text-[12px] font-bold text-[#3E5573]">1) 문제지 인쇄</p>
            <label className="flex items-center gap-2.5 px-3 py-2.5 rounded-[4px] border border-[#FECACA] hover:border-[#F87171] bg-[#FFF8F8] cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={includeFirstTargetExample}
                onChange={e => setIncludeFirstTargetExample(e.target.checked)}
                className="w-4 h-4 rounded border-[#F87171] text-[#DC2626] focus:ring-[#DC2626] cursor-pointer shrink-0"
              />
              <span className="text-[12.5px] font-bold text-[#991B1B]">
                예시풀이 1개 포함
              </span>
            </label>
          </div>

          {/* 2) 정답지 인쇄 (2개 체크박스 상호배타적) */}
          <div className="space-y-1.5">
            <p className="text-[12px] font-bold text-[#3E5573]">2) 정답지 인쇄</p>
            <div className="space-y-1.5">
              <label className="flex items-center gap-2.5 px-3 py-2.5 rounded-[4px] border border-[#D4E0EE] hover:border-[#9EB5D4] bg-white cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={answerPrintMode === 'inline'}
                  onChange={e => setAnswerPrintMode(e.target.checked ? 'inline' : 'none')}
                  className="w-4 h-4 rounded border-[#9EB5D4] text-[#132B4F] focus:ring-[#132B4F] cursor-pointer shrink-0"
                />
                <span className="text-[12.5px] font-bold text-[#102340]">
                  문제지에 정답 표기
                </span>
              </label>

              <label className="flex items-center gap-2.5 px-3 py-2.5 rounded-[4px] border border-[#D4E0EE] hover:border-[#9EB5D4] bg-white cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={answerPrintMode === 'separate'}
                  onChange={e => setAnswerPrintMode(e.target.checked ? 'separate' : 'none')}
                  className="w-4 h-4 rounded border-[#9EB5D4] text-[#132B4F] focus:ring-[#132B4F] cursor-pointer shrink-0"
                />
                <span className="text-[12.5px] font-bold text-[#102340]">
                  정답만 따로 인쇄
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Bottom Actions: [현재 페이지 인쇄] | [단원 전체 PDF (블로그)] */}
        <div className="px-3.5 py-3 border-t border-[#DCE6F3] bg-[#F8FAFD] grid grid-cols-2 gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrintCurrent}
            className="h-10 px-3 rounded-[4px] bg-[#132B4F] hover:bg-[#0D203B] text-white text-[12.5px] sm:text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5 shrink-0" />
            <span>현재 페이지 인쇄</span>
          </button>

          <a
            href="https://blog.naver.com/do_mandu/224487919199"
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-2.5 rounded-[4px] border border-[#132B4F] bg-white hover:bg-[#EEF4FC] text-[#132B4F] text-[12px] sm:text-[12.5px] font-bold inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap"
          >
            <span>단원 전체 PDF (블로그)</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
};
