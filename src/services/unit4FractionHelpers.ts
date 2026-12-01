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

  // 2. 묶음 분수 (3-2 4단원 2차시 — "N의 a/b" 유형 제외)
  if (
    problem.fractionVisual?.kind === 'grouped' &&
    !/(\d+)의\s*(\d+)\/(\d+)/.test(rawQ)
  ) {
    const { totalCount, groupSize, totalGroups, partGroups } = problem.fractionVisual;
    if (groupSize && totalGroups && partGroups && partGroups > 0) {
      if (rawQ.includes('묶으면') && rawQ.includes(`${totalGroups}묶음`)) {
        return `전체 ${totalGroups}묶음이 분모, 색칠된 ${partGroups}묶음이 분자!\n정답: ${partGroups}/${totalGroups}`;
      }
      return `${totalCount} ÷ ${groupSize} = ${totalGroups}묶음(분모 ${totalGroups})\n그중 ${partGroups}묶음(분자 ${partGroups}) → ${partGroups}/${totalGroups}`;
    }
  }

  // 3. 낱개 분수 (3-2 4단원 1차시)
  if (problem.fractionVisual?.kind === 'single-row') {
    const { totalCount, filledCount } = problem.fractionVisual;
    return `전체 ${totalCount}개가 분모(${totalCount}), 부분 ${filledCount}개가 분자(${filledCount})\n→ ${filledCount}/${totalCount}`;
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
    const formattedAns = [
      c.ansMajor > 0 ? `${c.ansMajor} ${c.unitMajor}` : '',
      c.ansMinor > 0 ? `${c.ansMinor} ${c.unitMinor}` : '',
    ]
      .filter(Boolean)
      .join(' ') || `0 ${c.unitMinor}`;
    return `${c.unitMajor}끼리, ${c.unitMinor}끼리 같은 단위끼리 ${opVerb}.\n${baseUnitHint ? `(${baseUnitHint}) → ` : '→ '}${formattedAns}`;
  }

  // 4-B. 들이·무게·길이·시간 단위 변환 (3-2 5단원 종합 등)
  const compoundToSmallMatch = rawQ.match(/(\d+)\s*(kg|L|km)\s+(\d+)\s*(g|mL|m)\s*=/);
  if (compoundToSmallMatch) {
    const major = parseInt(compoundToSmallMatch[1], 10);
    const majorU = compoundToSmallMatch[2];
    const minor = parseInt(compoundToSmallMatch[3], 10);
    const minorU = compoundToSmallMatch[4];
    const totalSmall = major * 1000 + minor;
    return `1 ${majorU} = 1000 ${minorU}! ${major} ${majorU} = ${major * 1000} ${minorU}\n${major * 1000} + ${minor} = ${totalSmall} ${minorU}`;
  }

  const singleLargeToSmallMatch = rawQ.match(/(\d+)\s*(t|kg|L|km)\s*=/);
  if (singleLargeToSmallMatch && (rawQ.includes('kg') || rawQ.includes('g') || rawQ.includes('mL') || rawQ.includes('m'))) {
    const val = parseInt(singleLargeToSmallMatch[1], 10);
    const unit = singleLargeToSmallMatch[2];
    if (unit === 't') {
      return `1 t = 1000 kg! 숫자 뒤에 0을 3개 붙여요.\n${val} t = ${val * 1000} kg`;
    }
    const smallU = unit === 'kg' ? 'g' : unit === 'L' ? 'mL' : 'm';
    return `1 ${unit} = 1000 ${smallU}! 숫자 뒤에 0을 3개 붙여요.\n${val} ${unit} = ${val * 1000} ${smallU}`;
  }

  const smallToCompoundMatch = rawQ.match(/(\d{4,})\s*(g|mL|kg|m)\s*=/);
  if (smallToCompoundMatch) {
    const totalVal = parseInt(smallToCompoundMatch[1], 10);
    const smallU = smallToCompoundMatch[2];
    const major = Math.floor(totalVal / 1000);
    const minor = totalVal % 1000;
    if (smallU === 'kg' && rawQ.includes('t')) {
      return `1000 kg = 1 t! 천의 자리가 t이에요.\n${totalVal} kg = ${major} t`;
    }
    const majorU = smallU === 'g' ? 'kg' : smallU === 'mL' ? 'L' : 'km';
    return `1000 ${smallU} = 1 ${majorU}! 천의 자리가 ${majorU}, 나머지가 ${smallU}\n${totalVal} ${smallU} = ${major} ${majorU} ${minor} ${smallU}`;
  }

  // 4-C. 길이·시간 단위 변환 (1-2, 2-2, 3-1)
  if (/\d+\s*m\s*=/.test(rawQ) && rawQ.includes('cm')) {
    return `1 m = 100 cm! m 자리 숫자 뒤에 0을 2개 붙여 cm로 바꿔요.\n정답: ${ans}`;
  }
  if (/\d+\s*cm\s*\d*\s*mm\s*=/.test(rawQ) || (rawQ.includes('cm') && rawQ.includes('mm') && rawQ.includes('='))) {
    return `1 cm = 10 mm! cm에 10을 곱한 뒤 mm를 더해요.\n정답: ${ans}`;
  }
  if ((rawQ.includes('시간') && rawQ.includes('분') && rawQ.includes('=')) || (rawQ.includes('분') && rawQ.includes('초') && rawQ.includes('='))) {
    return `1시간 = 60분, 1분 = 60초! 큰 단위에 60을 곱해 작은 단위로 바꿔요.\n정답: ${ans}`;
  }

  // 4-D. 시계 읽기 (1-2, 2-2, 3-1) — '시각' 안의 '각'이 각도 규칙에 걸리지 않도록 먼저 판별
  if (
    rawQ.includes('시계') ||
    rawQ.includes('시각') ||
    rawQ.includes('짧은바늘') ||
    rawQ.includes('긴바늘') ||
    (rawQ.includes('시') && rawQ.includes('분') && rawQ.includes('['))
  ) {
    if (rawQ.includes('초')) {
      return `짧은바늘은 시, 긴바늘은 분, 가장 가는 바늘은 초를 차례로 읽어요.\n정답: ${ans}`;
    }
    return `짧은바늘은 시, 긴바늘은 분(큰 눈금 1칸=5분, 작은 눈금=1분)을 읽어요.\n정답: ${ans}`;
  }

  // 4-E. 자로 길이 재기 (2-1)
  if (rawQ.includes('길이') && (rawQ.includes('cm') || rawQ.includes('자'))) {
    return `물건의 끝 눈금에서 시작 눈금을 빼면 길이를 정확히 구할 수 있어요.\n정답: ${ans}`;
  }

  // 5. 소수 세로셈 (덧셈·뺄셈·곱셈·나눗셈)
  if (problem.decimalMath) {
    const dm = problem.decimalMath;
    if (dm.op === '÷') {
      if (!dm.bottomStr.includes('.')) {
        return `자연수처럼 차례로 나누고, 나누어지는 수의 소수점 자리에 맞춰 몫에 소수점을 찍어요.\n계산 결과 → 몫 ${dm.ansStr}`;
      }
      return `나누는 수(${dm.bottomStr})가 자연수가 되게 소수점을 옮겨요.\n같은 칸수만큼 옮겨 나누기 → 몫 ${dm.ansStr}`;
    }
    if (dm.op === '×') {
      return `자연수처럼 곱한 뒤 소수점 아래 자릿수 합만큼 이동해요.\n계산 결과 → ${dm.ansStr}`;
    }
    return `소수점 자리를 똑바로 맞추어 같은 자리끼리 계산해요.\n계산 결과 → ${dm.ansStr}`;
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
      return `분모를 같게 통분한 뒤 분자의 크기를 비교해요.\n정답: ${ans}`;
    }
    return `두 수의 크기를 같은 형태(자리값·통분·소수)로 맞춰 비교해요.\n정답: ${ans}`;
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
    return `분자와 분모가 같으면 1!\n분모가 ${d}이므로 ${d}/${d}`;
  }
  if (rawQ.includes('가분수를 모두 찾아')) {
    return `분자 ≥ 분모인 분수를 모두 찾아요!\n(분자=분모인 1도 가분수예요)`;
  }
  if (rawQ.includes('대분수를 모두 찾아')) {
    return `자연수 + 진분수(분자 < 분모)만 대분수!\n(자연수+가분수는 함정이니 주의!)`;
  }
  const fracConceptMatch = rawQ.match(/똑같이\s*(\d+)로\s*나눈\s*것\s*중의\s*(\d+)/);
  if (fracConceptMatch) {
    return `전체 나눈 수(${fracConceptMatch[1]})가 분모, 부분(${fracConceptMatch[2]})이 분자예요.\n정답: ${ans}`;
  }
  if (rawQ.includes('분수로 나타내면') || rawQ.includes('소수로 나타내면')) {
    return `소수 한 자리는 분모 10, 두 자리는 분모 100인 분수로 바꿔 나타내요.\n정답: ${ans}`;
  }

  // 9-B. (자연수) ÷ (자연수) 몫을 분수로 나타내기 (6-1 1단원)
  const natDivFracMatch = rawQ.match(/(\d+)\s*÷\s*(\d+)/);
  if (natDivFracMatch && (rawQ.includes('몫을 분수로') || ans.includes('/'))) {
    const a = natDivFracMatch[1];
    const b = natDivFracMatch[2];
    return `나누어지는 수(${a})가 분자, 나누는 수(${b})가 분모! 기약분수로 약분해요.\n${a} ÷ ${b} = ${a}/${b} → ${ans}`;
  }

  // 10. 분수 사칙연산·약분·통분 (4-2, 5-1, 5-2, 6-1, 6-2)
  if (/\d+\/\d+/.test(rawQ)) {
    if (rawQ.includes('÷')) {
      return `나누는 수를 뒤집어 곱셈으로 바꾼 뒤 약분해 계산해요.\n(÷ → × 역수) → ${ans}`;
    }
    if (rawQ.includes('×')) {
      return `분모는 분모끼리, 분자는 분자끼리 곱해요.\n(중간에 약분하면 더 쉬워요!) → ${ans}`;
    }
    if (rawQ.includes('+') || rawQ.includes('-') || rawQ.includes('−')) {
      return `분모가 다르면 통분하고, 분모는 그대로 두고 분자끼리 계산해요.\n정답: ${ans}`;
    }
    if (rawQ.includes('기약분수') || rawQ.includes('약분')) {
      return `분자와 분모의 공약수(최대공약수)로 나누어 간단히 나타내요.\n정답: ${ans}`;
    }
    if (rawQ.includes('통분') || rawQ.includes('→')) {
      return `분모를 공통분모로 바꿀 때 곱한 같은 수를 분자에도 똑같이 곱해요.\n정답: ${ans}`;
    }
    if (rawQ.includes('[') && rawQ.includes('=')) {
      return `분모와 분자에 0이 아닌 같은 수를 곱하거나 나누면 크기가 같은 분수!\n정답: ${ans}`;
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
      return `일의 자리부터 차례로 더해요. (10이 넘으면 받아올림!)\n${n1} + ${n2} = ${ans}`;
    }
    if (problem.type === 'subtraction') {
      return `일의 자리부터 차례로 빼요. (모자라면 받아내림!)\n${n1} − ${n2} = ${ans}`;
    }
    if (problem.type === 'multiplication') {
      if (n1 >= 10 && n2 >= 10) {
        const ones = n2 % 10;
        const tens = Math.floor(n2 / 10) * 10;
        if (ones > 0 && tens > 0) {
          return `① ${n1}×${ones}=${n1 * ones}  ② ${n1}×${tens}=${n1 * tens}\n두 곱을 자리 맞춰 더하면 ${ans}`;
        }
        if (n1 % 10 === 0 && n2 % 10 === 0) {
          const d1 = Math.floor(n1 / 10);
          const d2 = Math.floor(n2 / 10);
          return `① 0을 빼고 곱하기: ${d1} × ${d2} = ${d1 * d2}\n② 뒤에 0을 2개 붙여 ${ans}`;
        }
        const tensDigit = Math.floor(n2 / 10);
        return `① 0 빼고 곱하기: ${n1} × ${tensDigit} = ${n1 * tensDigit}\n② 끝에 0을 붙여 ${ans}`;
      }
      return `일의 자리부터 ${n2}${eulReul(n2)} 차례로 곱해요. (받아올림 주의!)\n${n1} × ${n2} = ${ans}`;
    }
    if (problem.type === 'division') {
      if (problem.hasRemainder) {
        return `큰 자리부터 ${n2}가 몇 번 들어가는지 차례로 나눠요.\n몫 ${problem.answer}, 나머지 ${problem.remainder} (나머지 < ${n2} 확인!)`;
      }
      if (n1 < 100 && n1 % 10 === 0 && Math.floor(n1 / 10) % n2 === 0) {
        const tensQ = Math.floor(n1 / 10) / n2;
        return `십의 자리 먼저 나누고 0 붙이기: ${Math.floor(n1 / 10)} ÷ ${n2} = ${tensQ} → ${ans}\n검산: ${n2} × ${ans} = ${n1}`;
      }
      const startPlace = n1 >= 100 ? '백→십→일의 자리 순으로' : '십→일의 자리 순으로';
      return `${startPlace} 차례로 나눠요. (÷ ${n2})\n검산: ${n2} × ${ans} = ${n1}`;
    }
  }

  // 11-B. 원주율·원주·원의 넓이 (6-2 5단원 — 괄호 혼합계산보다 먼저 판별)
  if (rawQ.includes('원주율') || rawQ.includes('원주')) {
    return `원주율 = 원주 ÷ 지름, 원주 = 지름 × 원주율 공식을 적용해요.\n정답: ${ans}`;
  }

  // 12. 혼합계산 (괄호 / 곱셈·나눗셈 우선 / 덧·뺄 차례대로)
  if (
    (rawQ.includes('(') && rawQ.includes(')')) ||
    ((rawQ.includes('×') || rawQ.includes('÷')) && (rawQ.includes('+') || rawQ.includes('-') || rawQ.includes('−')))
  ) {
    return `괄호( ) 안을 먼저 풀고, ×·÷를 +·−보다 먼저 차례대로 계산해요 → ${ans}`;
  }
  if ((rawQ.match(/[+−-]/g) || []).length >= 2 && /\d/.test(rawQ)) {
    return `덧셈과 뺄셈만 섞여 있을 때는 앞에서부터 차례대로 계산해요 → ${ans}`;
  }

  // 13. 약수·배수·최대공약수·최소공배수
  if (rawQ.includes('최대공약수')) {
    return `두 수를 공통으로 나누어떨어지게 하는 수 중 가장 큰 수 → ${ans}`;
  }
  if (rawQ.includes('최소공배수')) {
    return `두 수의 공통 배수 중 가장 작은 수 → ${ans}`;
  }
  if (rawQ.includes('약수') || rawQ.includes('배수')) {
    return `나누어떨어지는 수(약수) 또는 1배·2배·3배…(배수)를 차례로 찾아요 → ${ans}`;
  }

  // 14. 수의 범위와 어림하기 (이상·이하·초과·미만 / 올림·버림·반올림)
  if (rawQ.includes('이상') || rawQ.includes('이하') || rawQ.includes('초과') || rawQ.includes('미만')) {
    return `이상·이하는 경계 수를 포함(●), 초과·미만은 경계 수를 제외(○)해요.\n정답: ${ans}`;
  }
  if (rawQ.includes('반올림')) {
    return `구하려는 자리 바로 아래 숫자가 0~4면 버리고, 5~9면 올려요 → ${ans}`;
  }
  if (rawQ.includes('올림')) {
    return `구하려는 자리 아래에 0이 아닌 수가 있으면 올려요 → ${ans}`;
  }
  if (rawQ.includes('버림')) {
    return `구하려는 자리 아래 숫자를 모두 0으로 버려요 → ${ans}`;
  }

  // 15. 비와 비율 / 비례식 / 비례배분
  if (rawQ.includes(':') && rawQ.includes('=')) {
    return `비례식의 성질 '내항의 곱 = 외항의 곱'을 이용해 구해요 → ${ans}`;
  }
  if (rawQ.includes('비례배분')) {
    return `전체를 비의 합으로 나눈 뒤 각 항만큼 곱해요 → ${ans}`;
  }
  if (rawQ.includes('백분율') || rawQ.includes('비율') || rawQ.includes('%')) {
    return `비율 = 비교하는 양 ÷ 기준량 (백분율은 비율 × 100%) → ${ans}`;
  }

  // 16. 둘레·넓이·부피·겉넓이 / 원 / 각도 (둘레·넓이를 각도보다 먼저 판별!)
  if (rawQ.includes('넓이') || rawQ.includes('부피') || rawQ.includes('겉넓이') || rawQ.includes('둘레')) {
    return `주어진 길이(가로·세로·밑변·높이)를 공식에 대입해 계산해요 → ${ans}`;
  }
  if (rawQ.includes('지름') || rawQ.includes('반지름') || rawQ.includes('원의 중심')) {
    return `지름 = 반지름 × 2, 반지름 = 지름 ÷ 2, 원의 중심은 한가운데 점! → ${ans}`;
  }
  if (rawQ.includes('예각') || rawQ.includes('둔각') || rawQ.includes('각도기')) {
    return `직각(90°)보다 작으면 예각, 90°보다 크고 180°보다 작으면 둔각이에요 → ${ans}`;
  }
  if (rawQ.includes('각도') || rawQ.includes('°') || rawQ.includes('각의')) {
    return `삼각형 세 각의 합 180°, 사각형 네 각의 합 360°를 떠올려 구해요 → ${ans}`;
  }

  // 17. 소수 개념·가로셈 (4-2 소수 두 자리 수 포함)
  if (/\d+\.\d+/.test(rawQ) || rawQ.includes('0.01') || rawQ.includes('0.1')) {
    if (rawQ.includes('÷')) {
      return `나누는 수가 자연수가 되게 소수점을 옮겨 계산해요 → ${ans}`;
    }
    if (rawQ.includes('×')) {
      return `자연수처럼 곱한 뒤 소수점 아래 자릿수 합만큼 왼쪽으로 이동 → ${ans}`;
    }
    if (rawQ.includes('개') || rawQ.includes('자리')) {
      return `소수 첫째 자리는 0.1의 개수, 소수 둘째 자리는 0.01의 개수예요 → ${ans}`;
    }
    return `소수점 자리를 맞춰 같은 자리끼리 계산해요 → ${ans}`;
  }

  // 18. 수 세기·자릿값·큰 수·뛰어 세기·비교하기 (1~4학년 수와 측정)
  if (problem.mathVisual?.kind === 'base-ten-blocks' || rawQ.includes('10000이') || rawQ.includes('1000이') || rawQ.includes('100이') || rawQ.includes('10이')) {
    return `큰 묶음(천·백·십)부터 차례대로 세어 각 자리에 알맞은 숫자를 써요 → ${ans}`;
  }
  if (rawQ.includes('뛰어 세') || rawQ.includes('→')) {
    return `이웃한 두 수의 차이(규칙)를 먼저 찾은 뒤 빈칸의 수를 구해요 → ${ans}`;
  }
  if (rawQ.includes('억') || rawQ.includes('조') || rawQ.includes('만')) {
    return `오른쪽에서부터 네 자리씩(일·만·억·조) 끊어 읽고 자릿값을 확인해요 → ${ans}`;
  }
  if (rawQ.includes('가장 긴') || rawQ.includes('가장 짧은') || rawQ.includes('무거운') || rawQ.includes('가벼운') || rawQ.includes('넓은') || rawQ.includes('좁은') || rawQ.includes('많이')) {
    return `그림의 끝선·시소 기울기·칸 수를 직접 비교해 알맞은 것을 찾아요 → ${ans}`;
  }
  if (rawQ.includes('몇 개일까요') || rawQ.includes('몇째') || rawQ.includes('1 큰 수') || rawQ.includes('1 작은 수')) {
    return `하나씩 빠짐없이 세거나 수의 순서를 떠올려 구해요 → ${ans}`;
  }

  // 19. 도형·대칭·입체·그래프·평균·규칙
  if (rawQ.includes('평균')) {
    return `평균 = (자료의 합) ÷ (자료의 수), 전체 합 = 평균 × 자료의 수 → ${ans}`;
  }
  if (rawQ.includes('대칭') || rawQ.includes('합동')) {
    return `대응변의 길이와 대응각의 크기가 서로 같다는 성질을 이용해요 → ${ans}`;
  }
  if (rawQ.includes('각기둥') || rawQ.includes('각뿔') || rawQ.includes('직육면체') || rawQ.includes('정육면체')) {
    return `밑면의 변의 수(n)와 면·모서리·꼭짓점의 규칙을 떠올려 구해요 → ${ans}`;
  }
  if (rawQ.includes('그래프') || rawQ.includes('표')) {
    return `눈금 한 칸의 크기와 항목별 수를 정확히 읽은 뒤 비교·계산해요 → ${ans}`;
  }

  // 일반 폴백
  if (targetId.startsWith('unit4_')) {
    return `핵심 개념을 떠올리며 분모와 분자의 관계를 차근차근 확인해 보세요 → 답: ${ans}`;
  }
  return `문제의 조건과 식을 차근차근 확인해 구해요 → 답: ${ans}`;
}
