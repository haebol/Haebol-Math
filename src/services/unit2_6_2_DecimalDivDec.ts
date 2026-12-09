/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { formatScaledDecimal } from './unit4_5_2_DecimalMul';

/* ==========================================================================
   해볼누적연산 | 6학년 2학기 2단원 [소수의 나눗셈 — (소수)÷(소수)] 독립 모듈 (14차시 핀셋 개편)
   - 정수 역산으로 정확한 유한소수 몫 보장 (반올림 단계는 경계 .x5 / .xx5 제외)
   - 1~10차시 (기본 10문항, 2×5 그리드):
     * [1~2번] 선수학습: 자연수 나눗셈 예열
     * [3~4번] 선수학습: 6-1 (소수)÷(자연수) 예열
     * [5~6번] 누적복습: 직전 단계 (소수)÷(소수) 누적
     * [7~10번] 오늘목표: 2단원 (소수)÷(소수)
   - 특화 (11번 슬롯): unit_6_2_2_special (unitCatalog에서 종합 직전 자동 삽입)
   - 11~13차시 (종합 9문항, 3×3 그리드 — 3종):
     * [종합] 소수 ÷ 소수
     * [종합] 자연수 ÷ 소수
     * [종합] 소수의 나눗셈 반올림·남는 양
   ========================================================================== */

export const Unit_6_2_2_Data = {
  unitId: '6-2-2',
  unitTitle: '2. 소수의 나눗셈',
  levels: [
    { id: 1, title: '소수 한 자리÷소수 한 자리', isComp: false },
    { id: 2, title: '소수 두 자리÷소수 두 자리', isComp: false },
    { id: 3, title: '소수 두 자리÷소수 한 자리', isComp: false },
    { id: 4, title: '소수 한 자리÷소수 두 자리', isComp: false },
    { id: 5, title: '자연수÷소수 한 자리', isComp: false },
    { id: 6, title: '자연수÷소수 두 자리', isComp: false },
    { id: 7, title: '소수÷소수 · 몫 소수 (심화)', isComp: false },
    { id: 8, title: '소수÷소수 · 몫 반올림 (첫째 자리)', isComp: false },
    { id: 9, title: '소수÷소수 · 몫 반올림 (둘째 자리)', isComp: false },
    { id: 10, title: '소수÷소수 · 남는 양 구하기', isComp: false },
    { id: 11, title: '[종합] 소수 ÷ 소수', isComp: true },
    { id: 12, title: '[종합] 자연수 ÷ 소수', isComp: true },
    { id: 13, title: '[종합] 소수의 나눗셈 반올림·남는 양', isComp: true },
  ],
};

export const UNIT_6_2_2_STEPS: TargetAnalysis[] = Unit_6_2_2_Data.levels.map((lvl) => ({
  id: `unit_6_2_2_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 6202,
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title,
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: lvl.id === 10 ? 'any' : 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription: '자연수 나눗셈(1~2번), 6-1 (소수)÷(자연수)(3~4번), 직전 (소수)÷(소수) 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit_6_2_2_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: false,
  },
}));

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

interface RawUnit622Question {
  q: string;
  ansStr: string;
  num1?: number;
  num2?: number;
  ansNum?: number;
  forceHorizontal?: boolean;
  answerTemplate?: Problem['answerTemplate'];
}

function generateSlot1_2(slotNo: number): RawUnit622Question {
  if (slotNo === 1) {
    const d = randInt(4, 9);
    const q = randInt(12, 29);
    return {
      q: `${d * q} ÷ ${d} =`,
      ansStr: String(q),
      num1: d * q,
      num2: d,
      ansNum: q,
    };
  }
  const d = randInt(12, 19);
  const q = randInt(3, 9);
  return {
    q: `${d * q} ÷ ${d} =`,
    ansStr: String(q),
    num1: d * q,
    num2: d,
    ansNum: q,
  };
}

function generateSlot3_4(slotNo: number): RawUnit622Question {
  if (slotNo === 3) {
    for (let tries = 0; tries < 40; tries++) {
      const d = randInt(2, 7);
      const q = randInt(11, 35);
      if (q % 10 !== 0 && (d * q) % 10 !== 0) {
        return {
          q: `${formatScaledDecimal(d * q, 1)} ÷ ${d} =`,
          ansStr: formatScaledDecimal(q, 1),
        };
      }
    }
    return { q: '4.8 ÷ 4 =', ansStr: '1.2' };
  }
  for (let tries = 0; tries < 40; tries++) {
    const d = randInt(2, 6);
    const q = randInt(112, 245);
    if (q % 10 !== 0 && (d * q) % 10 !== 0) {
      return {
        q: `${formatScaledDecimal(d * q, 2)} ÷ ${d} =`,
        ansStr: formatScaledDecimal(q, 2),
      };
    }
  }
  return { q: '6.48 ÷ 3 =', ansStr: '2.16' };
}

function generateSlot5_6(slotNo: number, levelId: number): RawUnit622Question {
  if (levelId <= 1) return generateSlot3_4(slotNo === 5 ? 3 : 4);
  if (levelId === 2) return generateTargetQuestion(1, 7);
  return generateTargetQuestion(slotNo === 5 ? levelId - 2 : levelId - 1, 7);
}

function generateRemainderDecimalDiv(asWordProblem: boolean): RawUnit622Question {
  const unit10 = pick([12, 13, 14, 15, 16, 18, 21, 24, 25]);
  const q = randInt(3, 8);
  let rem10 = randInt(2, unit10 - 2);
  if (rem10 % 10 === 0) rem10 = Math.max(1, rem10 - 1);
  const total10 = q * unit10 + rem10;
  const totalStr = formatScaledDecimal(total10, 1);
  const unitStr = formatScaledDecimal(unit10, 1);
  const remStr = formatScaledDecimal(rem10, 1);

  if (asWordProblem) {
    const scenarios: readonly [string, string, string, string][] = [
      [`끈 ${totalStr} m를 ${unitStr} m씩 자르면 몇 도막이고 몇 m 남나요?`, `${q}도막, ${remStr} m`, '도막,', 'm'],
      [`주스 ${totalStr} L를 한 병에 ${unitStr} L씩 담으면 몇 병이고 몇 L 남나요?`, `${q}병, ${remStr} L`, '병,', 'L'],
      [`밀가루 ${totalStr} kg을 한 봉지에 ${unitStr} kg씩 나누면 몇 봉지이고 몇 kg 남나요?`, `${q}봉지, ${remStr} kg`, '봉지,', 'kg'],
    ];
    const [qText, ans, unit1, unit2] = pick(scenarios);
    return {
      q: qText,
      ansStr: ans,
      forceHorizontal: true,
      answerTemplate: {
        prefix: '',
        slots: [
          { prefix: '몫:', answer: String(q), unit: unit1 },
          { prefix: '나머지:', answer: remStr, unit: unit2 },
        ],
      },
    };
  }
  return {
    q: `몫을 자연수까지 구하고 남는 양 구하기\n${totalStr} ÷ ${unitStr}`,
    ansStr: `몫 ${q}, 나머지 ${remStr}`,
    forceHorizontal: true,
    answerTemplate: {
      prefix: '',
      slots: [
        { prefix: '몫:', answer: String(q), unit: ',' },
        { prefix: '나머지:', answer: remStr, unit: '' },
      ],
    },
  };
}

function generateTargetQuestion(levelId: number, qIndex: number): RawUnit622Question {
  switch (levelId) {
    // 1차시: 소수 한 자리÷소수 한 자리 (같은 자릿수 1칸 이동, 몫 자연수)
    case 1: {
      for (let tries = 0; tries < 60; tries++) {
        const d = randInt(2, 18);
        const q = randInt(3, 14);
        const dividend = d * q;
        if (d % 10 !== 0 && dividend % 10 !== 0) {
          return {
            q: `${formatScaledDecimal(dividend, 1)} ÷ ${formatScaledDecimal(d, 1)} =`,
            ansStr: String(q),
          };
        }
      }
      return { q: '4.8 ÷ 0.6 =', ansStr: '8' };
    }

    // 2차시: 소수 두 자리÷소수 두 자리 (같은 자릿수 2칸 이동, 몫 자연수)
    case 2: {
      for (let tries = 0; tries < 60; tries++) {
        const d = randInt(12, 48);
        const q = randInt(3, 15);
        const dividend = d * q;
        if (d % 10 !== 0 && dividend % 10 !== 0) {
          return {
            q: `${formatScaledDecimal(dividend, 2)} ÷ ${formatScaledDecimal(d, 2)} =`,
            ansStr: String(q),
          };
        }
      }
      return { q: '1.44 ÷ 0.12 =', ansStr: '12' };
    }

    // 3차시: 소수 두 자리÷소수 한 자리 (1칸 이동 → 몫 소수 한 자리)
    case 3: {
      for (let tries = 0; tries < 60; tries++) {
        const d1 = randInt(3, 19);
        const q1 = randInt(11, 58);
        const dividend2 = d1 * q1;
        if (d1 % 10 !== 0 && q1 % 10 !== 0 && dividend2 % 10 !== 0) {
          return {
            q: `${formatScaledDecimal(dividend2, 2)} ÷ ${formatScaledDecimal(d1, 1)} =`,
            ansStr: formatScaledDecimal(q1, 1),
          };
        }
      }
      return { q: '6.24 ÷ 1.2 =', ansStr: '5.2' };
    }

    // 4차시: 소수 한 자리÷소수 두 자리 (0 채워 2칸 이동 → 몫 자연수)
    case 4: {
      const pool: readonly [number, number, number][] = [
        [45, 15, 30], [36, 12, 30], [64, 16, 40], [72, 18, 40],
        [75, 25, 30], [48, 12, 40], [84, 14, 60], [56, 14, 40],
        [96, 24, 40], [63, 21, 30], [54, 18, 30], [42, 14, 30],
        [63, 42, 15], [75, 15, 50], [84, 24, 35], [52, 13, 40],
        [91, 26, 35], [68, 17, 40],
      ];
      const [a1, b2, q] = pick(pool);
      return {
        q: `${formatScaledDecimal(a1, 1)} ÷ ${formatScaledDecimal(b2, 2)} =`,
        ansStr: String(q),
      };
    }

    // 5차시: 자연수÷소수 한 자리 (0 하나 붙이기)
    case 5: {
      const pool: readonly [number, string, string][] = [
        [6, '0.4', '15'], [9, '1.5', '6'], [8, '0.5', '16'], [12, '0.8', '15'],
        [15, '1.2', '12.5'], [6, '1.2', '5'], [18, '1.5', '12'], [10, '0.4', '25'],
        [14, '0.7', '20'], [15, '0.6', '25'], [21, '1.4', '15'], [12, '1.5', '8'],
        [16, '0.8', '20'], [9, '0.6', '15'], [27, '1.8', '15'], [18, '2.4', '7.5'],
      ];
      const [nat, divStr, ans] = pick(pool);
      return {
        q: `${nat} ÷ ${divStr} =`,
        ansStr: ans,
      };
    }

    // 6차시: 자연수÷소수 두 자리 (0 두 개 붙이기)
    case 6: {
      const pool: readonly [number, string, string][] = [
        [7, '0.25', '28'], [9, '0.75', '12'], [14, '0.35', '40'], [6, '0.15', '40'],
        [9, '0.18', '50'], [12, '0.48', '25'], [5, '0.25', '20'], [11, '0.22', '50'],
        [15, '0.75', '20'], [8, '0.16', '50'], [18, '0.45', '40'], [12, '0.24', '50'],
        [13, '0.52', '25'], [14, '0.28', '50'], [15, '0.12', '125'], [21, '0.42', '50'],
      ];
      const [nat, divStr, ans] = pick(pool);
      return {
        q: `${nat} ÷ ${divStr} =`,
        ansStr: ans,
      };
    }

    // 7차시: 소수÷소수 · 몫 소수 (심화: 몫 1 미만 · 0 내려쓰기 소수 몫)
    case 7: {
      const pool: readonly [string, string, string][] = [
        ['1.8', '2.4', '0.75'], ['3.15', '4.5', '0.7'], ['2.7', '1.8', '1.5'],
        ['1.26', '1.8', '0.7'], ['2.04', '2.4', '0.85'], ['1.56', '2.4', '0.65'],
        ['2.25', '1.5', '1.5'], ['1.92', '2.4', '0.8'], ['1.44', '1.6', '0.9'],
        ['2.34', '3.6', '0.65'], ['2.73', '4.2', '0.65'], ['1.75', '2.5', '0.7'],
        ['1.35', '1.8', '0.75'], ['2.66', '3.8', '0.7'], ['1.08', '1.2', '0.9'],
        ['3.42', '4.5', '0.76'],
      ];
      const [aStr, bStr, ans] = pick(pool);
      return {
        q: `${aStr} ÷ ${bStr} =`,
        ansStr: ans,
      };
    }

    // 8차시: 소수÷소수 · 몫 반올림 (첫째 자리)
    case 8: {
      for (let tries = 0; tries < 80; tries++) {
        const d = pick([3, 6, 7, 9, 11, 13, 14, 17]);
        const a = randInt(13, 68);
        if (a % 10 === 0 || d % 10 === 0 || a % d === 0) continue;
        const val = a / d;
        const hundredthsDigit = Math.floor(val * 100) % 10;
        if (hundredthsDigit === 5) continue;
        return {
          q: `소수 첫째 자리까지 반올림\n${formatScaledDecimal(a, 1)} ÷ ${formatScaledDecimal(d, 1)} =`,
          ansStr: val.toFixed(1),
        };
      }
      return {
        q: `소수 첫째 자리까지 반올림\n3.4 ÷ 0.7 =`,
        ansStr: '4.9',
      };
    }

    // 9차시: 소수÷소수 · 몫 반올림 (둘째 자리)
    case 9: {
      for (let tries = 0; tries < 80; tries++) {
        const d = pick([3, 6, 7, 9, 11, 13, 14, 17]);
        const a = randInt(13, 68);
        if (a % 10 === 0 || d % 10 === 0 || a % d === 0) continue;
        const val = a / d;
        const thousandthsDigit = Math.floor(val * 1000) % 10;
        if (thousandthsDigit === 5) continue;
        return {
          q: `소수 둘째 자리까지 반올림\n${formatScaledDecimal(a, 1)} ÷ ${formatScaledDecimal(d, 1)} =`,
          ansStr: val.toFixed(2),
        };
      }
      return {
        q: `소수 둘째 자리까지 반올림\n4.3 ÷ 0.7 =`,
        ansStr: '6.14',
      };
    }

    // 10차시: 소수÷소수 · 남는 양 구하기 (원래 소수점 위치)
    case 10: {
      const asWord = qIndex === 9 || qIndex === 10;
      return generateRemainderDecimalDiv(asWord);
    }

    default:
      return { q: '4.8 ÷ 0.6 =', ansStr: '8' };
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
  const seen = new Set<string>();

  let subPool: number[] = [];
  let stageTitle = '';

  if (levelId === 11) {
    stageTitle = '소수 ÷ 소수';
    // 1~2열(1,2,4,5,7,8번): 자릿수가 같은 소수÷소수(1열 한 자리, 2열 두 자리) / 3열(3,6,9번): 자릿수가 다른 소수÷소수
    subPool = [1, 2, 3, 1, 2, 4, 1, 2, 3];
  } else if (levelId === 12) {
    stageTitle = '자연수 ÷ 소수';
    // 1~2열(1,2,4,5,7,8번): 자연수÷소수 한 자리 / 3열(3,6,9번): 자연수÷소수 두 자리
    subPool = [5, 5, 6, 5, 5, 6, 5, 5, 6];
  } else {
    stageTitle = '소수의 나눗셈 반올림·남는 양';
    // 1~2열(1,2,4,5,7,8번): 몫 반올림(1열 첫째 자리, 2열 둘째 자리) / 3열(3,6,9번): 남는 양 구하기
    subPool = [8, 9, 10, 8, 9, 10, 8, 9, 10];
  }

  subPool.forEach((lvl, idx) => {
    const no = idx + 1;
    // 남는 양(10차시)은 3열(3·6·9번)에서 몫과 남는 양 계산형으로 깔끔하게 통일
    const qIdx = lvl === 10 ? 7 : ((no - 1) % 4) + 7;
    let raw = generateTargetQuestion(lvl, qIdx);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateTargetQuestion(lvl, qIdx);
    }
    seen.add(raw.q);

    const hasNewline = raw.q.includes('\n');
    const decimalMath = raw.forceHorizontal ? undefined : buildDecimalDivVertical(raw.q, raw.ansStr);
    problems.push({
      id: no,
      stage: Math.min(5, Math.ceil(no / 2)) as ProblemStage,
      stageName: `[${no}번] ${stageTitle}`,
      stageSubtitle: Unit_6_2_2_Data.levels.find(l => l.id === lvl)?.title || '2단원 종합',
      stageColor: 'amber',
      type: 'division',
      format: decimalMath ? 'vertical' : 'horizontal',
      decimalMath,
      horizontalExpr: hasNewline || raw.forceHorizontal ? undefined : raw.q,
      displayStr: raw.q,
      questionText: hasNewline || raw.forceHorizontal ? raw.q : undefined,
      answerStr: raw.ansStr,
      answerTemplate: raw.answerTemplate,
    });
  });

  return problems;
}

export function generateUnit_6_2_2_Problems(targetIdOrNumber: string | number): Problem[] {
  let levelId = 1;
  if (typeof targetIdOrNumber === 'number') {
    levelId = targetIdOrNumber;
  } else {
    const match = targetIdOrNumber.match(/step(\d+)/);
    if (match) levelId = parseInt(match[1], 10);
  }
  if (levelId < 1 || levelId > 13) levelId = 1;

  if (levelId >= 11) return generateComprehensive9(levelId);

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
    problems.push({
      id: i,
      stage: 2 as ProblemStage,
      stageName: '② 6-1 선수',
      stageSubtitle: '(소수)÷(자연수) 예열',
      stageColor: 'sky',
      type: 'division',
      format: 'horizontal',
      horizontalExpr: raw.q,
      displayStr: raw.q,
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
      stageSubtitle: levelId <= 1 ? '(소수)÷(자연수) 복습' : '직전 (소수)÷(소수) 누적',
      stageColor: 'indigo',
      type: 'division',
      format: 'horizontal',
      horizontalExpr: hasNewline56 || raw.forceHorizontal ? undefined : raw.q,
      displayStr: raw.q,
      questionText: hasNewline56 || raw.forceHorizontal ? raw.q : undefined,
      answerStr: raw.ansStr,
      answerTemplate: raw.answerTemplate,
    });
  }

  const currentLevel = Unit_6_2_2_Data.levels.find(l => l.id === levelId);
  const currentTitle = currentLevel ? currentLevel.title : '소수의 나눗셈';

  for (let i = 7; i <= 10; i++) {
    let raw = generateTargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seen.has(raw.q); attempt++) {
      raw = generateTargetQuestion(levelId, i);
    }
    seen.add(raw.q);
    const hasNewline = raw.q.includes('\n');
    const decimalMath = raw.forceHorizontal ? undefined : buildDecimalDivVertical(raw.q, raw.ansStr);
    problems.push({
      id: i,
      stage: (i <= 8 ? 4 : 5) as ProblemStage,
      stageName: i <= 8 ? '④ 오늘 소수 나눗셈' : '⑤ 오늘 소수 나눗셈',
      stageSubtitle: currentTitle,
      stageColor: 'emerald',
      type: 'division',
      format: decimalMath ? 'vertical' : 'horizontal',
      decimalMath,
      horizontalExpr: hasNewline || raw.forceHorizontal ? undefined : raw.q,
      displayStr: raw.q,
      questionText: hasNewline || raw.forceHorizontal ? raw.q : undefined,
      answerStr: raw.ansStr,
      answerTemplate: raw.answerTemplate,
    });
  }

  return problems;
}
