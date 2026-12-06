/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PrintablePagePayload {
  html: string;
  hasTeacherAnswers: boolean;
  isUnifiedWorksheet?: boolean;
  isConsolidatedAnswer?: boolean;
  isSinglePageAnswer?: boolean;
}

/**
 * Multi-page or Single-page A4 Worksheet Print Utility
 * Renders each provided worksheet payload onto its own exact A4 portrait sheet
 * and triggers the browser's native print dialog directly.
 */
export function triggerMultiPagePrint(pages: PrintablePagePayload[]) {
  if (!pages.length) {
    triggerDirectPrint();
    return;
  }

  try {
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.style.visibility = 'hidden';
    document.body.appendChild(iframe);

    const iframeDoc = iframe.contentWindow?.document;
    if (iframeDoc) {
      const styles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
        .map(el => el.outerHTML)
        .join('\n');

      const isMultiPage = pages.length > 1;
      const pagesHtml = pages
        .map(
          (page, idx) => `
    <div class="worksheet-page print-sheet-page${page.isUnifiedWorksheet ? ' unified-worksheet-sheet' : ''}${page.hasTeacherAnswers ? ' has-teacher-answers' : ''}${
            page.isConsolidatedAnswer ? ' consolidated-answer-sheet' : ''
          }${page.isSinglePageAnswer ? ' single-page-answer-sheet' : ''}${idx === pages.length - 1 ? ' is-last-page' : ''}">
      ${page.html}
    </div>`
        )
        .join('\n');

      iframeDoc.open();
      iframeDoc.write(`<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <title>해볼수학</title>
    ${styles}
    <style>
      @page {
        size: A4 portrait;
        margin: 11mm 10mm;
      }
      * {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      html, body {
        background: #ffffff !important;
        color: #102340 !important;
        margin: 0 !important;
        padding: 0 !important;
        width: 100% !important;
        ${
          isMultiPage
            ? 'height: auto !important; max-height: none !important; overflow: visible !important;'
            : 'height: 100% !important; max-height: 100% !important; overflow: hidden !important;'
        }
      }
      .print-sheet-page {
        width: 100% !important;
        max-width: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
        box-shadow: none !important;
        border: none !important;
        box-sizing: border-box !important;
        page-break-inside: avoid !important;
        break-inside: avoid !important;
        display: flex !important;
        flex-direction: column !important;
        height: 273mm !important;
        max-height: 273mm !important;
        overflow: hidden !important;
        ${
          isMultiPage
            ? 'page-break-after: always !important; break-after: page !important;'
            : 'page-break-after: avoid !important; break-after: avoid !important;'
        }
      }
      .print-sheet-page.consolidated-answer-sheet:not(.single-page-answer-sheet) {
        display: block !important;
        height: auto !important;
        max-height: none !important;
        overflow: visible !important;
        page-break-inside: auto !important;
        break-inside: auto !important;
      }
      .print-sheet-page.is-last-page {
        page-break-after: avoid !important;
        break-after: avoid !important;
      }
      .print-sheet-page:not(.consolidated-answer-sheet) > header,
      .print-sheet-page:not(.consolidated-answer-sheet) > footer,
      .print-sheet-page:not(.consolidated-answer-sheet) > .teacher-answer-strip {
        flex-shrink: 0 !important;
      }
      .print-sheet-page .worksheet-grid,
      .print-sheet-page .problems-grid.grid-2x5,
      .print-sheet-page .problems-grid.grid-3x3,
      .print-sheet-page .grade2-sections-grid {
        flex: 1 1 0% !important;
        height: auto !important;
        min-height: 0 !important;
        max-height: 100% !important;
        overflow: hidden !important;
      }
      .print-sheet-page .vertical-div-workspace,
      .print-sheet-page .vertical-div-workspace-compact {
        min-height: 0 !important;
        flex: 1 1 auto !important;
      }
      .break-inside-avoid {
        break-inside: avoid !important;
        page-break-inside: avoid !important;
      }
    </style>
  </head>
  <body>
    ${pagesHtml}
  </body>
</html>`);
      iframeDoc.close();

      setTimeout(() => {
        try {
          // Final runtime overflow guard: proportionally scale any single sheet (including single-page answer sheets) that still overflows its 273mm frame
          const sheetNodes = Array.from(
            iframeDoc.querySelectorAll(
              '.print-sheet-page:not(.consolidated-answer-sheet), .print-sheet-page.single-page-answer-sheet'
            )
          ) as HTMLElement[];
          for (const sheet of sheetNodes) {
            const clientH = sheet.clientHeight;
            const scrollH = sheet.scrollHeight;
            if (clientH > 0 && scrollH > clientH + 2) {
              const minScale = sheet.classList.contains('single-page-answer-sheet') ? 0.48 : 0.82;
              const ratio = Math.max(minScale, (clientH - 2) / scrollH);
              sheet.style.transformOrigin = 'top left';
              sheet.style.transform = `scale(${ratio.toFixed(4)})`;
              sheet.style.width = `${(100 / ratio).toFixed(2)}%`;
              sheet.style.height = `${Math.ceil(clientH / ratio)}px`;
              sheet.style.maxHeight = 'none';
            }
          }

          iframe.contentWindow?.focus();
          iframe.contentWindow?.print();
        } catch {
          window.focus();
          window.print();
        } finally {
          setTimeout(() => {
            try {
              if (document.body.contains(iframe)) {
                document.body.removeChild(iframe);
              }
            } catch {}
          }, 1500);
        }
      }, 200);
      return;
    }
  } catch (e) {
    console.warn('Multi-page iframe print error, falling back to window.print:', e);
  }

  window.focus();
  window.print();
}

/**
 * Direct A4 Worksheet Print Utility (single currently visible sheet)
 */
export function triggerDirectPrint() {
  const printable = document.getElementById('printable-worksheet');
  if (printable) {
    triggerMultiPagePrint([
      {
        html: printable.innerHTML,
        hasTeacherAnswers: printable.classList.contains('has-teacher-answers'),
        isUnifiedWorksheet: printable.classList.contains('unified-worksheet-sheet'),
      },
    ]);
    return;
  }

  window.focus();
  window.print();
}
