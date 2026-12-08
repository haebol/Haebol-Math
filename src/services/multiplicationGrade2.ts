/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis } from '../types/math';

export interface MultiplicationItem {
  id: number;
  sectionNum: number;
  type: 'addition' | 'multiplication' | 'blank';
  displayStr: string;   // e.g. "0 + 2 =" or "2 × 3 =" or "2 × □ = 8"
  formulaHtml?: string;
  blankPart?: 'num1' | 'num2' | 'answer';
  num1?: number;
  num2?: number;
  product?: number;
  op?: '+' | '×';
  answer: string | number;
  acceptedAnswers: string[];
}

export interface MultiplicationSection {
  sectionId: number;
  title: string;       // e.g. "① 2씩 더하기"
  subTitle?: string;   // e.g. "덧셈으로 곱셈의 원리 연결"
  badge: string;
  items: MultiplicationItem[];
}

export interface Grade2WorksheetData {
  targetId: string;
  gradeTerm: '2-2';
  unitId: 2;
  unitName: string;
  stepNumber: 1 | 2;
  stepTitle: string;
  subTitle: string;
  dan?: number;
  subStep?: number;
  layoutGrid: '2x3' | '2x2' | 'custom';
  sections: MultiplicationSection[];
  totalProblemCount: number;
}

// --------------------------------------------------------------------------
// 제2단계 누적 구구단 프리셋 목록 (교사가 쉽게 조합을 추가/수정 가능)
// --------------------------------------------------------------------------
export interface CumulativeDanPreset {
  id: string;
  title: string;
  stageGroup: '초반' | '중반' | '후반';
  dans: number[];
  description: string;
}

export const CUMULATIVE_DAN_PRESETS: CumulativeDanPreset[] = [
  // 초반
  { id: 'g2_s2_2_5', title: '2 · 5단 묶음', stageGroup: '초반', dans: [2, 5], description: '쉽게 익히는 2단과 5단의 누적 훈련' },
  { id: 'g2_s2_3_4', title: '3 · 4단 묶음', stageGroup: '초반', dans: [3, 4], description: '3단과 4단 혼합 연산 집중' },
  { id: 'g2_s2_6_7', title: '6 · 7단 묶음', stageGroup: '초반', dans: [6, 7], description: '난도가 올라가는 6단과 7단 집중 훈련' },
  { id: 'g2_s2_8_9', title: '8 · 9단 묶음', stageGroup: '초반', dans: [8, 9], description: '큰 수 구구단 8단과 9단 집중' },
  // 중반
  { id: 'g2_s2_678', title: '6 · 7 · 8단 묶음', stageGroup: '중반', dans: [6, 7, 8], description: '중상위 구구단 3개 단 동시 회상' },
  { id: 'g2_s2_789', title: '7 · 8 · 9단 묶음', stageGroup: '중반', dans: [7, 8, 9], description: '가장 헷갈리기 쉬운 7·8·9단 집중' },
  // 종합
  { id: 'g2_s2_2345', title: '[종합] 2~5단', stageGroup: '후반', dans: [2, 3, 4, 5], description: '전반부 2~5단 종합 누적' },
  { id: 'g2_s2_6789', title: '[종합] 6~9단', stageGroup: '후반', dans: [6, 7, 8, 9], description: '후반부 6~9단 종합 누적' },
  { id: 'g2_s2_blank', title: '[종합] 빈칸(□) 구구단 집중', stageGroup: '후반', dans: [2, 3, 4, 5, 6, 7, 8, 9], description: '6~9단 비중을 높인 나눗셈 예비 빈칸(□) 구구단 30문항' },
  { id: 'g2_s2_all', title: '[종합] 2 ~ 9단 전체', stageGroup: '후반', dans: [2, 3, 4, 5, 6, 7, 8, 9], description: '구구단 전체 마스터 완성형' },
];

// Helper: shuffle
function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// --------------------------------------------------------------------------
// 제1단계: 한 단씩 익히기 문항 생성 (1/2/3 세부단계)
// --------------------------------------------------------------------------
export function generateStep1Worksheet(dan: number, subStep: 1 | 2 | 3): Grade2WorksheetData {
  let sections: MultiplicationSection[] = [];
  let layoutGrid: '2x3' | '2x2' = '2x3';
  let subTitle = '';
  let globalId = 1;

  if (subStep === 1) {
    // 1단계: N × 1 ~ N × 5 (총 30문제, 6개 영역 각 5문제)
    // 1000046467.jpg 레이아웃 완벽 일치:
    // 좌1: N씩 더하기 / 우1: N단 구구단(순서대로)
    // 좌2: 반전 구구단 / 우2: 거꾸로 구구단
    // 좌3: 랜덤 구구단 / 우3: 빈칸 구구단
    subTitle = `${dan}단 앞부분 (~ ${dan}×5)`;
    layoutGrid = '2x3';

    // 1. N씩 더하기 (0+N, N+N, 2N+N, 3N+N, 4N+N)
    const addItems: MultiplicationItem[] = [];
    for (let k = 0; k < 5; k++) {
      const num1 = k * dan;
      const num2 = dan;
      const ans = num1 + num2;
      addItems.push({
        id: globalId++,
        sectionNum: 1,
        type: 'addition',
        displayStr: `${num1} + ${num2} = `,
        num1,
        num2,
        answer: ans,
        acceptedAnswers: [ans.toString()],
      });
    }

    // 2. 순서대로 구구단 (N×1 ~ N×5)
    const orderItems: MultiplicationItem[] = [];
    for (let k = 1; k <= 5; k++) {
      const ans = dan * k;
      orderItems.push({
        id: globalId++,
        sectionNum: 2,
        type: 'multiplication',
        displayStr: `${dan} × ${k} = `,
        num1: dan,
        num2: k,
        answer: ans,
        acceptedAnswers: [ans.toString()],
      });
    }

    // 3. 반전 구구단 (1×N ~ 5×N)
    const reverseOrderItems: MultiplicationItem[] = [];
    for (let k = 1; k <= 5; k++) {
      const ans = k * dan;
      reverseOrderItems.push({
        id: globalId++,
        sectionNum: 3,
        type: 'multiplication',
        displayStr: `${k} × ${dan} = `,
        num1: k,
        num2: dan,
        answer: ans,
        acceptedAnswers: [ans.toString()],
      });
    }

    // 4. 거꾸로 구구단 (N×5 ~ N×1)
    const descOrderItems: MultiplicationItem[] = [];
    for (let k = 5; k >= 1; k--) {
      const ans = dan * k;
      descOrderItems.push({
        id: globalId++,
        sectionNum: 4,
        type: 'multiplication',
        displayStr: `${dan} × ${k} = `,
        num1: dan,
        num2: k,
        answer: ans,
        acceptedAnswers: [ans.toString()],
      });
    }

    // 5. 랜덤 구구단 (1~5 섞기)
    const randomMultipliers = shuffle([1, 2, 3, 4, 5]);
    const randomItems: MultiplicationItem[] = randomMultipliers.map(k => {
      const ans = dan * k;
      return {
        id: globalId++,
        sectionNum: 5,
        type: 'multiplication',
        displayStr: `${dan} × ${k} = `,
        num1: dan,
        num2: k,
        answer: ans,
        acceptedAnswers: [ans.toString()],
      };
    });

    // 6. 빈칸 구구단 (1~5 섞기, N × □ = Ans 형태)
    const blankMultipliers = shuffle([1, 2, 3, 4, 5]);
    const blankItems: MultiplicationItem[] = blankMultipliers.map(k => {
      const ans = dan * k;
      return {
        id: globalId++,
        sectionNum: 6,
        type: 'blank',
        displayStr: `${dan} × □ = ${ans}`,
        blankPart: 'num2',
        num1: dan,
        num2: k,
        product: ans,
        op: '×',
        answer: k,
        acceptedAnswers: [k.toString()],
      };
    });

    sections = [
      { sectionId: 1, title: `① ${dan}씩 더하기`, subTitle: '', badge: '덧셈', items: addItems },
      { sectionId: 2, title: `② ${dan}단 구구단`, subTitle: '', badge: '순서대로', items: orderItems },
      { sectionId: 3, title: `③ 반전 구구단`, subTitle: '', badge: '반전', items: reverseOrderItems },
      { sectionId: 4, title: `④ 거꾸로 구구단`, subTitle: '', badge: '거꾸로', items: descOrderItems },
      { sectionId: 5, title: `⑤ 랜덤 구구단`, subTitle: '', badge: '랜덤', items: randomItems },
      { sectionId: 6, title: `⑥ 빈칸 구구단`, subTitle: '', badge: '빈칸', items: blankItems },
    ];

  } else if (subStep === 2) {
    // 2단계: N × 6 ~ N × 9 (총 24문제, 6개 영역 각 4문제)
    subTitle = `${dan}단 뒷부분 (~ ${dan}×9)`;
    layoutGrid = '2x3';

    // 1. N씩 더하기 (6~9에 해당하는 덧셈: (k-1)*N + N)
    const addItems: MultiplicationItem[] = [];
    for (let k = 6; k <= 9; k++) {
      const num1 = (k - 1) * dan;
      const num2 = dan;
      const ans = num1 + num2;
      addItems.push({
        id: globalId++,
        sectionNum: 1,
        type: 'addition',
        displayStr: `${num1} + ${num2} = `,
        num1,
        num2,
        answer: ans,
        acceptedAnswers: [ans.toString()],
      });
    }

    // 2. 순서대로 구구단 (N×6 ~ N×9)
    const orderItems: MultiplicationItem[] = [];
    for (let k = 6; k <= 9; k++) {
      const ans = dan * k;
      orderItems.push({
        id: globalId++,
        sectionNum: 2,
        type: 'multiplication',
        displayStr: `${dan} × ${k} = `,
        num1: dan,
        num2: k,
        answer: ans,
        acceptedAnswers: [ans.toString()],
      });
    }

    // 3. 반전 구구단 (6×N ~ 9×N)
    const reverseOrderItems: MultiplicationItem[] = [];
    for (let k = 6; k <= 9; k++) {
      const ans = k * dan;
      reverseOrderItems.push({
        id: globalId++,
        sectionNum: 3,
        type: 'multiplication',
        displayStr: `${k} × ${dan} = `,
        num1: k,
        num2: dan,
        answer: ans,
        acceptedAnswers: [ans.toString()],
      });
    }

    // 4. 거꾸로 구구단 (N×9 ~ N×6)
    const descOrderItems: MultiplicationItem[] = [];
    for (let k = 9; k >= 6; k--) {
      const ans = dan * k;
      descOrderItems.push({
        id: globalId++,
        sectionNum: 4,
        type: 'multiplication',
        displayStr: `${dan} × ${k} = `,
        num1: dan,
        num2: k,
        answer: ans,
        acceptedAnswers: [ans.toString()],
      });
    }

    // 5. 랜덤 구구단 (6~9 섞기)
    const randomMultipliers = shuffle([6, 7, 8, 9]);
    const randomItems: MultiplicationItem[] = randomMultipliers.map(k => {
      const ans = dan * k;
      return {
        id: globalId++,
        sectionNum: 5,
        type: 'multiplication',
        displayStr: `${dan} × ${k} = `,
        num1: dan,
        num2: k,
        answer: ans,
        acceptedAnswers: [ans.toString()],
      };
    });

    // 6. 빈칸 구구단 (6~9 섞기, N × □ = Ans 형태)
    const blankMultipliers = shuffle([6, 7, 8, 9]);
    const blankItems: MultiplicationItem[] = blankMultipliers.map(k => {
      const ans = dan * k;
      return {
        id: globalId++,
        sectionNum: 6,
        type: 'blank',
        displayStr: `${dan} × □ = ${ans}`,
        blankPart: 'num2',
        num1: dan,
        num2: k,
        product: ans,
        op: '×',
        answer: k,
        acceptedAnswers: [k.toString()],
      };
    });

    sections = [
      { sectionId: 1, title: `① ${dan}씩 더하기`, subTitle: '', badge: '덧셈', items: addItems },
      { sectionId: 2, title: `② ${dan}단 구구단`, subTitle: '', badge: '순서대로', items: orderItems },
      { sectionId: 3, title: `③ 반전 구구단`, subTitle: '', badge: '반전', items: reverseOrderItems },
      { sectionId: 4, title: `④ 거꾸로 구구단`, subTitle: '', badge: '거꾸로', items: descOrderItems },
      { sectionId: 5, title: `⑤ 랜덤 구구단`, subTitle: '', badge: '랜덤', items: randomItems },
      { sectionId: 6, title: `⑥ 빈칸 구구단`, subTitle: '', badge: '빈칸', items: blankItems },
    ];

  } else {
    // 3단계: N × 1 ~ N × 9 전체 (총 30문제, 4개 영역: 순서대로 9, 거꾸로 9, 랜덤 6, 빈칸 6)
    subTitle = `${dan}단 전체 (1~9)`;
    layoutGrid = '2x2';

    // 1. 순서대로 (9문제)
    const orderItems: MultiplicationItem[] = [];
    for (let k = 1; k <= 9; k++) {
      const ans = dan * k;
      orderItems.push({
        id: globalId++,
        sectionNum: 1,
        type: 'multiplication',
        displayStr: `${dan} × ${k} = `,
        num1: dan,
        num2: k,
        answer: ans,
        acceptedAnswers: [ans.toString()],
      });
    }

    // 2. 거꾸로 (9문제)
    const descItems: MultiplicationItem[] = [];
    for (let k = 9; k >= 1; k--) {
      const ans = dan * k;
      descItems.push({
        id: globalId++,
        sectionNum: 2,
        type: 'multiplication',
        displayStr: `${dan} × ${k} = `,
        num1: dan,
        num2: k,
        answer: ans,
        acceptedAnswers: [ans.toString()],
      });
    }

    // 3. 랜덤 구구단 (1~9 중 6개 무작위 추출)
    const randomPick = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6);
    const randomItems: MultiplicationItem[] = randomPick.map(k => {
      const ans = dan * k;
      return {
        id: globalId++,
        sectionNum: 3,
        type: 'multiplication',
        displayStr: `${dan} × ${k} = `,
        num1: dan,
        num2: k,
        answer: ans,
        acceptedAnswers: [ans.toString()],
      };
    });

    // 4. 빈칸 구구단 (1~9 중 6개 무작위 추출)
    const blankPick = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6);
    const blankItems: MultiplicationItem[] = blankPick.map((k, idx) => {
      const ans = dan * k;
      // 교차로 N × □ = ans 또는 □ × N = ans
      const isFirstBlank = idx % 2 === 1;
      const displayStr = isFirstBlank ? `□ × ${dan} = ${ans}` : `${dan} × □ = ${ans}`;
      return {
        id: globalId++,
        sectionNum: 4,
        type: 'blank',
        displayStr,
        blankPart: isFirstBlank ? 'num1' : 'num2',
        num1: isFirstBlank ? k : dan,
        num2: isFirstBlank ? dan : k,
        product: ans,
        op: '×',
        answer: k,
        acceptedAnswers: [k.toString()],
      };
    });

    sections = [
      { sectionId: 1, title: `① 순서대로 구구단`, subTitle: '', badge: '순서대로', items: orderItems },
      { sectionId: 2, title: `② 거꾸로 구구단`, subTitle: '', badge: '거꾸로', items: descItems },
      { sectionId: 3, title: `③ 랜덤 구구단`, subTitle: '', badge: '랜덤', items: randomItems },
      { sectionId: 4, title: `④ 빈칸 구구단`, subTitle: '', badge: '빈칸', items: blankItems },
    ];
  }

  const totalProblemCount = sections.reduce((sum, sec) => sum + sec.items.length, 0);

  return {
    targetId: `g2_s1_${dan}_${subStep}`,
    gradeTerm: '2-2',
    unitId: 2,
    unitName: '2단원. 곱셈구구',
    stepNumber: 1,
    stepTitle: '제1단계: 한 단씩 익히기',
    subTitle,
    dan,
    subStep,
    layoutGrid,
    sections,
    totalProblemCount,
  };
}

// --------------------------------------------------------------------------
// 제2단계: 누적 구구단 문항 생성 (혼합 25문제 + 빈칸 5문제 = 총 30문제)
// --------------------------------------------------------------------------
export function generateStep2Worksheet(presetId: string): Grade2WorksheetData {
  const preset = CUMULATIVE_DAN_PRESETS.find(p => p.id === presetId) || CUMULATIVE_DAN_PRESETS[0];
  const dans = preset.dans;

  let globalId = 1;

  // 전용 분기: 빈칸(□) 구구단 집중 30문항 (6~9단 비중 2/3, 앞·뒤 빈칸 각 15문항)
  if (preset.id === 'g2_s2_blank') {
    const pickWeightedPairs = (count: number): { dan: number; mult: number }[] => {
      const highDans = [6, 7, 8, 9];
      const lowDans = [2, 3, 4, 5];
      const highPool: { dan: number; mult: number }[] = [];
      const lowPool: { dan: number; mult: number }[] = [];
      for (const d of highDans) {
        for (let m = 2; m <= 9; m++) highPool.push({ dan: d, mult: m });
      }
      for (const d of lowDans) {
        for (let m = 2; m <= 9; m++) lowPool.push({ dan: d, mult: m });
      }
      const highCount = Math.round(count * 0.67);
      const lowCount = count - highCount;
      return shuffle([
        ...shuffle(highPool).slice(0, highCount),
        ...shuffle(lowPool).slice(0, lowCount),
      ]);
    };

    const leftPairs = pickWeightedPairs(15);
    const rightPairs = pickWeightedPairs(15);

    const leftItems: MultiplicationItem[] = leftPairs.map((pair) => {
      const ans = pair.dan * pair.mult;
      return {
        id: globalId++,
        sectionNum: 1,
        type: 'blank',
        displayStr: `${pair.dan} × □ = ${ans}`,
        blankPart: 'num2',
        num1: pair.dan,
        num2: pair.mult,
        product: ans,
        op: '×',
        answer: pair.mult,
        acceptedAnswers: [pair.mult.toString()],
      };
    });

    const rightItems: MultiplicationItem[] = rightPairs.map((pair) => {
      const ans = pair.dan * pair.mult;
      return {
        id: globalId++,
        sectionNum: 2,
        type: 'blank',
        displayStr: `□ × ${pair.mult} = ${ans}`,
        blankPart: 'num1',
        num1: pair.dan,
        num2: pair.mult,
        product: ans,
        op: '×',
        answer: pair.dan,
        acceptedAnswers: [pair.dan.toString()],
      };
    });

    return {
      targetId: preset.id,
      gradeTerm: '2-2',
      unitId: 2,
      unitName: '2단원. 곱셈구구',
      stepNumber: 2,
      stepTitle: '제2단계: 누적 구구단',
      subTitle: `${preset.title} (${preset.description})`,
      layoutGrid: '2x2',
      sections: [
        {
          sectionId: 1,
          title: '① 뒤 빈칸(× □) 구구단 (15문항)',
          subTitle: '',
          badge: '뒤 빈칸',
          items: leftItems,
        },
        {
          sectionId: 2,
          title: '② 앞 빈칸(□ ×) 구구단 (15문항)',
          subTitle: '',
          badge: '앞 빈칸',
          items: rightItems,
        },
      ],
      totalProblemCount: 30,
    };
  }

  // 1. 혼합 구구단 25문제:
  // 모든 단이 균등하게 최소 1회 이상 포함되도록 보장!
  const mixedPool: { dan: number; mult: number }[] = [];
  // 각 단마다 최소 균등 배분
  const baseCountPerDan = Math.floor(25 / dans.length);
  for (const d of dans) {
    const mults = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, baseCountPerDan);
    for (const m of mults) {
      mixedPool.push({ dan: d, mult: m });
    }
  }
  // 남은 슬롯 무작위 채우기
  while (mixedPool.length < 25) {
    const d = dans[Math.floor(Math.random() * dans.length)];
    const m = Math.floor(Math.random() * 9) + 1;
    mixedPool.push({ dan: d, mult: m });
  }

  const shuffledMixed = shuffle(mixedPool);
  const mixedItems: MultiplicationItem[] = shuffledMixed.map(pair => {
    const ans = pair.dan * pair.mult;
    return {
      id: globalId++,
      sectionNum: 1,
      type: 'multiplication',
      displayStr: `${pair.dan} × ${pair.mult} = `,
      num1: pair.dan,
      num2: pair.mult,
      answer: ans,
      acceptedAnswers: [ans.toString()],
    };
  });

  // 2. 빈칸 구구단 5문제:
  // 다양한 단에서 5개 추출, □ × 수 또는 수 × □ 형태
  const blankItems: MultiplicationItem[] = [];
  const chosenDansForBlank = shuffle([...dans]);
  for (let i = 0; i < 5; i++) {
    const d = chosenDansForBlank[i % chosenDansForBlank.length];
    const m = Math.floor(Math.random() * 9) + 1;
    const ans = d * m;
    const isFirstBlank = i % 2 === 0;

    blankItems.push({
      id: globalId++,
      sectionNum: 2,
      type: 'blank',
      displayStr: isFirstBlank ? `□ × ${m} = ${ans}` : `${d} × □ = ${ans}`,
      blankPart: isFirstBlank ? 'num1' : 'num2',
      num1: d,
      num2: m,
      product: ans,
      op: '×',
      answer: isFirstBlank ? d : m,
      acceptedAnswers: [(isFirstBlank ? d : m).toString()],
    });
  }

  // 학습지 레이아웃: 2열 구조
  // 좌측: 혼합 구구단 1~15번 (15문제)
  // 우측: 혼합 구구단 16~25번 (10문제) + 빈칸 구구단 26~30번 (5문제)
  const leftItems = mixedItems.slice(0, 15);
  const rightMixed = mixedItems.slice(15, 25);
  const rightItems = [...rightMixed, ...blankItems];

  const sections: MultiplicationSection[] = [
    {
      sectionId: 1,
      title: '① 혼합 구구단 (15문항)',
      subTitle: '',
      badge: '혼합 구구단',
      items: leftItems,
    },
    {
      sectionId: 2,
      title: '② 혼합 & 빈칸 구구단 (15문항)',
      subTitle: '',
      badge: '혼합 + 빈칸',
      items: rightItems,
    },
  ];

  return {
    targetId: preset.id,
    gradeTerm: '2-2',
    unitId: 2,
    unitName: '2단원. 곱셈구구',
    stepNumber: 2,
    stepTitle: '제2단계: 누적 구구단',
    subTitle: `${preset.title} (${preset.description})`,
    layoutGrid: '2x2',
    sections,
    totalProblemCount: 30,
  };
}

// --------------------------------------------------------------------------
// 공통 변환기: 앱 전역 Problem[] 어댑터
// --------------------------------------------------------------------------
export function convertGrade2WorksheetToProblems(data: Grade2WorksheetData): Problem[] {
  const problems: Problem[] = [];
  let id = 1;

  for (const sec of data.sections) {
    for (const item of sec.items) {
      const isBlank = item.type === 'blank';
      const displayStr = isBlank ? `${item.displayStr} [      ]` : item.displayStr;

      problems.push({
        id: id++,
        stage: 1,
        stageName: sec.title.split(' ')[0], // e.g. "①"
        stageSubtitle: sec.title,
        stageColor: '#F59E0B',
        type: 'multiplication',
        format: 'horizontal',
        num1: item.num1,
        num2: item.num2,
        answer: typeof item.answer === 'number' ? item.answer : undefined,
        displayStr,
        answerStr: item.answer.toString(),
        questionText: item.displayStr,
        acceptedAnswers: item.acceptedAnswers,
      });
    }
  }

  return problems;
}

// --------------------------------------------------------------------------
// 2학년 2학기 전체 TargetAnalysis 프리셋 어댑터
// --------------------------------------------------------------------------
export function getGrade2TargetPreset(targetId: string): TargetAnalysis {
  // If Step 1: e.g. g2_s1_2_1
  if (targetId.startsWith('g2_s1_')) {
    const parts = targetId.split('_');
    const dan = parseInt(parts[2], 10) || 2;
    const subStep = parseInt(parts[3], 10) || 1;
    const subStepName = subStep === 1 ? '앞부분' : subStep === 2 ? '뒷부분' : '전체';

    return {
      id: targetId,
      unitId: 2,
      chapterNumber: 1,
      title: `2-2 곱셈구구 · ${dan}단 ${subStepName}`,
      shortLabel: `${dan}단 ${subStepName}`,
      dividendDigits: 2,
      dividendForm: 'tens',
      divisorDigits: 1,
      remainder: 'none',
      borrowing: 'none',
      zeroInDividend: false,
      zeroInQuotient: false,
      description: `2학년 2학기 2단원 곱셈구구 ${dan}단 한 단씩 익히기`,
      example: `${dan} × ${subStep === 1 ? 1 : subStep === 2 ? 6 : 1} = ${dan * (subStep === 1 ? 1 : subStep === 2 ? 6 : 1)}`,
      prerequisiteDescription: '덧셈을 곱셈으로 연결하고 순서대로, 거꾸로, 랜덤, 빈칸으로 외웁니다.',
      prerequisiteRule: {
        stage4Type: 'multiplication',
        stage4Description: `${dan}단 곱셈구구`,
        subtractionBorrowing: false,
      },
    };
  }

  // If Step 2: e.g. g2_s2_2_5
  if (targetId.startsWith('g2_s2_')) {
    const preset = CUMULATIVE_DAN_PRESETS.find(p => p.id === targetId) || CUMULATIVE_DAN_PRESETS[0];
    return {
      id: targetId,
      unitId: 2,
      chapterNumber: 2,
      title: `2-2 곱셈구구 · ${preset.title}`,
      shortLabel: preset.title,
      dividendDigits: 2,
      dividendForm: 'tens',
      divisorDigits: 1,
      remainder: 'none',
      borrowing: 'none',
      zeroInDividend: false,
      zeroInQuotient: false,
      description: `2학년 2학기 2단원 누적 구구단 - ${preset.description}`,
      example: `${preset.dans[0]} × 4 = ${preset.dans[0] * 4}`,
      prerequisiteDescription: '여러 단을 섞어서 구별하고 빠르게 회상하는 누적 훈련입니다.',
      prerequisiteRule: {
        stage4Type: 'multiplication',
        stage4Description: `${preset.dans.join('·')}단 누적`,
        subtractionBorrowing: false,
      },
    };
  }

  // Fallback to Step 1 (2단 앞부분)
  return getGrade2TargetPreset('g2_s1_2_1');
}

// --------------------------------------------------------------------------
// 메인 디스패처: targetId로부터 Grade2WorksheetData 생성
// --------------------------------------------------------------------------
export function getGrade2Worksheet(targetId: string): Grade2WorksheetData {
  if (targetId.startsWith('g2_s1_')) {
    const parts = targetId.split('_');
    const dan = parseInt(parts[2], 10) || 2;
    const subStep = (parseInt(parts[3], 10) || 1) as 1 | 2 | 3;
    return generateStep1Worksheet(dan, subStep);
  }

  if (targetId.startsWith('g2_s2_')) {
    return generateStep2Worksheet(targetId);
  }

  return generateStep1Worksheet(2, 1);
}
