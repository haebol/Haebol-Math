/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis } from '../types/math';
import { gwaWa } from '../utils/koreanJosa';

export interface Unit1_2_5_LevelMeta {
  id: number;
  title: string;
  shortLabel: string;
  description: string;
  example: string;
  prereqDesc: string;
}

const LEVEL_METAS: Unit1_2_5_LevelMeta[] = [
  {
    id: 1,
    title: '① 몇 시 알아보기 (정각)',
    shortLabel: '몇 시 (정각)',
    description: '긴바늘이 12를 가리킬 때 짧은바늘이 가리키는 수를 읽어 몇 시인지 알아봅니다.',
    example: '짧은바늘 3, 긴바늘 12 → 3시',
    prereqDesc: '1~12 수의 순서와 시계 바늘 구분',
  },
  {
    id: 2,
    title: '② 몇 시 30분 알아보기',
    shortLabel: '몇 시 30분',
    description: '긴바늘이 6을 가리킬 때 짧은바늘이 두 수 사이에 있는 것을 보고 몇 시 30분으로 읽습니다.',
    example: '짧은바늘 4와 5 사이, 긴바늘 6 → 4시 30분',
    prereqDesc: '정각(몇 시) 읽기와 두 수 사이의 수 찾기',
  },
  {
    id: 3,
    title: '③ 몇 시와 몇 시 30분 구분하기',
    shortLabel: '몇 시 · 몇 시 30분 구분',
    description: '긴바늘이 12를 가리키는 정각과 6을 가리키는 30분 시각을 섞어 정확히 구분해 읽습니다.',
    example: '7시 vs 7시 30분, 12시 30분',
    prereqDesc: '몇 시와 몇 시 30분 바늘 위치 비교',
  },
  {
    id: 4,
    title: '④ 1시간 전·후 시각 구하기',
    shortLabel: '1시간 전·후 시각',
    description: '시계가 가리키는 시각에서 1시간 뒤 또는 1시간 전의 시각을 구합니다.',
    example: '3시에서 1시간 뒤 → 4시, 8시 30분에서 1시간 전 → 7시 30분',
    prereqDesc: '1 큰 수·1 작은 수와 정각·30분 읽기',
  },
  {
    id: 5,
    title: '⑤ 생활 속 시각과 하루 일과',
    shortLabel: '생활 속 시각·일과',
    description: '기상·등교·점심·하교·취침 등 하루 일과 시각을 시계와 문장으로 연결합니다.',
    example: '학교에 가는 8시 30분, 점심 먹는 12시 30분',
    prereqDesc: '정각·30분 읽기와 1시간 전·후 시각',
  },
  {
    id: 6,
    title: '[종합] 몇 시 · 몇 시 30분 읽기',
    shortLabel: '[종합] 정각·30분 읽기',
    description: '정각과 30분 아날로그 시계 9문항을 3×3 레이아웃으로 집중 연습합니다.',
    example: '2시, 5시 30분, 12시 30분',
    prereqDesc: '정각·30분 읽기 종합 점검',
  },
  {
    id: 7,
    title: '[종합] 바늘 위치와 1시간 전·후',
    shortLabel: '[종합] 바늘·시간 변화',
    description: '바늘 위치 설명, 1시간 전·후, 30분 후 시각을 3×3 9문항으로 종합 연습합니다.',
    example: '짧은바늘 9와 10 사이, 1시간 뒤 시각',
    prereqDesc: '시계 바늘 이해와 시간 변화 종합',
  },
  {
    id: 8,
    title: '[종합] 1-2 시계 보기 총괄',
    shortLabel: '[종합] 시계 보기 총괄',
    description: '1학년 2학기 5단원 시계 보기 전 유형을 3×3 9문항으로 총정리합니다.',
    example: '시계 읽기·바늘 설명·1시간 전후·일과 총괄',
    prereqDesc: '5단원 시계 보기 전 과정 총괄 평가',
  },
];

export const UNIT_1_2_5_STEPS: TargetAnalysis[] = LEVEL_METAS.map((lvl) => ({
  id: `unit_1_2_5_step${String(lvl.id).padStart(2, '0')}`,
  unitId: 1205,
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
    stage4Type: `unit_1_2_5_step${String(Math.max(1, lvl.id - 1)).padStart(2, '0')}`,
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

function prevClockHour(h: number): number {
  return h === 1 ? 12 : h - 1;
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
  minute: 0 | 30
): Problem {
  const ans = minute === 0 ? `${hour}시` : `${hour}시 30분`;
  const prompt =
    minute === 0
      ? '시계가 가리키는 시각을 쓰세요.'
      : '시계가 가리키는 시각을 쓰세요.';
  return makeProblem(id, stage, stageName, {
    questionText: prompt,
    displayStr: `${hour}시${minute === 30 ? ' 30분' : ''} 시계 읽기`,
    answerStr: ans,
    mathVisual: { kind: 'clock', hour, minute },
  });
}

function buildHandDescProblem(
  id: number,
  stage: 1 | 2 | 3 | 4 | 5,
  stageName: string,
  hour: number,
  minute: 0 | 30
): Problem {
  if (minute === 0) {
    const q = `짧은바늘이 ${hour}, 긴바늘이 12를 가리킵니다. 몇 시인가요?`;
    return makeProblem(id, stage, stageName, {
      questionText: q,
      displayStr: q,
      answerStr: `${hour}시`,
    });
  }
  const nxt = nextClockHour(hour);
  const q = `짧은바늘이 ${hour}${gwaWa(hour)} ${nxt} 사이, 긴바늘이 6을 가리킵니다. 몇 시 몇 분인가요?`;
  return makeProblem(id, stage, stageName, {
    questionText: q,
    displayStr: q,
    answerStr: `${hour}시 30분`,
  });
}

function buildOneHourShiftProblem(
  id: number,
  stage: 1 | 2 | 3 | 4 | 5,
  stageName: string,
  hour: number,
  minute: 0 | 30,
  dir: 'after' | 'before',
  withClock: boolean
): Problem {
  const targetH = dir === 'after' ? nextClockHour(hour) : prevClockHour(hour);
  const curText = minute === 0 ? `${hour}시` : `${hour}시 30분`;
  const ansText = minute === 0 ? `${targetH}시` : `${targetH}시 30분`;
  const label = dir === 'after' ? '1시간 뒤' : '1시간 전';
  if (withClock) {
    const q = `시계의 시각에서 ${label}는 몇 시${minute === 30 ? ' 몇 분' : ''}인가요?`;
    return makeProblem(id, stage, stageName, {
      questionText: q,
      displayStr: `${curText}의 ${label}`,
      answerStr: ansText,
      mathVisual: { kind: 'clock', hour, minute },
    });
  }
  const q = `${curText}에서 ${label}는 몇 시${minute === 30 ? ' 몇 분' : ''}인가요?`;
  return makeProblem(id, stage, stageName, {
    questionText: q,
    displayStr: q,
    answerStr: ansText,
  });
}

const DAILY_SCENARIOS: { h: number; m: 0 | 30; text: string }[] = [
  { h: 7, m: 30, text: '민수가 아침에 일어나는 시각입니다. 몇 시 몇 분인가요?' },
  { h: 8, m: 0, text: '가족과 아침밥을 먹는 시각입니다. 몇 시인가요?' },
  { h: 8, m: 30, text: '지우가 학교에 가는 시각입니다. 몇 시 몇 분인가요?' },
  { h: 9, m: 0, text: '1교시 수업이 시작하는 시각입니다. 몇 시인가요?' },
  { h: 10, m: 30, text: '쉬는 시간에 친구들과 노는 시각입니다. 몇 시 몇 분인가요?' },
  { h: 12, m: 30, text: '급식실에서 점심을 먹는 시각입니다. 몇 시 몇 분인가요?' },
  { h: 2, m: 0, text: '학교가 끝나고 집에 오는 시각입니다. 몇 시인가요?' },
  { h: 3, m: 30, text: '태권도 학원에 가는 시각입니다. 몇 시 몇 분인가요?' },
  { h: 4, m: 30, text: '놀이터에서 그네를 타는 시각입니다. 몇 시 몇 분인가요?' },
  { h: 5, m: 0, text: '집에서 책을 읽는 시각입니다. 몇 시인가요?' },
  { h: 6, m: 30, text: '가족과 저녁을 먹는 시각입니다. 몇 시 몇 분인가요?' },
  { h: 9, m: 30, text: '잠자리에 드는 시각입니다. 몇 시 몇 분인가요?' },
];

export function generateUnit_1_2_5_Problems(targetId: string): Problem[] {
  const stepNum = parseInt(targetId.replace('unit_1_2_5_step', ''), 10) || 1;
  const allHours = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  // 3×3 종합 (step06, step07, step08)
  if (stepNum === 6) {
    const hrs = pickUnique(allHours, 9);
    return hrs.map((h, idx) =>
      buildClockRead(idx + 1, 5, '정각·30분 읽기', h, idx % 2 === 0 ? 0 : 30)
    );
  }

  if (stepNum === 7) {
    const hrs = pickUnique(allHours, 9);
    const items: Problem[] = [
      buildHandDescProblem(1, 5, '시계 바늘 설명', hrs[0], 0),
      buildHandDescProblem(2, 5, '시계 바늘 설명', hrs[1], 30),
      buildHandDescProblem(3, 5, '시계 바늘 설명', hrs[2], 30),
      buildOneHourShiftProblem(4, 5, '1시간 뒤 시각', hrs[3], 0, 'after', true),
      buildOneHourShiftProblem(5, 5, '1시간 전 시각', hrs[4], 0, 'before', true),
      buildOneHourShiftProblem(6, 5, '1시간 뒤 시각', hrs[5], 30, 'after', true),
      buildOneHourShiftProblem(7, 5, '1시간 전 시각', hrs[6], 30, 'before', false),
      makeProblem(8, 5, '30분 뒤 시각', {
        questionText: `시계의 시각에서 30분 뒤는 몇 시 몇 분인가요?`,
        displayStr: `${hrs[7]}시의 30분 뒤`,
        answerStr: `${hrs[7]}시 30분`,
        mathVisual: { kind: 'clock', hour: hrs[7], minute: 0 },
      }),
      makeProblem(9, 5, '30분 뒤 시각', {
        questionText: `시계의 시각에서 30분 뒤는 몇 시인가요?`,
        displayStr: `${hrs[8]}시 30분의 30분 뒤`,
        answerStr: `${nextClockHour(hrs[8])}시`,
        mathVisual: { kind: 'clock', hour: hrs[8], minute: 30 },
      }),
    ];
    return items;
  }

  if (stepNum === 8) {
    const hrs = pickUnique(allHours, 7);
    const daily = pickUnique(DAILY_SCENARIOS, 2);
    return [
      buildClockRead(1, 5, '몇 시 읽기', hrs[0], 0),
      buildClockRead(2, 5, '몇 시 30분 읽기', hrs[1], 30),
      buildClockRead(3, 5, '몇 시 30분 읽기', 12, 30),
      buildHandDescProblem(4, 5, '시계 바늘 설명', hrs[2], 0),
      buildHandDescProblem(5, 5, '시계 바늘 설명', hrs[3], 30),
      buildOneHourShiftProblem(6, 5, '1시간 뒤 시각', hrs[4], 0, 'after', true),
      buildOneHourShiftProblem(7, 5, '1시간 전 시각', hrs[5], 30, 'before', true),
      makeProblem(8, 5, '하루 일과 시각', {
        questionText: daily[0].text,
        displayStr: daily[0].text,
        answerStr: daily[0].m === 0 ? `${daily[0].h}시` : `${daily[0].h}시 30분`,
        mathVisual: { kind: 'clock', hour: daily[0].h, minute: daily[0].m },
      }),
      makeProblem(9, 5, '하루 일과 시각', {
        questionText: daily[1].text,
        displayStr: daily[1].text,
        answerStr: daily[1].m === 0 ? `${daily[1].h}시` : `${daily[1].h}시 30분`,
        mathVisual: { kind: 'clock', hour: daily[1].h, minute: daily[1].m },
      }),
    ];
  }

  // Standard 2×5 (10문항: 1~4 선수학습, 5~6 누적복습, 7~10 오늘목표)
  const problems: Problem[] = [];

  // 1~4번 선수학습 (시계판 1~12 숫자 순서 및 시침·분침 위치 감각)
  const nextCandidates = pickUnique([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 2);
  const prevCandidates = pickUnique([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 2);
  const nextAns = (n: number) => (n === 12 ? 1 : n + 1);
  const prevAns = (n: number) => (n === 1 ? 12 : n - 1);

  if (stepNum <= 2) {
    problems.push(
      makeProblem(1, 1, '선수학습', {
        questionText: `시계에서 숫자 ${nextCandidates[0]} 다음 숫자는 [   ]입니다.`,
        displayStr: `시계 ${nextCandidates[0]} 다음 수`,
        answerStr: `${nextAns(nextCandidates[0])}`,
      }),
      makeProblem(2, 1, '선수학습', {
        questionText: `시계에서 숫자 ${prevCandidates[0]} 바로 앞 숫자는 [   ]입니다.`,
        displayStr: `시계 ${prevCandidates[0]} 앞 수`,
        answerStr: `${prevAns(prevCandidates[0])}`,
      }),
      makeProblem(3, 2, '선수학습', {
        questionText: `시계판 맨 위에 있는 숫자는 12이고, 맨 아래에 있는 숫자는 [   ]입니다.`,
        displayStr: `시계판 맨 아래 숫자`,
        answerStr: '6',
      }),
      makeProblem(4, 2, '선수학습', {
        questionText: `시계에서 몇 시인지 알려 주는 바늘은 (짧은바늘, 긴바늘) 중 무엇인가요?`,
        displayStr: `시침 구분`,
        answerStr: '짧은바늘',
      })
    );
  } else {
    problems.push(
      makeProblem(1, 1, '선수학습', {
        questionText: `시계에서 숫자 ${nextCandidates[1]} 다음 숫자는 [   ]입니다.`,
        displayStr: `시계 ${nextCandidates[1]} 다음 수`,
        answerStr: `${nextAns(nextCandidates[1])}`,
      }),
      makeProblem(2, 1, '선수학습', {
        questionText: `시계에서 숫자 ${prevCandidates[1]} 바로 앞 숫자는 [   ]입니다.`,
        displayStr: `시계 ${prevCandidates[1]} 앞 수`,
        answerStr: `${prevAns(prevCandidates[1])}`,
      }),
      makeProblem(3, 2, '선수학습', {
        questionText: `시계의 긴바늘이 12를 가리키면 정각(몇 시)이고, 6을 가리키면 몇 분인가요?`,
        displayStr: `긴바늘 6은 몇 분`,
        answerStr: '30분',
      }),
      makeProblem(4, 2, '선수학습', {
        questionText: `시계에서 몇 시인지 알려 주는 바늘은 (짧은바늘, 긴바늘) 중 무엇인가요?`,
        displayStr: `시침 구분`,
        answerStr: '짧은바늘',
      })
    );
  }

  // 5~6번 누적복습
  const revHours = pickUnique(allHours, 4);
  if (stepNum === 1) {
    problems.push(
      makeProblem(5, 3, '누적복습', {
        questionText: `시계의 짧은바늘이 ${revHours[0]}, 긴바늘이 12를 가리키면 몇 시인가요?`,
        displayStr: `짧은바늘 ${revHours[0]}, 긴바늘 12`,
        answerStr: `${revHours[0]}시`,
      }),
      makeProblem(6, 3, '누적복습', {
        questionText: `시계의 짧은바늘이 ${revHours[1]}, 긴바늘이 12를 가리키면 몇 시인가요?`,
        displayStr: `짧은바늘 ${revHours[1]}, 긴바늘 12`,
        answerStr: `${revHours[1]}시`,
      })
    );
  } else if (stepNum === 2) {
    problems.push(
      buildClockRead(5, 3, '누적복습', revHours[0], 0),
      buildClockRead(6, 3, '누적복습', revHours[1], 0)
    );
  } else if (stepNum === 3) {
    problems.push(
      buildClockRead(5, 3, '누적복습', revHours[0], 0),
      buildClockRead(6, 3, '누적복습', revHours[1], 30)
    );
  } else {
    problems.push(
      buildClockRead(5, 3, '누적복습', revHours[0], 30),
      buildHandDescProblem(6, 3, '누적복습', revHours[1], 30)
    );
  }

  // 7~10번 오늘목표 (5~6번 누적복습 시계 시각과 겹치지 않도록 분리 추출)
  const usedRevHours = new Set(revHours.slice(0, 2));
  const targetHours = pickUnique(
    allHours.filter(h => !usedRevHours.has(h)),
    4
  );
  if (stepNum === 1) {
    targetHours.forEach((h, i) => {
      problems.push(buildClockRead(7 + i, i < 2 ? 4 : 5, '오늘목표', h, 0));
    });
  } else if (stepNum === 2) {
    targetHours.forEach((h, i) => {
      problems.push(buildClockRead(7 + i, i < 2 ? 4 : 5, '오늘목표', h, 30));
    });
  } else if (stepNum === 3) {
    problems.push(
      buildClockRead(7, 4, '오늘목표', targetHours[0], 0),
      buildClockRead(8, 4, '오늘목표', targetHours[1], 30),
      buildHandDescProblem(9, 5, '오늘목표', targetHours[2], 30),
      buildClockRead(10, 5, '오늘목표', targetHours[3], 30)
    );
  } else if (stepNum === 4) {
    problems.push(
      buildOneHourShiftProblem(7, 4, '오늘목표', targetHours[0], 0, 'after', true),
      buildOneHourShiftProblem(8, 4, '오늘목표', targetHours[1], 0, 'before', true),
      buildOneHourShiftProblem(9, 5, '오늘목표', targetHours[2], 30, 'after', true),
      buildOneHourShiftProblem(10, 5, '오늘목표', targetHours[3], 30, 'before', false)
    );
  } else {
    const picked = pickUnique(DAILY_SCENARIOS, 4);
    picked.forEach((sc, i) => {
      problems.push(
        makeProblem(7 + i, i < 2 ? 4 : 5, '오늘목표', {
          questionText: sc.text,
          displayStr: sc.text,
          answerStr: sc.m === 0 ? `${sc.h}시` : `${sc.h}시 30분`,
          mathVisual: { kind: 'clock', hour: sc.h, minute: sc.m },
        })
      );
    });
  }

  return problems;
}
