/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MathVisualSpec } from '../types/math';
import { MathVisualExtendedSvg } from './MathVisualExtendedSvg';

interface MathVisualSvgProps {
  spec: MathVisualSpec;
  showAnswer?: boolean;
  compact?: boolean;
  variantSeed?: number;
}

/**
 * Unified elementary textbook-grade B&W print-safe SVG diagram renderer
 * matching the Unit 4 FractionVisualSvg & NumberLineProblemRenderer design language.
 */
export const MathVisualSvg: React.FC<MathVisualSvgProps> = ({
  spec,
  showAnswer = false,
  compact = false,
  variantSeed,
}) => {
  const strokeMain = '#18181B';
  const strokeSoft = '#64748B';
  const fillSoft = '#CBD5E1';
  const fillBg = '#F8FAFC';
  const answerFill = '#1D4ED8';

  // ---------------------------------------------------------------------------
  // 1. 1-1 가르기·모으기 (Number Bond)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'number-bond') {
    const h = compact ? 80 : 94;
    const renderNode = (
      cx: number,
      cy: number,
      val: number,
      isMissing: boolean
    ) => (
      <g>
        {isMissing ? (
          <>
            <rect
              x={cx - 21}
              y={cy - 18}
              width={42}
              height={36}
              rx={8}
              fill="#FAFCFF"
              stroke={showAnswer ? answerFill : '#64748B'}
              strokeWidth={1.8}
            />
            {showAnswer && (
              <text
                x={cx}
                y={cy + 6.5}
                textAnchor="middle"
                fontSize={17}
                fontWeight={700}
                fill={answerFill}
                className="print:fill-black"
              >
                {val}
              </text>
            )}
          </>
        ) : (
          <>
            <circle
              cx={cx}
              cy={cy}
              r={18}
              fill="#FFFFFF"
              stroke={strokeMain}
              strokeWidth={1.7}
            />
            <text
              x={cx}
              y={cy + 6.5}
              textAnchor="middle"
              fontSize={17}
              fontWeight={600}
              fill={strokeMain}
            >
              {val}
            </text>
          </>
        )}
      </g>
    );

    return (
      <svg
        viewBox="0 0 160 100"
        style={{ height: `${h}px`, width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label={`수 가르기 모으기 ${spec.whole}`}
      >
        {/* Branch lines */}
        <line x1={80} y1={37} x2={44} y2={62} stroke={strokeMain} strokeWidth={1.7} />
        <line x1={80} y1={37} x2={116} y2={62} stroke={strokeMain} strokeWidth={1.7} />
        {renderNode(80, 22, spec.whole, spec.missing === 'whole')}
        {renderNode(40, 76, spec.left, spec.missing === 'left')}
        {renderNode(120, 76, spec.right, spec.missing === 'right')}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 1-B. 1-1 덧셈식과 뺄셈식의 관계 (저학년 친화 세 수 묶음 + 2줄 카드)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'add-sub-relation') {
    const { whole, partA, partB, direction } = spec;
    const givenExpr =
      direction === 'add-to-sub'
        ? `${partA} + ${partB} = ${whole}`
        : `${whole} − ${partB} = ${partA}`;

    return (
      <div className="flex items-center gap-3.5 sm:gap-4 pt-1 pb-0.5 select-none max-w-full">
        {/* Left: Compact 3-number family bond visual hint */}
        <svg
          viewBox="0 0 96 82"
          style={{ height: compact ? '68px' : '76px', width: 'auto' }}
          className="shrink-0 overflow-visible"
          aria-label={`세 수 관계 ${whole}, ${partA}, ${partB}`}
        >
          <line x1={48} y1={28} x2={24} y2={52} stroke="#94A3B8" strokeWidth={1.6} />
          <line x1={48} y1={28} x2={72} y2={52} stroke="#94A3B8" strokeWidth={1.6} />
          {/* Whole circle */}
          <circle cx={48} cy={18} r={14} fill="#F1F5F9" stroke={strokeMain} strokeWidth={1.6} />
          <text x={48} y={23} textAnchor="middle" fontSize={14} fontWeight={700} fill={strokeMain}>
            {whole}
          </text>
          {/* Part A circle */}
          <circle cx={22} cy={62} r={13} fill="#FFFFFF" stroke={strokeMain} strokeWidth={1.5} />
          <text x={22} y={67} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={strokeMain}>
            {partA}
          </text>
          {/* Part B circle */}
          <circle cx={74} cy={62} r={13} fill="#FFFFFF" stroke={strokeMain} strokeWidth={1.5} />
          <text x={74} y={67} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={strokeMain}>
            {partB}
          </text>
        </svg>

        {/* Right: Clean 2-step vertical flow (Given equation -> ↓ -> Target equation with clear box) */}
        <div className="flex flex-col items-start gap-1 min-w-0">
          <div className="inline-flex items-center px-3 py-1 rounded-[4px] bg-slate-100/90 print:bg-stone-100 border border-slate-300 print:border-stone-400 text-[16px] sm:text-[17px] print:text-[14.5px] font-semibold font-sans tabular-nums text-stone-800 whitespace-nowrap">
            {givenExpr}
          </div>
          <div className="pl-10 text-slate-400 print:text-stone-500 text-[13px] leading-none font-bold">
            ↓
          </div>
          <div className="flex items-center gap-1.5 text-[19px] sm:text-[20px] print:text-[16.5px] font-semibold font-sans tabular-nums text-stone-900 whitespace-nowrap">
            {direction === 'add-to-sub' ? (
              <>
                <span>{whole}</span>
                <span>−</span>
                <span>{partA}</span>
                <span>=</span>
                <span className="inline-flex items-center justify-center w-[48px] sm:w-[54px] h-[36px] sm:h-[40px] print:w-[44px] print:h-[32px] rounded-[4px] border-[1.7px] border-[#64748B] print:border-stone-500 bg-[#FAFCFF] print:bg-white">
                  {showAnswer ? (
                    <span className="text-[#1D4ED8] print:text-black font-bold">{partB}</span>
                  ) : (
                    <span className="text-transparent">&nbsp;</span>
                  )}
                </span>
              </>
            ) : (
              <>
                <span>{partA}</span>
                <span>+</span>
                <span className="inline-flex items-center justify-center w-[48px] sm:w-[54px] h-[36px] sm:h-[40px] print:w-[44px] print:h-[32px] rounded-[4px] border-[1.7px] border-[#64748B] print:border-stone-500 bg-[#FAFCFF] print:bg-white">
                  {showAnswer ? (
                    <span className="text-[#1D4ED8] print:text-black font-bold">{partB}</span>
                  ) : (
                    <span className="text-transparent">&nbsp;</span>
                  )}
                </span>
                <span>=</span>
                <span>{whole}</span>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 2. 1-2 10 프레임 (10 만들기 / 받아올림·내림)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'ten-frame') {
    const cell = 24;
    const total1 = Math.min(10, Math.max(0, spec.total));
    const total2 = Math.min(10, Math.max(0, spec.secondCount ?? 0));
    const crossed = Math.max(0, spec.crossedOut ?? 0);
    const hasSecond = total2 > 0 || spec.total > 10;
    const frame2Filled = spec.total > 10 ? Math.min(10, spec.total - 10) : total2;
    const svgW = hasSecond ? 268 : 136;

    // 4종 어린이 친화 흑백 인쇄 안전 아이콘 (검정 테두리 + 연한 음영 배경, 문항별 자동 로테이션)
    const iconKinds = ['star', 'apple', 'heart', 'flower'] as const;
    const seedVal = variantSeed ?? spec.total + (spec.secondCount ?? 0);
    const iconKind = iconKinds[((seedVal % iconKinds.length) + iconKinds.length) % iconKinds.length];

    const renderTenFrameIcon = (cx: number, cy: number, dotStyle: 'solid' | 'open') => {
      const iconFill = dotStyle === 'solid' ? '#CBD5E1' : '#FFFFFF';
      const iconPrintClass = dotStyle === 'solid' ? 'print:fill-[#D1D5DB]' : 'print:fill-white';

      if (iconKind === 'star') {
        return (
          <g transform={`translate(${cx}, ${cy})`}>
            <polygon
              points="0,-7.8 2.2,-2.7 7.6,-2.3 3.4,1.2 4.7,6.5 0,3.6 -4.7,6.5 -3.4,1.2 -7.6,-2.3 -2.2,-2.7"
              fill={iconFill}
              stroke={strokeMain}
              strokeWidth={1.3}
              strokeLinejoin="round"
              className={iconPrintClass}
            />
          </g>
        );
      }

      if (iconKind === 'heart') {
        return (
          <g transform={`translate(${cx}, ${cy + 0.5})`}>
            <path
              d="M 0 6.4 C -1.2 5.2, -7.2 1.6, -7.2 -2.4 C -7.2 -5.3, -4.9 -7.1, -2.5 -7.1 C -1.0 -7.1, -0.2 -6.2, 0 -5.0 C 0.2 -6.2, 1.0 -7.1, 2.5 -7.1 C 4.9 -7.1, 7.2 -5.3, 7.2 -2.4 C 7.2 1.6, 1.2 5.2, 0 6.4 Z"
              fill={iconFill}
              stroke={strokeMain}
              strokeWidth={1.3}
              strokeLinejoin="round"
              className={iconPrintClass}
            />
          </g>
        );
      }

      if (iconKind === 'apple') {
        return (
          <g transform={`translate(${cx}, ${cy + 0.8})`}>
            <path
              d="M 0 -4.1 C -2.3 -5.8, -6.7 -4.6, -6.7 -0.3 C -6.7 4.1, -3.7 6.9, -1.2 6.9 C -0.4 6.9, -0.1 6.4, 0 6.1 C 0.1 6.4, 0.4 6.9, 1.2 6.9 C 3.7 6.9, 6.7 4.1, 6.7 -0.3 C 6.7 -4.6, 2.3 -5.8, 0 -4.1 Z"
              fill={iconFill}
              stroke={strokeMain}
              strokeWidth={1.3}
              strokeLinejoin="round"
              className={iconPrintClass}
            />
            <path
              d="M 0 -4.1 Q 0.3 -6.6 1.2 -7.7"
              fill="none"
              stroke={strokeMain}
              strokeWidth={1.2}
              strokeLinecap="round"
            />
            <path
              d="M 0.6 -5.7 Q 3.6 -7.9 4.9 -5.6 Q 2.7 -4.4 0.6 -5.7 Z"
              fill={dotStyle === 'solid' ? '#E2E8F0' : '#FFFFFF'}
              stroke={strokeMain}
              strokeWidth={0.95}
              strokeLinejoin="round"
            />
          </g>
        );
      }

      // flower: seamless 5-petal blossom with dark outer outline + soft shaded petals + white center
      const petals = [
        [0, -4.1],
        [3.9, -1.3],
        [2.4, 3.3],
        [-2.4, 3.3],
        [-3.9, -1.3],
      ];
      return (
        <g transform={`translate(${cx}, ${cy + 0.3})`}>
          {petals.map(([px, py], pIdx) => (
            <circle
              key={`po-${pIdx}`}
              cx={px}
              cy={py}
              r={3.5}
              fill={strokeMain}
              stroke={strokeMain}
              strokeWidth={2.2}
            />
          ))}
          {petals.map(([px, py], pIdx) => (
            <circle
              key={`pi-${pIdx}`}
              cx={px}
              cy={py}
              r={3.3}
              fill={iconFill}
              className={iconPrintClass}
            />
          ))}
          <circle
            cx={0}
            cy={0}
            r={2.5}
            fill="#FFFFFF"
            stroke={strokeMain}
            strokeWidth={1.15}
          />
        </g>
      );
    };

    const renderFrame = (
      offsetX: number,
      filled: number,
      dotStyle: 'solid' | 'open',
      crossStart?: number
    ) => (
      <g transform={`translate(${offsetX}, 6)`}>
        <rect
          x={0}
          y={0}
          width={cell * 5}
          height={cell * 2}
          rx={4}
          fill="#FFFFFF"
          stroke={strokeMain}
          strokeWidth={1.5}
        />
        {[1, 2, 3, 4].map(i => (
          <line
            key={`v-${i}`}
            x1={i * cell}
            y1={0}
            x2={i * cell}
            y2={cell * 2}
            stroke={strokeSoft}
            strokeWidth={1}
          />
        ))}
        <line x1={0} y1={cell} x2={cell * 5} y2={cell} stroke={strokeSoft} strokeWidth={1} />
        {Array.from({ length: filled }).map((_, idx) => {
          const col = idx % 5;
          const row = Math.floor(idx / 5);
          const cx = col * cell + cell / 2;
          const cy = row * cell + cell / 2;
          const isCrossed = crossStart !== undefined && idx >= crossStart;
          return (
            <g key={`d-${idx}`}>
              {renderTenFrameIcon(cx, cy, dotStyle)}
              {isCrossed && (
                <>
                  <line x1={cx - 6.5} y1={cy - 6.5} x2={cx + 6.5} y2={cy + 6.5} stroke="#DC2626" strokeWidth={1.8} strokeLinecap="round" className="print:stroke-black" />
                  <line x1={cx + 6.5} y1={cy - 6.5} x2={cx - 6.5} y2={cy + 6.5} stroke="#DC2626" strokeWidth={1.8} strokeLinecap="round" className="print:stroke-black" />
                </>
              )}
            </g>
          );
        })}
      </g>
    );

    const crossInFirst =
      spec.mode === 'sub' && crossed > 0 && spec.total <= 10
        ? Math.max(0, total1 - crossed)
        : undefined;
    const crossInSecond =
      spec.mode === 'sub' && crossed > 0 && spec.total > 10
        ? Math.max(0, frame2Filled - crossed)
        : undefined;
    const crossRemainInFirst =
      spec.mode === 'sub' && crossed > frame2Filled && spec.total > 10
        ? Math.max(0, 10 - (crossed - frame2Filled))
        : undefined;

    return (
      <svg
        viewBox={`0 0 ${svgW} 60`}
        style={{ height: compact ? '52px' : '58px', width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label="10 모형 판"
      >
        {renderFrame(6, total1, 'solid', crossRemainInFirst ?? crossInFirst)}
        {hasSecond &&
          renderFrame(
            142,
            frame2Filled,
            spec.mode === 'add' ? 'open' : 'solid',
            crossInSecond
          )}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 3. 2-1 묶어 세기·곱셈 (Grouped Items)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'grouped-items') {
    const groups = Math.max(2, Math.min(6, spec.groups));
    const perGroup = Math.max(2, Math.min(6, spec.perGroup));
    const colsPerBox = perGroup <= 3 ? perGroup : Math.ceil(perGroup / 2);
    const rowsPerBox = perGroup <= 3 ? 1 : 2;
    const dotStep = 17;
    const boxW = Math.max(36, colsPerBox * dotStep + 14);
    const boxH = rowsPerBox === 1 ? 34 : 50;
    const gap = 8;
    const totalW = groups * boxW + (groups - 1) * gap + 8;
    const totalH = boxH + 10;

    return (
      <svg
        viewBox={`0 0 ${totalW} ${totalH}`}
        style={{ height: compact ? '48px' : '56px', width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label={`${perGroup}개씩 ${groups}묶음`}
      >
        {Array.from({ length: groups }).map((_, gIdx) => {
          const x0 = 4 + gIdx * (boxW + gap);
          const y0 = 5;
          return (
            <g key={`grp-${gIdx}`}>
              <rect
                x={x0}
                y={y0}
                width={boxW}
                height={boxH}
                rx={8}
                fill={fillBg}
                stroke="#475569"
                strokeWidth={1.3}
                strokeDasharray="4 2.5"
              />
              {Array.from({ length: perGroup }).map((__, iIdx) => {
                const r = Math.floor(iIdx / colsPerBox);
                const c = iIdx % colsPerBox;
                const rowCount =
                  r === rowsPerBox - 1 ? perGroup - r * colsPerBox : colsPerBox;
                const rowWidth = (rowCount - 1) * dotStep;
                const cx = x0 + boxW / 2 - rowWidth / 2 + c * dotStep;
                const cy =
                  rowsPerBox === 1
                    ? y0 + boxH / 2
                    : y0 + (r === 0 ? 15 : 34);
                return (
                  <g key={`item-${gIdx}-${iIdx}`}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={5.8}
                      fill={fillSoft}
                      stroke={strokeMain}
                      strokeWidth={1.25}
                    />
                    {spec.shape === 'apple' && (
                      <path
                        d={`M ${cx} ${cy - 5.5} Q ${cx + 2} ${cy - 9} ${cx + 4} ${cy - 8}`}
                        fill="none"
                        stroke={strokeMain}
                        strokeWidth={1.1}
                      />
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 3-B. 2-2 곱셈의 원리 (줄 단위 묶음 그림: a개씩 b줄 + 밑줄 + "b줄" 표시)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'multiplication-rows') {
    const rows = Math.max(2, Math.min(5, spec.rows));
    const perRow = Math.max(2, Math.min(6, spec.perRow));
    const itemStep = 28;
    const rowStep = 24;
    const padX = 12;
    const rowLineW = perRow * itemStep + 8;
    const labelW = spec.showRowLabel ? 42 : 6;
    const totalW = padX + rowLineW + labelW;
    const totalH = rows * rowStep + 8;
    const svgH = compact ? Math.min(82, rows * 20 + 10) : Math.min(96, rows * 23 + 10);

    const renderStar = (cx: number, cy: number, r: number) => {
      const pts: string[] = [];
      for (let i = 0; i < 10; i++) {
        const angle = (Math.PI / 5) * i - Math.PI / 2;
        const rad = i % 2 === 0 ? r : r * 0.45;
        pts.push(`${(cx + Math.cos(angle) * rad).toFixed(1)},${(cy + Math.sin(angle) * rad).toFixed(1)}`);
      }
      return (
        <polygon
          points={pts.join(' ')}
          fill={fillSoft}
          stroke={strokeMain}
          strokeWidth={1.25}
          strokeLinejoin="round"
        />
      );
    };

    return (
      <svg
        viewBox={`0 0 ${totalW} ${totalH}`}
        style={{ height: `${svgH}px`, width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label={`${perRow}개씩 ${rows}줄`}
      >
        {Array.from({ length: rows }).map((_, rIdx) => {
          const cy = 12 + rIdx * rowStep;
          const lineY = cy + 10;
          return (
            <g key={`mrow-${rIdx}`}>
              {Array.from({ length: perRow }).map((__, cIdx) => {
                const cx = padX + 12 + cIdx * itemStep;
                if (spec.shape === 'star') {
                  return <g key={`ms-${rIdx}-${cIdx}`}>{renderStar(cx, cy, 7.2)}</g>;
                }
                return (
                  <g key={`mc-${rIdx}-${cIdx}`}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={6.8}
                      fill={spec.shape === 'apple' ? '#E2E8F0' : fillSoft}
                      stroke={strokeMain}
                      strokeWidth={1.35}
                    />
                    {spec.shape === 'apple' && (
                      <path
                        d={`M ${cx} ${cy - 6.8} Q ${cx + 2} ${cy - 10.5} ${cx + 4} ${cy - 9.5}`}
                        fill="none"
                        stroke="#15803D"
                        strokeWidth={1.5}
                        strokeLinecap="round"
                        className="print:stroke-stone-800"
                      />
                    )}
                  </g>
                );
              })}
              <line
                x1={padX}
                y1={lineY}
                x2={padX + rowLineW}
                y2={lineY}
                stroke="#3B82F6"
                strokeWidth={2}
                strokeLinecap="round"
                className="print:stroke-stone-600"
              />
            </g>
          );
        })}
        {spec.showRowLabel && (
          <text
            x={padX + rowLineW + 8}
            y={totalH / 2 + 4}
            fontSize={13}
            fontWeight={700}
            fill="#1D4ED8"
            className="print:fill-stone-800"
          >
            {rows}줄
          </text>
        )}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 4. 3-1 평면도형 (Plane Figures)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'plane-figure') {
    const labels = spec.labels || ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
    const h = compact ? 76 : 92;

    return (
      <svg
        viewBox="0 0 210 100"
        style={{ height: `${h}px`, width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label={`평면도형 ${spec.figure}`}
      >
        {spec.figure === 'segment' && (
          <g>
            <line x1={38} y1={52} x2={172} y2={52} stroke={strokeMain} strokeWidth={2.2} />
            <circle cx={38} cy={52} r={3.6} fill={strokeMain} />
            <circle cx={172} cy={52} r={3.6} fill={strokeMain} />
            <text x={38} y={76} textAnchor="middle" fontSize={14} fontWeight={600} fill={strokeMain}>{labels[0]}</text>
            <text x={172} y={76} textAnchor="middle" fontSize={14} fontWeight={600} fill={strokeMain}>{labels[1]}</text>
          </g>
        )}

        {spec.figure === 'ray' && (
          <g>
            <line x1={42} y1={52} x2={192} y2={52} stroke={strokeMain} strokeWidth={2.2} />
            <circle cx={42} cy={52} r={3.6} fill={strokeMain} />
            <circle cx={136} cy={52} r={3.4} fill={strokeMain} />
            <polyline points="184,46 194,52 184,58" fill="none" stroke={strokeMain} strokeWidth={2} />
            <text x={42} y={76} textAnchor="middle" fontSize={14} fontWeight={600} fill={strokeMain}>{labels[0]}</text>
            <text x={136} y={76} textAnchor="middle" fontSize={14} fontWeight={600} fill={strokeMain}>{labels[1]}</text>
          </g>
        )}

        {spec.figure === 'line' && (
          <g>
            <line x1={18} y1={52} x2={192} y2={52} stroke={strokeMain} strokeWidth={2.2} />
            <polyline points="26,46 16,52 26,58" fill="none" stroke={strokeMain} strokeWidth={2} />
            <polyline points="184,46 194,52 184,58" fill="none" stroke={strokeMain} strokeWidth={2} />
            <circle cx={68} cy={52} r={3.5} fill={strokeMain} />
            <circle cx={142} cy={52} r={3.5} fill={strokeMain} />
            <text x={68} y={76} textAnchor="middle" fontSize={14} fontWeight={600} fill={strokeMain}>{labels[0]}</text>
            <text x={142} y={76} textAnchor="middle" fontSize={14} fontWeight={600} fill={strokeMain}>{labels[1]}</text>
          </g>
        )}

        {(spec.figure === 'angle' || spec.figure === 'acute-angle') && (
          <g>
            <line x1={52} y1={78} x2={168} y2={78} stroke={strokeMain} strokeWidth={2.2} />
            <line x1={52} y1={78} x2={132} y2={18} stroke={strokeMain} strokeWidth={2.2} />
            <path d="M 76 78 A 24 24 0 0 0 70 64" fill="none" stroke={strokeSoft} strokeWidth={1.5} />
            <circle cx={52} cy={78} r={3.4} fill={strokeMain} />
            <text x={136} y={18} fontSize={13.5} fontWeight={600} fill={strokeMain}>{labels[0]}</text>
            <text x={40} y={88} fontSize={13.5} fontWeight={600} fill={strokeMain}>{labels[1]}</text>
            <text x={172} y={82} fontSize={13.5} fontWeight={600} fill={strokeMain}>{labels[2]}</text>
          </g>
        )}

        {spec.figure === 'obtuse-angle' && (
          <g>
            <line x1={96} y1={78} x2={184} y2={78} stroke={strokeMain} strokeWidth={2.2} />
            <line x1={96} y1={78} x2={34} y2={24} stroke={strokeMain} strokeWidth={2.2} />
            <path d="M 120 78 A 24 24 0 0 0 78 62" fill="none" stroke={strokeSoft} strokeWidth={1.5} />
            <circle cx={96} cy={78} r={3.4} fill={strokeMain} />
            <text x={22} y={24} fontSize={13.5} fontWeight={600} fill={strokeMain}>{labels[0]}</text>
            <text x={92} y={95} fontSize={13.5} fontWeight={600} fill={strokeMain}>{labels[1]}</text>
            <text x={188} y={82} fontSize={13.5} fontWeight={600} fill={strokeMain}>{labels[2]}</text>
          </g>
        )}

        {spec.figure === 'right-angle' && (
          <g>
            <line x1={62} y1={80} x2={166} y2={80} stroke={strokeMain} strokeWidth={2.2} />
            <line x1={62} y1={80} x2={62} y2={16} stroke={strokeMain} strokeWidth={2.2} />
            <polyline points="62,64 78,64 78,80" fill="none" stroke={strokeMain} strokeWidth={1.6} />
            <circle cx={62} cy={80} r={3.2} fill={strokeMain} />
            <text x={50} y={20} fontSize={13.5} fontWeight={600} fill={strokeMain}>{labels[0]}</text>
            <text x={48} y={88} fontSize={13.5} fontWeight={600} fill={strokeMain}>{labels[1]}</text>
            <text x={170} y={84} fontSize={13.5} fontWeight={600} fill={strokeMain}>{labels[2]}</text>
          </g>
        )}

        {spec.figure === 'right-triangle' && (
          <g>
            <polygon
              points="54,18 54,84 158,84"
              fill={fillBg}
              stroke={strokeMain}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <polyline points="54,70 68,70 68,84" fill="none" stroke={strokeMain} strokeWidth={1.5} />
          </g>
        )}

        {(spec.figure === 'rectangle' || spec.figure === 'rect-sides') && (
          <g>
            <rect
              x={44}
              y={22}
              width={118}
              height={58}
              fill={fillBg}
              stroke={strokeMain}
              strokeWidth={2}
            />
            <polyline points="44,34 56,34 56,22" fill="none" stroke={strokeMain} strokeWidth={1.3} />
            <polyline points="150,22 150,34 162,34" fill="none" stroke={strokeMain} strokeWidth={1.3} />
            <polyline points="44,68 56,68 56,80" fill="none" stroke={strokeMain} strokeWidth={1.3} />
            <polyline points="150,80 150,68 162,68" fill="none" stroke={strokeMain} strokeWidth={1.3} />
            {spec.sideA && (
              <text x={103} y={16} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={strokeMain}>
                {spec.sideA} cm
              </text>
            )}
            {spec.sideB && (
              <text x={170} y={55} textAnchor="start" fontSize={12.5} fontWeight={600} fill={strokeMain}>
                {spec.sideB} cm
              </text>
            )}
            {spec.missingSide === 'a' && (
              <text x={103} y={96} textAnchor="middle" fontSize={13} fontWeight={700} fill={showAnswer ? answerFill : strokeMain}>
                {showAnswer ? `${spec.sideA} cm` : '□ cm'}
              </text>
            )}
            {spec.missingSide === 'b' && (
              <text x={36} y={55} textAnchor="end" fontSize={13} fontWeight={700} fill={showAnswer ? answerFill : strokeMain}>
                {showAnswer ? `${spec.sideB} cm` : '□ cm'}
              </text>
            )}
          </g>
        )}

        {(spec.figure === 'square' || spec.figure === 'square-sides') && (
          <g>
            <rect
              x={68}
              y={18}
              width={66}
              height={66}
              fill={fillBg}
              stroke={strokeMain}
              strokeWidth={2}
            />
            <polyline points="68,30 80,30 80,18" fill="none" stroke={strokeMain} strokeWidth={1.3} />
            <polyline points="122,18 122,30 134,30" fill="none" stroke={strokeMain} strokeWidth={1.3} />
            <polyline points="68,72 80,72 80,84" fill="none" stroke={strokeMain} strokeWidth={1.3} />
            <polyline points="122,84 122,72 134,72" fill="none" stroke={strokeMain} strokeWidth={1.3} />
            {spec.sideA && (
              <>
                <text x={101} y={13} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={strokeMain}>
                  {spec.sideA} cm
                </text>
                {spec.missingSide && (
                  <text x={142} y={55} textAnchor="start" fontSize={13} fontWeight={700} fill={showAnswer ? answerFill : strokeMain}>
                    {showAnswer ? `${spec.sideA} cm` : '□ cm'}
                  </text>
                )}
              </>
            )}
          </g>
        )}

        {spec.figure === 'trapezoid' && (
          <g>
            <polygon
              points="54,22 126,22 162,82 54,82"
              fill={fillBg}
              stroke={strokeMain}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <polyline points="54,34 66,34 66,22" fill="none" stroke={strokeMain} strokeWidth={1.4} />
            <polyline points="54,70 66,70 66,82" fill="none" stroke={strokeMain} strokeWidth={1.4} />
          </g>
        )}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 5. 3-2 원 (Circle Diagrams)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'circle-diagram') {
    const h = compact ? 84 : 102;
    const r = 34;

    if (spec.variant === 'two-circles') {
      const rVal = spec.radiusCm ?? 4;
      const total = rVal * 4;
      return (
        <svg
          viewBox="0 0 210 104"
          style={{ height: `${h}px`, width: 'auto' }}
          className="block max-w-full overflow-visible select-none"
          aria-label="나란히 놓인 두 원"
        >
          <circle cx={68} cy={48} r={32} fill={fillBg} stroke={strokeMain} strokeWidth={1.8} />
          <circle cx={132} cy={48} r={32} fill={fillBg} stroke={strokeMain} strokeWidth={1.8} />
          <circle cx={68} cy={48} r={2.8} fill={strokeMain} />
          <circle cx={132} cy={48} r={2.8} fill={strokeMain} />
          <line x1={68} y1={48} x2={100} y2={48} stroke={strokeMain} strokeWidth={1.6} />
          <text x={84} y={42} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={strokeMain}>
            {rVal} cm
          </text>
          {/* Total bracket below */}
          <line x1={36} y1={88} x2={164} y2={88} stroke={strokeSoft} strokeWidth={1.4} strokeDasharray="3 2" />
          <line x1={36} y1={83} x2={36} y2={93} stroke={strokeSoft} strokeWidth={1.4} />
          <line x1={164} y1={83} x2={164} y2={93} stroke={strokeSoft} strokeWidth={1.4} />
          <text x={100} y={102} textAnchor="middle" fontSize={12} fontWeight={700} fill={showAnswer ? answerFill : strokeMain}>
            {showAnswer ? `${total} cm` : '전체 □ cm'}
          </text>
        </svg>
      );
    }

    if (spec.variant === 'circle-in-square') {
      const rVal = spec.radiusCm ?? 5;
      const side = rVal * 2;
      const askSide = spec.ask !== 'radius';
      return (
        <svg
          viewBox="0 0 180 106"
          style={{ height: `${h}px`, width: 'auto' }}
          className="block max-w-full overflow-visible select-none"
          aria-label="정사각형 안에 꼭 맞는 원"
        >
          <rect x={44} y={16} width={72} height={72} fill="#FFFFFF" stroke={strokeMain} strokeWidth={1.8} />
          <circle cx={80} cy={52} r={36} fill={fillBg} stroke={strokeMain} strokeWidth={1.8} />
          <circle cx={80} cy={52} r={2.8} fill={strokeMain} />
          <line x1={80} y1={52} x2={116} y2={52} stroke={strokeMain} strokeWidth={1.5} strokeDasharray="3 2" />
          <text x={98} y={46} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={askSide ? strokeMain : showAnswer ? answerFill : strokeMain}>
            {askSide ? `${rVal} cm` : showAnswer ? `${rVal} cm` : '□ cm'}
          </text>
          <text x={124} y={56} textAnchor="start" fontSize={12.5} fontWeight={700} fill={!askSide ? strokeMain : showAnswer ? answerFill : strokeMain}>
            {!askSide ? `${side} cm` : showAnswer ? `${side} cm` : '□ cm'}
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 176 102"
        style={{ height: `${h}px`, width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label="원 도형"
      >
        <circle cx={78} cy={52} r={r} fill={fillBg} stroke={strokeMain} strokeWidth={1.9} />
        <circle cx={78} cy={52} r={3.2} fill={strokeMain} />
        <text x={73} y={66} textAnchor="end" fontSize={12} fontWeight={600} fill={strokeMain}>ㅇ</text>

        {(spec.variant === 'parts-center') && (
          <g>
            <line x1={124} y1={32} x2={83} y2={50} stroke={answerFill} strokeWidth={1.5} className="print:stroke-black" />
            <text x={127} y={35} fontSize={12} fontWeight={700} fill={showAnswer ? answerFill : strokeMain}>
              {showAnswer ? '원의 중심' : '㉠'}
            </text>
          </g>
        )}

        {(spec.variant === 'parts-radius' || spec.variant === 'radius-to-diameter' || spec.variant === 'compass') && (
          <g>
            <line x1={78} y1={52} x2={78 + r} y2={52} stroke={strokeMain} strokeWidth={2} />
            <text x={95} y={44} textAnchor="middle" fontSize={12} fontWeight={700} fill={strokeMain}>
              {spec.radiusCm ? `${spec.radiusCm} cm` : '㉠'}
            </text>
          </g>
        )}

        {(spec.variant === 'parts-diameter' || spec.variant === 'diameter-to-radius') && (
          <g>
            <line x1={78 - r} y1={52} x2={78 + r} y2={52} stroke={strokeMain} strokeWidth={2} />
            <text x={78} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill={strokeMain}>
              {spec.diameterCm ? `${spec.diameterCm} cm` : '㉠'}
            </text>
          </g>
        )}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 6. 2-1 / 3-1 눈금자 (Ruler cm / mm, 0-start & non-zero-start)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'ruler') {
    const startCm = spec.startCm ?? 0;
    const endCm = spec.endCm !== undefined ? spec.endCm : startCm + spec.totalMm / 10;
    const maxCm = Math.max(
      startCm > 0 ? 8 : 5,
      Math.ceil(endCm + (spec.cmOnly ? 1 : 0.5))
    );
    const pxPerMm = maxCm >= 11 ? 2.1 : maxCm >= 9 ? 2.5 : maxCm >= 7 ? 2.8 : 3.2;
    const padX = 16;
    const width = padX * 2 + maxCm * 10 * pxPerMm;
    const startX = startCm * 10 * pxPerMm;
    const endX = endCm * 10 * pxPerMm;
    const barW = Math.max(14, endX - startX);
    const tipW = Math.min(8, Math.max(5, barW * 0.16));

    return (
      <svg
        viewBox={`0 0 ${width} 76`}
        style={{ height: compact ? '58px' : '66px', width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label={
          startCm > 0
            ? `눈금자 ${startCm}cm부터 ${endCm}cm까지`
            : `눈금자 ${spec.totalMm}mm`
        }
      >
        {/* Pencil / bar above ruler */}
        <g transform={`translate(${padX}, 10)`}>
          <rect
            x={startX}
            y={0}
            width={Math.max(8, barW - tipW)}
            height={16}
            rx={2}
            fill={fillSoft}
            stroke={strokeMain}
            strokeWidth={1.4}
          />
          <polygon
            points={`${startX + Math.max(8, barW - tipW)},0 ${endX},8 ${startX + Math.max(8, barW - tipW)},16`}
            fill="#FFFFFF"
            stroke={strokeMain}
            strokeWidth={1.4}
          />
          {startCm > 0 && (
            <line
              x1={startX}
              y1={16}
              x2={startX}
              y2={32}
              stroke={showAnswer ? answerFill : '#64748B'}
              strokeWidth={1.2}
              strokeDasharray="2.5 2"
            />
          )}
          <line
            x1={endX}
            y1={16}
            x2={endX}
            y2={32}
            stroke={showAnswer ? answerFill : '#64748B'}
            strokeWidth={1.2}
            strokeDasharray="2.5 2"
          />
        </g>

        {/* Ruler body */}
        <rect
          x={padX - 6}
          y={32}
          width={maxCm * 10 * pxPerMm + 12}
          height={34}
          rx={3}
          fill="#FFFFFF"
          stroke={strokeMain}
          strokeWidth={1.5}
        />

        {Array.from({ length: maxCm * 10 + 1 }).map((_, mm) => {
          const isCm = mm % 10 === 0;
          const isHalf = mm % 5 === 0 && !isCm;
          if (spec.cmOnly && !isCm && !isHalf) return null;
          const x = padX + mm * pxPerMm;
          const tickH = isCm ? 14 : isHalf ? (spec.cmOnly ? 8 : 10) : 6;
          return (
            <g key={mm}>
              <line
                x1={x}
                y1={32}
                x2={x}
                y2={32 + tickH}
                stroke={isHalf && spec.cmOnly ? '#94A3B8' : strokeMain}
                strokeWidth={isCm ? 1.5 : 0.9}
              />
              {isCm && (
                <text
                  x={x}
                  y={59}
                  textAnchor="middle"
                  fontSize={10.5}
                  fontWeight={600}
                  fill={strokeMain}
                >
                  {mm / 10}
                </text>
              )}
            </g>
          );
        })}
        <text
          x={padX + maxCm * 10 * pxPerMm + 3}
          y={59}
          textAnchor="end"
          fontSize={9}
          fontWeight={600}
          fill={strokeSoft}
        >
          cm
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 7. 아날로그 시계 (전 학년 공통: 시침 빨간색·굵게, 분침 파란색 통일)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'clock') {
    const cx = 48;
    const cy = 48;
    const r = 41;
    const sec = spec.second ?? 0;
    const minAngle = ((spec.minute + sec / 60) * 6 - 90) * (Math.PI / 180);
    const hourAngle = (((spec.hour % 12) + spec.minute / 60) * 30 - 90) * (Math.PI / 180);
    const secAngle = (sec * 6 - 90) * (Math.PI / 180);
    const hideHands = Boolean(spec.blankHands && !showAnswer);
    const isAnswerDrawnHands = Boolean(spec.blankHands && showAnswer);
    const isEnlargedCell = Boolean(spec.enlargedInCell);
    const hourHandColor = '#DC2626';
    const minuteHandColor = '#2563EB';

    return (
      <svg
        viewBox="0 0 96 96"
        style={
          spec.enlarged || isEnlargedCell
            ? undefined
            : { height: compact ? '76px' : '88px', width: 'auto' }
        }
        className={`block max-w-full overflow-visible select-none ${
          spec.enlarged
            ? 'h-[158px] print:h-[144px] w-auto mx-auto'
            : isEnlargedCell
            ? 'h-[118px] sm:h-[126px] print:h-[108px] w-auto mx-auto'
            : ''
        }`}
        aria-label={
          hideHands
            ? `빈 시계판 (${spec.hour}시${spec.minute > 0 ? ` ${spec.minute}분` : ''} 그리기)`
            : `시계 ${spec.hour}시 ${spec.minute}분`
        }
      >
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="#FFFFFF"
          stroke={strokeMain}
          strokeWidth={spec.enlarged ? 2.1 : isEnlargedCell ? 2.0 : 2}
        />
        {Array.from({ length: 60 }).map((_, i) => {
          const ang = (i * 6 - 90) * (Math.PI / 180);
          const isHour = i % 5 === 0;
          if (spec.enlarged && !isHour) {
            return null;
          }
          const r1 = r - (isHour ? (spec.enlarged || isEnlargedCell ? 6.2 : 6) : isEnlargedCell ? 3.4 : 3);
          return (
            <line
              key={i}
              x1={cx + r1 * Math.cos(ang)}
              y1={cy + r1 * Math.sin(ang)}
              x2={cx + r * Math.cos(ang)}
              y2={cy + r * Math.sin(ang)}
              stroke={strokeMain}
              strokeWidth={
                isHour
                  ? spec.enlarged || isEnlargedCell
                    ? 1.75
                    : 1.5
                  : isEnlargedCell
                  ? 0.85
                  : 0.7
              }
            />
          );
        })}
        {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
          const ang = (idx * 30 - 90) * (Math.PI / 180);
          const numRadius = spec.enlarged ? 27.5 : isEnlargedCell ? 27.5 : 28;
          return (
            <text
              key={num}
              x={cx + numRadius * Math.cos(ang)}
              y={cy + numRadius * Math.sin(ang) + (spec.enlarged || isEnlargedCell ? 3.6 : 3.5)}
              textAnchor="middle"
              fontSize={spec.enlarged ? 10.5 : isEnlargedCell ? 9.8 : 9.5}
              fontWeight={spec.enlarged || isEnlargedCell ? 700 : 600}
              fill={strokeMain}
            >
              {num}
            </text>
          );
        })}
        {!hideHands && (
          <>
            {/* Minute hand (파란색 분침 — 시침 아래 그려 빨간 시침이 항상 선명하게 보이도록) */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + (isEnlargedCell ? 32.5 : 29) * Math.cos(minAngle)}
              y2={cy + (isEnlargedCell ? 32.5 : 29) * Math.sin(minAngle)}
              stroke={minuteHandColor}
              strokeWidth={spec.enlarged ? 2.2 : isEnlargedCell ? 2.1 : 2.0}
              strokeLinecap="round"
              className={isAnswerDrawnHands ? 'worksheet-answer-value' : undefined}
            />
            {/* Hour hand (빨간색·굵은 시침) */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + 18.5 * Math.cos(hourAngle)}
              y2={cy + 18.5 * Math.sin(hourAngle)}
              stroke={hourHandColor}
              strokeWidth={spec.enlarged ? 3.8 : isEnlargedCell ? 3.6 : 3.4}
              strokeLinecap="round"
              className={isAnswerDrawnHands ? 'worksheet-answer-value' : undefined}
            />
          </>
        )}
        {/* Second hand (thin dark slate dashed so it never collides with red hour hand) */}
        {!hideHands && spec.second !== undefined && (
          <line
            x1={cx}
            y1={cy}
            x2={cx + 31 * Math.cos(secAngle)}
            y2={cy + 31 * Math.sin(secAngle)}
            stroke="#334155"
            strokeWidth={1.1}
            strokeDasharray="3 1.5"
            className="print:stroke-stone-700"
          />
        )}
        <circle cx={cx} cy={cy} r={spec.enlarged || isEnlargedCell ? 2.8 : 2.6} fill={strokeMain} />
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 7-B. 두 시계 비교 (Clock Pair — 시침 빨간색·굵게, 분침 파란색 통일)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'clock-pair') {
    const renderMiniClock = (ox: number, hour: number, minute: number, label?: string) => {
      const cx = ox + 40;
      const cy = 42;
      const r = 34;
      const minAngle = (minute * 6 - 90) * (Math.PI / 180);
      const hourAngle = (((hour % 12) + minute / 60) * 30 - 90) * (Math.PI / 180);
      return (
        <g>
          <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke={strokeMain} strokeWidth={1.8} />
          {Array.from({ length: 60 }).map((_, i) => {
            const ang = (i * 6 - 90) * (Math.PI / 180);
            const isHour = i % 5 === 0;
            const r1 = r - (isHour ? 5 : 2.5);
            return (
              <line
                key={i}
                x1={cx + r1 * Math.cos(ang)}
                y1={cy + r1 * Math.sin(ang)}
                x2={cx + r * Math.cos(ang)}
                y2={cy + r * Math.sin(ang)}
                stroke={strokeMain}
                strokeWidth={isHour ? 1.3 : 0.6}
              />
            );
          })}
          {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
            const ang = (idx * 30 - 90) * (Math.PI / 180);
            return (
              <text
                key={num}
                x={cx + 23.5 * Math.cos(ang)}
                y={cy + 23.5 * Math.sin(ang) + 3}
                textAnchor="middle"
                fontSize={8.2}
                fontWeight={600}
                fill={strokeMain}
              >
                {num}
              </text>
            );
          })}
          {/* Minute hand (blue) */}
          <line
            x1={cx}
            y1={cy}
            x2={cx + 23.5 * Math.cos(minAngle)}
            y2={cy + 23.5 * Math.sin(minAngle)}
            stroke="#2563EB"
            strokeWidth={1.8}
            strokeLinecap="round"
          />
          {/* Hour hand (bold red) */}
          <line
            x1={cx}
            y1={cy}
            x2={cx + 15.5 * Math.cos(hourAngle)}
            y2={cy + 15.5 * Math.sin(hourAngle)}
            stroke="#DC2626"
            strokeWidth={3.0}
            strokeLinecap="round"
          />
          <circle cx={cx} cy={cy} r={2.2} fill={strokeMain} />
          {label && (
            <text
              x={cx}
              y={88}
              textAnchor="middle"
              fontSize={9.5}
              fontWeight={500}
              fill={strokeSoft}
            >
              {label}
            </text>
          )}
        </g>
      );
    };

    const hasLabel = Boolean(spec.startLabel || spec.endLabel);
    const vbH = hasLabel ? 94 : 84;
    return (
      <svg
        viewBox={`0 0 194 ${vbH}`}
        style={{ height: compact ? '74px' : '86px', width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label={`시작 ${spec.startHour}시 ${spec.startMinute}분에서 끝 ${spec.endHour}시 ${spec.endMinute}분`}
      >
        {renderMiniClock(2, spec.startHour, spec.startMinute, spec.startLabel)}
        {/* Connecting arrow */}
        <line x1={88} y1={42} x2={104} y2={42} stroke={strokeMain} strokeWidth={1.6} />
        <polyline
          points="99,37.5 105,42 99,46.5"
          fill="none"
          stroke={strokeMain}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {renderMiniClock(112, spec.endHour, spec.endMinute, spec.endLabel)}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 7-C. 수직 3행 뛰어 세기 (2-2 1단원 네 자리 수 경계값 자릿수 정렬)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'vertical-skip-count') {
    return (
      <div
        className="flex flex-col items-center justify-center gap-1 py-1 select-none w-full"
        aria-label={`수직 뛰어 세기 ${spec.values.join(' → ')}`}
      >
        {spec.values.map((val, idx) => {
          const isBlank = idx === spec.blankIndex;
          return (
            <React.Fragment key={idx}>
              {idx > 0 && (
                <div className="text-slate-400 print:text-stone-500 text-[13px] print:text-[11px] font-bold leading-none">
                  ↓
                </div>
              )}
              {isBlank ? (
                <div className="inline-flex items-center justify-center w-[112px] sm:w-[122px] print:w-[100px] h-[36px] sm:h-[38px] print:h-[32px] rounded-[5px] border-[1.7px] border-[#64748B] print:border-stone-500 bg-[#FAFCFF] print:bg-white font-sans font-bold tabular-nums tracking-[0.16em] text-[19px] sm:text-[21px] print:text-[17px] leading-none">
                  {showAnswer ? (
                    <span className="worksheet-answer-value text-[#1D4ED8] print:text-black">
                      {val}
                    </span>
                  ) : (
                    <span className="text-transparent">&nbsp;</span>
                  )}
                </div>
              ) : (
                <div className="inline-flex items-center justify-center w-[112px] sm:w-[122px] print:w-[100px] h-[32px] sm:h-[34px] print:h-[28px] font-sans font-bold tabular-nums tracking-[0.16em] text-[19px] sm:text-[21px] print:text-[17px] text-[#0B172A] leading-none">
                  {val}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 8. 3-1 소수 수직선 (Decimal Number Line)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'decimal-number-line') {
    const wholes = Math.max(1, spec.maxWhole - spec.minWhole);
    const totalTicks = wholes * 10;
    const xStart = 20;
    const xEnd = 248;
    const yAxis = 52;
    const stepX = (xEnd - xStart) / totalTicks;
    const arrowX = xStart + spec.targetTenths * stepX;
    const decVal = ((spec.minWhole * 10 + spec.targetTenths) / 10).toFixed(1);

    return (
      <svg
        viewBox="0 0 268 78"
        style={{ height: compact ? '60px' : '68px', width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label={`소수 수직선 ${decVal}`}
      >
        <line x1={xStart} y1={yAxis} x2={xEnd} y2={yAxis} stroke={strokeMain} strokeWidth={2} />
        {Array.from({ length: totalTicks + 1 }).map((_, idx) => {
          const x = xStart + idx * stepX;
          const isWhole = idx % 10 === 0;
          const isHalf = idx % 5 === 0 && !isWhole;
          const halfH = isWhole ? 9 : isHalf ? 6 : 4;
          return (
            <g key={idx}>
              <line
                x1={x}
                y1={yAxis - halfH}
                x2={x}
                y2={yAxis + halfH}
                stroke={strokeMain}
                strokeWidth={isWhole ? 2 : 1.1}
              />
              {isWhole && (
                <text
                  x={x}
                  y={yAxis + 22}
                  textAnchor="middle"
                  fontSize={12.5}
                  fontWeight={600}
                  fill={strokeMain}
                >
                  {spec.minWhole + idx / 10}
                </text>
              )}
            </g>
          );
        })}

        {/* Downward arrow pointing to target tick */}
        <line x1={arrowX} y1={16} x2={arrowX} y2={yAxis - 10} stroke={answerFill} strokeWidth={2} className="print:stroke-black" />
        <polygon
          points={`${arrowX},${yAxis - 6} ${arrowX - 4.5},${yAxis - 14} ${arrowX + 4.5},${yAxis - 14}`}
          fill={answerFill}
          className="print:fill-black"
        />
        {showAnswer && (
          <text
            x={arrowX}
            y={12}
            textAnchor="middle"
            fontSize={12}
            fontWeight={700}
            fill={answerFill}
            className="print:fill-black"
          >
            {decVal}
          </text>
        )}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 9. 3-1 단위분수 비교 막대 (Stacked Fraction Compare Bars)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'fraction-compare-bars') {
    const barW = 192;
    const barH = 22;
    const renderBar = (y: number, denom: number, num: number) => {
      const segW = barW / denom;
      return (
        <g transform={`translate(10, ${y})`}>
          {Array.from({ length: denom }).map((_, idx) => (
            <rect
              key={idx}
              x={idx * segW}
              y={0}
              width={segW}
              height={barH}
              fill={idx < num ? fillSoft : '#FFFFFF'}
              stroke={strokeMain}
              strokeWidth={1.4}
              className={idx < num ? 'fv-filled' : ''}
            />
          ))}
        </g>
      );
    };

    return (
      <svg
        viewBox="0 0 212 64"
        style={{ height: compact ? '52px' : '58px', width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label="분수 크기 비교 막대"
      >
        {renderBar(6, spec.leftDenom, spec.leftNum)}
        {renderBar(36, spec.rightDenom, spec.rightNum)}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 10. 3-2 들이 비커 (Upgraded Graduated Beaker L / mL - crisp 100mL ticks)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'beaker') {
    const maxL = spec.maxLiters ?? Math.max(2, spec.liters + 1);
    const beakerH = 76;
    const beakerW = 58;
    const topY = 12;
    const bottomY = topY + beakerH;
    const usableH = beakerH - 10;
    const totalMl = spec.liters * 1000 + spec.ml;
    const fillRatio = Math.min(1, totalMl / (maxL * 1000));
    const fillH = fillRatio * usableH;
    const waterY = bottomY - fillH;

    return (
      <svg
        viewBox="0 0 132 96"
        style={{ height: compact ? '76px' : '86px', width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label={`비커 ${spec.liters}L ${spec.ml}mL`}
      >
        {/* Water fill */}
        <rect
          x={18}
          y={waterY}
          width={beakerW}
          height={fillH}
          fill="#DBEAFE"
          className="print:fill-stone-200"
        />
        {/* Crisp meniscus water-level highlight line */}
        <line
          x1={18}
          y1={waterY}
          x2={18 + beakerW}
          y2={waterY}
          stroke={answerFill}
          strokeWidth={1.6}
          className="print:stroke-stone-900"
        />
        {/* Left small arrow pointer at exact water level */}
        <polygon
          points={`16,${waterY} 10,${waterY - 3} 10,${waterY + 3}`}
          fill={answerFill}
          className="print:fill-stone-900"
        />
        {/* Beaker glass outline */}
        <path
          d={`M 13 10 L 18 14 L 18 ${bottomY} L ${18 + beakerW} ${bottomY} L ${18 + beakerW} 10`}
          fill="none"
          stroke={strokeMain}
          strokeWidth={1.8}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {/* Ticks (every 100 mL, medium at 500 mL, major at 1 L) */}
        {Array.from({ length: maxL * 10 + 1 }).map((_, idx) => {
          if (idx === 0) return null;
          const y = bottomY - (idx / (maxL * 10)) * usableH;
          const isL = idx % 10 === 0;
          const isHalf = idx % 5 === 0 && !isL;
          const tickLen = isL ? 16 : isHalf ? 11 : 6;
          return (
            <g key={idx}>
              <line
                x1={18 + beakerW - tickLen}
                y1={y}
                x2={18 + beakerW}
                y2={y}
                stroke={strokeMain}
                strokeWidth={isL ? 1.5 : isHalf ? 1.15 : 0.75}
              />
              {isL && (
                <text x={18 + beakerW + 5} y={y + 3.5} fontSize={10.5} fontWeight={700} fill={strokeMain}>
                  {idx / 10} L
                </text>
              )}
              {isHalf && maxL <= 3 && (
                <text x={18 + beakerW + 5} y={y + 2.8} fontSize={7.8} fontWeight={500} fill={strokeSoft}>
                  500
                </text>
              )}
            </g>
          );
        })}
        <text x={18 + beakerW / 2} y={bottomY + 8} textAnchor="middle" fontSize={8} fontWeight={500} fill={strokeSoft}>
          작은 눈금 1칸 = 100 mL
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 11. 3-2 무게 저울 (Upgraded Spring Dial Scale kg / g - crisp 100g ticks)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'scale') {
    const maxKg = spec.maxKg ?? 4;
    const totalG = spec.kg * 1000 + spec.g;
    const angle = ((totalG / (maxKg * 1000)) * 360 - 90) * (Math.PI / 180);
    const cx = 56;
    const cy = 54;
    const r = 36;

    return (
      <svg
        viewBox="0 0 112 102"
        style={{ height: compact ? '78px' : '88px', width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label={`저울 ${spec.kg}kg ${spec.g}g`}
      >
        {/* Top weighing tray */}
        <path
          d="M 28 11 L 84 11 L 78 16 L 34 16 Z"
          fill={fillBg}
          stroke={strokeMain}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        <line x1={56} y1={16} x2={56} y2={18} stroke={strokeMain} strokeWidth={2.4} />
        {/* Scale body */}
        <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke={strokeMain} strokeWidth={1.9} />
        {Array.from({ length: maxKg * 10 }).map((_, idx) => {
          const ang = ((idx / (maxKg * 10)) * 360 - 90) * (Math.PI / 180);
          const isKg = idx % 10 === 0;
          const isHalf = idx % 5 === 0 && !isKg;
          const r1 = r - (isKg ? 8 : isHalf ? 5.5 : 3.2);
          return (
            <g key={idx}>
              <line
                x1={cx + r1 * Math.cos(ang)}
                y1={cy + r1 * Math.sin(ang)}
                x2={cx + r * Math.cos(ang)}
                y2={cy + r * Math.sin(ang)}
                stroke={strokeMain}
                strokeWidth={isKg ? 1.6 : isHalf ? 1.1 : 0.7}
              />
              {isKg && (
                <text
                  x={cx + (r - 15) * Math.cos(ang)}
                  y={cy + (r - 15) * Math.sin(ang) + 3.2}
                  textAnchor="middle"
                  fontSize={9}
                  fontWeight={700}
                  fill={strokeMain}
                >
                  {idx === 0 ? '0' : `${idx / 10}kg`}
                </text>
              )}
            </g>
          );
        })}
        {/* Crisp arrow needle */}
        <line
          x1={cx}
          y1={cy}
          x2={cx + 25 * Math.cos(angle)}
          y2={cy + 25 * Math.sin(angle)}
          stroke={answerFill}
          strokeWidth={2.1}
          strokeLinecap="round"
          className="print:stroke-black"
        />
        <circle cx={cx + 26 * Math.cos(angle)} cy={cy + 26 * Math.sin(angle)} r={1.8} fill={answerFill} className="print:fill-black" />
        <circle cx={cx} cy={cy} r={3} fill={strokeMain} />
        <text x={cx} y={99} textAnchor="middle" fontSize={8} fontWeight={500} fill={strokeSoft}>
          작은 눈금 1칸 = 100 g
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 11b. 3-2 양팔저울 비교 (Balance Scale: Tilt or Double-Count, 교과서 108~109쪽)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'balance-scale') {
    if (spec.mode === 'tilt') {
      const tiltLeftDown = spec.heavierSide !== 'right';
      const ly = tiltLeftDown ? 50 : 34;
      const ry = tiltLeftDown ? 34 : 50;

      const renderPanObject = (label: string, cx: number, baseY: number) => {
        if (label === '수박') {
          return (
            <g>
              <circle cx={cx} cy={baseY - 12} r={12} fill="#2E7D32" stroke="#1B5E20" strokeWidth={1.1} />
              <path d={`M ${cx - 5} ${baseY - 23} Q ${cx - 8} ${baseY - 12} ${cx - 5} ${baseY - 1}`} fill="none" stroke="#14532D" strokeWidth={1.6} />
              <path d={`M ${cx} ${baseY - 24} Q ${cx - 1} ${baseY - 12} ${cx} ${baseY}`} fill="none" stroke="#14532D" strokeWidth={1.6} />
              <path d={`M ${cx + 5} ${baseY - 23} Q ${cx + 8} ${baseY - 12} ${cx + 5} ${baseY - 1}`} fill="none" stroke="#14532D" strokeWidth={1.6} />
              <path d={`M ${cx} ${baseY - 24} Q ${cx + 2} ${baseY - 28} ${cx + 5} ${baseY - 27}`} fill="none" stroke="#166534" strokeWidth={1.5} strokeLinecap="round" />
            </g>
          );
        }
        if (label === '참외') {
          return (
            <g>
              <ellipse cx={cx} cy={baseY - 9} rx={8.5} ry={9.5} fill="#BEF264" stroke="#65A30D" strokeWidth={1} />
              <path d={`M ${cx - 3.5} ${baseY - 17.5} Q ${cx - 5} ${baseY - 9} ${cx - 3.5} ${baseY - 0.5}`} fill="none" stroke="#F7FEE7" strokeWidth={1.2} />
              <path d={`M ${cx + 3.5} ${baseY - 17.5} Q ${cx + 5} ${baseY - 9} ${cx + 3.5} ${baseY - 0.5}`} fill="none" stroke="#F7FEE7" strokeWidth={1.2} />
              <path d={`M ${cx} ${baseY - 18.5} L ${cx - 2} ${baseY - 21.5}`} fill="none" stroke="#4D7C0F" strokeWidth={1.4} strokeLinecap="round" />
            </g>
          );
        }
        if (label === '축구공') {
          return (
            <g>
              <circle cx={cx} cy={baseY - 11.5} r={11.5} fill="#FFFFFF" stroke="#334155" strokeWidth={1.3} />
              <polygon points={`${cx},${baseY - 16} ${cx + 4.5},${baseY - 12.5} ${cx + 2.8},${baseY - 7.5} ${cx - 2.8},${baseY - 7.5} ${cx - 4.5},${baseY - 12.5}`} fill="#1E293B" />
              <line x1={cx} y1={baseY - 16} x2={cx} y2={baseY - 23} stroke="#475569" strokeWidth={1} />
              <line x1={cx + 4.5} y1={baseY - 12.5} x2={cx + 10.5} y2={baseY - 14.5} stroke="#475569" strokeWidth={1} />
              <line x1={cx - 4.5} y1={baseY - 12.5} x2={cx - 10.5} y2={baseY - 14.5} stroke="#475569" strokeWidth={1} />
              <line x1={cx + 2.8} y1={baseY - 7.5} x2={cx + 7.5} y2={baseY - 3} stroke="#475569" strokeWidth={1} />
              <line x1={cx - 2.8} y1={baseY - 7.5} x2={cx - 7.5} y2={baseY - 3} stroke="#475569" strokeWidth={1} />
            </g>
          );
        }
        if (label === '탁구공') {
          return (
            <g>
              <circle cx={cx} cy={baseY - 7} r={7} fill="#FEF3C7" stroke="#D97706" strokeWidth={1.1} />
              <circle cx={cx - 2} cy={baseY - 9} r={1.8} fill="#FFFFFF" opacity={0.8} />
            </g>
          );
        }
        if (label === '가방') {
          return (
            <g>
              <path d={`M ${cx - 4} ${baseY - 21} Q ${cx} ${baseY - 26} ${cx + 4} ${baseY - 21}`} fill="none" stroke="#334155" strokeWidth={1.6} />
              <rect x={cx - 10} y={baseY - 21} width={20} height={21} rx={5} fill="#60A5FA" stroke="#1E40AF" strokeWidth={1.2} />
              <rect x={cx - 6.5} y={baseY - 10} width={13} height={8} rx={2} fill="#93C5FD" stroke="#1E40AF" strokeWidth={1} />
            </g>
          );
        }
        if (label === '필통') {
          return (
            <g>
              <rect x={cx - 11} y={baseY - 10} width={22} height={10} rx={3} fill="#A7F3D0" stroke="#047857" strokeWidth={1.1} />
              <line x1={cx - 9} y1={baseY - 6} x2={cx + 9} y2={baseY - 6} stroke="#047857" strokeWidth={1} strokeDasharray="2 1.5" />
            </g>
          );
        }
        return (
          <g>
            <rect x={cx - 16} y={baseY - 16} width={32} height={15} rx={3} fill="#FFFFFF" stroke="#64748B" strokeWidth={1.1} />
            <text x={cx} y={baseY - 5.5} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#1E293B">
              {label}
            </text>
          </g>
        );
      };

      return (
        <svg
          viewBox="0 0 132 82"
          style={{ height: compact ? '68px' : '76px', width: 'auto' }}
          className="block max-w-full overflow-visible select-none [print-color-adjust:exact] [-webkit-print-color-adjust:exact]"
          aria-label={`양팔저울 ${spec.leftLabel}과 ${spec.rightLabel} 비교`}
        >
          {/* Base & Fulcrum */}
          <path d="M 44 76 L 56 69 L 76 69 L 88 76 Z" fill="#94A3B8" />
          <path d="M 59 69 L 66 47 L 73 69 Z" fill="#64748B" />
          <line x1={42} y1={76} x2={90} y2={76} stroke="#64748B" strokeWidth={2} strokeLinecap="round" />

          {/* Tilted Beam */}
          <line x1={26} y1={ly + 11} x2={106} y2={ry + 11} stroke="#64748B" strokeWidth={2.8} strokeLinecap="round" />
          <circle cx={66} cy={53} r={3.2} fill="#FFFFFF" stroke="#64748B" strokeWidth={1.6} />

          {/* Left Pan Stem & Warm Pan */}
          <line x1={26} y1={ly + 11} x2={26} y2={ly + 2} stroke="#94A3B8" strokeWidth={2.2} />
          <path d={`M 8 ${ly} L 44 ${ly} L 40 ${ly + 5.5} Q 26 ${ly + 7.5} 12 ${ly + 5.5} Z`} fill="#FCD34D" stroke="#F59E0B" strokeWidth={0.9} />
          {renderPanObject(spec.leftLabel, 26, ly)}

          {/* Right Pan Stem & Warm Pan */}
          <line x1={106} y1={ry + 11} x2={106} y2={ry + 2} stroke="#94A3B8" strokeWidth={2.2} />
          <path d={`M 88 ${ry} L 124 ${ry} L 120 ${ry + 5.5} Q 106 ${ry + 7.5} 92 ${ry + 5.5} Z`} fill="#FCD34D" stroke="#F59E0B" strokeWidth={0.9} />
          {renderPanObject(spec.rightLabel, 106, ry)}
        </svg>
      );
    }

    // Double balanced scales: e.g. 지우개 = 클립 32개 | 크레파스 = 클립 24개
    const unit = spec.unitName || '클립';
    const renderMiniScale = (offsetX: number, itemLabel: string, count: number) => (
      <g transform={`translate(${offsetX}, 0)`}>
        <rect x={2} y={4} width={114} height={70} rx={5} fill="#FAFCFF" stroke="#CBD5E1" strokeWidth={1.1} className="print:fill-white print:stroke-stone-400" />
        {/* Post & base */}
        <line x1={59} y1={18} x2={59} y2={58} stroke={strokeMain} strokeWidth={2} />
        <path d="M 45 63 L 52 57 L 66 57 L 73 63 Z" fill={fillSoft} stroke={strokeMain} strokeWidth={1.3} />
        {/* Horizontal balanced beam */}
        <line x1={26} y1={22} x2={92} y2={22} stroke={strokeMain} strokeWidth={2} strokeLinecap="round" />
        <circle cx={59} cy={22} r={2.8} fill="#FFFFFF" stroke={strokeMain} strokeWidth={1.5} />
        {/* Left pan (object) */}
        <line x1={26} y1={22} x2={17} y2={38} stroke={strokeSoft} strokeWidth={1} />
        <line x1={26} y1={22} x2={35} y2={38} stroke={strokeSoft} strokeWidth={1} />
        <path d="M 12 38 Q 26 44 40 38 Z" fill={fillBg} stroke={strokeMain} strokeWidth={1.2} />
        <text x={26} y={35} textAnchor="middle" fontSize={10} fontWeight={700} fill={strokeMain}>
          {itemLabel}
        </text>
        {/* Right pan (unit count) */}
        <line x1={92} y1={22} x2={83} y2={38} stroke={strokeSoft} strokeWidth={1} />
        <line x1={92} y1={22} x2={101} y2={38} stroke={strokeSoft} strokeWidth={1} />
        <path d="M 78 38 Q 92 44 106 38 Z" fill={fillBg} stroke={strokeMain} strokeWidth={1.2} />
        <text x={92} y={35} textAnchor="middle" fontSize={9.2} fontWeight={700} fill={answerFill} className="print:fill-black">
          {unit} {count}개
        </text>
      </g>
    );

    return (
      <svg
        viewBox="0 0 244 76"
        style={{ height: compact ? '66px' : '74px', width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label={`${spec.leftLabel}과 ${spec.rightLabel} 양팔저울 비교`}
      >
        {renderMiniScale(0, spec.leftLabel, spec.leftCount ?? 32)}
        {renderMiniScale(124, spec.rightLabel, spec.rightCount ?? 24)}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 12. 3-2 그림그래프 (Clean Textbook Picture Graph Table)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'picture-graph') {
    const unit = spec.unitName || '명';
    return (
      <div className="w-full max-w-[300px] text-[12px] text-stone-900 select-none">
        <div className="border border-stone-400 rounded-[4px] overflow-hidden bg-white">
          <table className="w-full border-collapse">
            <tbody>
              {spec.rows.map((row, rIdx) => {
                const bigCount = Math.floor(row.value / spec.bigValue);
                const smallCount = Math.floor(
                  (row.value % spec.bigValue) / spec.smallValue
                );
                return (
                  <tr
                    key={`${row.label}-${rIdx}`}
                    className={rIdx < spec.rows.length - 1 ? 'border-b border-stone-300' : ''}
                  >
                    <td className="w-[62px] px-2 py-1.5 bg-slate-50 print:bg-stone-100 border-r border-stone-300 font-semibold text-center whitespace-nowrap">
                      {row.label}
                    </td>
                    <td className="px-2 py-1.5">
                      <div className="flex items-center flex-wrap gap-1">
                        {Array.from({ length: bigCount }).map((_, i) => (
                          <svg key={`b-${i}`} viewBox="0 0 18 18" className="w-[17px] h-[17px] shrink-0">
                            <circle cx={9} cy={9} r={7.5} fill="#CBD5E1" stroke="#18181B" strokeWidth={1.3} className="fv-filled" />
                            <circle cx={6.6} cy={7.6} r={1} fill="#18181B" />
                            <circle cx={11.4} cy={7.6} r={1} fill="#18181B" />
                            <path d="M 6.5 11 Q 9 13.2 11.5 11" fill="none" stroke="#18181B" strokeWidth={1.1} strokeLinecap="round" />
                          </svg>
                        ))}
                        {Array.from({ length: smallCount }).map((_, i) => (
                          <svg key={`s-${i}`} viewBox="0 0 14 14" className="w-[12px] h-[12px] shrink-0">
                            <circle cx={7} cy={7} r={5.5} fill="#FFFFFF" stroke="#18181B" strokeWidth={1.2} />
                            <circle cx={5.4} cy={6} r={0.8} fill="#18181B" />
                            <circle cx={8.6} cy={6} r={0.8} fill="#18181B" />
                            <path d="M 5.2 8.6 Q 7 10 8.8 8.6" fill="none" stroke="#18181B" strokeWidth={0.9} strokeLinecap="round" />
                          </svg>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-1 flex items-center justify-end gap-2.5 text-[10.5px] font-medium text-stone-600 print:text-stone-800">
          <span className="inline-flex items-center gap-1">
            <svg viewBox="0 0 18 18" className="w-[13px] h-[13px]">
              <circle cx={9} cy={9} r={7.5} fill="#CBD5E1" stroke="#18181B" strokeWidth={1.4} />
            </svg>
            <span>{spec.bigValue}{unit}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <svg viewBox="0 0 14 14" className="w-[10px] h-[10px]">
              <circle cx={7} cy={7} r={5.5} fill="#FFFFFF" stroke="#18181B" strokeWidth={1.3} />
            </svg>
            <span>{spec.smallValue}{unit}</span>
          </span>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 13. 4-2 소수 두 자리 수 10x10 모눈종이 (1 = 100칸, 1줄 = 0.1, 1칸 = 0.01)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'decimal-hundred-grid') {
    const totalFilled = Math.max(1, Math.min(199, spec.filledHundredths));
    const gridCount = totalFilled > 100 ? 2 : 1;
    const cell = 6.2;
    const gridSize = cell * 10; // 62px
    const gap = 10;
    const padX = 2;
    const topY = 14;
    const svgW = gridCount * gridSize + (gridCount - 1) * gap + padX * 2;
    const svgH = topY + gridSize + 3;

    return (
      <div className="w-full flex items-center justify-start select-none">
        <svg
          width={svgW}
          height={svgH}
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="max-w-full h-auto overflow-visible"
          aria-hidden="true"
        >
          {Array.from({ length: gridCount }).map((_, gIdx) => {
            const gx = padX + gIdx * (gridSize + gap);
            const gridFilled = Math.max(0, Math.min(100, totalFilled - gIdx * 100));
            return (
              <g key={`dg-${gIdx}`}>
                <text
                  x={gx + gridSize / 2}
                  y={10}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#1E293B"
                >
                  1
                </text>
                {/* Fill column-by-column (each full column = 0.1) for intuitive decimal reading */}
                {Array.from({ length: 100 }).map((__, idx) => {
                  const col = Math.floor(idx / 10);
                  const row = idx % 10;
                  const isFilled = idx < gridFilled;
                  return (
                    <rect
                      key={`c-${idx}`}
                      x={gx + col * cell}
                      y={topY + row * cell}
                      width={cell}
                      height={cell}
                      fill={isFilled ? '#CBD5E1' : '#FFFFFF'}
                      stroke="#64748B"
                      strokeWidth={0.55}
                      className={isFilled ? 'fv-filled' : 'fv-hollow'}
                    />
                  );
                })}
                {/* Crisp outer border */}
                <rect
                  x={gx}
                  y={topY}
                  width={gridSize}
                  height={gridSize}
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth={1.4}
                />
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 16. 4-1 각도기 (Protractor: inner/outer scale, right/left 0° baseline)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'protractor') {
    const dir = spec.direction ?? 'right';
    const deg = Math.max(5, Math.min(175, spec.angleDeg));
    const cx = 120;
    const cy = 114;
    const R = 96;
    const rInner = 50;
    const toRad = (t: number) => (t * Math.PI) / 180;
    const pt = (r: number, theta: number) => ({
      x: cx + r * Math.cos(toRad(theta)),
      y: cy - r * Math.sin(toRad(theta)),
    });

    const baseTheta = dir === 'right' ? 0 : 180;
    const targetTheta = dir === 'right' ? deg : 180 - deg;
    const baseEnd = pt(R + 6, baseTheta);
    const targetEnd = pt(R + 6, targetTheta);

    // Shaded angle sector
    const rFill = 58;
    const fStart = pt(rFill, baseTheta);
    const fEnd = pt(rFill, targetTheta);
    const sweepFlag = dir === 'right' ? 0 : 1;
    const sectorPath = `M ${cx} ${cy} L ${fStart.x.toFixed(1)} ${fStart.y.toFixed(1)} A ${rFill} ${rFill} 0 0 ${sweepFlag} ${fEnd.x.toFixed(1)} ${fEnd.y.toFixed(1)} Z`;

    return (
      <svg
        viewBox="0 0 240 126"
        style={{ height: compact ? '78px' : '92px', width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label={`각도기 ${deg}도`}
      >
        {/* Protractor translucent semicircle body */}
        <path
          d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z`}
          fill="#F8FAFC"
          stroke="#64748B"
          strokeWidth={1.3}
        />
        {/* Inner cutout arc */}
        <path
          d={`M ${cx - rInner} ${cy} A ${rInner} ${rInner} 0 0 1 ${cx + rInner} ${cy}`}
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth={1}
        />
        {/* Shaded target angle */}
        <path d={sectorPath} fill="#DBEAFE" fillOpacity={0.75} />

        {/* Degree ticks every 5° */}
        {Array.from({ length: 37 }).map((_, idx) => {
          const theta = idx * 5;
          const isTen = theta % 10 === 0;
          const isNinety = theta === 90;
          const tickLen = isNinety ? 11 : isTen ? 8.5 : 5;
          const p1 = pt(R, theta);
          const p2 = pt(R - tickLen, theta);
          return (
            <line
              key={`tk-${theta}`}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke={isTen ? '#334155' : '#94A3B8'}
              strokeWidth={isNinety ? 1.4 : isTen ? 1.05 : 0.7}
            />
          );
        })}

        {/* Outer (0 left -> 180 right) and Inner (0 right -> 180 left) scale numbers every 10° */}
        {Array.from({ length: 19 }).map((_, idx) => {
          const theta = idx * 10; // 0 = right, 180 = left
          const innerVal = theta; // 0 at right, 180 at left
          const outerVal = 180 - theta; // 0 at left, 180 at right
          const rot = 90 - theta;

          if (theta === 90) {
            const pMid = pt(74, 90);
            return (
              <text
                key="lbl-90"
                x={pMid.x}
                y={pMid.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={7.8}
                fontWeight={700}
                fill="#0F172A"
              >
                90
              </text>
            );
          }

          if (theta === 0 || theta === 180) {
            const pOut = pt(82, theta === 0 ? 3.5 : 176.5);
            const pIn = pt(63, theta === 0 ? 4.5 : 175.5);
            return (
              <g key={`lbl-${theta}`}>
                <text
                  x={pOut.x}
                  y={pOut.y}
                  textAnchor="middle"
                  fontSize={6.5}
                  fontWeight={dir === 'left' ? 700 : 500}
                  fill={dir === 'left' ? '#0F172A' : '#64748B'}
                >
                  {outerVal}
                </text>
                <text
                  x={pIn.x}
                  y={pIn.y}
                  textAnchor="middle"
                  fontSize={6.5}
                  fontWeight={dir === 'right' ? 700 : 500}
                  fill={dir === 'right' ? '#0F172A' : '#64748B'}
                >
                  {innerVal}
                </text>
              </g>
            );
          }

          const pOut = pt(81, theta);
          const pIn = pt(64, theta);
          return (
            <g key={`lbl-${theta}`}>
              <text
                x={pOut.x}
                y={pOut.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={6.3}
                fontWeight={600}
                fill="#1E293B"
                transform={`rotate(${rot} ${pOut.x.toFixed(1)} ${pOut.y.toFixed(1)})`}
              >
                {outerVal}
              </text>
              <text
                x={pIn.x}
                y={pIn.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={6.0}
                fontWeight={600}
                fill="#475569"
                transform={`rotate(${rot} ${pIn.x.toFixed(1)} ${pIn.y.toFixed(1)})`}
              >
                {innerVal}
              </text>
            </g>
          );
        })}

        {/* Protractor center crosshair */}
        <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke="#64748B" strokeWidth={1.1} />

        {/* Angle rays (bold dark ink) */}
        <line
          x1={cx}
          y1={cy}
          x2={baseEnd.x}
          y2={baseEnd.y}
          stroke="#0F172A"
          strokeWidth={2.2}
          strokeLinecap="round"
        />
        <line
          x1={cx}
          y1={cy}
          x2={targetEnd.x}
          y2={targetEnd.y}
          stroke={showAnswer ? answerFill : '#0F172A'}
          strokeWidth={2.2}
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r={2.8} fill="#0F172A" />

        {showAnswer && (
          <text
            x={cx}
            y={cy - 18}
            textAnchor="middle"
            fontSize={12}
            fontWeight={700}
            fill={answerFill}
          >
            {deg}°
          </text>
        )}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 17. 4-1 각도 도형 (예각·직각·둔각 / 일직선 180° / 삼각형 180° / 사각형 360°)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'angle-figure') {
    const toRad = (t: number) => (t * Math.PI) / 180;

    if (spec.variant === 'single') {
      const deg = spec.angleDeg ?? 60;
      const cx = deg > 105 ? 94 : 62;
      const cy = 74;
      const len = 62;
      const x1 = cx + len;
      const y1 = cy;
      const x2 = cx + len * Math.cos(toRad(deg));
      const y2 = cy - len * Math.sin(toRad(deg));
      const arcR = 20;
      const ax2 = cx + arcR * Math.cos(toRad(deg));
      const ay2 = cy - arcR * Math.sin(toRad(deg));

      return (
        <svg
          viewBox="0 0 180 90"
          style={{ height: compact ? '62px' : '72px', width: 'auto' }}
          className="block max-w-full overflow-visible select-none"
          aria-label={`각 ${deg}도`}
        >
          {deg === 90 ? (
            <path
              d={`M ${cx + 14} ${cy} L ${cx + 14} ${cy - 14} L ${cx} ${cy - 14}`}
              fill="none"
              stroke="#2563EB"
              strokeWidth={1.6}
            />
          ) : (
            <path
              d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${ax2.toFixed(1)} ${ay2.toFixed(1)}`}
              fill="none"
              stroke="#2563EB"
              strokeWidth={1.5}
            />
          )}
          <line x1={cx} y1={cy} x2={x1} y2={y1} stroke={strokeMain} strokeWidth={2} strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={x2} y2={y2} stroke={strokeMain} strokeWidth={2} strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={2.5} fill={strokeMain} />
        </svg>
      );
    }

    if (spec.variant === 'straight-split') {
      const leftDeg = spec.leftDeg ?? 120;
      const rightDeg = spec.rightDeg ?? 180 - leftDeg;
      const missing = spec.missingSide ?? 'right';
      const cx = 92;
      const cy = 74;
      const len = 72;
      const rayX = cx + 62 * Math.cos(toRad(rightDeg));
      const rayY = cy - 62 * Math.sin(toRad(rightDeg));
      const arcR = 22;
      const ax = cx + arcR * Math.cos(toRad(rightDeg));
      const ay = cy - arcR * Math.sin(toRad(rightDeg));

      const leftMidRad = toRad((180 + rightDeg) / 2);
      const rightMidRad = toRad(rightDeg / 2);
      const lx = cx + 38 * Math.cos(leftMidRad);
      const ly = cy - 38 * Math.sin(leftMidRad);
      const rx = cx + 38 * Math.cos(rightMidRad);
      const ry = cy - 38 * Math.sin(rightMidRad);

      return (
        <svg
          viewBox="0 0 184 90"
          style={{ height: compact ? '64px' : '74px', width: 'auto' }}
          className="block max-w-full overflow-visible select-none"
          aria-label={`일직선 위의 두 각 ${leftDeg}도와 ${rightDeg}도`}
        >
          {/* Left arc & Right arc */}
          <path
            d={`M ${ax.toFixed(1)} ${ay.toFixed(1)} A ${arcR} ${arcR} 0 0 0 ${cx - arcR} ${cy}`}
            fill="none"
            stroke={missing === 'left' ? '#2563EB' : '#64748B'}
            strokeWidth={1.5}
          />
          <path
            d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${ax.toFixed(1)} ${ay.toFixed(1)}`}
            fill="none"
            stroke={missing === 'right' ? '#2563EB' : '#64748B'}
            strokeWidth={1.5}
          />
          <line x1={cx - len} y1={cy} x2={cx + len} y2={cy} stroke={strokeMain} strokeWidth={2} strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={rayX} y2={rayY} stroke={strokeMain} strokeWidth={2} strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={2.5} fill={strokeMain} />

          <text
            x={lx}
            y={ly}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={11.5}
            fontWeight={700}
            fill={missing === 'left' ? (showAnswer ? answerFill : '#2563EB') : strokeMain}
          >
            {missing === 'left' ? (showAnswer ? `${leftDeg}°` : '□°') : `${leftDeg}°`}
          </text>
          <text
            x={rx}
            y={ry}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={11.5}
            fontWeight={700}
            fill={missing === 'right' ? (showAnswer ? answerFill : '#2563EB') : strokeMain}
          >
            {missing === 'right' ? (showAnswer ? `${rightDeg}°` : '□°') : `${rightDeg}°`}
          </text>
        </svg>
      );
    }

    if (spec.variant === 'triangle-angles') {
      const angs = spec.angles ?? [60, 70, null];
      const knownSum = angs.reduce<number>((s, v) => s + (v ?? 0), 0);
      const missingVal = 180 - knownSum;
      const fullAngs = angs.map(v => (v === null ? missingVal : v));
      const [a0, a1] = fullAngs;
      const r0 = toRad(a0);
      const r1 = toRad(a1);
      const r2 = Math.PI - r0 - r1;
      const side02 = Math.sin(r1) / Math.max(0.05, Math.sin(r2));
      const rawPts = [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: side02 * Math.cos(r0), y: -side02 * Math.sin(r0) },
      ];
      const minX = Math.min(...rawPts.map(p => p.x));
      const maxX = Math.max(...rawPts.map(p => p.x));
      const minY = Math.min(...rawPts.map(p => p.y));
      const maxY = Math.max(...rawPts.map(p => p.y));
      const sc = Math.min(156 / Math.max(1e-4, maxX - minX), 76 / Math.max(1e-4, maxY - minY));
      const rcx = (minX + maxX) / 2;
      const rcy = (minY + maxY) / 2;
      const pts = rawPts.map(p => ({
        x: 92 + (p.x - rcx) * sc,
        y: 50 + (p.y - rcy) * sc,
      }));

      const getCornerInfo = (idx: number) => {
        const v = pts[idx];
        const prev = pts[(idx + 2) % 3];
        const next = pts[(idx + 1) % 3];
        const v1x = prev.x - v.x;
        const v1y = prev.y - v.y;
        const v2x = next.x - v.x;
        const v2y = next.y - v.y;
        const l1 = Math.hypot(v1x, v1y) || 1;
        const l2 = Math.hypot(v2x, v2y) || 1;
        const u1x = v1x / l1;
        const u1y = v1y / l1;
        const u2x = v2x / l2;
        const u2y = v2y / l2;
        const bx = u1x + u2x;
        const by = u1y + u2y;
        const bl = Math.hypot(bx, by) || 1;
        const halfSin = Math.max(0.22, Math.sin(toRad(fullAngs[idx]) / 2));
        const dist = Math.min(Math.min(l1, l2) * 0.48, Math.max(21, 10.5 / halfSin));
        return {
          v,
          u1x,
          u1y,
          u2x,
          u2y,
          lx: v.x + (bx / bl) * dist,
          ly: v.y + (by / bl) * dist,
        };
      };

      return (
        <svg
          viewBox="0 0 184 100"
          style={{ height: compact ? '76px' : '88px', width: 'auto' }}
          className="block max-w-full overflow-visible select-none"
          aria-label="삼각형 세 각"
        >
          <polygon
            points={pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
            fill={fillSoft}
            stroke={strokeMain}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          {angs.map((v, i) => {
            const ci = getCornerInfo(i);
            const isGivenRight = v === 90;
            const isMissing = v === null;
            if (isGivenRight) {
              const sq = 11;
              const q1x = ci.v.x + ci.u1x * sq;
              const q1y = ci.v.y + ci.u1y * sq;
              const q2x = ci.v.x + ci.u2x * sq;
              const q2y = ci.v.y + ci.u2y * sq;
              const qcx = ci.v.x + (ci.u1x + ci.u2x) * sq;
              const qcy = ci.v.y + (ci.u1y + ci.u2y) * sq;
              return (
                <polyline
                  key={`tr-${i}`}
                  points={`${q1x.toFixed(1)},${q1y.toFixed(1)} ${qcx.toFixed(1)},${qcy.toFixed(1)} ${q2x.toFixed(1)},${q2y.toFixed(1)}`}
                  fill="none"
                  stroke={strokeMain}
                  strokeWidth={1.4}
                />
              );
            }
            return (
              <text
                key={`ta-${i}`}
                x={ci.lx.toFixed(1)}
                y={ci.ly.toFixed(1)}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={11.5}
                fontWeight={700}
                fill={isMissing ? (showAnswer ? answerFill : '#2563EB') : strokeMain}
              >
                {isMissing ? (showAnswer ? `${missingVal}°` : '□°') : `${v}°`}
              </text>
            );
          })}
        </svg>
      );
    }

    // quad-angles (사각형 네 각의 합 360°) — mathematically exact interior angles
    const qAngs = spec.angles ?? [90, 90, 110, null];
    const qKnownSum = qAngs.reduce<number>((s, v) => s + (v ?? 0), 0);
    const qMissingVal = 360 - qKnownSum;
    const fullQ = qAngs.map(v => (v === null ? qMissingVal : v));
    const [q0, q1, , q3] = fullQ;
    const phiDeg = q0 + q3 - 180; // angle of top edge p3 -> p2 in math y-UP coords
    const phiRad = toRad(phiDeg);
    const rQ0 = toRad(q0);
    const rQ1 = toRad(q1);
    const uTopX = Math.cos(phiRad);
    const uTopY = Math.sin(phiRad);
    const uRightX = -Math.cos(rQ1);
    const uRightY = Math.sin(rQ1);
    const det = uTopX * uRightY - uTopY * uRightX;

    // Choose left-edge length L0 so both vertical sides stay well-proportioned and convex
    const L0 = phiDeg < -8 ? 0.72 : phiDeg > 8 ? 0.5 : 0.6;
    const p3x = L0 * Math.cos(rQ0);
    const p3y = L0 * Math.sin(rQ0);
    let p2x = 1 + 0.6 * uRightX;
    let p2y = 0.6 * uRightY;
    if (Math.abs(det) > 1e-4) {
      const rhsX = 1 - p3x;
      const rhsY = -p3y;
      const tTop = (rhsX * uRightY - rhsY * uRightX) / det;
      if (tTop > 0.25) {
        p2x = p3x + tTop * uTopX;
        p2y = p3y + tTop * uTopY;
      }
    }
    const rawQuad = [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: p2x, y: -p2y },
      { x: p3x, y: -p3y },
    ];
    const qMinX = Math.min(...rawQuad.map(p => p.x));
    const qMaxX = Math.max(...rawQuad.map(p => p.x));
    const qMinY = Math.min(...rawQuad.map(p => p.y));
    const qMaxY = Math.max(...rawQuad.map(p => p.y));
    const qSc = Math.min(154 / Math.max(1e-4, qMaxX - qMinX), 74 / Math.max(1e-4, qMaxY - qMinY));
    const qRcx = (qMinX + qMaxX) / 2;
    const qRcy = (qMinY + qMaxY) / 2;
    const qp = rawQuad.map(p => ({
      x: 92 + (p.x - qRcx) * qSc,
      y: 50 + (p.y - qRcy) * qSc,
    }));

    const getQuadCornerInfo = (idx: number) => {
      const v = qp[idx];
      const prev = qp[(idx + 3) % 4];
      const next = qp[(idx + 1) % 4];
      const v1x = prev.x - v.x;
      const v1y = prev.y - v.y;
      const v2x = next.x - v.x;
      const v2y = next.y - v.y;
      const l1 = Math.hypot(v1x, v1y) || 1;
      const l2 = Math.hypot(v2x, v2y) || 1;
      const u1x = v1x / l1;
      const u1y = v1y / l1;
      const u2x = v2x / l2;
      const u2y = v2y / l2;
      const bx = u1x + u2x;
      const by = u1y + u2y;
      const bl = Math.hypot(bx, by) || 1;
      const halfSin = Math.max(0.3, Math.sin(toRad(fullQ[idx]) / 2));
      const dist = Math.min(Math.min(l1, l2) * 0.44, Math.max(20, 11 / halfSin));
      return {
        v,
        u1x,
        u1y,
        u2x,
        u2y,
        lx: v.x + (bx / bl) * dist,
        ly: v.y + (by / bl) * dist,
      };
    };

    return (
      <svg
        viewBox="0 0 184 100"
        style={{ height: compact ? '76px' : '88px', width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label="사각형 네 각"
      >
        <polygon
          points={qp.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
          fill={fillSoft}
          stroke={strokeMain}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        {qAngs.map((v, i) => {
          const ci = getQuadCornerInfo(i);
          const isGivenRight = v === 90;
          const isMissing = v === null;
          if (isGivenRight) {
            const sq = 10;
            const q1x = ci.v.x + ci.u1x * sq;
            const q1y = ci.v.y + ci.u1y * sq;
            const q2x = ci.v.x + ci.u2x * sq;
            const q2y = ci.v.y + ci.u2y * sq;
            const qcx = ci.v.x + (ci.u1x + ci.u2x) * sq;
            const qcy = ci.v.y + (ci.u1y + ci.u2y) * sq;
            return (
              <polyline
                key={`qr-${i}`}
                points={`${q1x.toFixed(1)},${q1y.toFixed(1)} ${qcx.toFixed(1)},${qcy.toFixed(1)} ${q2x.toFixed(1)},${q2y.toFixed(1)}`}
                fill="none"
                stroke={strokeMain}
                strokeWidth={1.4}
              />
            );
          }
          return (
            <text
              key={`qa-${i}`}
              x={ci.lx.toFixed(1)}
              y={ci.ly.toFixed(1)}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={11.5}
              fontWeight={700}
              fill={isMissing ? (showAnswer ? answerFill : '#2563EB') : strokeMain}
            >
              {isMissing ? (showAnswer ? `${qMissingVal}°` : '□°') : `${v}°`}
            </text>
          );
        })}
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 18. 5-1 다각형의 둘레와 넓이 (직사각형·정사각형·평행사변형·삼각형·마름모·사다리꼴)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'polygon-area') {
    const u = spec.unit ?? 'cm';
    const hStyle = { height: compact ? '66px' : '76px', width: 'auto' };

    if (spec.shape === 'rect') {
      return (
        <svg
          viewBox="0 0 184 96"
          style={hStyle}
          className="block max-w-full overflow-visible select-none"
          aria-label={`직사각형 가로 ${spec.a}${u} 세로 ${spec.b}${u}`}
        >
          <rect
            x={32}
            y={18}
            width={106}
            height={54}
            fill={fillSoft}
            stroke={strokeMain}
            strokeWidth={1.8}
          />
          <text x={85} y={85} textAnchor="middle" fontSize={11} fontWeight={700} fill={strokeMain}>
            {spec.a} {u}
          </text>
          <text x={144} y={48} textAnchor="start" fontSize={11} fontWeight={700} fill={strokeMain}>
            {spec.b} {u}
          </text>
        </svg>
      );
    }

    if (spec.shape === 'square') {
      return (
        <svg
          viewBox="0 0 184 96"
          style={hStyle}
          className="block max-w-full overflow-visible select-none"
          aria-label={`정사각형 한 변 ${spec.a}${u}`}
        >
          <rect
            x={60}
            y={14}
            width={62}
            height={62}
            fill={fillSoft}
            stroke={strokeMain}
            strokeWidth={1.8}
          />
          {/* Subtle equal-side ticks */}
          <line x1={88} y1={10} x2={94} y2={18} stroke={strokeSoft} strokeWidth={1.3} />
          <line x1={118} y1={42} x2={126} y2={48} stroke={strokeSoft} strokeWidth={1.3} />
          <text x={91} y={89} textAnchor="middle" fontSize={11} fontWeight={700} fill={strokeMain}>
            {spec.a} {u}
          </text>
        </svg>
      );
    }

    if (spec.shape === 'parallelogram') {
      return (
        <svg
          viewBox="0 0 188 96"
          style={hStyle}
          className="block max-w-full overflow-visible select-none"
          aria-label={`평행사변형 밑변 ${spec.a}${u} 높이 ${spec.b}${u}`}
        >
          <polygon
            points="24,74 128,74 154,18 50,18"
            fill={fillSoft}
            stroke={strokeMain}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          {/* Dashed height + right-angle square */}
          <line
            x1={50}
            y1={18}
            x2={50}
            y2={74}
            stroke="#2563EB"
            strokeWidth={1.4}
            strokeDasharray="3 2.5"
          />
          <path
            d="M 50 65 L 59 65 L 59 74"
            fill="none"
            stroke="#2563EB"
            strokeWidth={1.3}
          />
          <text x={76} y={88} textAnchor="middle" fontSize={11} fontWeight={700} fill={strokeMain}>
            {spec.a} {u}
          </text>
          <text x={56} y={48} textAnchor="start" fontSize={10.8} fontWeight={700} fill="#1D4ED8">
            {spec.b} {u}
          </text>
          {spec.slant !== undefined && (
            <text x={147} y={50} textAnchor="start" fontSize={10.5} fontWeight={600} fill="#64748B">
              {spec.slant} {u}
            </text>
          )}
        </svg>
      );
    }

    if (spec.shape === 'triangle') {
      return (
        <svg
          viewBox="0 0 188 96"
          style={hStyle}
          className="block max-w-full overflow-visible select-none"
          aria-label={`삼각형 밑변 ${spec.a}${u} 높이 ${spec.b}${u}`}
        >
          <polygon
            points="24,74 158,74 78,16"
            fill={fillSoft}
            stroke={strokeMain}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          {/* Dashed height + right-angle square */}
          <line
            x1={78}
            y1={16}
            x2={78}
            y2={74}
            stroke="#2563EB"
            strokeWidth={1.4}
            strokeDasharray="3 2.5"
          />
          <path
            d="M 78 65 L 87 65 L 87 74"
            fill="none"
            stroke="#2563EB"
            strokeWidth={1.3}
          />
          <text x={91} y={88} textAnchor="middle" fontSize={11} fontWeight={700} fill={strokeMain}>
            {spec.a} {u}
          </text>
          <text x={84} y={49} textAnchor="start" fontSize={10.8} fontWeight={700} fill="#1D4ED8">
            {spec.b} {u}
          </text>
          {spec.slant !== undefined && (
            <text x={42} y={42} textAnchor="end" fontSize={10.5} fontWeight={600} fill="#64748B">
              {spec.slant} {u}
            </text>
          )}
        </svg>
      );
    }

    if (spec.shape === 'rhombus') {
      return (
        <svg
          viewBox="0 0 188 96"
          style={hStyle}
          className="block max-w-full overflow-visible select-none"
          aria-label={`마름모 대각선 ${spec.a}${u}, ${spec.b}${u}`}
        >
          <polygon
            points="92,12 154,48 92,84 30,48"
            fill={fillSoft}
            stroke={strokeMain}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          {/* Dashed diagonals + center right-angle square */}
          <line
            x1={30}
            y1={48}
            x2={154}
            y2={48}
            stroke="#2563EB"
            strokeWidth={1.35}
            strokeDasharray="3 2.5"
          />
          <line
            x1={92}
            y1={12}
            x2={92}
            y2={84}
            stroke="#2563EB"
            strokeWidth={1.35}
            strokeDasharray="3 2.5"
          />
          <path
            d="M 92 40 L 100 40 L 100 48"
            fill="none"
            stroke="#2563EB"
            strokeWidth={1.2}
          />
          <text x={156} y={51} textAnchor="start" fontSize={10.5} fontWeight={700} fill="#1D4ED8">
            {spec.a} {u}
          </text>
          <text x={92} y={9} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={strokeMain}>
            {spec.b} {u}
          </text>
        </svg>
      );
    }

    // trapezoid (사다리꼴)
    return (
      <svg
        viewBox="0 0 188 98"
        style={hStyle}
        className="block max-w-full overflow-visible select-none"
        aria-label={`사다리꼴 윗변 ${spec.top}${u} 아랫변 ${spec.a}${u} 높이 ${spec.b}${u}`}
      >
        <polygon
          points="26,76 158,76 134,22 52,22"
          fill={fillSoft}
          stroke={strokeMain}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <line
          x1={52}
          y1={22}
          x2={52}
          y2={76}
          stroke="#2563EB"
          strokeWidth={1.4}
          strokeDasharray="3 2.5"
        />
        <path
          d="M 52 67 L 61 67 L 61 76"
          fill="none"
          stroke="#2563EB"
          strokeWidth={1.3}
        />
        <text x={93} y={14} textAnchor="middle" fontSize={11} fontWeight={700} fill={strokeMain}>
          {spec.top} {u}
        </text>
        <text x={92} y={91} textAnchor="middle" fontSize={11} fontWeight={700} fill={strokeMain}>
          {spec.a} {u}
        </text>
        <text x={58} y={52} textAnchor="start" fontSize={10.8} fontWeight={700} fill="#1D4ED8">
          {spec.b} {u}
        </text>
      </svg>
    );
  }

  // ---------------------------------------------------------------------------
  // 15. 5-2 1단원 수의 범위 수직선 (● 이상·이하 포함 / ○ 초과·미만 미포함)
  // ---------------------------------------------------------------------------
  if (spec.kind === 'range-numberline') {
    const h = compact ? 52 : 60;
    const padX = 18;
    const width = 228;
    const lineY = 30;
    const span = Math.max(1, spec.max - spec.min);
    const usableW = width - padX * 2;
    const xOf = (val: number) => padX + ((val - spec.min) / span) * usableW;

    const ticks: number[] = [];
    const safeStep = Math.max(1, spec.step);
    for (let v = spec.min; v <= spec.max + 1e-6; v += safeStep) {
      ticks.push(Math.round(v * 100) / 100);
    }

    const hasLeft = spec.leftVal !== undefined;
    const hasRight = spec.rightVal !== undefined;
    const rangeStartX = hasLeft ? xOf(spec.leftVal!) : padX - 8;
    const rangeEndX = hasRight ? xOf(spec.rightVal!) : width - padX + 8;

    return (
      <svg
        viewBox={`0 0 ${width} 56`}
        style={{ height: `${h}px`, width: 'auto' }}
        className="block max-w-full overflow-visible select-none"
        aria-label="수의 범위 수직선"
      >
        {/* Base number line */}
        <line
          x1={padX - 10}
          y1={lineY}
          x2={width - padX + 10}
          y2={lineY}
          stroke="#64748B"
          strokeWidth={1.6}
        />
        {/* Left/Right subtle base arrows */}
        <polyline
          points={`${padX - 6},${lineY - 3.5} ${padX - 11},${lineY} ${padX - 6},${lineY + 3.5}`}
          fill="none"
          stroke="#64748B"
          strokeWidth={1.3}
        />
        <polyline
          points={`${width - padX + 6},${lineY - 3.5} ${width - padX + 11},${lineY} ${width - padX + 6},${lineY + 3.5}`}
          fill="none"
          stroke="#64748B"
          strokeWidth={1.3}
        />

        {/* Ticks and labels */}
        {ticks.map(v => {
          const x = xOf(v);
          return (
            <g key={v}>
              <line
                x1={x}
                y1={lineY - 5}
                x2={x}
                y2={lineY + 5}
                stroke={strokeMain}
                strokeWidth={1.3}
              />
              <text
                x={x}
                y={lineY + 19}
                textAnchor="middle"
                fontSize={10.5}
                fontWeight={600}
                fill={strokeMain}
              >
                {v}
              </text>
            </g>
          );
        })}

        {/* Highlighted range bar */}
        <line
          x1={rangeStartX}
          y1={lineY}
          x2={rangeEndX}
          y2={lineY}
          stroke="#1D4ED8"
          strokeWidth={4}
          strokeLinecap="round"
          className="print:stroke-black"
        />

        {/* Arrowheads for unbounded ray ends */}
        {!hasLeft && (
          <polygon
            points={`${padX - 12},${lineY} ${padX - 4},${lineY - 4.5} ${padX - 4},${lineY + 4.5}`}
            fill="#1D4ED8"
            className="print:fill-black"
          />
        )}
        {!hasRight && (
          <polygon
            points={`${width - padX + 12},${lineY} ${width - padX + 4},${lineY - 4.5} ${width - padX + 4},${lineY + 4.5}`}
            fill="#1D4ED8"
            className="print:fill-black"
          />
        )}

        {/* Left endpoint dot: ● (inclusive) or ○ (exclusive) */}
        {hasLeft && (
          <circle
            cx={xOf(spec.leftVal!)}
            cy={lineY}
            r={5.2}
            fill={spec.leftInclusive ? '#1D4ED8' : '#FFFFFF'}
            stroke="#1D4ED8"
            strokeWidth={2.2}
            className={spec.leftInclusive ? 'print:fill-black print:stroke-black' : 'print:fill-white print:stroke-black'}
          />
        )}

        {/* Right endpoint dot: ● (inclusive) or ○ (exclusive) */}
        {hasRight && (
          <circle
            cx={xOf(spec.rightVal!)}
            cy={lineY}
            r={5.2}
            fill={spec.rightInclusive ? '#1D4ED8' : '#FFFFFF'}
            stroke="#1D4ED8"
            strokeWidth={2.2}
            className={spec.rightInclusive ? 'print:fill-black print:stroke-black' : 'print:fill-white print:stroke-black'}
          />
        )}
      </svg>
    );
  }

  return <MathVisualExtendedSvg spec={spec} showAnswer={showAnswer} compact={compact} />;
};
