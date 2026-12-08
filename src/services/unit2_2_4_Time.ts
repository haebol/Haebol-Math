/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis } from '../types/math';

export interface Unit2_2_4_LevelMeta {
  id: number;
  title: string;
  shortLabel: string;
  description: string;
  example: string;
  prereqDesc: string;
}

const LEVEL_METAS: Unit2_2_4_LevelMeta[] = [
  {
    id: 1,
    title: '① 몇 시 몇 분 (5분 단위 읽기)',
    shortLabel: '5분 단위 읽기',
    description: '5단 곱셈구구를 이용해 긴바늘이 가리키는 숫자를 5분 단위로 읽어 시각을 구합니다.',
    example: '긴바늘 4 → 20분, 3시 20분',
    prereqDesc: '5단 곱셈구구와 몇 시 30분 읽기',
  },
  {
    id: 2,
    title: '② 몇 시 몇 분 (1분 단위 읽기)',
    shortLabel: '1분 단위 읽기',
    description: '5분 눈금에서 작은 눈금을 1분씩 이어 세어 정확한 시각을 읽습니다.',
    example: '4시 17분, 8시 42분, 11시 53분',
    prereqDesc: '5분 단위 읽기와 1씩 이어 세기',
  },
  {
    id: 3,
    title: '③ 몇 시 몇 분 전으로 읽기',
    shortLabel: '몇 시 몇 분 전',
    description: '45분~59분 사이의 시각을 다음 정각 기준의 몇 분 전으로 바꾸어 읽습니다.',
    example: '3시 50분 = 4시 10분 전, 7시 55분 = 8시 5분 전',
    prereqDesc: '60에서 빼기와 1분 단위 시각 읽기',
  },
  {
    id: 4,
    title: '④ 1시간 = 60분 (시간 ↔ 분 변환)',
    shortLabel: '시간 ↔ 분 변환',
    description: '1시간이 60분임을 이해하고 시간과 분을 자유롭게 바꾸어 나타냅니다.',
    example: '1시간 25분 = 85분, 100분 = 1시간 40분',
    prereqDesc: '60 더하기·빼기 기초 연산',
  },
  {
    id: 5,
    title: '⑤ 걸린 시간 구하기',
    shortLabel: '걸린 시간 구하기',
    description: '시작 시각과 끝 시각(두 시계 그림 및 문장)을 보고 걸린 시간을 구합니다.',
    example: '2시 15분 → 2시 50분 (35분), 3시 40분 → 4시 10분 (30분)',
    prereqDesc: '1시간 = 60분 변환과 시각 읽기',
  },
  {
    id: 6,
    title: '⑥ 하루의 시간 (오전·오후와 24시간)',
    shortLabel: '하루의 시간 (24시간)',
    description: '하루는 24시간(오전 12시간 + 오후 12시간)임을 이해하고 하루·시간을 변환합니다.',
    example: '1일 4시간 = 28시간, 오전 11시에서 3시간 뒤 → 오후 2시',
    prereqDesc: '24 더하기·빼기와 시계 한 바퀴(12시간)',
  },
  {
    id: 7,
    title: '⑦ 달력 보기 (일·주일·개월·1년)',
    shortLabel: '달력 (주일·개월·년)',
    description: '1주일 = 7일, 1년 = 12개월 및 큰달(31일)·작은달(30일)과 요일 관계를 익힙니다.',
    example: '2주일 4일 = 18일, 1년 5개월 = 17개월',
    prereqDesc: '7단 곱셈구구와 12 더하기·빼기',
  },
  {
    id: 8,
    title: '[종합] 시각 읽기 (5분·1분·몇 분 전)',
    shortLabel: '[종합] 시각 읽기',
    description: '5분 단위·1분 단위 아날로그 시계 읽기와 몇 분 전 변환을 3×3 9문항으로 연습합니다.',
    example: '6시 23분, 4시 52분 = 5시 8분 전',
    prereqDesc: '시각 읽기 전 유형 종합 점검',
  },
  {
    id: 9,
    title: '[종합] 시간 변환과 걸린 시간',
    shortLabel: '[종합] 변환·걸린 시간',
    description: '시간↔분, 일↔시간, 주일↔일, 년↔개월 변환과 걸린 시간 구하기를 3×3으로 점검합니다.',
    example: '1시간 35분 = 95분, 두 시계 걸린 시간',
    prereqDesc: '시간 단위 변환 및 걸린 시간 종합',
  },
  {
    id: 11,
    title: '[종합] 하루 24시간 · 달력(주·개월·년) 계산',
    shortLabel: '[종합] 하루·달력 계산',
    description: '1일=24시간(오전·오후 시각 변환)과 1주일=7일, 1년=12개월 달력 단위 계산을 3×3 9문항으로 집중 연습합니다.',
    example: '1일 6시간 = 30시간, 25일 = 3주일 4일, 1년 5개월 = 17개월',
    prereqDesc: '24시간제와 달력 단위(주일·개월·년) 종합',
  },
  {
    id: 10,
    title: '[종합] 2-2 시각과 시간 총괄',
    shortLabel: '[종합] 시각과 시간 총괄',
    description: '2학년 2학기 4단원 시각과 시간 전 유형을 3×3 9문항으로 총정리합니다.',
    example: '시계 읽기·~분 전·60진법·걸린 시간·달력 총괄',
    prereqDesc: '4단원 시각과 시간 전 과정 총괄 평가',
  },
];

export const UNIT_2_2_4_STEPS: TargetAnalysis[] = LEVEL_METAS.map((lvl) => ({
  id: `unit_2_2_4_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 2204,
  chapterNumber: lvl.id,
  title: lvl.title,
  shortLabel: lvl.shortLabel,
  dividendDigits: 2,
  dividendForm: 'twoDigit',
  divisorDigits: 1,
  remainder: 'none',
  borrowing: 'none',
  zeroInDividend: false,
  zeroInQuotient: false,
  description: lvl.description,
  example: lvl.example,
  prerequisiteDescription: lvl.prereqDesc,
  prerequisiteRule: {
    stage4Type: `unit_2_2_4_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
    stage4Description: lvl.prereqDesc,
    subtractionBorrowing: false,
  },
}));

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickUnique<T>(arr: T[], count: number): T[] {
  return shuffle(arr).slice(0, count);
}

function nextClockHour(h: number): number {
  return h === 12 ? 1 : h + 1;
}

function formatDuration(totalMin: number): string {
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (h === 0) return `${m}분`;
  if (m === 0) return `${h}시간`;
  return `${h}시간 ${m}분`;
}

function makeProblem(
  id: number,
  stage: 1 | 2 | 3 | 4 | 5,
  stageName: string,
  partial: Partial<Problem> & { displayStr: string; answerStr: string }
): Problem {
  return {
    id,
    stage,
    stageName,
    stageSubtitle: stageName,
    stageColor: stage <= 2 ? 'amber' : stage === 3 ? 'indigo' : 'rose',
    type: 'text-quiz',
    format: 'text',
    ...partial,
  };
}

function buildClockRead(
  id: number,
  stage: 1 | 2 | 3 | 4 | 5,
  stageName: string,
  hour: number,
  minute: number,
  prompt = '시계가 가리키는 시각을 쓰세요.'
): Problem {
  const ans = minute === 0 ? `${hour}시` : `${hour}시 ${minute}분`;
  return makeProblem(id, stage, stageName, {
    questionText: prompt,
    displayStr: `${hour}시 ${minute}분 시계 읽기`,
    answerStr: ans,
    mathVisual: { kind: 'clock', hour, minute },
  });
}

function buildBeforeHourProblem(
  id: number,
  stage: 1 | 2 | 3 | 4 | 5,
  stageName: string,
  hour: number,
  minute: number,
  withClock: boolean
): Problem {
  const nextH = nextClockHour(hour);
  const beforeMin = 60 - minute;
  if (withClock) {
    const q = `시계의 시각은 ${nextH}시 몇 분 전인가요?`;
    return makeProblem(id, stage, stageName, {
      questionText: q,
      displayStr: `${hour}시 ${minute}분 → ${nextH}시 □분 전`,
      answerStr: `${nextH}시 ${beforeMin}분 전`,
      mathVisual: { kind: 'clock', hour, minute },
    });
  }
  const q = `${hour}시 ${minute}분은 [   ]시 [   ]분 전입니다.`;
  return makeProblem(id, stage, stageName, {
    questionText: q,
    displayStr: q,
    answerStr: `${nextH}시 ${beforeMin}분 전`,
  });
}

const CLOCK_5MIN_POOL = [
  { h: 1, m: 15 },
  { h: 2, m: 20 },
  { h: 3, m: 10 },
  { h: 4, m: 35 },
  { h: 5, m: 25 },
  { h: 6, m: 40 },
  { h: 7, m: 5 },
  { h: 8, m: 45 },
  { h: 9, m: 50 },
  { h: 10, m: 15 },
  { h: 11, m: 40 },
  { h: 12, m: 25 },
];

const CLOCK_1MIN_POOL = [
  { h: 1, m: 17 },
  { h: 2, m: 23 },
  { h: 3, m: 38 },
  { h: 4, m: 12 },
  { h: 5, m: 46 },
  { h: 6, m: 29 },
  { h: 7, m: 14 },
  { h: 8, m: 52 },
  { h: 9, m: 34 },
  { h: 10, m: 41 },
  { h: 11, m: 27 },
  { h: 12, m: 18 },
];

const BEFORE_HOUR_POOL = [
  { h: 1, m: 50 },
  { h: 2, m: 50 },
  { h: 3, m: 55 },
  { h: 4, m: 48 },
  { h: 5, m: 54 },
  { h: 6, m: 52 },
  { h: 7, m: 45 },
  { h: 8, m: 53 },
  { h: 9, m: 50 },
  { h: 10, m: 47 },
  { h: 11, m: 55 },
  { h: 12, m: 49 },
];

const HM_CONV_TO_MIN = [
  { h: 1, m: 10 },
  { h: 1, m: 25 },
  { h: 1, m: 40 },
  { h: 1, m: 55 },
  { h: 2, m: 10 },
  { h: 2, m: 20 },
  { h: 2, m: 35 },
];

const MIN_CONV_TO_HM = [
  { total: 70, h: 1, m: 10 },
  { total: 85, h: 1, m: 25 },
  { total: 95, h: 1, m: 35 },
  { total: 105, h: 1, m: 45 },
  { total: 115, h: 1, m: 55 },
  { total: 130, h: 2, m: 10 },
  { total: 140, h: 2, m: 20 },
];

const ELAPSED_PAIR_POOL = [
  { sh: 2, sm: 10, eh: 2, em: 45, diff: 35 },
  { sh: 3, sm: 15, eh: 3, em: 55, diff: 40 },
  { sh: 4, sm: 40, eh: 5, em: 10, diff: 30 },
  { sh: 5, sm: 25, eh: 6, em: 10, diff: 45 },
  { sh: 6, sm: 35, eh: 7, em: 20, diff: 45 },
  { sh: 1, sm: 50, eh: 2, em: 25, diff: 35 },
  { sh: 7, sm: 15, eh: 8, em: 5, diff: 50 },
  { sh: 8, sm: 20, eh: 9, em: 30, diff: 70 },
  { sh: 9, sm: 15, eh: 10, em: 40, diff: 85 },
  { sh: 10, sm: 45, eh: 11, em: 35, diff: 50 },
  { sh: 11, sm: 30, eh: 12, em: 15, diff: 45 },
  { sh: 3, sm: 50, eh: 4, em: 30, diff: 40 },
];

const DAY_TIME_POOL: { q: string; a: string }[] = [
  { q: '1일 4시간 = [   ]시간', a: '28시간' },
  { q: '1일 6시간 = [   ]시간', a: '30시간' },
  { q: '1일 8시간 = [   ]시간', a: '32시간' },
  { q: '1일 10시간 = [   ]시간', a: '34시간' },
  { q: '2일 = [   ]시간', a: '48시간' },
  { q: '2일 3시간 = [   ]시간', a: '51시간' },
  { q: '30시간 = [   ]일 [   ]시간', a: '1일 6시간' },
  { q: '36시간 = [   ]일 [   ]시간', a: '1일 12시간' },
  { q: '40시간 = [   ]일 [   ]시간', a: '1일 16시간' },
  { q: '오전 10시에서 4시간 뒤는 오후 몇 시인가요?', a: '오후 2시' },
  { q: '오전 11시에서 3시간 뒤는 오후 몇 시인가요?', a: '오후 2시' },
  { q: '오후 2시에서 4시간 전은 오전 몇 시인가요?', a: '오전 10시' },
];

const CALENDAR_POOL: { q: string; a: string }[] = [
  { q: '2주일 = [   ]일', a: '14일' },
  { q: '3주일 = [   ]일', a: '21일' },
  { q: '3주일 2일 = [   ]일', a: '23일' },
  { q: '2주일 5일 = [   ]일', a: '19일' },
  { q: '25일 = [   ]주일 [   ]일', a: '3주일 4일' },
  { q: '30일 = [   ]주일 [   ]일', a: '4주일 2일' },
  { q: '1년 5개월 = [   ]개월', a: '17개월' },
  { q: '2년 3개월 = [   ]개월', a: '27개월' },
  { q: '18개월 = [   ]년 [   ]개월', a: '1년 6개월' },
  { q: '29개월 = [   ]년 [   ]개월', a: '2년 5개월' },
  { q: '1년 중 30일까지 있는 작은달은 4월, 6월, 9월, [   ]월입니다.', a: '11월' },
  { q: '오늘이 수요일이라면 1주일 뒤는 무슨 요일인가요?', a: '수요일' },
];

export function generateUnit_2_2_4_Problems(targetId: string): Problem[] {
  const stepNum = parseInt(targetId.replace('unit_2_2_4_step', ''), 10) || 1;

  // 3×3 종합 (step08, step09, step10)
  if (stepNum === 8) {
    const p5 = pickUnique(CLOCK_5MIN_POOL, 3);
    const p1 = pickUnique(CLOCK_1MIN_POOL, 3);
    const pb = pickUnique(BEFORE_HOUR_POOL, 3);
    return [
      ...p5.map((c, i) => buildClockRead(1 + i, 5, '5분 단위 읽기', c.h, c.m)),
      ...p1.map((c, i) => buildClockRead(4 + i, 5, '1분 단위 읽기', c.h, c.m)),
      buildBeforeHourProblem(7, 5, '몇 분 전 읽기', pb[0].h, pb[0].m, true),
      buildBeforeHourProblem(8, 5, '몇 분 전 읽기', pb[1].h, pb[1].m, true),
      buildBeforeHourProblem(9, 5, '몇 분 전 변환', pb[2].h, pb[2].m, false),
    ];
  }

  if (stepNum === 9) {
    const toMin = pickUnique(HM_CONV_TO_MIN, 2);
    const toHm = pickUnique(MIN_CONV_TO_HM, 2);
    const pairs = pickUnique(ELAPSED_PAIR_POOL, 3);
    const days = pickUnique(DAY_TIME_POOL, 1)[0];
    const cal = pickUnique(CALENDAR_POOL, 1)[0];
    return [
      ...toMin.map((it, i) =>
        makeProblem(1 + i, 5, '시간 → 분 변환', {
          questionText: `${it.h}시간 ${it.m}분 = [   ]분`,
          displayStr: `${it.h}시간 ${it.m}분 = [   ]분`,
          answerStr: `${it.h * 60 + it.m}분`,
        })
      ),
      ...toHm.map((it, i) =>
        makeProblem(3 + i, 5, '분 → 시간·분 변환', {
          questionText: `${it.total}분 = [   ]시간 [   ]분`,
          displayStr: `${it.total}분 = [   ]시간 [   ]분`,
          answerStr: `${it.h}시간 ${it.m}분`,
        })
      ),
      ...pairs.map((p, i) =>
        makeProblem(5 + i, 5, '걸린 시간 구하기', {
          questionText: '시작 시각에서 끝 시각까지 걸린 시간은 얼마인가요?',
          displayStr: `${p.sh}시 ${p.sm}분 → ${p.eh}시 ${p.em}분`,
          answerStr: formatDuration(p.diff),
          mathVisual: {
            kind: 'clock-pair',
            startHour: p.sh,
            startMinute: p.sm,
            endHour: p.eh,
            endMinute: p.em,
            startLabel: '시작',
            endLabel: '끝',
          },
        })
      ),
      makeProblem(8, 5, '하루의 시간', {
        questionText: days.q,
        displayStr: days.q,
        answerStr: days.a,
      }),
      makeProblem(9, 5, '달력 단위 변환', {
        questionText: cal.q,
        displayStr: cal.q,
        answerStr: cal.a,
      }),
    ];
  }

  if (stepNum === 11) {
    const days = pickUnique(DAY_TIME_POOL, 5);
    const cals = pickUnique(CALENDAR_POOL, 4);
    return [
      ...days.map((dy, i) =>
        makeProblem(1 + i, 5, '하루 24시간 계산', {
          questionText: dy.q,
          displayStr: dy.q,
          answerStr: dy.a,
        })
      ),
      ...cals.map((cl, i) =>
        makeProblem(6 + i, 5, '달력(주·개월·년) 계산', {
          questionText: cl.q,
          displayStr: cl.q,
          answerStr: cl.a,
        })
      ),
    ];
  }

  if (stepNum === 10) {
    const c5 = pickUnique(CLOCK_5MIN_POOL, 1)[0];
    const c1 = pickUnique(CLOCK_1MIN_POOL, 2);
    const cb = pickUnique(BEFORE_HOUR_POOL, 1)[0];
    const tm = pickUnique(HM_CONV_TO_MIN, 1)[0];
    const th = pickUnique(MIN_CONV_TO_HM, 1)[0];
    const el = pickUnique(ELAPSED_PAIR_POOL, 1)[0];
    const dy = pickUnique(DAY_TIME_POOL, 1)[0];
    const cl = pickUnique(CALENDAR_POOL, 1)[0];
    return [
      buildClockRead(1, 5, '5분 단위 읽기', c5.h, c5.m),
      buildClockRead(2, 5, '1분 단위 읽기', c1[0].h, c1[0].m),
      buildClockRead(3, 5, '1분 단위 읽기', c1[1].h, c1[1].m),
      buildBeforeHourProblem(4, 5, '몇 분 전 읽기', cb.h, cb.m, true),
      makeProblem(5, 5, '시간 → 분 변환', {
        questionText: `${tm.h}시간 ${tm.m}분 = [   ]분`,
        displayStr: `${tm.h}시간 ${tm.m}분 = [   ]분`,
        answerStr: `${tm.h * 60 + tm.m}분`,
      }),
      makeProblem(6, 5, '분 → 시간·분 변환', {
        questionText: `${th.total}분 = [   ]시간 [   ]분`,
        displayStr: `${th.total}분 = [   ]시간 [   ]분`,
        answerStr: `${th.h}시간 ${th.m}분`,
      }),
      makeProblem(7, 5, '걸린 시간 구하기', {
        questionText: '시작 시각에서 끝 시각까지 걸린 시간은 얼마인가요?',
        displayStr: `${el.sh}시 ${el.sm}분 → ${el.eh}시 ${el.em}분`,
        answerStr: formatDuration(el.diff),
        mathVisual: {
          kind: 'clock-pair',
          startHour: el.sh,
          startMinute: el.sm,
          endHour: el.eh,
          endMinute: el.em,
          startLabel: '시작',
          endLabel: '끝',
        },
      }),
      makeProblem(8, 5, '하루의 시간', {
        questionText: dy.q,
        displayStr: dy.q,
        answerStr: dy.a,
      }),
      makeProblem(9, 5, '달력 보기', {
        questionText: cl.q,
        displayStr: cl.q,
        answerStr: cl.a,
      }),
    ];
  }

  // Standard 2×5 (10문항: 1~4 선수학습, 5~6 누적복습, 7~10 오늘목표)
  const problems: Problem[] = [];

  // 1~4번 선수학습 (각 차시 핵심 선수 연산)
  if (stepNum === 1 || stepNum === 2) {
    const fives = pickUnique([2, 3, 4, 6, 7, 8, 9], 4);
    fives.forEach((n, i) => {
      problems.push(
        makeProblem(1 + i, i < 2 ? 1 : 2, '선수학습', {
          format: 'horizontal',
          questionText: `5 × ${n} =`,
          displayStr: `5 × ${n} =`,
          answerStr: `${5 * n}`,
        })
      );
    });
  } else if (stepNum === 3 || stepNum === 4 || stepNum === 5) {
    const addPairs = pickUnique([10, 15, 20, 25, 35, 40], 2);
    const subPairs = pickUnique([5, 10, 12, 15, 20, 25], 2);
    problems.push(
      makeProblem(1, 1, '선수학습', {
        format: 'horizontal',
        questionText: `60 + ${addPairs[0]} =`,
        displayStr: `60 + ${addPairs[0]} =`,
        answerStr: `${60 + addPairs[0]}`,
      }),
      makeProblem(2, 1, '선수학습', {
        format: 'horizontal',
        questionText: `60 + ${addPairs[1]} =`,
        displayStr: `60 + ${addPairs[1]} =`,
        answerStr: `${60 + addPairs[1]}`,
      }),
      makeProblem(3, 2, '선수학습', {
        format: 'horizontal',
        questionText: `60 − ${subPairs[0]} =`,
        displayStr: `60 − ${subPairs[0]} =`,
        answerStr: `${60 - subPairs[0]}`,
      }),
      makeProblem(4, 2, '선수학습', {
        format: 'horizontal',
        questionText: `60 − ${subPairs[1]} =`,
        displayStr: `60 − ${subPairs[1]} =`,
        answerStr: `${60 - subPairs[1]}`,
      })
    );
  } else if (stepNum === 6) {
    const dAdds = pickUnique([3, 5, 7, 9, 11], 2);
    const dSubs = pickUnique([28, 30, 32, 35], 2);
    problems.push(
      makeProblem(1, 1, '선수학습', {
        format: 'horizontal',
        questionText: `24 + ${dAdds[0]} =`,
        displayStr: `24 + ${dAdds[0]} =`,
        answerStr: `${24 + dAdds[0]}`,
      }),
      makeProblem(2, 1, '선수학습', {
        format: 'horizontal',
        questionText: `24 + ${dAdds[1]} =`,
        displayStr: `24 + ${dAdds[1]} =`,
        answerStr: `${24 + dAdds[1]}`,
      }),
      makeProblem(3, 2, '선수학습', {
        format: 'horizontal',
        questionText: `${dSubs[0]} − 24 =`,
        displayStr: `${dSubs[0]} − 24 =`,
        answerStr: `${dSubs[0] - 24}`,
      }),
      makeProblem(4, 2, '선수학습', {
        format: 'horizontal',
        questionText: `${dSubs[1]} − 24 =`,
        displayStr: `${dSubs[1]} − 24 =`,
        answerStr: `${dSubs[1] - 24}`,
      })
    );
  } else {
    // step 7 달력 선수: 7단 & 12 덧뺄셈
    const sevens = pickUnique([2, 3, 4, 5], 2);
    const twelves = pickUnique([3, 5, 7, 8], 2);
    problems.push(
      makeProblem(1, 1, '선수학습', {
        format: 'horizontal',
        questionText: `7 × ${sevens[0]} =`,
        displayStr: `7 × ${sevens[0]} =`,
        answerStr: `${7 * sevens[0]}`,
      }),
      makeProblem(2, 1, '선수학습', {
        format: 'horizontal',
        questionText: `7 × ${sevens[1]} =`,
        displayStr: `7 × ${sevens[1]} =`,
        answerStr: `${7 * sevens[1]}`,
      }),
      makeProblem(3, 2, '선수학습', {
        format: 'horizontal',
        questionText: `12 + ${twelves[0]} =`,
        displayStr: `12 + ${twelves[0]} =`,
        answerStr: `${12 + twelves[0]}`,
      }),
      makeProblem(4, 2, '선수학습', {
        format: 'horizontal',
        questionText: `12 + ${twelves[1]} =`,
        displayStr: `12 + ${twelves[1]} =`,
        answerStr: `${12 + twelves[1]}`,
      })
    );
  }

  // 5~6번 누적복습
  if (stepNum === 1) {
    const hRev = pickUnique([2, 4, 5, 7, 9, 11], 2);
    problems.push(
      buildClockRead(5, 3, '누적복습', hRev[0], 0),
      buildClockRead(6, 3, '누적복습', hRev[1], 30)
    );
  } else if (stepNum === 2) {
    const c5 = pickUnique(CLOCK_5MIN_POOL, 2);
    problems.push(
      buildClockRead(5, 3, '누적복습', c5[0].h, c5[0].m),
      buildClockRead(6, 3, '누적복습', c5[1].h, c5[1].m)
    );
  } else if (stepNum === 3) {
    const c1 = pickUnique(CLOCK_1MIN_POOL, 2);
    problems.push(
      buildClockRead(5, 3, '누적복습', c1[0].h, c1[0].m),
      buildClockRead(6, 3, '누적복습', c1[1].h, c1[1].m)
    );
  } else if (stepNum === 4) {
    const pb = pickUnique(BEFORE_HOUR_POOL, 2);
    problems.push(
      buildBeforeHourProblem(5, 3, '누적복습', pb[0].h, pb[0].m, true),
      buildBeforeHourProblem(6, 3, '누적복습', pb[1].h, pb[1].m, false)
    );
  } else if (stepNum === 5) {
    const tm = pickUnique(HM_CONV_TO_MIN, 1)[0];
    const th = pickUnique(MIN_CONV_TO_HM, 1)[0];
    problems.push(
      makeProblem(5, 3, '누적복습', {
        questionText: `${tm.h}시간 ${tm.m}분 = [   ]분`,
        displayStr: `${tm.h}시간 ${tm.m}분 = [   ]분`,
        answerStr: `${tm.h * 60 + tm.m}분`,
      }),
      makeProblem(6, 3, '누적복습', {
        questionText: `${th.total}분 = [   ]시간 [   ]분`,
        displayStr: `${th.total}분 = [   ]시간 [   ]분`,
        answerStr: `${th.h}시간 ${th.m}분`,
      })
    );
  } else if (stepNum === 6) {
    const el = pickUnique(ELAPSED_PAIR_POOL, 2);
    problems.push(
      makeProblem(5, 3, '누적복습', {
        questionText: `${el[0].sh}시 ${el[0].sm}분부터 ${el[0].eh}시 ${el[0].em}분까지 걸린 시간은 얼마인가요?`,
        displayStr: `${el[0].sh}시 ${el[0].sm}분 → ${el[0].eh}시 ${el[0].em}분`,
        answerStr: formatDuration(el[0].diff),
      }),
      makeProblem(6, 3, '누적복습', {
        questionText: `${el[1].sh}시 ${el[1].sm}분부터 ${el[1].eh}시 ${el[1].em}분까지 걸린 시간은 얼마인가요?`,
        displayStr: `${el[1].sh}시 ${el[1].sm}분 → ${el[1].eh}시 ${el[1].em}분`,
        answerStr: formatDuration(el[1].diff),
      })
    );
  } else {
    const dy = pickUnique(DAY_TIME_POOL, 2);
    problems.push(
      makeProblem(5, 3, '누적복습', {
        questionText: dy[0].q,
        displayStr: dy[0].q,
        answerStr: dy[0].a,
      }),
      makeProblem(6, 3, '누적복습', {
        questionText: dy[1].q,
        displayStr: dy[1].q,
        answerStr: dy[1].a,
      })
    );
  }

  // 7~10번 오늘목표
  if (stepNum === 1) {
    const c5 = pickUnique(CLOCK_5MIN_POOL, 4);
    c5.forEach((c, i) => {
      problems.push(buildClockRead(7 + i, i < 2 ? 4 : 5, '오늘목표', c.h, c.m));
    });
  } else if (stepNum === 2) {
    const c1 = pickUnique(CLOCK_1MIN_POOL, 4);
    c1.forEach((c, i) => {
      problems.push(buildClockRead(7 + i, i < 2 ? 4 : 5, '오늘목표', c.h, c.m));
    });
  } else if (stepNum === 3) {
    const pb = pickUnique(BEFORE_HOUR_POOL, 4);
    problems.push(
      buildBeforeHourProblem(7, 4, '오늘목표', pb[0].h, pb[0].m, true),
      buildBeforeHourProblem(8, 4, '오늘목표', pb[1].h, pb[1].m, true),
      buildBeforeHourProblem(9, 5, '오늘목표', pb[2].h, pb[2].m, false),
      buildBeforeHourProblem(10, 5, '오늘목표', pb[3].h, pb[3].m, false)
    );
  } else if (stepNum === 4) {
    const toMin = pickUnique(HM_CONV_TO_MIN, 2);
    const toHm = pickUnique(MIN_CONV_TO_HM, 2);
    problems.push(
      ...toMin.map((it, i) =>
        makeProblem(7 + i, 4, '오늘목표', {
          questionText: `${it.h}시간 ${it.m}분 = [   ]분`,
          displayStr: `${it.h}시간 ${it.m}분 = [   ]분`,
          answerStr: `${it.h * 60 + it.m}분`,
        })
      ),
      ...toHm.map((it, i) =>
        makeProblem(9 + i, 5, '오늘목표', {
          questionText: `${it.total}분 = [   ]시간 [   ]분`,
          displayStr: `${it.total}분 = [   ]시간 [   ]분`,
          answerStr: `${it.h}시간 ${it.m}분`,
        })
      )
    );
  } else if (stepNum === 5) {
    const pairs = pickUnique(ELAPSED_PAIR_POOL, 4);
    problems.push(
      ...pairs.slice(0, 2).map((p, i) =>
        makeProblem(7 + i, 4, '오늘목표', {
          questionText: '시작 시각에서 끝 시각까지 걸린 시간은 얼마인가요?',
          displayStr: `${p.sh}시 ${p.sm}분 → ${p.eh}시 ${p.em}분`,
          answerStr: formatDuration(p.diff),
          mathVisual: {
            kind: 'clock-pair',
            startHour: p.sh,
            startMinute: p.sm,
            endHour: p.eh,
            endMinute: p.em,
            startLabel: '시작',
            endLabel: '끝',
          },
        })
      ),
      ...pairs.slice(2, 4).map((p, i) =>
        makeProblem(9 + i, 5, '오늘목표', {
          questionText: `책을 ${p.sh}시 ${p.sm}분부터 ${p.eh}시 ${p.em}분까지 읽었습니다. 책을 읽은 시간은 얼마인가요?`,
          displayStr: `${p.sh}시 ${p.sm}분 → ${p.eh}시 ${p.em}분`,
          answerStr: formatDuration(p.diff),
        })
      )
    );
  } else if (stepNum === 6) {
    const dy = pickUnique(DAY_TIME_POOL, 4);
    dy.forEach((item, i) => {
      problems.push(
        makeProblem(7 + i, i < 2 ? 4 : 5, '오늘목표', {
          questionText: item.q,
          displayStr: item.q,
          answerStr: item.a,
        })
      );
    });
  } else {
    const cal = pickUnique(CALENDAR_POOL, 4);
    cal.forEach((item, i) => {
      problems.push(
        makeProblem(7 + i, i < 2 ? 4 : 5, '오늘목표', {
          questionText: item.q,
          displayStr: item.q,
          answerStr: item.a,
        })
      );
    });
  }

  return problems;
}
