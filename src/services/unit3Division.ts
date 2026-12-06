/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage } from '../types/math';
import { eulReul } from '../utils/koreanJosa';

/* ==========================================================================
   해볼누적연산 | 3-1 3단원 [나눗셈] 1~6번 슬롯 재구성 모듈 (최신)
   - 1~2번: 기본 곱셈구구 (2~9단)
   - 3~4번: 빈칸이 있는 곱셈구구 (나눗셈 몫 구하기 직결 비계)
   - 5~6번: 1단원 누적 연산 (받아올림 2번 세 자리 수 덧셈, 받아내림 2번 세 자리 수 뺄셈)
   - 7~10번: 당일 나눗셈 목표 (기존 로직 유지)
   ========================================================================== */

// 3단원 단원 메타데이터 등록
export const Unit3DivisionData = {
  unitId: '3-1-3',
  unitTitle: '3. 나눗셈',
  levels: [
    { id: 1, title: '똑같이 묶어 덜어내기 (포함제)' },
    { id: 2, title: '똑같이 나누어 주기 (등분제)' },
    { id: 3, title: '곱셈과 나눗셈의 관계' },
    { id: 4, title: '나눗셈의 몫을 곱셈식으로 구하기' },
    { id: 5, title: '곱셈구구로 나눗셈의 몫 구하기' },
    { id: 6, title: '나눗셈의 몫 구하기 집중 훈련' },
    { id: 7, title: '[종합] 나눗셈의 뜻과 곱셈·나눗셈 관계' },
    { id: 8, title: '[종합] 곱셈구구로 나눗셈 몫 구하기' },
    { id: 9, title: '[종합] 1, 2, 3단원 총괄' },
  ],
};

export const UNIT3_3_1_STEPS: TargetAnalysis[] = Unit3DivisionData.levels.map((lvl) => ({
  id: `unit3_3_1_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 103, // 3-1 3단원 고유 번호
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^\d+\.\s*/, ''),
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription: '기본 곱셈구구(1~2번), 빈칸 곱셈(3~4번), 세 자리 누적 연산(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit3_3_1_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: false,
  },
}));

// 난수 유틸 함수
function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 미니 곱셈구구표 HTML 생성 헬퍼 함수 (카드 내부 삽입용)
export function generateMiniMultiplicationTable(divisor: number, quotient: number): string {
  // 정답 몫(quotient)을 가운데에 두고 앞뒤 숫자 3개 구성 (예: quotient가 6이면 5, 6, 7)
  let qStart = quotient - 1;
  if (qStart < 1) qStart = 1;
  if (qStart > 7) qStart = 7; // 9단 초과 방지
  const cols = [qStart, qStart + 1, qStart + 2];

  const tableHtml = `
    <div style="margin-bottom: 8px; display: flex; justify-content: center;">
      <table style="border-collapse: collapse; font-size: 13px; text-align: center; background-color: #fdfdfd; border: 1px solid #cbd5e1;">
        <tbody>
          <tr style="background-color: #f1f5f9; border-bottom: 1px solid #cbd5e1;">
            <td style="padding: 2px 8px; border-right: 1px solid #cbd5e1; font-weight: bold; color: #475569;">×</td>
            ${cols.map(c => `<td style="padding: 2px 8px; border-right: 1px solid #cbd5e1; font-weight: bold; color: #475569;">${c}</td>`).join('')}
          </tr>
          <tr>
            <td style="padding: 2px 8px; border-right: 1px solid #cbd5e1; font-weight: bold; background-color: #f8fafc; color: #475569;">${divisor}</td>
            ${cols.map(c => `<td style="padding: 2px 8px; border-right: 1px solid #cbd5e1; color: #1e293b;">${divisor * c}</td>`).join('')}
          </tr>
        </tbody>
      </table>
    </div>
  `;
  return tableHtml;
}

// --------------------------------------------------------------------------
// 1~2번 슬롯: 2~9단 일반 곱셈구구
// --------------------------------------------------------------------------
export function generateUnit3Slot1_2(slotNo: number) {
  const a = getRandomInt(2, 9);
  const b = getRandomInt(2, 9);
  return {
    q: `${a} × ${b} =`,
    ans: a * b,
    num1: a,
    num2: b,
    op: '×' as const,
    type: 'multiplication' as const,
    format: 'horizontal' as const,
    desc: '2~9단 기본 곱셈구구',
  };
}

// --------------------------------------------------------------------------
// 3~4번 슬롯: 빈칸([   ])이 있는 곱셈구구 (나눗셈 몫 생각 훈련)
// --------------------------------------------------------------------------
export function generateUnit3Slot3_4(slotNo: number) {
  const a = getRandomInt(2, 9);
  const b = getRandomInt(2, 9);
  const prod = a * b;

  if (slotNo === 3) {
    // 3번: 뒤쪽 수가 빈칸 (예: 4 × [   ] = 28)
    return {
      q: `${a} × [      ] = ${prod}`,
      ans: b,
      num1: a,
      num2: b,
      blankPos: 'num2' as const,
      type: 'multiplication' as const,
      format: 'horizontal' as const,
      desc: '빈칸 곱셈구구 (나눗셈 몫 생각 훈련)',
    };
  } else {
    // 4번: 앞쪽 수가 빈칸 (예: [   ] × 6 = 42)
    return {
      q: `[      ] × ${b} = ${prod}`,
      ans: a,
      num1: a,
      num2: b,
      blankPos: 'num1' as const,
      type: 'multiplication' as const,
      format: 'horizontal' as const,
      desc: '빈칸 곱셈구구 (나눗셈 몫 생각 훈련)',
    };
  }
}

// --------------------------------------------------------------------------
// 5~6번 슬롯: 1단원 누적 (받아올림 2번 덧셈, 받아내림 2번 뺄셈)
// --------------------------------------------------------------------------
export function generateUnit3Slot5_6(slotNo: number) {
  if (slotNo === 5) {
    // 5번: 받아올림 2번 있는 (세 자리 수) + (세 자리 수)
    const o1 = getRandomInt(5, 9), o2 = getRandomInt(10 - o1, 9);
    const t1 = getRandomInt(5, 9), t2 = getRandomInt(9 - t1, 8);
    const h1 = getRandomInt(1, 4), h2 = getRandomInt(1, 4);
    const n1 = h1 * 100 + t1 * 10 + o1;
    const n2 = h2 * 100 + t2 * 10 + o2;
    return {
      q: `${n1} + ${n2} =`,
      ans: n1 + n2,
      num1: n1,
      num2: n2,
      op: '+' as const,
      type: 'addition' as const,
      format: 'vertical' as const,
      desc: '받아올림 2번 있는 세 자리 수 덧셈',
    };
  } else {
    // 6번: 받아내림 2번 있는 (세 자리 수) − (세 자리 수)
    const o1 = getRandomInt(1, 4), o2 = getRandomInt(o1 + 2, 9);
    const t1 = getRandomInt(1, 4), t2 = getRandomInt(t1 + 2, 8);
    const h1 = getRandomInt(5, 8), h2 = getRandomInt(1, h1 - 2);
    const n1 = h1 * 100 + t1 * 10 + o1;
    const n2 = h2 * 100 + t2 * 10 + o2;
    return {
      q: `${n1} − ${n2} =`,
      ans: n1 - n2,
      num1: n1,
      num2: n2,
      op: '-' as const,
      type: 'subtraction' as const,
      format: 'vertical' as const,
      desc: '받아내림 2번 있는 세 자리 수 뺄셈',
    };
  }
}

// --------------------------------------------------------------------------
// 7~10번 슬롯: 3단원 당일 나눗셈 목표
// --------------------------------------------------------------------------
export function generateUnit3TargetQuestion(levelId: number, qIndex: number): {
  q: string;
  ans: string | number;
  format: 'text' | 'vertical' | 'horizontal';
  type: 'text-quiz' | 'division';
  num1?: number;
  num2?: number;
  ansNum?: number;
  desc?: string;
  miniTable?: { divisor: number; cols: number[] };
  tableHtml?: string;
} {
  switch (levelId) {
    // 1단계: 똑같이 묶어 덜어내기 (포함제)
    case 1: {
      const divisor = getRandomInt(3, 6);
      const quotient = getRandomInt(2, 5);
      const total = divisor * quotient;
      const qPool = [
        { q: `${total}에서 ${divisor}씩 [      ]번 빼면 0이 됩니다. (${total} ÷ ${divisor} = [      ])`, ans: `${quotient}` },
        { q: `사과 ${total}개를 ${divisor}개씩 묶으면 모두 [      ]묶음입니다.`, ans: `${quotient}` },
        { q: `구슬 ${total}개에서 ${divisor}개씩 덜어내면 몇 번 덜어낼 수 있을까요?`, ans: `${quotient}번` },
        { q: `바둑돌 ${total}개를 ${divisor}개씩 묶으면 [      ]묶음이 됩니다.`, ans: `${quotient}` },
      ];
      const selected = qPool[qIndex - 7] || qPool[0];
      return {
        ...selected,
        format: 'text',
        type: 'text-quiz',
        desc: '똑같이 묶어 덜어내기',
      };
    }

    // 2단계: 똑같이 나누어 주기 (등분제)
    case 2: {
      const divisor = getRandomInt(3, 5);
      const quotient = getRandomInt(3, 6);
      const total = divisor * quotient;
      const qPool = [
        { q: `사탕 ${total}개를 ${divisor}명에게 똑같이 나누어 주면 한 명에게 [      ]개씩 줄 수 있습니다.`, ans: `${quotient}` },
        { q: `색종이 ${total}장을 ${divisor}상자에 똑같이 나누어 담으면 한 상자에 [      ]장씩 들어갑니다.`, ans: `${quotient}` },
        { q: `연필 ${total}자루를 ${divisor}명에게 똑같이 나누어 주면 한 사람에게 몇 자루씩일까요?`, ans: `${quotient}자루` },
        { q: `귤 ${total}개를 ${divisor}접시에 똑같이 나누어 담으면 한 접시에 [      ]개씩입니다.`, ans: `${quotient}` },
      ];
      const selected = qPool[qIndex - 7] || qPool[0];
      return {
        ...selected,
        format: 'text',
        type: 'text-quiz',
        desc: '똑같이 나누어 주기',
      };
    }

    // 3단계: 곱셈과 나눗셈의 관계
    case 3: {
      const a = getRandomInt(3, 9);
      const b = getRandomInt(3, 9);
      const prod = a * b;
      const qPool = [
        { q: `${a} × ${b} = ${prod}일 때, ${prod} ÷ ${a} = [      ]입니다.`, ans: `${b}` },
        { q: `${a} × ${b} = ${prod}일 때, ${prod} ÷ ${b} = [      ]입니다.`, ans: `${a}` },
        { q: `${prod} ÷ ${a} = ${b}${eulReul(b)} 곱셈식으로 나타내면 ${a} × [      ] = ${prod}입니다.`, ans: `${b}` },
        { q: `곱셈식 ${b} × ${a} = ${prod}${eulReul(prod)} 보고 나눗셈식으로 나타내면 ${prod} ÷ ${b} = [      ]입니다.`, ans: `${a}` },
      ];
      const selected = qPool[qIndex - 7] || qPool[0];
      return {
        ...selected,
        format: 'text',
        type: 'text-quiz',
        desc: '곱셈과 나눗셈의 관계',
      };
    }

    // 4단계: 나눗셈의 몫을 곱셈식으로 구하기
    case 4: {
      const a = getRandomInt(2, 9);
      const b = getRandomInt(2, 9);
      const prod = a * b;
      return {
        q: `${prod} ÷ ${a} = [      ]  (${a} × [      ] = ${prod})`,
        ans: `${b}`,
        format: 'text',
        type: 'text-quiz',
        desc: '곱셈식으로 나눗셈 몫 구하기',
      };
    }

    // 5단계: 곱셈구구표를 보고 나눗셈 몫 구하기
    case 5: {
      // 2~9단 중 나누는 수와 몫(2~8) 무작위 추출
      const divisor = getRandomInt(2, 9);
      const quotient = getRandomInt(2, 8);
      const dividend = divisor * quotient;

      // 미니 곱셈표 생성
      const tableHtml = generateMiniMultiplicationTable(divisor, quotient);
      let qStart = quotient - 1;
      if (qStart < 1) qStart = 1;
      if (qStart > 7) qStart = 7;
      const cols = [qStart, qStart + 1, qStart + 2];

      return {
        q: `${tableHtml}<div style="display: flex; align-items: center; justify-content: center; font-size: 17px; font-weight: bold;">${dividend} ÷ ${divisor} = <span style="display: inline-block; width: 34px; height: 26px; border: 1.5px solid #334155; border-radius: 4px; margin-left: 8px;"></span></div>`,
        ans: quotient,
        format: 'horizontal' as const,
        type: 'division' as const,
        num1: dividend,
        num2: divisor,
        ansNum: quotient,
        desc: '곱셈구구표로 나눗셈 몫 구하기',
        miniTable: { divisor, cols },
        tableHtml,
      };
    }

    // 6단계: 나눗셈의 몫 구하기 집중 훈련 (나눗셈 가로 등식)
    case 6: {
      const divisor = getRandomInt(3, 9);
      const quotient = getRandomInt(3, 9);
      const dividend = divisor * quotient;
      return {
        q: `${dividend} ÷ ${divisor} = [      ]`,
        ans: quotient,
        format: 'horizontal',
        type: 'division',
        num1: dividend,
        num2: divisor,
        ansNum: quotient,
        desc: '나눗셈 몫 집중 연산',
      };
    }

    default: {
      const divisor = getRandomInt(2, 9);
      const quotient = getRandomInt(2, 9);
      const dividend = divisor * quotient;
      return {
        q: `${dividend} ÷ ${divisor} = [      ]`,
        ans: quotient,
        format: 'horizontal',
        type: 'division',
        num1: dividend,
        num2: divisor,
        ansNum: quotient,
      };
    }
  }
}

// --------------------------------------------------------------------------
// 7~9단계: 3x3 그리드 전용 9문항 종합 생성기
// --------------------------------------------------------------------------
export function generateUnit3Comprehensive9(levelId: number): Array<{
  no: number;
  q: string;
  ans: string | number;
  format?: 'text' | 'vertical' | 'horizontal';
  type?: 'text-quiz' | 'division' | 'addition' | 'subtraction';
  num1?: number;
  num2?: number;
}> {
  if (levelId === 7 || levelId === 8) {
    const usedDiv = new Set<string>();
    const pickDiv = (minD: number, maxD: number, minQ: number, maxQ: number) => {
      let d = getRandomInt(minD, maxD);
      let q = getRandomInt(minQ, maxQ);
      for (let att = 0; att < 35 && usedDiv.has(`${d}_${q}`); att++) {
        d = getRandomInt(minD, maxD);
        q = getRandomInt(minQ, maxQ);
      }
      usedDiv.add(`${d}_${q}`);
      return { d, q, total: d * q };
    };

    const dList: Array<{
      q: string;
      ans: string | number;
      format: 'text' | 'horizontal';
      type: 'text-quiz' | 'division';
      num1?: number;
      num2?: number;
    }> = [];

    if (levelId === 7) {
      // 7단계: 나눗셈의 뜻(포함제 3 + 등분제 3)과 곱셈·나눗셈 관계(3) 종합 9문항
      const itemsIncl = ['구슬', '사과', '쿠키'];
      for (let i = 0; i < 3; i++) {
        const p = pickDiv(3, 8, 3, 8);
        dList.push({
          q: `${itemsIncl[i]} ${p.total}개에서 ${p.d}개씩 덜어내면 몇 번 덜어낼 수 있을까요?`,
          ans: `${p.q}번`,
          format: 'text',
          type: 'text-quiz',
        });
      }
      const itemsPart = ['사탕', '연필', '귤'];
      for (let i = 0; i < 3; i++) {
        const p = pickDiv(3, 8, 3, 9);
        dList.push({
          q: `${itemsPart[i]} ${p.total}개를 ${p.d}명에게 똑같이 나누어 주면 한 명에게 [      ]개씩입니다.`,
          ans: `${p.q}`,
          format: 'text',
          type: 'text-quiz',
        });
      }
      for (let i = 0; i < 3; i++) {
        const p = pickDiv(3, 9, 3, 9);
        const askDivisor = i === 1 && p.d !== p.q;
        dList.push({
          q: askDivisor
            ? `${p.d} × ${p.q} = ${p.total}일 때, ${p.total} ÷ ${p.q} = [      ]입니다.`
            : `${p.d} × ${p.q} = ${p.total}일 때, ${p.total} ÷ ${p.d} = [      ]입니다.`,
          ans: `${askDivisor ? p.d : p.q}`,
          format: 'text',
          type: 'text-quiz',
        });
      }
    } else {
      // 8단계: 곱셈구구로 나눗셈 몫 구하기 종합 9문항 (곱셈식 연계 3 + 가로 나눗셈 6)
      for (let i = 0; i < 3; i++) {
        const p = pickDiv(3, 9, 3, 9);
        dList.push({
          q: `${p.d} × [   ] = ${p.total}이므로 ${p.total} ÷ ${p.d} = [   ]입니다.`,
          ans: `${p.q}`,
          format: 'text',
          type: 'text-quiz',
        });
      }
      for (let k = 0; k < 6; k++) {
        const p = pickDiv(2, 9, 2, 9);
        dList.push({
          q: `${p.total} ÷ ${p.d} = [      ]`,
          ans: p.q,
          format: 'horizontal',
          type: 'division',
          num1: p.total,
          num2: p.d,
        });
      }
    }

    return dList.map((item, idx) => ({
      no: idx + 1,
      q: item.q,
      ans: item.ans,
      format: item.format,
      type: item.type,
      num1: item.num1,
      num2: item.num2,
    }));
  }

  // 9단계: 1, 2, 3단원 총괄 종합 (각 3문제씩 9문항)
  // 1~3번: 1단원 덧셈과 뺄셈 (세로셈)
  // 4~6번: 2단원 평면도형 개념 퀴즈 (풀에서 무작위 3문항)
  // 7~9번: 3단원 나눗셈 연산 (무작위 서로 다른 몫/제수)
  const add1_n1 = getRandomInt(235, 487), add1_n2 = getRandomInt(168, 385);
  const sub1_n1 = getRandomInt(621, 854), sub1_n2 = getRandomInt(185, 396);
  const add2_n1 = getRandomInt(346, 529), add2_n2 = getRandomInt(275, 386);

  const geoPool = [
    { q: '두 점을 곧게 이은 선은 무엇일까요?', ans: '선분' },
    { q: '선분을 양쪽으로 끝없이 늘인 곧은 선은 무엇일까요?', ans: '직선' },
    { q: '종이를 반듯하게 두 번 접었을 때 생기는 각은?', ans: '직각' },
    { q: '한 각이 직각인 삼각형을 무엇이라고 할까요?', ans: '직각삼각형' },
    { q: '네 각이 모두 직각인 사각형은 무엇일까요?', ans: '직사각형' },
    { q: '네 각이 모두 직각이고 네 변의 길이가 모두 같은 사각형은?', ans: '정사각형' },
  ];
  const shuffledGeo = [...geoPool].sort(() => Math.random() - 0.5).slice(0, 3);

  const usedDiv = new Set<string>();
  const usedQuot = new Set<number>();
  const divItems: Array<{ total: number; d: number; q: number }> = [];
  for (let k = 0; k < 3; k++) {
    let d = getRandomInt(2, 9);
    let q = getRandomInt(2, 9);
    for (let att = 0; att < 40 && (usedDiv.has(`${d}_${q}`) || usedQuot.has(q)); att++) {
      d = getRandomInt(2, 9);
      q = getRandomInt(2, 9);
    }
    usedDiv.add(`${d}_${q}`);
    usedQuot.add(q);
    divItems.push({ total: d * q, d, q });
  }

  return [
    // 1단원 3문항 (세로셈)
    { no: 1, q: `${add1_n1} + ${add1_n2} =`, ans: add1_n1 + add1_n2, format: 'vertical', type: 'addition', num1: add1_n1, num2: add1_n2 },
    { no: 2, q: `${sub1_n1} − ${sub1_n2} =`, ans: sub1_n1 - sub1_n2, format: 'vertical', type: 'subtraction', num1: sub1_n1, num2: sub1_n2 },
    { no: 3, q: `${add2_n1} + ${add2_n2} =`, ans: add2_n1 + add2_n2, format: 'vertical', type: 'addition', num1: add2_n1, num2: add2_n2 },
    // 2단원 3문항 (평면도형 개념)
    { no: 4, q: shuffledGeo[0].q, ans: shuffledGeo[0].ans, format: 'text', type: 'text-quiz' },
    { no: 5, q: shuffledGeo[1].q, ans: shuffledGeo[1].ans, format: 'text', type: 'text-quiz' },
    { no: 6, q: shuffledGeo[2].q, ans: shuffledGeo[2].ans, format: 'text', type: 'text-quiz' },
    // 3단원 3문항 (나눗셈 가로 등식)
    { no: 7, q: `${divItems[0].total} ÷ ${divItems[0].d} = [      ]`, ans: divItems[0].q, format: 'horizontal', type: 'division', num1: divItems[0].total, num2: divItems[0].d },
    { no: 8, q: `${divItems[1].total} ÷ ${divItems[1].d} = [      ]`, ans: divItems[1].q, format: 'horizontal', type: 'division', num1: divItems[1].total, num2: divItems[1].d },
    { no: 9, q: `${divItems[2].total} ÷ ${divItems[2].d} = [      ]`, ans: divItems[2].q, format: 'horizontal', type: 'division', num1: divItems[2].total, num2: divItems[2].d },
  ];
}

// --------------------------------------------------------------------------
// Problem 객체 반환 함수 (WorksheetView 및 App에서 사용)
// --------------------------------------------------------------------------
export function generateUnit3DivisionProblems(targetId: string): Problem[] {
  const match = targetId.match(/unit3_3_1_step(\d+)/);
  const levelId = match ? parseInt(match[1], 10) : 1;

  // 7~9단계: 3x3 그리드 9문항 종합
  if (levelId >= 7) {
    const rawList = generateUnit3Comprehensive9(levelId);
    const stageName =
      levelId === 7
        ? '나눗셈 뜻·관계 종합'
        : levelId === 8
        ? '나눗셈 몫 종합'
        : '1·2·3단원 종합';
    const stageSubtitle =
      levelId === 7
        ? '나눗셈의 뜻과 곱셈·나눗셈 관계 종합'
        : levelId === 8
        ? '곱셈구구로 나눗셈 몫 구하기 종합'
        : '1~3단원 총괄 종합 평가';
    return rawList.map((item, idx) => {
      const probNo = idx + 1;
      const isMath = item.format === 'vertical';
      return {
        id: probNo,
        stage: 5,
        stageName,
        stageSubtitle,
        stageColor: 'emerald',
        type: item.type || 'text-quiz',
        format: item.format || 'text',
        questionText: isMath ? undefined : item.q,
        displayStr: item.q,
        answerStr: String(item.ans),
        answer: typeof item.ans === 'number' ? item.ans : undefined,
        num1: item.num1,
        num2: item.num2,
        acceptedAnswers: [String(item.ans), String(item.ans).replace(/\s+/g, '')],
      };
    });
  }

  // 1~6단계: 10문항 2x5 그리드
  const problems: Problem[] = [];

  // [1~2번] 기본 곱셈구구 (2~9단) (가로셈)
  const seenGugudan = new Set<string>();
  for (let i = 1; i <= 2; i++) {
    let raw = generateUnit3Slot1_2(i);
    for (let attempt = 0; attempt < 25 && seenGugudan.has(raw.q); attempt++) {
      raw = generateUnit3Slot1_2(i);
    }
    seenGugudan.add(raw.q);
    problems.push({
      id: i,
      stage: 1,
      stageName: '① 기본 곱셈구구',
      stageSubtitle: raw.desc,
      stageColor: 'amber',
      type: raw.type,
      format: raw.format,
      num1: raw.num1,
      num2: raw.num2,
      answer: raw.ans,
      displayStr: raw.q,
      answerStr: `${raw.ans}`,
    });
  }

  // [3~4번] 빈칸 곱셈구구 (나눗셈 몫 생각 훈련) (가로 빈칸 식)
  for (let i = 3; i <= 4; i++) {
    const raw = generateUnit3Slot3_4(i);
    problems.push({
      id: i,
      stage: 2,
      stageName: '② 빈칸 곱셈',
      stageSubtitle: raw.desc,
      stageColor: 'sky',
      type: raw.type,
      format: raw.format,
      blankPos: raw.blankPos,
      questionText: raw.q,
      displayStr: raw.q,
      answerStr: `${raw.ans}`,
      answer: raw.ans,
      num1: raw.num1,
      num2: raw.num2,
      acceptedAnswers: [`${raw.ans}`],
    });
  }

  // [5~6번] 직전 차시 나눗셈 누적 복습 (1차시만 동수누감·빈칸 곱셈 감각 연결)
  if (levelId <= 1) {
    const subUnit = getRandomInt(2, 6);
    const subCount = getRandomInt(3, 6);
    const total = subUnit * subCount;
    problems.push({
      id: 5,
      stage: 3,
      stageName: '③ 누적 복습',
      stageSubtitle: '같은 수 빼기 (동수누감)',
      stageColor: 'indigo',
      type: 'text-quiz',
      format: 'text',
      questionText: `${total}에서 ${subUnit}씩 덜어 내면 [   ]번 덜어 낼 수 있습니다.`,
      displayStr: `${total}에서 ${subUnit}씩 덜어 내면 [   ]번 덜어 낼 수 있습니다.`,
      answer: subCount,
      answerStr: `${subCount}`,
      acceptedAnswers: [`${subCount}`, `${subCount}번`],
    });
    const raw6 = generateUnit3Slot3_4(4);
    problems.push({
      id: 6,
      stage: 3,
      stageName: '③ 누적 복습',
      stageSubtitle: raw6.desc,
      stageColor: 'indigo',
      type: raw6.type,
      format: raw6.format,
      blankPos: raw6.blankPos,
      questionText: raw6.q,
      displayStr: raw6.q,
      answerStr: `${raw6.ans}`,
      answer: raw6.ans,
      num1: raw6.num1,
      num2: raw6.num2,
      acceptedAnswers: [`${raw6.ans}`],
    });
  } else {
    const seenPrevDiv = new Set<string>();
    for (let i = 5; i <= 6; i++) {
      let raw = generateUnit3TargetQuestion(levelId - 1, i + 2);
      for (let attempt = 0; attempt < 25 && seenPrevDiv.has(raw.q); attempt++) {
        raw = generateUnit3TargetQuestion(levelId - 1, i + 2);
      }
      seenPrevDiv.add(raw.q);
      const isPrevVert = raw.format === 'vertical';
      problems.push({
        id: i,
        stage: 3,
        stageName: '③ 직전 복습',
        stageSubtitle: raw.desc || '직전 차시 나눗셈 복습',
        stageColor: 'indigo',
        type: raw.type,
        format: raw.format,
        questionText: isPrevVert ? undefined : raw.q,
        displayStr: isPrevVert ? `${raw.num1} ÷ ${raw.num2}` : raw.q,
        num1: raw.num1,
        num2: raw.num2,
        answer: typeof raw.ans === 'number' ? raw.ans : undefined,
        answerStr: String(raw.ans),
        acceptedAnswers: [String(raw.ans), String(raw.ans).replace(/\s+/g, '')],
        miniTable: raw.miniTable,
        tableHtml: raw.tableHtml,
      });
    }
  }

  // [7~10번] 3단원 당일 나눗셈 목표
  const seenTargets = new Set<string>();
  for (let i = 7; i <= 10; i++) {
    let raw = generateUnit3TargetQuestion(levelId, i);
    for (let attempt = 0; attempt < 30 && seenTargets.has(raw.q); attempt++) {
      raw = generateUnit3TargetQuestion(levelId, i);
    }
    seenTargets.add(raw.q);
    const stageNo = (i <= 8 ? 4 : 5) as ProblemStage;
    const isVertical = raw.format === 'vertical';

    problems.push({
      id: i,
      stage: stageNo,
      stageName: i <= 8 ? '④ 오늘 나눗셈' : '⑤ 오늘 나눗셈',
      stageSubtitle: raw.desc || '당일 나눗셈 연산 목표',
      stageColor: 'rose',
      type: raw.type,
      format: raw.format,
      questionText: isVertical ? undefined : raw.q,
      displayStr: isVertical ? `${raw.num1} ÷ ${raw.num2}` : `${raw.num1 ?? ''} ÷ ${raw.num2 ?? ''} =`,
      answerStr: String(raw.ans),
      answer: typeof raw.ans === 'number' ? raw.ans : undefined,
      num1: raw.num1,
      num2: raw.num2,
      acceptedAnswers: [String(raw.ans), String(raw.ans).replace(/\s+/g, '')],
      miniTable: (raw as any).miniTable,
      tableHtml: (raw as any).tableHtml,
    });
  }

  return problems;
}
