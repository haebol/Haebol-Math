/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis, ProblemStage, MathVisualSpec } from '../types/math';

/* ==========================================================================
   해볼누적연산 | 3학년 1학기 5단원 [길이와 시간] 최종 전용 모듈
   - 1~8단계 (기본 10문항, 2x5 그리드):
     * 1~2번: 선수 기초 셈 (60 보수/덧셈 예열)
     * 3~4번: 3단원 누적 복습 (가로나눗셈 전담)
     * 5~6번: 4단원 누적 복습 (두×한 곱셈 전담)
     * 7~10번: 5단원 당일 목표 (가로 등식형 빈칸)
   - 9~12단계 (종합 9문항, 3x3 그리드):
     * 9단계: 길이 단위 종합
     * 10단계: 시계 읽기 종합 (인라인 SVG 3바늘 정밀 시계)
     * 11단계: 시간 단위 종합 (연산 및 변환)
     * 12단계: 5단원 길이와 시간 총괄 종합
   ========================================================================== */

export const Unit5LengthTimeData = {
  unitId: '3-1-5',
  unitTitle: '5. 길이와 시간',
  levels: [
    { id: 1, title: '① 몇 cm 몇 mm' },
    { id: 2, title: '② 몇 km 몇 m' },
    { id: 3, title: '③ 길이와 거리 어림' },
    { id: 4, title: '④ 몇 분 몇 초' },
    { id: 5, title: '⑤ 시간 덧셈 · 올림 없음' },
    { id: 6, title: '⑥ 시간 뺄셈 · 내림 없음' },
    { id: 7, title: '⑦ 시간 덧셈 · 올림 있음' },
    { id: 8, title: '⑧ 시간 뺄셈 · 내림 있음' },
    { id: 9, title: '⑨ [종합] 길이 단위' },
    { id: 10, title: '⑩ [종합] 시계 읽기' },
    { id: 11, title: '⑪ [종합] 시간 단위' },
    { id: 12, title: '⑫ [종합] 5단원 길이와 시간 총괄' },
  ],
};

export const UNIT5_3_1_STEPS: TargetAnalysis[] = Unit5LengthTimeData.levels.map((lvl) => ({
  id: `unit5_3_1_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 105, // 3-1 5단원 고유 번호
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.title.replace(/^[①-⑫\d.]+\s*/, ''),
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.title,
  example: lvl.title,
  prerequisiteDescription: '선수 기초셈(1~2번), 3단원 나눗셈 누적(3~4번), 4단원 곱셈 누적(5~6번)',
  prerequisiteRule: {
    stage4Type: `unit5_3_1_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.title,
    subtractionBorrowing: false,
  },
}));

// 난수 유틸 함수
export function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// --------------------------------------------------------------------------
// 1~2번 슬롯: 선수 기초 연산 (60 보수 만들기 & 시간 기초 덧셈)
// --------------------------------------------------------------------------
export function generateUnit5Slot1_2(slotNo: number): { q: string; ans: number; displayStr: string } {
  if (slotNo === 1) {
    // 60 보수 (초/분 올림 대비)
    const base = getRandomInt(10, 50);
    return {
      q: `${base} + [  ] = 60`,
      ans: 60 - base,
      displayStr: `${base} + [  ] = 60`,
    };
  } else {
    // 60 미만 두 자리수 가로 덧셈
    const a = getRandomInt(15, 35);
    const b = getRandomInt(10, 25);
    return {
      q: `${a} + ${b} = [  ]`,
      ans: a + b,
      displayStr: `${a} + ${b} = [  ]`,
    };
  }
}

// --------------------------------------------------------------------------
// 7~10번 슬롯: 1~8단계 당일 목표 (가로 등식형 빈칸)
// --------------------------------------------------------------------------
export function generateUnit5TargetQuestion(levelId: number, slotNo: number): {
  q: string;
  ans: string | number;
  unit?: string;
  customHtml?: string;
  mathVisual?: MathVisualSpec;
} {
  switch (levelId) {
    case 1: { // ① 몇 cm 몇 mm (1cm = 10mm)
      const cm = slotNo === 7 ? getRandomInt(2, 5) : getRandomInt(2, 9);
      const mm = getRandomInt(1, 9);
      if (slotNo === 7) {
        const total = cm * 10 + mm;
        return {
          q: `자의 눈금을 보고 색연필의 길이를 쓰세요.\n[  ]cm [  ]mm`,
          ans: `${cm}, ${mm}`,
          mathVisual: { kind: 'ruler', totalMm: total, itemLabel: '색연필' },
        };
      }
      if (slotNo % 2 === 1) {
        return {
          q: `${cm}cm ${mm}mm = [    ] mm`,
          ans: cm * 10 + mm,
          unit: 'mm',
        };
      } else {
        const total = cm * 10 + mm;
        return {
          q: `${total}mm = [  ]cm [  ]mm`,
          ans: `${cm}, ${mm}`,
        };
      }
    }

    case 2: { // ② 몇 km 몇 m (1km = 1000m)
      const km = getRandomInt(1, 6);
      const m = getRandomInt(1, 9) * 100 + getRandomInt(1, 9) * 10;
      if (slotNo % 2 === 1) {
        return {
          q: `${km}km ${m}m = [      ] m`,
          ans: km * 1000 + m,
          unit: 'm',
        };
      } else {
        const total = km * 1000 + m;
        return {
          q: `${total}m = [  ]km [    ]m`,
          ans: `${km}, ${m}`,
        };
      }
    }

    case 3: { // ③ 길이와 거리 어림 (알맞은 단위 고르기)
      const items = [
        { obj: '지우개의 두께', val: 8, unit: 'mm', cand: 'mm' },
        { obj: '수학책의 긴 쪽', val: 26, unit: 'cm', cand: 'cm' },
        { obj: '교실 문의 높이', val: 2, unit: 'm', cand: 'm' },
        { obj: '학교에서 시청까지의 거리', val: 3, unit: 'km', cand: 'km' },
        { obj: '동전의 두께', val: 2, unit: 'mm', cand: 'mm' },
        { obj: '내 발의 길이', val: 22, unit: 'cm', cand: 'cm' },
        { obj: '연필 한 자루의 길이', val: 17, unit: 'cm', cand: 'cm' },
        { obj: '운동장 한 바퀴의 길이', val: 200, unit: 'm', cand: 'm' },
      ];
      const item = items[getRandomInt(0, items.length - 1)];
      return {
        q: `${item.obj} : 약 ${item.val} [  ] (cm / mm / m / km)`,
        ans: item.cand,
      };
    }

    case 4: { // ④ 몇 분 몇 초 (1분 = 60초)
      const min = getRandomInt(1, 4);
      const sec = getRandomInt(5, 55);
      if (slotNo % 2 === 1) {
        return {
          q: `${min}분 ${sec}초 = [    ] 초`,
          ans: min * 60 + sec,
          unit: '초',
        };
      } else {
        const total = min * 60 + sec;
        return {
          q: `${total}초 = [  ]분 [  ]초`,
          ans: `${min}, ${sec}`,
        };
      }
    }

    case 5: { // ⑤ 시간 덧셈 · 올림 없음
      const h1 = getRandomInt(1, 5);
      const m1 = getRandomInt(10, 25);
      const h2 = getRandomInt(1, 4);
      const m2 = getRandomInt(10, 25);
      return {
        q: `${h1}시간 ${m1}분 + ${h2}시간 ${m2}분 = [  ]시간 [  ]분`,
        ans: `${h1 + h2}, ${m1 + m2}`,
      };
    }

    case 6: { // ⑥ 시간 뺄셈 · 내림 없음
      const h1 = getRandomInt(4, 8);
      const m1 = getRandomInt(35, 55);
      const h2 = getRandomInt(1, 3);
      const m2 = getRandomInt(10, 30);
      return {
        q: `${h1}시간 ${m1}분 − ${h2}시간 ${m2}분 = [  ]시간 [  ]분`,
        ans: `${h1 - h2}, ${m1 - m2}`,
      };
    }

    case 7: { // ⑦ 시간 덧셈 · 올림 있음 (분 합 ≥ 60)
      const h1 = getRandomInt(1, 4);
      const m1 = getRandomInt(35, 50);
      const h2 = getRandomInt(1, 3);
      const m2 = getRandomInt(25, 45);
      const totM = m1 + m2;
      const resH = h1 + h2 + Math.floor(totM / 60);
      const resM = totM % 60;
      return {
        q: `${h1}시간 ${m1}분 + ${h2}시간 ${m2}분 = [  ]시간 [  ]분`,
        ans: `${resH}, ${resM}`,
      };
    }

    case 8: { // ⑧ 시간 뺄셈 · 내림 있음 (분 차 < 0)
      const h1 = getRandomInt(3, 7);
      const m1 = getRandomInt(10, 25);
      const h2 = getRandomInt(1, 2);
      const m2 = getRandomInt(35, 55);
      const resH = h1 - 1 - h2;
      const resM = m1 + 60 - m2;
      return {
        q: `${h1}시간 ${m1}분 − ${h2}시간 ${m2}분 = [  ]시간 [  ]분`,
        ans: `${resH}, ${resM}`,
      };
    }

    default:
      return {
        q: `1cm = [  ]mm`,
        ans: 10,
      };
  }
}

// --------------------------------------------------------------------------
// 9~12단계 종합 (9문항 전담 생성기)
// --------------------------------------------------------------------------
export function generateUnit5ReviewQuestion(levelId: number, slotNo: number): {
  q: string;
  ans: string | number;
  customHtml?: string;
  mathVisual?: MathVisualSpec;
  stageName: string;
  subtitle: string;
} {
  switch (levelId) {
    case 9: { // ⑨ 길이 단위 종합 (1~3단계 통합)
      const sub = slotNo % 3;
      if (sub === 1) {
        const c = getRandomInt(3, 8);
        const m = getRandomInt(2, 8);
        return {
          q: `${c}cm ${m}mm = [    ] mm`,
          ans: c * 10 + m,
          stageName: '길이 변환',
          subtitle: 'cm와 mm 변환',
        };
      } else if (sub === 2) {
        const k = getRandomInt(1, 5);
        const m = getRandomInt(15, 85) * 10;
        return {
          q: `${k}km ${m}m = [      ] m`,
          ans: k * 1000 + m,
          stageName: '거리 변환',
          subtitle: 'km와 m 변환',
        };
      } else {
        const candidates = [
          { q: '운동장 한 바퀴의 둘레 : 약 200 [  ]', ans: 'm' },
          { q: '동전의 두께 : 약 2 [  ]', ans: 'mm' },
          { q: '연필의 길이 : 약 15 [  ]', ans: 'cm' },
          { q: '서울에서 부산까지의 거리 : 약 400 [  ]', ans: 'km' },
          { q: '지우개의 두께 : 약 8 [  ]', ans: 'mm' },
          { q: '교실 문의 높이 : 약 2 [  ]', ans: 'm' },
        ];
        const pick = candidates[getRandomInt(0, candidates.length - 1)];
        return {
          q: pick.q,
          ans: pick.ans,
          stageName: '단위 어림',
          subtitle: '상황에 알맞은 단위',
        };
      }
    }

    case 10: { // ⑩ 시계 읽기 종합 (MathVisualSpec 3바늘 정밀 시계)
      const h = getRandomInt(1, 12);
      const m = getRandomInt(0, 11) * 5 + getRandomInt(0, 4); // 0~59분
      const s = getRandomInt(0, 11) * 5; // 0, 5, 10, ... 초
      return {
        q: `[    ]시 [    ]분 [    ]초`,
        ans: `${h}시 ${m}분 ${s}초`,
        mathVisual: { kind: 'clock', hour: h, minute: m, second: s },
        stageName: '시계 읽기',
        subtitle: '시, 분, 초 읽기',
      };
    }

    case 11: { // ⑪ 시간 단위 종합 (4~8단계 통합)
      const mode = slotNo % 4;
      if (mode === 1) {
        // 초-분 변환
        const mi = getRandomInt(2, 5);
        const se = getRandomInt(10, 50);
        return {
          q: `${mi}분 ${se}초 = [    ] 초`,
          ans: mi * 60 + se,
          stageName: '시간 변환',
          subtitle: '분-초 변환',
        };
      } else if (mode === 2) {
        // 덧셈 (올림 있음)
        const h1 = getRandomInt(1, 3);
        const m1 = getRandomInt(40, 55);
        const h2 = getRandomInt(1, 2);
        const m2 = getRandomInt(25, 45);
        const tot = m1 + m2;
        return {
          q: `${h1}시간 ${m1}분 + ${h2}시간 ${m2}분 = [  ]시간 [  ]분`,
          ans: `${h1 + h2 + Math.floor(tot / 60)}, ${tot % 60}`,
          stageName: '시간 덧셈',
          subtitle: '올림이 있는 시간 덧셈',
        };
      } else {
        // 뺄셈 (내림 있음)
        const h1 = getRandomInt(3, 6);
        const m1 = getRandomInt(10, 20);
        const h2 = getRandomInt(1, 2);
        const m2 = getRandomInt(30, 50);
        return {
          q: `${h1}시간 ${m1}분 − ${h2}시간 ${m2}분 = [  ]시간 [  ]분`,
          ans: `${h1 - 1 - h2}, ${m1 + 60 - m2}`,
          stageName: '시간 뺄셈',
          subtitle: '내림이 있는 시간 뺄셈',
        };
      }
    }

    case 12: // ⑫ 5단원 길이와 시간 총괄 종합
    default: {
      const type = slotNo % 4;
      if (type === 1) {
        // 길이 변환
        const c = getRandomInt(4, 9);
        const m = getRandomInt(3, 7);
        return {
          q: `${c}cm ${m}mm = [    ] mm`,
          ans: c * 10 + m,
          stageName: '길이 총괄',
          subtitle: '길이 단위 변환',
        };
      } else if (type === 2) {
        // 시계 읽기
        const h = getRandomInt(1, 12);
        const m = getRandomInt(1, 11) * 5;
        const s = getRandomInt(0, 6) * 10;
        return {
          q: `[    ]시 [    ]분 [    ]초`,
          ans: `${h}시 ${m}분 ${s}초`,
          mathVisual: { kind: 'clock', hour: h, minute: m, second: s },
          stageName: '시계 총괄',
          subtitle: '시침·분침·초침 정밀 읽기',
        };
      } else if (type === 3) {
        // 시간 덧셈
        const h1 = getRandomInt(1, 3);
        const m1 = getRandomInt(35, 50);
        const h2 = getRandomInt(1, 2);
        const m2 = getRandomInt(25, 40);
        const tot = m1 + m2;
        return {
          q: `${h1}시간 ${m1}분 + ${h2}시간 ${m2}분 = [  ]시간 [  ]분`,
          ans: `${h1 + h2 + Math.floor(tot / 60)}, ${tot % 60}`,
          stageName: '시간 계산',
          subtitle: '올림이 있는 덧셈',
        };
      } else {
        // 시간 뺄셈
        const h1 = getRandomInt(4, 7);
        const m1 = getRandomInt(10, 25);
        const h2 = getRandomInt(1, 2);
        const m2 = getRandomInt(35, 50);
        return {
          q: `${h1}시간 ${m1}분 − ${h2}시간 ${m2}분 = [  ]시간 [  ]분`,
          ans: `${h1 - 1 - h2}, ${m1 + 60 - m2}`,
          stageName: '시간 계산',
          subtitle: '내림이 있는 뺄셈',
        };
      }
    }
  }
}

// --------------------------------------------------------------------------
// 5단원 최종 문제 생성 및 학습지 조립 메인 함수
// --------------------------------------------------------------------------
export function generateUnit5LengthTimeProblems(targetIdOrLevel: string | number = 1): Problem[] {
  const levelNumber = typeof targetIdOrLevel === 'number'
    ? targetIdOrLevel
    : parseInt(targetIdOrLevel.replace('unit5_3_1_step', ''), 10) || 1;

  const problems: Problem[] = [];

  // [9~12단계] 종합 모드 (9문항, 3x3 그리드)
  if (levelNumber >= 9) {
    const currentTitle = Unit5LengthTimeData.levels.find(l => l.id === levelNumber)?.title || '길이와 시간 종합';
    const seenReview = new Set<string>();
    for (let i = 1; i <= 9; i++) {
      let raw = generateUnit5ReviewQuestion(levelNumber, i);
      const keyOf = (r: typeof raw) => `${r.q}|${r.ans}|${r.mathVisual ? JSON.stringify(r.mathVisual) : ''}`;
      for (let att = 0; att < 30 && seenReview.has(keyOf(raw)); att++) {
        raw = generateUnit5ReviewQuestion(levelNumber, i);
      }
      seenReview.add(keyOf(raw));
      const stage = (Math.ceil(i / 3) + 1) as ProblemStage;
      problems.push({
        id: i,
        stage: stage,
        stageName: raw.stageName,
        stageSubtitle: raw.subtitle || currentTitle,
        stageColor: i <= 3 ? 'emerald' : i <= 6 ? 'blue' : 'purple',
        type: 'wordProblem',
        format: 'horizontal',
        num1: i,
        num2: levelNumber,
        answer: typeof raw.ans === 'number' ? raw.ans : 0,
        displayStr: raw.q,
        answerStr: String(raw.ans),
        customSvg: raw.customHtml,
        mathVisual: raw.mathVisual,
      });
    }
    return problems;
  }

  // [1~8단계] 기본 모드 (10문항, 2x5 그리드 — Track 2 측정 단원 표준)
  // 1~3단계(길이): 10·100·1000 자릿값 + 1m=100cm 기초
  // 4~8단계(시간): 60 보수 + 60 미만 덧셈 + 5단 곱셈(분·초 읽기) + 60±□
  const isLengthStep = levelNumber <= 3;

  if (isLengthStep) {
    // 1번: 10이 k개 / 100이 k개 (mm↔cm, cm↔m 자릿값 직결)
    const k1 = getRandomInt(2, 9);
    const useHundred = Math.random() < 0.5;
    problems.push({
      id: 1,
      stage: 1 as ProblemStage,
      stageName: '① 길이 선수',
      stageSubtitle: '10·100 자릿값 예열',
      stageColor: 'amber',
      type: 'wordProblem',
      format: 'horizontal',
      num1: 0,
      num2: 0,
      answer: useHundred ? k1 * 100 : k1 * 10,
      displayStr: useHundred ? `100이 ${k1}개이면 [   ]` : `10이 ${k1}개이면 [   ]`,
      answerStr: `${useHundred ? k1 * 100 : k1 * 10}`,
    });

    // 2번: 1000 단위 자릿값 덧셈 (km↔m 1000진법 직결)
    const kmBase = getRandomInt(1, 5) * 1000;
    const mAdd = getRandomInt(1, 8) * 100;
    problems.push({
      id: 2,
      stage: 1 as ProblemStage,
      stageName: '① 길이 선수',
      stageSubtitle: '1000 단위 자릿값 예열',
      stageColor: 'amber',
      type: 'addition',
      format: 'horizontal',
      num1: kmBase,
      num2: mAdd,
      answer: kmBase + mAdd,
      displayStr: `${kmBase} + ${mAdd} =`,
      answerStr: `${kmBase + mAdd}`,
    });

    // 3번: 2학년 길이 선수 (1 m = 100 cm 변환)
    const meters = getRandomInt(2, 7);
    problems.push({
      id: 3,
      stage: 2 as ProblemStage,
      stageName: '② 2학년 길이',
      stageSubtitle: 'm → cm 기본 변환',
      stageColor: 'sky',
      type: 'wordProblem',
      format: 'horizontal',
      num1: 0,
      num2: 0,
      answer: meters * 100,
      displayStr: `${meters} m = [   ] cm`,
      answerStr: `${meters * 100}`,
    });

    // 4번: 몇백 + 몇십 / 몇백 − 몇십 (길이 계산 예열)
    const hA = getRandomInt(2, 6) * 100;
    const tB = getRandomInt(2, 8) * 10;
    problems.push({
      id: 4,
      stage: 2 as ProblemStage,
      stageName: '② 2학년 길이',
      stageSubtitle: '몇백과 몇십의 덧셈',
      stageColor: 'sky',
      type: 'addition',
      format: 'horizontal',
      num1: hA,
      num2: tB,
      answer: hA + tB,
      displayStr: `${hA} + ${tB} =`,
      answerStr: `${hA + tB}`,
    });
  } else {
    // 4~8단계(시간): 1~2번 60 보수 / 60 미만 덧셈
    for (let i = 1; i <= 2; i++) {
      const raw = generateUnit5Slot1_2(i);
      problems.push({
        id: i,
        stage: 1 as ProblemStage,
        stageName: '① 시간 선수',
        stageSubtitle: i === 1 ? '60 보수 만들기 예열' : '60 미만 두 수의 덧셈',
        stageColor: 'amber',
        type: 'addition',
        format: 'horizontal',
        num1: 0,
        num2: 0,
        answer: raw.ans,
        displayStr: raw.displayStr,
        answerStr: `${raw.ans}`,
      });
    }

    // 3번: 5단 곱셈 (시계 분·초 눈금 읽기 직결)
    const fiveN = getRandomInt(2, 11);
    problems.push({
      id: 3,
      stage: 2 as ProblemStage,
      stageName: '② 시간 선수',
      stageSubtitle: '5단 곱셈 (분·초 눈금)',
      stageColor: 'sky',
      type: 'multiplication',
      format: 'horizontal',
      num1: 5,
      num2: fiveN,
      answer: 5 * fiveN,
      displayStr: `5 × ${fiveN} =`,
      answerStr: `${5 * fiveN}`,
    });

    // 4번: 60 + □ / 60 − □ (시간 받아올림·받아내림 직결)
    const useSub = Math.random() < 0.5;
    const delta = [10, 15, 20, 25, 30, 35, 40][getRandomInt(0, 6)];
    problems.push({
      id: 4,
      stage: 2 as ProblemStage,
      stageName: '② 시간 선수',
      stageSubtitle: useSub ? '60에서 빼기 (받아내림)' : '60에 더하기 (분·초 변환)',
      stageColor: 'sky',
      type: useSub ? 'subtraction' : 'addition',
      format: 'horizontal',
      num1: 60,
      num2: delta,
      answer: useSub ? 60 - delta : 60 + delta,
      displayStr: useSub ? `60 − ${delta} =` : `60 + ${delta} =`,
      answerStr: `${useSub ? 60 - delta : 60 + delta}`,
    });
  }

  // [5~6번] 직전 차시 길이·시간 누적 복습 (1차시만 2학년 m↔cm 변환 복습)
  if (levelNumber <= 1) {
    const m1 = getRandomInt(1, 5);
    const cm1 = getRandomInt(10, 80);
    const cmTotal = getRandomInt(2, 6) * 100 + getRandomInt(1, 8) * 10;
    problems.push(
      {
        id: 5,
        stage: 3 as ProblemStage,
        stageName: '③ 누적 복습',
        stageSubtitle: 'm·cm → cm 변환 복습',
        stageColor: 'indigo',
        type: 'wordProblem',
        format: 'horizontal',
        num1: 5,
        num2: 0,
        answer: m1 * 100 + cm1,
        displayStr: `${m1} m ${cm1} cm = [   ] cm`,
        answerStr: `${m1 * 100 + cm1}`,
      },
      {
        id: 6,
        stage: 3 as ProblemStage,
        stageName: '③ 누적 복습',
        stageSubtitle: 'cm → m·cm 변환 복습',
        stageColor: 'indigo',
        type: 'wordProblem',
        format: 'horizontal',
        num1: 6,
        num2: 0,
        answer: 0,
        displayStr: `${cmTotal} cm = [  ] m [  ] cm`,
        answerStr: `${Math.floor(cmTotal / 100)} m ${cmTotal % 100} cm`,
      }
    );
  } else {
    const seenPrev = new Set<string>();
    for (let i = 5; i <= 6; i++) {
      let raw = generateUnit5TargetQuestion(levelNumber - 1, i + 2);
      for (let att = 0; att < 15 && seenPrev.has(raw.q); att++) {
        raw = generateUnit5TargetQuestion(levelNumber - 1, i + 2);
      }
      seenPrev.add(raw.q);
      problems.push({
        id: i,
        stage: 3 as ProblemStage,
        stageName: '③ 직전 복습',
        stageSubtitle: '직전 차시 길이·시간 복습',
        stageColor: 'indigo',
        type: 'wordProblem',
        format: 'horizontal',
        num1: i,
        num2: levelNumber - 1,
        answer: typeof raw.ans === 'number' ? raw.ans : 0,
        displayStr: raw.q,
        answerStr: String(raw.ans),
        mathVisual: raw.mathVisual,
      });
    }
  }

  // [7~10번] 5단원 당일 목표 (가로 등식형 빈칸, 중복 방지)
  const currentLevel = Unit5LengthTimeData.levels.find(l => l.id === levelNumber);
  const currentTitle = currentLevel ? currentLevel.title : '오늘 길이와 시간 목표';
  const seenTargets = new Set<string>();
  for (let i = 7; i <= 10; i++) {
    let raw = generateUnit5TargetQuestion(levelNumber, i);
    for (let att = 0; att < 15 && seenTargets.has(raw.q); att++) {
      raw = generateUnit5TargetQuestion(levelNumber, i);
    }
    seenTargets.add(raw.q);
    const stageNo = (i <= 8 ? 4 : 5) as ProblemStage;
    problems.push({
      id: i,
      stage: stageNo,
      stageName: i <= 8 ? '④ 오늘 길이·시간' : '⑤ 오늘 길이·시간',
      stageSubtitle: currentTitle,
      stageColor: 'emerald',
      type: 'wordProblem',
      format: 'horizontal',
      num1: i,
      num2: levelNumber,
      answer: typeof raw.ans === 'number' ? raw.ans : 0,
      displayStr: raw.q,
      answerStr: String(raw.ans),
      mathVisual: raw.mathVisual,
    });
  }

  return problems;
}
