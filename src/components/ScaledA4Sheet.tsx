/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

interface ScaledA4SheetProps {
  children: React.ReactNode;
  /** Natural desktop/A4 width in pixels before proportional scaling */
  baseWidth?: number;
}

/**
 * Renders the exact PC/A4 worksheet layout at fixed `baseWidth` and
 * proportionally scales it down on narrow mobile viewports so the sheet
 * looks identical to PC & A4 print (just shrunk horizontally/vertically
 * to fit the phone screen), while resetting scale cleanly during print.
 */
export const ScaledA4Sheet: React.FC<ScaledA4SheetProps> = ({
  children,
  baseWidth = 794,
}) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(1);
  const [contentHeight, setContentHeight] = useState<number>(0);

  const measure = () => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer) return;

    const availableWidth = outer.clientWidth;
    if (availableWidth > 0 && availableWidth < baseWidth) {
      setScale(availableWidth / baseWidth);
    } else {
      setScale(1);
    }

    if (inner) {
      setContentHeight(inner.offsetHeight);
    }
  };

  useLayoutEffect(() => {
    measure();
  }, [baseWidth]);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer) return;

    const ro = new ResizeObserver(() => {
      measure();
    });

    ro.observe(outer);
    if (inner) {
      ro.observe(inner);
    }

    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [baseWidth]);

  const isScaled = scale < 0.999;

  return (
    <div
      ref={outerRef}
      className="worksheet-scale-outer w-full max-w-[820px] mx-auto print:max-w-none print:w-full"
      style={
        isScaled && contentHeight > 0
          ? { height: `${Math.ceil(contentHeight * scale)}px`, overflow: 'hidden' }
          : undefined
      }
    >
      <div
        ref={innerRef}
        className="worksheet-scale-inner origin-top-left print:w-full"
        style={
          isScaled
            ? {
                width: `${baseWidth}px`,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }
            : { width: '100%' }
        }
      >
        {children}
      </div>
    </div>
  );
};
