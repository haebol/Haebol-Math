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
    title: '[종합] 시계 읽기 (1분 단위)',
    shortLabel: '[종합] 시계 1분 단위 읽기',
    description: '1분 눈금 단위의 아날로그 시계를 보고 정확한 몇 시 몇 분을 읽습니다.',
    example: '8시 52분, 4시 17분, 6시 29분',
    prereqDesc: '1분 단위 아날로그 시계 읽기 종합',
  },
  {
    id: 9,
    title: '[종합] 시간 ↔ 분 단위 변환',
    shortLabel: '[종합] 시간 ↔ 분 변환',
    description: '1시간 = 60분을 활용해 몇 시간 몇 분과 몇 분을 양방향으로 바꾸어 나타냅니다.',
    example: '1시간 55분 = 115분, 95분 = 1시간 35분',
    prereqDesc: '1시간 = 60분 양방향 단위 변환',
  },
  {
    id: 11,
    title: '[종합] 하루·달력 단위 변환 (1일·1주일·1년)',
    shortLabel: '[종합] 하루·달력 직관 변환',
    description: '1일=24시간, 1주일=7일, 1년=12개월의 1배수 이내에서 더하기·빼기로 직관적으로 단위를 바꿉니다.',
    example: '1일 10시간 = 34시간, 30시간 = 1일 6시간, 3주일 2일 = 23일, 18개월 = 1년 6개월',
    prereqDesc: '1일·1주일·1년 직관 단위 변환',
  },
  {
    id: 10,
    title: '[종합] 2-2 시각과 시간 총괄',
    shortLabel: '[종합] 시각과 시간 총괄',
    description: '1분 단위 시계 읽기, 시간↔분 변환, 하루·달력 직관 변환을 3×3 9문항으로 총정리합니다.',
    example: '1분 시계 읽기 · 1시간=60분 · 1일·1주일·1년 변환',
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

const CLOCK_1MIN_HARD_POOL = [
  { h: 8, m: 52 },
  { h: 4, m: 48 },
  { h: 11, m: 54 },
  { h: 2, m: 57 },
  { h: 6, m: 49 },
  { h: 9, m: 53 },
];

const CLOCK_1MIN_EXTENDED_POOL = [
  { h: 1, m: 17 },
  { h: 2, m: 23 },
  { h: 3, m: 38 },
  { h: 4, m: 12 },
  { h: 5, m: 46 },
  { h: 6, m: 29 },
  { h: 7, m: 14 },
  { h: 9, m: 34 },
  { h: 10, m: 41 },
  { h: 11, m: 27 },
  { h: 12, m: 18 },
  { h: 1, m: 43 },
  { h: 3, m: 7 },
  { h: 5, m: 19 },
  { h: 7, m: 36 },
  { h: 10, m: 8 },
  { h: 12, m: 44 },
];

const COMP_HM_TO_MIN_POOL = [
  { h: 1, m: 55 },
  { h: 1, m: 45 },
  { h: 1, m: 35 },
  { h: 1, m: 25 },
  { h: 1, m: 15 },
  { h: 1, m: 10 },
  { h: 1, m: 20 },
  { h: 1, m: 40 },
  { h: 1, m: 50 },
  { h: 2, m: 10 },
  { h: 2, m: 20 },
  { h: 2, m: 30 },
];

const COMP_MIN_TO_HM_POOL = [
  { total: 95, h: 1, m: 35 },
  { total: 85, h: 1, m: 25 },
  { total: 75, h: 1, m: 15 },
  { total: 70, h: 1, m: 10 },
  { total: 80, h: 1, m: 20 },
  { total: 90, h: 1, m: 30 },
  { total: 100, h: 1, m: 40 },
  { total: 105, h: 1, m: 45 },
  { total: 110, h: 1, m: 50 },
  { total: 115, h: 1, m: 55 },
];

interface IntuitiveUnitItem {
  q: string;
  a: string;
  stageSubtitle: string;
  slots: { prefix?: string; unit: string; answer: string }[];
}

// 1배수 이내 더하기·빼기 직관 변환 풀 (나눗셈 필요한 큰 수 40시간·29개월 등 완전 배제)
const INTUITIVE_DAY_TO_HOUR: IntuitiveUnitItem[] = [
  { q: '1일 10시간 = [   ]시간', a: '34시간', stageSubtitle: '1일 = 24시간', slots: [{ unit: '시간', answer: '34' }] },
  { q: '1일 4시간 = [   ]시간', a: '28시간', stageSubtitle: '1일 = 24시간', slots: [{ unit: '시간', answer: '28' }] },
  { q: '1일 6시간 = [   ]시간', a: '30시간', stageSubtitle: '1일 = 24시간', slots: [{ unit: '시간', answer: '30' }] },
  { q: '1일 8시간 = [   ]시간', a: '32시간', stageSubtitle: '1일 = 24시간', slots: [{ unit: '시간', answer: '32' }] },
  { q: '1일 5시간 = [   ]시간', a: '29시간', stageSubtitle: '1일 = 24시간', slots: [{ unit: '시간', answer: '29' }] },
  { q: '1일 7시간 = [   ]시간', a: '31시간', stageSubtitle: '1일 = 24시간', slots: [{ unit: '시간', answer: '31' }] },
];

const INTUITIVE_HOUR_TO_DAY: IntuitiveUnitItem[] = [
  { q: '30시간 = 1일 [   ]시간', a: '1일 6시간', stageSubtitle: '1일 = 24시간', slots: [{ prefix: '1일', unit: '시간', answer: '6' }] },
  { q: '28시간 = 1일 [   ]시간', a: '1일 4시간', stageSubtitle: '1일 = 24시간', slots: [{ prefix: '1일', unit: '시간', answer: '4' }] },
  { q: '32시간 = 1일 [   ]시간', a: '1일 8시간', stageSubtitle: '1일 = 24시간', slots: [{ prefix: '1일', unit: '시간', answer: '8' }] },
  { q: '34시간 = 1일 [   ]시간', a: '1일 10시간', stageSubtitle: '1일 = 24시간', slots: [{ prefix: '1일', unit: '시간', answer: '10' }] },
  { q: '29시간 = 1일 [   ]시간', a: '1일 5시간', stageSubtitle: '1일 = 24시간', slots: [{ prefix: '1일', unit: '시간', answer: '5' }] },
  { q: '35시간 = 1일 [   ]시간', a: '1일 11시간', stageSubtitle: '1일 = 24시간', slots: [{ prefix: '1일', unit: '시간', answer: '11' }] },
];

const INTUITIVE_WEEK_TO_DAY: IntuitiveUnitItem[] = [
  { q: '3주일 2일 = [   ]일', a: '23일', stageSubtitle: '1주일 = 7일', slots: [{ unit: '일', answer: '23' }] },
  { q: '2주일 5일 = [   ]일', a: '19일', stageSubtitle: '1주일 = 7일', slots: [{ unit: '일', answer: '19' }] },
  { q: '2주일 3일 = [   ]일', a: '17일', stageSubtitle: '1주일 = 7일', slots: [{ unit: '일', answer: '17' }] },
  { q: '3주일 4일 = [   ]일', a: '25일', stageSubtitle: '1주일 = 7일', slots: [{ unit: '일', answer: '25' }] },
  { q: '1주일 5일 = [   ]일', a: '12일', stageSubtitle: '1주일 = 7일', slots: [{ unit: '일', answer: '12' }] },
  { q: '1주일 4일 = [   ]일', a: '11일', stageSubtitle: '1주일 = 7일', slots: [{ unit: '일', answer: '11' }] },
];

const INTUITIVE_DAY_TO_WEEK: IntuitiveUnitItem[] = [
  { q: '10일 = 1주일 [   ]일', a: '1주일 3일', stageSubtitle: '1주일 = 7일', slots: [{ prefix: '1주일', unit: '일', answer: '3' }] },
  { q: '11일 = 1주일 [   ]일', a: '1주일 4일', stageSubtitle: '1주일 = 7일', slots: [{ prefix: '1주일', unit: '일', answer: '4' }] },
  { q: '12일 = 1주일 [   ]일', a: '1주일 5일', stageSubtitle: '1주일 = 7일', slots: [{ prefix: '1주일', unit: '일', answer: '5' }] },
  { q: '13일 = 1주일 [   ]일', a: '1주일 6일', stageSubtitle: '1주일 = 7일', slots: [{ prefix: '1주일', unit: '일', answer: '6' }] },
  { q: '9일 = 1주일 [   ]일', a: '1주일 2일', stageSubtitle: '1주일 = 7일', slots: [{ prefix: '1주일', unit: '일', answer: '2' }] },
];

const INTUITIVE_YEAR_TO_MONTH: IntuitiveUnitItem[] = [
  { q: '1년 5개월 = [   ]개월', a: '17개월', stageSubtitle: '1년 = 12개월', slots: [{ unit: '개월', answer: '17' }] },
  { q: '1년 3개월 = [   ]개월', a: '15개월', stageSubtitle: '1년 = 12개월', slots: [{ unit: '개월', answer: '15' }] },
  { q: '1년 4개월 = [   ]개월', a: '16개월', stageSubtitle: '1년 = 12개월', slots: [{ unit: '개월', answer: '16' }] },
  { q: '1년 6개월 = [   ]개월', a: '18개월', stageSubtitle: '1년 = 12개월', slots: [{ unit: '개월', answer: '18' }] },
  { q: '1년 8개월 = [   ]개월', a: '20개월', stageSubtitle: '1년 = 12개월', slots: [{ unit: '개월', answer: '20' }] },
  { q: '1년 9개월 = [   ]개월', a: '21개월', stageSubtitle: '1년 = 12개월', slots: [{ unit: '개월', answer: '21' }] },
];

const INTUITIVE_MONTH_TO_YEAR: IntuitiveUnitItem[] = [
  { q: '18개월 = 1년 [   ]개월', a: '1년 6개월', stageSubtitle: '1년 = 12개월', slots: [{ prefix: '1년', unit: '개월', answer: '6' }] },
  { q: '15개월 = 1년 [   ]개월', a: '1년 3개월', stageSubtitle: '1년 = 12개월', slots: [{ prefix: '1년', unit: '개월', answer: '3' }] },
  { q: '16개월 = 1년 [   ]개월', a: '1년 4개월', stageSubtitle: '1년 = 12개월', slots: [{ prefix: '1년', unit: '개월', answer: '4' }] },
  { q: '19개월 = 1년 [   ]개월', a: '1년 7개월', stageSubtitle: '1년 = 12개월', slots: [{ prefix: '1년', unit: '개월', answer: '7' }] },
  { q: '20개월 = 1년 [   ]개월', a: '1년 8개월', stageSubtitle: '1년 = 12개월', slots: [{ prefix: '1년', unit: '개월', answer: '8' }] },
  { q: '21개월 = 1년 [   ]개월', a: '1년 9개월', stageSubtitle: '1년 = 12개월', slots: [{ prefix: '1년', unit: '개월', answer: '9' }] },
];

function buildEnlarged1MinClockRead(id: number, hour: number, minute: number): Problem {
  const ans = `${hour}시 ${minute}분`;
  return makeProblem(id, 5, '1분 단위 읽기', {
    questionText: '시계가 가리키는 시각을 쓰세요.',
    displayStr: `${ans} 시계 읽기`,
    answerStr: ans,
    mathVisual: { kind: 'clock', hour, minute, enlargedInCell: true },
    answerTemplate: {
      prefix: '답',
      slots: [
        { unit: '시', answer: String(hour) },
        { unit: '분', answer: String(minute) },
      ],
    },
  });
}

function buildHmToMinProblem(id: number, h: number, m: number): Problem {
  const total = h * 60 + m;
  return makeProblem(id, 5, '시간 → 분 변환', {
    questionText: `${h}시간 ${m}분 = [   ]분`,
    displayStr: `${h}시간 ${m}분 = [   ]분`,
    answerStr: `${total}분`,
    answerTemplate: {
      slots: [{ unit: '분', answer: String(total) }],
    },
  });
}

function buildMinToHmProblem(id: number, total: number, h: number, m: number): Problem {
  return makeProblem(id, 5, '분 → 시간·분 변환', {
    questionText: `${total}분 = [   ]시간 [   ]분`,
    displayStr: `${total}분 = [   ]시간 [   ]분`,
    answerStr: `${h}시간 ${m}분`,
    answerTemplate: {
      slots: [
        { unit: '시간', answer: String(h) },
        { unit: '분', answer: String(m) },
      ],
    },
  });
}

function buildIntuitiveUnitProblem(id: number, item: IntuitiveUnitItem): Problem {
  return makeProblem(id, 5, item.stageSubtitle, {
    questionText: item.q,
    displayStr: item.q,
    answerStr: item.a,
    answerTemplate: {
      slots: item.slots,
    },
  });
}

export function generateUnit_2_2_4_Problems(targetId: string): Problem[] {
  const stepNum = parseInt(targetId.replace('unit_2_2_4_step', ''), 10) || 1;

  // 1페이지(step08): 시계 1분 단위 읽기 단일 유형 통일 (확대 시계 SVG, 시침 빨강/분침 파랑)
  if (stepNum === 8) {
    const hardTwo = pickUnique(CLOCK_1MIN_HARD_POOL, 2);
    const usedKeys = new Set(hardTwo.map(c => `${c.h}_${c.m}`));
    const normalSeven = shuffle(CLOCK_1MIN_EXTENDED_POOL)
      .filter(c => !usedKeys.has(`${c.h}_${c.m}`))
      .slice(0, 7);
    // 1번 예시=48~57분 최고 오답 구간, 7번=학생 재풀이
    const ordered = [
      hardTwo[0],
      normalSeven[0],
      normalSeven[1],
      normalSeven[2],
      normalSeven[3],
      normalSeven[4],
      hardTwo[1],
      normalSeven[5],
      normalSeven[6],
    ];
    return ordered.map((c, idx) => buildEnlarged1MinClockRead(idx + 1, c.h, c.m));
  }

  // 2페이지(step09): 1시간 = 60분 양방향 변환 단일 유형 통일 (걸린 시간 삭제)
  if (stepNum === 9) {
    const restToMin = pickUnique(
      COMP_HM_TO_MIN_POOL.filter(it => !(it.h === 1 && it.m === 55)),
      4
    );
    const toMin = [{ h: 1, m: 55 }, ...restToMin];
    const toHm = pickUnique(COMP_MIN_TO_HM_POOL, 4);
    // 1번 예시=1시간 55분 → 115분, 이후 양방향 번갈아 배치 (중복 없음)
    const items: Problem[] = [
      buildHmToMinProblem(1, toMin[0].h, toMin[0].m),
      buildMinToHmProblem(2, toHm[0].total, toHm[0].h, toHm[0].m),
      buildHmToMinProblem(3, toMin[1].h, toMin[1].m),
      buildMinToHmProblem(4, toHm[1].total, toHm[1].h, toHm[1].m),
      buildHmToMinProblem(5, toMin[2].h, toMin[2].m),
      buildMinToHmProblem(6, toHm[2].total, toHm[2].h, toHm[2].m),
      buildHmToMinProblem(7, toMin[3].h, toMin[3].m),
      buildMinToHmProblem(8, toHm[3].total, toHm[3].h, toHm[3].m),
      buildHmToMinProblem(9, toMin[4].h, toMin[4].m),
    ];
    return items;
  }

  // 3페이지(step11): 달력·하루 단위 1배수 직관 변환 통일 (1일=24시간, 1주일=7일, 1년=12개월)
  if (stepNum === 11) {
    const d2h = pickUnique(INTUITIVE_DAY_TO_HOUR, 2);
    const h2d = pickUnique(INTUITIVE_HOUR_TO_DAY, 1);
    const w2d = pickUnique(INTUITIVE_WEEK_TO_DAY, 2);
    const d2w = pickUnique(INTUITIVE_DAY_TO_WEEK, 1);
    const y2m = pickUnique(INTUITIVE_YEAR_TO_MONTH, 1);
    const m2y = pickUnique(INTUITIVE_MONTH_TO_YEAR, 2);

    const ordered: IntuitiveUnitItem[] = [
      d2h[0], // #1 1일 □시간 → □시간
      h2d[0], // #2 □시간 → 1일 □시간
      w2d[0], // #3 □주일 □일 → □일
      d2w[0], // #4 □일 → 1주일 □일
      y2m[0], // #5 1년 □개월 → □개월
      m2y[0], // #6 □개월 → 1년 □개월
      d2h[1], // #7 1일 □시간 → □시간
      w2d[1], // #8 □주일 □일 → □일
      m2y[1], // #9 □개월 → 1년 □개월
    ];
    return ordered.map((item, idx) => buildIntuitiveUnitProblem(idx + 1, item));
  }

  // 총괄(step10): 개편된 3가지 핵심 유형(1분 시계 3 + 시간↔분 3 + 하루·달력 1배수 직관 변환 3)
  if (stepNum === 10) {
    const hardC = pickUnique(CLOCK_1MIN_HARD_POOL, 1)[0];
    const normC = pickUnique(CLOCK_1MIN_EXTENDED_POOL, 2);
    const toMin = pickUnique(COMP_HM_TO_MIN_POOL, 2);
    const toHm = pickUnique(COMP_MIN_TO_HM_POOL, 1)[0];
    const dItem = pickUnique([...INTUITIVE_DAY_TO_HOUR, ...INTUITIVE_HOUR_TO_DAY], 1)[0];
    const wItem = pickUnique([...INTUITIVE_WEEK_TO_DAY, ...INTUITIVE_DAY_TO_WEEK], 1)[0];
    const yItem = pickUnique([...INTUITIVE_YEAR_TO_MONTH, ...INTUITIVE_MONTH_TO_YEAR], 1)[0];
    return [
      buildEnlarged1MinClockRead(1, hardC.h, hardC.m),
      buildEnlarged1MinClockRead(2, normC[0].h, normC[0].m),
      buildEnlarged1MinClockRead(3, normC[1].h, normC[1].m),
      buildHmToMinProblem(4, toMin[0].h, toMin[0].m),
      buildMinToHmProblem(5, toHm.total, toHm.h, toHm.m),
      buildHmToMinProblem(6, toMin[1].h, toMin[1].m),
      buildIntuitiveUnitProblem(7, dItem),
      buildIntuitiveUnitProblem(8, wItem),
      buildIntuitiveUnitProblem(9, yItem),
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
