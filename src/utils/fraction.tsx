/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

/**
 * 1. 크기 비교 기호 (○)를 전용 원형 요소로 렌더링
 *    정답 표시 시 원 안에 >, <, = 기호를 깔끔하게 표시
 */
export function renderCompareCircle(key?: React.Key, answerSymbol?: string): React.ReactElement {
  return (
    <span key={key} className="compare-circle select-none">
      {answerSymbol ? (
        <span className="text-[#1D4ED8] print:text-black font-medium leading-none">
          {answerSymbol}
        </span>
      ) : null}
    </span>
  );
}

/**
 * 4. React 가상 DOM용 분수 컴포넌트
 */
export function renderFractionReact(
  numerator: string | number,
  denominator: string | number,
  key?: React.Key
): React.ReactElement {
  return (
    <span key={key} className="frac select-none">
      <span className="num">{numerator}</span>
      <span className="den">{denominator}</span>
    </span>
  );
}

/**
 * 4-2. React 가상 DOM용 대분수 컴포넌트 (예: 3 옆에 위아래 1/4 배치)
 */
export function renderMixedFractionReact(
  whole: string | number,
  numerator: string | number,
  denominator: string | number,
  key?: React.Key
): React.ReactElement {
  return (
    <span key={key} className="mixed-frac select-none">
      <span className="whole">{whole}</span>
      {renderFractionReact(numerator, denominator)}
    </span>
  );
}

/**
 * 5. 문자열 내의 대분수(예: "3과 1/4", "3과 4분의 1"), 슬래시 분수(예: "3/4"), 크기 비교 기호(○)를
 *    React 컴포넌트 배열로 자동 파싱하여 화면·인쇄에 수학적 분수 수식으로 렌더링
 */
export function renderTextWithFractions(
  text: string | number | undefined | null,
  compareAnswer?: string,
  options?: { plainCircle?: boolean }
): React.ReactNode {
  if (text === null || text === undefined) return '';
  let str = String(text);

  // 크기 비교 문제에서 "(○안에 알맞은 부호)" 안내 문구 삭제
  str = str.replace(/\s*\(\s*○\s*안에\s*알맞은\s*부호\s*\)/g, '');

  // 대분수(숫자+과/와+분수)를 일반 분수보다 먼저 매칭
  // 주의: "2/5 과 3/5"처럼 앞 숫자가 분모인 경우는 (?<![/\d])로 제외
  const tokenRegex =
    /((?<![/\d])\d+\s*[과와]\s*\d+\s*\/\s*\d+(?!\d)|(?<![/\d])\d+\s*[과와]\s*\d+\s*분의\s*\d+(?!\d)|(?<!\d)\d+\s*\/\s*\d+(?!\d)|\[\s*○\s*\]|○)/g;

  const parts = str.split(tokenRegex);
  if (parts.length === 1 && !tokenRegex.test(str)) {
    return str;
  }

  return parts.map((part, index) => {
    if (!part) return null;

    if (part === '○' || /^\[\s*○\s*\]$/.test(part)) {
      if (options?.plainCircle) {
        return part;
      }
      return renderCompareCircle(`circle-${index}`, compareAnswer);
    }

    const mixedSlashMatch = part.match(/^(\d+)\s*[과와]\s*(\d+)\s*\/\s*(\d+)$/);
    if (mixedSlashMatch) {
      const [, whole, num, den] = mixedSlashMatch;
      return renderMixedFractionReact(whole, num, den, `mfrac-${index}-${whole}-${num}-${den}`);
    }

    const mixedKorMatch = part.match(/^(\d+)\s*[과와]\s*(\d+)\s*분의\s*(\d+)$/);
    if (mixedKorMatch) {
      const [, whole, den, num] = mixedKorMatch;
      return renderMixedFractionReact(whole, num, den, `mkfrac-${index}-${whole}-${num}-${den}`);
    }

    const fractionMatch = part.match(/^(\d+)\s*\/\s*(\d+)$/);
    if (fractionMatch) {
      const [, num, den] = fractionMatch;
      return renderFractionReact(num, den, `frac-${index}-${num}-${den}`);
    }

    return part;
  });
}
