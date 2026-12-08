/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  Check,
  Globe,
} from 'lucide-react';
import {
  CircularFlagIcon,
  SUPPORTED_LANGS,
  useI18n,
} from '../services/i18n';
import { ManduMascot } from './ManduMascot';
import { HaebolFamilyMenuMobile } from './HaebolFamilyMenuMobile';

interface HeaderProps {
  onOpenCreatorTab: () => void;
  onPrint: () => void;
  disablePrint?: boolean;
}

/**
 * Row 1: Compact Deep Navy Hero Banner (#132B4F) with family menu + Mandu mascot + brand title on the left
 * (double-tap title opens hidden Creator Tab) and Print + Language Selector on the right.
 */
export const Header: React.FC<HeaderProps> = ({
  onOpenCreatorTab,
  onPrint,
  disablePrint = false,
}) => {
  const { lang, setLang, t } = useI18n();
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  const lastTapRef = useRef<number>(0);
  const headerContainerRef = useRef<HTMLDivElement>(null);

  // Supports both desktop double-click and mobile fast double-tap (within 450ms)
  const handleTitleTap = () => {
    const now = Date.now();
    if (now - lastTapRef.current <= 450) {
      lastTapRef.current = 0;
      onOpenCreatorTab();
    } else {
      lastTapRef.current = now;
    }
  };

  // Close language dropdown on outside click or Escape
  useEffect(() => {
    if (!isLangDropdownOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (headerContainerRef.current && !headerContainerRef.current.contains(e.target as Node)) {
        setIsLangDropdownOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isLangDropdownOpen]);

  return (
    <header className="sticky top-0 z-50 no-print bg-[#EFF4FA]/95 backdrop-blur-xs pt-1 sm:pt-2 px-2 sm:px-4">
      <div
        ref={headerContainerRef}
        className="relative max-w-[820px] mx-auto"
      >
        {/* Row 1: Deep Navy Hero Banner (Sticky Top Bar — PC 56px / Mobile 37px) */}
        <div className="bg-[#132B4F] text-white border border-[#0E213D] rounded-t-lg px-2 sm:px-4 py-1 sm:py-0 min-h-[37px] sm:h-[56px] flex items-center justify-between gap-1.5 sm:gap-2.5 shadow-[0_4px_12px_rgba(19,43,79,0.1)] overflow-visible">
          {/* Left: Family Hamburger + Floating Mandu Mascot + Bold White Brand Title */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 select-none overflow-visible">
            <HaebolFamilyMenuMobile
              currentSiteId="math"
              lang={lang}
              menuLabel={t.familyMenuLabel}
              homeLabel={t.familyHomeLabel}
              variant="dark"
              onToggleOpen={nextOpen => {
                if (nextOpen) {
                  setIsLangDropdownOpen(false);
                }
              }}
            />
            <ManduMascot variant="header" />
            <h1
              onClick={handleTitleTap}
              className="text-[13.5px] sm:text-[19px] leading-none font-black tracking-tight text-white whitespace-nowrap cursor-default"
            >
              {t.brandTitle}
            </h1>
          </div>

          {/* Right: 1) Print Button + 2) 🌐 Language Dropdown */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              disabled={disablePrint}
              aria-disabled={disablePrint}
              onClick={() => !disablePrint && onPrint()}
              title={disablePrint ? undefined : t.printBtnTitle}
              className={`h-[28px] sm:h-[36px] px-2.5 sm:px-3.5 rounded-md text-[11.5px] sm:text-[13.5px] font-black leading-none tracking-tight flex items-center justify-center transition-colors whitespace-nowrap shrink-0 ${
                disablePrint
                  ? 'bg-white/20 text-white/45 border border-white/15 cursor-not-allowed select-none'
                  : 'bg-white hover:bg-[#E6EEF8] text-[#132B4F] shadow-[0_1px_4px_rgba(0,0,0,0.14)] cursor-pointer active:scale-95'
              }`}
            >
              <span>{t.printBtn}</span>
            </button>

            {/* Top-Right 🌐 Language Dropdown (synced with haebol.com hub) */}
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsLangDropdownOpen(prev => !prev);
                }}
                aria-haspopup="menu"
                aria-expanded={isLangDropdownOpen}
                aria-label={t.langSelectorAria}
                title={t.langSelectorAria}
                className={`h-[28px] sm:h-[36px] px-1.5 sm:px-2.5 rounded-md border flex items-center gap-1 sm:gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  isLangDropdownOpen
                    ? 'bg-white/25 border-white/50 text-white'
                    : 'bg-white/12 border-white/25 text-white hover:bg-white/20'
                }`}
              >
                <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C7DCF6] shrink-0" />
                <CircularFlagIcon
                  lang={lang}
                  size={17}
                  className="w-[15px] h-[15px] sm:w-[17px] sm:h-[17px]"
                />
              </button>

              {isLangDropdownOpen && (
                <div
                  role="menu"
                  aria-label={t.langSelectorAria}
                  className="absolute right-0 top-full mt-1.5 z-50 w-[160px] bg-white border border-[#132B4F] rounded-[4px] shadow-[0_12px_28px_rgba(19,43,79,0.2)] py-1 overflow-hidden"
                >
                  {SUPPORTED_LANGS.map(option => {
                    const isActive = option.code === lang;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={isActive}
                        onClick={() => {
                          setLang(option.code);
                          setIsLangDropdownOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left text-[12.5px] flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-[#EEF4FC] text-[#132B4F] font-bold'
                            : 'text-[#243B5A] hover:bg-[#F4F7FC] font-medium'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <CircularFlagIcon lang={option.code} size={17} />
                          <span className="truncate">{option.label}</span>
                        </span>
                        {isActive && <Check className="w-3.5 h-3.5 text-[#132B4F] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
