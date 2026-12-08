/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Eye, EyeOff, CheckCircle2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { DecodedQrAnswerKey } from '../services/qrAnswerKey';
import { renderTextWithFractions } from '../utils/fraction';
import { ManduMascot } from './ManduMascot';
import { getLocalizedStepTitle, getLocalizedUnitShortName, useI18n } from '../services/i18n';

interface QrAnswerKeyViewProps {
  data: DecodedQrAnswerKey;
  onGoHome: () => void;
  isInAppPreview?: boolean;
}

/**
 * 학습지 상단 QR 스캔 시 열리는 모바일 최적화 정답 확인 페이지
 * - 아이가 실수로 바로 답을 보지 않도록 [정답 확인하기] 버튼 확인 단계를 거침
 */
export const QrAnswerKeyView: React.FC<QrAnswerKeyViewProps> = ({
  data,
  onGoHome,
  isInAppPreview = false,
}) => {
  const { lang, t } = useI18n();
  const [isRevealed, setIsRevealed] = useState<boolean>(false);

  const unitIdMatch = /^(\d+)\./.exec(data.unitName.trim());
  const localizedUnitName = unitIdMatch
    ? getLocalizedUnitShortName(
        data.gradeTerm,
        parseInt(unitIdMatch[1], 10),
        data.unitName,
        lang
      )
    : data.unitName;
  const localizedStepTitle = getLocalizedStepTitle(data.stepId, data.stepTitle, lang);
  const localizedGradeTerm = t.gradeLabelFull(data.gradeTerm);

  return (
    <div className="min-h-screen bg-[#F3F6FB] text-[#102340] flex flex-col font-sans">
      {/* Top Bar */}
      <header className="bg-[#132B4F] text-white px-4 py-3 shadow-xs">
        <div className="max-w-[520px] mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <ManduMascot variant="worksheet" isStatic={true} />
            <div className="min-w-0">
              <div className="text-[13.5px] font-extrabold tracking-tight leading-tight truncate">
                {t.qrPageTitle}
              </div>
              <div className="text-[11px] text-[#B9D0EC] font-medium truncate">
                {localizedGradeTerm} · {localizedUnitName}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onGoHome}
            className="h-8 px-2.5 rounded-[5px] bg-white/12 hover:bg-white/20 text-white text-[11.5px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0 whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isInAppPreview ? t.qrBackToSheetBtn : t.qrMakeSheetBtn}</span>
          </button>
        </div>
      </header>

      {/* Main Card */}
      <main className="flex-1 px-4 py-5">
        <div className="max-w-[520px] mx-auto bg-white rounded-[8px] border border-[#D0DCEB] shadow-[0_6px_22px_rgba(19,43,79,0.08)] overflow-hidden">
          {/* Worksheet Title Banner */}
          <div className="px-4 py-3.5 bg-[#F8FAFD] border-b border-[#E2EAF4]">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#1D4ED8] mb-1">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>
                {localizedGradeTerm} · {localizedUnitName}
                {data.chapterNumber ? ` · ${t.qrStepNum(data.chapterNumber)}` : ''}
              </span>
            </div>
            <h1 className="text-[16px] font-extrabold text-[#102340] tracking-tight leading-snug">
              {localizedStepTitle}
            </h1>
          </div>

          {!isRevealed ? (
            /* Anti-peek Gate before revealing answers */
            <div className="px-5 py-9 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#EEF4FC] border border-[#C6D6EA] flex items-center justify-center text-[#132B4F]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <p className="text-[15px] font-extrabold text-[#102340]">
                  {t.qrGateHeading}
                </p>
                <p className="text-[12.5px] text-[#5A708D] leading-relaxed break-keep">
                  {t.qrGateDescLine1}
                  <br />
                  {t.qrGateDescLine2(data.answers.length)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsRevealed(true)}
                className="w-full max-w-[260px] h-11 px-5 rounded-[6px] bg-[#132B4F] hover:bg-[#1E3F70] text-white text-[14px] font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
              >
                <Eye className="w-4 h-4" />
                <span>{t.qrRevealBtn}</span>
              </button>
            </div>
          ) : (
            /* Revealed Numbered Answer Grid */
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-2.5">
                {data.answers.map(item => {
                  const isVeryLong = item.answerStr.length >= 13;
                  const isLong = item.answerStr.length >= 8;
                  return (
                    <div
                      key={item.num}
                      className={`${
                        isVeryLong ? 'col-span-2' : ''
                      } flex items-center justify-between gap-2 px-3 py-2.5 rounded-[6px] border border-[#DCE6F3] bg-[#FCFDFE]`}
                    >
                      <span className="text-[12.5px] font-bold text-[#5A708D] tabular-nums shrink-0">
                        {t.qrItemNum(item.num)}
                      </span>
                      <span
                        className={`${
                          isLong
                            ? 'text-[13.5px] sm:text-[14.5px]'
                            : 'text-[16px] sm:text-[17px]'
                        } font-extrabold text-[#1D4ED8] tabular-nums leading-tight text-right break-keep`}
                      >
                        {renderTextWithFractions(item.answerStr)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-[#E6EEF8] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setIsRevealed(false)}
                  className="h-9 px-3 rounded-[5px] border border-[#CBD8EA] bg-white hover:bg-[#F4F7FC] text-[#3E5573] text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>{t.qrHideBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={onGoHome}
                  className="h-9 px-3.5 rounded-[5px] bg-[#132B4F] hover:bg-[#1E3F70] text-white text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <span>{isInAppPreview ? t.qrBackToSheetBtn : t.qrNewSheetPrintBtn}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="py-4 text-center text-[11px] text-[#64748B]">
        {t.worksheetFooterBrand}
      </footer>
    </div>
  );
};
