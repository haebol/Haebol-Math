/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { formatScaledDecimal } from './unit4_5_2_DecimalMul';

/* ==========================================================================
   해볼누적연산 | 6학년 1학기 3단원 [소수의 나눗셈 — (소수)÷(자연수)] 독립 모듈 (12차시)
   - 모든 문항은 유한소수 몫 × 제수 역산으로 생성해 소수점 오차 0% 보장
   - 1~8차시 (기본 10문항, 2×5 그리드):
     * [1~2번] 선수학습: 자연수 나눗셈 예열
     * [3~4번] 선수학습: ÷10·÷100 소수점 이동 및 분수→소수 변환
     * [5~6번] 누적복습: 직전 단계 (소수)÷(자연수) 누적
     * [7~10번] 오늘목표: 3단원 (소수)÷(자연수) 세로셈
   - 특화 (9번 슬롯): unit_6_1_3_special (unitCatalog에서 종합 직전 자동 삽입)
   - 9~11차시 (종합 9문항, 3×3 그리드 — 3종):
     * [종합] 소수 한 자리 ÷ 자연수 (앞차시 기본·몫 1 미만·0 내려 계산·몫 중간 0 고루 포함)
     * [종합] 소수 두 자리 ÷ 자연수 (앞차시 기본·몫 1 미만·0 내려 계산·몫 중간 0 고루 포함)
     * [종합] 자연수 ÷ 자연수 (몫 1 이상/미만·소수 한~세 자리·몫 중간 0 고루 포함)
   ========================================================================== */

export const Unit_6_1_3_Data = {
  unitId: '6-1-3',
  unitTitle: '3. 소수의 나눗셈',
  levels: [
    { id: 1, title: '소수 한 자리 ÷ 자연수', isComp: false },
    { id: 2, title: '소수 한 자리 ÷ 자연수 (몫이 1 미만)', isComp: false },
    { id: 3, title: '소수 두 자리 ÷ 자연수', isComp: false },
    { id: 4, title: '소수 두 자리 ÷ 자연수 (몫이 1 미만)', isComp: false },
    { id: 5, title: '소수점 아래 0을 내려 계산하기', isComp: false },
    { id: 6, title: '몫의 중간에 0이 있는 소수 ÷ 자연수', isComp: false },
    { id: 7, title: '자연수 ÷ 자연수 (몫이 1 이상)', isComp: false },
    { id: 8, title: '자연수 ÷ 자연수 (몫이 1 미만)', isComp: false },
    { id: 9, title: '[종합] 소수 한 자리 ÷ 자연수', isComp: true },
    { id: 10, title: '[종합] 소수 두 자리 ÷ 자연수', isComp: true },
    { id: 11, title: '[종합] 자연수 ÷ 자연수', isComp: true },
  ],
};

export const UNIT_6_1_3_STEPS: TargetAnalysis[] = Unit_6_1_3_Data.levels.map((lvl) => ({
  id: `unit_6_1_3_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 6103,
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title,
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'exists',
  zeroInDividend: false,
  zeroInQuotient: lvl.id === 6,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription: '자연수 나눗셈(1~2번), ÷10·÷100 소수점 이동(3~4번), 직전 소수 나눗셈 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_6_1_3_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: true,
  },
}));

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

interface RawUnit613Question {
  q: string;
  ansStr: string;
  type: 'division' | 'multiplication';
  subtitle?: string;
  num1?: number;
  num2?: number;
  ansNum?: number;
}

function generateSlot1_2(slotNo: number): RawUnit613Question {
  if (slotNo === 1) {
    const d = randInt(2, 8);
    const q = randInt(12, 29);
    return {
      q: `${d * q} ÷ ${d} =`,
      ansStr: String(q),
      type: 'division',
      num1: d * q,
      num2: d,
      ansNum: q,
    };
  }
  const d = randInt(2, 6);
  const hundreds = randInt(1, 3);
  const ones = randInt(1, 4);
  const q = hundreds * 100 + ones;
  return {
    q: `${d * q} ÷ ${d} =`,
    ansStr: String(q),
    type: 'division',
    num1: d * q,
    num2: d,
    ansNum: q,
  };
}

function generateSlot3_4(slotNo: number): RawUnit613Question {
  if (slotNo === 3) {
    const div100 = Math.random() < 0.5;
    if (!div100) {
      let n = randInt(12, 89);
      if (n % 10 === 0) n += 3;
      return {
        q: `${n} ÷ 10 =`,
        ansStr: formatScaledDecimal(n, 1),
        type: 'division',
      };
    }
    let n = randInt(112, 489);
    if (n % 10 === 0) n += 4;
    return {
      q: `${n} ÷ 100 =`,
      ansStr: formatScaledDecimal(n, 2),
      type: 'division',
    };
  }
  const useHundredth = Math.random() < 0.55;
  if (!useHundredth) {
    let n = randInt(11, 79);
    if (n % 10 === 0) n += 3;
    return {
      q: `소수로 나타내기\n${n}/10 =`,
      ansStr: formatScaledDecimal(n, 1),
      type: 'division',
    };
  }
  const smallZero = Math.random() < 0.4;
  const n = smallZero
    ? randInt(2, 9)
    : (() => {
        let v = randInt(12, 95);
        if (v % 10 === 0) v += 4;
        return v;
      })();
  return {
    q: `소수로 나타내기\n${n}/100 =`,
    ansStr: formatScaledDecimal(n, 2),
    type: 'division',
  };
}

function generateSlot5_6(slotNo: number, levelId: number): RawUnit613Question {
  if (levelId <= 1) {
    return generateSlot3_4(slotNo === 5 ? 3 : 4);
  }
  if (levelId === 2) return generateTargetQuestion(1, 7);
  return generateTargetQuestion(slotNo === 5 ? levelId - 2 : levelId - 1, 7);
}

// ── 세부 유형 생성기 (기본 차시 + 종합 3종에서 고루 재사용) ──

function genDec1NoBorrow(): RawUnit613Question {
  for (let tries = 0; tries < 80; tries++) {
    const d = randInt(2, 4);
    const maxDigit = Math.floor(9 / d);
    const qW = randInt(1, maxDigit);
    const qT = randInt(1, maxDigit);
    const dividend = d * qW * 10 + d * qT;
    const q = qW * 10 + qT;
    return {
      q: `${formatScaledDecimal(dividend, 1)} ÷ ${d} =`,
      ansStr: formatScaledDecimal(q, 1),
      type: 'division',
      subtitle: '소수 한 자리 ÷ 자연수 (기본)',
    };
  }
  return { q: '4.8 ÷ 2 =', ansStr: '2.4', type: 'division', subtitle: '소수 한 자리 ÷ 자연수 (기본)' };
}

function genDec1Borrow(): RawUnit613Question {
  for (let tries = 0; tries < 80; tries++) {
    const d = randInt(2, 8);
    const q = randInt(11, 49);
    if (q % 10 === 0) continue;
    const dividend = d * q;
    if (dividend % 10 === 0) continue;
    const wholePart = Math.floor(dividend / 10);
    if (wholePart % d !== 0) {
      return {
        q: `${formatScaledDecimal(dividend, 1)} ÷ ${d} =`,
        ansStr: formatScaledDecimal(q, 1),
        type: 'division',
        subtitle: '소수 한 자리 ÷ 자연수',
      };
    }
  }
  return { q: '5.4 ÷ 3 =', ansStr: '1.8', type: 'division', subtitle: '소수 한 자리 ÷ 자연수' };
}

function genDec1Lt1(): RawUnit613Question {
  for (let tries = 0; tries < 80; tries++) {
    const d = randInt(2, 9);
    const q = randInt(2, 9);
    const dividend = d * q;
    if (dividend % 10 !== 0) {
      return {
        q: `${formatScaledDecimal(dividend, 1)} ÷ ${d} =`,
        ansStr: formatScaledDecimal(q, 1),
        type: 'division',
        subtitle: '소수 한 자리 ÷ 자연수 (몫이 1 미만)',
      };
    }
  }
  return { q: '1.8 ÷ 3 =', ansStr: '0.6', type: 'division', subtitle: '소수 한 자리 ÷ 자연수 (몫이 1 미만)' };
}

function genDec1Trail0(): RawUnit613Question {
  for (let tries = 0; tries < 80; tries++) {
    const d = pick([2, 4, 5]);
    if (d === 2) {
      const q = randInt(11, 45) * 10 + 5;
      if (Math.floor((q % 100) / 10) === 0) continue;
      const divScale1 = (q * 2) / 10;
      if (divScale1 % 10 !== 0) {
        return {
          q: `${formatScaledDecimal(divScale1, 1)} ÷ 2 =`,
          ansStr: formatScaledDecimal(q, 2),
          type: 'division',
          subtitle: '소수점 아래 0을 내려 계산하기',
        };
      }
    } else if (d === 4) {
      const q = randInt(6, 35) * 10 + 5;
      if (Math.floor((q % 100) / 10) === 0) continue;
      const divScale1 = (q * 4) / 10;
      if (divScale1 % 10 !== 0) {
        return {
          q: `${formatScaledDecimal(divScale1, 1)} ÷ 4 =`,
          ansStr: formatScaledDecimal(q, 2),
          type: 'division',
          subtitle: '소수점 아래 0을 내려 계산하기',
        };
      }
    } else {
      const last = pick([2, 4, 6, 8]);
      const q = randInt(11, 35) * 10 + last;
      if (Math.floor((q % 100) / 10) === 0) continue;
      const divScale1 = (q * 5) / 10;
      if (divScale1 % 10 !== 0) {
        return {
          q: `${formatScaledDecimal(divScale1, 1)} ÷ 5 =`,
          ansStr: formatScaledDecimal(q, 2),
          type: 'division',
          subtitle: '소수점 아래 0을 내려 계산하기',
        };
      }
    }
  }
  return { q: '3.5 ÷ 2 =', ansStr: '1.75', type: 'division', subtitle: '소수점 아래 0을 내려 계산하기' };
}

function genDec1Mid0(): RawUnit613Question {
  const pool: readonly [string, number, string][] = [
    ['2.1', 2, '1.05'], ['4.1', 2, '2.05'], ['6.1', 2, '3.05'], ['8.1', 2, '4.05'],
    ['4.2', 4, '1.05'], ['8.2', 4, '2.05'], ['12.2', 4, '3.05'], ['16.2', 4, '4.05'],
    ['5.1', 5, '1.02'], ['5.2', 5, '1.04'], ['5.3', 5, '1.06'], ['5.4', 5, '1.08'],
    ['10.1', 5, '2.02'], ['10.2', 5, '2.04'], ['10.3', 5, '2.06'], ['10.4', 5, '2.08'],
    ['15.2', 5, '3.04'], ['15.4', 5, '3.08'],
  ];
  const [divStr, d, ans] = pick(pool);
  return {
    q: `${divStr} ÷ ${d} =`,
    ansStr: ans,
    type: 'division',
    subtitle: '몫의 중간에 0이 있는 소수 ÷ 자연수',
  };
}

function genDec2NoBorrow(): RawUnit613Question {
  for (let tries = 0; tries < 80; tries++) {
    const d = randInt(2, 4);
    const maxDigit = Math.floor(9 / d);
    const qW = randInt(1, maxDigit);
    const qT = randInt(1, maxDigit);
    const qH = randInt(1, maxDigit);
    const dividend = d * qW * 100 + d * qT * 10 + d * qH;
    const q = qW * 100 + qT * 10 + qH;
    return {
      q: `${formatScaledDecimal(dividend, 2)} ÷ ${d} =`,
      ansStr: formatScaledDecimal(q, 2),
      type: 'division',
      subtitle: '소수 두 자리 ÷ 자연수 (기본)',
    };
  }
  return { q: '6.93 ÷ 3 =', ansStr: '2.31', type: 'division', subtitle: '소수 두 자리 ÷ 자연수 (기본)' };
}

function genDec2Borrow(): RawUnit613Question {
  for (let tries = 0; tries < 80; tries++) {
    const d = randInt(2, 7);
    const q = randInt(112, 389);
    if (q % 10 === 0 || Math.floor((q % 100) / 10) === 0) continue;
    const dividend = d * q;
    if (dividend % 10 === 0) continue;
    const dW = Math.floor(dividend / 100);
    const dT = Math.floor((dividend % 100) / 10);
    if (dW % d !== 0 || dT % d !== 0) {
      return {
        q: `${formatScaledDecimal(dividend, 2)} ÷ ${d} =`,
        ansStr: formatScaledDecimal(q, 2),
        type: 'division',
        subtitle: '소수 두 자리 ÷ 자연수',
      };
    }
  }
  return { q: '7.56 ÷ 6 =', ansStr: '1.26', type: 'division', subtitle: '소수 두 자리 ÷ 자연수' };
}

function genDec2Lt1(): RawUnit613Question {
  for (let tries = 0; tries < 80; tries++) {
    const d = randInt(2, 9);
    const q = randInt(12, 89);
    const dividend = d * q;
    if (q % 10 !== 0 && dividend % 10 !== 0) {
      return {
        q: `${formatScaledDecimal(dividend, 2)} ÷ ${d} =`,
        ansStr: formatScaledDecimal(q, 2),
        type: 'division',
        subtitle: '소수 두 자리 ÷ 자연수 (몫이 1 미만)',
      };
    }
  }
  return { q: '2.52 ÷ 4 =', ansStr: '0.63', type: 'division', subtitle: '소수 두 자리 ÷ 자연수 (몫이 1 미만)' };
}

function genDec2Mid0(allowZeroWhole: boolean): RawUnit613Question {
  for (let tries = 0; tries < 80; tries++) {
    const d = randInt(2, 7);
    const whole = allowZeroWhole ? 0 : randInt(1, 4);
    const hund = randInt(2, 9);
    const q = whole * 100 + hund;
    const dividend = q * d;
    if (dividend % 10 !== 0) {
      return {
        q: `${formatScaledDecimal(dividend, 2)} ÷ ${d} =`,
        ansStr: formatScaledDecimal(q, 2),
        type: 'division',
        subtitle: '몫의 중간에 0이 있는 소수 ÷ 자연수',
      };
    }
  }
  return { q: '6.12 ÷ 3 =', ansStr: '2.04', type: 'division', subtitle: '몫의 중간에 0이 있는 소수 ÷ 자연수' };
}

function genDec2Trail0(): RawUnit613Question {
  const pool: readonly [string, number, string][] = [
    ['3.25', 2, '1.625'], ['1.35', 2, '0.675'], ['5.43', 2, '2.715'],
    ['7.15', 2, '3.575'], ['4.27', 2, '2.135'], ['2.65', 2, '1.325'],
    ['2.46', 4, '0.615'], ['4.14', 4, '1.035'], ['5.14', 4, '1.285'],
    ['6.18', 4, '1.545'], ['3.26', 4, '0.815'], ['7.34', 4, '1.835'],
    ['1.26', 5, '0.252'], ['3.42', 5, '0.684'], ['6.14', 5, '1.228'],
    ['7.32', 5, '1.464'], ['8.24', 5, '1.648'],
  ];
  const [divStr, d, ans] = pick(pool);
  return {
    q: `${divStr} ÷ ${d} =`,
    ansStr: ans,
    type: 'division',
    subtitle: '소수점 아래 0을 내려 계산하기',
  };
}

function genNatGt1(preferDec2?: boolean): RawUnit613Question {
  const dec1Pool: readonly [number, number, string][] = [
    [3, 2, '1.5'], [5, 2, '2.5'], [7, 2, '3.5'], [9, 2, '4.5'], [11, 2, '5.5'],
    [6, 5, '1.2'], [7, 5, '1.4'], [8, 5, '1.6'], [9, 5, '1.8'], [12, 5, '2.4'],
    [13, 5, '2.6'], [14, 4, '3.5'],
  ];
  const dec2Pool: readonly [number, number, string][] = [
    [5, 4, '1.25'], [7, 4, '1.75'], [9, 4, '2.25'], [11, 4, '2.75'],
    [13, 4, '3.25'], [15, 4, '3.75'], [9, 8, '1.125'], [11, 8, '1.375'], [13, 8, '1.625'],
  ];
  const pool =
    preferDec2 === true ? dec2Pool : preferDec2 === false ? dec1Pool : [...dec1Pool, ...dec2Pool];
  const [n, d, ans] = pick(pool);
  return {
    q: `몫을 소수로 나타내기\n${n} ÷ ${d} =`,
    ansStr: ans,
    type: 'division',
    subtitle: '자연수 ÷ 자연수 (몫이 1 이상)',
  };
}

function genNatLt1(preferDec2?: boolean): RawUnit613Question {
  const dec1Pool: readonly [number, number, string][] = [
    [1, 2, '0.5'], [1, 5, '0.2'], [2, 5, '0.4'], [3, 5, '0.6'],
    [4, 5, '0.8'], [3, 6, '0.5'], [3, 10, '0.3'], [7, 10, '0.7'],
  ];
  const dec2Pool: readonly [number, number, string][] = [
    [1, 4, '0.25'], [3, 4, '0.75'], [1, 8, '0.125'], [3, 8, '0.375'],
    [5, 8, '0.625'], [7, 8, '0.875'], [2, 8, '0.25'], [6, 8, '0.75'],
  ];
  const pool =
    preferDec2 === true ? dec2Pool : preferDec2 === false ? dec1Pool : [...dec1Pool, ...dec2Pool];
  const [n, d, ans] = pick(pool);
  return {
    q: `몫을 소수로 나타내기\n${n} ÷ ${d} =`,
    ansStr: ans,
    type: 'division',
    subtitle: '자연수 ÷ 자연수 (몫이 1 미만)',
  };
}

function genNatMid0(): RawUnit613Question {
  const pool: readonly [number, number, string][] = [
    [21, 20, '1.05'], [41, 20, '2.05'], [61, 20, '3.05'],
    [26, 25, '1.04'], [27, 25, '1.08'],
    [51, 50, '1.02'], [52, 50, '1.04'], [53, 50, '1.06'], [54, 50, '1.08'],
  ];
  const [n, d, ans] = pick(pool);
  return {
    q: `몫을 소수로 나타내기\n${n} ÷ ${d} =`,
    ansStr: ans,
    type: 'division',
    subtitle: '자연수 ÷ 자연수 (몫의 중간에 0)',
  };
}

function generateTargetQuestion(levelId: number, qIndex: number): RawUnit613Question {
  switch (levelId) {
    // 1차시: 소수 한 자리 ÷ 자연수 (7번 각 자리 나누기 → 8~10번 세로셈)
    case 1:
      return qIndex === 7 ? genDec1NoBorrow() : genDec1Borrow();

    // 2차시: 소수 한 자리 ÷ 자연수 (몫이 1 미만)
    case 2:
      return genDec1Lt1();

    // 3차시: 소수 두 자리 ÷ 자연수 (7번 각 자리 나누기 → 8~10번 세로셈)
    case 3:
      return qIndex === 7 ? genDec2NoBorrow() : genDec2Borrow();

    // 4차시: 소수 두 자리 ÷ 자연수 (몫이 1 미만)
    case 4:
      return genDec2Lt1();

    // 5차시: 소수점 아래 0을 내려 계산하기
    case 5:
      return qIndex === 10 ? genDec2Trail0() : genDec1Trail0();

    // 6차시: 몫의 중간에 0이 있는 소수 ÷ 자연수
    case 6:
      if (qIndex === 9) return genDec1Mid0();
      return genDec2Mid0(qIndex === 10);

    // 7차시: 자연수 ÷ 자연수 (몫이 1 이상)
    case 7:
      return genNatGt1(qIndex >= 9 ? true : qIndex === 7 ? false : undefined);

    // 8차시: 자연수 ÷ 자연수 (몫이 1 미만)
    case 8:
      return genNatLt1(qIndex >= 9 ? true : qIndex === 7 ? false : undefined);

    default:
      return { q: '4.8 ÷ 4 =', ansStr: '1.2', type: 'division' };
  }
}

function buildDecimalDivVertical(
  expr: string,
  ansStr: string
): { op: '÷'; topStr: string; bottomStr: string; ansStr: string } | undefined {
  const lines = expr
    .trim()
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean);
  const eqLine = lines[lines.length - 1] || '';
  const m = eqLine.match(/^([\d.]+)\s*÷\s*([\d.]+)\s*=?$/);
  if (!m) return undefined;
  return {
    op: '÷',
    topStr: m[1],
    bottomStr: m[2],
    ansStr,
  };
}

function generateComprehensive9(levelId: number): Problem[] {
  const problems: Problem[] = [];
  let generators: Array<() => RawUnit613Question> = [];
  let stageTitle = '';

  if (levelId === 9) {
    // [종합] 소수 한 자리 ÷ 자연수 — 기본(내림X/O), 몫 1 미만, 0 내려 계산, 몫 중간 0 고루 배치
    stageTitle = '소수 한 자리 ÷ 자연수';
    generators = [
      () => genDec1Mid0(),
      () => genDec1NoBorrow(),
      () => genDec1Borrow(),
      () => genDec1Lt1(),
      () => genDec1Trail0(),
      () => genDec1Borrow(),
      () => genDec1Lt1(),
      () => genDec1Trail0(),
      () => genDec1Mid0(),
    ];
  } else if (levelId === 10) {
    // [종합] 소수 두 자리 ÷ 자연수 — 기본(내림X/O), 몫 1 미만, 몫 중간 0, 0 내려 계산 고루 배치
    stageTitle = '소수 두 자리 ÷ 자연수';
    generators = [
      () => genDec2Mid0(false),
      () => genDec2NoBorrow(),
      () => genDec2Borrow(),
      () => genDec2Lt1(),
      () => genDec2Trail0(),
      () => genDec2Borrow(),
      () => genDec2Lt1(),
      () => genDec2Mid0(true),
      () => genDec2Trail0(),
    ];
  } else {
    // [종합] 자연수 ÷ 자연수 — 몫 1 이상/미만(소수 한·두·세 자리) 및 몫 중간 0 고루 배치
    stageTitle = '자연수 ÷ 자연수';
    generators = [
      () => genNatMid0(),
      () => genNatGt1(false),
      () => genNatGt1(true),
      () => genNatLt1(false),
      () => genNatLt1(true),
      () => genNatGt1(false),
      () => genNatGt1(true),
      () => genNatLt1(false),
      () => genNatLt1(true),
    ];
  }

  const seen = new Set<string>();
  generators.forEach((genFn, idx) => {
    const no = idx + 1;
    let raw = genFn();
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = genFn();
    }
    seen.add(raw.q);

    const hasNewline = raw.q.includes('\n');
    const decimalMath = buildDecimalDivVertical(raw.q, raw.ansStr);
    problems.push({
      id: no,
      stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
      stageName: `[${no}번] ${stageTitle}`,
      stageSubtitle: raw.subtitle || stageTitle,
      stageColor: 'amber',
      type: 'division',
      format: decimalMath ? 'vertical' : 'horizontal',
      decimalMath,
      horizontalExpr: hasNewline ? undefined : raw.q,
      displayStr: raw.q,
      questionText: hasNewline ? raw.q : undefined,
      answerStr: raw.ansStr,
    });
  });

  return problems;
}

export function generateUnit_6_1_3_Problems(targetIdOrNumber: string | number): Problem[] {
  let levelId = 1;
  if (typeof targetIdOrNumber === 'number') {
    levelId = targetIdOrNumber;
  } else {
    const match = targetIdOrNumber.match(/step(\d+)/);
    if (match) levelId = parseInt(match[1], 10);
  }
  if (levelId < 1 || levelId > 11) levelId = 1;

  if (levelId >= 9) return generateComprehensive9(levelId);

  const problems: Problem[] = [];
  const seen = new Set<string>();

  for (let i = 1; i <= 2; i++) {
    let raw = generateSlot1_2(i);
    for (let attempt = 0; attempt < 25 && seen.has(raw.q); attempt++) {
      raw = generateSlot1_2(i);
    }
    seen.add(raw.q);
    problems.push({
      id: i,
      stage: 1 as ProblemStage,
      stageName: '① 선수 기초',
      stageSubtitle: '자연수 나눗셈 예열',
      stageColor: 'stone',
      type: 'division',
      format: 'horizontal',
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ansNum,
      displayStr: raw.q,
      answerStr: raw.ansStr,
    });
  }

  for (let i = 3; i <= 4; i++) {
    let raw = generateSlot3_4(i);
    for (let attempt = 0; attempt < 25 && seen.has(raw.q); attempt++) {
      raw = generateSlot3_4(i);
    }
    seen.add(raw.q);
    const hasNewline34 = raw.q.includes('\n');
    problems.push({
      id: i,
      stage: 2 as ProblemStage,
      stageName: '② 소수점 이동',
      stageSubtitle: i === 3 ? '÷10 · ÷100 소수점 이동' : '분수 → 소수 변환',
      stageColor: 'sky',
      type: 'division',
      format: 'horizontal',
      horizontalExpr: hasNewline34 ? undefined : raw.q,
      displayStr: raw.q,
      questionText: hasNewline34 ? raw.q : undefined,
      answerStr: raw.ansStr,
    });
  }

  for (let i = 5; i <= 6; i++) {
    let raw = generateSlot5_6(i, levelId);
    for (let attempt = 0; attempt < 25 && seen.has(raw.q); attempt++) {
      raw = generateSlot5_6(i, levelId);
    }
    seen.add(raw.q);
    const hasNewline56 = raw.q.includes('\n');
    problems.push({
      id: i,
      stage: 3 as ProblemStage,
      stageName: '③ 누적 복습',
      stageSubtitle: levelId <= 1 ? '소수점 이동·변환 복습' : '직전 소수 나눗셈 누적',
      stageColor: 'indigo',
      type: raw.type,
      format: 'horizontal',
      horizontalExpr: hasNewline56 ? undefined : raw.q,
      displayStr: raw.q,
      questionText: hasNewline56 ? raw.q : undefined,
      answerStr: raw.ansStr,
    });
  }

  const currentLevel = Unit_6_1_3_Data.levels.find(l => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '소수의 나눗셈';

  for (let i = 7; i <= 10; i++) {
    let raw = generateTargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateTargetQuestion(levelId, i);
    }
    seen.add(raw.q);
    const hasNewline = raw.q.includes('\n');
    const decimalMath = buildDecimalDivVertical(raw.q, raw.ansStr);
    problems.push({
      id: i,
      stage: (i <= 8 ? 4 : 5) as ProblemStage,
      stageName: i <= 8 ? '④ 오늘 소수 나눗셈' : '⑤ 오늘 소수 나눗셈',
      stageSubtitle: currentTitle,
      stageColor: 'emerald',
      type: 'division',
      format: decimalMath ? 'vertical' : 'horizontal',
      decimalMath,
      horizontalExpr: hasNewline ? undefined : raw.q,
      displayStr: raw.q,
      questionText: hasNewline ? raw.q : undefined,
      answerStr: raw.ansStr,
    });
  }

  return problems;
}
