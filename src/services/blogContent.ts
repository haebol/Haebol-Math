/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QuickUnitConfig } from './unitCatalog';
import { getUnitConceptSheet } from './conceptSheets';
import { WorksheetMode } from './generator';

import { BlogPostPayload, UnitPedagogyGuide } from './blog/types';
import { BLOG_GUIDES_G1_2 } from './blog/g1_2';
import { BLOG_GUIDES_G3_4 } from './blog/g3_4';
import { BLOG_GUIDES_G5_6 } from './blog/g5_6';
import {
  buildVacationCoverToc,
  getDefaultVacationStepIds,
  resolveVacationBundleItems,
} from './vacationBundle';
import { getSemesterSummaryGuide } from './semesterSummary';

export type { BlogPostPayload };

const GRADE_TERM_LABELS: Record<string, string> = {
  '1-1': '초등 1학년 1학기',
  '1-2': '초등 1학년 2학기',
  '2-1': '초등 2학년 1학기',
  '2-2': '초등 2학년 2학기',
  '3-1': '초등 3학년 1학기',
  '3-2': '초등 3학년 2학기',
  '4-1': '초등 4학년 1학기',
  '4-2': '초등 4학년 2학기',
  '5-1': '초등 5학년 1학기',
  '5-2': '초등 5학년 2학기',
  '6-1': '초등 6학년 1학기',
  '6-2': '초등 6학년 2학기',
};

const CONCEPT_CARD_NOTICE_FOOTER = `※ 개념 한 장 안내
모든 연산 PDF에 핵심 수학 개념을 담은 개념 카드 한 장을 추가할 예정입니다. 자료 검토와 제작이 완료되는 대로 업데이트된 파일로 다시 찾아오겠습니다.`;

export function getGradeTermKorean(gradeTerm: string): string {
  return GRADE_TERM_LABELS[gradeTerm] || `${gradeTerm}학기`;
}

/**
 * PDF 다운로드 파일명과 블로그 첨부파일 안내명을 동일하게 생성합니다.
 */
export function buildUnitPdfFileName(
  gradeTerm: string,
  unit: QuickUnitConfig,
  mode: WorksheetMode
): string {
  const modeKorean = mode === 'drill' ? '반복연산' : '누적연산';
  const cleanUnit = unit.shortName.replace(/[\s./]+/g, '_');
  const conceptSheet = getUnitConceptSheet(gradeTerm, unit.id);
  return `해볼수학_${gradeTerm}_${cleanUnit}_${modeKorean}_전단원(${unit.steps.length}차시+정답지${
    conceptSheet ? '+개념1장' : ''
  }).pdf`;
}

/**
 * 단원·모드·슬롯별 결정적 해시 선택기 (동일 단원 재렌더링 시 안정 유지, 글마다 자연스러운 워딩 변주)
 */
function pickVariant<T>(seed: string, variants: readonly T[]): T {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return variants[Math.abs(hash) % variants.length];
}

/**
 * 네이버 블로그 복붙용 줄간격 포맷터
 * - 소제목과 본문 사이: 빈 줄 1줄 (\n\n)
 * - 문단과 문단(또는 섹션) 사이: 빈 줄 2줄 (\n\n\n)
 */
function formatSection(heading: string, paragraphs: string[]): string {
  const cleanParagraphs = paragraphs.map(p => p.trim()).filter(Boolean);
  if (cleanParagraphs.length === 0) return heading.trim();
  return `${heading.trim()}\n\n${cleanParagraphs.join('\n\n\n')}`;
}

function joinBlocks(blocks: string[]): string {
  return blocks
    .map(b => b.trim())
    .filter(Boolean)
    .join('\n\n\n');
}

/**
 * 1번 글: 해볼수학 웹 & 학습지 특징 소개글 (현직 수학협력강사·기초학력 강사 경험 기반)
 */
export function buildIntroBlogPost(): BlogPostPayload {
  const title =
    '[해볼수학] 잊어도 괜찮아, 매일 다시 만나니까 — 현직 수학협력강사가 만든 초등 무료 누적연산 학습지 (haebol.com)';

  const body = joinBlocks([
    '안녕하세요, 해볼입니다 :)',
    '현직 수학협력강사이자 기초학력 강사로 교실에서 아이들을 만나다 보면 가장 자주 듣는 말이 있습니다.\n"선생님, 어제는 알았는데 오늘 또 까먹었어요..."',
    '기초가 흔들리는 아이들은 오늘 배운 것만 몰라서 멈추는 게 아닙니다.\n나눗셈을 풀어야 하는데 구구단이 흐릿하고, 세 자리 뺄셈을 해야 하는데 받아내림 기초가 헷갈려 손이 멈추는 경우가 대부분이죠.',
    '그래서 아이들이 자주 잊는 연산을 한 장 안에서 자연스럽게 다시 연결해 주는 무료 학습지 웹 서비스, 해볼수학(math.haebol.com)을 직접 만들었습니다.',
    formatSection('🌙 1. 해볼수학만의 3단 구조 10문항 [선수학습 / 누적복습 / 오늘목표]', [
      '해볼수학 누적연산 학습지는 A4 한 장에 딱 10문항이 들어갑니다.\n아이의 기억이 끊기지 않도록 3단계 계단으로 구성했습니다.',
      '1~4번 [선수학습] : 오늘 목표를 푸는 데 꼭 필요한 이전 학기·이전 학년 연산으로 손을 풉니다.\n5~6번 [누적복습] : 바로 앞 단원이나 직전 차시를 잊지 않도록 2문항씩 가볍게 다시 만납니다.\n7~10번 [오늘목표] : 워밍업이 끝난 상태에서 오늘의 핵심 연산 4문항에 집중합니다.',
      '아이 스스로 "아까 위에서 푼 계산을 그대로 쓰면 되네!" 하고 연결고리를 느끼는 것이 핵심입니다.',
    ]),
    formatSection('🌙 2. 단원 전체 흐름 [누적연산 / 특화 / 종합] · [반복연산 / 특화 / 종합]', [
      '• [누적연산] / [반복연산] : 교과 차시 흐름에 맞춰 잘게 쪼갠 하루 10문항 스몰스텝 학습지입니다. 넓은 풀이 여백을 두어 과정을 직접 적으며 끝까지 해내는 성취감을 지켜 줍니다.',
      '• [특화] : 여러 반을 지도하며 아이들이 유독 많이 헷갈리거나 공통 오개념을 보이는 구간만 따로 모아 집중 훈련할 수 있게 만들었습니다.',
      '• [종합] : 단원평가·수행평가 전 단원 전체를 9문항(3×3)으로 한눈에 훑어보는 마무리 점검지입니다.',
    ]),
    formatSection('🌙 3. 상황에 맞게 고르는 학습지 라인업 (초등 1~6학년 전 12학기 71단원)', [
      '1) 누적연산 버전 : 선수학습 → 누적복습 → 오늘목표 3단 구성으로, 이전 연산까지 빠짐없이 연결하고 싶을 때 추천합니다.\n2) 반복연산 버전 : 오늘 목표 유형만 10문항 집중 반복해 손에 익히고 싶을 때 활용하세요.\n3) 방학연산 묶음 : 학기 핵심 [종합] 차시만 엄선해 잉크 절약 흰색 표지 + 1번 대표 예시풀이 + 한 장 압축 정답지로 묶은 방학 특강용 문제집입니다.',
      '웹에서 [새로] 버튼만 누르면 숫자가 매번 바뀌어 무한대로 연습할 수 있고, 바로 A4 1장으로 깔끔하게 인쇄할 수 있습니다.',
    ]),
    formatSection('🌙 4. 해볼수학 바로가기', [
      '해볼 통합 허브 : https://haebol.com\n해볼수학 바로가기 : https://math.haebol.com',
      '잊어도 괜찮아, 매일 다시 만나니까.\n앞으로 학년별·단원별 무료 PDF 학습지부터 방학연산 묶음까지 꾸준히 나누어 드리겠습니다. 필요한 단원이 있다면 댓글로 편하게 남겨 주세요 :)',
    ]),
    CONCEPT_CARD_NOTICE_FOOTER,
  ]);

  const hashtags =
    '#해볼수학 #초등연산 #초등수학무료학습지 #누적연산 #반복연산 #방학연산 #기초학력 #수학협력강사 #무료프린트학습지 #스몰스텝연산 #haebol';

  return { title, body, hashtags };
}

/**
 * 전 학년·전 단원(71개 단원) 맞춤 현장 발문팁·지도팁·차별화 특징 문구 데이터베이스
 * (학년군별 모듈 src/services/blog/{g1_2,g3_4,g5_6}.ts 병합)
 */
const UNIT_PEDAGOGY_GUIDES: Record<string, UnitPedagogyGuide> = {
  ...BLOG_GUIDES_G1_2,
  ...BLOG_GUIDES_G3_4,
  ...BLOG_GUIDES_G5_6,
};

function getPedagogyGuide(gradeTerm: string, unit: QuickUnitConfig): UnitPedagogyGuide {
  const key = `${gradeTerm}::${unit.id}`;
  if (UNIT_PEDAGOGY_GUIDES[key]) {
    return UNIT_PEDAGOGY_GUIDES[key];
  }
  return {
    summary: `${getGradeTermKorean(gradeTerm)} ${unit.fullName}의 핵심 연산을 차근차근 익히는 단원입니다.`,
    prereqChain: '선수학습(1~4번)과 누적복습(5~6번)을 거쳐 오늘목표(7~10번)까지 A4 한 장 안에서 자연스럽게 연결됩니다.',
    cumulativeFeatureNote: '오늘 배울 목표를 달성하기 위해 꼭 필요한 선수학습과 직전 복습을 한 장 안에 담아, 잊어버린 개념을 다시 채우며 성장하도록 구성했습니다.',
    drillFeatureNote: '오늘 목표 유형만 적은 문항과 넉넉한 풀이 여백으로 집중 연습해 연산 자신감을 높여 줍니다.',
    flowSummary: '기초 개념 → 핵심 유형 단계별 연습 → [특화] → [종합]',
    hardSpots: ['계산 과정을 급하게 암산하다가 생기는 자리·부호 실수'],
    questioningTips: ['"식을 풀기 전에 어떤 계산인지 먼저 소리 내어 읽어 볼까?"'],
    coachingTips: ['문항 아래 넓은 풀이 여백을 활용해 과정을 짧게 적는 습관을 길러 주세요.'],
    tags: ['#초등수학', `#${gradeTerm}수학`],
  };
}

function getSpecialStepLabel(unit: QuickUnitConfig): string | null {
  const special = unit.steps.find(
    s => s.title.includes('[특화]') || (s.shortLabel && s.shortLabel.includes('[특화]'))
  );
  if (!special) return null;
  return (special.shortLabel || special.title).replace(/^\[특화\]\s*/, '').trim();
}

export function buildUnitBlogPost(params: {
  gradeTerm: string;
  unit: QuickUnitConfig;
  mode: WorksheetMode;
  introPostUrl: string;
}): BlogPostPayload {
  const { gradeTerm, unit, mode, introPostUrl } = params;
  const gradeLabel = getGradeTermKorean(gradeTerm);
  const guide = getPedagogyGuide(gradeTerm, unit);
  const isCumulative = mode === 'cumulative';
  const stepCount = unit.steps.length;
  const cleanUnitTitle = unit.shortName.replace(/^\d+\.\s*/, '').trim();
  const unitDisplayTitle = `${gradeLabel} ${unit.id}단원 ${cleanUnitTitle}`;
  const conceptSheet = getUnitConceptSheet(gradeTerm, unit.id);
  const pdfFileName = buildUnitPdfFileName(gradeTerm, unit, mode);
  const specialLabel = getSpecialStepLabel(unit);

  const seedBase = `${gradeTerm}::${unit.id}::${mode}`;

  // 1. 제목 형식 통일 (기초학력 표기 제외, 누적연산 / 반복연산 명확히 구분)
  const title = isCumulative
    ? `[해볼수학] ${unitDisplayTitle} 무료 연산 학습지 PDF (누적연산)`
    : `[해볼수학] ${unitDisplayTitle} 무료 연산 학습지 PDF (반복연산)`;

  // 2. 차시 목록 (깔끔한 1줄 1차시, 불필요한 앞번호 중복 제거)
  const stepListText = unit.steps
    .map(s => (s.shortLabel || s.title).trim())
    .join('\n');

  // 3. 도입부 (저품질 중복 회피를 위해 글마다 자연스럽게 변주)
  const greeting = pickVariant(`${seedBase}:greet`, [
    '안녕하세요, 해볼입니다 :)',
    '안녕하세요, 해볼입니다.',
    '안녕하세요, 해볼수학입니다 :)',
    '반갑습니다, 해볼입니다 :)',
  ]);

  const introParagraph = isCumulative
    ? pickVariant(`${seedBase}:intro-c`, [
        `오늘은 ${unitDisplayTitle} 전단원 무료 연산 학습지(누적연산 버전) PDF를 나누어 드립니다.\n${guide.summary}`,
        `${unitDisplayTitle} 단원을 공부하는 아이들을 위해 누적연산 버전 전단원 무료 PDF를 준비했습니다.\n${guide.summary}`,
        `이번 자료는 ${unitDisplayTitle} 전단원을 이전에 배운 연산과 연결해 연습하는 해볼수학 누적연산 PDF입니다.\n${guide.summary}`,
        `수학협력강사·기초학력 강사로 현장에서 아이들과 만나며 꼭 필요하다고 느낀 흐름을 담아 ${unitDisplayTitle} 누적연산 전단원 PDF를 정리했습니다.\n${guide.summary}`,
        `${unitDisplayTitle} 무료 학습지(누적연산 버전) 총 ${stepCount}차시를 한 파일로 묶어 공유합니다.\n${guide.summary}`,
      ])
    : pickVariant(`${seedBase}:intro-d`, [
        `오늘은 ${unitDisplayTitle} 전단원 무료 연산 학습지(반복연산 버전) PDF를 나누어 드립니다.\n${guide.summary}`,
        `기초학력 지도를 하다 보면 한 가지 유형만 차분히 손에 익혀야 하는 순간이 꼭 있습니다.\n오늘은 ${unitDisplayTitle} 핵심 유형을 집중 연습하는 반복연산 버전(총 ${stepCount}차시) PDF를 공유합니다.`,
        `${unitDisplayTitle}에서 오늘 배운 목표 유형만 집중해서 다질 수 있도록 반복연산 버전 전단원 PDF를 준비했습니다.\n${guide.summary}`,
        `이전 복습 없이 오늘 차시만 또박또박 반복하고 싶은 학생들을 위해 ${unitDisplayTitle} 반복연산 전단원 학습지(총 ${stepCount}차시)를 묶어 나누어 드립니다.`,
        `현장에서 기초학력 학생들을 지도하며 만든 ${unitDisplayTitle} 반복연산 버전 무료 PDF입니다.\n${guide.summary}`,
      ]);

  const introPhotoHint = isCumulative
    ? '[사진 1: 누적연산 학습지 대표 이미지 또는 미리보기]'
    : '[사진 1: 반복연산 학습지 대표 이미지 또는 미리보기]';

  // 4. 버전별 특징 섹션 (2-2 곱셈구구 전용 심화 소개 + 일반 단원 누적/반복 문체 변주)
  const isGrade2Multiplication = gradeTerm === '2-2' && unit.id === 2;
  let featureSection: string;

  if (isGrade2Multiplication && !isCumulative) {
    featureSection = formatSection(
      '🌙 구구단만큼은 다릅니다 — 빈틈없이 설계한 6단계 + 앞·뒤 분할 구성',
      [
        guide.drillFeatureNote,
        `① 덧셈(N씩 더하기) : 같은 수를 더하는 곱셈의 원리부터 연결\n② 바로(순서대로) 구구단 : 기본 리듬으로 단단히 익히기\n③ 반전 구구단 : 앞뒤 숫자를 바꿔(예: 3×7 ↔ 7×3) 교환법칙 감각 깨우기\n④ 거꾸로 구구단 : 처음부터 외우지 않고 역순으로 바로 꺼내는 연습\n⑤ 랜덤 구구단 : 순서를 섞어 진짜 암기 여부 점검\n⑥ 빈칸 구구단(N × □ = 답) : 3학년 1·2학기 나눗셈 몫 찾기의 핵심 밑거름`,
        `기초학력 강사로 현장에서 구구단을 힘들어하는 친구들을 정말 많이 만났습니다.\n그래서 한 단을 통째로(×1~×9) 외우기 버거운 아이도 끝까지 해낼 수 있도록 각 단마다 [앞(×1~×5)] · [뒤(×6~×9)] · [전체(×1~×9)] 버전을 따로 나누어 두었습니다.`,
        `특히 ⑥ 빈칸 구구단과 랜덤·반전 구성은 2학년 구구단에서 끝나지 않고, 3학년 1학기·2학기 나눗셈에서 몫을 찾을 때도 교실에서 아주 요긴하게 써먹을 수 있습니다.\n마지막 [특화] '${specialLabel || '곱셈의 원리'}'까지 함께 묶어 총 ${stepCount}차시로 구성했습니다.`,
      ]
    );
  } else if (isGrade2Multiplication && isCumulative) {
    featureSection = formatSection(
      '🌙 잊지 않는 구구단! 묶음 누적 + 3학년 나눗셈까지 이어지는 설계',
      [
        guide.cumulativeFeatureNote,
        `• 초반 묶음 : 2·5단, 3·4단, 6·7단, 8·9단 두 단씩 짝지어 집중 누적\n• 중반 묶음 : 가장 많이 헷갈리는 6·7·8단, 7·8·9단 3개 단 동시 회상\n• [특화] ${specialLabel || '곱셈의 원리'} : 묶음·몇 배·덧셈식을 곱셈식으로 단단히 연결\n• [종합] 2~5단 / 6~9단 / 2~9단 전체 마무리 완성`,
        `기초학력 지도 현장에서는 먼저 [반복연산]의 앞(×1~×5)·뒤(×6~×9)·전체(덧셈→바로→반전→거꾸로→랜덤→빈칸)로 한 단씩 완벽히 다진 뒤, 이 [누적연산] 묶음 학습지로 넘어오면 잊어버리지 않고 3학년 1·2학기 나눗셈까지 자연스럽게 이어집니다.`,
      ]
    );
  } else if (isCumulative) {
    const featureHeading = pickVariant(`${seedBase}:h1-c`, [
      '🌙 누적연산, 무엇인가요? [선수학습 / 누적복습 / 오늘목표]',
      '🌙 해볼수학 누적연산 3단 구성 [선수학습 · 누적복습 · 오늘목표]',
      '🌙 한 장으로 연결하는 누적연산 학습 흐름',
      '🌙 이 단원에 누적연산이 필요한 이유',
      '🌙 [선수학습 → 누적복습 → 오늘목표] 하루 10문항 구성',
    ]);

    const structureDesc = pickVariant(`${seedBase}:struct-c`, [
      `1. 선수학습 (1~4번) : 이번 단원을 풀기 위해 꼭 필요한 이전 연산으로 먼저 손을 풉니다.\n2. 누적복습 (5~6번) : 직전 차시나 앞 단원 내용을 잊지 않도록 2문항씩 되살립니다.\n3. 오늘목표 (7~10번) : 넓은 풀이 여백 안에서 오늘의 핵심 유형 4문항에 집중합니다.\n\n\n이 단원의 연결 흐름은 ${guide.prereqChain}`,
      `해볼수학 누적연산은 A4 한 장(10문항)을 3단계로 나눕니다.\n• 1~4번 선수학습 / 5~6번 누적복습 / 7~10번 오늘목표\n• ${guide.prereqChain}`,
      `한 장의 흐름은 다음과 같습니다.\n${guide.prereqChain}\n하루 딱 10문항 스몰스텝과 넉넉한 풀이 공간을 두어, 아이가 계산 과정을 직접 적으며 끝까지 해내는 성취감을 지켜 줍니다.`,
      `• 선수학습 4문항 : 오늘 연산의 바탕이 되는 기초 계산 예열\n• 누적복습 2문항 : 바로 앞 차시 기억 되살리기\n• 오늘목표 4문항 : 오늘 달성할 핵심 유형 집중 풀이\n${guide.prereqChain}`,
    ]);

    const unitPackSummary = specialLabel
      ? pickVariant(`${seedBase}:pack-c`, [
          `단원 전체는 [누적연산]으로 기본기를 쌓고, 유독 헷갈리는 '${specialLabel}' 구간은 [특화]로 집중 보강한 뒤, 단원평가 전 [종합] 9문항으로 정리할 수 있게 구성했습니다.`,
          `차시별 [누적연산]과 함께 현장 오개념을 모아 둔 [특화](${specialLabel}), 마무리 점검용 [종합] 9문항까지 한 번에 이어집니다.`,
          `[누적연산 / 특화 / 종합] 체계로 구성해 기본기 → '${specialLabel}' 집중 보강 → 단원평가 대비까지 한 파일로 끝낼 수 있습니다.`,
        ])
      : `[누적연산]으로 기본기를 다지고, 아이들이 자주 막히는 구간은 [특화]로 보강한 뒤 [종합] 9문항으로 단원 전체를 점검할 수 있게 구성했습니다.`;

    featureSection = formatSection(featureHeading, [
      guide.cumulativeFeatureNote,
      structureDesc,
      unitPackSummary,
    ]);
  } else {
    const featureHeading = pickVariant(`${seedBase}:h1-d`, [
      '🌙 반복연산, 언제 활용하면 좋을까요?',
      '🌙 오늘 목표만 집중! 반복연산 버전 특징',
      '🌙 [반복연산 / 특화 / 종합] 활용 가이드',
      '🌙 반복연산 버전, 이렇게 쓰면 좋습니다',
      '🌙 하루 10문항 집중 훈련, 반복연산 구성 안내',
    ]);

    const modeCompare = pickVariant(`${seedBase}:compare-d`, [
      `[누적연산]이 선수학습과 이전 차시 복습을 함께 챙기는 버전이라면, [반복연산]은 오늘 목표 유형만 10문항 반복해 손에 익히는 집중 훈련용입니다.`,
      `누적연산 버전에서는 선수학습·복습을 챙기느라 오늘 목표가 4문항이지만, 반복연산 버전은 오늘 차시만 10문항을 넉넉한 여백으로 차분히 반복할 수 있도록 따로 구성했습니다.`,
      `개념은 이해했는데 계산이 아직 서툴거나, 특정 차시만 따로 더 연습시키고 싶을 때 [반복연산] 버전을 꺼내 쓰시면 가장 효과적입니다.`,
      `한 장에 빽빽한 30~40문제 대신 오늘 목표 딱 10문항만 담아, 기초학력 학생도 부담 없이 끝까지 풀며 정확도를 높일 수 있게 만들었습니다.`,
    ]);

    const drillPackSummary = specialLabel
      ? pickVariant(`${seedBase}:pack-d`, [
          `전체 흐름은 '${guide.flowSummary}' 순으로 총 ${stepCount}차시입니다.\n특히 아이들이 많이 헤매는 '${specialLabel}'은 [특화]로 따로 보강하고, 마지막 [종합] 9문항으로 단원평가까지 대비할 수 있습니다.`,
          `학습 흐름 : ${guide.flowSummary}\n차시별 [반복연산] 뒤에 [특화](${specialLabel})와 [종합] 9문항을 함께 묶어 두어 단원 마무리 숙제로도 활용하기 좋습니다.`,
          `• [반복연산] 오늘 목표 유형 10문항 집중 연습\n• [특화] '${specialLabel}' 취약 구간 집중 보강\n• [종합] 단원평가·수행평가 대비 9문항 총정리`,
        ])
      : `학습 흐름 : ${guide.flowSummary}\n차시별 [반복연산] 뒤에 [특화]와 [종합] 9문항을 함께 구성해 단원 마무리까지 한 번에 점검할 수 있습니다.`;

    featureSection = formatSection(featureHeading, [
      guide.drillFeatureNote,
      modeCompare,
      drillPackSummary,
    ]);
  }

  // 5. 전단원 PDF 구성 섹션
  const bundleLabel = conceptSheet
    ? `총 ${stepCount}차시 + 통합 정답지 + 개념 1장`
    : `총 ${stepCount}차시 + 통합 정답지`;

  const tocHeading = pickVariant(`${seedBase}:h2`, [
    `🌙 전단원 PDF 구성 (${bundleLabel})`,
    `🌙 수록 차시 한눈에 보기 (${bundleLabel})`,
    `🌙 PDF 목차 안내 (${bundleLabel})`,
    `🌙 전체 ${stepCount}차시 구성 목록`,
  ]);

  const tocPhotoHint = isCumulative
    ? '[사진 2: 특화 학습지 및 종합문제 미리보기]'
    : '[사진 2: 반복연산·특화·종합 구성 미리보기]';

  const tocSection = formatSection(tocHeading, [stepListText, tocPhotoHint]);

  // 6. 개념 1장 보너스 (현재 개념 카드가 이미 탑재된 단원만 본문 안내 노출)
  const conceptBonusSection = conceptSheet
    ? formatSection('🎁 보너스 수록 | 핵심 개념 1장', [
        '"선생님이 없어도 혼자 풀 수 있어요!"\n집에서 숙제를 풀다 방법이 기억나지 않을 때 아이가 스스로 펼쳐 보고 해결할 수 있도록, 단원 핵심 개념 6컷(잉크 절약 컬러)을 A4 한 장에 담아 PDF 맨 뒤에 함께 묶어 두었습니다.',
      ])
    : '';

  // 7. 무료 학습지 다운로드 섹션
  const downloadHeading = pickVariant(`${seedBase}:h3`, [
    '🌙 무료 학습지 다운로드',
    '🌙 전단원 무료 PDF 받기',
    '🌙 PDF 파일 다운로드 및 활용 안내',
    '🌙 무료 프린트 PDF 첨부',
  ]);

  const downloadNote = pickVariant(`${seedBase}:dl-note`, [
    `[첨부파일: ${pdfFileName}]\n통합 정답지도 파일 뒷부분에 함께 들어 있습니다. 첨부된 PDF를 바로 A4로 인쇄해 사용하실 수 있습니다.`,
    `[첨부파일: ${pdfFileName}]\n전 차시 학습지와 통합 정답지가 한 파일에 묶여 있어 A4 용지로 바로 출력해 활용하시면 됩니다.`,
    `[첨부파일: ${pdfFileName}]\n별도 편집 없이 바로 A4 인쇄가 가능하며, 맨 뒤에 통합 정답지가 포함되어 있습니다.`,
  ]);

  const webGuideLine = introPostUrl.trim()
    ? `같은 유형을 다른 숫자로 무한 생성해 인쇄하고 싶으시다면 해볼수학 웹(https://math.haebol.com)에서 바로 이용해 보세요.\n해볼수학 활용법 자세히 보기 : ${introPostUrl.trim()}`
    : `같은 유형을 숫자를 바꿔 무한 생성·인쇄하고 싶으시다면 해볼수학 웹(https://math.haebol.com)에서 무료로 바로 이용하실 수 있습니다.`;

  // 자연수·소수 순수 사칙연산(+ - × ÷) 전 단원: 제이맨 점프 풀이 영상 QR 안내
  const PURE_ARITHMETIC_VIDEO_UNIT_KEYS = new Set([
    '1-1::3', // 3. 덧셈과 뺄셈
    '1-2::2', // 2. 덧셈과 뺄셈(1)
    '1-2::4', // 4. 덧셈과 뺄셈(2)
    '1-2::6', // 6. 덧셈과 뺄셈(3)
    '2-1::3', // 3. 덧셈과 뺄셈
    '3-1::1', // 1. 덧셈과 뺄셈
    '3-1::3', // 3. 나눗셈
    '3-1::4', // 4. 곱셈
    '3-2::1', // 1. 곱셈
    '3-2::2', // 2. 나눗셈
    '4-1::3', // 3. 곱셈과 나눗셈
    '4-2::3', // 3. 소수의 덧셈과 뺄셈
    '5-1::1', // 1. 자연수의 혼합 계산
    '5-2::4', // 4. 소수의 곱셈
    '6-1::3', // 3. 소수의 나눗셈
    '6-2::2', // 2. 소수의 나눗셈
  ]);
  const jmanVideoDeepLink = `https://jm.haebol.com/?grade=${gradeTerm}&unit=${unit.id}`;
  const jmanVideoGuideLine = PURE_ARITHMETIC_VIDEO_UNIT_KEYS.has(`${gradeTerm}::${unit.id}`)
    ? conceptSheet
      ? `🎬 개념 한 장과 개념 카드에는 제이맨이 슈퍼마리오처럼 자리 사이를 점프하며 계산 과정을 풀어 나가는 [영상 QR]이 함께 수록되어 있습니다.\n종이 풀이만으로 헷갈릴 때 QR을 찍거나 제이맨수학(${jmanVideoDeepLink})에서 계산 과정을 영상으로 바로 확인해 보세요!`
      : `🎬 자연수·소수 순수 연산 단원의 개념 카드와 개념 한 장에는 제이맨이 슈퍼마리오처럼 점프하며 계산 과정을 풀어 나가는 [영상 QR]이 함께 제공될 예정입니다.\n계산 과정을 영상으로 먼저 보고 싶다면 제이맨수학(${jmanVideoDeepLink})에서 바로 확인하실 수 있습니다.`
    : '';

  const downloadSection = formatSection(
    downloadHeading,
    [downloadNote, webGuideLine, jmanVideoGuideLine].filter(Boolean)
  );

  // 8. 현장 지도 포인트 섹션 (누적연산은 발문 중심, 반복연산은 지도·습관 중심으로 차별화)
  const pedagogyHeading = isCumulative
    ? pickVariant(`${seedBase}:h4-c`, [
        '🌙 기초학력 지도에서 살펴볼 부분',
        '🌙 교실·가정에서 짚어 주면 좋은 포인트',
        '🌙 이 단원에서 자주 막히는 지점 & 발문 팁',
        '🌙 지도할 때 꼭 확인해 주세요',
      ])
    : pickVariant(`${seedBase}:h4-d`, [
        '🌙 반복연산 지도 시 살펴볼 부분',
        '🌙 오답을 줄이는 현장 지도 팁',
        '🌙 반복 연습할 때 체크할 핵심 포인트',
        '🌙 아이들이 자주 헷갈리는 부분 & 지도 요령',
      ]);

  const hardSpotsBlock = `[자주 막히는 부분]\n${guide.hardSpots.map(s => `• ${s}`).join('\n')}`;

  const tipsBlock = isCumulative
    ? `[함께 나누면 좋은 발문]\n${guide.questioningTips.map(q => `• ${q}`).join('\n')}`
    : `[현장 지도 팁]\n${guide.coachingTips.map(c => `• ${c}`).join('\n')}`;

  const pedagogySection = formatSection(pedagogyHeading, [hardSpotsBlock, tipsBlock]);

  // 9. 마무리 인사 (변주)
  const closingBlock = pickVariant(`${seedBase}:close`, [
    `잊어도 괜찮아, 매일 다시 만나니까.\n아이들이 ${cleanUnitTitle} 단원에서 한 번에 완벽하지 않더라도, 매일 조금씩 반복하며 자신감을 쌓아 가길 응원합니다.\n도움이 되셨다면 공감과 댓글로 응원해 주세요 :)`,
    `수학은 한 번에 끝내기보다 잊을 만할 때 다시 만나며 단단해집니다.\n${cleanUnitTitle} 단원 학습에 이 자료가 작은 힘이 되길 바라며, 필요하신 단원이 있다면 댓글로 편하게 남겨 주세요 :)`,
    `잊어도 괜찮아, 매일 다시 만나니까.\n하루 한 장 스몰스텝으로 ${cleanUnitTitle} 기초를 탄탄히 다져 보세요. 공감과 댓글은 다음 단원 자료를 만드는 큰 힘이 됩니다!`,
    `아이들이 ${cleanUnitTitle} 앞에서 기죽지 않고 스스로 한 장을 끝내는 성취감을 느끼길 바랍니다.\n자료가 유익하셨다면 공감과 댓글로 응원 부탁드려요 :)`,
  ]);

  const body = joinBlocks([
    greeting,
    introParagraph,
    introPhotoHint,
    featureSection,
    tocSection,
    conceptBonusSection,
    downloadSection,
    pedagogySection,
    closingBlock,
    CONCEPT_CARD_NOTICE_FOOTER,
  ]);

  const baseTags = [
    '#해볼수학',
    '#초등연산무료학습지',
    isCumulative ? '#누적연산' : '#반복연산',
    '#무료PDF학습지',
    '#기초학력',
    '#수학협력강사',
  ];
  const hashtags = Array.from(new Set([...guide.tags, ...baseTags])).join(' ');

  return { title, body, hashtags };
}

/**
 * 3번 챕터: 학기별 방학연산 묶음 무료 PDF 블로그 공유글 생성기 (전 12학기)
 */
export function buildVacationBlogPost(params: {
  gradeTerm: string;
  introPostUrl: string;
}): BlogPostPayload {
  const { gradeTerm, introPostUrl } = params;
  const gradeLabel = getGradeTermKorean(gradeTerm);
  const [gradeNum, termNum] = gradeTerm.split('-');
  const seasonLabel = termNum === '1' ? '여름방학' : '겨울방학 · 봄방학';
  const defaultIds = getDefaultVacationStepIds(gradeTerm);
  const items = resolveVacationBundleItems(gradeTerm, defaultIds);
  const tocGroups = buildVacationCoverToc(items);
  const sheetCount = items.length;
  const seedBase = `vacation::${gradeTerm}`;

  const title = `[해볼수학] ${gradeLabel} 방학연산 묶음 무료 PDF (표지 + 핵심 ${sheetCount}장 + 1장 정답지)`;

  const pdfFileName = `해볼수학_${gradeTerm}_방학연산_묶음(표지+${sheetCount}장+정답지).pdf`;

  const greeting = pickVariant(`${seedBase}:greet`, [
    '안녕하세요, 해볼입니다 :)',
    '안녕하세요, 해볼수학입니다 :)',
    '반갑습니다, 해볼입니다 :)',
  ]);

  const introParagraph = pickVariant(`${seedBase}:intro`, [
    `${seasonLabel}을 맞아 ${gradeLabel} 핵심 연산만 꼭 골라 묶은 [방학연산 묶음] 무료 PDF를 나누어 드립니다.\n두꺼운 문제집을 끝까지 못 풀고 지치는 대신, 꼭 챙겨야 할 단원 핵심만 ${sheetCount}장으로 압축해 방학 동안 가볍게 완주할 수 있도록 구성했습니다.`,
    `방학 때 지난 학기 연산이 흔들리지 않도록 ${gradeLabel} 핵심 연산 종합 차시만 엄선해 총 ${sheetCount}장짜리 방학연산 문제집으로 묶어 보았습니다.\n표지부터 본문 ${sheetCount}장, 한 장 압축 정답지까지 PDF 한 파일로 바로 출력해 쓰실 수 있습니다.`,
    `${gradeLabel}에서 기초학력 학생에게 "이것만큼은 꼭 잡고 넘어가자!" 싶은 핵심 연산만 추려 ${sheetCount}장 분량의 방학연산 묶음 PDF를 준비했습니다.\n가정에서도, 방학 특강 교실에서도 부담 없이 한 권으로 완주해 보세요.`,
  ]);

  const tocLines = tocGroups
    .map(group => {
      const pageSpan =
        group.startPage === group.endPage
          ? `${group.startPage}쪽`
          : `${group.startPage}~${group.endPage}쪽`;
      return `• ${group.unitShortName} (${pageSpan}) : ${group.stepLabels.join(' / ')}`;
    })
    .join('\n');

  const recommendedDays = sheetCount <= 10 ? '1~2주(하루 1장)' : '2~3주(하루 1~2장)';

  const featureSection = formatSection('🌙 해볼 방학연산 묶음, 이렇게 다릅니다', [
    `1) 꼭 필요한 핵심 연산 [종합]만 엄선 (${sheetCount}장)\n모든 세부 차시를 무작정 늘리지 않고, 현장에서 기초학력 학생에게 꼭 한 장씩 뽑아 주고 싶은 핵심 연산 종합 차시만 담았습니다. (도형·자료 등 비연산 단원은 기본 제외해 연산 집중도를 높였습니다.)`,
    `2) A4 한 장 9문항(3×3) + 1번 대표 예시풀이\n빽빽한 문제 대신 넉넉한 풀이 여백으로 9문항을 배치했고, 1번 문항은 가장 헷갈리기 쉬운 핵심 유형의 대표 예시풀이로 두어 아이 스스로 풀이 흐름을 보며 해결할 수 있습니다.`,
    `3) 잉크 절약 수채화 표지 & 한 장 압축 정답지\n가정·학교 프린터 잉크 부담을 줄이도록 표지는 깔끔한 흰색 바탕에 상단 수채화 일러스트만 살렸고, 정답지는 불필요한 박스 없이 전체 ${sheetCount}장 분량이 A4 딱 1장 안에 깔끔하게 인쇄되도록 압축했습니다.`,
  ]);

  const tocSection = formatSection(
    `🌙 ${gradeLabel} 방학연산 수록 목차 (표지 + 본문 ${sheetCount}장 + 1장 정답지)`,
    [
      tocLines,
      '[사진 2: 잉크 절약 표지 · 본문 3×3 학습지 · 1장 압축 정답지 미리보기]',
    ]
  );

  const routineSection = formatSection('🌙 방학 기간 추천 활용 루틴', [
    `• 권장 완주 기간 : ${recommendedDays} — 하루에 딱 1장(또는 2장)씩, 정해진 시간에 가볍게 푸는 것이 핵심입니다.\n• 스스로 점검하기 : 1번 대표 예시풀이를 눈으로 한 번 따라 읽은 뒤 2~9번을 풀면 혼자서도 막힘이 크게 줄어듭니다.\n• 취약 단원 보강 : 틀린 문제가 3개 이상 나온 쪽이 있다면, 해볼수학 웹에서 해당 단원 [누적연산] 또는 [반복연산]을 1~2장 더 출력해 보강해 주세요.`,
  ]);

  const vacationDeepLink = `https://math.haebol.com/?grade=${gradeTerm}&mode=vacation`;

  const downloadSection = formatSection('🌙 무료 방학연산 PDF 다운로드 (바로 인쇄용 통합 파일)', [
    `[첨부파일: ${pdfFileName}]\n기본 표지 1장 + 핵심 연산 본문 ${sheetCount}장 + 한 장 압축 정답지가 하나의 PDF 파일에 모두 들어 있습니다. 별도 설정 없이 바로 A4로 인쇄해 제본·클립으로 묶어 활용해 보세요.`,
  ]);

  const webCustomizeSection = formatSection(
    '🌙 표지 고르기 · 아이 이름 넣기 · 새 문제로 다시 풀기는 홈페이지에서!',
    [
      `블로그에 첨부한 PDF는 바로 인쇄해 쓰실 수 있는 기본 1종 고정 버전입니다.\n만약 아래 기능이 필요하시다면 해볼수학 홈페이지 [방학연산] 메뉴에서 무료로 바로 맞춤 출력하실 수 있습니다.`,
      `• 표지 4종 직접 고르기 : 겨울·여름 / 저학년·고학년 수채화 표지 4종 중 아이 취향대로 선택\n• 우리 아이 이름 표지 & 한 번에 인쇄 : 표지에 학교·이름을 입력한 뒤 상단 [인쇄] 버튼에서 표지·정답지 포함 여부를 골라 한 번에 인쇄 (비워 두면 손글씨 빈칸 표지)\n• 숫자 새로 바꿔 무한 재도전 : 블로그 PDF를 다 풀었거나 형제·교실 아이들마다 다른 숫자 버전이 필요할 때, [바꾸기] 버튼 한 번으로 숫자가 싹 바뀐 새 방학 문제집을 다시 출력`,
      introPostUrl.trim()
        ? `👉 ${gradeLabel} 방학연산 홈페이지 바로가기 : ${vacationDeepLink}\n해볼수학 전체 활용법 보기 : ${introPostUrl.trim()}`
        : `👉 ${gradeLabel} 방학연산 홈페이지 바로가기 : ${vacationDeepLink}`,
    ]
  );

  const closingBlock = `잊어도 괜찮아, 매일 다시 만나니까.\n이번 ${seasonLabel}, 두꺼운 문제집 부담 대신 하루 한 장 성취감으로 ${gradeLabel} 연산 기초를 탄탄하게 다져 보길 응원합니다.\n도움이 되셨다면 공감과 댓글로 응원해 주세요 :)`;

  const body = joinBlocks([
    greeting,
    introParagraph,
    '[사진 1: 방학연산 묶음 대표 이미지]',
    featureSection,
    tocSection,
    routineSection,
    downloadSection,
    webCustomizeSection,
    closingBlock,
  ]);

  const hashtags = Array.from(
    new Set([
      '#해볼수학',
      '#방학연산',
      `#초등${gradeNum}학년수학`,
      `#${gradeTerm}방학연산`,
      termNum === '1' ? '#여름방학수학' : '#겨울방학수학',
      '#초등방학문제집',
      '#무료PDF학습지',
      '#기초학력',
      '#초등연산총복습',
      '#수학협력강사',
    ])
  ).join(' ');

  return { title, body, hashtags };
}

/**
 * 4번 챕터: 학기별 핵심 총정리표 & 총괄 9문항 무료 PDF 블로그 공유글 생성기 (전 12학기)
 */
export function buildSummaryBlogPost(params: {
  gradeTerm: string;
  introPostUrl: string;
}): BlogPostPayload {
  const { gradeTerm, introPostUrl } = params;
  const gradeLabel = getGradeTermKorean(gradeTerm);
  const [gradeNum, termNum] = gradeTerm.split('-');
  const guide = getSemesterSummaryGuide(gradeTerm);
  const unitCount = guide.units.length;
  const seedBase = `summary::${gradeTerm}`;

  const title = `[해볼수학] ${gradeLabel} 수학 핵심 총정리표 & 총괄 평가 9문항 무료 PDF (전 ${unitCount}단원)`;

  const guidePdfFileName = `해볼수학_${gradeTerm}_핵심_총정리표_A4.pdf`;
  const evalPdfFileName = `해볼수학_${gradeTerm}_학기총괄학습지_문제.pdf`;

  const greeting = pickVariant(`${seedBase}:greet`, [
    '안녕하세요, 해볼입니다 :)',
    '안녕하세요, 해볼수학입니다 :)',
    '반갑습니다, 해볼입니다 :)',
  ]);

  const introParagraph = pickVariant(`${seedBase}:intro`, [
    `오늘은 ${gradeLabel} 전 ${unitCount}개 단원의 핵심 개념을 A4 딱 한 장에 압축한 [핵심 총정리표]와 전 단원을 고루 점검하는 [학기 총괄 평가 9문항] 무료 PDF를 공유합니다.\n${guide.subtitle} 흐름을 한눈에 훑고 학기 마무리를 깔끔하게 점검해 보세요.`,
    `한 학기가 끝나갈 때면 "우리 아이가 이번 학기에서 어떤 단원이 약한지 한 번에 보고 싶다"는 말씀을 자주 듣습니다.\n그래서 ${gradeLabel} 전 ${unitCount}단원의 핵심 개념·대표 예시·주의 함정을 A4 1장으로 정리한 총정리표와 3×3 총괄 학습지를 세트로 준비했습니다.`,
    `${gradeLabel} 전체 단원을 한눈에 복습할 수 있는 [A4 1장 핵심 총정리표] + [전 단원 총괄 평가 9문항] 무료 PDF를 나누어 드립니다.\n기말·성취도 평가 대비나 새 학기 전 지난 학기 진단용으로 아주 요긴하게 활용하실 수 있습니다.`,
  ]);

  const unitSummaryLines = guide.units
    .map(
      u =>
        `• ${u.unitId}단원 ${u.title} [${u.strand}]\n  - 핵심 : ${u.keyConcepts}\n  - 주의 : ${u.watchOut}`
    )
    .join('\n');

  const structureSection = formatSection('🌙 2종 세트 구성 안내 (개념 1장 + 총괄 평가 1장)', [
    `① A4 1장 핵심 총정리표 (전 ${unitCount}단원)\n각 단원마다 [핵심 개념·공식] · [대표 예시] · [자주 틀리는 함정] 3가지를 한눈에 들어오도록 정리했습니다. 잉크를 아끼는 깔끔한 흰색 배경으로 출력해 파일철 맨 앞이나 책상 앞에 붙여 두고 수시로 꺼내 보기 좋습니다.`,
    `② 학기 총괄 평가 학습지 (3×3 총 9문항)\n${gradeLabel}의 모든 단원(${unitCount}개 단원)에서 핵심 대표 문항을 균형 있게 배분해 A4 한 장 9문항으로 구성했습니다. 단원 이름 배지가 문항마다 표시되어 있어 채점 직후 어느 단원을 보강해야 할지 바로 눈에 보입니다.`,
  ]);

  const highlightsSection = formatSection(
    `🌙 ${gradeLabel} 전 ${unitCount}단원 핵심 정리 미리보기`,
    [
      unitSummaryLines,
      '[사진 2: A4 1장 핵심 총정리표 및 3×3 학기 총괄 학습지 미리보기]',
    ]
  );

  const tipsSection = formatSection('🌙 가정 · 교실 활용 팁', [
    `• 시험·방학 전 10분 복습 : 먼저 총정리표에서 각 단원의 '주의 함정' 줄만 아이와 함께 소리 내어 읽어 본 뒤 총괄 평가 9문항을 풀어 보세요.\n• 취약 단원 즉시 처방 : 총괄 학습지에서 틀린 문항의 단원 번호를 확인하고, 해당 단원만 해볼수학 누적연산/반복연산으로 2~3장 집중 보강하면 가장 효율적입니다.\n• 새 학기 진단평가용 : 다음 학기 시작 전에 이전 학기 총괄 평가 1장을 풀어 보면 선수학습 결손을 미리 잡아낼 수 있습니다.`,
  ]);

  const webGuideLine = introPostUrl.trim()
    ? `취약한 단원을 발견하셨다면 해볼수학 웹(https://math.haebol.com)에서 해당 단원 학습지를 무료로 무한 생성해 인쇄하실 수 있습니다.\n해볼수학 활용법 자세히 보기 : ${introPostUrl.trim()}`
    : `총괄 평가 후 보강이 필요한 단원은 해볼수학 웹(https://math.haebol.com)에서 숫자를 바꿔 무한 출력해 연습하실 수 있습니다.`;

  const downloadSection = formatSection('🌙 무료 PDF 다운로드 (총정리표 + 총괄 평가)', [
    `[첨부파일 1: ${guidePdfFileName}]\n[첨부파일 2: ${evalPdfFileName}]\n두 파일 모두 A4 1장 규격으로 별도 편집 없이 바로 인쇄해 사용하실 수 있습니다.`,
    webGuideLine,
  ]);

  const closingBlock = `잊어도 괜찮아, 매일 다시 만나니까.\n한 학기 동안 열심히 달려온 아이들이 ${gradeLabel} 전체 흐름을 스스로 정리하며 "나도 다 배웠구나!" 하는 뿌듯함을 느끼길 응원합니다.\n자료가 도움이 되셨다면 공감과 댓글로 응원해 주세요 :)`;

  const body = joinBlocks([
    greeting,
    introParagraph,
    '[사진 1: 학기 핵심 총정리표 대표 이미지]',
    structureSection,
    highlightsSection,
    tipsSection,
    downloadSection,
    closingBlock,
  ]);

  const hashtags = Array.from(
    new Set([
      '#해볼수학',
      '#초등수학총정리',
      '#학기총정리표',
      `#초등${gradeNum}학년${termNum}학기수학`,
      `#${gradeTerm}수학총정리`,
      '#초등수학개념정리',
      '#단원요약표',
      '#기말평가대비',
      '#기초학력진단',
      '#무료PDF학습지',
    ])
  ).join(' ');

  return { title, body, hashtags };
}
