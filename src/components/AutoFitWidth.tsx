/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

interface AutoFitWidthProps {
  children: React.ReactNode;
  /** Change trigger so measurement refreshes when equation text or answer visibility toggles */
  contentKey?: string | number;
  /** Right-side breathing margin in px so subpixel or print font metrics never clip */
  safetyPx?: number;
  /** Minimum scale factor to maintain legibility */
  minScale?: number;
  className?: string;
}

/**
 * Prevents horizontal left/right clipping inside narrow 3x3 (종합/방학) and 2x5 cards.
 * - Measures natural unscaled width (`scrollWidth` / `offsetWidth`) against available container width.
 * - Leaves content untouched (`scale = 1`, zero transform) whenever it already fits.
 * - Scales smoothly from `left top` with matched outer height whenever content would overflow,
 *   working identically across mobile ScaledA4Sheet, desktop preview, PDF capture, and A4 print.
 */
export const AutoFitWidth: React.FC<AutoFitWidthProps> = ({
  children,
  contentKey,
  safetyPx = 4,
  minScale = 0.62,
  className = '',
}) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [fitState, setFitState] = useState<{ scale: number; height: number | null }>({
    scale: 1,
    height: null,
  });

  const measure = useCallback(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const availableWidth = outer.clientWidth;
    if (availableWidth <= 0) return;

    const naturalWidth = Math.max(inner.scrollWidth, inner.offsetWidth);
    const naturalHeight = inner.offsetHeight;
    if (naturalWidth <= 0) return;

    const targetWidth = Math.max(32, availableWidth - safetyPx);
    if (naturalWidth > targetWidth) {
      const nextScale = Math.max(minScale, targetWidth / naturalWidth);
      const nextHeight = naturalHeight > 0 ? Math.ceil(naturalHeight * nextScale) : null;
      setFitState(prev =>
        Math.abs(prev.scale - nextScale) < 0.005 && prev.height === nextHeight
          ? prev
          : { scale: nextScale, height: nextHeight }
      );
    } else {
      setFitState(prev =>
        prev.scale === 1 && prev.height === null ? prev : { scale: 1, height: null }
      );
    }
  }, [minScale, safetyPx]);

  useLayoutEffect(() => {
    measure();
  }, [measure, contentKey]);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const ro = new ResizeObserver(() => {
      measure();
    });
    ro.observe(outer);
    ro.observe(inner);

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }

    window.addEventListener('resize', measure);
    return () => {
      cancelled = true;
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  const isScaled = fitState.scale < 0.998;

  return (
    <div
      ref={outerRef}
      className={`w-full min-w-0 overflow-visible ${className}`}
      style={
        isScaled && fitState.height !== null
          ? { height: `${fitState.height}px` }
          : undefined
      }
    >
      <div
        ref={innerRef}
        className="inline-block max-w-none align-top"
        style={
          isScaled
            ? {
                transform: `scale(${fitState.scale})`,
                transformOrigin: 'left top',
              }
            : undefined
        }
      >
        {children}
      </div>
    </div>
  );
};
