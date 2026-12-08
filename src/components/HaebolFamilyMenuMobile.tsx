/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  HAEBOL_FAMILY_SITES,
  HAEBOL_OFFICIAL_CHANNELS,
  HaebolSiteId,
} from './HaebolFamilyFooter';

interface HaebolFamilyMenuMobileProps {
  currentSiteId: HaebolSiteId;
  lang: string;
  menuLabel?: string;
  homeLabel?: string;
  variant?: 'light' | 'dark';
  onToggleOpen?: (nextOpen: boolean) => void;
  onClickSound?: () => void;
}

export const HaebolFamilyMenuMobile: React.FC<HaebolFamilyMenuMobileProps> = ({
  currentSiteId,
  lang,
  menuLabel = 'HAEBOL 패밀리 앱',
  homeLabel = '홈',
  variant = 'light',
  onToggleOpen,
  onClickSound,
}) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const homeSite = HAEBOL_FAMILY_SITES.find((site) => site.id === 'hub');
  const siblingSites = HAEBOL_FAMILY_SITES.filter(
    (site) => site.id !== 'hub' && site.id !== currentSiteId
  );

  const buildHref = (href: string, supportedLangs: readonly string[]) => {
    const targetLang = supportedLangs.includes(lang) ? lang : 'en';
    return `${href}?lang=${encodeURIComponent(targetLang)}`;
  };

  const buttonToneClass =
    variant === 'dark'
      ? open
        ? 'bg-white text-[#132B4F] border-white rounded-[6px] shadow-xs'
        : 'text-white/95 hover:text-white bg-white/10 hover:bg-white/20 border-white/25 rounded-[6px]'
      : open
      ? 'bg-rose-50 text-[#DC2626] border-slate-900 rounded-[6px]'
      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100 border-transparent rounded-[6px]';

  return (
    <div ref={wrapRef} className="relative inline-flex items-center shrink-0">
      <button
        type="button"
        onClick={() => {
          onClickSound?.();
          setOpen((prev) => {
            const next = !prev;
            onToggleOpen?.(next);
            return next;
          });
        }}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={menuLabel}
        title={menuLabel}
        className={`w-7 h-7 sm:w-8 sm:h-8 border inline-flex items-center justify-center transition-colors cursor-pointer touch-manipulation ${buttonToneClass}`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
          aria-hidden="true"
        >
          <line x1="4" y1="6.5" x2="20" y2="6.5" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17.5" x2="20" y2="17.5" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          aria-label={menuLabel}
          className="absolute left-0 top-full mt-2 z-50 min-w-[204px] bg-white border border-slate-300 rounded-[4px] shadow-lg p-1.5 flex flex-col gap-0.5"
        >
          {homeSite && homeSite.id !== currentSiteId && (
            <>
              <a
                role="menuitem"
                href={buildHref(homeSite.href, homeSite.supportedLangs)}
                onClick={() => onClickSound?.()}
                className="w-full px-2.5 py-2 text-xs font-bold flex items-center justify-between gap-3 text-slate-900 hover:bg-slate-100 transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: homeSite.accentColor }}
                    aria-hidden="true"
                  />
                  <span>{homeSite.name}</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400">{homeLabel}</span>
              </a>
              <div className="my-0.5 border-t border-slate-200" aria-hidden="true" />
            </>
          )}

          {siblingSites.map((site) => (
            <a
              key={site.id}
              role="menuitem"
              href={buildHref(site.href, site.supportedLangs)}
              onClick={() => onClickSound?.()}
              className="w-full px-2.5 py-2 text-xs font-bold flex items-center justify-between gap-3 text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: site.accentColor }}
                  aria-hidden="true"
                />
                <span>{lang === 'ko' ? site.name : site.nameEn || site.name}</span>
              </span>
              <span className="text-[10px] font-medium text-slate-400">
                {site.href.replace('https://', '')}
              </span>
            </a>
          ))}

          <div className="my-0.5 border-t border-slate-200" aria-hidden="true" />

          {HAEBOL_OFFICIAL_CHANNELS.map((channel) => (
            <a
              key={channel.id}
              role="menuitem"
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onClickSound?.()}
              className="w-full px-2.5 py-1.5 text-[11.5px] flex items-center justify-between gap-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <span className="font-semibold whitespace-nowrap">
                {lang === 'ko' ? channel.name : channel.nameEn}
              </span>
              <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap">
                {lang === 'ko'
                  ? channel.subLabel
                  : lang === 'vi'
                  ? channel.subLabelVi
                  : lang === 'bn'
                  ? channel.subLabelBn
                  : channel.subLabelEn}
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
