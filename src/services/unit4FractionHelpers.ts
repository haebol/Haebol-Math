/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, TargetAnalysis } from '../types/math';
import { WorksheetMode } from './generator';
import { isSpecial2x4Target } from './specialSteps';
import { isComprehensive3x3Target } from './generator';

export function isGrade3Term2Unit4(
  gradeTerm: string | null | undefined,
  unitId: number | undefined
): boolean {
  return gradeTerm === '3-2' && unitId === 4;
}

/**
 * 전 단원 공통: '예시풀이(빨간 풀이 + 파란 정답)'를 표시할 첫 '오늘목표' 문항 번호 결정
 * - 누적연산 2×5 학습지: 오늘목표 4문항(7~10번) 중 첫 문제인 7번
 * - 반복연산 / 특화(2×4) / 종합(3×3): 첫 문제인 1번
 */
export function getFirstTargetProblemId(
  problems: Problem[],
  target: TargetAnalysis,
  worksheetMode: WorksheetMode
): number | null {
  if (!problems.length) return null;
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
 * 전 단원 공통: 실제 출제 문항 숫자·유형을 읽어 초등 눈높이 빨간색 풀이과정을 생성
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
        return `0~1 사이가 ${denom}칸(분모 ${denom})! 자연수 ${whole}에서 ${rem}칸 더 갔으므로 ${whole}과 ${rem}/${denom}`;
      }
      return `0~1 사이가 ${denom}칸(분모 ${denom})! 0에서 ${targetTicks}칸 이동했으므로 ${targetTicks}/${denom}`;
    }
    if (fractionType === 'mixed') {
      return `한 칸은 1/${denom}! 자연수 ${whole}에서 오른쪽으로 ${rem}칸 간 곳에 ↓ 표시`;
    }
    return `한 칸은 1/${denom}! 0에서 오른쪽으로 ${targetTicks}칸 간 곳에 ↓ 표시`;
  }

  // 2. 묶음 분수 (3-2 4단원 2차시)
  if (problem.fractionVisual?.kind === 'grouped') {
    const { totalCount, groupSize, totalGroups, partGroups } = problem.fractionVisual;
    if (groupSize && totalGroups && partGroups) {
      if (rawQ.includes('묶으면') && rawQ.includes(`${totalGroups}묶음`)) {
        return `전체 ${totalGroups}묶음이 분모(${totalGroups}), 색칠된 ${partGroups}묶음이 분자(${partGroups}) → ${partGroups}/${totalGroups}`;
      }
      return `${totalCount} ÷ ${groupSize} = ${totalGroups}묶음(분모 ${totalGroups}), 그중 ${partGroups}묶음(분자 ${partGroups}) → ${partGroups}/${totalGroups}`;
    }
  }

  // 3. 낱개 분수 (3-2 4단원 1차시)
  if (problem.fractionVisual?.kind === 'single-row') {
    const { totalCount, filledCount } = problem.fractionVisual;
    return `전체 ${totalCount}개가 분모(${totalCount}), 부분 ${filledCount}개가 분자(${filledCount}) → ${filledCount}/${totalCount}`;
  }

  // 4. 복합 단위 계산 (들이·무게·길이·시간)
  if (problem.compoundMath) {
    const c = problem.compoundMath;
    const opLabel = c.op === '-' ? '−' : '+';
    const baseUnitHint =
      c.unitMinor === 'g' || c.unitMinor === 'mL' || c.unitMinor === 'm'
        ? `1 ${c.unitMajor} = 1000 ${c.unitMinor}`
        : c.unitMinor === 'cm'
        ? `1 ${c.unitMajor} = 100 ${c.unitMinor}`
        : c.unitMinor === 'mm'
        ? `1 ${c.unitMajor} = 10 ${c.unitMinor}`
        : c.unitMinor === '초' || c.unitMinor === '분'
        ? `1 ${c.unitMajor} = 60 ${c.unitMinor}`
        : '';
    return `같은 단위끼리 ${opLabel} 계산${baseUnitHint ? ` (${baseUnitHint})` : ''} → ${c.ansMajor} ${c.unitMajor} ${c.ansMinor} ${c.unitMinor}`;
  }

  // 5. 소수 세로셈 (덧셈·뺄셈·곱셈·나눗셈)
  if (problem.decimalMath) {
    const dm = problem.decimalMath;
    if (dm.op === '÷') {
      return `나누는 수(${dm.bottomStr})와 나누어지는 수(${dm.topStr})의 소수점을 같은 칸수 옮긴 뒤 계산 → 몫 ${dm.ansStr}`;
    }
    if (dm.op === '×') {
      return `자연수처럼 곱한 뒤 소수점 아래 자릿수의 합만큼 왼쪽으로 소수점 이동 → ${dm.ansStr}`;
    }
    return `소수점 자리를 똑바로 맞추어 같은 자리끼리 계산 → ${dm.ansStr}`;
  }

  // 6. 분수만큼은 얼마 (N의 a/b)
  const partOfWholeMatch = rawQ.match(/(\d+)의\s*(\d+)\/(\d+)/);
  if (partOfWholeMatch) {
    const total = parseInt(partOfWholeMatch[1], 10);
    const num = parseInt(partOfWholeMatch[2], 10);
    const denom = parseInt(partOfWholeMatch[3], 10);
    const unitVal = Math.round(total / denom);
    if (num === 1) {
      return `${total}을 똑같이 ${denom}묶음으로 나누기 → ${total} ÷ ${denom} = ${unitVal}`;
    }
    return `① 1/${denom}은 ${total} ÷ ${denom} = ${unitVal}  ② ${num}/${denom}은 ${unitVal} × ${num} = ${unitVal * num}`;
  }

  // 7. 대분수 ↔ 가분수 변환
  const mixedToImpMatch = rawQ.match(/(\d+)\s*[과와]\s*(\d+)\/(\d+)\s*=/);
  if (mixedToImpMatch && rawQ.includes('가분수')) {
    const natural = parseInt(mixedToImpMatch[1], 10);
    const num = parseInt(mixedToImpMatch[2], 10);
    const denom = parseInt(mixedToImpMatch[3], 10);
    const wholeNum = natural * denom;
    return `자연수 ${natural} = ${wholeNum}/${denom} → (${natural} × ${denom}) + ${num} = ${wholeNum + num} → ${wholeNum + num}/${denom}`;
  }

  const impToMixedMatch = rawQ.match(/(\d+)\/(\d+)\s*=/);
  if (impToMixedMatch && (rawQ.includes('대분수') || rawQ.includes('자연수'))) {
    const num = parseInt(impToMixedMatch[1], 10);
    const denom = parseInt(impToMixedMatch[2], 10);
    const q = Math.floor(num / denom);
    const r = num % denom;
    if (r === 0) {
      return `${num} ÷ ${denom} = ${q} (나머지 0) → 자연수 ${q}`;
    }
    return `${num} ÷ ${denom} = 몫 ${q}, 나머지 ${r} → 자연수 ${q}, 분자 ${r} → ${q}과 ${r}/${denom}`;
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
      const otherNum = otherFrac ? parseInt(otherFrac[1], 10) : '';
      return `${natural}과 ${rem}/${denom} = ${converted}/${denom} 로 바꾼 뒤 분자(${converted}와 ${otherNum}) 비교!`;
    }
    const sameDenMatch = rawQ.match(/(\d+)\/(\d+)\s*○\s*(\d+)\/(\d+)/);
    if (sameDenMatch) {
      const n1 = parseInt(sameDenMatch[1], 10);
      const d1 = parseInt(sameDenMatch[2], 10);
      const n2 = parseInt(sameDenMatch[3], 10);
      const d2 = parseInt(sameDenMatch[4], 10);
      if (d1 === d2) {
        const sign = n1 > n2 ? '>' : n1 < n2 ? '<' : '=';
        return `분모(${d1})가 같으면 분자가 클수록 큰 분수! ${n1} ${sign} ${n2}`;
      }
      return `분모를 같게 통분한 뒤 분자의 크기를 비교해요 → 답: ${ans}`;
    }
    return `두 수의 크기를 같은 형태(자리값·통분·소수)로 맞춰 비교해요 → 답: ${ans}`;
  }

  // 9. 진분수·가분수·대분수 구분 (3-2 4단원)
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
    return `분자와 분모가 같으면 1! 분모가 ${d}이므로 ${d}/${d}`;
  }
  if (rawQ.includes('가분수를 모두 찾아')) {
    return `분자 ≥ 분모인 분수를 모두 찾아요! (분자=분모인 1도 가분수)`;
  }
  if (rawQ.includes('대분수를 모두 찾아')) {
    return `자연수 + 진분수(분자 < 분모)만 대분수! (자연수+가분수는 함정!)`;
  }

  // 10. 분수 사칙연산 (4-2, 5-1, 5-2, 6-1, 6-2)
  if (/\d+\/\d+/.test(rawQ)) {
    if (rawQ.includes('÷')) {
      return `나누는 수를 뒤집어 곱셈으로 바꾼 뒤 약분해 계산해요(÷ → × 역수) → ${ans}`;
    }
    if (rawQ.includes('×')) {
      return `분모는 분모끼리, 분자는 분자끼리 곱해요(중간에 약분하면 더 쉬워요!) → ${ans}`;
    }
    if (rawQ.includes('+') || rawQ.includes('-') || rawQ.includes('−')) {
      return `분모가 다르면 통분하고, 분모는 그대로 두고 분자끼리 계산해요 → ${ans}`;
    }
    if (rawQ.includes('기약분수') || rawQ.includes('약분')) {
      return `분자와 분모의 공약수(최대공약수)로 나누어 간단히 나타내요 → ${ans}`;
    }
    if (rawQ.includes('통분')) {
      return `두 분모의 공배수(최소공배수)를 공통분모로 맞춰 분자를 바꿔요 → ${ans}`;
    }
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
      return `일의 자리부터 차례로 더해요(10이 넘으면 윗자리로 받아올림!) → ${n1} + ${n2} = ${ans}`;
    }
    if (problem.type === 'subtraction') {
      return `일의 자리부터 차례로 빼요(모자라면 윗자리에서 10을 받아내림!) → ${n1} − ${n2} = ${ans}`;
    }
    if (problem.type === 'multiplication') {
      if (n1 >= 10 && n2 >= 10) {
        const ones = n2 % 10;
        const tens = Math.floor(n2 / 10) * 10;
        if (ones > 0 && tens > 0) {
          return `① ${n1}×${ones}=${n1 * ones}  ② ${n1}×${tens}=${n1 * tens}  ③ 두 값을 더하면 ${ans}`;
        }
      }
      return `일의 자리부터 ${n2}를 차례로 곱해요 → ${n1} × ${n2} = ${ans}`;
    }
    if (problem.type === 'division') {
      if (problem.hasRemainder) {
        return `큰 자리부터 ${n2}가 몇 번 들어가는지 나누기 → 몫 ${problem.answer}, 나머지 ${problem.remainder}`;
      }
      return `큰 자리부터 ${n2}가 몇 번 들어가는지 나누기 → ${n1} ÷ ${n2} = ${ans} (검산: ${n2}×${ans}=${n1})`;
    }
  }

  // 12. 혼합계산 (괄호 / 곱셈·나눗셈 우선)
  if (
    (rawQ.includes('(') && rawQ.includes(')')) ||
    ((rawQ.includes('×') || rawQ.includes('÷')) && (rawQ.includes('+') || rawQ.includes('-') || rawQ.includes('−')))
  ) {
    return `괄호( ) 안을 먼저 풀고, ×·÷를 +·−보다 먼저 차례대로 계산해요 → ${ans}`;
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

  // 14. 어림하기 (올림·버림·반올림)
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

  // 16. 원·도형·각도·넓이·부피·단위
  if (rawQ.includes('지름') || rawQ.includes('반지름') || rawQ.includes('원의 중심')) {
    return `지름 = 반지름 × 2, 반지름 = 지름 ÷ 2, 원의 중심은 한가운데 점! → ${ans}`;
  }
  if (rawQ.includes('각') || rawQ.includes('삼각형') || rawQ.includes('사각형')) {
    return `삼각형 세 각의 합 180°, 사각형 네 각의 합 360°를 떠올려 구해요 → ${ans}`;
  }
  if (rawQ.includes('넓이') || rawQ.includes('부피') || rawQ.includes('겉넓이') || rawQ.includes('둘레')) {
    return `주어진 길이(가로·세로·밑변·높이)를 공식에 대입해 계산해요 → ${ans}`;
  }

  // 17. 소수 가로셈
  if (/\d+\.\d+/.test(rawQ)) {
    if (rawQ.includes('÷')) {
      return `나누는 수가 자연수가 되게 소수점을 옮겨 계산해요 → ${ans}`;
    }
    if (rawQ.includes('×')) {
      return `자연수처럼 곱한 뒤 소수점 아래 자릿수 합만큼 왼쪽으로 이동 → ${ans}`;
    }
    return `소수점 자리를 맞춰 같은 자리끼리 계산해요 → ${ans}`;
  }

  // 일반 폴백
  if (targetId.startsWith('unit4_')) {
    return `핵심 개념을 떠올리며 분모와 분자의 관계를 차근차근 확인해 보세요 → 답: ${ans}`;
  }
  return `문제의 조건과 식을 차근차근 확인해 구해요 → 답: ${ans}`;
}
