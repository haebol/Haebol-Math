/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MathVisualSpec } from '../types/math';

interface MathVisualExtendedSvgProps {
  spec: MathVisualSpec;
  showAnswer?: boolean;
  compact?: boolean;
}

/**
 * Extended elementary textbook-grade B&W print-safe SVG diagram renderer
 * covering 3D solids, 2D shapes/symmetry/transformations, mini charts (dot/bar/line/strip/pie),
 * stacking-cube top grids, pattern/correspondence tables, and base-ten blocks.
 */
export const MathVisualExtendedSvg: React.FC<MathVisualExtendedSvgProps> = ({
  spec,
  compact = false,
}) => {
  const strokeMain = '#18181B';
  const strokeSoft = '#64748B';
  const fillSoft = '#E2E8F0';
  const fillLight = '#F8FAFC';

  // ---------------------------------------------------------------------------
  // 1. 3D Solids (상자·직육면체, 정육면체, 원기둥, 공·구, 원뿔, 각기둥, 각뿔)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'solid-3d') {
    const hPx = compact ? 76 : 90;
    const { shape, baseSides = 4, labels, caption } = spec;

    const renderPolygonPoints = (cx: number, cy: number, rx: number, ry: number, sides: number) => {
      const pts: Array<[number, number]> = [];
      for (let i = 0; i < sides; i++) {
        const ang = (Math.PI * 2 * i) / sides - Math.PI / 2;
        pts.push([cx + rx * Math.cos(ang), cy + ry * Math.sin(ang)]);
      }
      return pts;
    };

    return (
      <div className="inline-flex flex-col items-start gap-0.5 select-none">
        <svg
          viewBox="0 0 180 104"
          style={{ height: `${hPx}px`, width: 'auto' }}
          className="block max-w-full overflow-visible"
          aria-label={`입체도형 ${shape}`}
        >
          {(shape === 'box' || shape === 'cube') && (() => {
            const w = shape === 'cube' ? 54 : 74;
            const h = shape === 'cube' ? 54 : 46;
            const dx = 22;
            const dy = -16;
            const x0 = 36;
            const y0 = 36;
            return (
              <g>
                {/* Hidden edges */}
                <line x1={x0 + dx} y1={y0 + dy} x2={x0 + dx} y2={y0 + h + dy} stroke={strokeSoft} strokeWidth={1.1} strokeDasharray="3 2.5" />
                <line x1={x0} y1={y0 + h} x2={x0 + dx} y2={y0 + h + dy} stroke={strokeSoft} strokeWidth={1.1} strokeDasharray="3 2.5" />
                <line x1={x0 + dx} y1={y0 + h + dy} x2={x0 + w + dx} y2={y0 + h + dy} stroke={strokeSoft} strokeWidth={1.1} strokeDasharray="3 2.5" />
                {/* Top face */}
                <polygon
                  points={`${x0},${y0} ${x0 + dx},${y0 + dy} ${x0 + w + dx},${y0 + dy} ${x0 + w},${y0}`}
                  fill={fillLight}
                  stroke={strokeMain}
                  strokeWidth={1.6}
                  strokeLinejoin="round"
                />
                {/* Right face */}
                <polygon
                  points={`${x0 + w},${y0} ${x0 + w + dx},${y0 + dy} ${x0 + w + dx},${y0 + h + dy} ${x0 + w},${y0 + h}`}
                  fill={fillSoft}
                  stroke={strokeMain}
                  strokeWidth={1.6}
                  strokeLinejoin="round"
                />
                {/* Front face */}
                <rect
                  x={x0}
                  y={y0}
                  width={w}
                  height={h}
                  fill="#FFFFFF"
                  fillOpacity={0.65}
                  stroke={strokeMain}
                  strokeWidth={1.6}
                  strokeLinejoin="round"
                />
                {labels?.w && (
                  <text x={x0 + w / 2} y={y0 + h + 15} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={strokeMain}>
                    {labels.w}
                  </text>
                )}
                {labels?.d && (
                  <text x={x0 + w + dx / 2 + 12} y={y0 + h + dy / 2 + 10} textAnchor="start" fontSize={11} fontWeight={600} fill={strokeMain}>
                    {labels.d}
                  </text>
                )}
                {labels?.h && (
                  <text x={x0 - 6} y={y0 + h / 2 + 4} textAnchor="end" fontSize={11.5} fontWeight={600} fill={strokeMain}>
                    {labels.h}
                  </text>
                )}
              </g>
            );
          })()}

          {shape === 'cylinder' && (
            <g>
              <path
                d="M 48 24 L 48 76 A 34 11 0 0 0 116 76 L 116 24"
                fill={fillLight}
                stroke={strokeMain}
                strokeWidth={1.6}
              />
              <path
                d="M 48 76 A 34 11 0 0 1 116 76"
                fill="none"
                stroke={strokeSoft}
                strokeWidth={1.1}
                strokeDasharray="3 2.5"
              />
              <ellipse cx={82} cy={24} rx={34} ry={11} fill="#FFFFFF" stroke={strokeMain} strokeWidth={1.6} />
              {labels?.r && (
                <>
                  <circle cx={82} cy={24} r={2.2} fill={strokeMain} />
                  <line x1={82} y1={24} x2={116} y2={24} stroke={strokeMain} strokeWidth={1.2} />
                  <text x={99} y={19} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={strokeMain}>
                    {labels.r}
                  </text>
                </>
              )}
              {labels?.dia && (
                <>
                  <line x1={48} y1={24} x2={116} y2={24} stroke={strokeMain} strokeWidth={1.2} />
                  <text x={82} y={19} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={strokeMain}>
                    {labels.dia}
                  </text>
                </>
              )}
              {labels?.h && (
                <text x={123} y={54} textAnchor="start" fontSize={11.5} fontWeight={600} fill={strokeMain}>
                  {labels.h}
                </text>
              )}
            </g>
          )}

          {shape === 'sphere' && (
            <g>
              <circle cx={82} cy={52} r={34} fill={fillLight} stroke={strokeMain} strokeWidth={1.7} />
              <ellipse cx={82} cy={52} rx={34} ry={10} fill="none" stroke={strokeSoft} strokeWidth={1.2} strokeDasharray="3 2.5" />
              <path d="M 48 52 A 34 10 0 0 0 116 52" fill="none" stroke={strokeMain} strokeWidth={1.2} />
              {(labels?.r || labels?.dia) && (
                <>
                  <circle cx={82} cy={52} r={2.4} fill={strokeMain} />
                  <line
                    x1={labels?.dia ? 48 : 82}
                    y1={52}
                    x2={116}
                    y2={52}
                    stroke={strokeMain}
                    strokeWidth={1.3}
                  />
                  <text x={labels?.dia ? 82 : 99} y={46} textAnchor="middle" fontSize={11} fontWeight={600} fill={strokeMain}>
                    {labels?.dia || labels?.r}
                  </text>
                </>
              )}
            </g>
          )}

          {shape === 'cone' && (
            <g>
              <polygon points="82,14 48,78 116,78" fill={fillLight} stroke="none" />
              <path d="M 48 78 A 34 11 0 0 0 116 78" fill={fillSoft} stroke={strokeMain} strokeWidth={1.6} />
              <path d="M 48 78 A 34 11 0 0 1 116 78" fill="none" stroke={strokeSoft} strokeWidth={1.1} strokeDasharray="3 2.5" />
              <line x1={82} y1={14} x2={48} y2={78} stroke={strokeMain} strokeWidth={1.6} />
              <line x1={82} y1={14} x2={116} y2={78} stroke={strokeMain} strokeWidth={1.6} />
              {/* Height dashed line */}
              <line x1={82} y1={14} x2={82} y2={78} stroke={strokeSoft} strokeWidth={1.1} strokeDasharray="3 2" />
              <polyline points="82,72 88,72 88,78" fill="none" stroke={strokeMain} strokeWidth={1.1} />
              {labels?.h && (
                <text x={78} y={52} textAnchor="end" fontSize={10.5} fontWeight={600} fill={strokeMain}>
                  {labels.h}
                </text>
              )}
              {labels?.slant && (
                <text x={106} y={44} textAnchor="start" fontSize={10.5} fontWeight={600} fill={strokeMain}>
                  {labels.slant}
                </text>
              )}
              {labels?.r && (
                <>
                  <line x1={82} y1={78} x2={116} y2={78} stroke={strokeMain} strokeWidth={1.2} />
                  <text x={99} y={95} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={strokeMain}>
                    {labels.r}
                  </text>
                </>
              )}
            </g>
          )}

          {shape === 'prism' && (() => {
            const topPts = renderPolygonPoints(84, 24, 34, 12, baseSides);
            const botPts = renderPolygonPoints(84, 76, 34, 12, baseSides);
            return (
              <g>
                <polygon
                  points={botPts.map(p => p.join(',')).join(' ')}
                  fill={fillSoft}
                  stroke={strokeSoft}
                  strokeWidth={1.1}
                  strokeDasharray="3 2.5"
                />
                {topPts.map((tp, i) => (
                  <line
                    key={`e-${i}`}
                    x1={tp[0]}
                    y1={tp[1]}
                    x2={botPts[i][0]}
                    y2={botPts[i][1]}
                    stroke={tp[1] < 24 ? strokeSoft : strokeMain}
                    strokeWidth={tp[1] < 24 ? 1.1 : 1.5}
                    strokeDasharray={tp[1] < 24 ? '3 2.5' : undefined}
                  />
                ))}
                {/* Visible bottom front edges */}
                {botPts.map((bp, i) => {
                  const next = botPts[(i + 1) % botPts.length];
                  if (bp[1] >= 72 || next[1] >= 72) {
                    return (
                      <line
                        key={`bf-${i}`}
                        x1={bp[0]}
                        y1={bp[1]}
                        x2={next[0]}
                        y2={next[1]}
                        stroke={strokeMain}
                        strokeWidth={1.6}
                      />
                    );
                  }
                  return null;
                })}
                <polygon
                  points={topPts.map(p => p.join(',')).join(' ')}
                  fill="#FFFFFF"
                  stroke={strokeMain}
                  strokeWidth={1.6}
                  strokeLinejoin="round"
                />
              </g>
            );
          })()}

          {shape === 'pyramid' && (() => {
            const apex: [number, number] = [84, 14];
            const botPts = renderPolygonPoints(84, 78, 36, 13, baseSides);
            return (
              <g>
                <polygon
                  points={botPts.map(p => p.join(',')).join(' ')}
                  fill={fillSoft}
                  stroke={strokeSoft}
                  strokeWidth={1.1}
                  strokeDasharray="3 2.5"
                />
                {botPts.map((bp, i) => {
                  const next = botPts[(i + 1) % botPts.length];
                  const isBack = bp[1] < 76 && next[1] < 76;
                  return (
                    <line
                      key={`pb-${i}`}
                      x1={bp[0]}
                      y1={bp[1]}
                      x2={next[0]}
                      y2={next[1]}
                      stroke={isBack ? strokeSoft : strokeMain}
                      strokeWidth={isBack ? 1.1 : 1.6}
                      strokeDasharray={isBack ? '3 2.5' : undefined}
                    />
                  );
                })}
                {botPts.map((bp, i) => (
                  <line
                    key={`pe-${i}`}
                    x1={apex[0]}
                    y1={apex[1]}
                    x2={bp[0]}
                    y2={bp[1]}
                    stroke={bp[1] < 74 ? strokeSoft : strokeMain}
                    strokeWidth={bp[1] < 74 ? 1.1 : 1.6}
                    strokeDasharray={bp[1] < 74 ? '3 2.5' : undefined}
                  />
                ))}
              </g>
            );
          })()}
        </svg>
        {caption && (
          <span className="text-[11px] font-medium text-slate-600">{caption}</span>
        )}
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 2. 2D Shapes, Comparison Bars, Grids, Symmetry, Transformations
  // ---------------------------------------------------------------------------
  if (spec.kind === 'shape-2d-set') {
    if (spec.variant === 'compare-bars' && spec.bars) {
      const rows = spec.bars;
      const svgH = rows.length * 24 + 12;
      return (
        <svg
          viewBox={`0 0 210 ${svgH}`}
          style={{ height: `${Math.min(compact ? 68 : 82, svgH)}px`, width: 'auto' }}
          className="block max-w-full overflow-visible select-none"
          aria-label="길이 비교 막대"
        >
          <line x1={32} y1={4} x2={32} y2={svgH - 4} stroke={strokeSoft} strokeWidth={1.2} strokeDasharray="3 2" />
          {rows.map((bar, idx) => {
            const y = 8 + idx * 24;
            const w = Math.max(28, Math.min(162, bar.length * 16));
            return (
              <g key={bar.label}>
                <text x={24} y={y + 13} textAnchor="end" fontSize={12} fontWeight={700} fill={strokeMain}>
                  {bar.label}
                </text>
                <rect
                  x={32}
                  y={y}
                  width={w}
                  height={16}
                  rx={3}
                  fill={idx % 2 === 0 ? fillLight : fillSoft}
                  stroke={strokeMain}
                  strokeWidth={1.5}
                />
              </g>
            );
          })}
        </svg>
      );
    }

    if (spec.variant === 'area-grid' && spec.grids) {
      const cell = 14;
      let offsetX = 12;
      return (
        <svg
          viewBox="0 0 220 84"
          style={{ height: `${compact ? 68 : 80}px`, width: 'auto' }}
          className="block max-w-full overflow-visible select-none"
          aria-label="넓이 비교 격자"
        >
          {spec.grids.map(g => {
            const x0 = offsetX;
            const gw = g.cols * cell;
            const gh = g.rows * cell;
            const y0 = 18;
            offsetX += gw + 30;
            return (
              <g key={g.label}>
                <text x={x0 + gw / 2} y={13} textAnchor="middle" fontSize={12} fontWeight={700} fill={strokeMain}>
                  {g.label}
                </text>
                <rect x={x0} y={y0} width={gw} height={gh} fill={fillLight} stroke={strokeMain} strokeWidth={1.6} />
                {Array.from({ length: g.cols - 1 }).map((_, ci) => (
                  <line
                    key={`c-${ci}`}
                    x1={x0 + (ci + 1) * cell}
                    y1={y0}
                    x2={x0 + (ci + 1) * cell}
                    y2={y0 + gh}
                    stroke={strokeSoft}
                    strokeWidth={0.9}
                  />
                ))}
                {Array.from({ length: g.rows - 1 }).map((_, ri) => (
                  <line
                    key={`r-${ri}`}
                    x1={x0}
                    y1={y0 + (ri + 1) * cell}
                    x2={x0 + gw}
                    y2={y0 + (ri + 1) * cell}
                    stroke={strokeSoft}
                    strokeWidth={0.9}
                  />
                ))}
              </g>
            );
          })}
        </svg>
      );
    }

    if (spec.variant === 'cup-fill' && spec.cups) {
      let xCursor = 18;
      return (
        <svg
          viewBox="0 0 220 86"
          style={{ height: `${compact ? 68 : 80}px`, width: 'auto' }}
          className="block max-w-full overflow-visible select-none"
          aria-label="담을 수 있는 양 비교"
        >
          {spec.cups.map(cup => {
            const x0 = xCursor;
            const yBottom = 68;
            const yTop = yBottom - cup.height;
            const fillH = Math.round(cup.height * (cup.fillRatio ?? 0.65));
            xCursor += cup.width + 26;
            return (
              <g key={cup.label}>
                <rect
                  x={x0}
                  y={yBottom - fillH}
                  width={cup.width}
                  height={fillH}
                  fill={fillSoft}
                  stroke="none"
                />
                <path
                  d={`M ${x0} ${yTop} L ${x0} ${yBottom} L ${x0 + cup.width} ${yBottom} L ${x0 + cup.width} ${yTop}`}
                  fill="none"
                  stroke={strokeMain}
                  strokeWidth={1.7}
                  strokeLinejoin="round"
                />
                <text x={x0 + cup.width / 2} y={82} textAnchor="middle" fontSize={12} fontWeight={700} fill={strokeMain}>
                  {cup.label}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    if (spec.variant === 'shape-gallery' && spec.shapes) {
      const slotW = 54;
      const totalW = spec.shapes.length * slotW + 8;
      const drawPoly = (cx: number, cy: number, r: number, sides: number) => {
        const pts: string[] = [];
        for (let i = 0; i < sides; i++) {
          const a = (Math.PI * 2 * i) / sides - Math.PI / 2;
          pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
        }
        return pts.join(' ');
      };
      return (
        <svg
          viewBox={`0 0 ${totalW} 76`}
          style={{ height: `${compact ? 62 : 74}px`, width: 'auto' }}
          className="block max-w-full overflow-visible select-none"
          aria-label="여러 가지 도형 보기"
        >
          {spec.shapes.map((item, idx) => {
            const cx = 4 + idx * slotW + slotW / 2;
            const cy = 32;
            return (
              <g key={item.label}>
                {item.type === 'circle' && (
                  <circle cx={cx} cy={cy} r={18} fill={fillLight} stroke={strokeMain} strokeWidth={1.6} />
                )}
                {item.type === 'triangle' && (
                  <polygon points={`${cx},${cy - 18} ${cx - 19},${cy + 16} ${cx + 19},${cy + 16}`} fill={fillLight} stroke={strokeMain} strokeWidth={1.6} strokeLinejoin="round" />
                )}
                {item.type === 'square' && (
                  <rect x={cx - 16} y={cy - 16} width={32} height={32} fill={fillLight} stroke={strokeMain} strokeWidth={1.6} />
                )}
                {item.type === 'rect' && (
                  <rect x={cx - 21} y={cy - 13} width={42} height={26} fill={fillLight} stroke={strokeMain} strokeWidth={1.6} />
                )}
                {item.type === 'pentagon' && (
                  <polygon points={drawPoly(cx, cy, 19, 5)} fill={fillLight} stroke={strokeMain} strokeWidth={1.6} strokeLinejoin="round" />
                )}
                {item.type === 'hexagon' && (
                  <polygon points={drawPoly(cx, cy, 19, 6)} fill={fillLight} stroke={strokeMain} strokeWidth={1.6} strokeLinejoin="round" />
                )}
                {item.type === 'box' && (
                  <g>
                    <polygon points={`${cx - 15},${cy - 8} ${cx - 6},${cy - 16} ${cx + 18},${cy - 16} ${cx + 9},${cy - 8}`} fill={fillLight} stroke={strokeMain} strokeWidth={1.4} />
                    <polygon points={`${cx + 9},${cy - 8} ${cx + 18},${cy - 16} ${cx + 18},${cy + 8} ${cx + 9},${cy + 16}`} fill={fillSoft} stroke={strokeMain} strokeWidth={1.4} />
                    <rect x={cx - 15} y={cy - 8} width={24} height={24} fill="#FFFFFF" stroke={strokeMain} strokeWidth={1.4} />
                  </g>
                )}
                {item.type === 'cylinder' && (
                  <g>
                    <path d={`M ${cx - 14} ${cy - 12} L ${cx - 14} ${cy + 12} A 14 5 0 0 0 ${cx + 14} ${cy + 12} L ${cx + 14} ${cy - 12}`} fill={fillLight} stroke={strokeMain} strokeWidth={1.4} />
                    <ellipse cx={cx} cy={cy - 12} rx={14} ry={5} fill="#FFFFFF" stroke={strokeMain} strokeWidth={1.4} />
                  </g>
                )}
                {item.type === 'sphere' && (
                  <g>
                    <circle cx={cx} cy={cy} r={17} fill={fillLight} stroke={strokeMain} strokeWidth={1.5} />
                    <ellipse cx={cx} cy={cy} rx={17} ry={5} fill="none" stroke={strokeSoft} strokeWidth={1} strokeDasharray="2 2" />
                  </g>
                )}
                <text x={cx} y={67} textAnchor="middle" fontSize={12} fontWeight={700} fill={strokeMain}>
                  {item.label}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    if (spec.variant === 'triangle-props') {
      const { triType = 'isosceles', sideLabels = [], angleLabels = [] } = spec;
      const pts =
        triType === 'right'
          ? '36,16 36,78 136,78'
          : triType === 'obtuse'
          ? '26,20 56,78 152,78'
          : triType === 'equilateral'
          ? '90,14 48,80 132,80'
          : '90,12 40,80 140,80';
      return (
        <svg
          viewBox="0 0 180 96"
          style={{ height: `${compact ? 74 : 86}px`, width: 'auto' }}
          className="block max-w-full overflow-visible select-none"
          aria-label="삼각형 도형"
        >
          <polygon points={pts} fill={fillLight} stroke={strokeMain} strokeWidth={1.7} strokeLinejoin="round" />
          {triType === 'right' && (
            <polyline points="36,68 46,68 46,78" fill="none" stroke={strokeMain} strokeWidth={1.3} />
          )}
          {(triType === 'isosceles' || triType === 'equilateral') && (
            <>
              <line x1={61} y1={45} x2={69} y2={50} stroke={strokeMain} strokeWidth={1.4} />
              <line x1={119} y1={45} x2={111} y2={50} stroke={strokeMain} strokeWidth={1.4} />
            </>
          )}
          {sideLabels[0] && (
            <text x={54} y={44} textAnchor="end" fontSize={11.5} fontWeight={600} fill={strokeMain}>
              {sideLabels[0]}
            </text>
          )}
          {sideLabels[1] && (
            <text x={126} y={44} textAnchor="start" fontSize={11.5} fontWeight={600} fill={strokeMain}>
              {sideLabels[1]}
            </text>
          )}
          {sideLabels[2] && (
            <text x={90} y={93} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={strokeMain}>
              {sideLabels[2]}
            </text>
          )}
          {angleLabels[0] && (
            <text x={90} y={34} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1D4ED8">
              {angleLabels[0]}
            </text>
          )}
          {angleLabels[1] && (
            <text x={58} y={73} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1D4ED8">
              {angleLabels[1]}
            </text>
          )}
          {angleLabels[2] && (
            <text x={122} y={73} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1D4ED8">
              {angleLabels[2]}
            </text>
          )}
        </svg>
      );
    }

    if (spec.variant === 'quad-props') {
      const { quadType = 'parallelogram', sideLabels = [], angleLabels = [] } = spec;
      if (quadType === 'perpendicular') {
        return (
          <svg viewBox="0 0 180 86" style={{ height: `${compact ? 68 : 78}px`, width: 'auto' }} className="block max-w-full overflow-visible select-none">
            <line x1={20} y1={58} x2={160} y2={58} stroke={strokeMain} strokeWidth={1.7} />
            <line x1={90} y1={12} x2={90} y2={76} stroke={strokeMain} strokeWidth={1.7} />
            <polyline points="90,46 102,46 102,58" fill="none" stroke={strokeMain} strokeWidth={1.3} />
            <text x={148} y={52} fontSize={11.5} fontWeight={600} fill={strokeMain}>가</text>
            <text x={98} y={22} fontSize={11.5} fontWeight={600} fill={strokeMain}>나</text>
          </svg>
        );
      }
      if (quadType === 'parallel') {
        return (
          <svg viewBox="0 0 180 86" style={{ height: `${compact ? 68 : 78}px`, width: 'auto' }} className="block max-w-full overflow-visible select-none">
            <line x1={18} y1={24} x2={162} y2={24} stroke={strokeMain} strokeWidth={1.7} />
            <line x1={18} y1={66} x2={162} y2={66} stroke={strokeMain} strokeWidth={1.7} />
            <line x1={88} y1={24} x2={88} y2={66} stroke="#1D4ED8" strokeWidth={1.4} strokeDasharray="3 2" />
            <polyline points="88,58 96,58 96,66" fill="none" stroke={strokeMain} strokeWidth={1.2} />
            {sideLabels[0] && (
              <text x={98} y={49} fontSize={11.5} fontWeight={700} fill="#1D4ED8">{sideLabels[0]}</text>
            )}
          </svg>
        );
      }
      const poly =
        quadType === 'trapezoid'
          ? '56,20 124,20 150,74 30,74'
          : quadType === 'rhombus'
          ? '90,12 146,46 90,80 34,46'
          : '50,20 148,20 126,74 28,74';
      return (
        <svg viewBox="0 0 180 94" style={{ height: `${compact ? 72 : 84}px`, width: 'auto' }} className="block max-w-full overflow-visible select-none">
          <polygon points={poly} fill={fillLight} stroke={strokeMain} strokeWidth={1.7} strokeLinejoin="round" />
          {sideLabels[0] && (
            <text x={96} y={14} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={strokeMain}>{sideLabels[0]}</text>
          )}
          {sideLabels[1] && (
            <text x={144} y={50} textAnchor="start" fontSize={11.5} fontWeight={600} fill={strokeMain}>{sideLabels[1]}</text>
          )}
          {sideLabels[2] && (
            <text x={84} y={90} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={strokeMain}>{sideLabels[2]}</text>
          )}
          {sideLabels[3] && (
            <text x={32} y={50} textAnchor="end" fontSize={11.5} fontWeight={600} fill={strokeMain}>{sideLabels[3]}</text>
          )}
          {angleLabels[0] && (
            <text x={56} y={66} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1D4ED8">{angleLabels[0]}</text>
          )}
          {angleLabels[1] && (
            <text x={122} y={35} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1D4ED8">{angleLabels[1]}</text>
          )}
        </svg>
      );
    }

    if (spec.variant === 'grid-transform') {
      const cell = 16;
      const gSize = cell * 4;
      const opLabel =
        spec.transformOp === 'flip-h'
          ? '오른쪽으로 뒤집기'
          : spec.transformOp === 'flip-v'
          ? '아래쪽으로 뒤집기'
          : spec.transformOp === 'rotate-90-cw'
          ? '시계 방향 90° 돌리기'
          : spec.transformOp === 'rotate-180'
          ? '180° 돌리기'
          : '오른쪽으로 밀기';
      return (
        <svg viewBox="0 0 216 78" style={{ height: `${compact ? 64 : 74}px`, width: 'auto' }} className="block max-w-full overflow-visible select-none">
          {/* 4x4 Grid */}
          <rect x={10} y={8} width={gSize} height={gSize} fill="#FFFFFF" stroke={strokeMain} strokeWidth={1.4} />
          {[1, 2, 3].map(i => (
            <React.Fragment key={i}>
              <line x1={10 + i * cell} y1={8} x2={10 + i * cell} y2={8 + gSize} stroke="#CBD5E1" strokeWidth={0.9} />
              <line x1={10} y1={8 + i * cell} x2={10 + gSize} y2={8 + i * cell} stroke="#CBD5E1" strokeWidth={0.9} />
            </React.Fragment>
          ))}
          {/* Asymmetric L-shape inside grid */}
          <polygon
            points={`${10 + cell},${8 + cell} ${10 + cell * 2},${8 + cell} ${10 + cell * 2},${8 + cell * 2} ${10 + cell * 3},${8 + cell * 2} ${10 + cell * 3},${8 + cell * 3} ${10 + cell},${8 + cell * 3}`}
            fill={fillSoft}
            stroke={strokeMain}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
          {/* Arrow + Operation label */}
          <line x1={84} y1={40} x2={122} y2={40} stroke={strokeMain} strokeWidth={1.5} />
          <polygon points="126,40 118,36 118,44" fill={strokeMain} />
          <text x={105} y={32} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1D4ED8">
            {opLabel}
          </text>
          {/* Result placeholder box */}
          <rect x={136} y={8} width={gSize} height={gSize} rx={4} fill={fillLight} stroke={strokeSoft} strokeWidth={1.3} strokeDasharray="3 2" />
          <text x={136 + gSize / 2} y={44} textAnchor="middle" fontSize={14} fontWeight={700} fill={strokeSoft}>?</text>
        </svg>
      );
    }

    if (spec.variant === 'symmetry') {
      const isLine = spec.symMode !== 'point';
      return (
        <svg viewBox="0 0 180 88" style={{ height: `${compact ? 70 : 80}px`, width: 'auto' }} className="block max-w-full overflow-visible select-none">
          {isLine ? (
            <>
              <polygon points="90,14 40,42 54,74 90,74 126,74 140,42" fill={fillLight} stroke={strokeMain} strokeWidth={1.6} strokeLinejoin="round" />
              <line x1={90} y1={4} x2={90} y2={84} stroke="#DC2626" strokeWidth={1.4} strokeDasharray="4 2.5" />
              {spec.symLabels?.left && (
                <text x={34} y={40} textAnchor="end" fontSize={11} fontWeight={600} fill={strokeMain}>{spec.symLabels.left}</text>
              )}
              {spec.symLabels?.right && (
                <text x={146} y={40} textAnchor="start" fontSize={11} fontWeight={700} fill="#1D4ED8">{spec.symLabels.right}</text>
              )}
            </>
          ) : (
            <>
              <polygon points="56,18 148,18 124,72 32,72" fill={fillLight} stroke={strokeMain} strokeWidth={1.6} strokeLinejoin="round" />
              <circle cx={90} cy={45} r={3} fill="#DC2626" />
              <text x={96} y={43} fontSize={10.5} fontWeight={700} fill="#DC2626">O</text>
              {spec.symLabels?.top && (
                <text x={102} y={13} textAnchor="middle" fontSize={11} fontWeight={600} fill={strokeMain}>{spec.symLabels.top}</text>
              )}
              {spec.symLabels?.bottom && (
                <text x={78} y={85} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1D4ED8">{spec.symLabels.bottom}</text>
              )}
            </>
          )}
        </svg>
      );
    }

    if (spec.variant === 'regular-polygon') {
      const sides = spec.polySides ?? 5;
      const cx = 80;
      const cy = 44;
      const r = 30;
      const pts: Array<[number, number]> = [];
      for (let i = 0; i < sides; i++) {
        const a = (Math.PI * 2 * i) / sides - Math.PI / 2;
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      }
      return (
        <svg viewBox="0 0 164 88" style={{ height: `${compact ? 70 : 80}px`, width: 'auto' }} className="block max-w-full overflow-visible select-none">
          <polygon
            points={pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}
            fill={fillLight}
            stroke={strokeMain}
            strokeWidth={1.7}
            strokeLinejoin="round"
          />
          {spec.showDiagonals &&
            pts.map((p1, i) =>
              pts.map((p2, j) => {
                if (j <= i + 1 || (i === 0 && j === sides - 1)) return null;
                return (
                  <line
                    key={`d-${i}-${j}`}
                    x1={p1[0]}
                    y1={p1[1]}
                    x2={p2[0]}
                    y2={p2[1]}
                    stroke={strokeSoft}
                    strokeWidth={1}
                    strokeDasharray="2.5 2"
                  />
                );
              })
            )}
          {spec.polySideLabel && (
            <text x={122} y={48} textAnchor="start" fontSize={11.5} fontWeight={600} fill={strokeMain}>
              한 변: {spec.polySideLabel}
            </text>
          )}
        </svg>
      );
    }
  }

  // ---------------------------------------------------------------------------
  // 3. Mini Charts (○ 그래프, 막대그래프, 꺾은선그래프, 띠그래프, 원그래프)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'chart-mini') {
    const { chartType, items, title, unit = '', yStep } = spec;

    if (chartType === 'strip') {
      const total = items.reduce((s, it) => s + it.value, 0) || 100;
      const fills = ['#E2E8F0', '#F8FAFC', '#CBD5E1', '#F1F5F9', '#94A3B8'];
      let curX = 12;
      const barW = 200;
      return (
        <div className="inline-flex flex-col items-start gap-0.5 select-none">
          {title && <div className="text-[11px] font-bold text-slate-700">{title}</div>}
          <svg viewBox="0 0 226 62" style={{ height: `${compact ? 54 : 62}px`, width: 'auto' }} className="block max-w-full overflow-visible">
            {[0, 20, 40, 60, 80, 100].map(pct => {
              const x = 12 + (barW * pct) / 100;
              return (
                <g key={pct}>
                  <line x1={x} y1={14} x2={x} y2={19} stroke={strokeSoft} strokeWidth={1} />
                  <text x={x} y={11} textAnchor="middle" fontSize={8.5} fill={strokeSoft}>{pct}%</text>
                </g>
              );
            })}
            {items.map((it, idx) => {
              const w = (barW * it.value) / total;
              const x0 = curX;
              curX += w;
              return (
                <g key={it.label}>
                  <rect x={x0} y={19} width={w} height={28} fill={fills[idx % fills.length]} stroke={strokeMain} strokeWidth={1.3} />
                  {w >= 26 && (
                    <>
                      <text x={x0 + w / 2} y={31} textAnchor="middle" fontSize={9} fontWeight={700} fill={strokeMain}>{it.label}</text>
                      <text x={x0 + w / 2} y={42} textAnchor="middle" fontSize={8.5} fontWeight={600} fill="#334155">{it.value}%</text>
                    </>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      );
    }

    if (chartType === 'pie') {
      const total = items.reduce((s, it) => s + it.value, 0) || 100;
      const cx = 50;
      const cy = 46;
      const r = 34;
      const fills = ['#E2E8F0', '#FFFFFF', '#CBD5E1', '#F1F5F9', '#94A3B8'];
      let acc = 0;
      return (
        <svg viewBox="0 0 210 92" style={{ height: `${compact ? 74 : 84}px`, width: 'auto' }} className="block max-w-full overflow-visible select-none">
          {items.map((it, idx) => {
            const startAng = (acc / total) * Math.PI * 2 - Math.PI / 2;
            acc += it.value;
            const endAng = (acc / total) * Math.PI * 2 - Math.PI / 2;
            const large = it.value / total > 0.5 ? 1 : 0;
            const x1 = cx + r * Math.cos(startAng);
            const y1 = cy + r * Math.sin(startAng);
            const x2 = cx + r * Math.cos(endAng);
            const y2 = cy + r * Math.sin(endAng);
            return (
              <path
                key={it.label}
                d={`M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`}
                fill={fills[idx % fills.length]}
                stroke={strokeMain}
                strokeWidth={1.3}
              />
            );
          })}
          {/* Legend on right */}
          {items.map((it, idx) => (
            <g key={`lg-${it.label}`} transform={`translate(98, ${16 + idx * 17})`}>
              <rect x={0} y={-8} width={10} height={10} fill={fills[idx % fills.length]} stroke={strokeMain} strokeWidth={1} />
              <text x={15} y={1} fontSize={10} fontWeight={600} fill={strokeMain}>
                {it.label} ({it.value}%)
              </text>
            </g>
          ))}
        </svg>
      );
    }

    // Dot, Bar, or Line Chart
    const maxRaw = Math.max(...items.map(i => i.value), 1);
    const step = yStep ?? (maxRaw <= 6 ? 1 : maxRaw <= 20 ? 5 : 10);
    const maxTick = Math.ceil(maxRaw / step) * step;
    const ticks: number[] = [];
    for (let v = 0; v <= maxTick; v += step) ticks.push(v);

    const chartLeft = 32;
    const chartRight = 204;
    const chartTop = 14;
    const chartBottom = 76;
    const chartW = chartRight - chartLeft;
    const chartH = chartBottom - chartTop;
    const colW = chartW / items.length;
    const yOf = (val: number) => chartBottom - (val / maxTick) * chartH;

    return (
      <div className="inline-flex flex-col items-start gap-0.5 select-none">
        {title && (
          <div className="text-[10.5px] font-bold text-slate-700">
            {title} {unit ? `(${unit})` : ''}
          </div>
        )}
        <svg viewBox="0 0 214 96" style={{ height: `${compact ? 74 : 86}px`, width: 'auto' }} className="block max-w-full overflow-visible">
          {/* Horizontal gridlines & Y ticks */}
          {ticks.map(t => {
            const y = yOf(t);
            return (
              <g key={t}>
                <line x1={chartLeft} y1={y} x2={chartRight} y2={y} stroke={t === 0 ? strokeMain : '#CBD5E1'} strokeWidth={t === 0 ? 1.4 : 0.8} />
                <text x={chartLeft - 5} y={y + 3.5} textAnchor="end" fontSize={9} fontWeight={600} fill={strokeSoft}>
                  {t}
                </text>
              </g>
            );
          })}
          <line x1={chartLeft} y1={chartTop} x2={chartLeft} y2={chartBottom} stroke={strokeMain} strokeWidth={1.4} />

          {/* Bar chart */}
          {chartType === 'bar' &&
            items.map((it, idx) => {
              const cx = chartLeft + idx * colW + colW / 2;
              const bw = Math.min(24, colW * 0.56);
              const y = yOf(it.value);
              return (
                <g key={it.label}>
                  <rect x={cx - bw / 2} y={y} width={bw} height={chartBottom - y} fill={fillSoft} stroke={strokeMain} strokeWidth={1.3} />
                  <text x={cx} y={chartBottom + 13} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={strokeMain}>{it.label}</text>
                </g>
              );
            })}

          {/* Dot (○) graph */}
          {chartType === 'dot' &&
            items.map((it, idx) => {
              const cx = chartLeft + idx * colW + colW / 2;
              const r = Math.min(5, (chartH / maxTick) * 0.36);
              return (
                <g key={it.label}>
                  {Array.from({ length: it.value }).map((_, di) => {
                    const cy = yOf(di + 0.5);
                    return (
                      <circle key={di} cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke={strokeMain} strokeWidth={1.4} />
                    );
                  })}
                  <text x={cx} y={chartBottom + 13} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={strokeMain}>{it.label}</text>
                </g>
              );
            })}

          {/* Line chart */}
          {chartType === 'line' && (
            <>
              <polyline
                points={items
                  .map((it, idx) => `${(chartLeft + idx * colW + colW / 2).toFixed(1)},${yOf(it.value).toFixed(1)}`)
                  .join(' ')}
                fill="none"
                stroke="#1D4ED8"
                strokeWidth={1.9}
                className="print:stroke-black"
              />
              {items.map((it, idx) => {
                const cx = chartLeft + idx * colW + colW / 2;
                const cy = yOf(it.value);
                return (
                  <g key={it.label}>
                    <circle cx={cx} cy={cy} r={3.5} fill="#1D4ED8" className="print:fill-black" />
                    <text x={cx} y={chartBottom + 13} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={strokeMain}>{it.label}</text>
                  </g>
                );
              })}
            </>
          )}
        </svg>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 4. Stacking Cube Top-View Grid (위에서 본 모양에 쌓기나무 개수 쓰기)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'cube-grid-top') {
    const cell = 24;
    const rows = spec.grid.length;
    const cols = Math.max(...spec.grid.map(r => r.length), 1);
    const w = cols * cell + 20;
    const h = rows * cell + (spec.showFrontArrow ? 26 : 12);

    return (
      <div className="inline-flex flex-col items-start gap-0.5 select-none">
        {spec.caption && <span className="text-[10.5px] font-bold text-slate-600">{spec.caption}</span>}
        <svg viewBox={`0 0 ${w} ${h}`} style={{ height: `${compact ? 64 : 76}px`, width: 'auto' }} className="block max-w-full overflow-visible">
          {spec.grid.map((row, ri) =>
            row.map((val, ci) => {
              if (val <= 0) return null;
              const x = 10 + ci * cell;
              const y = 6 + ri * cell;
              return (
                <g key={`${ri}-${ci}`}>
                  <rect x={x} y={y} width={cell} height={cell} fill={fillLight} stroke={strokeMain} strokeWidth={1.5} />
                  <text x={x + cell / 2} y={y + cell / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={strokeMain}>
                    {val}
                  </text>
                </g>
              );
            })
          )}
          {spec.showFrontArrow && (
            <text x={w / 2} y={rows * cell + 21} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#475569">
              ▲ 앞
            </text>
          )}
        </svg>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 5. Pattern / Correspondence / Data Table (표와 규칙)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'pattern-table') {
    return (
      <div className="inline-flex flex-col items-start gap-0.5 select-none max-w-full">
        {spec.caption && <span className="text-[11px] font-bold text-slate-600">{spec.caption}</span>}
        <table className="border-collapse border border-slate-700 text-[12px] sm:text-[13px] print:text-[11px] font-sans tabular-nums bg-white">
          <thead>
            <tr className="bg-slate-100 print:bg-stone-100">
              {spec.headers.map((h, i) => (
                <th
                  key={i}
                  className="border border-slate-600 px-2.5 py-1 font-bold text-slate-800 text-center whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {spec.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`border border-slate-600 px-2.5 py-1 text-center whitespace-nowrap ${
                      cIdx === 0 ? 'bg-slate-50 font-semibold text-slate-700' : 'font-medium text-slate-900'
                    }`}
                  >
                    {cell === null ? (
                      <span className="inline-block min-w-[24px] h-[18px] rounded-[2px] border border-dashed border-slate-400 bg-slate-50 align-middle" />
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 6. Base-Ten Blocks (100모형 · 10 막대 · 낱개)
  //    - 10모형은 5칸 등분 오개념을 막기 위해 긴 막대 중앙에 '10'을 선명히 표기
  // ---------------------------------------------------------------------------
  if (spec.kind === 'base-ten-blocks') {
    const hundreds = Math.min(spec.hundreds ?? 0, 5);
    const tens = Math.min(spec.tens, 9);
    const ones = Math.min(spec.ones, 9);
    let x = 6;
    const parts: React.ReactNode[] = [];

    for (let i = 0; i < hundreds; i++) {
      parts.push(
        <g key={`h-${i}`}>
          <rect
            x={x}
            y={12}
            width={30}
            height={30}
            rx={2}
            fill={fillSoft}
            stroke={strokeMain}
            strokeWidth={1.3}
          />
          <text
            x={x + 15}
            y={30.5}
            textAnchor="middle"
            fontSize={10}
            fontWeight={700}
            fill={strokeMain}
          >
            100
          </text>
        </g>
      );
      x += 34;
    }
    if (hundreds > 0 && (tens > 0 || ones > 0)) x += 6;

    const rodW = tens >= 7 ? 14 : 15.5;
    const rodH = 42;
    const rodY = 6;
    const rodGap = tens >= 7 ? 2.2 : 2.8;
    const rodFontSize = tens >= 7 ? 8.5 : 9.2;

    for (let i = 0; i < tens; i++) {
      // 6개 이상일 때 5개 묶음 뒤 살짝 여유 간격을 두어 한눈에 수량 파악 지원
      if (i === 5 && tens >= 6) x += 4;
      parts.push(
        <g key={`t-${i}`}>
          <rect
            x={x}
            y={rodY}
            width={rodW}
            height={rodH}
            rx={2.2}
            fill={fillLight}
            stroke={strokeMain}
            strokeWidth={1.25}
          />
          <text
            x={x + rodW / 2}
            y={rodY + rodH / 2 + rodFontSize * 0.36}
            textAnchor="middle"
            fontSize={rodFontSize}
            fontWeight={700}
            fill={strokeMain}
          >
            10
          </text>
        </g>
      );
      x += rodW + rodGap;
    }
    if (tens > 0 && ones > 0) x += 7;

    for (let i = 0; i < ones; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      parts.push(
        <rect
          key={`o-${i}`}
          x={x + col * 11}
          y={12 + row * 11}
          width={8.5}
          height={8.5}
          rx={1.2}
          fill="#FFFFFF"
          stroke={strokeMain}
          strokeWidth={1.2}
        />
      );
    }
    const totalW = Math.max(120, Math.ceil(x + (ones > 0 ? Math.min(3, ones) * 11 + 6 : 6)));
    return (
      <svg
        viewBox={`0 0 ${totalW} 54`}
        style={{ height: `${compact ? 50 : 58}px`, width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label="수 모형"
      >
        {parts}
      </svg>
    );
  }

  return null;
};
