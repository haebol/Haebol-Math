/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis } from '../types/math';
import { WorksheetMode } from './generator';
import { isSpecial2x4Target } from './specialSteps';
import { isComprehensive3x3Target } from './generator';
import { eulReul } from '../utils/koreanJosa';

export function isGrade3Term2Unit4(
  gradeTerm: string | null | undefined,
  unitId: number | undefined
): boolean {
  return gradeTerm === '3-2' && unitId === 4;
}

/**
 * 특정 학습지에 고정으로 예시풀이를 적용해야 하는 문항 번호 반환
 * - 3-2 4단원 [종합] 분수만큼은 얼마 (10의 3/5): 그림 없는 4번에만 예시풀이 적용
 */
export function getMandatoryExampleProblemId(target: TargetAnalysis): number | null {
  if (target.id === 'unit4_step13') return 4;
  if (target.id === 'unit_6_2_6_step09' || target.id === 'unit_6_2_6_step08') return 1;
  return null;
}

/**
 * 학습지 전체에서 빨간 예시풀이 + 풀이팁을 표시할 문항 번호 배열 결정
 * - unit4_step13 ([종합] 분수만큼은 얼마): 항상 4번만 적용
 * - unit4_step10 ([종합] 가분수 ↔ 대분수): 예시풀이 활성화 시 1번(가분수로)·2번(대분수로) 모두 적용
 * - 방학용 묶음 등 forcedExampleProblemId 지정 시 해당 번호 적용 (기본 1번)
 * - 일반 학습지: showFirstTargetExample 활성화 시 첫 오늘목표 문항 적용
 */
export function getExampleProblemIds(
  problems: Problem[],
  target: TargetAnalysis,
  worksheetMode: WorksheetMode,
  options: {
    showFirstTargetExample?: boolean;
    forcedExampleProblemId?: number | null;
  } = {}
): number[] {
  if (!problems.length) return [];

  // 1) 차시 자체 고정 예시풀이 (unit4_step13 → 4번만)
  const mandatoryId = getMandatoryExampleProblemId(target);
  if (mandatoryId !== null) {
    return problems.some(p => p.id === mandatoryId) ? [mandatoryId] : [];
  }

  const isExampleActive =
    (options.forcedExampleProblemId !== undefined &&
      options.forcedExampleProblemId !== null) ||
    Boolean(options.showFirstTargetExample);

  if (!isExampleActive) return [];

  // 2) [종합] 가분수 ↔ 대분수 (unit4_step10): 1번(가분수 변환) + 2번(대분수 변환) 모두 예시풀이
  if (target.id === 'unit4_step10') {
    const ids = [1, 2].filter(id => problems.some(p => p.id === id));
    return ids.length > 0 ? ids : [problems[0].id];
  }

  // 3) 방학용 묶음 등 강제 지정 번호
  if (
    options.forcedExampleProblemId !== undefined &&
    options.forcedExampleProblemId !== null
  ) {
    return problems.some(p => p.id === options.forcedExampleProblemId)
      ? [options.forcedExampleProblemId]
      : [problems[0].id];
  }

  // 4) 일반 학습지 기본 규칙
  const firstId = getFirstTargetProblemId(problems, target, worksheetMode);
  return firstId !== null ? [firstId] : [];
}

/**
 * 전 단원 공통: '예시풀이(빨간 풀이 + 빨간 정답)'를 표시할 첫 '오늘목표' 문항 번호 결정
 * - 고정 예시풀이 차시(예: unit4_step13 → 4번) 우선 적용
 * - 누적연산 2×5 학습지: 오늘목표 4문항(7~10번) 중 첫 문제인 7번
 * - 반복연산 / 특화(2×4) / 종합(3×3): 첫 문제인 1번
 */
export function getFirstTargetProblemId(
  problems: Problem[],
  target: TargetAnalysis,
  worksheetMode: WorksheetMode
): number | null {
  if (!problems.length) return null;

  const mandatoryId = getMandatoryExampleProblemId(target);
  if (mandatoryId !== null) {
    const found = problems.find(p => p.id === mandatoryId);
    return found ? found.id : problems[0]?.id ?? null;
  }

  if (
    worksheetMode === 'drill' ||
    isSpecial2x4Target(target) ||
    isComprehensive3x3Target(target)
  ) {
    return problems[0]?.id ?? 1;
  }

  const targetFirst = problems.find(p => p.id === 7);
  return targetFirst ? targetFirst.id : problems[0]?.id ?? null;
}

/**
 * 전 단원 공통: 실제 출제 문항 숫자·유형을 읽어 초등 눈높이 빨간색 1~2줄 풀이팁 생성
 */
export function buildRedSolvingGuide(problem: Problem, target?: TargetAnalysis): string {
  const rawQ = (problem.questionText || problem.displayStr || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .trim();
  const ans = String(problem.answerStr || '').trim();
  const targetId = target?.id || '';

  // 1. [특화] 분수와 수직선
  if (problem.numberLine) {
    const { mode, denom, targetTicks, fractionType } = problem.numberLine;
    const whole = Math.floor(targetTicks / denom);
    const rem = targetTicks % denom;
    if (mode === 'read') {
      if (fractionType === 'mixed') {
        return `0~1 사이가 ${denom}칸(분모 ${denom})!\n자연수 ${whole}에서 ${rem}칸 더 갔으므로 ${whole}과 ${rem}/${denom}`;
      }
      return `0~1 사이가 ${denom}칸(분모 ${denom})!\n0에서 ${targetTicks}칸 이동했으므로 ${targetTicks}/${denom}`;
    }
    if (fractionType === 'mixed') {
      return `한 칸은 1/${denom}이에요.\n자연수 ${whole}에서 오른쪽으로 ${rem}칸 간 곳에 ↓ 표시!`;
    }
    return `한 칸은 1/${denom}이에요.\n0에서 오른쪽으로 ${targetTicks}칸 간 곳에 ↓ 표시!`;
  }

  // 1-B. 4-1 1단원 [특화] 0이 숨은 큰 수 읽고 쓰기와 자릿값 함정
  if (targetId === 'unit_4_1_1_special') {
    if (rawQ.includes('표를 보고') && rawQ.includes('숫자로')) {
      return `오른쪽부터 4자리씩(일·만·억) 묶여 있어요! 빈 자리의 0을 빼먹지 말고 그대로 이어 써요.`;
    }
    if (rawQ.includes('표를 보고')) {
      return `각 묶음(억·만·일) 앞의 0은 읽지 않고 묶음 이름만 붙여 읽어요.`;
    }
    if (rawQ.includes('몇 배')) {
      return `같은 숫자가 한 자리 왼쪽으로 갈 때마다 10배! 떨어진 자리 칸 수만큼 0을 붙여요.`;
    }
    if (rawQ.includes('○')) {
      return `맨 앞 숫자보다 자릿수가 많은 수가 무조건 더 커요! 뒤에서 4자리씩 끊어 비교해요.`;
    }
    if (rawQ.includes('→')) {
      return `1000만이 10개면 1억, 1000억이 10개면 1조! 일정하게 커지는 규칙을 먼저 찾아요.`;
    }
    return `오른쪽에서부터 네 자리씩(일·만·억) 끊어 보고, 빈 자리에 0을 채워 확인해요.`;
  }

  // 2. 묶음 분수 (3-2 4단원 2차시 — "N의 a/b" 유형 제외)
  if (
    problem.fractionVisual?.kind === 'grouped' &&
    !/(\d+)의\s*(\d+)\/(\d+)/.test(rawQ)
  ) {
    const { totalCount, groupSize, totalGroups, partGroups } = problem.fractionVisual;
    if (groupSize && totalGroups && partGroups && partGroups > 0) {
      if (rawQ.includes('묶으면') && rawQ.includes(`${totalGroups}묶음`)) {
        return `전체 ${totalGroups}묶음이 분모, 색칠된 ${partGroups}묶음이 분자예요!`;
      }
      return `${totalCount} ÷ ${groupSize} = ${totalGroups}묶음(분모 ${totalGroups})\n그중 ${partGroups}묶음이 분자예요!`;
    }
  }

  // 3. 낱개 분수 (3-2 4단원 1차시)
  if (problem.fractionVisual?.kind === 'single-row') {
    const { totalCount, filledCount } = problem.fractionVisual;
    return `전체 ${totalCount}개가 분모(${totalCount}), 부분 ${filledCount}개가 분자(${filledCount})예요.`;
  }

  // 4. 복합 단위 계산 (들이·무게·길이·시간)
  if (problem.compoundMath) {
    const c = problem.compoundMath;
    const opVerb = c.op === '-' ? '빼요' : '더해요';
    const baseUnitHint =
      c.unitMinor === 'g' ||
      c.unitMinor === 'mL' ||
      c.unitMinor === 'm' ||
      (c.unitMajor === 't' && c.unitMinor === 'kg')
        ? `1 ${c.unitMajor} = 1000 ${c.unitMinor}`
        : c.unitMinor === 'cm'
        ? `1 ${c.unitMajor} = 100 ${c.unitMinor}`
        : c.unitMinor === 'mm'
        ? `1 ${c.unitMajor} = 10 ${c.unitMinor}`
        : c.unitMinor === '초' || c.unitMinor === '분'
        ? `1 ${c.unitMajor} = 60 ${c.unitMinor}`
        : '';
    return `${c.unitMajor}끼리, ${c.unitMinor}끼리 같은 단위끼리 ${opVerb}.${baseUnitHint ? `\n(${baseUnitHint})` : ''}`;
  }

  // 4-B. 들이·무게·길이·시간 단위 변환 (3-2 5단원 종합 등)
  const compoundToSmallMatch = rawQ.match(/(\d+)\s*(t|kg|L|km)\s+(\d+)\s*(kg|g|mL|m)\s*=/);
  if (compoundToSmallMatch) {
    const major = parseInt(compoundToSmallMatch[1], 10);
    const majorU = compoundToSmallMatch[2];
    const minor = parseInt(compoundToSmallMatch[3], 10);
    const minorU = compoundToSmallMatch[4];
    const totalSmall = major * 1000 + minor;
    return `1${majorU} = 1000${minorU}! ${major}${majorU} = ${major * 1000}${minorU}\n${major * 1000} + ${minor} = ${totalSmall}${minorU}`;
  }

  const singleLargeToSmallMatch = rawQ.match(/(\d+)\s*(t|kg|L|km)\s*=/);
  if (
    singleLargeToSmallMatch &&
    (rawQ.includes('kg') || rawQ.includes('g') || rawQ.includes('mL') || rawQ.includes('m')) &&
    parseInt(singleLargeToSmallMatch[1], 10) < 1000
  ) {
    const val = parseInt(singleLargeToSmallMatch[1], 10);
    const unit = singleLargeToSmallMatch[2];
    if (unit === 't') {
      return `1t = 1000kg! 숫자 뒤에 0을 3개 붙여요.\n${val}t = ${val * 1000}kg`;
    }
    const smallU = unit === 'kg' ? 'g' : unit === 'L' ? 'mL' : 'm';
    return `1${unit} = 1000${smallU}! 숫자 뒤에 0을 3개 붙여요.\n${val}${unit} = ${val * 1000}${smallU}`;
  }

  const smallToCompoundMatch = rawQ.match(/(\d{4,})\s*(g|mL|kg|m)\s*=/);
  if (smallToCompoundMatch) {
    const totalVal = parseInt(smallToCompoundMatch[1], 10);
    const smallU = smallToCompoundMatch[2];
    const major = Math.floor(totalVal / 1000);
    const minor = totalVal % 1000;
    const majorU =
      smallU === 'kg' && rawQ.includes('t')
        ? 't'
        : smallU === 'g'
        ? 'kg'
        : smallU === 'mL'
        ? 'L'
        : 'km';
    if (minor === 0) {
      return `1000${smallU} = 1${majorU}! 천의 자리가 ${majorU}이에요.\n${totalVal}${smallU} = ${major}${majorU}`;
    }
    return `1000${smallU} = 1${majorU}! 천의 자리가 ${majorU}, 나머지가 ${smallU}\n${totalVal}${smallU} = ${major}${majorU} ${minor}${smallU}`;
  }

  // 4-C. 길이·시간 단위 변환 (1-2, 2-2, 3-1)
  const mCmToCmMatch = rawQ.match(/(\d+)\s*m\s+(\d+)\s*cm\s*=/);
  if (mCmToCmMatch) {
    const cmVal = parseInt(mCmToCmMatch[2], 10);
    if (cmVal < 10) {
      return `1 m = 100 cm예요.\ncm 자리가 한 자리면 십의 자리에 0을 꼭 써요!`;
    }
    return `1 m = 100 cm! m는 백의 자리, cm는 십·일의 자리에 써요.`;
  }
  if (/\d+\s*cm\s*=/.test(rawQ) && rawQ.includes('m') && !rawQ.includes('mm')) {
    return `100 cm = 1 m! 백의 자리가 m, 나머지 두 자리가 cm예요.`;
  }
  if (/\d+\s*m\s*=/.test(rawQ) && rawQ.includes('cm')) {
    return `1 m = 100 cm! m 자리 숫자 뒤에 0을 2개 붙여 cm로 바꿔요.`;
  }
  if (/\d+\s*cm\s*\d*\s*mm\s*=/.test(rawQ) || (rawQ.includes('cm') && rawQ.includes('mm') && rawQ.includes('='))) {
    return `1 cm = 10 mm! cm에 10을 곱한 뒤 mm를 더해요.`;
  }
  if (rawQ.includes('일') && rawQ.includes('시간') && rawQ.includes('=')) {
    return `1일 = 24시간이에요! 24를 더하거나 빼서 단위를 바꿔요.`;
  }
  if (rawQ.includes('주일') && rawQ.includes('일') && rawQ.includes('=')) {
    return `1주일 = 7일이에요! 7씩 묶거나 7을 빼서 단위를 바꿔요.`;
  }
  if (rawQ.includes('년') && rawQ.includes('개월') && rawQ.includes('=')) {
    return `1년 = 12개월이에요! 12를 더하거나 빼서 단위를 바꿔요.`;
  }
  if (rawQ.includes('시간') && rawQ.includes('분') && rawQ.includes('=') && !rawQ.includes('초')) {
    return `1시간 = 60분이에요! 시간→분은 60을 더하고, 분→시간·분은 60을 빼서 구해요.`;
  }
  if (rawQ.includes('분') && rawQ.includes('초') && rawQ.includes('=')) {
    return `1분 = 60초! 큰 단위에 60을 곱해 작은 단위로 바꿔요.`;
  }

  // 4-D. 시계 읽기 (1-2, 2-2, 3-1) — '시각' 안의 '각'이 각도 규칙에 걸리지 않도록 먼저 판별
  if (
    rawQ.includes('시계') ||
    rawQ.includes('시각') ||
    rawQ.includes('짧은바늘') ||
    rawQ.includes('긴바늘') ||
    (rawQ.includes('시') && rawQ.includes('분') && rawQ.includes('['))
  ) {
    if (targetId.startsWith('unit_1_2_5') || (problem.mathVisual?.kind === 'clock' && problem.mathVisual.enlarged)) {
      if (problem.mathVisual?.kind === 'clock' && problem.mathVisual.blankHands) {
        return `빨간 짧은바늘은 시를, 파란 긴바늘은 정각이면 12, 30분이면 6에 그려요.\n(30분일 때는 짧은바늘을 두 숫자 사이에 그려요!)`;
      }
      return `파란 긴바늘이 12에 있으면 정각(몇 시), 6에 있으면 몇 시 30분이에요.\n빨간 짧은바늘이 가리키거나 지난 숫자를 시로 읽어요.`;
    }
    if (targetId.startsWith('unit_2_2_4') || (problem.mathVisual?.kind === 'clock' && problem.mathVisual.enlargedInCell)) {
      return `빨간 짧은바늘은 시, 파란 긴바늘은 분이에요.\n큰 눈금 한 칸은 5분, 작은 눈금 한 칸은 1분씩 세어요.`;
    }
    if (rawQ.includes('초')) {
      return `빨간 짧은바늘은 시, 파란 긴바늘은 분, 점선 바늘은 초를 차례로 읽어요.`;
    }
    return `빨간 짧은바늘은 시, 파란 긴바늘은 분(큰 눈금 1칸=5분, 작은 눈금=1분)을 읽어요.`;
  }

  // 4-E. 자로 길이 재기 (2-1, 2-2, 3-1 — 실제 자 그림이나 눈금 문항에만 적용)
  if (
    problem.mathVisual?.kind === 'ruler' ||
    (rawQ.includes('자') && rawQ.includes('눈금')) ||
    (rawQ.includes('자로') && rawQ.includes('길이'))
  ) {
    return `물건의 끝 눈금에서 시작 눈금을 빼면 길이를 정확히 구할 수 있어요.`;
  }

  // 4-F. 4-2 도형·소수 자릿값 및 5-2 소수 곱셈·직육면체 모서리 합 핵심 풀이팁 (분수/둘레/각도/각기둥 범용 규칙보다 먼저 정확히 판별)
  if (targetId === 'unit_5_2_4_step11') {
    return `자연수처럼 곱한 뒤 소수점 아래 자릿수 합만큼 왼쪽으로 옮기고, 자리가 모자라면 앞자리에 0을 채워요!`;
  }
  if (
    targetId === 'unit_5_2_5_step07' ||
    (rawQ.includes('모서리') && (rawQ.includes('직육면체') || rawQ.includes('정육면체')))
  ) {
    return `직육면체는 (가로 + 세로 + 높이) × 4, 정육면체는 (한 모서리) × 12로 구해요.`;
  }
  if (
    targetId === 'unit3_4_2_step10' ||
    (/\d+\/100\b/.test(rawQ) && (rawQ.includes('소수') || rawQ.includes('=')))
  ) {
    return `분모가 100이면 소수 두 자리 수로 나타내요.`;
  }
  if (rawQ.includes('이등변삼각형')) {
    const topM = rawQ.match(/꼭지각이\s*(\d+)°/);
    if (topM) {
      const top = parseInt(topM[1], 10);
      const rem = 180 - top;
      return `이등변삼각형은 두 밑각의 크기가 같아요!\n(180° − ${top}°) ÷ 2 = ${rem}° ÷ 2 = ${rem / 2}°`;
    }
    const baseM = rawQ.match(/밑각이\s*(\d+)°/);
    if (baseM) {
      const base = parseInt(baseM[1], 10);
      return `두 밑각의 크기가 모두 ${base}°이므로\n180° − (${base}° × 2) = ${180 - base * 2}°`;
    }
    if (problem.mathVisual?.kind === 'shape-2d-set' && problem.mathVisual.variant === 'triangle-props') {
      const labels = problem.mathVisual.angleLabels || [];
      const topNumM = (labels[0] || '').match(/^(\d+)°$/);
      if (topNumM) {
        const top = parseInt(topNumM[1], 10);
        const rem = 180 - top;
        return `이등변삼각형은 두 밑각의 크기가 같아요!\n(180° − ${top}°) ÷ 2 = ${rem}° ÷ 2 = ${rem / 2}°`;
      }
      const baseNumM = (labels[1] || labels[2] || '').match(/^(\d+)°$/);
      if (baseNumM) {
        const base = parseInt(baseNumM[1], 10);
        return `두 밑각의 크기가 모두 ${base}°이므로\n180° − (${base}° × 2) = ${180 - base * 2}°`;
      }
    }
  }
  if (rawQ.includes('마름모') && rawQ.includes('둘레')) {
    const perimM = rawQ.match(/둘레가\s*(\d+)\s*cm/);
    if (perimM) {
      const p = parseInt(perimM[1], 10);
      return `마름모는 네 변의 길이가 모두 같아요!\n(둘레) ÷ 4 = ${p} ÷ 4 = ${p / 4} cm`;
    }
    return `마름모는 네 변의 길이가 모두 같으므로 (둘레) ÷ 4로 한 변의 길이를 구해요.`;
  }
  if ((rawQ.includes('정다각형') || /정[삼사오육칠팔]각형/.test(rawQ)) && rawQ.includes('한 변')) {
    return `정다각형은 모든 변의 길이가 같으므로 (둘레) ÷ (변의 수)로 한 변의 길이를 구해요.`;
  }
  if (rawQ.includes('한 꼭짓점에서') && rawQ.includes('대각선')) {
    return `한 꼭짓점에서 그을 수 있는 대각선의 개수는 (꼭짓점의 수) − 3이에요.`;
  }
  if (rawQ.includes('평행사변형') || rawQ.includes('마름모')) {
    if (rawQ.includes('각')) {
      return `마주 보는 각의 크기는 같고, 이웃한 두 각의 크기의 합은 180°예요.`;
    }
    if (rawQ.includes('변') || rawQ.includes('길이')) {
      return `평행사변형은 마주 보는 두 변의 길이가 서로 같아요.`;
    }
  }

  // 5. 소수 세로셈 (덧셈·뺄셈·곱셈·나눗셈)
  if (problem.decimalMath) {
    const dm = problem.decimalMath;
    if (dm.op === '÷') {
      if (rawQ.includes('반올림')) {
        return `소수점을 똑같이 옮겨 소수 둘째 자리까지 구한 뒤,\n소수 둘째 자리에서 반올림해 첫째 자리까지 나타내요.`;
      }
      if (!dm.bottomStr.includes('.')) {
        return `자연수처럼 차례로 나누고, 나누어지는 수의 소수점 자리에 맞춰 몫에 소수점을 찍어요.`;
      }
      return `나누는 수(${dm.bottomStr})가 자연수가 되게 소수점을 옮기고,\n나누어지는 수도 같은 칸수만큼 옮겨 나누어요.`;
    }
    if (dm.op === '×') {
      return `자연수처럼 곱한 뒤 소수점 아래 자릿수 합만큼 왼쪽으로 이동해요.`;
    }
    return `소수점 자리를 똑바로 맞추어 같은 자리끼리 계산해요.`;
  }

  // 6. 분수만큼은 얼마 (N의 a/b)
  const partOfWholeMatch = rawQ.match(/(\d+)의\s*(\d+)\/(\d+)/);
  if (partOfWholeMatch) {
    const total = parseInt(partOfWholeMatch[1], 10);
    const num = parseInt(partOfWholeMatch[2], 10);
    const denom = parseInt(partOfWholeMatch[3], 10);
    const unitVal = Math.round(total / denom);
    if (num === 1) {
      return `${total}을 똑같이 ${denom}묶음으로 나누어요.\n${total} ÷ ${denom} = ${unitVal}`;
    }
    return `① 1/${denom} 먼저 구하기: ${total} ÷ ${denom} = ${unitVal}\n② ${num}/${denom} 구하기: ${unitVal} × ${num} = ${unitVal * num}`;
  }

  // 7. 대분수 ↔ 가분수 변환
  const mixedToImpMatch = rawQ.match(/(\d+)\s*[과와]\s*(\d+)\/(\d+)\s*=/);
  if (mixedToImpMatch && rawQ.includes('가분수')) {
    const natural = parseInt(mixedToImpMatch[1], 10);
    const num = parseInt(mixedToImpMatch[2], 10);
    const denom = parseInt(mixedToImpMatch[3], 10);
    const wholeNum = natural * denom;
    return `자연수 ${natural} = ${wholeNum}/${denom}! 여기에 분자 ${num}${eulReul(num)} 더해요.\n(${natural} × ${denom}) + ${num} = ${wholeNum + num} → ${wholeNum + num}/${denom}`;
  }

  const impToMixedMatch = rawQ.match(/(\d+)\/(\d+)\s*=/);
  if (impToMixedMatch && (rawQ.includes('대분수') || rawQ.includes('자연수'))) {
    const num = parseInt(impToMixedMatch[1], 10);
    const denom = parseInt(impToMixedMatch[2], 10);
    const q = Math.floor(num / denom);
    const r = num % denom;
    if (r === 0) {
      return `분자 ÷ 분모: ${num} ÷ ${denom} = ${q} (나머지 0)\n딱 떨어지므로 자연수 ${q}`;
    }
    return `분자 ÷ 분모: ${num} ÷ ${denom} = 몫 ${q}, 나머지 ${r}\n몫은 자연수, 나머지는 분자 → ${q}과 ${r}/${denom}`;
  }

  // 8. 크기 비교 (○)
  if (rawQ.includes('○')) {
    const mixedMatch = rawQ.match(/(\d+)\s*[과와]\s*(\d+)\/(\d+)/);
    if (mixedMatch) {
      const natural = parseInt(mixedMatch[1], 10);
      const rem = parseInt(mixedMatch[2], 10);
      const denom = parseInt(mixedMatch[3], 10);
      const converted = natural * denom + rem;
      const otherFrac = rawQ.replace(mixedMatch[0], '').match(/(\d+)\/(\d+)/);
      const otherNum = otherFrac ? parseInt(otherFrac[1], 10) : null;
      const mixedIdx = rawQ.indexOf(mixedMatch[0]);
      const circleIdx = rawQ.indexOf('○');
      const isMixLeft = circleIdx === -1 || mixedIdx < circleIdx;
      const compareLine =
        otherNum !== null
          ? isMixLeft
            ? `분자 비교: ${converted} ${ans} ${otherNum}`
            : `분자 비교: ${otherNum} ${ans} ${converted}`
          : `분자 비교 → ${ans}`;
      return `대분수를 가분수로 통일: ${natural}과 ${rem}/${denom} = ${converted}/${denom}\n${compareLine}`;
    }
    const sameDenMatch = rawQ.match(/(\d+)\/(\d+)\s*○\s*(\d+)\/(\d+)/);
    if (sameDenMatch) {
      const n1 = parseInt(sameDenMatch[1], 10);
      const d1 = parseInt(sameDenMatch[2], 10);
      const n2 = parseInt(sameDenMatch[3], 10);
      const d2 = parseInt(sameDenMatch[4], 10);
      if (d1 === d2) {
        const sign = n1 > n2 ? '>' : n1 < n2 ? '<' : '=';
        return `분모(${d1})가 같으면 분자가 클수록 큰 분수!\n분자 비교: ${n1} ${sign} ${n2}`;
      }
      return `분모를 같게 통분한 뒤 분자의 크기를 비교해요.`;
    }
    return `두 수의 크기를 같은 형태(자리값·통분·소수)로 맞춰 비교해요.`;
  }

  // 9. 진분수·가분수·대분수·분수/소수 기초 개념 (3-1, 3-2, 4-2)
  if (rawQ.includes('진분수인가요')) {
    const fracM = rawQ.match(/(\d+)\/(\d+)/);
    if (fracM) {
      const n = parseInt(fracM[1], 10);
      const d = parseInt(fracM[2], 10);
      return n < d
        ? `분자(${n}) < 분모(${d}) 이므로 진분수!`
        : `분자(${n}) ≥ 분모(${d}) 이므로 가분수! (같아도 가분수)`;
    }
  }
  if (rawQ.includes('1을 분모가')) {
    const denM = rawQ.match(/분모가\s*(\d+)/);
    const d = denM ? denM[1] : '';
    return `분자와 분모가 같으면 1!\n분모가 ${d}이므로 분자도 ${d}예요.`;
  }
  if (rawQ.includes('가분수를 모두 찾아')) {
    return `분자 ≥ 분모인 분수를 모두 찾아요!\n(분자=분모인 1도 가분수예요)`;
  }
  if (rawQ.includes('대분수를 모두 찾아')) {
    return `자연수 + 진분수(분자 < 분모)만 대분수!\n(자연수+가분수는 함정이니 주의!)`;
  }
  const fracConceptMatch = rawQ.match(/똑같이\s*(\d+)로\s*나눈\s*것\s*중의\s*(\d+)/);
  if (fracConceptMatch) {
    return `전체 나눈 수(${fracConceptMatch[1]})가 분모, 부분(${fracConceptMatch[2]})이 분자예요.`;
  }
  if (rawQ.includes('분수로 나타내면') || rawQ.includes('소수로 나타내면')) {
    return `소수 한 자리는 분모 10, 두 자리는 분모 100인 분수로 바꿔 나타내요.`;
  }

  // 9-B. (자연수) ÷ (자연수) 몫을 분수로 나타내기 (6-1 1단원 — 분수÷분수 식 오매칭 방지)
  const natDivFracMatch = !/\d+\/\d+/.test(rawQ) ? rawQ.match(/(\d+)\s*÷\s*(\d+)/) : null;
  if (natDivFracMatch && (rawQ.includes('몫을 분수로') || ans.includes('/'))) {
    const a = natDivFracMatch[1];
    const b = natDivFracMatch[2];
    return `나누어지는 수(${a})가 분자, 나누는 수(${b})가 분모! 기약분수로 약분해요.\n${a} ÷ ${b} = ${a}/${b}`;
  }

  // 10. 분수 사칙연산·약분·통분 (4-2, 5-1, 5-2, 6-1, 6-2)
  if (/\d+\/\d+/.test(rawQ)) {
    if (rawQ.includes('÷')) {
      if (/\d+[과와]\s*\d+\/\d+/.test(rawQ)) {
        return `대분수를 가분수로 고친 뒤, 나누는 분수를 뒤집어 곱해요. (÷ → × 역수)`;
      }
      return `나누는 수를 뒤집어 곱셈으로 바꾼 뒤 약분해 계산해요. (÷ → × 역수)`;
    }
    if (rawQ.includes('×')) {
      return `분모는 분모끼리, 분자는 분자끼리 곱해요.\n(중간에 약분하면 더 쉬워요!)`;
    }
    if (rawQ.includes('+') || rawQ.includes('-') || rawQ.includes('−')) {
      if (targetId === 'unit1_4_2_step13') {
        return `자연수에서 1을 분모와 같은 가분수로 받아내림한 뒤 분자끼리 빼요.`;
      }
      if (targetId === 'unit1_4_2_step11') {
        return `분자끼리 뺄 수 없으면 자연수에서 1을 받아내림해 가분수로 바꾸어 빼요.`;
      }
      if (targetId.startsWith('unit1_4_2_')) {
        return `분모는 그대로 두고, 자연수는 자연수끼리 분자는 분자끼리 계산해요.`;
      }
      return `분모가 다르면 통분하고, 분모는 그대로 두고 분자끼리 계산해요.`;
    }
    if (rawQ.includes('기약분수') || rawQ.includes('약분')) {
      return `분자와 분모의 공약수(최대공약수)로 나누어 간단히 나타내요.`;
    }
    if (rawQ.includes('통분') || rawQ.includes('→')) {
      return `분모를 공통분모로 바꿀 때 곱한 같은 수를 분자에도 똑같이 곱해요.`;
    }
    if (rawQ.includes('[') && rawQ.includes('=')) {
      return `분모와 분자에 0이 아닌 같은 수를 곱하거나 나누면 크기가 같은 분수예요!`;
    }
  }

  // 10-B. 1-2 10 만들기 빈칸 / 2-1 묶어 세기 / 3-1 덜어내기
  const makeTenMatch = rawQ.match(/(\d+)\s*\+\s*\[\s*\]\s*=\s*10/);
  if (makeTenMatch) {
    return `10에서 앞의 수(${makeTenMatch[1]})를 빼면 빈칸에 들어갈 수를 찾아요.\n10 − ${makeTenMatch[1]} = ${ans}`;
  }
  const groupMulMatch = rawQ.match(/(\d+)개씩\s*(\d+)묶음/);
  if (groupMulMatch) {
    return `${groupMulMatch[1]}씩 ${groupMulMatch[2]}묶음은 곱셈식 ${groupMulMatch[1]} × ${groupMulMatch[2]}로 구해요.\n${groupMulMatch[1]} × ${groupMulMatch[2]} = ${ans}`;
  }
  const subDivMatch = rawQ.match(/(\d+)에서\s*(\d+)씩\s*덜어내면/);
  if (subDivMatch) {
    return `같은 수를 0이 될 때까지 덜어내는 횟수는 나눗셈으로 구해요.\n${subDivMatch[1]} ÷ ${subDivMatch[2]} = ${ans}`;
  }

  // 11. 자연수 사칙연산 (세로셈 & 가로셈: 1~6학년 공통)
  if (
    problem.num1 !== undefined &&
    problem.num2 !== undefined &&
    !problem.questionText &&
    !problem.mathVisual
  ) {
    const n1 = problem.num1;
    const n2 = problem.num2;
    if (problem.type === 'addition') {
      if (n2 === 0 || n1 === 0) {
        return `어떤 수에 0을 더하면 원래 수와 같아요!`;
      }
      if (n1 < 10 && n2 < 10 && n1 + n2 <= 9) {
        return `두 수를 모아서 합을 구해요.`;
      }
      return `일의 자리부터 차례로 더해요. (10이 넘으면 받아올림!)`;
    }
    if (problem.type === 'subtraction') {
      if (n2 === 0) {
        return `어떤 수에서 0을 빼면 원래 수와 같아요!`;
      }
      if (n1 === n2) {
        return `같은 수끼리 빼면 0이 돼요!`;
      }
      if (n1 <= 9 && n2 <= 9) {
        return `앞의 수에서 뒤의 수만큼 덜어내어 차를 구해요.`;
      }
      return `일의 자리부터 차례로 빼요. (모자라면 받아내림!)`;
    }
    if (problem.type === 'multiplication') {
      if (n1 >= 10 && n2 >= 10) {
        const ones = n2 % 10;
        const tens = Math.floor(n2 / 10) * 10;
        if (ones > 0 && tens > 0) {
          return `① ${n1}×${ones}=${n1 * ones}  ② ${n1}×${tens}=${n1 * tens}\n두 곱을 자리를 맞춰 더해요.`;
        }
        if (n1 % 10 === 0 && n2 % 10 === 0) {
          const d1 = Math.floor(n1 / 10);
          const d2 = Math.floor(n2 / 10);
          return `① 0을 빼고 곱하기: ${d1} × ${d2} = ${d1 * d2}\n② 뒤에 0을 2개 붙여요.`;
        }
        const tensDigit = Math.floor(n2 / 10);
        return `① 0을 빼고 곱하기: ${n1} × ${tensDigit} = ${n1 * tensDigit}\n② 끝에 0을 1개 붙여요.`;
      }
      return `일의 자리부터 ${n2}${eulReul(n2)} 차례로 곱해요. (받아올림 주의!)`;
    }
    if (problem.type === 'division') {
      if (problem.hasRemainder) {
        return `큰 자리부터 ${n2}가 몇 번 들어가는지 차례로 나눠요.\n(나머지가 ${n2}보다 작은지 꼭 확인해요!)`;
      }
      if (n1 < 100 && n1 % 10 === 0 && Math.floor(n1 / 10) % n2 === 0) {
        const tensQ = Math.floor(n1 / 10) / n2;
        return `십의 자리 먼저 나누기: ${Math.floor(n1 / 10)} ÷ ${n2} = ${tensQ}\n뒤에 0을 1개 붙여요.`;
      }
      const startPlace = n1 >= 100 ? '백→십→일의 자리 순으로' : '십→일의 자리 순으로';
      return `${startPlace} 차례로 나눠요. (÷ ${n2})`;
    }
  }

  // 11-B. 원기둥 전개도 / 원주·원의 넓이 (6-2 5·6단원 — 괄호 혼합계산보다 먼저 판별)
  if (
    targetId === 'unit_6_2_6_step09' ||
    targetId === 'unit_6_2_6_step08' ||
    targetId === 'unit_6_2_6_step06' ||
    rawQ.includes('전개도 옆면') ||
    (rawQ.includes('원기둥') && rawQ.includes('전개도'))
  ) {
    return `(옆면의 가로) = (지름) × (원주율), (옆면의 넓이) = (가로) × (높이)`;
  }
  if (targetId === 'unit_6_2_5_step08' || rawQ.includes('원의 넓이')) {
    return `원의 넓이 = 반지름 × 반지름 × 원주율 (지름이 주어지면 ÷ 2로 반지름을 먼저 구해요!)`;
  }
  if (targetId === 'unit_6_2_5_step07' || rawQ.includes('원주율') || rawQ.includes('원주')) {
    return `원주 = 지름 × 원주율 = 반지름 × 2 × 원주율 (지름 = 원주 ÷ 원주율)`;
  }

  // 12. 혼합계산 (괄호 / 곱셈·나눗셈 우선 / 덧·뺄 차례대로)
  if (
    (rawQ.includes('(') && rawQ.includes(')')) ||
    ((rawQ.includes('×') || rawQ.includes('÷')) && (rawQ.includes('+') || rawQ.includes('-') || rawQ.includes('−')))
  ) {
    return `괄호( ) 안을 먼저 풀고, ×·÷를 +·−보다 먼저 차례대로 계산해요.`;
  }
  if ((rawQ.match(/[+−-]/g) || []).length >= 2 && /\d/.test(rawQ)) {
    return `덧셈과 뺄셈만 섞여 있을 때는 앞에서부터 차례대로 계산해요.`;
  }

  // 13. 약수·배수·최대공약수·최소공배수
  if (rawQ.includes('최대공약수')) {
    return `두 수를 공통으로 나누어떨어지게 하는 수 중 가장 큰 수를 찾아요.`;
  }
  if (rawQ.includes('최소공배수')) {
    return `두 수의 공통 배수 중 가장 작은 수를 찾아요.`;
  }
  if (rawQ.includes('약수') || rawQ.includes('배수')) {
    return `나누어떨어지는 수(약수) 또는 1배·2배·3배…(배수)를 차례로 찾아요.`;
  }

  // 14. 수의 범위와 어림하기 (이상·이하·초과·미만 / 올림·버림·반올림)
  if (rawQ.includes('이상') || rawQ.includes('이하') || rawQ.includes('초과') || rawQ.includes('미만')) {
    return `이상·이하는 경계 수를 포함(●), 초과·미만은 경계 수를 제외(○)해요.`;
  }
  if (rawQ.includes('반올림')) {
    return `구하려는 자리 바로 아래 숫자가 0~4면 버리고, 5~9면 올려요.`;
  }
  if (rawQ.includes('올림')) {
    return `구하려는 자리 아래에 0이 아닌 수가 있으면 올려요.`;
  }
  if (rawQ.includes('버림')) {
    return `구하려는 자리 아래 숫자를 모두 0으로 버려요.`;
  }

  // 15. 비와 비율 / 비례식 / 비례배분
  if (rawQ.includes('간단한 자연수의 비')) {
    return `전항과 후항을 두 수의 공약수(최대공약수)로 나누어 가장 간단한 자연수의 비로 나타내요.`;
  }
  if (rawQ.includes(':') && rawQ.includes('=')) {
    return `비례식의 성질 '내항의 곱 = 외항의 곱'을 이용해 구해요.`;
  }
  if (rawQ.includes('비례배분')) {
    return `전체를 비의 합으로 나눈 뒤 각 항만큼 곱해요.`;
  }
  if (rawQ.includes('백분율') || rawQ.includes('비율') || rawQ.includes('%')) {
    return `비율 = 비교하는 양 ÷ 기준량 (백분율은 비율 × 100%)`;
  }

  // 16. 둘레·넓이·부피·겉넓이 / 원 / 각도 (둘레·넓이를 각도보다 먼저 판별!)
  if (rawQ.includes('넓이') || rawQ.includes('부피') || rawQ.includes('겉넓이') || rawQ.includes('둘레')) {
    return `주어진 길이(가로·세로·밑변·높이)를 공식에 대입해 계산해요.`;
  }
  if (rawQ.includes('지름') || rawQ.includes('반지름') || rawQ.includes('원의 중심')) {
    return `지름 = 반지름 × 2, 반지름 = 지름 ÷ 2, 원의 중심은 한가운데 점이에요!`;
  }
  if (rawQ.includes('예각') || rawQ.includes('둔각') || rawQ.includes('각도기')) {
    return `직각(90°)보다 작으면 예각, 90°보다 크고 180°보다 작으면 둔각이에요.`;
  }
  if (rawQ.includes('각도') || rawQ.includes('°') || rawQ.includes('각의')) {
    return `삼각형 세 각의 합 180°, 사각형 네 각의 합 360°를 떠올려 구해요.`;
  }

  // 17. 소수 개념·가로셈 (4-2 소수 두 자리 수 포함)
  if (/\d+\.\d+/.test(rawQ) || rawQ.includes('0.01') || rawQ.includes('0.1')) {
    if (rawQ.includes('÷')) {
      return `나누는 수가 자연수가 되게 소수점을 옮겨 계산해요.`;
    }
    if (rawQ.includes('×')) {
      return `자연수처럼 곱한 뒤 소수점 아래 자릿수 합만큼 왼쪽으로 이동해요.`;
    }
    if (rawQ.includes('개') || rawQ.includes('자리')) {
      return `소수 첫째 자리는 0.1의 개수, 소수 둘째 자리는 0.01의 개수예요.`;
    }
    return `소수점 자리를 맞춰 같은 자리끼리 계산해요.`;
  }

  // 18. 수 세기·자릿값·큰 수·뛰어 세기·비교하기 (1~4학년 수와 측정)
  if (problem.mathVisual?.kind === 'number-bond') {
    return `위의 큰 수를 두 수로 나누면 가르기, 아래 두 수를 합하면 모으기예요!`;
  }
  if (problem.mathVisual?.kind === 'add-sub-relation') {
    return `같은 세 수로 덧셈식과 뺄셈식을 서로 바꾸어 만들 수 있어요!`;
  }
  if (problem.mathVisual?.kind === 'base-ten-blocks' || rawQ.includes('10000이') || rawQ.includes('1000이') || rawQ.includes('100이') || rawQ.includes('10이')) {
    if (targetId.startsWith('unit_1_1_5')) {
      return `10개씩 묶음의 수를 십의 자리에, 낱개의 수를 일의 자리에 써요!`;
    }
    return `큰 묶음(천·백·십)부터 차례대로 세어 각 자리에 알맞은 숫자를 써요.`;
  }
  if (rawQ.includes('뛰어 세') || rawQ.includes('→')) {
    return `이웃한 두 수의 차이(규칙)를 먼저 찾은 뒤 빈칸의 수를 구해요.`;
  }
  if (rawQ.includes('억') || rawQ.includes('조') || rawQ.includes('만')) {
    return `오른쪽에서부터 네 자리씩(일·만·억·조) 끊어 읽고 자릿값을 확인해요.`;
  }
  if (rawQ.includes('가장 긴') || rawQ.includes('가장 짧은') || rawQ.includes('무거운') || rawQ.includes('가벼운') || rawQ.includes('넓은') || rawQ.includes('좁은') || rawQ.includes('많이')) {
    return `그림의 끝선·시소 기울기·칸 수를 직접 비교해 알맞은 것을 찾아요.`;
  }
  if (
    targetId === 'unit_1_1_1_step08' ||
    rawQ.includes('첫째') ||
    rawQ.includes('둘째') ||
    rawQ.includes('셋째') ||
    rawQ.includes('넷째') ||
    rawQ.includes('다섯째') ||
    rawQ.includes('여섯째')
  ) {
    return `첫째·둘째·셋째… 순서대로 세어 보고, 1 큰 수는 바로 다음 수예요!`;
  }
  if (rawQ.includes('몇 개일까요') || rawQ.includes('몇째') || rawQ.includes('1 큰 수') || rawQ.includes('1 작은 수')) {
    return `하나씩 빠짐없이 세거나 수의 순서를 떠올려 구해요.`;
  }

  // 19. 도형·대칭·입체·그래프·평균·규칙
  if (rawQ.includes('평균')) {
    return `평균 = (자료의 합) ÷ (자료의 수), 전체 합 = 평균 × 자료의 수`;
  }
  if (rawQ.includes('대칭') || rawQ.includes('합동')) {
    return `대응변의 길이와 대응각의 크기가 서로 같다는 성질을 이용해요.`;
  }
  if (rawQ.includes('각기둥') || rawQ.includes('각뿔') || rawQ.includes('직육면체') || rawQ.includes('정육면체')) {
    return `밑면의 변의 수(n)와 면·모서리·꼭짓점의 규칙을 떠올려 구해요.`;
  }
  if (rawQ.includes('그래프') || rawQ.includes('표')) {
    return `눈금 한 칸의 크기와 항목별 수를 정확히 읽은 뒤 비교·계산해요.`;
  }

  // 일반 폴백
  if (targetId.startsWith('unit4_')) {
    return `핵심 개념을 떠올리며 분모와 분자의 관계를 차근차근 확인해 보세요.`;
  }
  return `문제의 조건과 식을 차근차근 확인해 구해요.`;
}
