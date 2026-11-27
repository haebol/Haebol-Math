/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';

interface ManduMascotProps {
  /** 'header' = 28px~32px in top navy bar; 'worksheet' = 28px inline in worksheet title */
  variant?: 'header' | 'worksheet';
  /** Render static non-animated img for offscreen print/PDF staging */
  isStatic?: boolean;
  className?: string;
}

/**
 * Interactive floating Mandu mascot character for Haebol Math.
 * - Idle: gentle infinite vertical bob (0px -> -3px -> 0px, 2.8s ease-in-out)
 * - Hover: smooth scale up to 1.08
 * - Click/Tap: brief press (0.92) + single playful left-right wiggle
 */
export const ManduMascot: React.FC<ManduMascotProps> = ({
  variant = 'header',
  isStatic = false,
  className = '',
}) => {
  const [wiggleKey, setWiggleKey] = useState(0);

  const sizeClass =
    variant === 'header'
      ? 'w-7 h-7'
      : 'w-7 h-7 print:w-6 print:h-6';

  if (isStatic) {
    return (
      <img
        src="/assets/mandu-mascot.png"
        alt="해볼 수학 캐릭터"
        draggable={false}
        className={`${sizeClass} object-contain shrink-0 select-none block bg-transparent border-0 ${className}`}
      />
    );
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setWiggleKey(prev => prev + 1);
  };

  return (
    <motion.span
      className={`inline-flex items-center justify-center shrink-0 select-none cursor-pointer bg-transparent border-0 p-0 print:!transform-none ${sizeClass} ${className}`}
      animate={{ y: [0, -3, 0] }}
      transition={{
        duration: 2.8,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      onClick={handleClick}
      role="img"
      aria-label="해볼 수학 만두 캐릭터"
    >
      <motion.img
        key={wiggleKey}
        src="/assets/mandu-mascot.png"
        alt="해볼 수학 캐릭터"
        draggable={false}
        className="w-full h-full object-contain block pointer-events-none select-none bg-transparent border-0 print:!transform-none"
        initial={false}
        animate={
          wiggleKey > 0
            ? { rotate: [0, -13, 13, -8, 5, 0] }
            : { rotate: 0 }
        }
        transition={{
          duration: 0.46,
          ease: 'easeInOut',
        }}
      />
    </motion.span>
  );
};
