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
  showAnswer = false,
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
    const { shape, baseSides = 4, labels, caption, enlarged = false } = spec;

    if (shape === 'cylinder' && enlarged) {
      const cylH = compact ? 116 : 128;
      const cx = 74;
      const rx = 46;
      const ry = 14;
      const cyTop = 30;
      const cyBot = 108;
      return (
        <div className="inline-flex flex-col items-center justify-center gap-0.5 select-none max-w-full">
          <svg
            viewBox="0 0 184 132"
            style={{ height: `${cylH}px`, width: 'auto' }}
            className="block max-w-full overflow-visible"
            aria-label="입체도형 원기둥"
          >
            {/* Cylinder body */}
            <path
              d={`M ${cx - rx} ${cyTop} L ${cx - rx} ${cyBot} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cyBot} L ${cx + rx} ${cyTop}`}
              fill="#F4F8FD"
              stroke={strokeMain}
              strokeWidth={1.9}
              strokeLinejoin="round"
            />
            {/* Hidden rear bottom arc */}
            <path
              d={`M ${cx - rx} ${cyBot} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cyBot}`}
              fill="none"
              stroke={strokeSoft}
              strokeWidth={1.25}
              strokeDasharray="3.5 3"
            />
            {/* Top circular base */}
            <ellipse
              cx={cx}
              cy={cyTop}
              rx={rx}
              ry={ry}
              fill="#FFFFFF"
              stroke={strokeMain}
              strokeWidth={1.9}
            />
            {/* Radius dimension */}
            {labels?.r && (
              <g>
                <circle cx={cx} cy={cyTop} r={2.8} fill={strokeMain} />
                <line
                  x1={cx}
                  y1={cyTop}
                  x2={cx + rx}
                  y2={cyTop}
                  stroke="#1D4ED8"
                  strokeWidth={1.9}
                  className="print:stroke-black"
                />
                <text
                  x={cx + rx / 2}
                  y={cyTop - 8}
                  textAnchor="middle"
                  fontSize={12.5}
                  fontWeight={700}
                  fill="#1D4ED8"
                  paintOrder="stroke"
                  stroke="#FFFFFF"
                  strokeWidth={3.5}
                  strokeLinejoin="round"
                  className="print:fill-black"
                >
                  {labels.r}
                </text>
              </g>
            )}
            {/* Diameter dimension */}
            {labels?.dia && (
              <g>
                <line
                  x1={cx - rx}
                  y1={cyTop}
                  x2={cx + rx}
                  y2={cyTop}
                  stroke="#DC2626"
                  strokeWidth={1.9}
                  className="print:stroke-black"
                />
                <circle cx={cx} cy={cyTop} r={2.4} fill={strokeMain} />
                <text
                  x={cx}
                  y={cyTop - 8}
                  textAnchor="middle"
                  fontSize={12.5}
                  fontWeight={700}
                  fill="#DC2626"
                  paintOrder="stroke"
                  stroke="#FFFFFF"
                  strokeWidth={3.5}
                  strokeLinejoin="round"
                  className="print:fill-black"
                >
                  {labels.dia}
                </text>
              </g>
            )}
            {/* Height dimension line + bracket on right */}
            {labels?.h && (
              <g>
                <line
                  x1={cx + rx + 5}
                  y1={cyTop}
                  x2={cx + rx + 13}
                  y2={cyTop}
                  stroke={strokeSoft}
                  strokeWidth={1.2}
                />
                <line
                  x1={cx + rx + 5}
                  y1={cyBot}
                  x2={cx + rx + 13}
                  y2={cyBot}
                  stroke={strokeSoft}
                  strokeWidth={1.2}
                />
                <line
                  x1={cx + rx + 9}
                  y1={cyTop}
                  x2={cx + rx + 9}
                  y2={cyBot}
                  stroke={strokeSoft}
                  strokeWidth={1.2}
                  strokeDasharray="3 2"
                />
                <text
                  x={cx + rx + 16}
                  y={(cyTop + cyBot) / 2 + 4.5}
                  textAnchor="start"
                  fontSize={13}
                  fontWeight={700}
                  fill={strokeMain}
                >
                  {labels.h}
                </text>
              </g>
            )}
          </svg>
          {caption && (
            <span className="text-[11px] font-medium text-[#475569]">{caption}</span>
          )}
        </div>
      );
    }

    if ((shape === 'box' || shape === 'cube') && enlarged) {
      const boxH = compact ? 114 : 126;
      const isCube = shape === 'cube';
      const w = isCube ? 70 : 92;
      const h = isCube ? 70 : 60;
      const dx = isCube ? 26 : 28;
      const dy = isCube ? -20 : -22;
      const x0 = isCube ? 58 : 50;
      const y0 = isCube ? 34 : 42;
      const isUnknown = (lbl?: string) => Boolean(lbl && (lbl.includes('?') || lbl.includes('□')));

      return (
        <div className="inline-flex flex-col items-center justify-center gap-0.5 select-none max-w-full">
          <svg
            viewBox="0 0 212 132"
            style={{ height: `${boxH}px`, width: 'auto' }}
            className="block max-w-full overflow-visible"
            aria-label={`입체도형 ${isCube ? '정육면체' : '직육면체'}`}
          >
            {/* Hidden edges */}
            <line
              x1={x0 + dx}
              y1={y0 + dy}
              x2={x0 + dx}
              y2={y0 + h + dy}
              stroke={strokeSoft}
              strokeWidth={1.25}
              strokeDasharray="3.5 3"
            />
            <line
              x1={x0}
              y1={y0 + h}
              x2={x0 + dx}
              y2={y0 + h + dy}
              stroke={strokeSoft}
              strokeWidth={1.25}
              strokeDasharray="3.5 3"
            />
            <line
              x1={x0 + dx}
              y1={y0 + h + dy}
              x2={x0 + w + dx}
              y2={y0 + h + dy}
              stroke={strokeSoft}
              strokeWidth={1.25}
              strokeDasharray="3.5 3"
            />
            {/* Top face */}
            <polygon
              points={`${x0},${y0} ${x0 + dx},${y0 + dy} ${x0 + w + dx},${y0 + dy} ${x0 + w},${y0}`}
              fill="#F4F8FD"
              stroke={strokeMain}
              strokeWidth={1.9}
              strokeLinejoin="round"
            />
            {/* Right face */}
            <polygon
              points={`${x0 + w},${y0} ${x0 + w + dx},${y0 + dy} ${x0 + w + dx},${y0 + h + dy} ${x0 + w},${y0 + h}`}
              fill="#E2E8F0"
              stroke={strokeMain}
              strokeWidth={1.9}
              strokeLinejoin="round"
            />
            {/* Front face */}
            <rect
              x={x0}
              y={y0}
              width={w}
              height={h}
              fill="#FFFFFF"
              fillOpacity={0.72}
              stroke={strokeMain}
              strokeWidth={1.9}
              strokeLinejoin="round"
            />
            {labels?.w && (
              <text
                x={x0 + w / 2}
                y={y0 + h + 18}
                textAnchor="middle"
                fontSize={13}
                fontWeight={isUnknown(labels.w) ? 800 : 700}
                fill={isUnknown(labels.w) ? '#DC2626' : strokeMain}
                paintOrder="stroke"
                stroke="#FFFFFF"
                strokeWidth={3.5}
                strokeLinejoin="round"
                className={isUnknown(labels.w) ? 'print:fill-black' : undefined}
              >
                {labels.w}
              </text>
            )}
            {labels?.d && (
              <text
                x={x0 + w + dx / 2 + 12}
                y={y0 + h + dy / 2 + 12}
                textAnchor="start"
                fontSize={12.5}
                fontWeight={isUnknown(labels.d) ? 800 : 700}
                fill={isUnknown(labels.d) ? '#DC2626' : strokeMain}
                paintOrder="stroke"
                stroke="#FFFFFF"
                strokeWidth={3.5}
                strokeLinejoin="round"
                className={isUnknown(labels.d) ? 'print:fill-black' : undefined}
              >
                {labels.d}
              </text>
            )}
            {labels?.h && (
              <text
                x={x0 - 7}
                y={y0 + h / 2 + 4.5}
                textAnchor="end"
                fontSize={13}
                fontWeight={isUnknown(labels.h) ? 800 : 700}
                fill={isUnknown(labels.h) ? '#DC2626' : strokeMain}
                paintOrder="stroke"
                stroke="#FFFFFF"
                strokeWidth={3.5}
                strokeLinejoin="round"
                className={isUnknown(labels.h) ? 'print:fill-black' : undefined}
              >
                {labels.h}
              </text>
            )}
          </svg>
          {caption && (
            <span className="text-[11px] font-medium text-[#475569]">{caption}</span>
          )}
        </div>
      );
    }

    const hPx = compact ? 76 : 90;

    const renderPolygonPoints = (cx: number, cy: number, rx: number, ry: number, sides: number) => {
      const pts: Array<[number, number]> = [];
      for (let i = 0; i < sides; i++) {
        const ang = (Math.PI * 2 * i) / sides - Math.PI / 2;
        pts.push([cx + rx * Math.cos(ang), cy + ry * Math.sin(ang)]);
      }
      return pts;
    };

    return (
      <div className="inline-flex flex-col items-start gap-0.5 select-none max-w-full">
        <svg
          viewBox="-6 0 188 104"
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
            const isUnknown = (lbl?: string) => Boolean(lbl && (lbl.includes('?') || lbl.includes('□')));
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
                  <text
                    x={x0 + w / 2}
                    y={y0 + h + 15}
                    textAnchor="middle"
                    fontSize={11.5}
                    fontWeight={isUnknown(labels.w) ? 800 : 600}
                    fill={isUnknown(labels.w) ? '#DC2626' : strokeMain}
                    className={isUnknown(labels.w) ? 'print:fill-black' : undefined}
                  >
                    {labels.w}
                  </text>
                )}
                {labels?.d && (
                  <text
                    x={x0 + w + dx / 2 + 12}
                    y={y0 + h + dy / 2 + 10}
                    textAnchor="start"
                    fontSize={11}
                    fontWeight={isUnknown(labels.d) ? 800 : 600}
                    fill={isUnknown(labels.d) ? '#DC2626' : strokeMain}
                    className={isUnknown(labels.d) ? 'print:fill-black' : undefined}
                  >
                    {labels.d}
                  </text>
                )}
                {labels?.h && (
                  <text
                    x={x0 - 6}
                    y={y0 + h / 2 + 4}
                    textAnchor="end"
                    fontSize={11.5}
                    fontWeight={isUnknown(labels.h) ? 800 : 600}
                    fill={isUnknown(labels.h) ? '#DC2626' : strokeMain}
                    className={isUnknown(labels.h) ? 'print:fill-black' : undefined}
                  >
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
      const { triType = 'isosceles', triWide = false, sideLabels = [], angleLabels = [] } = spec;
      const isIso = triType === 'isosceles';
      const isEq = triType === 'equilateral';
      const parseDeg = (lbl?: string): number | null => {
        if (!lbl) return null;
        const m = lbl.match(/(\d+(?:\.\d+)?)\s*°/);
        return m ? parseFloat(m[1]) : null;
      };
      const toRad = (deg: number) => (deg * Math.PI) / 180;
      const dTop = parseDeg(angleLabels[0]);
      const dLeft = parseDeg(angleLabels[1]);
      const dRight = parseDeg(angleLabels[2]);

      const VW = 206;
      const VH = 138;
      const fitTriangleToViewBox = (
        rawVerts: [[number, number], [number, number], [number, number]],
        hasSides: boolean
      ): [[number, number], [number, number], [number, number]] => {
        const padX = hasSides ? 30 : 12;
        const padTop = hasSides ? 16 : 11;
        const padBot = hasSides ? 22 : 12;
        const minX = Math.min(rawVerts[0][0], rawVerts[1][0], rawVerts[2][0]);
        const maxX = Math.max(rawVerts[0][0], rawVerts[1][0], rawVerts[2][0]);
        const minY = Math.min(rawVerts[0][1], rawVerts[1][1], rawVerts[2][1]);
        const maxY = Math.max(rawVerts[0][1], rawVerts[1][1], rawVerts[2][1]);
        const rw = Math.max(1e-4, maxX - minX);
        const rh = Math.max(1e-4, maxY - minY);
        const availW = VW - padX * 2;
        const availH = VH - padTop - padBot;
        const sc = Math.min(availW / rw, availH / rh);
        const cxBox = VW / 2;
        const cyBox = padTop + availH / 2;
        const rcx = (minX + maxX) / 2;
        const rcy = (minY + maxY) / 2;
        return rawVerts.map(([x, y]) => [
          cxBox + (x - rcx) * sc,
          cyBox + (y - rcy) * sc,
        ]) as [[number, number], [number, number], [number, number]];
      };

      const hasSides = sideLabels.some(Boolean);
      let verts: [[number, number], [number, number], [number, number]];

      if (isIso && (dTop !== null || dLeft !== null || dRight !== null)) {
        const baseDegRaw =
          dTop !== null ? (180 - dTop) / 2 : (dLeft ?? dRight ?? 65);
        const baseDeg = Math.max(18, Math.min(78, baseDegRaw));
        const h = Math.tan(toRad(baseDeg));
        verts = fitTriangleToViewBox([[0, -h], [-1, 0], [1, 0]], hasSides);
      } else if (dLeft !== null && dRight !== null && dLeft + dRight < 175) {
        const rB = toRad(dLeft);
        const rC = toRad(dRight);
        const rA = Math.PI - rB - rC;
        const sideAB = Math.sin(rC) / Math.sin(rA);
        const ax = sideAB * Math.cos(rB);
        const ay = -sideAB * Math.sin(rB);
        verts = fitTriangleToViewBox([[ax, ay], [0, 0], [1, 0]], hasSides);
      } else if (isEq) {
        verts = fitTriangleToViewBox([[0, -Math.sqrt(3)], [-1, 0], [1, 0]], hasSides);
      } else if (triType === 'right') {
        verts = [
          [34, 14],
          [34, 122],
          [176, 122],
        ];
      } else if (triType === 'obtuse') {
        verts = [
          [26, 22],
          [66, 122],
          [188, 122],
        ];
      } else if (triWide) {
        const h = Math.tan(toRad(32));
        verts = fitTriangleToViewBox([[0, -h], [-1, 0], [1, 0]], hasSides);
      } else {
        const h = Math.tan(toRad(62));
        verts = fitTriangleToViewBox([[0, -h], [-1, 0], [1, 0]], hasSides);
      }

      const [A, B, C] = verts;
      const pts = verts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

      const getCornerGeometry = (
        v: [number, number],
        p1: [number, number],
        p2: [number, number]
      ) => {
        const v1x = p1[0] - v[0];
        const v1y = p1[1] - v[1];
        const v2x = p2[0] - v[0];
        const v2y = p2[1] - v[1];
        const l1 = Math.hypot(v1x, v1y) || 1;
        const l2 = Math.hypot(v2x, v2y) || 1;
        const u1x = v1x / l1;
        const u1y = v1y / l1;
        const u2x = v2x / l2;
        const u2y = v2y / l2;
        const dot = Math.max(-1, Math.min(1, u1x * u2x + u1y * u2y));
        const angleRad = Math.acos(dot);
        const bx = u1x + u2x;
        const by = u1y + u2y;
        const bl = Math.hypot(bx, by) || 1;
        return {
          angleRad,
          angleDeg: (angleRad * 180) / Math.PI,
          minEdge: Math.min(l1, l2),
          bisX: bx / bl,
          bisY: by / bl,
          u1x,
          u1y,
          u2x,
          u2y,
        };
      };

      // Perpendicular equal-side tick helper
      const renderEdgeTick = (p1: [number, number], p2: [number, number], key: string) => {
        const mx = (p1[0] + p2[0]) / 2;
        const my = (p1[1] + p2[1]) / 2;
        const dx = p2[0] - p1[0];
        const dy = p2[1] - p1[1];
        const len = Math.hypot(dx, dy) || 1;
        const nx = (-dy / len) * 6;
        const ny = (dx / len) * 6;
        return (
          <line
            key={key}
            x1={mx - nx}
            y1={my - ny}
            x2={mx + nx}
            y2={my + ny}
            stroke={strokeMain}
            strokeWidth={1.85}
            strokeLinecap="round"
          />
        );
      };

      // Angle arc helper between rays (v -> p1) and (v -> p2), adapts cleanly to true corner angle
      const renderCornerArc = (
        v: [number, number],
        p1: [number, number],
        p2: [number, number],
        isBlank: boolean,
        key: string
      ) => {
        const cg = getCornerGeometry(v, p1, p2);
        const radius = Math.min(
          cg.minEdge * 0.28,
          cg.angleDeg >= 105 ? 18 : cg.angleDeg <= 40 ? 22 : 20
        );
        const a1 = Math.atan2(p1[1] - v[1], p1[0] - v[0]);
        const a2 = Math.atan2(p2[1] - v[1], p2[0] - v[0]);
        let diff = a2 - a1;
        while (diff <= -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;
        const sweep = diff >= 0 ? 1 : 0;
        const sx = v[0] + radius * Math.cos(a1);
        const sy = v[1] + radius * Math.sin(a1);
        const ex = v[0] + radius * Math.cos(a2);
        const ey = v[1] + radius * Math.sin(a2);
        return (
          <path
            key={key}
            d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${radius.toFixed(1)} ${radius.toFixed(1)} 0 0 ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)}`}
            fill="none"
            stroke={isBlank ? '#DC2626' : '#1D4ED8'}
            strokeWidth={1.7}
          />
        );
      };

      const renderCornerLabel = (
        v: [number, number],
        p1: [number, number],
        p2: [number, number],
        lbl: string,
        key: string
      ) => {
        const cg = getCornerGeometry(v, p1, p2);
        const isBlank = isBlankLabel(lbl);
        const halfSin = Math.max(0.18, Math.sin(cg.angleRad / 2));
        const arcR = Math.min(
          cg.minEdge * 0.28,
          cg.angleDeg >= 105 ? 18 : cg.angleDeg <= 40 ? 22 : 20
        );
        const minDistForText = 13.5 / halfSin;
        const maxDistInside = cg.minEdge * 0.56;
        let dist = Math.min(maxDistInside, Math.max(arcR + 13, minDistForText));
        if (cg.angleDeg >= 115) {
          // Very wide obtuse apex: keep label comfortably above base
          const triHeight = Math.abs(B[1] - A[1]);
          dist = Math.min(dist, Math.max(20, triHeight * 0.56));
        }
        const lx = v[0] + cg.bisX * dist;
        const ly = v[1] + cg.bisY * dist;
        const fontSize = cg.angleDeg <= 32 || cg.angleDeg >= 125 ? 13 : 14;
        return (
          <text
            key={key}
            x={lx.toFixed(1)}
            y={ly.toFixed(1)}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={fontSize}
            fontWeight={800}
            fill={isBlank ? '#DC2626' : '#1D4ED8'}
          >
            {lbl}
          </text>
        );
      };

      const isBlankLabel = (lbl?: string) => Boolean(lbl && lbl.includes('□'));
      const topCg = getCornerGeometry(A, B, C);
      const isRightApexGiven =
        Math.abs(topCg.angleDeg - 90) < 0.5 &&
        Boolean(angleLabels[0]) &&
        !isBlankLabel(angleLabels[0]);

      return (
        <svg
          viewBox={`0 0 ${VW} ${VH}`}
          className={`block w-auto max-w-full overflow-visible select-none ${
            compact
              ? 'h-[116px] sm:h-[122px] print:h-[108px]'
              : 'h-[124px] sm:h-[132px] print:h-[116px]'
          }`}
          aria-label="삼각형 도형"
        >
          <polygon points={pts} fill={fillLight} stroke={strokeMain} strokeWidth={2} strokeLinejoin="round" />
          {triType === 'right' && (
            <polyline points="34,108 48,108 48,122" fill="none" stroke={strokeMain} strokeWidth={1.6} />
          )}
          {isRightApexGiven && (() => {
            const sq = 13;
            const q1x = A[0] + topCg.u1x * sq;
            const q1y = A[1] + topCg.u1y * sq;
            const q2x = A[0] + topCg.u2x * sq;
            const q2y = A[1] + topCg.u2y * sq;
            const qcx = A[0] + (topCg.u1x + topCg.u2x) * sq;
            const qcy = A[1] + (topCg.u1y + topCg.u2y) * sq;
            return (
              <polyline
                points={`${q1x.toFixed(1)},${q1y.toFixed(1)} ${qcx.toFixed(1)},${qcy.toFixed(1)} ${q2x.toFixed(1)},${q2y.toFixed(1)}`}
                fill="none"
                stroke="#1D4ED8"
                strokeWidth={1.6}
              />
            );
          })()}
          {(isIso || isEq) && (
            <>
              {renderEdgeTick(A, B, 't-ab')}
              {renderEdgeTick(A, C, 't-ac')}
              {isEq && renderEdgeTick(B, C, 't-bc')}
            </>
          )}
          {angleLabels[0] && !isRightApexGiven && renderCornerArc(A, B, C, isBlankLabel(angleLabels[0]), 'arc-a')}
          {angleLabels[1] && renderCornerArc(B, C, A, isBlankLabel(angleLabels[1]), 'arc-b')}
          {angleLabels[2] && renderCornerArc(C, A, B, isBlankLabel(angleLabels[2]), 'arc-c')}

          {sideLabels[0] && (
            <text x={(A[0] + B[0]) / 2 - 12} y={(A[1] + B[1]) / 2 - 2} textAnchor="end" fontSize={13.5} fontWeight={700} fill={strokeMain}>
              {sideLabels[0]}
            </text>
          )}
          {sideLabels[1] && (
            <text x={(A[0] + C[0]) / 2 + 12} y={(A[1] + C[1]) / 2 - 2} textAnchor="start" fontSize={13.5} fontWeight={700} fill={strokeMain}>
              {sideLabels[1]}
            </text>
          )}
          {sideLabels[2] && (
            <text x={(B[0] + C[0]) / 2} y={Math.min(VH - 2, B[1] + 18)} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={strokeMain}>
              {sideLabels[2]}
            </text>
          )}

          {angleLabels[0] && renderCornerLabel(A, B, C, angleLabels[0], 'lbl-a')}
          {angleLabels[1] && renderCornerLabel(B, C, A, angleLabels[1], 'lbl-b')}
          {angleLabels[2] && renderCornerLabel(C, A, B, angleLabels[2], 'lbl-c')}
        </svg>
      );
    }

    if (spec.variant === 'quad-props') {
      const { quadType = 'parallelogram', sideLabels = [], angleLabels = [] } = spec;
      if (quadType === 'perpendicular') {
        return (
          <svg viewBox="0 0 180 86" style={{ height: `${compact ? 74 : 84}px`, width: 'auto' }} className="block max-w-full overflow-visible select-none">
            <line x1={20} y1={58} x2={160} y2={58} stroke={strokeMain} strokeWidth={1.7} />
            <line x1={90} y1={12} x2={90} y2={76} stroke={strokeMain} strokeWidth={1.7} />
            <polyline points="90,46 102,46 102,58" fill="none" stroke={strokeMain} strokeWidth={1.3} />
            <text x={148} y={52} fontSize={12} fontWeight={600} fill={strokeMain}>가</text>
            <text x={98} y={22} fontSize={12} fontWeight={600} fill={strokeMain}>나</text>
          </svg>
        );
      }
      if (quadType === 'parallel') {
        return (
          <svg viewBox="0 0 180 86" style={{ height: `${compact ? 74 : 84}px`, width: 'auto' }} className="block max-w-full overflow-visible select-none">
            <line x1={18} y1={24} x2={162} y2={24} stroke={strokeMain} strokeWidth={1.7} />
            <line x1={18} y1={66} x2={162} y2={66} stroke={strokeMain} strokeWidth={1.7} />
            <line x1={88} y1={24} x2={88} y2={66} stroke="#1D4ED8" strokeWidth={1.5} strokeDasharray="3 2" />
            <polyline points="88,58 96,58 96,66" fill="none" stroke={strokeMain} strokeWidth={1.2} />
            {sideLabels[0] && (
              <text x={98} y={49} fontSize={12} fontWeight={700} fill="#1D4ED8">{sideLabels[0]}</text>
            )}
          </svg>
        );
      }

      const renderQuadTicks = (
        p1: [number, number],
        p2: [number, number],
        count: 1 | 2,
        key: string
      ) => {
        const dx = p2[0] - p1[0];
        const dy = p2[1] - p1[1];
        const len = Math.hypot(dx, dy) || 1;
        const ux = dx / len;
        const uy = dy / len;
        const nx = -uy * 5.2;
        const ny = ux * 5.2;
        const offsets = count === 1 ? [0] : [-3, 3];
        return (
          <g key={key}>
            {offsets.map((off, i) => {
              const mx = (p1[0] + p2[0]) / 2 + ux * off;
              const my = (p1[1] + p2[1]) / 2 + uy * off;
              return (
                <line
                  key={i}
                  x1={mx - nx}
                  y1={my - ny}
                  x2={mx + nx}
                  y2={my + ny}
                  stroke={strokeMain}
                  strokeWidth={1.65}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        );
      };

      const renderQuadArc = (
        v: [number, number],
        p1: [number, number],
        p2: [number, number],
        radius: number,
        isBlank: boolean,
        key: string
      ) => {
        const a1 = Math.atan2(p1[1] - v[1], p1[0] - v[0]);
        const a2 = Math.atan2(p2[1] - v[1], p2[0] - v[0]);
        let diff = a2 - a1;
        while (diff <= -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;
        const sweep = diff >= 0 ? 1 : 0;
        const sx = v[0] + radius * Math.cos(a1);
        const sy = v[1] + radius * Math.sin(a1);
        const ex = v[0] + radius * Math.cos(a2);
        const ey = v[1] + radius * Math.sin(a2);
        return (
          <path
            key={key}
            d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${radius} ${radius} 0 0 ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)}`}
            fill="none"
            stroke={isBlank ? '#DC2626' : '#1D4ED8'}
            strokeWidth={1.5}
          />
        );
      };

      const isBlankLabel = (lbl?: string) => Boolean(lbl && lbl.includes('□'));

      // Red dashed parabolic arc bowing outward from edge p1 -> p2 away from polygon center
      const renderBlankSideParabola = (
        p1: [number, number],
        p2: [number, number],
        center: [number, number],
        bow: number,
        key: string
      ) => {
        const mx = (p1[0] + p2[0]) / 2;
        const my = (p1[1] + p2[1]) / 2;
        const dx = p2[0] - p1[0];
        const dy = p2[1] - p1[1];
        const len = Math.hypot(dx, dy) || 1;
        let nx = -dy / len;
        let ny = dx / len;
        if (nx * (mx - center[0]) + ny * (my - center[1]) < 0) {
          nx = -nx;
          ny = -ny;
        }
        const cpx = mx + nx * bow;
        const cpy = my + ny * bow;
        return (
          <path
            key={key}
            d={`M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Q ${cpx.toFixed(1)} ${cpy.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`}
            fill="none"
            stroke="#DC2626"
            strokeWidth={1.65}
            strokeDasharray="4 3"
            strokeLinecap="round"
          />
        );
      };

      const parseQuadDeg = (lbl?: string): number | null => {
        if (!lbl) return null;
        const m = lbl.match(/(\d+(?:\.\d+)?)\s*°/);
        return m ? parseFloat(m[1]) : null;
      };
      const toQuadRad = (deg: number) => (deg * Math.PI) / 180;
      const qd0 = parseQuadDeg(angleLabels[0]);
      const qd1 = parseQuadDeg(angleLabels[1]);
      const qd2 = parseQuadDeg(angleLabels[2]);
      const qd3 = parseQuadDeg(angleLabels[3]);
      // Left/bottom-left corner angle (alpha): directly from D/B or supplement of A/C
      const rawAlphaDeg =
        qd0 !== null
          ? qd0
          : qd1 !== null
          ? qd1
          : qd2 !== null
          ? 180 - qd2
          : qd3 !== null
          ? 180 - qd3
          : quadType === 'rhombus'
          ? 64
          : 68;
      const alphaDeg = Math.max(30, Math.min(150, rawAlphaDeg));

      const renderQuadCornerLabel = (
        v: [number, number],
        p1: [number, number],
        p2: [number, number],
        lbl: string,
        key: string
      ) => {
        const v1x = p1[0] - v[0];
        const v1y = p1[1] - v[1];
        const v2x = p2[0] - v[0];
        const v2y = p2[1] - v[1];
        const l1 = Math.hypot(v1x, v1y) || 1;
        const l2 = Math.hypot(v2x, v2y) || 1;
        const u1x = v1x / l1;
        const u1y = v1y / l1;
        const u2x = v2x / l2;
        const u2y = v2y / l2;
        const angleRad = Math.acos(Math.max(-1, Math.min(1, u1x * u2x + u1y * u2y)));
        const bx = u1x + u2x;
        const by = u1y + u2y;
        const bl = Math.hypot(bx, by) || 1;
        const halfSin = Math.max(0.24, Math.sin(angleRad / 2));
        const minEdge = Math.min(l1, l2);
        const dist = Math.min(minEdge * 0.48, Math.max(32, 14 / halfSin));
        const lx = v[0] + (bx / bl) * dist;
        const ly = v[1] + (by / bl) * dist;
        const isBlank = isBlankLabel(lbl);
        return (
          <text
            key={key}
            x={lx.toFixed(1)}
            y={ly.toFixed(1)}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={14}
            fontWeight={800}
            fill={isBlank ? '#DC2626' : '#1D4ED8'}
          >
            {lbl}
          </text>
        );
      };

      const hasSideLabels = sideLabels.some(Boolean);

      if (quadType === 'rhombus') {
        const halfRad = toQuadRad(alphaDeg / 2);
        const maxRx = hasSideLabels ? 82 : 93;
        const maxRy = hasSideLabels ? 56 : 58;
        const sideLen = Math.min(maxRx / Math.cos(halfRad), maxRy / Math.sin(halfRad));
        const rx = sideLen * Math.cos(halfRad);
        const ry = sideLen * Math.sin(halfRad);
        const cx = hasSideLabels ? 92 : 103;
        const cy = hasSideLabels ? 74 : 69;
        const A: [number, number] = [cx, cy - ry];
        const B: [number, number] = [cx + rx, cy];
        const C: [number, number] = [cx, cy + ry];
        const D: [number, number] = [cx - rx, cy];
        const center: [number, number] = [cx, cy];
        const poly = `${A[0].toFixed(1)},${A[1].toFixed(1)} ${B[0].toFixed(1)},${B[1].toFixed(1)} ${C[0].toFixed(1)},${C[1].toFixed(1)} ${D[0].toFixed(1)},${D[1].toFixed(1)}`;
        return (
          <svg
            viewBox={hasSideLabels ? '0 0 218 144' : '0 0 206 138'}
            className={`block w-auto max-w-full overflow-visible select-none ${
              compact
                ? 'h-[116px] sm:h-[122px] print:h-[108px]'
                : 'h-[124px] sm:h-[132px] print:h-[116px]'
            }`}
            aria-label="마름모 도형"
          >
            <polygon points={poly} fill={fillLight} stroke={strokeMain} strokeWidth={2} strokeLinejoin="round" />
            {renderQuadTicks(A, B, 1, 'r-ab')}
            {renderQuadTicks(B, C, 1, 'r-bc')}
            {renderQuadTicks(C, D, 1, 'r-cd')}
            {renderQuadTicks(D, A, 1, 'r-da')}

            {isBlankLabel(sideLabels[0]) && renderBlankSideParabola(A, B, center, 28, 'rp-ab')}
            {isBlankLabel(sideLabels[1]) && renderBlankSideParabola(B, C, center, 28, 'rp-bc')}
            {isBlankLabel(sideLabels[2]) && renderBlankSideParabola(C, D, center, 28, 'rp-cd')}
            {isBlankLabel(sideLabels[3]) && renderBlankSideParabola(D, A, center, 28, 'rp-da')}

            {angleLabels[0] && renderQuadArc(D, C, A, 20, isBlankLabel(angleLabels[0]), 'ra-d')}
            {angleLabels[1] && renderQuadArc(B, A, C, 20, isBlankLabel(angleLabels[1]), 'ra-b')}
            {angleLabels[2] && renderQuadArc(A, D, B, 19, isBlankLabel(angleLabels[2]), 'ra-a')}
            {angleLabels[3] && renderQuadArc(C, B, D, 19, isBlankLabel(angleLabels[3]), 'ra-c')}

            {sideLabels[0] && (
              <text
                x={isBlankLabel(sideLabels[0]) ? cx + rx * 0.72 : cx + rx * 0.65}
                y={isBlankLabel(sideLabels[0]) ? cy - ry * 0.76 : cy - ry * 0.68}
                textAnchor="start"
                fontSize={14}
                fontWeight={800}
                fill={isBlankLabel(sideLabels[0]) ? '#DC2626' : strokeMain}
              >
                {sideLabels[0]}
              </text>
            )}
            {sideLabels[1] && (
              <text
                x={cx + rx * 0.72}
                y={cy + ry * 0.8}
                textAnchor="start"
                fontSize={14}
                fontWeight={800}
                fill={isBlankLabel(sideLabels[1]) ? '#DC2626' : strokeMain}
              >
                {sideLabels[1]}
              </text>
            )}
            {sideLabels[2] && (
              <text
                x={cx - rx * 0.72}
                y={cy + ry * 0.8}
                textAnchor="end"
                fontSize={14}
                fontWeight={800}
                fill={isBlankLabel(sideLabels[2]) ? '#DC2626' : strokeMain}
              >
                {sideLabels[2]}
              </text>
            )}
            {sideLabels[3] && (
              <text
                x={cx - rx * 0.72}
                y={cy - ry * 0.76}
                textAnchor="end"
                fontSize={14}
                fontWeight={800}
                fill={isBlankLabel(sideLabels[3]) ? '#DC2626' : strokeMain}
              >
                {sideLabels[3]}
              </text>
            )}

            {angleLabels[0] && renderQuadCornerLabel(D, C, A, angleLabels[0], 'rl-d')}
            {angleLabels[1] && renderQuadCornerLabel(B, A, C, angleLabels[1], 'rl-b')}
            {angleLabels[2] && renderQuadCornerLabel(A, D, B, angleLabels[2], 'rl-a')}
            {angleLabels[3] && renderQuadCornerLabel(C, B, D, angleLabels[3], 'rl-c')}
          </svg>
        );
      }

      if (quadType === 'trapezoid') {
        return (
          <svg
            viewBox="0 0 210 120"
            className="block h-[100px] sm:h-[110px] print:h-[96px] w-auto max-w-full overflow-visible select-none"
            aria-label="사다리꼴 도형"
          >
            <polygon points="56,16 154,16 190,104 20,104" fill={fillLight} stroke={strokeMain} strokeWidth={2} strokeLinejoin="round" />
          </svg>
        );
      }

      // Parallelogram (평행사변형) — mathematically exact bottom-left angle alphaDeg
      const pVW = hasSideLabels ? 228 : 210;
      const pVH = hasSideLabels ? 144 : 138;
      const aRad = toQuadRad(alphaDeg);
      const ratioBaseToSide = 1.42;
      const rawW = ratioBaseToSide + Math.abs(Math.cos(aRad));
      const rawH = Math.sin(aRad);
      const maxPW = hasSideLabels ? 144 : 186;
      const maxPH = hasSideLabels ? 82 : 110;
      const sScale = Math.min(maxPW / rawW, maxPH / rawH);
      const baseLen = ratioBaseToSide * sScale;
      const dxShift = Math.cos(aRad) * sScale;
      const hPar = Math.sin(aRad) * sScale;
      const totalW = baseLen + Math.abs(dxShift);
      const leftOriginX = (pVW - totalW) / 2 + (dxShift < 0 ? -dxShift : 0);
      const topY = (pVH - hPar) / 2 - (hasSideLabels ? 2 : 0);
      const botY = topY + hPar;

      const D: [number, number] = [leftOriginX, botY];
      const C: [number, number] = [leftOriginX + baseLen, botY];
      const A: [number, number] = [leftOriginX + dxShift, topY];
      const B: [number, number] = [leftOriginX + dxShift + baseLen, topY];
      const center: [number, number] = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
      const poly = `${A[0].toFixed(1)},${A[1].toFixed(1)} ${B[0].toFixed(1)},${B[1].toFixed(1)} ${C[0].toFixed(1)},${C[1].toFixed(1)} ${D[0].toFixed(1)},${D[1].toFixed(1)}`;

      return (
        <svg
          viewBox={`0 0 ${pVW} ${pVH}`}
          className={`block w-auto max-w-full overflow-visible select-none ${
            compact
              ? 'h-[116px] sm:h-[122px] print:h-[108px]'
              : 'h-[124px] sm:h-[132px] print:h-[116px]'
          }`}
          aria-label="평행사변형 도형"
        >
          <polygon points={poly} fill={fillLight} stroke={strokeMain} strokeWidth={2} strokeLinejoin="round" />
          {renderQuadTicks(A, B, 1, 'p-ab')}
          {renderQuadTicks(C, D, 1, 'p-cd')}
          {renderQuadTicks(B, C, 2, 'p-bc')}
          {renderQuadTicks(D, A, 2, 'p-da')}

          {isBlankLabel(sideLabels[0]) && renderBlankSideParabola(A, B, center, 24, 'pp-ab')}
          {isBlankLabel(sideLabels[1]) && renderBlankSideParabola(B, C, center, 26, 'pp-bc')}
          {isBlankLabel(sideLabels[2]) && renderBlankSideParabola(C, D, center, 24, 'pp-cd')}
          {isBlankLabel(sideLabels[3]) && renderBlankSideParabola(D, A, center, 26, 'pp-da')}

          {angleLabels[0] && renderQuadArc(D, C, A, 20, isBlankLabel(angleLabels[0]), 'pa-d')}
          {angleLabels[1] && renderQuadArc(B, A, C, 20, isBlankLabel(angleLabels[1]), 'pa-b')}
          {angleLabels[2] && renderQuadArc(A, D, B, 19, isBlankLabel(angleLabels[2]), 'pa-a')}
          {angleLabels[3] && renderQuadArc(C, B, D, 19, isBlankLabel(angleLabels[3]), 'pa-c')}

          {sideLabels[0] && (
            <text
              x={(A[0] + B[0]) / 2}
              y={isBlankLabel(sideLabels[0]) ? A[1] - 15 : A[1] - 9}
              textAnchor="middle"
              fontSize={13.5}
              fontWeight={isBlankLabel(sideLabels[0]) ? 800 : 700}
              fill={isBlankLabel(sideLabels[0]) ? '#DC2626' : strokeMain}
            >
              {sideLabels[0]}
            </text>
          )}
          {sideLabels[1] && (
            <text
              x={(B[0] + C[0]) / 2 + (isBlankLabel(sideLabels[1]) ? 20 : 12)}
              y={(B[1] + C[1]) / 2 + 5}
              textAnchor="start"
              fontSize={13.5}
              fontWeight={isBlankLabel(sideLabels[1]) ? 800 : 700}
              fill={isBlankLabel(sideLabels[1]) ? '#DC2626' : strokeMain}
            >
              {sideLabels[1]}
            </text>
          )}
          {sideLabels[2] && (
            <text
              x={(C[0] + D[0]) / 2}
              y={isBlankLabel(sideLabels[2]) ? C[1] + 27 : C[1] + 18}
              textAnchor="middle"
              fontSize={13.5}
              fontWeight={isBlankLabel(sideLabels[2]) ? 800 : 700}
              fill={isBlankLabel(sideLabels[2]) ? '#DC2626' : strokeMain}
            >
              {sideLabels[2]}
            </text>
          )}
          {sideLabels[3] && (
            <text
              x={(D[0] + A[0]) / 2 - (isBlankLabel(sideLabels[3]) ? 20 : 12)}
              y={(D[1] + A[1]) / 2 + 5}
              textAnchor="end"
              fontSize={13.5}
              fontWeight={isBlankLabel(sideLabels[3]) ? 800 : 700}
              fill={isBlankLabel(sideLabels[3]) ? '#DC2626' : strokeMain}
            >
              {sideLabels[3]}
            </text>
          )}

          {angleLabels[0] && renderQuadCornerLabel(D, C, A, angleLabels[0], 'pl-d')}
          {angleLabels[1] && renderQuadCornerLabel(B, A, C, angleLabels[1], 'pl-b')}
          {angleLabels[2] && renderQuadCornerLabel(A, D, B, angleLabels[2], 'pl-a')}
          {angleLabels[3] && renderQuadCornerLabel(C, B, D, angleLabels[3], 'pl-c')}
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
      const hasRightLabel = Boolean(spec.polySideLabel);
      const cx = hasRightLabel ? 76 : 95;
      const cy = 71;
      const r = hasRightLabel ? 56 : 59;
      const startAngle = sides === 4 ? -Math.PI / 4 : -Math.PI / 2;
      const pts: Array<[number, number]> = [];
      for (let i = 0; i < sides; i++) {
        const a = (Math.PI * 2 * i) / sides + startAngle;
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      }
      const isBlankSide = Boolean(spec.polySideLabel && spec.polySideLabel.includes('□'));

      // Right-facing edge for side length label & red dashed parabolic arc
      const sideEdgeIdx = sides === 4 ? 0 : 1;
      const sp1 = pts[sideEdgeIdx];
      const sp2 = pts[(sideEdgeIdx + 1) % sides];
      const smx = (sp1[0] + sp2[0]) / 2;
      const smy = (sp1[1] + sp2[1]) / 2;
      const sdx = sp2[0] - sp1[0];
      const sdy = sp2[1] - sp1[1];
      const slen = Math.hypot(sdx, sdy) || 1;
      let snx = -sdy / slen;
      let sny = sdx / slen;
      if (snx * (smx - cx) + sny * (smy - cy) < 0) {
        snx = -snx;
        sny = -sny;
      }
      const sBow = 26;
      const sCpx = smx + snx * sBow;
      const sCpy = smy + sny * sBow;
      const sApexX = smx + snx * (sBow * 0.5);
      const sApexY = smy + sny * (sBow * 0.5);
      const labelX = isBlankSide ? sApexX + snx * 7 + 4 : smx + snx * 12 + 3;
      const labelY = isBlankSide ? sApexY + sny * 7 + 4 : smy + sny * 12 + 4;

      return (
        <svg
          viewBox={hasRightLabel ? '0 0 214 142' : '0 0 190 142'}
          className={`block w-auto max-w-full overflow-visible select-none ${
            compact
              ? 'h-[120px] sm:h-[126px] print:h-[110px]'
              : 'h-[126px] sm:h-[132px] print:h-[116px]'
          }`}
          aria-label={`${sides}각형 도형`}
        >
          <polygon
            points={pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}
            fill={fillLight}
            stroke={strokeMain}
            strokeWidth={2}
            strokeLinejoin="round"
          />

          {/* Equal-side tick marks for regular polygons */}
          {spec.showEqualTicks &&
            pts.map((p1, i) => {
              const p2 = pts[(i + 1) % sides];
              const mx = (p1[0] + p2[0]) / 2;
              const my = (p1[1] + p2[1]) / 2;
              const dx = p2[0] - p1[0];
              const dy = p2[1] - p1[1];
              const len = Math.hypot(dx, dy) || 1;
              const nx = (-dy / len) * 5;
              const ny = (dx / len) * 5;
              return (
                <line
                  key={`tk-${i}`}
                  x1={mx - nx}
                  y1={my - ny}
                  x2={mx + nx}
                  y2={my + ny}
                  stroke={strokeMain}
                  strokeWidth={1.7}
                  strokeLinecap="round"
                />
              );
            })}

          {/* All diagonals mode (regular step 3 only) */}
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
                    strokeWidth={1.1}
                    strokeDasharray="2.5 2"
                  />
                );
              })
            )}

          {/* Single-vertex indicator (no red dashed diagonals drawn inside) */}
          {spec.showDiagonalsFromOneVertex &&
            pts.map((p, idx) =>
              idx === 0 ? (
                <g key={`v-${idx}`}>
                  <circle cx={p[0]} cy={p[1]} r={6.8} fill="#DBEAFE" stroke="#1D4ED8" strokeWidth={1.4} />
                  <circle cx={p[0]} cy={p[1]} r={3.4} fill="#1D4ED8" />
                </g>
              ) : (
                <circle key={`v-${idx}`} cx={p[0]} cy={p[1]} r={2.5} fill={strokeMain} />
              )
            )}

          {/* Red dashed parabolic arc for blank side length (□ cm) */}
          {isBlankSide && (
            <path
              d={`M ${sp1[0].toFixed(1)} ${sp1[1].toFixed(1)} Q ${sCpx.toFixed(1)} ${sCpy.toFixed(1)} ${sp2[0].toFixed(1)} ${sp2[1].toFixed(1)}`}
              fill="none"
              stroke="#DC2626"
              strokeWidth={1.7}
              strokeDasharray="4 3"
              strokeLinecap="round"
            />
          )}

          {spec.polySideLabel && (
            <text
              x={labelX}
              y={labelY}
              textAnchor="start"
              fontSize={14}
              fontWeight={isBlankSide ? 800 : 700}
              fill={isBlankSide ? '#DC2626' : strokeMain}
            >
              {spec.polySideLabel}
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
    const colCount = spec.headers.length;
    const isDenseCompact = (compact && colCount >= 5) || colCount >= 6;
    return (
      <div
        className={`${
          isDenseCompact ? 'flex w-full' : 'inline-flex'
        } flex-col items-start gap-1 select-none max-w-full min-w-0`}
      >
        {spec.caption && <span className="text-[11px] font-bold text-slate-600">{spec.caption}</span>}
        <table
          className={`border-collapse border border-slate-700 font-sans tabular-nums bg-white ${
            isDenseCompact
              ? 'w-full table-fixed text-[11px] sm:text-[11.5px] print:text-[9.5px]'
              : 'text-[12.5px] sm:text-[13.5px] print:text-[11.5px]'
          }`}
        >
          <thead>
            <tr className="bg-slate-100 print:bg-stone-100">
              {spec.headers.map((h, i) => (
                <th
                  key={i}
                  className={`border border-slate-600 font-bold text-slate-800 text-center whitespace-nowrap leading-snug ${
                    isDenseCompact ? 'px-0.5 py-2.5 sm:py-3 print:py-2' : 'px-2.5 py-2 sm:py-2.5 print:py-1.5'
                  }`}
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
                    className={`border border-slate-600 text-center whitespace-nowrap leading-snug ${
                      isDenseCompact ? 'px-0.5 py-2.5 sm:py-3 print:py-2' : 'px-2.5 py-2 sm:py-2.5 print:py-1.5'
                    } ${
                      cIdx === 0 ? 'bg-slate-50 font-bold text-slate-800' : 'font-semibold text-slate-900'
                    }`}
                  >
                    {cell === null ? (
                      <span
                        className={`inline-block rounded-[3px] border border-dashed border-slate-400 bg-slate-50 align-middle ${
                          isDenseCompact ? 'w-[22px] h-[18px] print:w-[18px] print:h-[15px]' : 'min-w-[28px] h-[20px]'
                        }`}
                      />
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
