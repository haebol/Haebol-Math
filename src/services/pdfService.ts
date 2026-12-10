/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { domToCanvas } from 'modern-screenshot';

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const A4_MARGIN_MM = 8;
const A4_TARGET_WIDTH_PX = 794;
const A4_TARGET_HEIGHT_PX = Math.round(
  (A4_TARGET_WIDTH_PX * (A4_HEIGHT_MM - A4_MARGIN_MM * 2)) / (A4_WIDTH_MM - A4_MARGIN_MM * 2)
);
const CONSOLIDATED_SPLIT_RATIO_THRESHOLD = 1.04;

const UNSUPPORTED_COLOR_FN_REGEX = /\b(?:oklch|oklab|lab|lch|color-mix|color)\(/i;
const GRADIENT_COLOR_SPACE_TEST_REGEX = /\bin\s+(?:oklch|oklab|lab|lch|srgb(?:-linear)?|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz(?:-d50|-d65)?|hsl|hwb)(?:\s+(?:shorter|longer|increasing|decreasing)\s+hue)?\s*,/i;
const GRADIENT_COLOR_SPACE_REPLACE_REGEX = /\bin\s+(?:oklch|oklab|lab|lch|srgb(?:-linear)?|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz(?:-d50|-d65)?|hsl|hwb)(?:\s+(?:shorter|longer|increasing|decreasing)\s+hue)?\s*,/gi;

const COLOR_PROPERTIES = [
  'color',
  'background-color',
  'border-top-color',
  'border-right-color',
  'border-bottom-color',
  'border-left-color',
  'outline-color',
  'text-decoration-color',
  'column-rule-color',
  'caret-color',
  'fill',
  'stroke',
  'stop-color',
  'flood-color',
  'lighting-color',
  'box-shadow',
  'text-shadow',
  'background-image',
] as const;

const TARGET_FONT_FAMILIES = new Set([
  'noto sans kr',
  'nanum gothic',
  'plus jakarta sans',
  'gowun dodum',
  'nanum brush script',
  'gaegu',
]);

const DEFAULT_SVG_FONT_STACK = "'Noto Sans KR', 'Nanum Gothic', 'Plus Jakarta Sans', sans-serif";

// Always include core ASCII, math symbols, and circled numbers when subsetting fonts
const BASELINE_MATH_CHARS =
  '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz' +
  ' +-=×÷−±<>≤≥≠≈·….,:;!?/\\|()[]{}~@#%^&*_\'"`' +
  '○□△▽◇★☆→←↑↓↔⇒⇔①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳' +
  '‘’“”ㆍ';

const PDF_CAPTURE_NORMALIZE_STYLE_ID = 'haebol-pdf-capture-normalize-style';

/**
 * Scoped strictly to `.pdf-capture-sheet` (never affects on-screen UI):
 * - Prevents 1-line footer from wrapping onto 2 lines due to subpixel font metric drift
 * - Uses `flex-basis: auto` on `.worksheet-grid > .worksheet-row` so rows containing both
 *   visual diagrams and enlarged fraction answer boxes never overflow across row dividers
 * - Keeps left/right cards in each row equal height cleanly inside the dashed grid cell
 */
const PDF_CAPTURE_NORMALIZE_CSS = `
:root, .pdf-capture-sheet {
  --font-sans: 'Noto Sans KR', 'Nanum Gothic', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif !important;
}
.pdf-capture-sheet {
  font-family: 'Noto Sans KR', 'Nanum Gothic', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  color: #102340;
  font-weight: 500;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
.pdf-capture-sheet.pdf-strip-shadow .worksheet-page {
  box-shadow: none !important;
  border: none !important;
  border-radius: 0 !important;
  padding: 0 !important;
  margin: 0 !important;
  display: flex !important;
  flex-direction: column !important;
  min-height: ${A4_TARGET_HEIGHT_PX}px !important;
  box-sizing: border-box !important;
}
.pdf-capture-sheet.pdf-strip-shadow .worksheet-page.vacation-cover-sheet {
  height: ${A4_TARGET_HEIGHT_PX}px !important;
}
.pdf-capture-sheet.pdf-strip-shadow .worksheet-page > header,
.pdf-capture-sheet.pdf-strip-shadow .worksheet-page > footer,
.pdf-capture-sheet.pdf-strip-shadow .worksheet-page > .teacher-answer-strip {
  flex-shrink: 0 !important;
}
.pdf-capture-sheet.pdf-strip-shadow .worksheet-page > footer {
  margin-top: auto !important;
  padding-top: 6px !important;
  border-top: none !important;
}
.pdf-capture-sheet.pdf-strip-shadow .worksheet-page > .worksheet-grid,
.pdf-capture-sheet.pdf-strip-shadow .worksheet-page > .problems-grid,
.pdf-capture-sheet.pdf-strip-shadow .worksheet-page > .grade2-sections-grid,
.pdf-capture-sheet.pdf-strip-shadow .worksheet-page > .concept-sheet-body {
  flex: 1 1 auto !important;
  min-height: 0 !important;
}
.pdf-capture-sheet.pdf-strip-shadow .grade2-sections-grid {
  align-content: stretch !important;
}
.pdf-capture-sheet .worksheet-page footer,
.pdf-capture-sheet .worksheet-page footer span {
  white-space: nowrap !important;
}
.pdf-capture-sheet .font-body {
  font-family: 'Gowun Dodum', -apple-system, BlinkMacSystemFont, sans-serif !important;
}
.pdf-capture-sheet .worksheet-grid > .worksheet-row,
.pdf-capture-sheet .problems-grid.grid-2x5 > .worksheet-row {
  flex-basis: auto !important;
}
.pdf-capture-sheet .worksheet-row .problem-card {
  height: auto !important;
  min-height: 100% !important;
}
.pdf-capture-sheet svg text,
.pdf-capture-sheet svg tspan {
  font-family: 'Noto Sans KR', 'Nanum Gothic', 'Plus Jakarta Sans', sans-serif;
}
`;

// Invalid XML 1.0 control characters that break SVG XML parsing
// eslint-disable-next-line no-control-regex
const XML_CONTROL_CHARS_REGEX = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;

let colorCanvasCtx: CanvasRenderingContext2D | null = null;
const colorCache = new Map<string, string>();
const fontBinaryDataUrlCache = new Map<string, Promise<string | null>>();
const imageDataUrlCache = new Map<string, Promise<string | false>>();
const externalStylesheetTextCache = new Map<string, Promise<string | null>>();

export interface A4FitRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface UnicodeRangeSpan {
  start: number;
  end: number;
}

/**
 * Computes strict aspect-ratio-preserving A4 placement within safe printable margins.
 * Guarantees no edge clipping and zero vertical/horizontal stretching.
 */
export function computeA4ContainFit(
  canvasWidth: number,
  canvasHeight: number,
  pageWidthMm = A4_WIDTH_MM,
  pageHeightMm = A4_HEIGHT_MM,
  marginMm = A4_MARGIN_MM
): A4FitRect {
  const safeW = Math.max(1, canvasWidth);
  const safeH = Math.max(1, canvasHeight);
  const availableWidth = pageWidthMm - marginMm * 2;
  const availableHeight = pageHeightMm - marginMm * 2;

  const scale = Math.min(availableWidth / safeW, availableHeight / safeH);
  const width = safeW * scale;
  const height = safeH * scale;
  const x = marginMm + (availableWidth - width) / 2;
  const y = marginMm;

  return { x, y, width, height };
}

/**
 * Parses a CSS `unicode-range` descriptor (e.g., "U+AC00-D7A3, U+0030-0039, U+21??")
 * into numeric code-point intervals.
 */
export function parseUnicodeRanges(unicodeRangeText: string): UnicodeRangeSpan[] {
  const spans: UnicodeRangeSpan[] = [];
  if (!unicodeRangeText || !unicodeRangeText.trim()) return spans;

  const tokens = unicodeRangeText.split(',');
  for (const rawToken of tokens) {
    const token = rawToken.trim().replace(/^U\+/i, '');
    if (!token) continue;

    if (token.includes('-')) {
      const [startHex, endHex] = token.split('-');
      const start = parseInt(startHex.trim(), 16);
      const end = parseInt(endHex.trim(), 16);
      if (!Number.isNaN(start) && !Number.isNaN(end) && start <= end) {
        spans.push({ start, end });
      }
    } else if (token.includes('?')) {
      const start = parseInt(token.replace(/\?/g, '0'), 16);
      const end = parseInt(token.replace(/\?/g, 'F'), 16);
      if (!Number.isNaN(start) && !Number.isNaN(end) && start <= end) {
        spans.push({ start, end });
      }
    } else {
      const code = parseInt(token, 16);
      if (!Number.isNaN(code)) {
        spans.push({ start: code, end: code });
      }
    }
  }
  return spans;
}

/**
 * Checks whether any code point in `codePoints` falls within the parsed CSS unicode-range.
 * If no unicode-range is declared on a @font-face rule, returns true so the font is included.
 */
export function unicodeRangeMatchesCodePoints(
  unicodeRangeText: string | null | undefined,
  codePoints: Set<number>
): boolean {
  if (!unicodeRangeText || !unicodeRangeText.trim()) return true;
  const spans = parseUnicodeRanges(unicodeRangeText);
  if (spans.length === 0) return true;

  for (const cp of codePoints) {
    for (let i = 0; i < spans.length; i++) {
      if (cp >= spans[i].start && cp <= spans[i].end) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Collects all unique Unicode code points used across the target DOM elements,
 * plus baseline digits, Latin letters, math operators, and circled numbers.
 */
export function collectUsedCodePoints(elements: HTMLElement[]): Set<number> {
  const codePoints = new Set<number>();

  const addText = (text: string) => {
    for (const ch of text) {
      const cp = ch.codePointAt(0);
      if (cp !== undefined && cp > 0x1f) {
        codePoints.add(cp);
      }
    }
  };

  addText(BASELINE_MATH_CHARS);
  for (const el of elements) {
    if (el.textContent) {
      addText(el.textContent);
    }
  }
  return codePoints;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode.apply(null, Array.from(chunk));
  }
  return btoa(binary);
}

async function fetchAsDataUrl(url: string, fallbackMime = 'font/woff2'): Promise<string | null> {
  const cached = fontBinaryDataUrlCache.get(url);
  if (cached) return cached;

  const task = (async () => {
    try {
      const res = await fetch(url, {
        mode: 'cors',
        credentials: 'omit',
        cache: 'force-cache',
      });
      if (!res.ok) return null;
      const contentType = res.headers.get('content-type')?.split(';')[0]?.trim() || fallbackMime;
      const buffer = await res.arrayBuffer();
      const base64 = arrayBufferToBase64(buffer);
      return `data:${contentType};base64,${base64}`;
    } catch {
      return null;
    }
  })();

  fontBinaryDataUrlCache.set(url, task);
  return task;
}

async function fetchExternalStylesheetText(href: string): Promise<string | null> {
  const cached = externalStylesheetTextCache.get(href);
  if (cached) return cached;

  const task = (async () => {
    try {
      const isSameOrigin =
        typeof window !== 'undefined' &&
        (href.startsWith('/') || href.startsWith(window.location.origin));
      const res = await fetch(href, {
        mode: isSameOrigin ? 'same-origin' : 'cors',
        credentials: isSameOrigin ? 'same-origin' : 'omit',
        cache: 'force-cache',
      });
      if (!res.ok) return null;
      return await res.text();
    } catch {
      return null;
    }
  })();

  externalStylesheetTextCache.set(href, task);
  return task;
}

/**
 * Cached image fetcher so shared assets (mascot, J-man icon, concept card PNGs)
 * are fetched and base64-encoded ONCE across a multi-page export.
 */
async function cachedImageFetchFn(url: string): Promise<string | false> {
  if (!url || url.startsWith('data:')) return url || false;
  const cached = imageDataUrlCache.get(url);
  if (cached) return cached;

  const task = (async (): Promise<string | false> => {
    try {
      const isSameOrigin =
        typeof window !== 'undefined' &&
        (url.startsWith('/') || url.startsWith(window.location.origin));
      const res = await fetch(url, {
        mode: isSameOrigin ? 'same-origin' : 'cors',
        credentials: isSameOrigin ? 'same-origin' : 'omit',
        cache: 'force-cache',
      });
      if (!res.ok) return false;
      const contentType = res.headers.get('content-type')?.split(';')[0]?.trim() || 'image/png';
      const buffer = await res.arrayBuffer();
      return `data:${contentType};base64,${arrayBufferToBase64(buffer)}`;
    } catch {
      return false;
    }
  })();

  imageDataUrlCache.set(url, task);
  return task;
}

function liveImageToDataUrlFallback(img: HTMLImageElement): string | null {
  try {
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    if (!w || !h) return null;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, w, h);
    return canvas.toDataURL('image/png');
  } catch {
    return null;
  }
}

interface ParsedFontFaceRule {
  family: string;
  weight: string;
  style: string;
  unicodeRange: string;
  srcUrl: string;
  format: string;
}

function normalizeFontFamilyName(raw: string): string {
  return raw.replace(/['"]/g, '').trim().toLowerCase();
}

function parseFontFaceBlocksFromCss(cssText: string, baseHref: string): ParsedFontFaceRule[] {
  const rules: ParsedFontFaceRule[] = [];
  const blockRegex = /@font-face\s*\{([^}]+)\}/gi;
  let match: RegExpExecArray | null;

  while ((match = blockRegex.exec(cssText)) !== null) {
    const body = match[1];
    const familyMatch = /font-family\s*:\s*([^;]+)/i.exec(body);
    const weightMatch = /font-weight\s*:\s*([^;]+)/i.exec(body);
    const styleMatch = /font-style\s*:\s*([^;]+)/i.exec(body);
    const rangeMatch = /unicode-range\s*:\s*([^;]+)/i.exec(body);
    const srcMatch = /src\s*:\s*([^;]+)/i.exec(body);

    if (!familyMatch || !srcMatch) continue;
    const rawFamily = familyMatch[1].trim();
    const normFamily = normalizeFontFamilyName(rawFamily);
    if (!TARGET_FONT_FAMILIES.has(normFamily)) continue;

    const urlRegex = /url\(\s*(['"]?)([^'")]+)\1\s*\)(?:\s*format\(\s*(['"]?)([^'")]+)\3\s*\))?/gi;
    let urlMatch: RegExpExecArray | null;
    let chosenUrl = '';
    let chosenFormat = 'woff2';

    while ((urlMatch = urlRegex.exec(srcMatch[1])) !== null) {
      const candidateUrl = urlMatch[2].trim();
      const candidateFormat = (urlMatch[4] || '').trim().toLowerCase();
      if (!chosenUrl || candidateFormat === 'woff2' || candidateUrl.endsWith('.woff2')) {
        chosenUrl = candidateUrl;
        chosenFormat = candidateFormat || (candidateUrl.endsWith('.woff2') ? 'woff2' : 'truetype');
        if (chosenFormat === 'woff2') break;
      }
    }

    if (!chosenUrl) continue;

    let resolvedUrl = chosenUrl;
    try {
      resolvedUrl = new URL(chosenUrl, baseHref).href;
    } catch {
      // Keep original url
    }

    rules.push({
      family: rawFamily.replace(/^['"]|['"]$/g, ''),
      weight: (weightMatch?.[1] || '400').trim(),
      style: (styleMatch?.[1] || 'normal').trim(),
      unicodeRange: (rangeMatch?.[1] || '').trim(),
      srcUrl: resolvedUrl,
      format: chosenFormat,
    });
  }

  return rules;
}

/**
 * Builds a compact, Unicode-subsetted @font-face CSS string with base64-inlined woff2
 * data URLs covering ONLY the characters actually used across `elements`.
 */
async function buildEmbeddedFontCss(elements: HTMLElement[]): Promise<string> {
  if (typeof document === 'undefined') return '';

  const usedCodePoints = collectUsedCodePoints(elements);
  const collectedRules: ParsedFontFaceRule[] = [];
  const processedHrefs = new Set<string>();

  for (let i = 0; i < document.styleSheets.length; i++) {
    const sheet = document.styleSheets[i];
    const href = sheet.href || window.location.href;
    let readSucceeded = false;

    try {
      const cssRules = sheet.cssRules;
      if (cssRules && cssRules.length > 0) {
        readSucceeded = true;
        for (let j = 0; j < cssRules.length; j++) {
          const rule = cssRules[j];
          if (rule.type === CSSRule.FONT_FACE_RULE) {
            const parsed = parseFontFaceBlocksFromCss(rule.cssText, href);
            collectedRules.push(...parsed);
          }
        }
      }
    } catch {
      // Cross-origin stylesheet — fall through to direct fetch below
    }

    if (readSucceeded && sheet.href) {
      processedHrefs.add(sheet.href);
    }
  }

  const linkEls = Array.from(
    document.querySelectorAll('link[rel="stylesheet"][href]')
  ) as HTMLLinkElement[];

  await Promise.all(
    linkEls.map(async (link) => {
      const href = link.href;
      if (!href || processedHrefs.has(href)) return;
      if (!href.includes('fonts.googleapis.com') && !href.startsWith(window.location.origin)) return;
      processedHrefs.add(href);
      const cssText = await fetchExternalStylesheetText(href);
      if (cssText) {
        collectedRules.push(...parseFontFaceBlocksFromCss(cssText, href));
      }
    })
  );

  if (collectedRules.length === 0) return '';

  const matchingRules = collectedRules.filter((rule) =>
    unicodeRangeMatchesCodePoints(rule.unicodeRange, usedCodePoints)
  );

  const uniqueRules: ParsedFontFaceRule[] = [];
  const seenKey = new Set<string>();
  for (const rule of matchingRules) {
    const key = `${rule.family}|${rule.weight}|${rule.style}|${rule.srcUrl}`;
    if (seenKey.has(key)) continue;
    seenKey.add(key);
    uniqueRules.push(rule);
  }

  const inlinedBlocks = await Promise.all(
    uniqueRules.map(async (rule) => {
      const dataUrl = rule.srcUrl.startsWith('data:')
        ? rule.srcUrl
        : await fetchAsDataUrl(
            rule.srcUrl,
            rule.format === 'woff2' ? 'font/woff2' : 'font/ttf'
          );
      if (!dataUrl) return '';
      const rangeLine = rule.unicodeRange ? `  unicode-range: ${rule.unicodeRange};\n` : '';
      return (
        `@font-face {\n` +
        `  font-family: '${rule.family}';\n` +
        `  font-style: ${rule.style};\n` +
        `  font-weight: ${rule.weight};\n` +
        `  src: url(${dataUrl}) format('${rule.format}');\n` +
        rangeLine +
        `}`
      );
    })
  );

  return inlinedBlocks.filter(Boolean).join('\n');
}

/**
 * Collects all same-origin application stylesheets (Tailwind v4 + index.css) verbatim
 * so the native SVG <foreignObject> uses the exact same CSS rules as the live browser
 * without freezing computed pixel widths/heights onto individual DOM elements.
 */
async function collectDocumentAppCss(): Promise<string> {
  if (typeof document === 'undefined') return '';

  const chunks: string[] = [];
  const origin = window.location.origin;

  for (let i = 0; i < document.styleSheets.length; i++) {
    const sheet = document.styleSheets[i];
    const owner = sheet.ownerNode;

    // Skip our own temporary capture normalization tag (we append it explicitly)
    if (owner instanceof HTMLElement && owner.id === PDF_CAPTURE_NORMALIZE_STYLE_ID) {
      continue;
    }

    // 1. Inline <style> tag (Vite dev Tailwind + index.css)
    if (!sheet.href && owner instanceof HTMLStyleElement) {
      const raw = owner.textContent?.trim();
      if (raw) {
        chunks.push(raw);
      }
      continue;
    }

    // 2. Same-origin external <link rel="stylesheet"> (Vite production bundle)
    if (sheet.href && sheet.href.startsWith(origin)) {
      const raw = await fetchExternalStylesheetText(sheet.href);
      if (raw && raw.trim()) {
        chunks.push(raw);
        continue;
      }
      // Fallback to CSSOM rules if fetch failed
      try {
        const rules = Array.from(sheet.cssRules).map((r) => r.cssText).join('\n');
        if (rules.trim()) chunks.push(rules);
      } catch {
        // Ignore inaccessible stylesheet
      }
    }
  }

  return chunks.join('\n');
}

function ensureNormalizationStyleTag(): void {
  if (typeof document === 'undefined') return;
  if (document.getElementById(PDF_CAPTURE_NORMALIZE_STYLE_ID)) return;
  const styleEl = document.createElement('style');
  styleEl.id = PDF_CAPTURE_NORMALIZE_STYLE_ID;
  styleEl.textContent = PDF_CAPTURE_NORMALIZE_CSS;
  document.head.appendChild(styleEl);
}

/**
 * Waits for web fonts, all descendant images (including decode()), and two layout frames
 * so off-screen staged worksheets settle completely before capture.
 */
export async function waitForRenderReadiness(elements: HTMLElement[]): Promise<void> {
  if (typeof document === 'undefined') return;

  try {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
  } catch {
    // Ignore font readiness errors
  }

  const imgs: HTMLImageElement[] = [];
  for (const el of elements) {
    imgs.push(...Array.from(el.querySelectorAll('img')));
  }

  await Promise.all(
    imgs.map(async (img) => {
      if (!img.complete) {
        await new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true });
          img.addEventListener('error', () => resolve(), { once: true });
        });
      }
      if (typeof img.decode === 'function') {
        try {
          await img.decode();
        } catch {
          // Ignore decode failure on broken/SVG images
        }
      }
    })
  );

  await new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  );
}

/**
 * Fast sanity check ensuring a captured canvas is non-zero and actually has non-white pixels drawn.
 */
function isCanvasVisuallyEmpty(canvas: HTMLCanvasElement): boolean {
  if (!canvas || canvas.width < 10 || canvas.height < 10) return true;
  try {
    const sampleW = 48;
    const sampleH = 64;
    const scratch = document.createElement('canvas');
    scratch.width = sampleW;
    scratch.height = sampleH;
    const ctx = scratch.getContext('2d', { willReadFrequently: true });
    if (!ctx) return false;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, sampleW, sampleH);
    ctx.drawImage(canvas, 0, 0, sampleW, sampleH);
    const data = ctx.getImageData(0, 0, sampleW, sampleH).data;

    let nonWhite = 0;
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];
      if (a > 10 && (r < 248 || g < 248 || b < 248)) {
        nonWhite++;
        if (nonWhite >= 6) return false;
      }
    }
    return true;
  } catch {
    return false;
  }
}

/* ============================================================================
 * Primary Pure-Stylesheet Native <svg><foreignObject> Renderer
 * ========================================================================== */

interface CaptureOptions {
  scale?: number;
  backgroundColor?: string;
  embeddedFontCss?: string;
  appCss?: string;
  stripOuterShadow?: boolean;
}

/**
 * Renders an element via a clean native SVG <foreignObject> carrying the real
 * application CSS + Unicode-subsetted base64 fonts (NO computed-style freezing on
 * individual DOM nodes). Produces 1:1 visual parity with the live browser screen.
 */
async function renderViaPureForeignObject(
  element: HTMLElement,
  options: Required<CaptureOptions>
): Promise<HTMLCanvasElement> {
  const { scale, backgroundColor, embeddedFontCss, appCss, stripOuterShadow } = options;

  ensureNormalizationStyleTag();

  const targetWidth = Math.ceil(Math.max(element.offsetWidth, element.scrollWidth, 1));
  const rootFontSize =
    window.getComputedStyle(document.documentElement).fontSize || '16px';

  // Snapshot live <img> elements & form values so we can inline them cleanly in the clone
  const liveImgs = Array.from(element.querySelectorAll('img'));
  const liveInputs = Array.from(element.querySelectorAll('input, textarea')) as Array<
    HTMLInputElement | HTMLTextAreaElement
  >;

  // Measure the exact normalized layout in an off-screen host using the live document CSS
  const measureHost = document.createElement('div');
  measureHost.className = stripOuterShadow
    ? 'pdf-capture-sheet pdf-strip-shadow'
    : 'pdf-capture-sheet';
  measureHost.style.position = 'fixed';
  measureHost.style.left = '-12000px';
  measureHost.style.top = '0';
  measureHost.style.width = `${targetWidth}px`;
  measureHost.style.background = backgroundColor;
  measureHost.style.pointerEvents = 'none';
  measureHost.style.zIndex = '-1';
  measureHost.style.margin = '0';
  measureHost.style.padding = '0';

  const targetMinHeight = Math.round(
    (targetWidth * (A4_HEIGHT_MM - A4_MARGIN_MM * 2)) / (A4_WIDTH_MM - A4_MARGIN_MM * 2)
  );
  const clonedRoot = element.cloneNode(true) as HTMLElement;
  clonedRoot.removeAttribute('id');
  clonedRoot.style.setProperty('opacity', '1', 'important');
  clonedRoot.style.setProperty('visibility', 'visible', 'important');
  clonedRoot.style.setProperty('transform', 'none', 'important');
  clonedRoot.style.setProperty('margin', '0', 'important');
  clonedRoot.style.setProperty('width', `${targetWidth}px`, 'important');
  if (stripOuterShadow) {
    clonedRoot.style.setProperty('min-height', `${targetMinHeight}px`, 'important');
  }

  // Remove any scripts or interactive-only buttons if hidden
  clonedRoot.querySelectorAll('script').forEach((s) => s.remove());

  // Preserve current input values in clone
  const clonedInputs = Array.from(clonedRoot.querySelectorAll('input, textarea')) as Array<
    HTMLInputElement | HTMLTextAreaElement
  >;
  clonedInputs.forEach((inp, idx) => {
    const live = liveInputs[idx];
    if (!live) return;
    if (inp instanceof HTMLInputElement) {
      inp.setAttribute('value', live.value);
    } else {
      inp.textContent = live.value;
    }
  });

  measureHost.appendChild(clonedRoot);
  document.body.appendChild(measureHost);

  let finalWidth = targetWidth;
  let finalHeight = Math.ceil(Math.max(element.offsetHeight, element.scrollHeight, 1));
  let svgDimensions: Array<{ width: number; height: number }> = [];

  try {
    // Force layout flush so normalized flex-basis:auto row heights settle accurately
    void measureHost.offsetHeight;
    finalWidth = Math.ceil(Math.max(clonedRoot.offsetWidth, clonedRoot.scrollWidth, targetWidth));
    finalHeight = Math.ceil(Math.max(clonedRoot.offsetHeight, clonedRoot.scrollHeight, 1));

    // Measure every nested <svg> after normalized layout
    const measuredSvgs = Array.from(clonedRoot.querySelectorAll('svg'));
    svgDimensions = measuredSvgs.map((svg) => {
      const r = svg.getBoundingClientRect();
      let w = r.width;
      let h = r.height;
      if ((w <= 0 || h <= 0) && svg.viewBox?.baseVal) {
        w = svg.viewBox.baseVal.width;
        h = svg.viewBox.baseVal.height;
      }
      return {
        width: w > 0 ? Math.round(w * 100) / 100 : 0,
        height: h > 0 ? Math.round(h * 100) / 100 : 0,
      };
    });
  } finally {
    document.body.removeChild(measureHost);
  }

  // Lock explicit width/height on responsive inline <svg> nodes lacking them and normalize SVG text font
  const clonedSvgs = Array.from(clonedRoot.querySelectorAll('svg'));
  clonedSvgs.forEach((clonedSvg, idx) => {
    const dims = svgDimensions[idx];
    if (dims && dims.width > 0 && dims.height > 0) {
      if (!clonedSvg.getAttribute('width')) {
        clonedSvg.setAttribute('width', `${dims.width}`);
      }
      if (!clonedSvg.getAttribute('height')) {
        clonedSvg.setAttribute('height', `${dims.height}`);
      }
    }
    clonedSvg.querySelectorAll('text, tspan').forEach((textEl) => {
      const currentFont = textEl.getAttribute('font-family') || '';
      if (
        !currentFont.toLowerCase().includes('noto sans kr') ||
        currentFont.toLowerCase().includes('pretendard')
      ) {
        textEl.setAttribute('font-family', DEFAULT_SVG_FONT_STACK);
      }
    });
  });

  // Inline every <img> src as a base64 data URL (required inside data:image/svg+xml)
  const clonedImgs = Array.from(clonedRoot.querySelectorAll('img'));
  await Promise.all(
    clonedImgs.map(async (clonedImg, idx) => {
      const liveImg = liveImgs[idx];
      const rawSrc = liveImg?.currentSrc || liveImg?.src || clonedImg.src;
      if (!rawSrc) return;
      if (rawSrc.startsWith('data:')) {
        clonedImg.removeAttribute('srcset');
        return;
      }
      let dataUrl = await cachedImageFetchFn(rawSrc);
      if (!dataUrl && liveImg) {
        dataUrl = liveImageToDataUrlFallback(liveImg) || false;
      }
      if (dataUrl) {
        clonedImg.removeAttribute('srcset');
        clonedImg.setAttribute('src', dataUrl);
      }
    })
  );

  // Build pure <svg><style>...</style><foreignObject>...</foreignObject></svg>
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const XHTML_NS = 'http://www.w3.org/1999/xhtml';

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('xmlns', SVG_NS);
  svg.setAttribute('width', String(finalWidth));
  svg.setAttribute('height', String(finalHeight));
  svg.setAttribute('viewBox', `0 0 ${finalWidth} ${finalHeight}`);
  svg.style.fontSize = rootFontSize;

  const styleEl = document.createElementNS(SVG_NS, 'style');
  styleEl.textContent = `${embeddedFontCss}\n${appCss}\n${PDF_CAPTURE_NORMALIZE_CSS}`;
  svg.appendChild(styleEl);

  const foreignObject = document.createElementNS(SVG_NS, 'foreignObject');
  foreignObject.setAttribute('x', '0');
  foreignObject.setAttribute('y', '0');
  foreignObject.setAttribute('width', String(finalWidth));
  foreignObject.setAttribute('height', String(finalHeight));

  const xhtmlWrapper = document.createElementNS(XHTML_NS, 'div');
  xhtmlWrapper.setAttribute('xmlns', XHTML_NS);
  xhtmlWrapper.setAttribute(
    'class',
    stripOuterShadow ? 'pdf-capture-sheet pdf-strip-shadow' : 'pdf-capture-sheet'
  );
  xhtmlWrapper.setAttribute(
    'style',
    `width:${finalWidth}px;height:${finalHeight}px;margin:0;padding:0;background:${backgroundColor};overflow:hidden;`
  );
  xhtmlWrapper.appendChild(clonedRoot);
  foreignObject.appendChild(xhtmlWrapper);
  svg.appendChild(foreignObject);

  const rawXml = new XMLSerializer()
    .serializeToString(svg)
    .replace(XML_CONTROL_CHARS_REGEX, '');
  const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(rawXml)}`;

  const img = new Image();
  img.decoding = 'async';

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Failed to decode SVG foreignObject image.'));
    img.src = svgDataUrl;
  });

  if (typeof img.decode === 'function') {
    try {
      await img.decode();
    } catch {
      // Some browsers reject decode() on already-ready SVG data URLs
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(finalWidth * scale);
  canvas.height = Math.round(finalHeight * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not obtain 2D canvas context.');
  }

  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.scale(scale, scale);
  ctx.drawImage(img, 0, 0, finalWidth, finalHeight);

  return canvas;
}

/* ============================================================================
 * Fallback html2canvas Tailwind v4 oklch/color-mix sanitizer
 * ========================================================================== */

function getColorCanvasContext(): CanvasRenderingContext2D | null {
  if (colorCanvasCtx) return colorCanvasCtx;
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  colorCanvasCtx = canvas.getContext('2d', { willReadFrequently: true });
  return colorCanvasCtx;
}

function colorStringToRgba(rawColor: string): string {
  const key = rawColor.trim();
  const cached = colorCache.get(key);
  if (cached) return cached;

  const ctx = getColorCanvasContext();
  if (!ctx) return 'rgb(0, 0, 0)';

  try {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = 'rgba(0, 0, 0, 0)';
    ctx.fillStyle = key;
    ctx.fillRect(0, 0, 1, 1);
    const data = ctx.getImageData(0, 0, 1, 1).data;
    const r = data[0];
    const g = data[1];
    const b = data[2];
    const a = data[3];

    let result: string;
    if (a === 0) {
      result = 'rgba(0, 0, 0, 0)';
    } else if (a === 255) {
      result = `rgb(${r}, ${g}, ${b})`;
    } else {
      result = `rgba(${r}, ${g}, ${b}, ${Number((a / 255).toFixed(3))})`;
    }

    colorCache.set(key, result);
    return result;
  } catch {
    return 'rgb(0, 0, 0)';
  }
}

function replaceUnsupportedColorFunctions(cssText: string): string {
  const result = cssText.replace(GRADIENT_COLOR_SPACE_REPLACE_REGEX, '');
  if (!UNSUPPORTED_COLOR_FN_REGEX.test(result)) {
    return result;
  }

  let output = '';
  let cursor = 0;

  while (cursor < result.length) {
    const slice = result.slice(cursor);
    const match = UNSUPPORTED_COLOR_FN_REGEX.exec(slice);
    if (!match || match.index === undefined) {
      output += slice;
      break;
    }

    const start = cursor + match.index;
    const prevChar = start > 0 ? result[start - 1] : '';
    if (prevChar === '-' || prevChar === '_') {
      output += result.slice(cursor, start + match[0].length);
      cursor = start + match[0].length;
      continue;
    }

    output += result.slice(cursor, start);

    const openParenIdx = start + match[0].length - 1;
    let depth = 0;
    let end = openParenIdx;
    for (let i = openParenIdx; i < result.length; i++) {
      const ch = result[i];
      if (ch === '(') depth++;
      else if (ch === ')') {
        depth--;
        if (depth === 0) {
          end = i + 1;
          break;
        }
      }
    }

    if (depth !== 0 || end <= openParenIdx) {
      output += result.slice(start);
      break;
    }

    const expr = result.slice(start, end);
    if (expr.includes('var(')) {
      output += expr;
    } else {
      output += colorStringToRgba(expr);
    }
    cursor = end;
  }

  return output;
}

function collectCustomPropertyNames(doc: Document): Set<string> {
  const names = new Set<string>();

  const walkRules = (rules: CSSRuleList | undefined) => {
    if (!rules) return;
    for (let i = 0; i < rules.length; i++) {
      const rule = rules[i];
      if ('style' in rule && rule.style) {
        const styleDecl = rule.style as CSSStyleDeclaration;
        for (let j = 0; j < styleDecl.length; j++) {
          const prop = styleDecl[j];
          if (prop.startsWith('--')) {
            names.add(prop);
          }
        }
      }
      if ('cssRules' in rule) {
        try {
          walkRules((rule as CSSGroupingRule).cssRules);
        } catch {
          // Ignore inaccessible nested rules
        }
      }
    }
  };

  for (let i = 0; i < doc.styleSheets.length; i++) {
    try {
      walkRules(doc.styleSheets[i].cssRules);
    } catch {
      // Ignore cross-origin stylesheets
    }
  }

  return names;
}

function sanitizeClonedDomForHtml2Canvas(clonedDoc: Document, clonedElement: HTMLElement): void {
  const view = clonedDoc.defaultView || window;

  const inner = clonedDoc.querySelector('.worksheet-scale-inner') as HTMLElement | null;
  if (inner) {
    inner.style.transform = 'none';
    inner.style.width = '820px';
  }
  const outer = clonedDoc.querySelector('.worksheet-scale-outer') as HTMLElement | null;
  if (outer) {
    outer.style.height = 'auto';
    outer.style.overflow = 'visible';
  }

  let ancestor: HTMLElement | null = clonedElement;
  while (ancestor && ancestor !== clonedDoc.documentElement) {
    ancestor.style.setProperty('opacity', '1', 'important');
    ancestor.style.setProperty('visibility', 'visible', 'important');
    ancestor = ancestor.parentElement;
  }

  clonedDoc.querySelectorAll('style').forEach((styleEl) => {
    const cssText = styleEl.textContent;
    if (
      cssText &&
      (UNSUPPORTED_COLOR_FN_REGEX.test(cssText) || GRADIENT_COLOR_SPACE_TEST_REGEX.test(cssText))
    ) {
      styleEl.textContent = replaceUnsupportedColorFunctions(cssText);
    }
  });

  const rootEl = clonedDoc.documentElement;
  const rootComputed = view.getComputedStyle(rootEl);
  const customProps = collectCustomPropertyNames(clonedDoc);
  customProps.forEach((propName) => {
    const val = rootComputed.getPropertyValue(propName).trim();
    if (val && UNSUPPORTED_COLOR_FN_REGEX.test(val)) {
      rootEl.style.setProperty(propName, replaceUnsupportedColorFunctions(val));
    }
  });

  const elementsToSanitize = new Set<Element>();
  elementsToSanitize.add(clonedDoc.documentElement);
  if (clonedDoc.body) elementsToSanitize.add(clonedDoc.body);

  let parentNode: Element | null = clonedElement;
  while (parentNode) {
    elementsToSanitize.add(parentNode);
    parentNode = parentNode.parentElement;
  }
  clonedElement.querySelectorAll('*').forEach((child) => {
    elementsToSanitize.add(child);
  });

  elementsToSanitize.forEach((node) => {
    if (!(node instanceof view.HTMLElement || node instanceof view.SVGElement || 'style' in node)) {
      return;
    }
    const styledNode = node as HTMLElement | SVGElement;
    const computed = view.getComputedStyle(styledNode);

    for (const prop of COLOR_PROPERTIES) {
      const value = computed.getPropertyValue(prop);
      if (!value) continue;

      if (UNSUPPORTED_COLOR_FN_REGEX.test(value) || GRADIENT_COLOR_SPACE_TEST_REGEX.test(value)) {
        const sanitized = replaceUnsupportedColorFunctions(value);
        if (UNSUPPORTED_COLOR_FN_REGEX.test(sanitized)) {
          if (prop === 'box-shadow' || prop === 'text-shadow' || prop === 'background-image') {
            styledNode.style.setProperty(prop, 'none', 'important');
          } else {
            styledNode.style.setProperty(prop, colorStringToRgba(value), 'important');
          }
        } else {
          styledNode.style.setProperty(prop, sanitized, 'important');
        }
      }
    }
  });
}

/* ============================================================================
 * Unified Multi-Tier High-Fidelity DOM-to-Canvas Renderer
 *   Tier 1: Pure-Stylesheet Native <svg><foreignObject> (exact screen parity)
 *   Tier 2: modern-screenshot fallback (with unfrozen footer span width)
 *   Tier 3: Sanitized html2canvas final safety net
 * ========================================================================== */

async function renderElementToCanvas(
  element: HTMLElement,
  options: CaptureOptions = {}
): Promise<HTMLCanvasElement> {
  const scale = options.scale ?? 2;
  const backgroundColor = options.backgroundColor ?? '#ffffff';
  const embeddedFontCss = options.embeddedFontCss ?? '';
  const appCss = options.appCss ?? (await collectDocumentAppCss());
  const stripOuterShadow = options.stripOuterShadow ?? true;

  // Tier 1: Pure-stylesheet native SVG <foreignObject>
  if (appCss) {
    try {
      const canvas = await renderViaPureForeignObject(element, {
        scale,
        backgroundColor,
        embeddedFontCss,
        appCss,
        stripOuterShadow,
      });
      if (!isCanvasVisuallyEmpty(canvas)) {
        return canvas;
      }
      console.warn('Pure foreignObject capture returned empty canvas; trying modern-screenshot.');
    } catch (err) {
      console.warn('Pure foreignObject capture failed; trying modern-screenshot:', err);
    }
  }

  // Tier 2: modern-screenshot fallback
  const layoutWidth = Math.ceil(Math.max(element.offsetWidth, element.scrollWidth, 1));
  const layoutHeight = Math.ceil(Math.max(element.offsetHeight, element.scrollHeight, 1));

  try {
    const canvas = await domToCanvas(element, {
      width: layoutWidth,
      height: layoutHeight,
      scale,
      backgroundColor,
      fetchFn: cachedImageFetchFn,
      fetch: {
        requestInit: {
          mode: 'cors',
          credentials: 'omit',
          cache: 'force-cache',
        },
      },
      font: embeddedFontCss
        ? { cssText: embeddedFontCss }
        : { preferredFormat: 'woff2' },
      features: {
        copyScrollbar: false,
        removeAbnormalAttributes: true,
        removeControlCharacter: true,
        fixSvgXmlDecode: true,
        restoreScrollPosition: false,
      },
      onCloneNode: (clonedNode) => {
        if (!(clonedNode instanceof HTMLElement)) return;
        clonedNode.style.setProperty('opacity', '1', 'important');
        clonedNode.style.setProperty('visibility', 'visible', 'important');
        clonedNode.style.setProperty('transform', 'none', 'important');
        clonedNode.style.setProperty('margin', '0', 'important');
        if (stripOuterShadow) {
          clonedNode.style.setProperty('box-shadow', 'none', 'important');
          clonedNode.style.setProperty('border', 'none', 'important');
          clonedNode.style.setProperty('border-radius', '0', 'important');
          clonedNode.style.setProperty('padding', '0', 'important');
          clonedNode.style.setProperty('display', 'flex', 'important');
          clonedNode.style.setProperty('flex-direction', 'column', 'important');
          clonedNode.style.setProperty('min-height', `${A4_TARGET_HEIGHT_PX}px`, 'important');
        }
        // Unfreeze width on footer spans so single-line footer never wraps
        clonedNode.querySelectorAll('footer span').forEach((sp) => {
          if (sp instanceof HTMLElement) {
            sp.style.setProperty('width', 'auto', 'important');
            sp.style.setProperty('inline-size', 'auto', 'important');
            sp.style.setProperty('white-space', 'nowrap', 'important');
          }
        });
      },
    });

    if (!isCanvasVisuallyEmpty(canvas)) {
      return canvas;
    }
  } catch (err) {
    console.warn('modern-screenshot fallback failed; trying html2canvas:', err);
  }

  // Tier 3: Sanitized html2canvas final fallback
  return html2canvas(element, {
    scale,
    useCORS: true,
    logging: false,
    backgroundColor,
    scrollX: 0,
    scrollY: 0,
    width: layoutWidth,
    height: layoutHeight,
    windowWidth: Math.max(layoutWidth, 1024),
    windowHeight: Math.max(layoutHeight, 1400),
    onclone: sanitizeClonedDomForHtml2Canvas,
  });
}

/**
 * Adds a rendered canvas to a jsPDF document using strict aspect-ratio-preserving
 * A4 fit and lossless PNG compression ('FAST') so Korean text, fraction bars,
 * and thin SVG strokes remain razor-sharp with zero boundary clipping.
 */
function addCanvasToPdfPage(
  pdf: jsPDF,
  canvas: HTMLCanvasElement,
  needsNewPage: boolean
): void {
  if (needsNewPage) {
    pdf.addPage();
  }
  const imgData = canvas.toDataURL('image/png');
  const rect = computeA4ContainFit(
    canvas.width,
    canvas.height,
    pdf.internal.pageSize.getWidth(),
    pdf.internal.pageSize.getHeight(),
    A4_MARGIN_MM
  );
  pdf.addImage(imgData, 'PNG', rect.x, rect.y, rect.width, rect.height, undefined, 'FAST');
}

/**
 * For very tall ConsolidatedAnswerSheet pages (e.g., 14–18 steps), cleanly splits
 * into multiple A4 pages ONLY along `.break-inside-avoid` section card boundaries
 * so no answer box, fraction, or line is ever cut across a page boundary.
 */
async function addElementWithBoundaryPagination(
  pdf: jsPDF,
  element: HTMLElement,
  embeddedFontCss: string,
  appCss: string,
  scale: number,
  hasAddedAnyPage: boolean
): Promise<number> {
  const elWidth = Math.ceil(Math.max(element.offsetWidth, element.scrollWidth, 794));
  const elHeight = Math.ceil(Math.max(element.offsetHeight, element.scrollHeight, 1));
  const availableAspect = (A4_HEIGHT_MM - A4_MARGIN_MM * 2) / (A4_WIDTH_MM - A4_MARGIN_MM * 2);
  const a4FullHeightPx = elWidth * availableAspect;

  const isTallConsolidatedAnswer =
    element.classList.contains('consolidated-answer-sheet') &&
    !element.classList.contains('single-page-answer-sheet') &&
    elHeight > a4FullHeightPx * CONSOLIDATED_SPLIT_RATIO_THRESHOLD;

  if (!isTallConsolidatedAnswer) {
    const canvas = await renderElementToCanvas(element, {
      scale,
      backgroundColor: '#ffffff',
      embeddedFontCss,
      appCss,
      stripOuterShadow: true,
    });
    addCanvasToPdfPage(pdf, canvas, hasAddedAnyPage);
    return 1;
  }

  ensureNormalizationStyleTag();

  const host = document.createElement('div');
  host.className = 'pdf-capture-sheet pdf-strip-shadow';
  host.style.position = 'fixed';
  host.style.left = '-12000px';
  host.style.top = '0';
  host.style.width = `${elWidth}px`;
  host.style.background = '#ffffff';
  host.style.pointerEvents = 'none';
  host.style.zIndex = '-1';
  document.body.appendChild(host);

  let addedPages = 0;

  try {
    // Measure exact card heights at stripped-padding PDF width so pagination matches rendered output 1:1
    const measureClone = element.cloneNode(true) as HTMLElement;
    measureClone.style.setProperty('width', `${elWidth}px`, 'important');
    measureClone.style.setProperty('min-height', '0px', 'important');
    host.appendChild(measureClone);
    void host.offsetHeight;

    const mHeaderEl = measureClone.querySelector('header');
    const mFooterEl = measureClone.querySelector('footer');
    const mCardEls = Array.from(measureClone.querySelectorAll('.break-inside-avoid')) as HTMLElement[];

    if (mCardEls.length <= 1) {
      const canvas = await renderElementToCanvas(element, {
        scale,
        backgroundColor: '#ffffff',
        embeddedFontCss,
        appCss,
        stripOuterShadow: true,
      });
      addCanvasToPdfPage(pdf, canvas, hasAddedAnyPage);
      return 1;
    }

    const headerH = mHeaderEl ? Math.ceil(mHeaderEl.getBoundingClientRect().height) + 14 : 0;
    const footerH = mFooterEl ? Math.ceil(mFooterEl.getBoundingClientRect().height) + 10 : 0;
    const maxBodyHeight = Math.max(400, a4FullHeightPx - headerH - footerH - 8);

    const cardGapPx = 8;
    const cardHeights = mCardEls.map(card => Math.ceil(card.getBoundingClientRect().height));
    const totalBodyHeight =
      cardHeights.reduce((acc, h) => acc + h, 0) + Math.max(0, cardHeights.length - 1) * cardGapPx;
    const estimatedPages = Math.max(1, Math.ceil(totalBodyHeight / maxBodyHeight));
    // Balance cards evenly across pages when splitting so no trailing page looks sparse
    const targetChunkHeight =
      estimatedPages > 1
        ? Math.min(maxBodyHeight, Math.ceil(totalBodyHeight / estimatedPages) + 32)
        : maxBodyHeight;

    const chunks: number[][] = [];
    let currentChunk: number[] = [];
    let currentHeight = 0;

    cardHeights.forEach((cardH, idx) => {
      const addedH = currentChunk.length > 0 ? cardH + cardGapPx : cardH;
      const limit = chunks.length < estimatedPages - 1 ? targetChunkHeight : maxBodyHeight;
      if (currentChunk.length > 0 && currentHeight + addedH > limit) {
        chunks.push(currentChunk);
        currentChunk = [idx];
        currentHeight = cardH;
      } else {
        currentChunk.push(idx);
        currentHeight += addedH;
      }
    });
    if (currentChunk.length > 0) {
      chunks.push(currentChunk);
    }

    for (let cIdx = 0; cIdx < chunks.length; cIdx++) {
      const chunkIndices = chunks[cIdx];
      const keepIndices = new Set(chunkIndices);
      const clone = element.cloneNode(true) as HTMLElement;
      const clonedCards = Array.from(clone.querySelectorAll('.break-inside-avoid'));
      clonedCards.forEach((cardNode, idx) => {
        if (!keepIndices.has(idx)) {
          cardNode.remove();
        }
      });

      // Gently distribute vertical gap between cards when a page is >= 60% full so the sheet fills A4 cleanly
      const cardsBody = clone.querySelector('.consolidated-cards-body') as HTMLElement | null;
      if (cardsBody && chunkIndices.length >= 3) {
        const cardsSumH = chunkIndices.reduce((sum, i) => sum + cardHeights[i], 0);
        const freeSpace = maxBodyHeight - cardsSumH;
        if (freeSpace > 0 && cardsSumH >= maxBodyHeight * 0.55) {
          const balancedGap = Math.min(
            26,
            Math.max(cardGapPx, Math.floor(freeSpace / (chunkIndices.length - 1)))
          );
          cardsBody.style.setProperty('gap', `${balancedGap}px`, 'important');
        }
      }

      host.innerHTML = '';
      host.appendChild(clone);
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

      const canvas = await renderElementToCanvas(clone, {
        scale,
        backgroundColor: '#ffffff',
        embeddedFontCss,
        appCss,
        stripOuterShadow: true,
      });

      addCanvasToPdfPage(pdf, canvas, hasAddedAnyPage || addedPages > 0);
      addedPages++;
    }
  } finally {
    document.body.removeChild(host);
  }

  return addedPages;
}

/**
 * Exports a specific worksheet DOM element to a high-resolution A4 PDF file.
 */
export async function exportElementToPdf(
  element: HTMLElement,
  fileName = '해볼누적연산_학습지.pdf'
): Promise<boolean> {
  try {
    await waitForRenderReadiness([element]);
    const [embeddedFontCss, appCss] = await Promise.all([
      buildEmbeddedFontCss([element]),
      collectDocumentAppCss(),
    ]);

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pagesAdded = await addElementWithBoundaryPagination(
      pdf,
      element,
      embeddedFontCss,
      appCss,
      2,
      false
    );

    if (pagesAdded < 1) {
      throw new Error('No pages rendered for PDF export.');
    }

    pdf.save(fileName);
    return true;
  } catch (err) {
    console.error('PDF export failed:', err);
    return false;
  }
}

/**
 * Exports multiple staged A4 worksheet DOM elements into a single multi-page A4 PDF file.
 * Ideal for creator full-unit blog distribution (all steps + consolidated answer sheet + concept sheet).
 */
export async function exportMultipleElementsToPdf(
  elements: HTMLElement[],
  fileName = '해볼수학_전단원_학습지.pdf',
  onProgress?: (current: number, total: number) => void
): Promise<boolean> {
  if (!elements.length) return false;
  try {
    await waitForRenderReadiness(elements);
    // Collect app CSS & Unicode-subsetted base64 Korean/math webfonts ONCE for all pages
    const [embeddedFontCss, appCss] = await Promise.all([
      buildEmbeddedFontCss(elements),
      collectDocumentAppCss(),
    ]);

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    let totalPdfPages = 0;

    for (let i = 0; i < elements.length; i++) {
      onProgress?.(i + 1, elements.length);
      const el = elements[i];

      const pagesAdded = await addElementWithBoundaryPagination(
        pdf,
        el,
        embeddedFontCss,
        appCss,
        2,
        totalPdfPages > 0
      );
      totalPdfPages += pagesAdded;
    }

    if (totalPdfPages < elements.length) {
      throw new Error(
        `PDF page count verification failed: expected at least ${elements.length}, got ${totalPdfPages}.`
      );
    }

    pdf.save(fileName);
    return true;
  } catch (err) {
    console.error('Multi-page PDF export failed:', err);
    return false;
  }
}

export interface PngExportItem {
  element: HTMLElement;
  fileName: string;
  /** 'fullbleed' draws edge-to-edge (e.g. watercolor cover / pre-padded sheet); 'a4_margin' adds proportional 7mm print margins */
  framing?: 'fullbleed' | 'a4_margin';
  /** Whether to strip outer screen card border/shadow/padding during DOM capture */
  stripOuterShadow?: boolean;
}

function triggerCanvasPngDownload(canvas: HTMLCanvasElement, fileName: string): Promise<void> {
  return new Promise(resolve => {
    canvas.toBlob(blob => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 1200);
        resolve();
        return;
      }
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      resolve();
    }, 'image/png');
  });
}

/**
 * Exports one or more staged A4 sheet DOM elements as crisp PNG images
 * resized to an exact target width (e.g., 600px) while strictly preserving
 * the original A4 aspect ratio (600×849px).
 */
export async function exportElementsToPngWithWidth(
  items: PngExportItem[],
  targetWidthPx: number = 600,
  options: {
    borderColor?: string;
    onProgress?: (current: number, total: number) => void;
  } = {}
): Promise<boolean> {
  if (!items.length) return false;
  const targetWidth = Math.max(100, Math.round(targetWidthPx));
  const a4TargetHeight = Math.round((targetWidth * A4_HEIGHT_MM) / A4_WIDTH_MM);
  const borderColor = options.borderColor ?? '#D0DCEB';

  try {
    const elements = items.map(it => it.element);
    await waitForRenderReadiness(elements);
    const [embeddedFontCss, appCss] = await Promise.all([
      buildEmbeddedFontCss(elements),
      collectDocumentAppCss(),
    ]);

    for (let i = 0; i < items.length; i++) {
      options.onProgress?.(i + 1, items.length);
      const item = items[i];
      const framing = item.framing ?? 'a4_margin';
      const stripOuterShadow = item.stripOuterShadow ?? (framing === 'a4_margin');

      const rawCanvas = await renderElementToCanvas(item.element, {
        scale: 2,
        backgroundColor: '#ffffff',
        embeddedFontCss,
        appCss,
        stripOuterShadow,
      });

      const outHeight =
        framing === 'a4_margin'
          ? a4TargetHeight
          : Math.round((rawCanvas.height / Math.max(1, rawCanvas.width)) * targetWidth);

      const outCanvas = document.createElement('canvas');
      outCanvas.width = targetWidth;
      outCanvas.height = outHeight;
      const ctx = outCanvas.getContext('2d');
      if (!ctx) throw new Error('Failed to create 2D canvas context for PNG export.');

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, targetWidth, outHeight);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      if (framing === 'a4_margin') {
        const marginPx = Math.round((A4_MARGIN_MM / A4_WIDTH_MM) * targetWidth);
        const availW = targetWidth - marginPx * 2;
        const availH = outHeight - marginPx * 2;
        const srcRatio = rawCanvas.width / Math.max(1, rawCanvas.height);
        const boxRatio = availW / Math.max(1, availH);
        let drawW = availW;
        let drawH = availH;
        if (srcRatio > boxRatio) {
          drawW = availW;
          drawH = availW / srcRatio;
        } else {
          drawH = availH;
          drawW = availH * srcRatio;
        }
        const drawX = marginPx + (availW - drawW) / 2;
        const drawY = marginPx;
        ctx.drawImage(rawCanvas, 0, 0, rawCanvas.width, rawCanvas.height, drawX, drawY, drawW, drawH);
      } else {
        ctx.drawImage(rawCanvas, 0, 0, rawCanvas.width, rawCanvas.height, 0, 0, targetWidth, outHeight);
      }

      if (borderColor) {
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = 1;
        ctx.strokeRect(0.5, 0.5, targetWidth - 1, outHeight - 1);
      }

      await triggerCanvasPngDownload(outCanvas, item.fileName);
      if (i < items.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 260));
      }
    }

    return true;
  } catch (err) {
    console.error('PNG width export failed:', err);
    return false;
  }
}

