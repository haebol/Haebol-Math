/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface CustomSelectOption {
  value: string;
  label: string;
  meta?: string;
}

interface CustomSelectDropdownProps {
  value: string;
  options: CustomSelectOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  ariaLabel?: string;
  placeholder?: string;
  className?: string;
  triggerClassName?: string;
  menuClassName?: string;
  align?: 'left' | 'right';
}

/**
 * 학습자 화면(GoalSelector)과 동일한 스타일의 커스텀 드롭다운(팝오버) 리스트박스.
 * 모바일·PC 모두에서 OS 네이티브 <select> 팝업 대신 버튼 아래로 인라인 리스트가 펼쳐집니다.
 */
export const CustomSelectDropdown: React.FC<CustomSelectDropdownProps> = ({
  value,
  options,
  onChange,
  disabled = false,
  ariaLabel,
  placeholder = '',
  className = '',
  triggerClassName = '',
  menuClassName = '',
  align = 'left',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const activeItemRef = useRef<HTMLButtonElement | null>(null);

  const selectedOption = options.find(opt => opt.value === value);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && activeItemRef.current) {
      activeItemRef.current.scrollIntoView({ block: 'nearest' });
    }
  }, [isOpen]);

  useEffect(() => {
    if (disabled && isOpen) setIsOpen(false);
  }, [disabled, isOpen]);

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        onClick={() => {
          if (disabled) return;
          setIsOpen(prev => !prev);
        }}
        className={`w-full flex items-center justify-between gap-2 text-left rounded-[5px] border transition-colors ${
          disabled
            ? 'bg-[#F1F5F9] border-[#CBD8EA] text-[#64748B] cursor-not-allowed'
            : isOpen
            ? 'bg-white border-[#132B4F] text-[#102340] ring-1 ring-[#132B4F]/15 cursor-pointer'
            : 'bg-white border-[#B8C9DF] hover:border-[#7B97BC] hover:bg-[#F8FAFD] text-[#102340] cursor-pointer'
        } ${triggerClassName || 'h-10 px-2.5 text-[13px] font-semibold'}`}
      >
        <span className="truncate min-w-0">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#3E5573] shrink-0 transition-transform ${
            isOpen ? 'rotate-180 text-[#132B4F]' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute top-full mt-1 z-50 min-w-full bg-white border border-[#132B4F] rounded-[4px] shadow-[0_12px_28px_rgba(19,43,79,0.18)] max-h-[55vh] overflow-y-auto divide-y divide-[#EDF2F8] ${
            align === 'right' ? 'right-0' : 'left-0'
          } ${menuClassName}`}
        >
          {options.map(opt => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                ref={isSelected ? activeItemRef : undefined}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-[12.5px] sm:text-[13px] flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-[#E6EEF8] text-[#132B4F] font-bold'
                    : 'text-[#243B5A] font-medium hover:bg-[#F4F7FC]'
                }`}
              >
                <span className="leading-snug break-keep min-w-0">{opt.label}</span>
                <span className="flex items-center gap-1.5 shrink-0">
                  {opt.meta && (
                    <span className="text-[11px] text-[#64748B] font-medium whitespace-nowrap">
                      {opt.meta}
                    </span>
                  )}
                  {isSelected && <Check className="w-4 h-4 text-[#132B4F] shrink-0" />}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
