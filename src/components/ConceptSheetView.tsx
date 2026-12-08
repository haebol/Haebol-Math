/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import QRCode from 'qrcode';
import { ConceptCardItem, UnitConceptSheetConfig } from '../services/conceptSheets';
import {
  DEFAULT_HEADER_CONFIG,
  formatTodayCompactDate,
  WorksheetHeaderConfig,
} from '../services/teacherPrefs';
import { ScaledA4Sheet } from './ScaledA4Sheet';
import { ManduMascot } from './ManduMascot';
import { getLocalizedConceptUnitName, useI18n } from '../services/i18n';

const JMAN_CONCEPT_QR_URL = 'https://jm.haebol.com';

const JMAN_QR_SVG = (() => {
  const qr = QRCode.create(JMAN_CONCEPT_QR_URL, { errorCorrectionLevel: 'M' });
  const size = qr.modules.size;
  const quiet = 2;
  const parts: string[] = [];
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (qr.modules.get(row, col)) {
        parts.push(`M${col + quiet},${row + quiet}h1v1h-1z`);
      }
    }
  }
  return {
    viewBoxSize: size + quiet * 2,
    path: parts.join(''),
  };
})();

interface ConceptSheetViewProps {
  sheet: UnitConceptSheetConfig;
  headerConfig?: WorksheetHeaderConfig;
  isPrintStaging?: boolean;
}

/**
 * A4 1-Page 6-Cut B&W Core Concept Sheet (3 columns x 2 rows = 6 crisp photocards)
 * - Exact same A4 width/header/footer system as WorksheetView
 * - Click any card on screen to zoom in full-size for classroom TV/screen explanation
 * - Prints cleanly on 1 A4 portrait sheet in high-contrast ink-saving B&W
 */
export const ConceptSheetView: React.FC<ConceptSheetViewProps> = ({
  sheet,
  headerConfig = DEFAULT_HEADER_CONFIG,
  isPrintStaging = false,
}) => {
  const { lang, t } = useI18n();
  const [zoomedCard, setZoomedCard] = useState<ConceptCardItem | null>(null);

  const brandSheetPrefix = headerConfig.customBrandName.trim() || t.brandTitle;
  const localizedUnitName = getLocalizedConceptUnitName(
    sheet.gradeTerm,
    sheet.unitId,
    sheet.unitName,
    lang
  );
  const autoDateStr = headerConfig.dateMode === 'auto' ? formatTodayCompactDate() : '';

  useEffect(() => {
    if (!zoomedCard) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedCard(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [zoomedCard]);

  const sheetContent = (
    <div
      data-staged-sheet={isPrintStaging ? 'true' : undefined}
      className="worksheet-page bg-white px-3.5 py-3.5 rounded-[4px] shadow-[0_2px_12px_rgba(19,43,79,0.07)] border border-[#D0DCEB] print:p-0 print:border-none print:shadow-none print:rounded-none flex flex-col"
    >
      {/* Top Header — Compact so the 6 cards take maximum space on A4 */}
      <header className="border-b-2 border-[#132B4F] pt-0.5 pb-1.5 mb-2 print:pt-0 print:pb-1 print:mb-1.5 overflow-visible">
        <div className="flex items-center justify-between gap-2 text-[#102340] overflow-visible">
          <div className="flex items-center gap-1.5 min-w-0 overflow-visible">
            <ManduMascot variant="worksheet" isStatic={isPrintStaging} />
            <div className="text-[14.5px] print:text-[13px] font-bold tracking-tight font-sans leading-snug whitespace-nowrap truncate">
              <span>
                {brandSheetPrefix} | {sheet.unitKey} [{localizedUnitName}] {t.conceptHeaderSuffix}
              </span>
            </div>
          </div>

          {/* Name / Date fills on one crisp line */}
          <div className="flex items-center gap-3 text-xs print:text-[11px] font-semibold text-[#102340] tracking-tight whitespace-nowrap shrink-0">
            <span className="inline-flex items-end gap-1">
              <span>{t.worksheetNameLabel}:</span>
              <span className="inline-block w-[82px] print:w-[80px] border-b border-[#8CA0BA]">
                &nbsp;
              </span>
            </span>
            <span className="inline-flex items-end gap-1">
              <span>{t.worksheetDateLabel}:</span>
              {autoDateStr ? (
                <span className="inline-block min-w-[88px] print:min-w-[86px] border-b border-[#8CA0BA] text-center font-semibold text-[#102340] px-1">
                  {autoDateStr}
                </span>
              ) : (
                <span className="inline-block w-[88px] print:w-[86px] border-b border-[#8CA0BA]">
                  &nbsp;
                </span>
              )}
            </span>
          </div>
        </div>
      </header>

      {/* Clean vertical margin where the self-study guide strip used to be */}
      <div className="h-3.5 print:h-3 shrink-0" aria-hidden="true" />

      {/* Main 6-Cut Ink-Saving Color Photocard Grid (Edge-to-edge maximal size on A4) */}
      <div className="concept-sheet-body flex-1 flex flex-col justify-between gap-2.5 print:gap-2 min-h-[820px] print:min-h-[234mm] print:h-[238mm] print:max-h-[244mm]">
        <div className="grid grid-cols-3 grid-rows-2 gap-1.5 print:gap-1.5 items-stretch">
          {sheet.cards.map(card => (
            <div
              key={card.id}
              role={isPrintStaging ? undefined : 'button'}
              tabIndex={isPrintStaging ? undefined : 0}
              onClick={() => !isPrintStaging && setZoomedCard(card)}
              onKeyDown={e => {
                if (!isPrintStaging && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  setZoomedCard(card);
                }
              }}
              title={isPrintStaging ? undefined : t.zoomCardTitle(card.title)}
              className="group relative bg-white rounded-[4px] overflow-hidden border border-dashed border-[#B6C7DE] p-0 flex items-center justify-center transition-all hover:border-[#132B4F] hover:shadow-[0_4px_14px_rgba(19,43,79,0.14)] cursor-zoom-in print:cursor-default focus:outline-none focus:ring-2 focus:ring-[#132B4F]/30"
            >
              <img
                src={card.imageSrc}
                alt={`${card.code} ${card.title}`}
                draggable={false}
                className="w-full h-full object-contain block select-none"
              />
              {!isPrintStaging && (
                <span className="no-print absolute bottom-2 right-2 w-6 h-6 rounded-full bg-[#132B4F]/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Self-Study Memo Box at bottom (expands smoothly to fill remaining A4 height) */}
        <div className="flex-1 flex flex-col rounded-[4px] border border-dashed border-[#B6C7DE] px-3 py-2 print:py-1.5 bg-[#FAFBFD] min-h-[96px]">
          <div className="flex items-center justify-between mb-1 shrink-0">
            <span className="text-[11px] print:text-[10px] font-bold text-[#132B4F]">
              {t.conceptMemoLabel}
            </span>
          </div>
          <div className="flex-1 flex items-end gap-3 min-h-0">
            <div className="flex-1 flex flex-col justify-between h-full min-h-[68px] print:min-h-[58px] pt-1">
              <div className="flex-1 flex flex-col justify-evenly gap-2.5">
                <div className="border-b border-dotted border-[#C8D8EC]" />
                <div className="border-b border-dotted border-[#C8D8EC]" />
                <div className="border-b border-dotted border-[#C8D8EC]" />
              </div>
              <div className="pt-1.5 text-[10.5px] print:text-[9px] text-[#3E5573] leading-tight">
                <span>
                  {t.conceptMoreCardsLead}{' '}
                  <strong className="font-bold text-[#132B4F]">
                    {lang === 'ko' ? 'J-man수학' : 'J-man Math'}
                  </strong>
                  <span className="ml-1 text-[9.5px] print:text-[8px] text-[#64748B]">
                    (jm.haebol.com)
                  </span>
                </span>
              </div>
            </div>

            {/* Bottom-right compact scannable QR code linking to J-man Math */}
            <a
              href={JMAN_CONCEPT_QR_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="J-man Math (jm.haebol.com)"
              className="shrink-0 self-end bg-white border border-[#D0DCEB] rounded-[4px] p-0.5 print:p-[1.5px] hover:border-[#132B4F] transition-colors"
            >
              <svg
                viewBox={`0 0 ${JMAN_QR_SVG.viewBoxSize} ${JMAN_QR_SVG.viewBoxSize}`}
                className="w-[48px] h-[48px] print:w-[13mm] print:h-[13mm] block"
                role="img"
                aria-label="J-man Math QR (jm.haebol.com)"
                shapeRendering="crispEdges"
              >
                <rect
                  width={JMAN_QR_SVG.viewBoxSize}
                  height={JMAN_QR_SVG.viewBoxSize}
                  fill="#FFFFFF"
                />
                <path d={JMAN_QR_SVG.path} fill="#102340" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <footer className="font-body mt-1.5 pt-1 flex items-center justify-end text-right text-[10.5px] font-medium text-[#64748B] print:text-[8.5px] print:text-[#475569] print:mt-1 print:pt-0.5">
        <span>{t.worksheetFooterBrand}</span>
      </footer>
    </div>
  );

  if (isPrintStaging) {
    return sheetContent;
  }

  return (
    <div className="no-print pt-1 pb-2 px-2 sm:pt-1.5 sm:pb-3 sm:px-3 max-w-[844px] mx-auto">
      <ScaledA4Sheet baseWidth={794}>{sheetContent}</ScaledA4Sheet>

      {/* Classroom Big-Screen Card Zoom Lightbox */}
      {zoomedCard && (
        <div
          onClick={() => setZoomedCard(null)}
          className="no-print fixed inset-0 z-50 bg-[#0D1E38]/70 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="relative max-w-[440px] w-full bg-white rounded-[4px] p-2.5 shadow-2xl border border-[#D0DCEB]"
          >
            <div className="flex items-center justify-between px-1 pb-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <img
                  src="/assets/zolaman-icon.png"
                  alt=""
                  className="w-5 h-5 object-contain shrink-0"
                />
                <span className="text-sm font-bold text-[#132B4F] truncate">
                  {zoomedCard.title}
                </span>
                <span className="text-[11px] font-mono text-[#6B809C] shrink-0">
                  {zoomedCard.code}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setZoomedCard(null)}
                aria-label={t.closeAria}
                className="w-7 h-7 rounded-[4px] hover:bg-[#EEF3FA] text-[#3E5573] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={zoomedCard.imageSrc}
              alt={zoomedCard.title}
              className="w-full max-h-[78vh] object-contain rounded-[4px] block mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
};
