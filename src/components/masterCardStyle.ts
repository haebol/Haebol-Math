/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem } from '../types/math';

/**
 * 전 학년(1~6학년, 12학기) 공통 마스터 타이포그래피·정렬·답칸 표준 토큰
 * - 3-2 분수 단원에서 최종 확정된 규격을 단일 기준(Single Source of Truth)으로 고정
 */
export const WORKSHEET_STYLE = {
  // 본문·가로식·세로식·분수·정답·단위 단일 폰트 규격
  font2x5:
    'font-sans tabular-nums font-medium tracking-normal text-[18.5px] sm:text-[19px] print:text-[16px] text-[#111827]',
  font3x3:
    'font-sans tabular-nums font-medium tracking-normal text-[17px] sm:text-[17.5px] print:text-[14.5px] text-[#111827]',
  size2x5: 'text-[18.5px] sm:text-[19px] print:text-[16px]',
  size3x3: 'text-[17px] sm:text-[17.5px] print:text-[14.5px]',
  wordSize2x5: 'text-[17.5px] sm:text-[18px] print:text-[15px]',
  wordSize3x3: 'text-[16px] sm:text-[16.5px] print:text-[13.5px]',
  answerText: 'worksheet-answer-value font-medium text-[#1D4ED8]',

  // 상하정렬 고정값 (유지)
  vertical: {
    card: 'p-2.5 print:p-2 flex flex-col justify-start',
    area2x5: 'pt-1',
    area3x3: 'pt-1.5',
    horizWrap2x5: 'py-0',
    horizWrap3x3: 'py-0.5',
    quizWrap: 'flex-1 flex flex-col justify-start py-0.5',
  },

  // 좌우정렬 시작점
  indent: {
    eq2x5: 'pl-[56px] sm:pl-[64px] print:pl-[52px]',
    eq3x3: 'pl-[48px] sm:pl-[56px] print:pl-[44px]',
    word: 'pl-[22px] pr-1',
    numberline: 'pl-[12px]',
  },

  // 하단 우측 답 네모 (점선 여백 2.5배 + 1em 분수 맞춤 높이)
  answerBoxWrap:
    'shrink-0 w-full flex items-center justify-end gap-1.5 pt-0.5 pr-[20px] pb-[14px] sm:pr-[22px] sm:pb-[16px] print:pr-[18px] print:pb-[14px] select-none',
  answerBoxSize: {
    fraction: 'w-[84px] h-[64px] print:w-[74px] print:h-[54px]',
    mixedFraction: 'w-[116px] h-[64px] print:w-[100px] print:h-[54px]',
    number: 'min-w-[90px] h-[44px] print:min-w-[80px] print:h-[38px] px-3',
    inlineFractionBlank: 'h-[56px] sm:h-[58px] print:h-[48px] my-0.5',
  },
} as const;

export type CardKind = 'numberline' | 'vertical' | 'horizontal' | 'word';

export interface AnalyzedCard {
  isVerticalProblem: boolean;
  isMiniTable: boolean;
  useHorizontalMath: boolean;
  isDirectTextQuiz: boolean;
  headerEquationPrompt: string | null;
  cardKind: CardKind;
}

/**
 * 2줄 수식 안내 문구(예: "가분수로 바꾸기", "대분수로 바꾸기")를 상단 번호 옆으로 추출
 */
export function extractHeaderEquationPrompt(problem: Problem): string | null {
  const raw = (problem.questionText || problem.displayStr || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .trim();
  if (!raw.endsWith('=')) return null;
  if (/(\[[^\]]*\]|□)/.test(raw)) return null;
  const lines = raw.split('\n').map(l => l.trim()).filter(Boolean);
  if (lines.length === 2 && lines[0].length <= 18) {
    return lines[0];
  }
  return null;
}

/**
 * 좌우정렬 5대 원칙 판별 함수 (시트 전체 구성 기준)
 * 1) 가로식 + 문장제 혼합 -> 문장제 시작점(pl-[22px]) 통일
 * 2) 가로식 + 세로식 혼합 -> 세로식 시작점 통일
 * 3) 가로식만 있음 -> 가로식 시작점
 * 4) 문장제만 있음 -> 문장제 시작점
 * 5) 세로식만 있음 -> 세로식 시작점
 */
export function getHorizontalAlignClass(
  cardKind: CardKind,
  sheetHasWord: boolean,
  is3x3: boolean,
  sheetHasVertical: boolean = false
): string {
  if (cardKind === 'numberline') return WORKSHEET_STYLE.indent.numberline;
  const eqIndent = is3x3 ? WORKSHEET_STYLE.indent.eq3x3 : WORKSHEET_STYLE.indent.eq2x5;
  const wordIndent = WORKSHEET_STYLE.indent.word;
  if (cardKind === 'vertical') return eqIndent;
  if (cardKind === 'word') return wordIndent;
  if (sheetHasVertical) return eqIndent;
  return sheetHasWord ? wordIndent : eqIndent;
}

/**
 * 전 학년·전 단원 공통 문항 분류기 (단원별 하드코딩 분기 없음)
 */
export function analyzeWorksheetCard(prob: Problem): AnalyzedCard {
  const rawCardText = (prob.questionText || prob.displayStr || '').trim();
  const isThreeNumberExpr = (rawCardText.match(/[+\-−]/g) || []).length >= 2;
  const isMultiAdd = (rawCardText.match(/\+/g) || []).length >= 2;
  // 등호 뒤 단독 빈칸(예: "5 × 2 = □", "12 ÷ 3 = [  ]")은 열린 가로식이며 문장 중간 빈칸이 아님
  const normalizedCardText = rawCardText.replace(/=\s*(?:\[[^\]]*\]|□)\s*$/, '=');
  const hasInlineBlank = /(\[[^\]]*\]|□)/.test(normalizedCardText);
  const isMiniTable = Boolean(prob.miniTable || rawCardText.includes('<table'));
  const hasVisualInCard = Boolean(
    prob.mathVisual || prob.fractionVisual || prob.customSvg || isMiniTable
  );

  const isVerticalProblem =
    !prob.mathVisual &&
    !prob.numberLine &&
    !isMiniTable &&
    (Boolean(prob.compoundMath) && prob.format !== 'horizontal' ||
      Boolean(prob.conversion) ||
      (Boolean(prob.decimalMath) && prob.format !== 'horizontal') ||
      (prob.format === 'vertical' &&
        !isThreeNumberExpr &&
        !hasInlineBlank &&
        !rawCardText.includes('모으') &&
        !rawCardText.includes('가르') &&
        !rawCardText.includes('➔')));

  const isDirectTextQuiz = !isVerticalProblem && !prob.numberLine;
  const headerEquationPrompt =
    !prob.numberLine && !isMiniTable ? extractHeaderEquationPrompt(prob) : null;

  const hasFractionSlash = /\d+\s*\/\s*\d+/.test(normalizedCardText);
  const useHorizontalMath =
    !isVerticalProblem &&
    !prob.numberLine &&
    !hasVisualInCard &&
    !hasInlineBlank &&
    !(prob.choiceItems && prob.choiceItems.length > 0) &&
    prob.format === 'horizontal' &&
    !isThreeNumberExpr &&
    !isMultiAdd &&
    !hasFractionSlash &&
    !normalizedCardText.includes('➔') &&
    !/[가-힣]/.test(normalizedCardText) &&
    (Boolean(prob.horizontalExpr) || (prob.num1 !== undefined && prob.num2 !== undefined));

  const isPureHorizontalEquation = (() => {
    if (useHorizontalMath) return true;
    if (isVerticalProblem || prob.numberLine || hasVisualInCard) return false;
    if (prob.choiceItems && prob.choiceItems.length > 0) return false;

    const cleanLines = normalizedCardText
      .replace(/<br\s*\/?>/gi, '\n')
      .trim()
      .split('\n')
      .map(l => l.trim())
      .filter(Boolean);
    const isPureEqLine = (line: string) => {
      const withoutBlanks = line.replace(/\[[^\]]*\]|□/g, ' ').trim();
      const strippedMixedParticle = withoutBlanks.replace(
        /(\d+)\s*[과와]\s*(\d+\s*\/\s*\d+)/g,
        '$1 $2'
      );
      if (!strippedMixedParticle.includes('=')) return false;
      if (/[가-힣a-zA-Z]/.test(strippedMixedParticle)) return false;
      return strippedMixedParticle.length <= 24;
    };
    if (cleanLines.length === 1 && isPureEqLine(cleanLines[0])) {
      return true;
    }
    if (cleanLines.length === 2 && headerEquationPrompt && isPureEqLine(cleanLines[1])) {
      return true;
    }
    return false;
  })();

  const cardKind: CardKind = prob.numberLine
    ? 'numberline'
    : isVerticalProblem
    ? 'vertical'
    : isPureHorizontalEquation
    ? 'horizontal'
    : 'word';

  return {
    isVerticalProblem,
    isMiniTable,
    useHorizontalMath,
    isDirectTextQuiz,
    headerEquationPrompt,
    cardKind,
  };
}
