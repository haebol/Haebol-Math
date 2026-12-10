/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage, MathVisualSpec } from '../types/math';
import { josaWaGwa, josaEulReul } from './specialSteps';

/* ==========================================================================
   해볼누적연산 | 1학년 1학기 3단원 [덧셈과 뺄셈] 전용 독립 모듈
   - 3-2 단원 레이아웃 규격 계승:
     * 1~6단계 (기본 10문항, 2x5 그리드):
       - [1~2번]: 당일 선수 기초 수 세기/크기 예열
       - [3~4번]: 1단원 (9까지의 수, 1 큰 수/작은 수) 누적 복습
       - [5~6번]: 2단원/선행 핵심 (가르기·모으기 감각) 누적 복습
       - [7~10번]: 당일 학습 목표 집중 연산 (가로 등식형 빈칸)
     * 7~9단계 (종합 9문항, 3x3 그리드):
       - 7단계: [종합 1] 9 이하 덧셈 종합
       - 8단계: [종합 2] 9 이하 뺄셈 종합
       - 9단계: [종합 3] 3단원 덧셈과 뺄셈 총괄 종합
   ========================================================================== */

export const Unit_1_1_3_Data = {
  unitId: '1-1-3',
  unitTitle: '3. 덧셈과 뺄셈',
  levels: [
    { id: 1, title: '① 모으기와 가르기 (5 이하의 수)', isComp: false },
    { id: 2, title: '② 모으기와 가르기 (6~9의 수)', isComp: false },
    { id: 3, title: '③ 한 자리 수 덧셈 (합이 9 이하)', isComp: false },
    { id: 4, title: '④ 한 자리 수 뺄셈 (9 이하)', isComp: false },
    { id: 5, title: '⑤ 0이 있는 덧셈과 뺄셈', isComp: false },
    { id: 6, title: '⑥ 덧셈식과 뺄셈식의 관계', isComp: false },
    { id: 10, title: '⑦ [종합] 모으기와 가르기 (5~9 수 분해)', isComp: true },
    { id: 7, title: '⑧ [종합] 9 이하 덧셈', isComp: true },
    { id: 8, title: '⑨ [종합] 9 이하 뺄셈', isComp: true },
    { id: 11, title: '⑩ [종합] 0이 있는 계산 · 덧뺄셈 관계', isComp: true },
    { id: 9, title: '⑪ [종합] 3단원 덧셈과 뺄셈 총괄', isComp: true },
  ],
};

export const UNIT_1_1_3_STEPS: TargetAnalysis[] = Unit_1_1_3_Data.levels.map((lvl) => ({
  id: `unit_1_1_3_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 1103, // 1학년 1학기 3단원 고유 번호
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^[①-⑮\d.]+\s*/, ''),
  dividendDigits: 1,
  dividendForm: 'singleDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription: '기초 수 세기(1~2번), 1단원 9까지의 수(3~4번), 가르기·모으기 감각(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_1_1_3_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: false,
  },
}));

// 난수 유틸 함수
export function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// --------------------------------------------------------------------------
// 1~2번 슬롯: 선수 기초 수 감각 예열
// --------------------------------------------------------------------------
export function generateUnit3Slot1_2(slotNo: number, maxLimit: number = 9): { q: string; ans: number } {
  if (slotNo === 1) {
    const maxA = maxLimit <= 5 ? 3 : 4;
    const a = getRandomInt(1, maxA);
    const b = getRandomInt(1, Math.max(1, Math.min(4, maxLimit - a)));
    return { q: `${a}${josaWaGwa(a)} ${b}${josaEulReul(b)} 모으면 [      ]`, ans: a + b };
  } else {
    const n = getRandomInt(1, Math.max(2, maxLimit - 1));
    return { q: `${n}보다 1 큰 수는 [      ]`, ans: n + 1 };
  }
}

// --------------------------------------------------------------------------
// 3~4번 슬롯: 1단원 9까지의 수 누적 복습
// --------------------------------------------------------------------------
export function generateUnit3Slot3_4(slotNo: number, maxLimit: number = 9): { q: string; ans: string | number } {
  if (slotNo === 3) {
    const n = getRandomInt(2, maxLimit);
    return { q: `${n}보다 1 작은 수는 [      ]`, ans: n - 1 };
  } else {
    const a = getRandomInt(1, maxLimit);
    let b = getRandomInt(1, maxLimit);
    while (a === b) b = getRandomInt(1, maxLimit);
    return { q: `${a}  ○  ${b}`, ans: a > b ? '>' : '<' };
  }
}

// --------------------------------------------------------------------------
// 5~6번 슬롯: 기초 가르기/모으기 연결 누적 복습 (수 모형 가르기·모으기 도식 단독형)
// --------------------------------------------------------------------------
export function generateUnit3Slot5_6(
  slotNo: number,
  maxLimit: number = 9
): { q: string; ans: number; mathVisual: MathVisualSpec; dedupKey: string } {
  const total = maxLimit <= 5 ? getRandomInt(3, 5) : getRandomInt(4, Math.min(8, maxLimit));
  const part1 = getRandomInt(1, total - 1);
  const part2 = total - part1;
  if (slotNo === 5) {
    return {
      q: '가르기를 해 보세요.',
      ans: part2,
      mathVisual: { kind: 'number-bond', whole: total, left: part1, right: part2, missing: 'right' },
      dedupKey: `bond_split_${total}_${part1}_${part2}_r`,
    };
  } else {
    return {
      q: '모으기를 해 보세요.',
      ans: total,
      mathVisual: { kind: 'number-bond', whole: total, left: part1, right: part2, missing: 'whole' },
      dedupKey: `bond_combine_${total}_${part1}_${part2}_w`,
    };
  }
}

export interface Unit3RawQuestion {
  q: string;
  ans: string | number;
  num1?: number;
  num2?: number;
  type?: 'addition' | 'subtraction' | 'wordProblem';
  isVerticalCandidate?: boolean;
  mathVisual?: MathVisualSpec;
  dedupKey?: string;
}

// --------------------------------------------------------------------------
// 7~10번 슬롯: 3단원 당일 목표 연산 생성기 (1-1 교육과정 준수: 가로셈 & 도식형)
// --------------------------------------------------------------------------
export function generateUnit3TargetQuestion(levelId: number, qIndex: number): Unit3RawQuestion {
  switch (levelId) {
    // ① 모으기와 가르기 (5 이하의 수)
    case 1: {
      const total = getRandomInt(3, 5);
      const part1 = getRandomInt(1, total - 1);
      const part2 = total - part1;
      if (qIndex % 2 === 1) {
        const missingSide = qIndex === 9 ? 'left' : 'right';
        return {
          q: '가르기를 해 보세요.',
          ans: missingSide === 'left' ? part1 : part2,
          num1: total,
          num2: missingSide === 'left' ? part2 : part1,
          type: 'wordProblem',
          isVerticalCandidate: false,
          mathVisual: { kind: 'number-bond', whole: total, left: part1, right: part2, missing: missingSide },
          dedupKey: `bond_${total}_${part1}_${part2}_${missingSide}`,
        };
      } else {
        return {
          q: '모으기를 해 보세요.',
          ans: total,
          num1: part1,
          num2: part2,
          type: 'wordProblem',
          isVerticalCandidate: false,
          mathVisual: { kind: 'number-bond', whole: total, left: part1, right: part2, missing: 'whole' },
          dedupKey: `bond_${total}_${part1}_${part2}_whole`,
        };
      }
    }

    // ② 모으기와 가르기 (6~9의 수)
    case 2: {
      const total = getRandomInt(6, 9);
      const part1 = getRandomInt(1, total - 1);
      const part2 = total - part1;
      if (qIndex % 2 === 1) {
        const missingSide = qIndex === 9 ? 'left' : 'right';
        return {
          q: '가르기를 해 보세요.',
          ans: missingSide === 'left' ? part1 : part2,
          num1: total,
          num2: missingSide === 'left' ? part2 : part1,
          type: 'wordProblem',
          isVerticalCandidate: false,
          mathVisual: { kind: 'number-bond', whole: total, left: part1, right: part2, missing: missingSide },
          dedupKey: `bond_${total}_${part1}_${part2}_${missingSide}`,
        };
      } else {
        return {
          q: '모으기를 해 보세요.',
          ans: total,
          num1: part1,
          num2: part2,
          type: 'wordProblem',
          isVerticalCandidate: false,
          mathVisual: { kind: 'number-bond', whole: total, left: part1, right: part2, missing: 'whole' },
          dedupKey: `bond_${total}_${part1}_${part2}_whole`,
        };
      }
    }

    // ③ 한 자리 수 덧셈 (합이 9 이하, + 기호 익히기 · 1-1 가로셈 전용)
    case 3: {
      const a = getRandomInt(1, 6);
      const b = getRandomInt(1, 9 - a);
      if (qIndex === 8) {
        return {
          q: `${a} + [      ] = ${a + b}`,
          ans: b,
          num1: a,
          num2: b,
          type: 'addition',
          isVerticalCandidate: false,
          dedupKey: `add_blank_${a}_${b}`,
        };
      }
      return {
        q: `${a} + ${b} =`,
        ans: a + b,
        num1: a,
        num2: b,
        type: 'addition',
        isVerticalCandidate: false,
        dedupKey: `add_${a}_${b}`,
      };
    }

    // ④ 한 자리 수 뺄셈 (한 자리 수 빼기, − 기호 익히기 · 1-1 가로셈 전용)
    case 4: {
      const a = getRandomInt(3, 9);
      const b = getRandomInt(1, a - 1);
      if (qIndex === 8) {
        return {
          q: `${a} − [      ] = ${a - b}`,
          ans: b,
          num1: a,
          num2: b,
          type: 'subtraction',
          isVerticalCandidate: false,
          dedupKey: `sub_blank_${a}_${b}`,
        };
      }
      return {
        q: `${a} − ${b} =`,
        ans: a - b,
        num1: a,
        num2: b,
        type: 'subtraction',
        isVerticalCandidate: false,
        dedupKey: `sub_${a}_${b}`,
      };
    }

    // ⑤ 0이 있는 덧셈과 뺄셈 (1-1 가로셈 전용)
    case 5: {
      const n = getRandomInt(1, 9);
      const type = qIndex % 4;
      if (type === 0) return { q: `${n} + 0 =`, ans: n, num1: n, num2: 0, type: 'addition', isVerticalCandidate: false, dedupKey: `z0_${n}` };
      if (type === 1) return { q: `0 + ${n} =`, ans: n, num1: 0, num2: n, type: 'addition', isVerticalCandidate: false, dedupKey: `z1_${n}` };
      if (type === 2) return { q: `${n} − 0 =`, ans: n, num1: n, num2: 0, type: 'subtraction', isVerticalCandidate: false, dedupKey: `z2_${n}` };
      return { q: `${n} − ${n} =`, ans: 0, num1: n, num2: n, type: 'subtraction', isVerticalCandidate: false, dedupKey: `z3_${n}` };
    }

    // ⑥ 덧셈식과 뺄셈식의 관계 (저학년 친화 세 수 묶음 + 2줄 카드)
    case 6: {
      let a = getRandomInt(2, 6);
      let b = getRandomInt(1, 9 - a);
      while (a === b) {
        a = getRandomInt(2, 6);
        b = getRandomInt(1, 9 - a);
      }
      const sum = a + b;
      if (qIndex % 2 === 1) {
        return {
          q: '덧셈식을 보고 뺄셈식을 완성하세요.',
          ans: b,
          num1: sum,
          num2: a,
          type: 'wordProblem',
          isVerticalCandidate: false,
          mathVisual: {
            kind: 'add-sub-relation',
            whole: sum,
            partA: a,
            partB: b,
            direction: 'add-to-sub',
          },
          dedupKey: `rel_a2s_${a}_${b}`,
        };
      } else {
        return {
          q: '뺄셈식을 보고 덧셈식을 완성하세요.',
          ans: b,
          num1: a,
          num2: b,
          type: 'wordProblem',
          isVerticalCandidate: false,
          mathVisual: {
            kind: 'add-sub-relation',
            whole: sum,
            partA: a,
            partB: b,
            direction: 'sub-to-add',
          },
          dedupKey: `rel_s2a_${a}_${b}`,
        };
      }
    }

    default:
      return { q: '2 + 3 =', ans: 5, num1: 2, num2: 3, type: 'addition', isVerticalCandidate: false, dedupKey: 'add_2_3' };
  }
}

// --------------------------------------------------------------------------
// 7~9단계: 종합 9문항 생성기 (3x3 그리드 전용 · 1-1 교육과정 준수 가로셈)
// --------------------------------------------------------------------------
export function generateUnit3Comprehensive9(levelId: number): Problem[] {
  const problems: Problem[] = [];
  const seen = new Set<string>();

  // ⑦ [종합 1] 9 이하 덧셈 종합 (1·2열 세로셈, 3열 가로셈 / 1번 최고 난이도 예시 + 하단 7번 동일 난이도 연습)
  if (levelId === 7) {
    const isHardAdd = (a: number, b: number) => a + b === 9 && a >= 3 && b >= 3;
    for (let i = 1; i <= 9; i++) {
      let a = 4;
      let b = 5;
      const isCol3 = i % 3 === 0;
      const forceHard = i === 1 || i === 7;
      let key = '';
      for (let att = 0; att < 60; att++) {
        if (forceHard) {
          a = getRandomInt(3, 6);
          b = 9 - a;
        } else {
          a = getRandomInt(1, 7);
          b = getRandomInt(1, 9 - a);
          if (i > 1 && isHardAdd(a, b) && att < 15) continue;
        }
        key = `a_${a}_${b}`;
        if (!seen.has(key)) break;
      }
      seen.add(key);
      const qText = `${a} + ${b} =`;
      const ansVal = a + b;

      problems.push({
        id: i,
        stage: Math.min(5, Math.ceil(i / 2)) as ProblemStage,
        stageName: `[${i}번] 9 이하 덧셈`,
        stageSubtitle: '한 자리 수 덧셈 종합',
        stageColor: 'amber',
        type: 'addition',
        format: isCol3 ? 'horizontal' : 'vertical',
        num1: a,
        num2: b,
        answer: ansVal,
        displayStr: qText,
        answerStr: String(ansVal),
      });
    }
  }
  // ⑧ [종합 2] 9 이하 뺄셈 종합 (1·2열 세로셈, 3열 가로셈 / 1번 최고 난이도 예시 + 하단 7번 동일 난이도 연습)
  else if (levelId === 8) {
    for (let i = 1; i <= 9; i++) {
      let a = 9;
      let b = 4;
      const isCol3 = i % 3 === 0;
      const forceHard = i === 1 || i === 7;
      let key = '';
      for (let att = 0; att < 60; att++) {
        if (forceHard) {
          a = 9;
          b = getRandomInt(4, 7);
        } else {
          a = getRandomInt(3, 9);
          b = getRandomInt(1, a - 1);
        }
        key = `s_${a}_${b}`;
        if (!seen.has(key)) break;
      }
      seen.add(key);
      const qText = `${a} − ${b} =`;
      const ansVal = a - b;

      problems.push({
        id: i,
        stage: Math.min(5, Math.ceil(i / 2)) as ProblemStage,
        stageName: `[${i}번] 9 이하 뺄셈`,
        stageSubtitle: '한 자리 수 뺄셈 종합',
        stageColor: 'amber',
        type: 'subtraction',
        format: isCol3 ? 'horizontal' : 'vertical',
        num1: a,
        num2: b,
        answer: ansVal,
        displayStr: qText,
        answerStr: String(ansVal),
      });
    }
  }
  // ⑩ [종합] 모으기와 가르기 (5~9 수 분해 · 3열 규격: 1열 오른쪽 가르기, 2열 왼쪽 가르기, 3열 모으기)
  else if (levelId === 10) {
    const colSpecs: Array<{ wholeRange: [number, number]; missing: 'right' | 'left' | 'whole' }> = [
      { wholeRange: [6, 9], missing: 'right' },
      { wholeRange: [4, 5], missing: 'left' },
      { wholeRange: [4, 5], missing: 'whole' },
      { wholeRange: [6, 8], missing: 'right' },
      { wholeRange: [6, 9], missing: 'left' },
      { wholeRange: [6, 8], missing: 'whole' },
      { wholeRange: [7, 9], missing: 'right' },
      { wholeRange: [7, 9], missing: 'left' },
      { wholeRange: [7, 9], missing: 'whole' },
    ];
    colSpecs.forEach((spec, idx) => {
      const i = idx + 1;
      let total = getRandomInt(spec.wholeRange[0], spec.wholeRange[1]);
      let part1 = getRandomInt(1, total - 1);
      let part2 = total - part1;
      let key = `bond_${total}_${part1}_${part2}_${spec.missing}`;
      for (let att = 0; att < 40 && seen.has(key); att++) {
        total = getRandomInt(spec.wholeRange[0], spec.wholeRange[1]);
        part1 = getRandomInt(1, total - 1);
        part2 = total - part1;
        key = `bond_${total}_${part1}_${part2}_${spec.missing}`;
      }
      seen.add(key);

      const isCombine = spec.missing === 'whole';
      const ans = spec.missing === 'whole' ? total : spec.missing === 'left' ? part1 : part2;
      problems.push({
        id: i,
        stage: Math.min(5, Math.ceil(i / 2)) as ProblemStage,
        stageName: `[${i}번] ${isCombine ? '모으기' : '가르기'}`,
        stageSubtitle: total <= 5 ? '5 이하 수 분해' : '6~9 수 분해',
        stageColor: 'amber',
        type: 'wordProblem',
        format: 'horizontal',
        num1: isCombine ? part1 : total,
        num2: isCombine ? part2 : spec.missing === 'left' ? part2 : part1,
        answer: ans,
        displayStr: isCombine ? '모으기를 해 보세요.' : '가르기를 해 보세요.',
        answerStr: String(ans),
        mathVisual: {
          kind: 'number-bond',
          whole: total,
          left: part1,
          right: part2,
          missing: spec.missing,
        },
      });
    });
  }
  // ⑪ [종합] 0이 있는 계산 · 덧뺄셈 관계 (행별 대칭: 1행 0의 계산 3문항, 2행 덧→뺄 3문항, 3행 뺄→덧 3문항)
  else if (levelId === 11) {
    // 1행(1~3번): 0이 있는 덧셈·뺄셈 (순수 숫자 가로식)
    const zeroTemplates: Array<(n: number) => Unit3RawQuestion> = [
      (n) => ({ q: `${n} + 0 =`, ans: n, num1: n, num2: 0, type: 'addition', dedupKey: `z0_${n}` }),
      (n) => ({ q: `0 + ${n} =`, ans: n, num1: 0, num2: n, type: 'addition', dedupKey: `z1_${n}` }),
      (n) => ({ q: `${n} − ${n} =`, ans: 0, num1: n, num2: n, type: 'subtraction', dedupKey: `z3_${n}` }),
    ];
    zeroTemplates.forEach((builder, idx) => {
      const i = idx + 1;
      let n = getRandomInt(2, 9);
      let raw = builder(n);
      for (let att = 0; att < 25 && seen.has(raw.dedupKey || raw.q); att++) {
        n = getRandomInt(2, 9);
        raw = builder(n);
      }
      seen.add(raw.dedupKey || raw.q);
      problems.push({
        id: i,
        stage: 1 as ProblemStage,
        stageName: `[${i}번] 0이 있는 계산`,
        stageSubtitle: '0이 있는 덧셈과 뺄셈',
        stageColor: 'amber',
        type: raw.type || 'addition',
        format: 'horizontal',
        num1: raw.num1 ?? n,
        num2: raw.num2 ?? 0,
        answer: typeof raw.ans === 'number' ? raw.ans : 0,
        displayStr: raw.q,
        answerStr: String(raw.ans),
      });
    });

    // 2행(4~6번): 덧셈식 → 뺄셈식 완성, 3행(7~9번): 뺄셈식 → 덧셈식 완성
    for (let i = 4; i <= 9; i++) {
      const direction: 'add-to-sub' | 'sub-to-add' = i <= 6 ? 'add-to-sub' : 'sub-to-add';
      let a = getRandomInt(2, 6);
      let b = getRandomInt(1, 9 - a);
      let key = `rel_${direction}_${a}_${b}`;
      for (let att = 0; att < 40; att++) {
        if (a !== b && !seen.has(key)) break;
        a = getRandomInt(2, 6);
        b = getRandomInt(1, 9 - a);
        key = `rel_${direction}_${a}_${b}`;
      }
      seen.add(key);
      const sum = a + b;
      problems.push({
        id: i,
        stage: Math.min(5, Math.ceil(i / 2)) as ProblemStage,
        stageName: `[${i}번] 덧뺄셈 관계`,
        stageSubtitle: direction === 'add-to-sub' ? '덧셈식 → 뺄셈식' : '뺄셈식 → 덧셈식',
        stageColor: 'amber',
        type: 'wordProblem',
        format: 'horizontal',
        num1: direction === 'add-to-sub' ? sum : a,
        num2: direction === 'add-to-sub' ? a : b,
        answer: b,
        displayStr:
          direction === 'add-to-sub'
            ? '덧셈식을 보고 뺄셈식을 완성하세요.'
            : '뺄셈식을 보고 덧셈식을 완성하세요.',
        answerStr: String(b),
        mathVisual: {
          kind: 'add-sub-relation',
          whole: sum,
          partA: a,
          partB: b,
          direction,
        },
      });
    }
  }
  // ⑨ [종합] 덧셈과 뺄셈 혼합 (3열 순수 연산 마무리: 1열 덧셈 세로셈, 2열 뺄셈 세로셈, 3열 가로셈·빈칸 □)
  else {
    for (let i = 1; i <= 9; i++) {
      const col = (i - 1) % 3; // 0: 덧셈 세로셈, 1: 뺄셈 세로셈, 2: 가로셈 빈칸(□)
      if (col === 0) {
        let a = i === 1 ? getRandomInt(3, 5) : getRandomInt(1, 6);
        let b = i === 1 ? 9 - a : getRandomInt(1, 9 - a);
        let key = `m_a_${a}_${b}`;
        for (let att = 0; att < 40 && seen.has(key); att++) {
          a = getRandomInt(1, 6);
          b = getRandomInt(1, 9 - a);
          key = `m_a_${a}_${b}`;
        }
        seen.add(key);
        problems.push({
          id: i,
          stage: Math.min(5, Math.ceil(i / 2)) as ProblemStage,
          stageName: `[${i}번] 9 이하 덧셈`,
          stageSubtitle: '한 자리 수 덧셈',
          stageColor: 'amber',
          type: 'addition',
          format: 'vertical',
          num1: a,
          num2: b,
          answer: a + b,
          displayStr: `${a} + ${b} =`,
          answerStr: String(a + b),
        });
      } else if (col === 1) {
        let a = getRandomInt(4, 9);
        let b = getRandomInt(1, a - 1);
        let key = `m_s_${a}_${b}`;
        for (let att = 0; att < 40 && seen.has(key); att++) {
          a = getRandomInt(4, 9);
          b = getRandomInt(1, a - 1);
          key = `m_s_${a}_${b}`;
        }
        seen.add(key);
        problems.push({
          id: i,
          stage: Math.min(5, Math.ceil(i / 2)) as ProblemStage,
          stageName: `[${i}번] 9 이하 뺄셈`,
          stageSubtitle: '한 자리 수 뺄셈',
          stageColor: 'amber',
          type: 'subtraction',
          format: 'vertical',
          num1: a,
          num2: b,
          answer: a - b,
          displayStr: `${a} − ${b} =`,
          answerStr: String(a - b),
        });
      } else {
        // 3열(3·6·9번): 빈칸(□) 가로셈 덧셈·뺄셈
        const isAddBlank = i !== 6;
        if (isAddBlank) {
          let a = getRandomInt(2, 6);
          let b = getRandomInt(1, 9 - a);
          let key = `m_ab_${a}_${b}`;
          for (let att = 0; att < 40 && seen.has(key); att++) {
            a = getRandomInt(2, 6);
            b = getRandomInt(1, 9 - a);
            key = `m_ab_${a}_${b}`;
          }
          seen.add(key);
          problems.push({
            id: i,
            stage: Math.min(5, Math.ceil(i / 2)) as ProblemStage,
            stageName: `[${i}번] 빈칸 덧셈`,
            stageSubtitle: '빈칸(□) 채우기',
            stageColor: 'amber',
            type: 'addition',
            format: 'horizontal',
            num1: a,
            num2: b,
            answer: b,
            displayStr: `${a} + [      ] = ${a + b}`,
            answerStr: String(b),
            largeInlineBlank: true,
          });
        } else {
          let a = getRandomInt(5, 9);
          let b = getRandomInt(1, a - 1);
          let key = `m_sb_${a}_${b}`;
          for (let att = 0; att < 40 && seen.has(key); att++) {
            a = getRandomInt(5, 9);
            b = getRandomInt(1, a - 1);
            key = `m_sb_${a}_${b}`;
          }
          seen.add(key);
          problems.push({
            id: i,
            stage: Math.min(5, Math.ceil(i / 2)) as ProblemStage,
            stageName: `[${i}번] 빈칸 뺄셈`,
            stageSubtitle: '빈칸(□) 채우기',
            stageColor: 'amber',
            type: 'subtraction',
            format: 'horizontal',
            num1: a,
            num2: b,
            answer: b,
            displayStr: `${a} − [      ] = ${a - b}`,
            answerStr: String(b),
            largeInlineBlank: true,
          });
        }
      }
    }
  }

  return problems;
}

// --------------------------------------------------------------------------
// 1-1 3단원 통합 빌더 진입점 (Problem[] 규격 반환)
// --------------------------------------------------------------------------
export function generateUnit_1_1_3_Problems(targetIdOrNumber: string | number): Problem[] {
  let levelId = 1;
  if (typeof targetIdOrNumber === 'number') {
    levelId = targetIdOrNumber;
  } else {
    const match = targetIdOrNumber.match(/step(\d+)/);
    if (match) {
      levelId = parseInt(match[1], 10);
    }
  }
  if (levelId < 1 || levelId > 11) levelId = 1;

  // 7~11단계: 3x3 그리드 9문항
  if (levelId >= 7) {
    return generateUnit3Comprehensive9(levelId);
  }

  // 1~6단계: 2x5 그리드 10문항 (표준 2-4-4 누적 구조)
  const problems: Problem[] = [];
  const maxLimit = levelId === 1 ? 5 : 9;
  const seenKeys = new Set<string>();

  // [1~2번] 선수 기초 수 감각 예열
  for (let i = 1; i <= 2; i++) {
    const raw = generateUnit3Slot1_2(i, maxLimit);
    seenKeys.add(raw.q);
    problems.push({
      id: i,
      stage: 1 as ProblemStage,
      stageName: '① 선수 기초',
      stageSubtitle: i === 1 ? '모으기 감각' : '1 큰 수 예열',
      stageColor: 'stone',
      type: 'wordProblem',
      format: 'horizontal',
      num1: i,
      num2: 1,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  }

  // [3~4번] 1단원 9까지의 수 누적 복습
  for (let i = 3; i <= 4; i++) {
    const raw = generateUnit3Slot3_4(i, maxLimit);
    seenKeys.add(raw.q);
    problems.push({
      id: i,
      stage: 2 as ProblemStage,
      stageName: '② 1단원 누적',
      stageSubtitle: i === 3 ? '1 작은 수 복습' : '두 수의 크기 비교',
      stageColor: 'sky',
      type: 'wordProblem',
      format: 'horizontal',
      num1: i,
      num2: 2,
      answer: typeof raw.ans === 'number' ? raw.ans : 0,
      displayStr: raw.q,
      answerStr: String(raw.ans),
    });
  }

  // [5~6번] 가르기·모으기 연결 누적 복습 (도식 단독형)
  for (let i = 5; i <= 6; i++) {
    let raw = generateUnit3Slot5_6(i, maxLimit);
    for (let att = 0; att < 20 && seenKeys.has(raw.dedupKey); att++) {
      raw = generateUnit3Slot5_6(i, maxLimit);
    }
    seenKeys.add(raw.dedupKey);
    problems.push({
      id: i,
      stage: 3 as ProblemStage,
      stageName: '③ 가르기·모으기 누적',
      stageSubtitle: i === 5 ? '가르기 감각' : '모으기 감각',
      stageColor: 'indigo',
      type: 'wordProblem',
      format: 'horizontal',
      num1: i,
      num2: 3,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: String(raw.ans),
      mathVisual: raw.mathVisual,
    });
  }

  // [7~10번] 3단원 당일 목표 연산 (1-1 교육과정 준수: 가로셈 및 도식형)
  const currentLevel = Unit_1_1_3_Data.levels.find(l => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '오늘의 덧셈과 뺄셈';
  for (let i = 7; i <= 10; i++) {
    let raw = generateUnit3TargetQuestion(levelId, i);
    for (let att = 0; att < 25 && seenKeys.has(raw.dedupKey || raw.q); att++) {
      raw = generateUnit3TargetQuestion(levelId, i);
    }
    seenKeys.add(raw.dedupKey || raw.q);
    const stageNo = (i <= 8 ? 4 : 5) as ProblemStage;

    problems.push({
      id: i,
      stage: stageNo,
      stageName: i <= 8 ? '④ 오늘 덧셈·뺄셈' : '⑤ 오늘 덧셈·뺄셈',
      stageSubtitle: currentTitle,
      stageColor: 'emerald',
      type: raw.type || 'wordProblem',
      format: 'horizontal',
      num1: raw.num1 ?? i,
      num2: raw.num2 ?? levelId,
      answer: typeof raw.ans === 'number' ? raw.ans : 0,
      displayStr: raw.q,
      answerStr: String(raw.ans),
      mathVisual: raw.mathVisual,
    });
  }

  return problems;
}
