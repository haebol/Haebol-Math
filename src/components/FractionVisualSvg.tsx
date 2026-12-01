/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { FractionVisualShape, FractionVisualSpec } from '../types/math';

interface FractionVisualSvgProps {
  spec: FractionVisualSpec;
}

/**
 * Renders a 3rd-grade friendly, B&W copier-safe textbook icon centered at (cx, cy).
 * Uses soft gray fill (#CBD5E1, print #D1D5DB) with crisp dark outlines and cute minimal details
 * so items remain friendly and individually countable even on monochrome school printers.
 */
function renderShape(
  shape: FractionVisualShape,
  cx: number,
  cy: number,
  r: number,
  filled: boolean,
  key: string
) {
  const fillColor = filled ? '#CBD5E1' : '#FFFFFF';
  const strokeColor = '#1E293B';
  const detailColor = '#334155';
  const cls = filled ? 'fv-filled' : 'fv-hollow';

  switch (shape) {
    case 'square': {
      const s = r * 1.72;
      const fold = s * 0.28;
      const x0 = cx - s / 2;
      const y0 = cy - s / 2;
      return (
        <g key={key}>
          <rect
            x={x0}
            y={y0}
            width={s}
            height={s}
            rx={2.2}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={1.45}
            className={cls}
          />
          {/* Tiny origami corner fold accent */}
          <path
            d={`M ${x0 + s - fold} ${y0} L ${x0 + s - fold} ${y0 + fold} L ${x0 + s} ${y0 + fold}`}
            fill="none"
            stroke={detailColor}
            strokeWidth={0.9}
            strokeLinejoin="round"
            opacity={0.65}
          />
        </g>
      );
    }

    case 'apple': {
      return (
        <g key={key}>
          <path
            d={`M ${cx} ${cy - r * 0.58} C ${cx - r * 0.95} ${cy - r * 0.92}, ${cx - r * 1.12} ${cy + r * 0.55}, ${cx} ${cy + r * 0.95} C ${cx + r * 1.12} ${cy + r * 0.55}, ${cx + r * 0.95} ${cy - r * 0.92}, ${cx} ${cy - r * 0.58} Z`}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={1.45}
            className={cls}
          />
          {/* Stem */}
          <line
            x1={cx}
            y1={cy - r * 0.58}
            x2={cx + r * 0.12}
            y2={cy - r * 1.05}
            stroke={strokeColor}
            strokeWidth={1.35}
            strokeLinecap="round"
          />
          {/* Cute tiny leaf */}
          <path
            d={`M ${cx + r * 0.1} ${cy - r * 0.85} Q ${cx + r * 0.62} ${cy - r * 1.12} ${cx + r * 0.68} ${cy - r * 0.68} Q ${cx + r * 0.32} ${cy - r * 0.62} ${cx + r * 0.1} ${cy - r * 0.85} Z`}
            fill={filled ? '#94A3B8' : '#FFFFFF'}
            stroke={strokeColor}
            strokeWidth={1.05}
            strokeLinejoin="round"
          />
          {/* Glossy highlight arc */}
          <path
            d={`M ${cx - r * 0.55} ${cy - r * 0.25} Q ${cx - r * 0.62} ${cy + r * 0.05} ${cx - r * 0.45} ${cy + r * 0.25}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={filled ? 1.2 : 0}
            strokeLinecap="round"
          />
        </g>
      );
    }

    case 'strawberry': {
      return (
        <g key={key}>
          <path
            d={`M ${cx - r * 0.82} ${cy - r * 0.34} Q ${cx} ${cy - r * 0.72} ${cx + r * 0.82} ${cy - r * 0.34} Q ${cx + r * 0.88} ${cy + r * 0.48} ${cx} ${cy + r * 0.96} Q ${cx - r * 0.88} ${cy + r * 0.48} ${cx - r * 0.82} ${cy - r * 0.34} Z`}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={1.45}
            className={cls}
          />
          {/* 3-leaf crown calyx */}
          <path
            d={`M ${cx - r * 0.54} ${cy - r * 0.56} L ${cx - r * 0.2} ${cy - r * 0.78} L ${cx} ${cy - r * 0.98} L ${cx + r * 0.2} ${cy - r * 0.78} L ${cx + r * 0.54} ${cy - r * 0.56}`}
            fill="none"
            stroke={strokeColor}
            strokeWidth={1.3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* 3 cute strawberry seeds */}
          <circle cx={cx - r * 0.28} cy={cy - r * 0.05} r={Math.max(0.75, r * 0.09)} fill={detailColor} />
          <circle cx={cx + r * 0.28} cy={cy - r * 0.05} r={Math.max(0.75, r * 0.09)} fill={detailColor} />
          <circle cx={cx} cy={cy + r * 0.38} r={Math.max(0.75, r * 0.09)} fill={detailColor} />
        </g>
      );
    }

    case 'candy': {
      const cr = r * 0.66;
      return (
        <g key={key}>
          <polygon
            points={`${cx - cr * 0.88},${cy} ${cx - r * 1.18},${cy - r * 0.48} ${cx - r * 1.18},${cy + r * 0.48}`}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={1.25}
            strokeLinejoin="round"
            className={cls}
          />
          <polygon
            points={`${cx + cr * 0.88},${cy} ${cx + r * 1.18},${cy - r * 0.48} ${cx + r * 1.18},${cy + r * 0.48}`}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={1.25}
            strokeLinejoin="round"
            className={cls}
          />
          <circle
            cx={cx}
            cy={cy}
            r={cr}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={1.45}
            className={cls}
          />
          {/* Cute candy stripe */}
          <path
            d={`M ${cx - cr * 0.42} ${cy - cr * 0.42} Q ${cx} ${cy} ${cx + cr * 0.42} ${cy + cr * 0.42}`}
            fill="none"
            stroke={detailColor}
            strokeWidth={1.05}
            strokeLinecap="round"
            opacity={0.7}
          />
        </g>
      );
    }

    case 'pencil': {
      const w = r * 0.72;
      return (
        <g key={key}>
          <rect
            x={cx - w / 2}
            y={cy - r * 0.96}
            width={w}
            height={r * 1.36}
            rx={1.2}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={1.35}
            className={cls}
          />
          {/* Eraser band */}
          <line
            x1={cx - w / 2}
            y1={cy - r * 0.64}
            x2={cx + w / 2}
            y2={cy - r * 0.64}
            stroke={strokeColor}
            strokeWidth={1.1}
          />
          {/* Wooden tip */}
          <polygon
            points={`${cx - w / 2},${cy + r * 0.4} ${cx + w / 2},${cy + r * 0.4} ${cx},${cy + r * 1.0}`}
            fill="#FFFFFF"
            stroke={strokeColor}
            strokeWidth={1.35}
            strokeLinejoin="round"
          />
          {/* Graphite point */}
          <polygon
            points={`${cx - w * 0.22},${cy + r * 0.74} ${cx + w * 0.22},${cy + r * 0.74} ${cx},${cy + r * 1.0}`}
            fill={strokeColor}
          />
        </g>
      );
    }

    case 'doll': {
      const headY = cy - r * 0.46;
      const headR = r * 0.44;
      return (
        <g key={key}>
          {/* Cute head */}
          <circle
            cx={cx}
            cy={headY}
            r={headR}
            fill="#FFFFFF"
            stroke={strokeColor}
            strokeWidth={1.35}
          />
          {/* Smiling eyes & mouth */}
          <circle cx={cx - headR * 0.34} cy={headY - headR * 0.08} r={Math.max(0.7, r * 0.08)} fill={strokeColor} />
          <circle cx={cx + headR * 0.34} cy={headY - headR * 0.08} r={Math.max(0.7, r * 0.08)} fill={strokeColor} />
          <path
            d={`M ${cx - headR * 0.26} ${headY + headR * 0.22} Q ${cx} ${headY + headR * 0.46} ${cx + headR * 0.26} ${headY + headR * 0.22}`}
            fill="none"
            stroke={strokeColor}
            strokeWidth={0.95}
            strokeLinecap="round"
          />
          {/* Dress body (filled vs hollow clearly distinguished) */}
          <path
            d={`M ${cx - r * 0.44} ${cy + r * 0.04} L ${cx + r * 0.44} ${cy + r * 0.04} L ${cx + r * 0.74} ${cy + r * 0.94} L ${cx - r * 0.74} ${cy + r * 0.94} Z`}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={1.4}
            strokeLinejoin="round"
            className={cls}
          />
        </g>
      );
    }

    case 'circle':
    default: {
      return (
        <g key={key}>
          <circle
            cx={cx}
            cy={cy}
            r={r * 0.86}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={1.5}
            className={cls}
          />
          {/* Subtle marble shine highlight */}
          {filled && (
            <path
              d={`M ${cx - r * 0.42} ${cy - r * 0.26} A ${r * 0.48} ${r * 0.48} 0 0 1 ${cx - r * 0.06} ${cy - r * 0.52}`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={1.35}
              strokeLinecap="round"
            />
          )}
        </g>
      );
    }
  }
}

/**
 * Returns neat local (dx, dy) offsets for `groupSize` items (2..5)
 * inside a textbook bundle cluster.
 */
function getClusterOffsets(groupSize: number, spacing: number): Array<[number, number]> {
  switch (groupSize) {
    case 2:
      return [
        [0, -spacing * 0.54],
        [0, spacing * 0.54],
      ];
    case 3:
      return [
        [-spacing * 0.54, -spacing * 0.48],
        [spacing * 0.54, -spacing * 0.48],
        [0, spacing * 0.54],
      ];
    case 4:
      return [
        [-spacing * 0.54, -spacing * 0.54],
        [spacing * 0.54, -spacing * 0.54],
        [-spacing * 0.54, spacing * 0.54],
        [spacing * 0.54, spacing * 0.54],
      ];
    case 5:
    default:
      return [
        [-spacing * 0.96, -spacing * 0.52],
        [0, -spacing * 0.52],
        [spacing * 0.96, -spacing * 0.52],
        [-spacing * 0.5, spacing * 0.54],
        [spacing * 0.5, spacing * 0.54],
      ];
  }
}

/**
 * 3rd-grade friendly, ink-saving textbook SVG diagrams for Grade 3-2 Unit 4 Fractions:
 * - 'single-row': 낱개 분수 (with 5-item subitizing gap for >= 6 items)
 * - 'grouped': 묶음 분수 (1.25x larger shapes + wider spacing for pencil-circling when unboxed)
 * - 'tape-bar': 분수만큼은 얼마? (Steps 3 & 4 introductory tape model)
 * - 'fraction-bars': 대분수 ↔ 가분수 (Steps 6 & 7 introductory unit-1 fraction bars)
 */
export const FractionVisualSvg: React.FC<FractionVisualSvgProps> = ({ spec }) => {
  // 1. Tape Diagram (Steps 3 & 4: "20의 1/5", "20의 3/5")
  if (spec.kind === 'tape-bar') {
    const denom = Math.max(2, spec.denom || spec.totalCount || 5);
    const num = Math.max(1, Math.min(denom, spec.num || spec.filledCount || 1));
    const totalValue = spec.totalValue ?? 20;

    const padX = 4;
    const barW = Math.min(256, Math.max(180, denom * 34));
    const cellW = barW / denom;
    const barY = 24;
    const barH = 22;
    const svgW = barW + padX * 2;
    const svgH = 66;
    const shadedW = num * cellW;

    return (
      <div className="fraction-visual-wrap w-full flex items-center justify-start my-1 select-none">
        <svg
          width={svgW}
          height={svgH}
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="max-w-full h-auto overflow-visible"
          aria-hidden="true"
        >
          {/* Top bracket: 전체 N */}
          <path
            d={`M ${padX} ${barY - 4} L ${padX} ${barY - 9} L ${padX + barW} ${barY - 9} L ${padX + barW} ${barY - 4}`}
            fill="none"
            stroke="#475569"
            strokeWidth={1.15}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x={padX + barW / 2 - 28}
            y={1}
            width={56}
            height={16}
            fill="#FFFFFF"
          />
          <text
            x={padX + barW / 2}
            y={13}
            textAnchor="middle"
            fontSize="12.5"
            fontWeight="800"
            fill="#0F172A"
          >
            전체 {totalValue}
          </text>

          {/* Bar cells */}
          {Array.from({ length: denom }).map((_, idx) => {
            const isFilled = idx < num;
            return (
              <rect
                key={`tb-${idx}`}
                x={padX + idx * cellW}
                y={barY}
                width={cellW}
                height={barH}
                fill={isFilled ? '#CBD5E1' : '#FFFFFF'}
                stroke="#1E293B"
                strokeWidth={1.4}
                className={isFilled ? 'fv-filled' : 'fv-hollow'}
              />
            );
          })}

          {/* Bottom bracket under shaded portion: ? */}
          <path
            d={`M ${padX + 1} ${barY + barH + 4} L ${padX + 1} ${barY + barH + 9} L ${padX + shadedW - 1} ${barY + barH + 9} L ${padX + shadedW - 1} ${barY + barH + 4}`}
            fill="none"
            stroke="#475569"
            strokeWidth={1.15}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x={padX + shadedW / 2}
            y={barY + barH + 20}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill="#1E293B"
          >
            {num}칸 (?)
          </text>
        </svg>
      </div>
    );
  }

  // 2. Unit-1 Fraction Bars (Steps 6 & 7: 대분수 ↔ 가분수)
  if (spec.kind === 'fraction-bars') {
    const denom = Math.max(2, spec.denom || 3);
    const totalFilled = Math.max(1, spec.num || spec.filledCount || 4);
    const barCount = Math.max(2, Math.ceil(totalFilled / denom));

    const padX = 2;
    const gap = barCount >= 4 ? 7 : 10;
    const barW = barCount >= 4 ? 58 : barCount === 3 ? 74 : 92;
    const barH = 22;
    const barY = 16;
    const svgW = barCount * barW + (barCount - 1) * gap + padX * 2;
    const svgH = 42;

    return (
      <div className="fraction-visual-wrap w-full flex items-center justify-start my-1 select-none">
        <svg
          width={svgW}
          height={svgH}
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="max-w-full h-auto overflow-visible"
          aria-hidden="true"
        >
          {Array.from({ length: barCount }).map((_, bIdx) => {
            const bx = padX + bIdx * (barW + gap);
            const cellW = barW / denom;
            const barFilledStart = bIdx * denom;

            return (
              <g key={`fb-${bIdx}`}>
                {/* Subtle "1" unit label above each bar */}
                <text
                  x={bx + barW / 2}
                  y={11}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="#1E293B"
                >
                  1
                </text>
                {Array.from({ length: denom }).map((__, cIdx) => {
                  const globalIdx = barFilledStart + cIdx;
                  const isFilled = globalIdx < totalFilled;
                  return (
                    <rect
                      key={`fb-${bIdx}-${cIdx}`}
                      x={bx + cIdx * cellW}
                      y={barY}
                      width={cellW}
                      height={barH}
                      fill={isFilled ? '#CBD5E1' : '#FFFFFF'}
                      stroke="#1E293B"
                      strokeWidth={1.35}
                      className={isFilled ? 'fv-filled' : 'fv-hollow'}
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // 2-B. Fraction Addition Bars (4-2 Unit 1: 두 분수 막대 합치기 - 연회색 + 사선 해칭으로 흑백 인쇄에서도 구분)
  if (spec.kind === 'fraction-add-bars') {
    const denom = Math.max(2, spec.denom || 5);
    const num1 = Math.max(1, spec.num1 ?? spec.filledCount ?? 2);
    const num2 = Math.max(1, spec.num2 ?? 1);
    const totalFilled = num1 + num2;
    const barCount = Math.max(1, Math.ceil(totalFilled / denom));

    const padX = 2;
    const gap = barCount >= 3 ? 8 : 11;
    const barW = barCount === 1 ? 148 : barCount === 2 ? 104 : 76;
    const barH = 22;
    const barY = 16;
    const svgW = barCount * barW + (barCount - 1) * gap + padX * 2;
    const svgH = 42;
    const patternId = `fv-add-hatch-${denom}-${num1}-${num2}`;

    return (
      <div className="fraction-visual-wrap w-full flex items-center justify-start my-1 select-none">
        <svg
          width={svgW}
          height={svgH}
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="max-w-full h-auto overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id={patternId}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="6" height="6" fill="#E2E8F0" />
              <line x1="0" y1="0" x2="0" y2="6" stroke="#334155" strokeWidth="1.6" />
            </pattern>
          </defs>
          {Array.from({ length: barCount }).map((_, bIdx) => {
            const bx = padX + bIdx * (barW + gap);
            const cellW = barW / denom;
            const barStart = bIdx * denom;
            return (
              <g key={`fab-${bIdx}`}>
                <text
                  x={bx + barW / 2}
                  y={11}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="#1E293B"
                >
                  1
                </text>
                {Array.from({ length: denom }).map((__, cIdx) => {
                  const globalIdx = barStart + cIdx;
                  const isFirst = globalIdx < num1;
                  const isSecond = globalIdx >= num1 && globalIdx < totalFilled;
                  return (
                    <rect
                      key={`fab-${bIdx}-${cIdx}`}
                      x={bx + cIdx * cellW}
                      y={barY}
                      width={cellW}
                      height={barH}
                      fill={
                        isFirst
                          ? '#CBD5E1'
                          : isSecond
                          ? `url(#${patternId})`
                          : '#FFFFFF'
                      }
                      stroke="#1E293B"
                      strokeWidth={1.35}
                      className={isFirst ? 'fv-filled' : isSecond ? '' : 'fv-hollow'}
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // 2-C. Fraction Subtraction Bars (4-2 Unit 1: 분수 막대에서 덜어내기 - X 표시)
  if (spec.kind === 'fraction-sub-bars') {
    const denom = Math.max(2, spec.denom || 5);
    const totalFilled = Math.max(1, spec.num1 ?? spec.filledCount ?? 4);
    const subCount = Math.max(1, Math.min(totalFilled, spec.subtractCount ?? spec.num2 ?? 1));
    const remainCount = totalFilled - subCount;
    const barCount = Math.max(1, Math.ceil(totalFilled / denom));

    const padX = 2;
    const gap = barCount >= 3 ? 8 : 11;
    const barW = barCount === 1 ? 148 : barCount === 2 ? 104 : 76;
    const barH = 22;
    const barY = 16;
    const svgW = barCount * barW + (barCount - 1) * gap + padX * 2;
    const svgH = 42;

    return (
      <div className="fraction-visual-wrap w-full flex items-center justify-start my-1 select-none">
        <svg
          width={svgW}
          height={svgH}
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="max-w-full h-auto overflow-visible"
          aria-hidden="true"
        >
          {Array.from({ length: barCount }).map((_, bIdx) => {
            const bx = padX + bIdx * (barW + gap);
            const cellW = barW / denom;
            const barStart = bIdx * denom;
            return (
              <g key={`fsb-${bIdx}`}>
                <text
                  x={bx + barW / 2}
                  y={11}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="#1E293B"
                >
                  1
                </text>
                {Array.from({ length: denom }).map((__, cIdx) => {
                  const globalIdx = barStart + cIdx;
                  const isFilled = globalIdx < totalFilled;
                  const isCrossed = globalIdx >= remainCount && globalIdx < totalFilled;
                  const cx = bx + cIdx * cellW;
                  return (
                    <g key={`fsb-${bIdx}-${cIdx}`}>
                      <rect
                        x={cx}
                        y={barY}
                        width={cellW}
                        height={barH}
                        fill={isFilled ? '#CBD5E1' : '#FFFFFF'}
                        stroke="#1E293B"
                        strokeWidth={1.35}
                        className={isFilled ? 'fv-filled' : 'fv-hollow'}
                      />
                      {isCrossed && (
                        <>
                          <line
                            x1={cx + 2.5}
                            y1={barY + 2.5}
                            x2={cx + cellW - 2.5}
                            y2={barY + barH - 2.5}
                            stroke="#1E293B"
                            strokeWidth={1.6}
                            strokeLinecap="round"
                          />
                          <line
                            x1={cx + cellW - 2.5}
                            y1={barY + 2.5}
                            x2={cx + 2.5}
                            y2={barY + barH - 2.5}
                            stroke="#1E293B"
                            strokeWidth={1.6}
                            strokeLinecap="round"
                          />
                        </>
                      )}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // 3. Single Row (Goal 1: 낱개 분수) with 5-item subitizing gap for >= 6 items
  const shape: FractionVisualShape = spec.shape || 'circle';

  if (spec.kind === 'single-row') {
    const count = Math.max(1, spec.totalCount);
    const hasFiveGap = count >= 6;
    const fiveGapPx = hasFiveGap ? 10 : 0;
    const r = count >= 8 ? 9.2 : 10.2;
    const slotW = count >= 8 ? 26 : 29;
    const padX = 2;
    const width = count * slotW + fiveGapPx + padX * 2;
    const height = 30;
    const cy = height / 2 + 1.5;

    return (
      <div className="fraction-visual-wrap w-full flex items-center justify-start my-1 select-none">
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="max-w-full h-auto overflow-visible"
          aria-hidden="true"
        >
          {Array.from({ length: count }).map((_, idx) => {
            const extraX = hasFiveGap && idx >= 5 ? fiveGapPx : 0;
            const cx = padX + slotW * idx + extraX + slotW / 2;
            const filled = idx < spec.filledCount;
            return renderShape(shape, cx, cy, r, filled, `s-${idx}`);
          })}
        </svg>
      </div>
    );
  }

  // 4. Grouped Bundle Layout (Goal 2: 3~5 groups x 2~5 items per group)
  // Enlarged ~1.25x for 3rd-grade friendliness; wider gap when unboxed so students can circle bundles with pencil
  const totalGroups = Math.max(2, spec.totalGroups || 3);
  const groupSize = Math.max(2, spec.groupSize || 3);
  const partGroups =
    spec.partGroups !== undefined ? Math.max(0, spec.partGroups) : 1;
  const showBoxes = Boolean(spec.showGroupBoxes);

  const itemR = groupSize >= 5 ? 6.4 : 7.1;
  const spacing = groupSize >= 5 ? 15.2 : 16.5;
  const boxW =
    groupSize === 2 ? 32 : groupSize <= 4 ? 44 : 58;
  const boxH = 42;
  const gapX = showBoxes
    ? totalGroups >= 5 && groupSize >= 5
      ? 8
      : 11
    : totalGroups >= 5 && groupSize >= 5
    ? 11
    : 16;
  const padX = 2;
  const padY = 4;

  const totalW = totalGroups * boxW + (totalGroups - 1) * gapX + padX * 2;
  const totalH = boxH + padY * 2;
  const offsets = getClusterOffsets(groupSize, spacing);

  return (
    <div className="fraction-visual-wrap w-full flex items-center justify-start my-1 select-none">
      <svg
        width={totalW}
        height={totalH}
        viewBox={`0 0 ${totalW} ${totalH}`}
        className="max-w-full h-auto overflow-visible"
        aria-hidden="true"
      >
        {Array.from({ length: totalGroups }).map((_, gIdx) => {
          const bx = padX + gIdx * (boxW + gapX);
          const by = padY;
          const centerX = bx + boxW / 2;
          const centerY = by + boxH / 2;
          const isPartGroup = gIdx < partGroups;

          return (
            <g key={`g-${gIdx}`}>
              {showBoxes && (
                <rect
                  x={bx}
                  y={by}
                  width={boxW}
                  height={boxH}
                  rx={8}
                  fill={isPartGroup ? '#EEF4FB' : '#FFFFFF'}
                  stroke="#64748B"
                  strokeWidth={1.35}
                  strokeDasharray="4 2.5"
                  className={isPartGroup ? 'fv-group-shaded' : ''}
                />
              )}
              {offsets.map(([dx, dy], iIdx) =>
                renderShape(
                  shape,
                  centerX + dx,
                  centerY + dy,
                  itemR,
                  isPartGroup,
                  `g-${gIdx}-i-${iIdx}`
                )
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
