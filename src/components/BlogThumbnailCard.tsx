/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { getGradeTermKorean } from '../services/blogContent';

export type BlogThumbnailVariant =
  | 'intro'
  | 'unit_cumulative'
  | 'unit_drill'
  | 'vacation'
  | 'summary';
export type BlogThumbnailThemeId = 'sky' | 'butter' | 'mint' | 'peach' | 'navy';

export interface BlogThumbnailTheme {
  id: BlogThumbnailThemeId;
  label: string;
  bg: string;
  ink: string;
  subInk: string;
  dripFill?: string;
  dripHighlight: string;
  headerEyebrow?: string;
  stickerStroke?: string;
  cardBorder?: string;
  footerBg?: string;
  heart: string;
  badgeBg: string;
  divider: string;
}

export const BLOG_THUMBNAIL_THEMES: Record<BlogThumbnailThemeId, BlogThumbnailTheme> = {
  sky: {
    id: 'sky',
    label: '하늘 블루',
    bg: '#E3EFFC',
    ink: '#1E3A5F',
    subInk: '#4A6B94',
    dripHighlight: '#365887',
    heart: '#F26B6B',
    badgeBg: '#FFE082',
    divider: '#D6E4F5',
  },
  butter: {
    id: 'butter',
    label: '버터 크림',
    bg: '#FFF0D4',
    ink: '#5B371F',
    subInk: '#8A5D3B',
    dripHighlight: '#7B4E30',
    heart: '#EE6152',
    badgeBg: '#FFD770',
    divider: '#F1DFC2',
  },
  mint: {
    id: 'mint',
    label: '민트 라떼',
    bg: '#DFF3EA',
    ink: '#1C4B3E',
    subInk: '#427566',
    dripHighlight: '#2D6B5A',
    heart: '#F06E63',
    badgeBg: '#FCE181',
    divider: '#CBE6DA',
  },
  peach: {
    id: 'peach',
    label: '피치 코코아',
    bg: '#FBD8CC',
    ink: '#5E301B',
    subInk: '#8D543A',
    dripHighlight: '#7B442A',
    heart: '#E85449',
    badgeBg: '#FAD87B',
    divider: '#EED5CA',
  },
  navy: {
    id: 'navy',
    label: '해볼 네이비',
    bg: '#132B4F',
    ink: '#132B4F',
    subInk: '#3E5E8A',
    dripFill: '#24467A',
    dripHighlight: '#78ABE6',
    headerEyebrow: '#D4E4F7',
    stickerStroke: '#09182E',
    cardBorder: '#A9C5E8',
    footerBg: '#0B1D38',
    heart: '#F26B6B',
    badgeBg: '#FFE082',
    divider: '#D0E0F4',
  },
};

export function getDefaultThemeForVariant(variant: BlogThumbnailVariant): BlogThumbnailThemeId {
  if (variant === 'intro') return 'butter';
  if (variant === 'unit_cumulative') return 'sky';
  if (variant === 'vacation') return 'peach';
  if (variant === 'summary') return 'butter';
  return 'mint';
}

function buildOutlineShadow(color: string, r = 2.4): string {
  const offsets: Array<[number, number]> = [
    [-r, 0],
    [r, 0],
    [0, -r],
    [0, r],
    [-r * 0.72, -r * 0.72],
    [r * 0.72, -r * 0.72],
    [-r * 0.72, r * 0.72],
    [r * 0.72, r * 0.72],
    [-r * 0.9, -r * 0.4],
    [r * 0.9, -r * 0.4],
    [-r * 0.9, r * 0.4],
    [r * 0.9, r * 0.4],
  ];
  return offsets.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px 0 ${color}`).join(', ');
}

export interface BlogThumbnailCardProps {
  variant: BlogThumbnailVariant;
  gradeTerm?: string;
  unitShortName?: string;
  stepCount?: number;
  vacationSheetCount?: number;
  summaryUnitCount?: number;
  customMainTitle?: string;
  customSubText?: string;
  themeId?: BlogThumbnailThemeId;
}

function getDynamicTitleFontSize(text: string): number {
  const len = text.trim().length;
  if (len <= 3) return 68;
  if (len <= 5) return 54;
  if (len <= 7) return 45;
  if (len <= 9) return 38;
  return 33;
}

function getThumbnailCopy({
  variant,
  gradeTerm = '3-2',
  unitShortName = '4. 분수',
  stepCount = 13,
  vacationSheetCount = 10,
  summaryUnitCount = 6,
  customMainTitle,
  customSubText,
}: BlogThumbnailCardProps) {
  const gradeLabel = getGradeTermKorean(gradeTerm);
  const cleanUnitTitle = unitShortName.replace(/^\d+\.\s*/, '').trim();
  const unitNoMatch = unitShortName.match(/^(\d+)\./);
  const unitBadgeText = unitNoMatch ? `${unitNoMatch[1]}단원` : '단원';

  const isIntro = variant === 'intro';
  const isCumulative = variant === 'unit_cumulative';
  const isVacation = variant === 'vacation';
  const isSummary = variant === 'summary';

  const topStickerTitle = isIntro
    ? '해볼 수학'
    : isVacation
    ? '해볼 방학연산'
    : isSummary
    ? '해볼 총정리'
    : isCumulative
    ? '해볼 누적연산'
    : '해볼 반복연산';

  const footerBadgeText = isIntro
    ? '무료사용'
    : isVacation
    ? '방학특강'
    : isSummary
    ? '학기총정리'
    : isCumulative
    ? '누적연산'
    : '반복연산';

  const footerGuideText = isIntro
    ? 'A4 한 장 10문항 · 무한 재생성'
    : isVacation
    ? '잉크절약 표지 · 핵심 종합 엄선'
    : isSummary
    ? '개념·예시·주의함정 한눈에'
    : isCumulative
    ? '선수학습 → 누적복습 → 오늘목표'
    : '오늘목표 10문항 반복 · 정답지 포함';

  const trimmedCustomTitle = customMainTitle?.trim() || '';
  const trimmedCustomSub = customSubText?.trim() || '';

  const displayUnitTitle = trimmedCustomTitle || cleanUnitTitle;
  const displayUnitSub = trimmedCustomSub || `전 ${stepCount}차시 무료 PDF 공유`;

  const displayVacationTitle = trimmedCustomTitle || '방학연산 묶음';
  const displayVacationSub =
    trimmedCustomSub || `표지 + 핵심 ${vacationSheetCount}장 + 1장 정답지`;

  const displaySummaryTitle = trimmedCustomTitle || '핵심 총정리표';
  const displaySummarySub =
    trimmedCustomSub || `전 ${summaryUnitCount}단원 A4 1장 + 총괄 9문항`;

  const displayIntroSub = trimmedCustomSub || '잊어도 괜찮아, 매일 다시 만나니까';

  const unitFontSize = getDynamicTitleFontSize(displayUnitTitle);
  const vacationFontSize = trimmedCustomTitle ? getDynamicTitleFontSize(trimmedCustomTitle) : 48;
  const summaryFontSize = trimmedCustomTitle ? getDynamicTitleFontSize(trimmedCustomTitle) : 48;

  return {
    gradeLabel,
    cleanUnitTitle: displayUnitTitle,
    displayUnitSub,
    displayVacationTitle,
    displayVacationSub,
    displaySummaryTitle,
    displaySummarySub,
    displayIntroSub,
    customIntroTitle: trimmedCustomTitle,
    unitBadgeText,
    isIntro,
    isVacation,
    isSummary,
    topStickerTitle,
    footerBadgeText,
    footerGuideText,
    unitFontSize,
    vacationFontSize,
    summaryFontSize,
    stepCount,
  };
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Pixel-perfect native HTML5 Canvas 1080x1080 PNG exporter.
 * Eliminates html2canvas's CJK baseline vertical drift so the yellow pill badge
 * and footer text are mathematically centered on the exact same midline.
 */
export async function exportBlogThumbnailToPng(
  props: BlogThumbnailCardProps,
  fileName = '해볼수학_대표이미지.png'
): Promise<boolean> {
  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const scale = 2; // 540 * 2 = 1080x1080
    const W = 540;
    const H = 540;
    const canvas = document.createElement('canvas');
    canvas.width = W * scale;
    canvas.height = H * scale;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    ctx.scale(scale, scale);

    const resolvedThemeId = props.themeId || getDefaultThemeForVariant(props.variant);
    const theme = BLOG_THUMBNAIL_THEMES[resolvedThemeId];
    const copy = getThumbnailCopy(props);
    const fontFamily = "'Noto Sans KR', 'Nanum Gothic', system-ui, -apple-system, sans-serif";

    // 1. Background pastel canvas
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, W, H);

    // 2. Top-Right Playful Dripping Glaze Accent (native vector path)
    ctx.save();
    ctx.translate(W - 196, 0);
    ctx.beginPath();
    ctx.moveTo(18, 0);
    ctx.bezierCurveTo(20, 18, 38, 22, 58, 18);
    ctx.bezierCurveTo(76, 14, 92, 12, 104, 20);
    ctx.bezierCurveTo(114, 27, 110, 52, 124, 54);
    ctx.bezierCurveTo(138, 56, 136, 32, 148, 30);
    ctx.bezierCurveTo(160, 28, 152, 72, 174, 74);
    ctx.bezierCurveTo(186, 75, 192, 64, 196, 58);
    ctx.lineTo(196, 0);
    ctx.closePath();
    ctx.fillStyle = theme.dripFill || theme.ink;
    ctx.fill();

    ctx.strokeStyle = theme.dripHighlight;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.globalAlpha = 0.75;
    ctx.beginPath();
    ctx.moveTo(122, 36);
    ctx.bezierCurveTo(122, 44, 126, 47, 128, 45);
    ctx.moveTo(168, 48);
    ctx.bezierCurveTo(168, 58, 173, 64, 177, 62);
    ctx.stroke();
    ctx.restore();

    // 3. Header Left: "해볼 클래스" + outlined sticker title
    const cardX = 74;
    const cardW = 392;
    const cardY = 122;
    const cardH = 330;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = theme.headerEyebrow || theme.ink;
    ctx.font = `800 17px ${fontFamily}`;
    ctx.fillText('해볼 클래스', cardX + 2, 46);

    ctx.font = `900 34px ${fontFamily}`;
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    ctx.lineWidth = 6.5;
    ctx.strokeStyle = theme.stickerStroke || theme.ink;
    ctx.strokeText(copy.topStickerTitle, cardX + 1, 84);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(copy.topStickerTitle, cardX + 1, 84);

    // 4. Header Right: Haebol Mandu mascot PNG
    const manduImg = await loadImage('/assets/mandu-mascot.png');
    if (manduImg) {
      const mSize = 84;
      const mX = cardX + cardW - mSize - 8;
      const mY = cardY - mSize - 10;
      const aspect = manduImg.naturalWidth / Math.max(1, manduImg.naturalHeight);
      let drawW = mSize;
      let drawH = mSize;
      if (aspect > 1) {
        drawH = mSize / aspect;
      } else {
        drawW = mSize * aspect;
      }
      ctx.drawImage(manduImg, mX + (mSize - drawW) / 2, mY + (mSize - drawH) / 2, drawW, drawH);
    }

    // 5. Center Crisp White Rounded Card
    drawRoundedRectPath(ctx, cardX, cardY, cardW, cardH, 20);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = theme.cardBorder || theme.ink;
    ctx.stroke();

    const centerX = W / 2;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (copy.isIntro) {
      ctx.fillStyle = theme.subInk;
      ctx.font = `700 18.5px ${fontFamily}`;
      ctx.fillText('초등 무료 프린트 연산 학습지 웹', centerX, cardY + 62);

      ctx.fillStyle = theme.ink;
      if (copy.customIntroTitle) {
        ctx.font = `900 ${getDynamicTitleFontSize(copy.customIntroTitle)}px ${fontFamily}`;
        ctx.fillText(copy.customIntroTitle, centerX, cardY + 162, cardW - 44);
      } else {
        ctx.font = `900 54px ${fontFamily}`;
        ctx.fillText('하루 한 장', centerX, cardY + 132);
        ctx.fillText('해볼 수학', centerX, cardY + 198);
      }

      drawRoundedRectPath(ctx, centerX - 28, cardY + 244, 56, 3.5, 2);
      ctx.fillStyle = theme.divider;
      ctx.fill();

      ctx.fillStyle = theme.subInk;
      ctx.font = `700 17px ${fontFamily}`;
      ctx.fillText(copy.displayIntroSub, centerX, cardY + 278, cardW - 36);
    } else if (copy.isVacation) {
      ctx.fillStyle = theme.subInk;
      ctx.font = `800 22px ${fontFamily}`;
      ctx.fillText(`${copy.gradeLabel} · 무료 PDF`, centerX, cardY + 74);

      ctx.fillStyle = theme.ink;
      ctx.font = `900 ${copy.vacationFontSize}px ${fontFamily}`;
      ctx.fillText(copy.displayVacationTitle, centerX, cardY + 160, cardW - 44);

      drawRoundedRectPath(ctx, centerX - 28, cardY + 224, 56, 3.5, 2);
      ctx.fillStyle = theme.divider;
      ctx.fill();

      ctx.fillStyle = theme.subInk;
      ctx.font = `800 18.5px ${fontFamily}`;
      ctx.fillText(copy.displayVacationSub, centerX, cardY + 266, cardW - 36);
    } else if (copy.isSummary) {
      ctx.fillStyle = theme.subInk;
      ctx.font = `800 22px ${fontFamily}`;
      ctx.fillText(`${copy.gradeLabel} · 무료 PDF`, centerX, cardY + 74);

      ctx.fillStyle = theme.ink;
      ctx.font = `900 ${copy.summaryFontSize}px ${fontFamily}`;
      ctx.fillText(copy.displaySummaryTitle, centerX, cardY + 160, cardW - 44);

      drawRoundedRectPath(ctx, centerX - 28, cardY + 224, 56, 3.5, 2);
      ctx.fillStyle = theme.divider;
      ctx.fill();

      ctx.fillStyle = theme.subInk;
      ctx.font = `800 18px ${fontFamily}`;
      ctx.fillText(copy.displaySummarySub, centerX, cardY + 266, cardW - 36);
    } else {
      ctx.fillStyle = theme.subInk;
      ctx.font = `800 22px ${fontFamily}`;
      ctx.fillText(`${copy.gradeLabel} · ${copy.unitBadgeText}`, centerX, cardY + 74);

      ctx.fillStyle = theme.ink;
      ctx.font = `900 ${copy.unitFontSize}px ${fontFamily}`;
      ctx.fillText(copy.cleanUnitTitle, centerX, cardY + 162, cardW - 44);

      drawRoundedRectPath(ctx, centerX - 28, cardY + 226, 56, 3.5, 2);
      ctx.fillStyle = theme.divider;
      ctx.fill();

      ctx.fillStyle = theme.subInk;
      ctx.font = `800 19.5px ${fontFamily}`;
      ctx.fillText(copy.displayUnitSub, centerX, cardY + 266, cardW - 36);
    }

    // 6. Bottom Solid Accent Footer Bar (Mathematically Centered Yellow Pill + White Text)
    const footerH = 64;
    const footerY = H - footerH;
    const footerMidY = footerY + footerH / 2;

    ctx.fillStyle = theme.footerBg || theme.ink;
    ctx.fillRect(0, footerY, W, footerH);

    // Measure pill & guide text to center the entire group cleanly
    ctx.font = `900 17px ${fontFamily}`;
    const badgeTextW = ctx.measureText(copy.footerBadgeText).width;
    const badgePadX = 16;
    const badgeW = badgeTextW + badgePadX * 2;
    const badgeH = 34;

    ctx.font = `800 18.5px ${fontFamily}`;
    const guideTextW = ctx.measureText(copy.footerGuideText).width;
    const gap = 13;

    const totalRowW = badgeW + gap + guideTextW;
    const startX = (W - totalRowW) / 2;

    // Draw yellow rounded pill
    drawRoundedRectPath(ctx, startX, footerMidY - badgeH / 2, badgeW, badgeH, badgeH / 2);
    ctx.fillStyle = theme.badgeBg;
    ctx.fill();

    // Draw badge label dead-center inside yellow pill (optical +1px for CJK middle baseline)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 17px ${fontFamily}`;
    ctx.fillStyle = theme.ink;
    ctx.fillText(copy.footerBadgeText, startX + badgeW / 2, footerMidY + 0.5);

    // Draw white guide text aligned on exact same horizontal centerline
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `800 18.5px ${fontFamily}`;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(copy.footerGuideText, startX + badgeW + gap, footerMidY + 0.5);

    // Trigger PNG download
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch (err) {
    console.error('Canvas blog thumbnail PNG export failed:', err);
    return false;
  }
}

/**
 * 540x540 square warm teacher-blog thumbnail card preview.
 * Matches exportBlogThumbnailToPng 1:1.
 */
export const BlogThumbnailCard: React.FC<BlogThumbnailCardProps> = props => {
  const { variant, themeId } = props;
  const resolvedThemeId = themeId || getDefaultThemeForVariant(variant);
  const theme = BLOG_THUMBNAIL_THEMES[resolvedThemeId];
  const copy = getThumbnailCopy(props);

  return (
    <div
      style={{
        width: 540,
        height: 540,
        backgroundColor: theme.bg,
        color: theme.ink,
        fontFamily: "'Noto Sans KR', 'Nanum Gothic', system-ui, sans-serif",
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top-Right Playful Dripping Glaze Accent */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={196}
        height={98}
        viewBox="0 0 196 98"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          pointerEvents: 'none',
          zIndex: 1,
        }}
        aria-hidden="true"
      >
        <path
          d="M 18 0 C 20 18, 38 22, 58 18 C 76 14, 92 12, 104 20 C 114 27, 110 52, 124 54 C 138 56, 136 32, 148 30 C 160 28, 152 72, 174 74 C 186 75, 192 64, 196 58 L 196 0 Z"
          fill={theme.dripFill || theme.ink}
        />
        <path
          d="M 122 36 C 122 44, 126 47, 128 45 M 168 48 C 168 58, 173 64, 177 62"
          fill="none"
          stroke={theme.dripHighlight}
          strokeWidth={3.2}
          strokeLinecap="round"
          opacity={0.75}
        />
      </svg>

      {/* Main Content Area above Bottom Bar */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          paddingTop: 22,
          paddingLeft: 56,
          paddingRight: 56,
          paddingBottom: 16,
          position: 'relative',
          zIndex: 2,
          boxSizing: 'border-box',
        }}
      >
        {/* Top Row: Left Brand Title Stack + Right Haebol Mandu */}
        <div
          style={{
            width: 392,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: 14,
            minHeight: 84,
          }}
        >
          {/* Left Title Stack */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 3,
              paddingBottom: 4,
            }}
          >
            <div
              style={{
                fontSize: 17,
                fontWeight: 800,
                color: theme.headerEyebrow || theme.ink,
                letterSpacing: '-0.02em',
                paddingLeft: 2,
              }}
            >
              해볼 클래스
            </div>
            <div
              style={{
                fontSize: 34,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '-0.03em',
                lineHeight: 1.15,
                textShadow: buildOutlineShadow(theme.stickerStroke || theme.ink, 2.5),
              }}
            >
              {copy.topStickerTitle}
            </div>
          </div>

          {/* Right Haebol Mandu Mascot */}
          <div
            style={{
              position: 'relative',
              width: 92,
              height: 84,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'flex-end',
              flexShrink: 0,
              paddingRight: 8,
            }}
          >
            <img
              src="/assets/mandu-mascot.png"
              alt="해볼 만두"
              style={{
                width: 84,
                height: 84,
                objectFit: 'contain',
                display: 'block',
                position: 'relative',
                zIndex: 2,
              }}
            />
          </div>
        </div>

        {/* Center Crisp White Rounded Card */}
        <div
          style={{
            width: 392,
            height: 330,
            backgroundColor: '#FFFFFF',
            border: `3px solid ${theme.cardBorder || theme.ink}`,
            borderRadius: 20,
            boxSizing: 'border-box',
            padding: '26px 26px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            gap: 18,
          }}
        >
          {copy.isIntro ? (
            <>
              <div
                style={{
                  fontSize: 18.5,
                  fontWeight: 700,
                  color: theme.subInk,
                  letterSpacing: '-0.02em',
                }}
              >
                초등 무료 프린트 연산 학습지 웹
              </div>

              <div
                style={{
                  fontSize: copy.customIntroTitle
                    ? getDynamicTitleFontSize(copy.customIntroTitle)
                    : 54,
                  fontWeight: 900,
                  color: theme.ink,
                  lineHeight: 1.24,
                  letterSpacing: '-0.035em',
                  wordBreak: 'keep-all',
                }}
              >
                {copy.customIntroTitle ? (
                  copy.customIntroTitle
                ) : (
                  <>
                    하루 한 장
                    <br />
                    해볼 수학
                  </>
                )}
              </div>

              <div
                style={{
                  width: 56,
                  height: 3.5,
                  backgroundColor: theme.divider,
                  borderRadius: 99,
                }}
              />

              <div
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: theme.subInk,
                  letterSpacing: '-0.02em',
                }}
              >
                {copy.displayIntroSub}
              </div>
            </>
          ) : copy.isVacation ? (
            <>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: theme.subInk,
                  letterSpacing: '-0.02em',
                }}
              >
                {copy.gradeLabel} · 무료 PDF
              </div>

              <div
                style={{
                  fontSize: copy.vacationFontSize,
                  fontWeight: 900,
                  color: theme.ink,
                  lineHeight: 1.15,
                  letterSpacing: '-0.035em',
                  wordBreak: 'keep-all',
                }}
              >
                {copy.displayVacationTitle}
              </div>

              <div
                style={{
                  width: 56,
                  height: 3.5,
                  backgroundColor: theme.divider,
                  borderRadius: 99,
                }}
              />

              <div
                style={{
                  fontSize: 18.5,
                  fontWeight: 800,
                  color: theme.subInk,
                  letterSpacing: '-0.02em',
                }}
              >
                {copy.displayVacationSub}
              </div>
            </>
          ) : copy.isSummary ? (
            <>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: theme.subInk,
                  letterSpacing: '-0.02em',
                }}
              >
                {copy.gradeLabel} · 무료 PDF
              </div>

              <div
                style={{
                  fontSize: copy.summaryFontSize,
                  fontWeight: 900,
                  color: theme.ink,
                  lineHeight: 1.15,
                  letterSpacing: '-0.035em',
                  wordBreak: 'keep-all',
                }}
              >
                {copy.displaySummaryTitle}
              </div>

              <div
                style={{
                  width: 56,
                  height: 3.5,
                  backgroundColor: theme.divider,
                  borderRadius: 99,
                }}
              />

              <div
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: theme.subInk,
                  letterSpacing: '-0.02em',
                }}
              >
                {copy.displaySummarySub}
              </div>
            </>
          ) : (
            <>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: theme.subInk,
                  letterSpacing: '-0.02em',
                }}
              >
                {copy.gradeLabel} · {copy.unitBadgeText}
              </div>

              <div
                style={{
                  fontSize: copy.unitFontSize,
                  fontWeight: 900,
                  color: theme.ink,
                  lineHeight: 1.15,
                  letterSpacing: '-0.035em',
                  wordBreak: 'keep-all',
                }}
              >
                {copy.cleanUnitTitle}
              </div>

              <div
                style={{
                  width: 56,
                  height: 3.5,
                  backgroundColor: theme.divider,
                  borderRadius: 99,
                }}
              />

              <div
                style={{
                  fontSize: 19.5,
                  fontWeight: 800,
                  color: theme.subInk,
                  letterSpacing: '-0.02em',
                }}
              >
                {copy.displayUnitSub}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom Solid Accent Footer Bar */}
      <div
        style={{
          height: 64,
          backgroundColor: theme.footerBg || theme.ink,
          padding: '0 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 13,
          boxSizing: 'border-box',
          zIndex: 2,
        }}
      >
        <div
          style={{
            height: 34,
            backgroundColor: theme.badgeBg,
            color: theme.ink,
            fontSize: 17,
            fontWeight: 900,
            padding: '0 16px',
            borderRadius: 9999,
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            lineHeight: 1,
          }}
        >
          {copy.footerBadgeText}
        </div>
        <div
          style={{
            color: '#FFFFFF',
            fontSize: 18.5,
            fontWeight: 800,
            letterSpacing: '-0.025em',
            whiteSpace: 'nowrap',
            lineHeight: 1,
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          {copy.footerGuideText}
        </div>
      </div>
    </div>
  );
};
