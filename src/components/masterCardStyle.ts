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
  // 본문·가로식·세로식·분수·정답·단위 마스터 폰트 규격
  // - 순수 숫자 연산: +2px / 700 (pureNumSize*)
  // - 분수·소수·일반 수식: +1px / 600 (size* / font*)
  // - 문장제·텍스트: 크기 유지 / 600 (wordSize* / inlineWordSize3x3)
  font2x5:
    'font-sans tabular-nums font-bold tracking-normal text-[20px] sm:text-[20.5px] print:text-[17.5px] text-[#0B172A]',
  font3x3:
    'font-sans tabular-nums font-bold tracking-normal text-[18.5px] sm:text-[19px] print:text-[16px] text-[#0B172A]',
  size2x5: 'text-[20px] sm:text-[20.5px] print:text-[17.5px]',
  size3x3: 'text-[18.5px] sm:text-[19px] print:text-[16px]',
  pureNumSize2x5: 'text-[21px] sm:text-[21.5px] print:text-[18.5px]',
  pureNumSize3x3: 'text-[19.5px] sm:text-[20px] print:text-[17px]',
  wordSize2x5: 'text-[17.5px] sm:text-[18px] print:text-[15px]',
  wordSize3x3: 'text-[16px] sm:text-[16.5px] print:text-[13.5px]',
  inlineWordSize3x3: 'text-[15px] sm:text-[15.5px] print:text-[12.5px]',
  answerText: 'worksheet-answer-value font-bold text-[#1D4ED8]',
  pureNumAnswerText: 'worksheet-answer-value font-bold text-[#1D4ED8]',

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
    eq3x3: 'pl-[44px] sm:pl-[50px] print:pl-[40px]',
    eq3x3Medium: 'pl-[22px] pr-[4px] sm:pl-[24px] print:pl-[18px]',
    eq3x3Wide: 'pl-[12px] pr-[4px] sm:pl-[14px] print:pl-[10px]',
    word: 'pl-[22px] pr-1',
    numberline: 'pl-[12px]',
  },

  // 하단 우측 답 네모 (점선 여백 2.5배 + 1em 분수 맞춤 높이)
  answerBoxWrap:
    'shrink-0 w-full flex items-center justify-end gap-1.5 pt-0.5 pr-[20px] pb-[14px] sm:pr-[22px] sm:pb-[16px] print:pr-[18px] print:pb-[14px] select-none',
  answerBoxWrap3x3:
    'shrink-0 w-full flex items-center justify-end gap-1 pt-0.5 pr-[12px] pb-[8px] sm:pr-[14px] sm:pb-[10px] print:pr-[10px] print:pb-[6px] select-none',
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

export interface Sheet3x3Indents {
  horizontal: string;
  vertical: string;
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
 * 3x3(종합·방학) 시트 전체 기준 단일 좌우 여백 계산기
 * - 문항별·예시풀이(정답 유무)별로 들여쓰기가 제각각 흔들리는 문제를 원천 차단
 * - 시트 내 모든 가로식(정답 포함 기준)과 세로식의 최대 폭을 한 번에 계산해
 *   1~9번(및 1~3열)이 동일한 X축 시작점에 정렬되도록 보장 (초장문은 AutoFitWidth가 안전 축소)
 */
export function computeSheet3x3Indents(
  problems: Array<Problem | null | undefined>,
  cardKinds: CardKind[]
): Sheet3x3Indents {
  let maxHorizRank: 0 | 1 | 2 = 0; // 0: eq3x3, 1: eq3x3Medium, 2: eq3x3Wide
  let maxVertRank: 0 | 1 | 2 = 0;

  let kindIdx = 0;
  for (const prob of problems) {
    if (!prob) continue;
    const kind = cardKinds[kindIdx++];

    if (kind === 'horizontal') {
      const rawEq = (prob.horizontalExpr || prob.questionText || prob.displayStr || '')
        .replace(/<br\s*\/?>/gi, '\n')
        .split('\n')
        .map(l => l.trim())
        .filter(Boolean)
        .pop() || '';
      const ansPart = String(prob.answerStr || prob.answer || '').trim();

      const opCount = (rawEq.match(/[+−\-=×÷]/g) || []).length;
      const fracCount =
        (rawEq.match(/\d+\s*\/\s*\d+/g) || []).length +
        (ansPart.match(/\d+\s*\/\s*\d+/g) || []).length;
      const mixedCount =
        (rawEq.match(/\d+\s*[과와]\s*\d+\s*\/\s*\d+/g) || []).length +
        (ansPart.match(/\d+\s*[과와]\s*\d+\s*\/\s*\d+/g) || []).length;
      const combinedLen = rawEq.length + (ansPart ? ansPart.length + 1 : 0);

      if (
        (opCount >= 3 && (fracCount >= 2 || mixedCount >= 1)) ||
        mixedCount >= 3 ||
        combinedLen >= 22
      ) {
        maxHorizRank = 2;
      } else if (
        maxHorizRank < 1 &&
        (fracCount >= 1 || mixedCount >= 1 || opCount >= 3 || combinedLen >= 13)
      ) {
        maxHorizRank = 1;
      }
    } else if (kind === 'vertical') {
      if (prob.compoundMath) {
        maxVertRank = 2;
      } else if (
        maxVertRank < 1 &&
        (prob.decimalMath || (prob.type === 'division' && prob.hasRemainder))
      ) {
        maxVertRank = 1;
      }
    }
  }

  const rankToIndent = (rank: 0 | 1 | 2): string =>
    rank === 2
      ? WORKSHEET_STYLE.indent.eq3x3Wide
      : rank === 1
      ? WORKSHEET_STYLE.indent.eq3x3Medium
      : WORKSHEET_STYLE.indent.eq3x3;

  return {
    horizontal: rankToIndent(maxHorizRank),
    vertical: rankToIndent(maxVertRank),
  };
}

/**
 * 좌우정렬 5대 원칙 판별 함수 (시트 전체 구성 기준)
 * 1) 가로식 + 문장제 혼합 -> 문장제 시작점(pl-[22px]) 통일
 * 2) 가로식 + 세로식 혼합 -> 시트 기준 세로식/가로식 정렬 통일
 * 3) 가로식만 있음 -> 시트 공통 가로식 시작점
 * 4) 문장제만 있음 -> 문장제 시작점
 * 5) 세로식만 있음 -> 시트 공통 세로식 시작점
 */
export function getHorizontalAlignClass(
  cardKind: CardKind,
  sheetHasWord: boolean,
  is3x3: boolean,
  sheetHasVertical: boolean = false,
  sheet3x3Indents?: Sheet3x3Indents
): string {
  if (cardKind === 'numberline') return WORKSHEET_STYLE.indent.numberline;
  const wordIndent = WORKSHEET_STYLE.indent.word;

  if (is3x3 && sheet3x3Indents) {
    if (cardKind === 'vertical') return sheet3x3Indents.vertical;
    if (cardKind === 'word') return wordIndent;
    if (sheetHasWord) return wordIndent;
    // 가로식 + 세로식 혼합(예: 1~2열 세로셈, 3열 가로셈) 시 가로식이 길면 가로식 공통 여백, 짧으면 세로식과 통일
    if (sheetHasVertical) {
      return sheet3x3Indents.horizontal === WORKSHEET_STYLE.indent.eq3x3
        ? sheet3x3Indents.vertical
        : sheet3x3Indents.horizontal;
    }
    return sheet3x3Indents.horizontal;
  }

  const eqIndent = is3x3 ? WORKSHEET_STYLE.indent.eq3x3 : WORKSHEET_STYLE.indent.eq2x5;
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
      return strippedMixedParticle.length <= 36;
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

/**
 * 종합(3×3)·방학 카드에서 첫 줄이 텍스트 문장으로 시작하는 문제인지 판별
 * - 예: "가장 큰 수에 O 하세요.", "2씩 뛰어 세어 빈칸에 알맞은 수를 쓰세요.", "수 모형이 나타내는 수는?"
 * - 제외: 순수 수식("5/6 × 2/3 ="), 크기 비교("81 ○ 86"), 순수 단위 변환식("1시간 20분 = [ ]분"), 세로셈
 */
export function startsWithTextPrompt(prob: Problem, analyzed: AnalyzedCard): boolean {
  if (
    analyzed.isVerticalProblem ||
    analyzed.isMiniTable ||
    analyzed.useHorizontalMath ||
    Boolean(prob.numberLine) ||
    Boolean(analyzed.headerEquationPrompt)
  ) {
    return false;
  }

  const raw = (prob.questionText || prob.displayStr || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .trim();
  if (!raw) return false;

  const firstLine = raw.split('\n').map(l => l.trim()).filter(Boolean)[0] || '';
  if (!firstLine) return false;

  const withoutMeta = firstLine
    .replace(/(\d+)\s*[과와]\s*(\d+\s*\/\s*\d+)/g, '$1 $2')
    .replace(/\s*\(\s*○\s*안에\s*알맞은\s*부호\s*\)/g, '')
    .replace(/\s*\(\s*알맞은\s*>\s*,\s*<\s*를\s*쓰세요\s*\)/g, '');

  // 순수 크기 비교(예: "81 ○ 86", "1과 2/3 ○ 7/3") 제외
  if (withoutMeta.includes('○') && !/[가-힣]/.test(withoutMeta.replace(/○/g, ''))) {
    return false;
  }

  // 순수 시간·달력 단위 변환식(예: "1시간 20분 = [ ]분") 제외
  const withoutTimeUnits = withoutMeta.replace(
    /(시간|개월|주일|시|분|초|일|년)/g,
    ''
  );
  if (withoutTimeUnits.includes('=') && !/[가-힣]/.test(withoutTimeUnits)) {
    return false;
  }

  return /[가-힣]/.test(withoutMeta);
}
