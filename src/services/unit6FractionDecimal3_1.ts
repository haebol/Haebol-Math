/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { eunNeun, eulReul, gwaWa } from '../utils/koreanJosa';

/* ==========================================================================
   해볼누적연산 | 3학년 1학기 6단원 [분수와 소수] 최종 전용 모듈
   - 교과서 개념 및 단원마무리 100% 매핑:
     * 1단계: 분수 쓰고 읽기 (분모, 분자, 몇 분의 몇)
     * 2단계: 단위분수 알아보기 (분자가 1인 분수 및 크기 비교)
     * 3단계: 분모가 같은 분수의 크기 비교 (부등호 >, <)
     * 4단계: 소수 알아보기 1 (분모가 10인 분수 ↔ 0.몇 변환 및 읽기)
     * 5단계: 소수 알아보기 2 (몇과 몇, 5와 0.3 -> 5.3)
     * 6단계: 소수의 크기 비교 (부등호 >, < 및 빈칸 완성)
     * 7단계: 분수와 소수의 상호 관계 (0.1이 몇 개, 1/10이 몇 개)
   - 종합 8~10단계 (3x3 그리드 9문항):
     * 8단계: 분수 종합 (1~3단계 총망라 9문항)
     * 9단계: 소수 종합 (4~7단계 총망라 9문항)
     * 10단계: 6단원 분수와 소수 총괄 종합 (1~7단계 전 과정 9문항)
   ========================================================================== */

export const Unit6FractionDecimalData = {
  unitId: '3-1-6',
  unitTitle: '6. 분수와 소수',
  levels: [
    { id: 1, title: '① 분수 쓰고 읽기' },
    { id: 2, title: '② 단위분수의 크기 비교' },
    { id: 3, title: '③ 분모가 같은 분수의 크기 비교' },
    { id: 4, title: '④ 소수 알아보기 (0.몇)' },
    { id: 5, title: '⑤ 소수 알아보기 (몇과 몇)' },
    { id: 6, title: '⑥ 소수의 크기 비교' },
    { id: 7, title: '⑦ 분수와 소수 관계' },
    { id: 8, title: '⑧ [종합] 분수' },
    { id: 9, title: '⑨ [종합] 소수' },
    { id: 10, title: '⑩ [종합] 6단원 분수와 소수 총괄' },
  ],
};

export const UNIT6_3_1_STEPS: TargetAnalysis[] = Unit6FractionDecimalData.levels.map((lvl) => ({
  id: `unit6_3_1_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 106, // 3-1 6단원 고유 번호
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^[①-⑩\d.]+\s*/, ''),
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription: '선수 기초셈(1~2번), 4단원 곱셈 누적(3~4번), 5단원 길이와 시간 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit6_3_1_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: false,
  },
}));

// 난수 유틸 함수
export function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// --------------------------------------------------------------------------
// 인라인 SVG 분수 막대 (직사각형 n등분 중 k개 색칠)
// --------------------------------------------------------------------------
export function renderFractionBarSVG(total: number, shaded: number, width = 160, height = 30): string {
  const cellWidth = (width - 4) / total;
  let cells = '';
  for (let i = 0; i < total; i++) {
    const x = 2 + i * cellWidth;
    const isShaded = i < shaded;
    const fill = isShaded ? '#60a5fa' : '#f8fafc';
    cells += `<rect x="${x}" y="2" width="${cellWidth}" height="${height - 4}" fill="${fill}" stroke="#334155" stroke-width="1.2"/>`;
  }
  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" class="my-1"><rect x="1" y="1" width="${width - 2}" height="${height - 2}" fill="none" stroke="#1e293b" stroke-width="1.5" rx="3"/>${cells}</svg>`;
}

// --------------------------------------------------------------------------
// 인라인 SVG 0~1 수직선 (10등분 소수/분수 위치)
// --------------------------------------------------------------------------
export function renderNumberLineSVG(targetTenths: number, width = 200, height = 36): string {
  const lineY = 22;
  const startX = 20;
  const endX = width - 20;
  const stepW = (endX - startX) / 10;

  let ticks = '';
  for (let i = 0; i <= 10; i++) {
    const x = startX + i * stepW;
    const isMajor = i === 0 || i === 10;
    const y1 = isMajor ? lineY - 8 : lineY - 5;
    const y2 = lineY + 5;
    ticks += `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#334155" stroke-width="${isMajor ? '1.5' : '1'}"/>`;
    if (isMajor) {
      ticks += `<text x="${x}" y="${lineY + 13}" font-size="9" font-weight="bold" fill="#1e293b" text-anchor="middle">${i === 0 ? '0' : '1'}</text>`;
    }
  }

  // 타겟 위치 화살표 (↓)
  const arrowX = startX + targetTenths * stepW;
  const arrow = `
    <polygon points="${arrowX},${lineY - 4} ${arrowX - 4},${lineY - 11} ${arrowX + 4},${lineY - 11}" fill="#ef4444"/>
    <text x="${arrowX}" y="${lineY - 12}" font-size="8" font-weight="bold" fill="#ef4444" text-anchor="middle">▼</text>
  `;

  return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" class="my-1">
      <line x1="${startX}" y1="${lineY}" x2="${endX}" y2="${lineY}" stroke="#334155" stroke-width="1.8"/>
      ${ticks}
      ${arrow}
    </svg>
  `;
}

// --------------------------------------------------------------------------
// 1~2번 슬롯: 선수 기초 셈 (곱셈구구 / 기초 나눗셈)
// --------------------------------------------------------------------------
export function generateUnit6Slot1_2(slotIndex: number): { q: string; ans: number; dividend?: number; divisor?: number; a?: number; b?: number } {
  if (slotIndex === 1) {
    // 1번: 몫이 한 자리인 기초 나눗셈
    const divisor = getRandomInt(2, 9);
    const quotient = getRandomInt(2, 9);
    const dividend = divisor * quotient;
    return {
      q: `${dividend} ÷ ${divisor} =`,
      ans: quotient,
      dividend,
      divisor,
    };
  } else {
    // 2번: 구구단 범위 곱셈
    const a = getRandomInt(3, 9);
    const b = getRandomInt(2, 9);
    return {
      q: `${a} × ${b} =`,
      ans: a * b,
      a,
      b,
    };
  }
}

// --------------------------------------------------------------------------
// 3~4번 슬롯: 4단원 누적 복습 (두×한 세로셈)
// --------------------------------------------------------------------------
export function generateUnit6Slot3_4(slotIndex: number): { num: number; mult: number; ans: number } {
  if (slotIndex === 3) {
    // 두×한 올림 없음 (예: 21 × 3, 34 × 2)
    const mult = getRandomInt(2, 4);
    const tens = getRandomInt(1, Math.floor(8 / mult));
    const ones = getRandomInt(1, Math.floor(9 / mult));
    const num = tens * 10 + ones;
    return { num, mult, ans: num * mult };
  } else {
    // 두×한 일의 자리 또는 십의 자리 올림 1회 (예: 18 × 3, 42 × 3)
    const mult = getRandomInt(3, 6);
    const num = getRandomInt(15, 48);
    return { num, mult, ans: num * mult };
  }
}

// --------------------------------------------------------------------------
// 5~6번 슬롯: 5단원 누적 복습 (길이와 시간 변환 및 덧셈)
// --------------------------------------------------------------------------
export function generateUnit6Slot5_6(slotIndex: number): { q: string; ans: string | number } {
  if (slotIndex === 5) {
    // 길이 단위 변환 (cm ↔ mm 또는 km ↔ m)
    const type = getRandomInt(1, 2);
    if (type === 1) {
      const cm = getRandomInt(2, 8);
      const mm = getRandomInt(1, 9);
      const totalMm = cm * 10 + mm;
      return {
        q: `${cm} cm ${mm} mm = [  ] mm`,
        ans: totalMm,
      };
    } else {
      const km = getRandomInt(1, 5);
      const m = getRandomInt(1, 9) * 100 + getRandomInt(1, 9) * 10;
      const totalM = km * 1000 + m;
      return {
        q: `${km} km ${m} m = [  ] m`,
        ans: totalM,
      };
    }
  } else {
    // 시간 단위 변환 (분·초)
    const m = getRandomInt(1, 3);
    const s = getRandomInt(5, 55);
    const totalSec = m * 60 + s;
    return {
      q: `${m}분 ${s}초 = [  ] 초`,
      ans: totalSec,
    };
  }
}

// --------------------------------------------------------------------------
// 7~10번 슬롯 및 종합 단계 문제 생성기
// --------------------------------------------------------------------------
export interface RawFractionDecimalQuestion {
  q: string;
  ans: string | number;
  acceptedAnswers?: string[];
  customSvg?: string;
}

// [1단계] 분수 쓰고 읽기 (분모, 분자, 몇 분의 몇)
export function generateLevel1Question(idx: number): RawFractionDecimalQuestion {
  const type = idx % 4;
  if (type === 0) {
    // SVG 도형 색칠한 부분 분수 쓰기
    const total = pickRandom([3, 4, 5, 6, 8]);
    const shaded = getRandomInt(1, total - 1);
    const svg = renderFractionBarSVG(total, shaded);
    return {
      q: `색칠한 부분을 분수로 나타내면 [  ] 입니다.`,
      ans: `${shaded}/${total}`,
      customSvg: svg,
    };
  } else if (type === 1) {
    // 똑같이 나눈 것 중의 몇
    const total = pickRandom([4, 5, 6, 7, 8, 9]);
    const part = getRandomInt(1, total - 1);
    return {
      q: `전체를 똑같이 ${total}로 나눈 것 중의 ${part}${eulReul(part)} 분수로 쓰면 [  ] 입니다.`,
      ans: `${part}/${total}`,
    };
  } else if (type === 2) {
    // 분모와 분자 구분
    const denom = pickRandom([5, 6, 7, 8, 9]);
    const numer = getRandomInt(1, denom - 1);
    const askNumer = idx % 2 === 0;
    if (askNumer) {
      return {
        q: `분수 ${numer}/${denom} 에서 분자는 [  ] 입니다.`,
        ans: numer,
      };
    } else {
      return {
        q: `분수 ${numer}/${denom} 에서 분모는 [  ] 입니다.`,
        ans: denom,
      };
    }
  } else {
    // 분수 읽기 (몇 분의 몇 — 4단계 소수 읽기와 동일하게 한글 읽기 표기)
    const denom = pickRandom([3, 4, 5, 6, 7, 8]);
    const numer = getRandomInt(1, denom - 1);
    const numWords = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
    return {
      q: `분수 ${numer}/${denom}${eunNeun(numer)} '${numWords[denom]}분의 [  ]'이라고 읽습니다.`,
      ans: numWords[numer],
      acceptedAnswers: [numWords[numer], String(numer)],
    };
  }
}

// [2단계] 단위분수 알아보기 (분자가 1인 분수 및 크기 비교)
export function generateLevel2Question(idx: number): RawFractionDecimalQuestion {
  const type = idx % 4;
  if (type === 0) {
    // 단위분수 부등호 비교 (분모가 작을수록 큼!)
    const d1 = getRandomInt(2, 9);
    let d2 = getRandomInt(2, 9);
    while (d1 === d2) d2 = getRandomInt(2, 9);

    const sign = d1 < d2 ? '>' : '<';
    return {
      q: `1/${d1}  [ ○ ]  1/${d2}  (알맞은 >, < 를 쓰세요)`,
      ans: sign,
    };
  } else if (type === 1) {
    // 둘 중 더 큰 분수 고르기
    const d1 = getRandomInt(3, 8);
    let d2 = getRandomInt(3, 8);
    while (d1 === d2) d2 = getRandomInt(3, 8);

    const larger = d1 < d2 ? `1/${d1}` : `1/${d2}`;
    return {
      q: `1/${d1}과 1/${d2} 중 더 큰 분수는 [  ] 입니다.`,
      ans: larger,
    };
  } else if (type === 2) {
    // 둘 중 더 작은 분수 고르기
    const d1 = getRandomInt(2, 8);
    let d2 = getRandomInt(2, 8);
    while (d1 === d2) d2 = getRandomInt(2, 8);

    const smaller = d1 > d2 ? `1/${d1}` : `1/${d2}`;
    return {
      q: `1/${d1}과 1/${d2} 중 더 작은 분수는 [  ] 입니다.`,
      ans: smaller,
    };
  } else {
    // 단위분수 개념 빈칸
    return {
      q: `1/3, 1/5, 1/7과 같이 분자가 1인 분수를 [  ]분수라고 합니다.`,
      ans: '단위',
    };
  }
}

// [3단계] 분모가 같은 분수의 크기 비교 (부등호 >, <)
export function generateLevel3Question(idx: number): RawFractionDecimalQuestion {
  const type = idx % 3;
  const denom = pickRandom([5, 6, 7, 8, 9]);
  const n1 = getRandomInt(1, denom - 1);
  let n2 = getRandomInt(1, denom - 1);
  while (n1 === n2) n2 = getRandomInt(1, denom - 1);

  if (type === 0) {
    // 부등호 빈칸
    const sign = n1 > n2 ? '>' : '<';
    return {
      q: `${n1}/${denom}  [ ○ ]  ${n2}/${denom}  (알맞은 >, < 를 쓰세요)`,
      ans: sign,
    };
  } else if (type === 1) {
    // 더 큰 분수 쓰기
    const largerN = Math.max(n1, n2);
    return {
      q: `${n1}/${denom}${gwaWa(n1)} ${n2}/${denom} 중 더 큰 분수는 [  ] 입니다.`,
      ans: `${largerN}/${denom}`,
    };
  } else {
    // 더 작은 분수 쓰기
    const smallerN = Math.min(n1, n2);
    return {
      q: `${n1}/${denom}${gwaWa(n1)} ${n2}/${denom} 중 더 작은 분수는 [  ] 입니다.`,
      ans: `${smallerN}/${denom}`,
    };
  }
}

// [4단계] 소수 알아보기 1 (분모가 10인 분수 ↔ 0.몇 변환 및 읽기)
export function generateLevel4Question(idx: number): RawFractionDecimalQuestion {
  const type = idx % 4;
  const tenths = getRandomInt(1, 9);

  if (type === 0) {
    // 분수 -> 소수 변환
    return {
      q: `${tenths}/10${eulReul(tenths)} 소수로 나타내면 [  ] 입니다.`,
      ans: `0.${tenths}`,
    };
  } else if (type === 1) {
    // 소수 -> 분수 변환
    return {
      q: `0.${tenths}${eulReul(tenths)} 분수로 나타내면 [  ] 입니다.`,
      ans: `${tenths}/10`,
    };
  } else if (type === 2) {
    // 수직선 SVG 소수 찾기
    const svg = renderNumberLineSVG(tenths);
    return {
      q: `수직선에서 화살표(▼)가 가리키는 소수는 [  ] 입니다.`,
      ans: `0.${tenths}`,
      customSvg: svg,
    };
  } else {
    // 소수 읽기
    const numWords = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
    return {
      q: `0.${tenths}${eunNeun(tenths)} '영 점 [  ]'이라고 읽습니다.`,
      ans: numWords[tenths],
      acceptedAnswers: [numWords[tenths], String(tenths)],
    };
  }
}

// [5단계] 소수 알아보기 2 (몇과 몇, 예: 3과 0.4 -> 3.4)
export function generateLevel5Question(idx: number): RawFractionDecimalQuestion {
  const whole = getRandomInt(1, 9);
  const tenth = getRandomInt(1, 9);
  const decStr = `${whole}.${tenth}`;
  const type = idx % 3;

  if (type === 0) {
    // 자연수와 소수 합치기
    return {
      q: `${whole}${gwaWa(whole)} 0.${tenth}${eulReul(tenth)} 합한 수는 [  ] 입니다.`,
      ans: decStr,
    };
  } else if (type === 1) {
    // 소수의 분해
    return {
      q: `${decStr}${eunNeun(tenth)} ${whole}${gwaWa(whole)} [  ]을 합한 수입니다.`,
      ans: `0.${tenth}`,
    };
  } else {
    // 1이 몇 개, 0.1이 몇 개
    return {
      q: `1이 ${whole}개, 0.1이 ${tenth}개인 수는 [  ] 입니다.`,
      ans: decStr,
    };
  }
}

// [6단계] 소수의 크기 비교 (부등호 >, < 및 빈칸)
export function generateLevel6Question(idx: number): RawFractionDecimalQuestion {
  const type = idx % 3;
  if (type === 0) {
    // 0.몇 크기 비교
    const d1 = getRandomInt(1, 9);
    let d2 = getRandomInt(1, 9);
    while (d1 === d2) d2 = getRandomInt(1, 9);
    const sign = d1 > d2 ? '>' : '<';
    return {
      q: `0.${d1}  [ ○ ]  0.${d2}  (알맞은 >, < 를 쓰세요)`,
      ans: sign,
    };
  } else if (type === 1) {
    // 자연수가 다른 소수의 크기 비교 (예: 4.2 vs 3.8)
    const w1 = getRandomInt(2, 7);
    let w2 = getRandomInt(2, 7);
    while (w1 === w2) w2 = getRandomInt(2, 7);
    const t1 = getRandomInt(1, 9);
    const t2 = getRandomInt(1, 9);
    const s1 = `${w1}.${t1}`;
    const s2 = `${w2}.${t2}`;
    const sign = w1 > w2 ? '>' : '<';
    return {
      q: `${s1}  [ ○ ]  ${s2}  (알맞은 >, < 를 쓰세요)`,
      ans: sign,
    };
  } else {
    // 자연수가 같고 소수점이 다른 비교 (예: 5.7 vs 5.4)
    const w = getRandomInt(2, 8);
    const t1 = getRandomInt(1, 9);
    let t2 = getRandomInt(1, 9);
    while (t1 === t2) t2 = getRandomInt(1, 9);
    const s1 = `${w}.${t1}`;
    const s2 = `${w}.${t2}`;
    const larger = t1 > t2 ? s1 : s2;
    return {
      q: `${s1}${gwaWa(t1)} ${s2} 중 더 큰 소수는 [  ] 입니다.`,
      ans: larger,
    };
  }
}

// [7단계] 분수와 소수의 상호 관계 (0.1이 몇 개, 1/10이 몇 개)
export function generateLevel7Question(idx: number): RawFractionDecimalQuestion {
  const type = idx % 4;
  if (type === 0) {
    // 0.1이 k개
    const k = getRandomInt(2, 9);
    return {
      q: `0.1이 ${k}개이면 [  ] 입니다.`,
      ans: `0.${k}`,
    };
  } else if (type === 1) {
    // 0.k는 0.1이 몇 개
    const k = getRandomInt(2, 9);
    return {
      q: `0.${k}${eunNeun(k)} 0.1이 [  ]개인 수입니다.`,
      ans: k,
    };
  } else if (type === 2) {
    // 1/10이 k개
    const k = getRandomInt(2, 9);
    return {
      q: `1/10 이 ${k}개이면 [  ] 입니다.`,
      ans: `${k}/10`,
    };
  } else {
    // 자연수 포함 소수 (예: 2.7은 0.1이 몇 개)
    const w = getRandomInt(1, 4);
    const t = getRandomInt(1, 9);
    const totalTenths = w * 10 + t;
    return {
      q: `${w}.${t}${eunNeun(t)} 0.1이 모두 [  ]개인 수입니다.`,
      ans: totalTenths,
    };
  }
}

// --------------------------------------------------------------------------
// 당일 목표 질문 라우터 (1~7단계)
// --------------------------------------------------------------------------
export function generateUnit6TargetQuestion(levelNumber: number, qSlot: number): RawFractionDecimalQuestion {
  switch (levelNumber) {
    case 1:
      return generateLevel1Question(qSlot);
    case 2:
      return generateLevel2Question(qSlot);
    case 3:
      return generateLevel3Question(qSlot);
    case 4:
      return generateLevel4Question(qSlot);
    case 5:
      return generateLevel5Question(qSlot);
    case 6:
      return generateLevel6Question(qSlot);
    case 7:
    default:
      return generateLevel7Question(qSlot);
  }
}

// --------------------------------------------------------------------------
// 8~10단계: 3x3 그리드 전용 종합 문제 생성기 (9문항)
// --------------------------------------------------------------------------
export function generateUnit6ComprehensiveProblems(levelNumber: number): Problem[] {
  const problems: Problem[] = [];
  const seen = new Set<string>();

  for (let i = 1; i <= 9; i++) {
    let stageTitle = '';
    const generateOnce = (slot: number): RawFractionDecimalQuestion => {
      if (levelNumber === 8) {
        stageTitle = '분수 종합';
        const subLvl = ((i - 1) % 3) + 1;
        if (subLvl === 1) return generateLevel1Question(slot);
        if (subLvl === 2) return generateLevel2Question(slot);
        return generateLevel3Question(slot);
      } else if (levelNumber === 9) {
        stageTitle = '소수 종합';
        const subLvl = ((i - 1) % 4) + 4;
        if (subLvl === 4) return generateLevel4Question(slot);
        if (subLvl === 5) return generateLevel5Question(slot);
        if (subLvl === 6) return generateLevel6Question(slot);
        return generateLevel7Question(slot);
      } else {
        stageTitle = '분수와 소수 총괄';
        const subLvl = ((i - 1) % 7) + 1;
        return generateUnit6TargetQuestion(subLvl, slot);
      }
    };

    let raw = generateOnce(i);
    for (let att = 0; att < 30 && seen.has(`${raw.q}|${raw.ans}`); att++) {
      raw = generateOnce(i + att);
    }
    seen.add(`${raw.q}|${raw.ans}`);

    problems.push({
      id: i,
      stage: Math.min(5, Math.ceil(i / 2)) as ProblemStage,
      stageName: `[${i}번] ${stageTitle}`,
      stageSubtitle: Unit6FractionDecimalData.levels.find((l) => l.id === levelNumber)?.title || '6단원 종합',
      stageColor: 'amber',
      type: 'wordProblem',
      format: 'horizontal',
      num1: i,
      num2: levelNumber,
      answer: typeof raw.ans === 'number' ? raw.ans : 0,
      displayStr: raw.q,
      answerStr: String(raw.ans),
      acceptedAnswers: raw.acceptedAnswers,
      customSvg: raw.customSvg,
    });
  }

  return problems;
}

// --------------------------------------------------------------------------
// 6단원 최종 문제 생성 및 학습지 조립 메인 함수
// --------------------------------------------------------------------------
export function generateUnit6FractionDecimalProblems(targetIdOrNumber: string | number): Problem[] {
  let levelNumber = 1;
  if (typeof targetIdOrNumber === 'number') {
    levelNumber = targetIdOrNumber;
  } else {
    const match = targetIdOrNumber.match(/step(\d+)/);
    if (match) {
      levelNumber = parseInt(match[1], 10);
    }
  }
  if (levelNumber < 1 || levelNumber > 10) levelNumber = 1;

  // 8~10단계는 3x3 그리드 종합 9문항
  if (levelNumber >= 8) {
    return generateUnit6ComprehensiveProblems(levelNumber);
  }

  // 1~7단계: 2x5 그리드 기본 10문항 조립
  const problems: Problem[] = [];

  // [1~4번] 차시별 필수 선수 (1~4차시 분수: 등분할 나눗셈·전체-부분 / 5~7차시 소수: 1cm=10mm·10등분 분수)
  const isDecimalStep = levelNumber >= 5;

  if (!isDecimalStep) {
    // 1번: 똑같이 나누기 기초 나눗셈 (등분할 감각 직결)
    const d1 = getRandomInt(2, 8);
    const q1 = getRandomInt(2, 8);
    problems.push({
      id: 1,
      stage: 1 as ProblemStage,
      stageName: '① 분수 선수',
      stageSubtitle: '똑같이 나누기 (등분할 감각)',
      stageColor: 'stone',
      type: 'division',
      format: 'horizontal',
      num1: d1 * q1,
      num2: d1,
      answer: q1,
      displayStr: `${d1 * q1} ÷ ${d1} =`,
      answerStr: `${q1}`,
    });

    // 2번: 전체-부분 가르기 (전체 조각 중 남은 조각)
    const wholePieces = getRandomInt(4, 9);
    const partPieces = getRandomInt(1, wholePieces - 2);
    problems.push({
      id: 2,
      stage: 1 as ProblemStage,
      stageName: '① 분수 선수',
      stageSubtitle: '전체와 부분 가르기',
      stageColor: 'stone',
      type: 'wordProblem',
      format: 'horizontal',
      num1: wholePieces,
      num2: partPieces,
      answer: wholePieces - partPieces,
      displayStr: `똑같이 ${wholePieces}조각으로 나눈 것 중 ${partPieces}조각을 먹으면 남은 조각은 [   ]조각입니다.`,
      answerStr: `${wholePieces - partPieces}`,
    });

    // 3번: 똑같이 나누기 문장 기초
    const d3 = getRandomInt(3, 9);
    const q3 = getRandomInt(2, 7);
    problems.push({
      id: 3,
      stage: 2 as ProblemStage,
      stageName: '② 분수 선수',
      stageSubtitle: '기초 나눗셈 몫 구하기',
      stageColor: 'indigo',
      type: 'division',
      format: 'horizontal',
      num1: d3 * q3,
      num2: d3,
      answer: q3,
      displayStr: `${d3 * q3} ÷ ${d3} =`,
      answerStr: `${q3}`,
    });

    // 4번: 자연수 크기 비교 (분수 크기 비교 부등호 예열)
    const c1 = getRandomInt(2, 9);
    let c2 = getRandomInt(2, 9);
    while (c2 === c1) c2 = getRandomInt(2, 9);
    problems.push({
      id: 4,
      stage: 2 as ProblemStage,
      stageName: '② 분수 선수',
      stageSubtitle: '수의 크기 비교 (부등호)',
      stageColor: 'indigo',
      type: 'wordProblem',
      format: 'horizontal',
      num1: c1,
      num2: c2,
      answer: 0,
      displayStr: `${c1} ○ ${c2}`,
      answerStr: c1 > c2 ? '>' : '<',
    });
  } else {
    // 5~7차시(소수): 1cm=10mm 길이 연결 + 10분의 몇 분수 선수
    const cmOnly = getRandomInt(2, 8);
    problems.push({
      id: 1,
      stage: 1 as ProblemStage,
      stageName: '① 소수 선수',
      stageSubtitle: '1 cm = 10 mm 변환 (0.1 cm 도입)',
      stageColor: 'stone',
      type: 'wordProblem',
      format: 'horizontal',
      num1: cmOnly,
      num2: 10,
      answer: cmOnly * 10,
      displayStr: `${cmOnly} cm = [   ] mm`,
      answerStr: `${cmOnly * 10}`,
    });

    const cm2 = getRandomInt(1, 6);
    const mm2 = getRandomInt(1, 9);
    problems.push({
      id: 2,
      stage: 1 as ProblemStage,
      stageName: '① 소수 선수',
      stageSubtitle: 'cm·mm → mm 변환',
      stageColor: 'stone',
      type: 'wordProblem',
      format: 'horizontal',
      num1: cm2,
      num2: mm2,
      answer: cm2 * 10 + mm2,
      displayStr: `${cm2} cm ${mm2} mm = [   ] mm`,
      answerStr: `${cm2 * 10 + mm2}`,
    });

    const t3 = getRandomInt(1, 9);
    problems.push({
      id: 3,
      stage: 2 as ProblemStage,
      stageName: '② 소수 선수',
      stageSubtitle: '10등분 분수 표현',
      stageColor: 'indigo',
      type: 'wordProblem',
      format: 'horizontal',
      num1: t3,
      num2: 10,
      answer: 0,
      displayStr: `전체를 똑같이 10으로 나눈 것 중 ${t3}을 분수로 쓰면 [   ]입니다.`,
      answerStr: `${t3}/10`,
    });

    const f1 = getRandomInt(1, 9);
    let f2 = getRandomInt(1, 9);
    while (f2 === f1) f2 = getRandomInt(1, 9);
    problems.push({
      id: 4,
      stage: 2 as ProblemStage,
      stageName: '② 소수 선수',
      stageSubtitle: '분모가 10인 분수 크기 비교',
      stageColor: 'indigo',
      type: 'wordProblem',
      format: 'horizontal',
      num1: f1,
      num2: f2,
      answer: 0,
      displayStr: `${f1}/10 ○ ${f2}/10`,
      answerStr: f1 > f2 ? '>' : '<',
    });
  }

  // [5~6번] 직전 차시 분수·소수 누적 복습 (1차시만 기초 등분할 나눗셈·모으기 복습)
  if (levelNumber <= 1) {
    const raw5 = generateUnit6Slot1_2(1);
    const total6 = getRandomInt(5, 9);
    const part6 = getRandomInt(2, total6 - 1);
    problems.push(
      {
        id: 5,
        stage: 3 as ProblemStage,
        stageName: '③ 누적 복습',
        stageSubtitle: '똑같이 나누기 기초 복습',
        stageColor: 'sky',
        type: 'division',
        format: 'horizontal',
        num1: raw5.dividend ?? 12,
        num2: raw5.divisor ?? 3,
        answer: raw5.ans,
        displayStr: `${raw5.dividend ?? 12} ÷ ${raw5.divisor ?? 3} =`,
        answerStr: `${raw5.ans}`,
      },
      {
        id: 6,
        stage: 3 as ProblemStage,
        stageName: '③ 누적 복습',
        stageSubtitle: '전체와 부분 감각 복습',
        stageColor: 'sky',
        type: 'wordProblem',
        format: 'horizontal',
        num1: total6,
        num2: part6,
        answer: total6 - part6,
        displayStr: `${total6}칸 중 ${part6}칸을 색칠하면 색칠하지 않은 칸은 [   ]칸입니다.`,
        answerStr: `${total6 - part6}`,
      }
    );
  } else {
    const seenPrev = new Set<string>();
    for (let i = 5; i <= 6; i++) {
      let raw = generateUnit6TargetQuestion(levelNumber - 1, i + 2);
      for (let att = 0; att < 25 && seenPrev.has(`${raw.q}|${raw.ans}`); att++) {
        raw = generateUnit6TargetQuestion(levelNumber - 1, i + 2);
      }
      seenPrev.add(`${raw.q}|${raw.ans}`);
      problems.push({
        id: i,
        stage: 3 as ProblemStage,
        stageName: '③ 직전 복습',
        stageSubtitle: '직전 차시 분수·소수 복습',
        stageColor: 'sky',
        type: 'wordProblem',
        format: 'horizontal',
        num1: i,
        num2: levelNumber - 1,
        answer: typeof raw.ans === 'number' ? raw.ans : 0,
        displayStr: raw.q,
        answerStr: String(raw.ans),
        acceptedAnswers: raw.acceptedAnswers,
        customSvg: raw.customSvg,
      });
    }
  }

  // [7~10번] 6단원 당일 목표 (1~7단계, 중복 방지)
  const currentLevel = Unit6FractionDecimalData.levels.find((l) => l.id === levelNumber);
  const currentTitle = currentLevel ? currentLevel.title : '오늘 분수·소수 목표';
  const seenTargets = new Set<string>();
  for (let i = 7; i <= 10; i++) {
    let raw = generateUnit6TargetQuestion(levelNumber, i);
    for (let att = 0; att < 30 && seenTargets.has(`${raw.q}|${raw.ans}`); att++) {
      raw = generateUnit6TargetQuestion(levelNumber, i);
    }
    seenTargets.add(`${raw.q}|${raw.ans}`);
    const stageNo = (i <= 8 ? 4 : 5) as ProblemStage;
    problems.push({
      id: i,
      stage: stageNo,
      stageName: i <= 8 ? '④ 오늘 분수·소수' : '⑤ 오늘 분수·소수',
      stageSubtitle: currentTitle,
      stageColor: 'emerald',
      type: 'wordProblem',
      format: 'horizontal',
      num1: i,
      num2: levelNumber,
      answer: typeof raw.ans === 'number' ? raw.ans : 0,
      displayStr: raw.q,
      answerStr: String(raw.ans),
      acceptedAnswers: raw.acceptedAnswers,
      customSvg: raw.customSvg,
    });
  }

  return problems;
}
