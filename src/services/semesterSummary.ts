/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Problem, ProblemStage, TargetAnalysis } from '../types/math';
import { ALL_GRADE_TERM_TABS, getUnitsForGrade } from './unitCatalog';
import { generateCumulativeProblems } from './generator';
import type { CurriculumStrand } from './masterCurriculum';

export interface SemesterUnitSummaryItem {
  unitId: number;
  title: string;
  strand: CurriculumStrand;
  /** 핵심 개념 · 공식 요약 (1~2문장) */
  keyConcepts: string;
  /** 대표 예시 식 / 수치 */
  coreExample: string;
  /** 자주 틀리는 함정 · 주의점 */
  watchOut: string;
}

export interface SemesterSummaryGuide {
  gradeTerm: string;
  label: string;
  subtitle: string;
  units: SemesterUnitSummaryItem[];
}

/**
 * 초등 1학년 1학기 ~ 6학년 2학기 전 12학기 핵심 총정리표 (71개 전 단원 완비)
 */
export const SEMESTER_SUMMARY_GUIDES: Record<string, SemesterSummaryGuide> = {
  '1-1': {
    gradeTerm: '1-1',
    label: '1학년 1학기',
    subtitle: '수 세기 · 9 이하 덧셈과 뺄셈 · 비교하기 · 50까지의 수 핵심 총정리',
    units: [
      {
        unitId: 1,
        title: '9까지의 수',
        strand: '연산',
        keyConcepts: '1부터 9까지 읽고 쓰기, 순서(몇째), 0의 뜻(아무것도 없음), 두 수의 크기 비교(1 큰 수·1 작은 수)',
        coreExample: '5 → 다섯(오), 7은 6보다 1 큰 수 · 8보다 1 작은 수',
        watchOut: '‘셋(개수)’과 ‘셋째(순서)’를 헷갈리거나 0을 빼먹고 세지 않기',
      },
      {
        unitId: 2,
        title: '여러 가지 모양',
        strand: '도형',
        keyConcepts: '상자 모양(평평한 면, 잘 쌓임), 둥근기둥 모양(세우면 쌓이고 눕히면 구름), 공 모양(어느 쪽으로도 잘 구름)',
        coreExample: '상자: 주사위·지우개 / 둥근기둥: 딱풀·음료수 캔 / 공: 축구공·구슬',
        watchOut: '둥근기둥 모양은 평평한 부분과 둥근 부분이 모두 있음을 기억하기',
      },
      {
        unitId: 3,
        title: '덧셈과 뺄셈',
        strand: '연산',
        keyConcepts: '모으기와 가르기, 합이 9 이하인 덧셈(+), 차가 9 이하인 뺄셈(−), 0을 더하거나 빼기',
        coreExample: '4 + 3 = 7, 8 − 5 = 3, 6 + 0 = 6, 5 − 5 = 0',
        watchOut: '덧셈(+)과 뺄셈(−) 기호를 끝까지 확인하고, 같은 수를 빼면 0이 됨을 익히기',
      },
      {
        unitId: 4,
        title: '비교하기',
        strand: '측정',
        keyConcepts: '길이(더 길다/짧다), 무게(더 무겁다/가볍다), 넓이(더 넓다/좁다), 담을 수 있는 양(더 많다/적다)',
        coreExample: '시소가 아래로 내려간 쪽이 더 무겁다 / 끝을 맞추어 길이 비교',
        watchOut: '길이를 잴 때는 반드시 한쪽 끝을 나란히 맞추어 비교하기',
      },
      {
        unitId: 5,
        title: '50까지의 수',
        strand: '연산',
        keyConcepts: '10개씩 묶음(십)과 낱개(일), 몇십(20~50), 두 자리 수의 순서와 크기 비교',
        coreExample: '10개씩 3묶음과 낱개 7개 → 37 (삼십칠 / 서른일곱)',
        watchOut: '크기 비교할 때 일의 자리가 아니라 10개씩 묶음(십의 자리)부터 비교하기',
      },
    ],
  },
  '1-2': {
    gradeTerm: '1-2',
    label: '1학년 2학기',
    subtitle: '100까지의 수 · 받아올림/내림 덧셈과 뺄셈 · 시계 보기 핵심 총정리',
    units: [
      {
        unitId: 1,
        title: '100까지의 수',
        strand: '연산',
        keyConcepts: '60~100 읽기·쓰기, 99보다 1 큰 수 = 100, 두 수의 크기 비교, 짝수와 홀수, 뛰어 세기',
        coreExample: '10이 8개, 1이 6개 → 86 / 짝수: 2, 4, 6, 8, 0 끝자리',
        watchOut: '짝수·홀수는 일의 자리 숫자로 판별하고, 10씩 뛰어 셀 때 십의 자리만 1씩 커짐',
      },
      {
        unitId: 2,
        title: '덧셈과 뺄셈(1)',
        strand: '연산',
        keyConcepts: '받아올림·받아내림이 없는 두 자리 수 덧셈과 뺄셈(십의 자리는 십의 자리끼리, 일의 자리는 일의 자리끼리)',
        coreExample: '34 + 25 = 59, 68 − 23 = 45',
        watchOut: '43 + 5처럼 한 자리 수를 더할 때 십의 자리가 아니라 일의 자리에 맞추어 계산하기',
      },
      {
        unitId: 3,
        title: '여러 가지 모양',
        strand: '도형',
        keyConcepts: '네모 모양(곧은 선 4개·뾰족한 곳 4개), 세모 모양(곧은 선 3개), 동그라미 모양(굽은 선)',
        coreExample: '네모: 창문·공책 / 세모: 삼각자·옷걸이 / 동그라미: 시계·동전',
        watchOut: '기울어져 있거나 크기가 달라도 곧은 선과 뾰족한 곳의 개수로 모양 구분하기',
      },
      {
        unitId: 4,
        title: '덧셈과 뺄셈(2)',
        strand: '연산',
        keyConcepts: '세 수의 덧셈·뺄셈(앞에서부터 차례로), 두 수를 더해 10 만들기, 10에서 빼기',
        coreExample: '3 + 7 + 4 = 14, 10 − 6 = 4, 9 − 2 − 3 = 4',
        watchOut: '합이 10이 되는 짝꿍 수(1-9, 2-8, 3-7, 4-6, 5-5)를 먼저 찾으면 실수가 줄어듦',
      },
      {
        unitId: 5,
        title: '시계 보기와 규칙 찾기',
        strand: '측정',
        keyConcepts: '짧은바늘(시)과 긴바늘(분), 정각(긴바늘 12)과 30분(긴바늘 6), 반복되는 모양·수 규칙',
        coreExample: '짧은바늘이 4와 5 사이, 긴바늘이 6 → 4시 30분',
        watchOut: '4시 30분에서 짧은바늘이 5에 가까워 보여도 지나온 숫자(4시)로 읽기',
      },
      {
        unitId: 6,
        title: '덧셈과 뺄셈(3)',
        strand: '연산',
        keyConcepts: '받아올림이 있는 (몇)+(몇)은 10을 만들어 더하기, 받아내림이 있는 (십몇)−(몇)은 10에서 먼저 빼기',
        coreExample: '8 + 5 = (8 + 2) + 3 = 13, 14 − 6 = (10 − 6) + 4 = 8',
        watchOut: '10을 채우고 남은 수를 잊지 말고 반드시 마지막에 더해 주기',
      },
    ],
  },
  '2-1': {
    gradeTerm: '2-1',
    label: '2학년 1학기',
    subtitle: '세 자리 수 · 두 자리 받아올림/내림 연산 · 길이 재기(cm) · 곱셈 기초 총정리',
    units: [
      {
        unitId: 1,
        title: '세 자리 수',
        strand: '연산',
        keyConcepts: '100이 10개이면 1000, 백·십·일의 자릿값, 0이 포함된 세 자리 수 읽기·쓰기, 뛰어 세기와 크기 비교',
        coreExample: '407 → 사백칠 (4는 400, 7은 7을 나타냄)',
        watchOut: '‘사백칠’을 47이나 4007로 쓰지 않도록 빈 자리(십의 자리)에 0 채우기',
      },
      {
        unitId: 2,
        title: '여러 가지 도형',
        strand: '도형',
        keyConcepts: '원·삼각형·사각형·오각형·육각형의 변과 꼭짓점 수, 칠교판과 쌓기나무 개수 세기',
        coreExample: '삼각형(변 3·꼭짓점 3), 사각형(4·4), 오각형(5·5), 육각형(6·6)',
        watchOut: '도형이 완전히 닫혀 있지 않거나 굽은 선이 섞여 있으면 삼각형·사각형이 아님',
      },
      {
        unitId: 3,
        title: '덧셈과 뺄셈',
        strand: '연산',
        keyConcepts: '받아올림이 있는 두 자리 수 덧셈, 받아내림이 있는 두 자리 수 뺄셈, □가 있는 식과 세 수의 계산',
        coreExample: '47 + 38 = 85, 72 − 29 = 43, □ + 25 = 61 → □ = 36',
        watchOut: '세로셈에서 받아올림 1을 더하는 것과 받아내림 후 십의 자리에서 1 줄이는 것 꼭 표시하기',
      },
      {
        unitId: 4,
        title: '길이 재기',
        strand: '측정',
        keyConcepts: '표준 단위 1 cm, 자의 눈금 0에 맞추어 재기, 중간 눈금에서 시작할 때는 (끝 눈금 − 시작 눈금)',
        coreExample: '눈금 2에서 9까지 → 9 − 2 = 7 cm',
        watchOut: '자의 시작 눈금이 0이 아닐 때 끝 눈금 숫자를 그대로 읽는 실수 주의',
      },
      {
        unitId: 5,
        title: '분류하기',
        strand: '기타',
        keyConcepts: '분명한 기준(색깔, 모양, 크기 등)을 정해 분류하고 개수 세기, 기준에 따라 결과 달라짐 이해',
        coreExample: '‘예쁜 것’은 기준 불가 / ‘동그란 모양’·‘빨간색’은 분명한 기준',
        watchOut: '분류한 뒤 각 묶음의 개수를 모두 더해 전체 개수와 같은지 꼭 검산하기',
      },
      {
        unitId: 6,
        title: '곱셈',
        strand: '연산',
        keyConcepts: '묶어 세기, 몇의 몇 배, 같은 수 더하기를 곱셈식(×)으로 나타내기',
        coreExample: '3씩 4묶음 = 3 + 3 + 3 + 3 = 3의 4배 = 3 × 4 = 12',
        watchOut: '‘4씩 3묶음(4 × 3)’과 ‘3씩 4묶음(3 × 4)’의 묶음 뜻을 정확히 구분하기',
      },
    ],
  },
  '2-2': {
    gradeTerm: '2-2',
    label: '2학년 2학기',
    subtitle: '네 자리 수 · 곱셈구구(2~9단) · 길이(m·cm) · 시각과 시간 핵심 총정리',
    units: [
      {
        unitId: 1,
        title: '네 자리 수',
        strand: '연산',
        keyConcepts: '100이 10개 = 1000, 천·백·십·일의 자릿값, 0이 있는 네 자리 수 읽기·쓰기, 뛰어 세기·크기 비교',
        coreExample: '5064 → 오천육십사 / 1000이 5, 10이 6, 1이 4',
        watchOut: '크기 비교는 천의 자리 → 백의 자리 → 십의 자리 → 일의 자리 순서대로 확인하기',
      },
      {
        unitId: 2,
        title: '곱셈구구',
        strand: '연산',
        keyConcepts: '2~9단 곱셈구구, 1단과 0의 곱(어떤 수 × 0 = 0), 곱하는 두 수의 순서를 바꾸어도 곱이 같음',
        coreExample: '7 × 8 = 56, 8 × 7 = 56, 6 × 0 = 0, 9 × 1 = 9',
        watchOut: '6·7·8·9단(특히 7×8=56, 6×8=48, 7×9=63)과 0을 곱하면 0임을 헷갈리지 않기',
      },
      {
        unitId: 3,
        title: '길이 재기',
        strand: '측정',
        keyConcepts: '1 m = 100 cm 단위 변환, m와 cm의 덧셈(100 cm → 1 m 받아올림)과 뺄셈(1 m → 100 cm 받아내림)',
        coreExample: '2 m 35 cm = 235 cm / 1 m 70 cm + 80 cm = 2 m 50 cm',
        watchOut: '1 m 5 cm = 105 cm인데 15 cm나 150 cm로 잘못 바꾸는 0 자리 누락 주의',
      },
      {
        unitId: 4,
        title: '시각과 시간',
        strand: '측정',
        keyConcepts: '1분 단위 시각 읽기, 몇 분 전 표현, 1시간 = 60분, 하루 = 24시간, 1주일 = 7일, 1년 = 12개월',
        coreExample: '2시 55분 = 3시 5분 전 / 1시간 25분 = 85분',
        watchOut: '시간은 100진법이 아니라 60진법(1시간 = 60분)이므로 받아올림·내림 시 60으로 계산하기',
      },
      {
        unitId: 5,
        title: '표와 그래프',
        strand: '기타',
        keyConcepts: '자료를 표로 정리하고 합계 확인, ○나 ×를 쌓아 그래프로 나타내고 가장 많은·적은 항목과 차이 해석',
        coreExample: '합계 = 모든 항목의 수의 합 / 차이 = 큰 수 − 작은 수',
        watchOut: '표를 완성한 뒤 가로·세로 항목의 합이 조사한 전체 인원과 맞는지 검산하기',
      },
      {
        unitId: 6,
        title: '규칙 찾기',
        strand: '기타',
        keyConcepts: '덧셈표·곱셈표에서 가로·세로·대각선 규칙 찾기, 무늬와 쌓기나무 배열 규칙으로 다음 모양 예측',
        coreExample: '곱셈표 ↗ 대각선 대칭, 수 배열 3 → 6 → 9 → 12 (+3 규칙)',
        watchOut: '앞의 두 수만 보지 말고 최소 세 항 이상을 확인해 규칙을 확정하기',
      },
    ],
  },
  '3-1': {
    gradeTerm: '3-1',
    label: '3학년 1학기',
    subtitle: '세 자리 덧뺄셈 · 평면도형 · 나눗셈 · 두×한 곱셈 · 길이(mm·km)/시간(초) · 분수와 소수 총정리',
    units: [
      {
        unitId: 1,
        title: '덧셈과 뺄셈',
        strand: '연산',
        keyConcepts: '받아올림이 1~3번 있는 세 자리 수 덧셈, 받아내림이 1~2번 있는 세 자리 수 뺄셈(0 포함 받아내림)',
        coreExample: '468 + 375 = 843, 503 − 247 = 256',
        watchOut: '503 − 247처럼 십의 자리가 0일 때 백의 자리에서 빌려 와 십의 자리가 9가 되는 과정 주의',
      },
      {
        unitId: 2,
        title: '평면도형',
        strand: '도형',
        keyConcepts: '선분·반직선·직선 구분, 각과 직각(90°), 직각삼각형·직사각형·정사각형의 정의와 성질',
        coreExample: '직사각형: 네 각이 모두 직각 / 정사각형: 네 각이 직각 + 네 변의 길이 같음',
        watchOut: '반직선 ㄱㄴ과 반직선 ㄴㄱ은 시작점이 달라 서로 다른 도형임을 기억하기',
      },
      {
        unitId: 3,
        title: '나눗셈',
        strand: '연산',
        keyConcepts: '똑같이 나누기(등분제)·덜어내기(포함제), 곱셈과 나눗셈의 관계, 곱셈구구로 나눗셈의 몫 구하기',
        coreExample: '4 × 7 = 28 → 28 ÷ 4 = 7, 28 ÷ 7 = 4',
        watchOut: '나눗셈의 몫을 구할 때는 나누는 수의 단을 떠올려 곱셈으로 바로 검산하기',
      },
      {
        unitId: 4,
        title: '곱셈',
        strand: '연산',
        keyConcepts: '(몇십)×(몇), 받아올림이 없거나 한 번·여러 번 있는 (두 자리 수)×(한 자리 수) 세로셈',
        coreExample: '30 × 4 = 120, 47 × 6 = 282',
        watchOut: '일의 자리에서 올라온 수를 십의 자리 곱셈을 먼저 한 뒤에 더해야 함(먼저 더하면 오답)',
      },
      {
        unitId: 5,
        title: '길이와 시간',
        strand: '측정',
        keyConcepts: '1 cm = 10 mm, 1 km = 1000 m, 1분 = 60초, 시·분·초의 덧셈과 뺄셈(60초=1분, 60분=1시간)',
        coreExample: '3 km 40 m = 3040 m / 2분 45초 + 1분 30초 = 4분 15초',
        watchOut: '3 km 40 m를 340 m로 쓰거나, 초·분 덧셈에서 100으로 받아올림하지 않도록 주의',
      },
      {
        unitId: 6,
        title: '분수와 소수',
        strand: '연산',
        keyConcepts: '분모·분자, 단위분수 크기 비교(분모가 작을수록 큼), 동분모 분수 비교, 소수 한 자리 수(0.1 = 1/10)와 크기 비교',
        coreExample: '1/3 > 1/5, 4/7 > 2/7, 0.1이 24개 = 2.4',
        watchOut: '단위분수는 분모 숫자가 작을수록 조각이 크다는 점을 동분모 비교와 헷갈리지 않기',
      },
    ],
  },
  '3-2': {
    gradeTerm: '3-2',
    label: '3학년 2학기',
    subtitle: '세×한·두×두 곱셈 · 두/세 자리 나눗셈 · 원 · 가/대분수 · 들이와 무게 · 그림그래프 총정리',
    units: [
      {
        unitId: 1,
        title: '곱셈',
        strand: '연산',
        keyConcepts: '(세 자리 수)×(한 자리 수), (몇십)×(몇십), (한·두 자리 수)×(두 자리 수) 세로셈',
        coreExample: '234 × 5 = 1170, 38 × 24 = 912',
        watchOut: '두 자리 수 곱셈에서 십의 자리와 곱한 부분곱은 반드시 십의 자리 아래에 한 칸 당겨 쓰기',
      },
      {
        unitId: 2,
        title: '나눗셈',
        strand: '연산',
        keyConcepts: '(두·세 자리 수)÷(한 자리 수) 세로셈(받아내림·나머지·몫의 0), 검산식: 나누는 수 × 몫 + 나머지 = 나누어지는 수',
        coreExample: '75 ÷ 4 = 18 … 3 (검산: 4 × 18 + 3 = 75)',
        watchOut: '나머지는 항상 나누는 수보다 작아야 하며, 일의 자리에서 나눌 수 없으면 몫에 0 쓰기',
      },
      {
        unitId: 3,
        title: '원',
        strand: '도형',
        keyConcepts: '원의 중심, 반지름, 지름의 성질(지름 = 반지름 × 2, 한 원의 반지름은 모두 같음), 컴퍼스로 원 그리기',
        coreExample: '반지름 6 cm → 지름 12 cm / 원 안의 가장 긴 선분 = 지름',
        watchOut: '문제에서 주어진 값이 반지름인지 지름인지 먼저 밑줄 긋고 ×2 / ÷2 선택하기',
      },
      {
        unitId: 4,
        title: '분수',
        strand: '연산',
        keyConcepts: '자연수의 분수만큼(전체를 분모로 나누고 분자만큼 곱함), 진분수·가분수·대분수, 가분수↔대분수 변환과 크기 비교',
        coreExample: '12의 3/4 = (12 ÷ 4) × 3 = 9 / 11/4 = 2와 3/4',
        watchOut: '대분수를 가분수로 바꿀 때 (자연수 × 분모 + 분자)를 분자에 쓰고 분모는 그대로 유지',
      },
      {
        unitId: 5,
        title: '들이와 무게',
        strand: '측정',
        keyConcepts: '1 L = 1000 mL, 1 kg = 1000 g, 1 t = 1000 kg 단위 환산과 복합 단위 덧셈·뺄셈(1000 기준 받아올림/내림)',
        coreExample: '2 kg 350 g = 2350 g / 3 L 200 mL − 1 L 500 mL = 1 L 700 mL',
        watchOut: '1 kg 50 g = 1050 g처럼 세 자리 미만일 때 백의 자리 0을 빠뜨리지 않기',
      },
      {
        unitId: 6,
        title: '그림그래프',
        strand: '기타',
        keyConcepts: '자료를 표와 그림그래프로 정리하기, 큰 그림(10명·100명)과 작은 그림(1명·10명)의 개수 계산과 항목 비교',
        coreExample: '★=100명, ☆=10명일 때 340명 → ★ 3개, ☆ 4개',
        watchOut: '그림그래프 아래 범례(큰 그림·작은 그림 1개가 나타내는 수)를 먼저 확인하고 계산하기',
      },
    ],
  },
  '4-1': {
    gradeTerm: '4-1',
    label: '4학년 1학기',
    subtitle: '큰 수(만·억·조) · 각도 · 세×두 곱셈/두 자리 나눗셈 · 도형 이동 · 막대그래프 · 규칙 찾기 총정리',
    units: [
      {
        unitId: 1,
        title: '큰 수',
        strand: '연산',
        keyConcepts: '만(10000)·억(10000만)·조(10000억) 네 자리씩 끊어 읽기·쓰기, 자릿값, 큰 수의 뛰어 세기와 크기 비교',
        coreExample: '45300000 = 4530만 / 1억 = 1000만이 10개',
        watchOut: '큰 수를 읽거나 쓸 때는 뒤에서부터 4자리씩(일·만·억·조) 끊어 표시하면 0 개수 실수 방지',
      },
      {
        unitId: 2,
        title: '각도',
        strand: '측정',
        keyConcepts: '각도기 읽기(중심·밑금 맞춤), 예각(0°~90°)·직각(90°)·둔각(90°~180°), 삼각형 내각 합 180° · 사각형 내각 합 360°',
        coreExample: '삼각형 두 각이 50°, 70° → 나머지 한 각 = 180° − 120° = 60°',
        watchOut: '각도기 안쪽/바깥쪽 눈금 중 밑금이 가리키는 0° 쪽 눈금을 따라 읽기',
      },
      {
        unitId: 3,
        title: '곱셈과 나눗셈',
        strand: '연산',
        keyConcepts: '(세 자리 수)×(두 자리 수), (두·세 자리 수)÷(몇십) 및 (두·세 자리 수)÷(두 자리 수) 몫 어림과 세로셈',
        coreExample: '245 × 32 = 7840 / 432 ÷ 24 = 18',
        watchOut: '두 자리 수 나눗셈에서 어림한 몫이 크면 1 줄이고, 나머지가 나누는 수 이상이면 몫을 1 늘리기',
      },
      {
        unitId: 4,
        title: '평면도형의 이동',
        strand: '도형',
        keyConcepts: '밀기(모양·방향 그대로 위치만 이동), 뒤집기(위·아래 또는 좌·우 반전), 돌리기(시계/반시계 90°·180°·270°·360°)',
        coreExample: '시계 방향 90° = 반시계 방향 270° / 360° 돌리면 처음 모양',
        watchOut: '뒤집기와 180° 돌리기는 결과가 다를 수 있으므로 기준 꼭짓점 하나를 추적해 확인하기',
      },
      {
        unitId: 5,
        title: '막대그래프',
        strand: '기타',
        keyConcepts: '가로·세로 축 확인, 눈금 한 칸의 크기 구하기, 항목 간 비교(합·차·몇 배)와 자료 해석',
        coreExample: '5칸이 10명이면 눈금 1칸 = 2명',
        watchOut: '눈금 한 칸의 크기가 1이 아닐 수 있으므로(2, 5, 10 등) 눈금 단위를 맨 먼저 확인하기',
      },
      {
        unitId: 6,
        title: '규칙 찾기',
        strand: '기타',
        keyConcepts: '수 배열표·도형 배열의 변화 규칙(등차·계차·곱셈), 덧셈·곱셈 계산식 규칙으로 큰 식 예측하기',
        coreExample: '1, 4, 9, 16, 25 (1×1, 2×2, 3×3… 제곱수 규칙)',
        watchOut: '연속한 두 수의 차이(+ 또는 ×)가 일정한지, 점점 커지는지 표로 써서 확인하기',
      },
    ],
  },
  '4-2': {
    gradeTerm: '4-2',
    label: '4학년 2학기',
    subtitle: '동분모 분수 덧뺄셈 · 삼각형 · 소수 덧뺄셈 · 사각형 · 꺾은선그래프 · 다각형 총정리',
    units: [
      {
        unitId: 1,
        title: '분수의 덧셈과 뺄셈',
        strand: '연산',
        keyConcepts: '분모가 같은 진분수·대분수의 덧셈과 뺄셈, 자연수 − 분수, 받아내림이 있는 대분수 뺄셈',
        coreExample: '2와 1/5 − 1과 3/5 = 1과 6/5 − 1과 3/5 = 3/5',
        watchOut: '받아내림할 때 자연수 1을 분모와 같은 분수(예: 5/5)로 바꾸어 기존 분자에 더하기',
      },
      {
        unitId: 2,
        title: '삼각형',
        strand: '도형',
        keyConcepts: '변의 길이 분류(이등변삼각형·정삼각형), 각의 크기 분류(예각·직각·둔각삼각형)',
        coreExample: '정삼각형: 세 변 같음 · 세 각 모두 60° / 이등변: 두 밑각 크기 같음',
        watchOut: '예각삼각형은 ‘세 각이 모두 예각’이어야 하며, 직각·둔각삼각형은 직각·둔각이 각 1개뿐임',
      },
      {
        unitId: 3,
        title: '소수의 덧셈과 뺄셈',
        strand: '연산',
        keyConcepts: '소수 두·세 자리 수(0.01, 0.001), 10배·1/10 소수점 이동, 소수점 자리를 맞춘 소수의 덧셈과 뺄셈',
        coreExample: '2.4 − 1.25 = 2.40 − 1.25 = 1.15 / 0.35 × 10 = 3.5',
        watchOut: '자릿수가 다른 소수 계산에서는 끝자리가 아니라 소수점을 세로로 맞추고 빈 자리에 0 채우기',
      },
      {
        unitId: 4,
        title: '사각형',
        strand: '도형',
        keyConcepts: '수직과 수선, 평행과 평행선 사이의 거리, 사다리꼴·평행사변형·마름모의 성질과 사각형 포함 관계',
        coreExample: '평행사변형: 마주 보는 변·각 같음, 이웃 두 각 합 180° / 마름모: 네 변 같음',
        watchOut: '정사각형은 직사각형·마름모·평행사변형·사다리꼴의 성질을 모두 가짐을 기억하기',
      },
      {
        unitId: 5,
        title: '꺾은선그래프',
        strand: '기타',
        keyConcepts: '시간에 따른 연속적인 변화 표현, 물결선 사용, 기울기가 가파를수록 변화가 큼, 중간 값 예상하기',
        coreExample: '변화가 가장 큰 구간 = 선분이 가장 가파르게 올라가거나 내려간 구간',
        watchOut: '물결선 아래 생략된 구간을 착각하지 말고 눈금 숫자와 한 칸 값을 정확히 읽기',
      },
      {
        unitId: 6,
        title: '다각형',
        strand: '도형',
        keyConcepts: '다각형과 정다각형(변 길이·각 크기 모두 같음), 대각선(이웃하지 않은 두 꼭짓점 연결, n각형 대각선 n×(n−3)÷2)',
        coreExample: '오각형 한 꼭짓점 대각선 2개 · 전체 5개 / 육각형 전체 9개',
        watchOut: '삼각형은 이웃하지 않은 꼭짓점이 없어 대각선이 0개이며, 대각선 개수는 중복을 나누어 ÷2',
      },
    ],
  },
  '5-1': {
    gradeTerm: '5-1',
    label: '5학년 1학기',
    subtitle: '혼합 계산 · 약수와 배수 · 규칙과 대응 · 약분과 통분 · 이분모 분수 덧뺄셈 · 다각형 넓이 총정리',
    units: [
      {
        unitId: 1,
        title: '자연수의 혼합 계산',
        strand: '연산',
        keyConcepts: '계산 순서: ① 괄호 ( ) 안 먼저 → ② 곱셈(×)·나눗셈(÷) 앞에서부터 → ③ 덧셈(+)·뺄셈(−) 앞에서부터',
        coreExample: '40 − (12 + 6) ÷ 3 × 2 = 40 − 18 ÷ 3 × 2 = 40 − 12 = 28',
        watchOut: '덧셈·뺄셈과 곱셈·나눗셈이 섞일 때 왼쪽에 있는 덧셈을 먼저 계산하는 순서 실수 주의',
      },
      {
        unitId: 2,
        title: '약수와 배수',
        strand: '연산',
        keyConcepts: '약수·배수 관계, 공약수와 최대공약수(공약수는 최대공약수의 약수), 공배수와 최소공배수(공배수는 최소공배수의 배수)',
        coreExample: '12와 18 → 최대공약수 6, 최소공배수 36',
        watchOut: '최대공약수는 왼쪽 공약수만 곱하고, 최소공배수는 L자로 아래 몫까지 모두 곱하기',
      },
      {
        unitId: 3,
        title: '규칙과 대응',
        strand: '기타',
        keyConcepts: '두 양 사이의 대응 관계를 표로 정리하고 기호(○, △)를 사용한 식(덧셈·뺄셈·곱셈·나눗셈)으로 나타내기',
        coreExample: '자전거 수(○)와 바퀴 수(△) → △ = ○ × 2',
        watchOut: '○와 △ 중 어느 쪽에 곱하거나 더해야 하는지 표의 숫자 2쌍 이상을 대입해 검산하기',
      },
      {
        unitId: 4,
        title: '약분과 통분',
        strand: '연산',
        keyConcepts: '크기가 같은 분수, 기약분수(분모·분자의 공약수가 1뿐), 최소공배수로 통분하여 분수·소수 크기 비교',
        coreExample: '18/24 → 3/4 (기약분수) / 2/3, 3/4 → 8/12, 9/12',
        watchOut: '약분을 한 번만 하고 멈추지 말고 더 이상 나누어지지 않는 기약분수인지 끝까지 확인하기',
      },
      {
        unitId: 5,
        title: '분수의 덧셈과 뺄셈',
        strand: '연산',
        keyConcepts: '분모가 다른 분수를 통분해 덧셈·뺄셈하기, 대분수 받아올림·받아내림, 최종 답은 기약분수(대분수)로 정리',
        coreExample: '2/3 + 3/4 = 8/12 + 9/12 = 17/12 = 1과 5/12',
        watchOut: '분모끼리 더하거나 빼지 않고 반드시 통분 후 분자끼리만 계산하며 마지막 약분 챙기기',
      },
      {
        unitId: 6,
        title: '다각형의 둘레와 넓이',
        strand: '측정',
        keyConcepts: '1 m² = 10000 cm², 1 km² = 1000000 m², 평행사변형(밑변×높이), 삼각형(밑변×높이÷2), 마름모(두 대각선 곱÷2), 사다리꼴((윗변+아랫변)×높이÷2)',
        coreExample: '사다리꼴 윗변 4, 아랫변 8, 높이 5 → (4+8) × 5 ÷ 2 = 30 cm²',
        watchOut: '삼각형·마름모·사다리꼴에서 ÷2 누락과 빗변을 높이로 착각하는 함정 주의',
      },
    ],
  },
  '5-2': {
    gradeTerm: '5-2',
    label: '5학년 2학기',
    subtitle: '수의 범위와 어림 · 분수의 곱셈 · 합동과 대칭 · 소수의 곱셈 · 직육면체 · 평균과 가능성 총정리',
    units: [
      {
        unitId: 1,
        title: '수의 범위와 어림하기',
        strand: '연산',
        keyConcepts: '이상(≥, ●)·이하(≤, ●)는 경계 포함, 초과(>, ○)·미만(<, ○)은 경계 제외 / 올림·버림·반올림(5 이상 올림, 4 이하 버림)',
        coreExample: '346을 십의 자리까지 반올림 → 일의 자리 6(≥5)이므로 350',
        watchOut: '‘~의 자리까지’는 그 바로 아래 자리 숫자를 보고 판단하며, 이상·이하/초과·미만 경계 포함 여부 확인',
      },
      {
        unitId: 2,
        title: '분수의 곱셈',
        strand: '연산',
        keyConcepts: '(분수)×(자연수), (분수)×(분수)는 분모끼리·분자끼리 곱함(곱하기 전에 교차 약분), 대분수는 가분수로 고쳐 계산',
        coreExample: '1과 2/3 × 3/5 = 5/3 × 3/5 = 1',
        watchOut: '대분수 곱셈에서 자연수끼리·분수끼리 따로 곱하면 안 되고 반드시 가분수로 바꾼 뒤 약분하기',
      },
      {
        unitId: 3,
        title: '합동과 대칭',
        strand: '도형',
        keyConcepts: '합동(대응변 길이·대응각 크기 같음), 선대칭도형(대칭축이 대응점을 수직이등분), 점대칭도형(대칭의 중심 180° 회전 시 겹침)',
        coreExample: '정삼각형 대칭축 3개, 직사각형 2개, 정사각형 4개 / 평행사변형은 점대칭만',
        watchOut: '평행사변형은 점대칭도형이지만 선대칭도형이 아님을 주의하기',
      },
      {
        unitId: 4,
        title: '소수의 곱셈',
        strand: '연산',
        keyConcepts: '자연수 곱셈처럼 계산한 뒤 곱하는 두 수의 소수점 아래 자릿수 합만큼 왼쪽으로 소수점 이동',
        coreExample: '1.2 × 0.4 = 0.48 (소수 1자리 + 1자리 = 2자리)',
        watchOut: '1보다 작은 소수를 곱하면 원래 수보다 작아지며, 끝자리 0을 지우기 전에 소수점부터 찍기',
      },
      {
        unitId: 5,
        title: '직육면체',
        strand: '도형',
        keyConcepts: '면 6·모서리 12·꼭짓점 8, 모서리 합 = (가로+세로+높이)×4, 평행한 면 1개·수직인 면 4개, 겨냥도(실선 9·점선 3)와 전개도',
        coreExample: '가로 5, 세로 4, 높이 3 → 모서리 합 = (5+4+3) × 4 = 48 cm',
        watchOut: '전개도에서 접히는 선은 점선, 잘리는 바깥선은 실선이며 접었을 때 겹치는 면이 없어야 함',
      },
      {
        unitId: 6,
        title: '평균과 가능성',
        strand: '기타',
        keyConcepts: '평균 = (자료의 합) ÷ (자료의 수), 합계 = 평균 × 자료의 수 / 가능성: 불가능(0), 반반(1/2 또는 0.5), 확실(1)',
        coreExample: '4회 평균 85점 → 총합 340점 / 동전 앞면 나올 가능성 = 1/2',
        watchOut: '자료에 0이 포함되어 있을 때도 자료의 개수(나누는 수)에 반드시 포함해야 함',
      },
    ],
  },
  '6-1': {
    gradeTerm: '6-1',
    label: '6학년 1학기',
    subtitle: '분수÷자연수 · 각기둥과 각뿔 · 소수÷자연수 · 비와 비율 · 여러 가지 그래프 · 부피와 겉넓이 총정리',
    units: [
      {
        unitId: 1,
        title: '분수의 나눗셈',
        strand: '연산',
        keyConcepts: '(자연수)÷(자연수) = 나뉘는 수/나누는 수, (분수)÷(자연수) = (분수) × (1/자연수), 대분수는 가분수로 고쳐 계산',
        coreExample: '3 ÷ 5 = 3/5, 2와 1/4 ÷ 3 = 9/4 × 1/3 = 3/4',
        watchOut: '나누는 자연수의 역수(1/자연수)를 곱해야 하며, 앞의 분수를 뒤집지 않도록 주의',
      },
      {
        unitId: 2,
        title: '각기둥과 각뿔',
        strand: '도형',
        keyConcepts: 'n각기둥(밑면 2·옆면 직사각형 / 면 n+2, 모서리 3n, 꼭짓점 2n), n각뿔(밑면 1·옆면 삼각형 / 면 n+1, 모서리 2n, 꼭짓점 n+1)',
        coreExample: '오각기둥: 면 7·모서리 15·꼭짓점 10 / 오각뿔: 면 6·모서리 10·꼭짓점 6',
        watchOut: '각뿔은 꼭짓점의 수와 면의 수가 모두 n+1로 같고, 옆면은 항상 삼각형임',
      },
      {
        unitId: 3,
        title: '소수의 나눗셈',
        strand: '연산',
        keyConcepts: '(소수)÷(자연수) 세로셈에서 나누어지는 수의 소수점을 몫에 그대로 올려 찍기, 나누어떨어지지 않으면 0 내려쓰기',
        coreExample: '6.12 ÷ 3 = 2.04, 5 ÷ 4 = 1.25',
        watchOut: '6.12 ÷ 3처럼 소수 첫째 자리를 나눌 수 없을 때 몫의 중간 0(2.04)을 빠뜨리지 않기',
      },
      {
        unitId: 4,
        title: '비와 비율',
        strand: '기타',
        keyConcepts: '비 a : b (비교하는 양 a, 기준량 b), 비율 = 비교하는 양 ÷ 기준량 = a/b, 백분율(%) = 비율 × 100',
        coreExample: '5에 대한 3의 비 = 3 : 5 → 비율 3/5 = 0.6 → 백분율 60%',
        watchOut: '‘~에 대한’ 앞의 수가 기준량(분모, 뒤의 수)이므로 비의 순서를 거꾸로 쓰지 않기',
      },
      {
        unitId: 5,
        title: '여러 가지 그래프',
        strand: '기타',
        keyConcepts: '띠그래프·원그래프는 전체(100%)에 대한 각 부분의 비율을 비교, 항목 수 = 전체 수 × (백분율 ÷ 100)',
        coreExample: '전체 200명 중 35% → 200 × 0.35 = 70명',
        watchOut: '모든 항목의 백분율 합은 항상 100%이며, 기타 항목은 가장 마지막에 나타냄',
      },
      {
        unitId: 6,
        title: '직육면체의 부피와 겉넓이',
        strand: '측정',
        keyConcepts: '부피 = 가로×세로×높이(cm³, m³), 1 m³ = 1000000 cm³ / 겉넓이: 정육면체(한 면×6), 직육면체((앞+옆+밑)×2)',
        coreExample: '가로 5, 세로 4, 높이 3 → 부피 60 cm³, 겉넓이 (20+12+15)×2 = 94 cm²',
        watchOut: '부피(cm³)와 겉넓이(cm²) 단위 혼동, 1 m³의 0 개수(6개), 뚜껑 없는 5면 상자 주의',
      },
    ],
  },
  '6-2': {
    gradeTerm: '6-2',
    label: '6학년 2학기',
    subtitle: '분수÷분수 · 소수÷소수 · 공간과 입체 · 비례식과 비례배분 · 원의 넓이 · 원기둥/원뿔/구 총정리',
    units: [
      {
        unitId: 1,
        title: '분수의 나눗셈',
        strand: '연산',
        keyConcepts: '동분모 분수 나눗셈은 분자끼리 나눔, (분수)÷(분수) = 나누는 분수의 분모·분자를 바꾸어 곱함(역수 곱셈)',
        coreExample: '3/4 ÷ 2/5 = 3/4 × 5/2 = 15/8 = 1과 7/8',
        watchOut: '대분수는 먼저 가분수로 바꾼 뒤, 뒤의 나누는 분수만 뒤집어 곱하고 교차 약분하기',
      },
      {
        unitId: 2,
        title: '소수의 나눗셈',
        strand: '연산',
        keyConcepts: '나누는 수가 자연수가 되도록 두 수의 소수점을 같은 칸수만큼 오른쪽으로 이동해 계산, 몫 반올림·나머지 확인',
        coreExample: '4.5 ÷ 0.15 = 450 ÷ 15 = 30',
        watchOut: '나머지를 구하는 문제에서는 옮긴 소수점이 아니라 원래 나누어지는 수의 소수점 위치로 내리기',
      },
      {
        unitId: 3,
        title: '공간과 입체',
        strand: '도형',
        keyConcepts: '위·앞·옆에서 본 모양과 위에서 본 그림에 수 쓰기로 쌓기나무 전체 개수·층별 개수·최대/최소 개수 추론',
        coreExample: '앞에서 본 높이는 각 열의 최댓값 / 옆에서 본 높이는 각 행의 최댓값',
        watchOut: '앞에서 본 그림만으로는 보이지 않는 뒷줄이 숨겨질 수 있으므로 위에서 본 모양과 함께 해석하기',
      },
      {
        unitId: 4,
        title: '비례식과 비례배분',
        strand: '기타',
        keyConcepts: '간단한 자연수의 비, 비례식의 성질(외항의 곱 = 내항의 곱), 비례배분(전체 × 부분비/비의 합)',
        coreExample: '3 : 4 = □ : 20 → 4×□ = 60 → □ = 15 / 35를 2:5 배분 → 10, 25',
        watchOut: '소수·분수의 비를 자연수의 비로 바꿀 때 전항·후항에 같은 수(10·100·최소공배수) 곱하기',
      },
      {
        unitId: 5,
        title: '원의 넓이',
        strand: '측정',
        keyConcepts: '원주율 = 원주 ÷ 지름, 원주 = 지름 × 원주율(cm), 원의 넓이 = 반지름 × 반지름 × 원주율(cm²)',
        coreExample: '반지름 5 cm(원주율 3.14) → 원주 31.4 cm, 넓이 25 × 3.14 = 78.5 cm²',
        watchOut: '지름이 주어졌을 때 반지름(÷2)으로 먼저 바꾸어 넓이를 구하고, 도넛은 (R²−r²)×원주율',
      },
      {
        unitId: 6,
        title: '원기둥, 원뿔, 구',
        strand: '도형',
        keyConcepts: '원기둥(밑면 원 2개, 전개도 옆면 가로 = 밑면 원주·세로 = 높이), 원뿔(꼭짓점·모선·높이), 구(어느 방향도 원)',
        coreExample: '직사각형 회전 → 원기둥 / 직각삼각형 회전 → 원뿔 / 반원 회전 → 구',
        watchOut: '원뿔에서 모선의 길이(비스듬한 선)와 높이(꼭짓점에서 밑면까지의 수직 거리)를 구분하기',
      },
    ],
  },
};

export const BUILT_SEMESTER_SUMMARY_IDS: readonly string[] = ALL_GRADE_TERM_TABS.map(t => t.id);

export function getSemesterSummaryGuide(gradeTerm: string): SemesterSummaryGuide {
  return SEMESTER_SUMMARY_GUIDES[gradeTerm] || SEMESTER_SUMMARY_GUIDES['3-2'];
}

/**
 * 학기별 9문항(3×3) 총정리 학습지 단원별 배분표 (모든 단원 최소 1문항 보장, 총합 9문항)
 */
const SEMESTER_UNIT_QUOTAS: Record<string, Record<number, number>> = {
  '1-1': { 1: 2, 2: 1, 3: 3, 4: 1, 5: 2 },
  '1-2': { 1: 1, 2: 2, 3: 1, 4: 2, 5: 1, 6: 2 },
  '2-1': { 1: 2, 2: 1, 3: 2, 4: 2, 5: 1, 6: 1 },
  '2-2': { 1: 2, 2: 2, 3: 2, 4: 1, 5: 1, 6: 1 },
  '3-1': { 1: 2, 2: 1, 3: 2, 4: 2, 5: 1, 6: 1 },
  '3-2': { 1: 2, 2: 2, 3: 1, 4: 2, 5: 1, 6: 1 },
  '4-1': { 1: 2, 2: 2, 3: 2, 4: 1, 5: 1, 6: 1 },
  '4-2': { 1: 2, 2: 1, 3: 2, 4: 2, 5: 1, 6: 1 },
  '5-1': { 1: 2, 2: 1, 3: 1, 4: 1, 5: 2, 6: 2 },
  '5-2': { 1: 2, 2: 2, 3: 1, 4: 2, 5: 1, 6: 1 },
  '6-1': { 1: 2, 2: 1, 3: 2, 4: 1, 5: 1, 6: 2 },
  '6-2': { 1: 2, 2: 2, 3: 1, 4: 1, 5: 2, 6: 1 },
};

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArr<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function problemKey(p: Problem): string {
  const q = (p.questionText || p.displayStr || '').trim();
  return `${q}||${p.num1 ?? ''}||${p.num2 ?? ''}||${p.customSvg ?? ''}||${JSON.stringify(
    p.mathVisual ?? p.numberLine ?? p.fractionVisual ?? p.compoundMath ?? p.decimalMath ?? p.conversion ?? null
  )}`;
}

/**
 * 2-2 2단원 곱셈구구는 전용 30문항 포맷이므로, 2-2 학기 총정리(3×3)용 2문항을 깔끔한 가로셈 Problem으로 생성
 */
function buildGrade2MulSummaryProblems(count: number, unitLabel: string): Problem[] {
  const dansA = shuffleArr([2, 3, 4, 5]);
  const dansB = shuffleArr([6, 7, 8, 9]);
  const used = new Set<string>();
  const out: Problem[] = [];

  for (let i = 0; i < count; i++) {
    const danPool = i % 2 === 0 ? dansA : dansB;
    let a = danPool[i % danPool.length];
    let b = randInt(3, 9);
    for (let att = 0; att < 20 && used.has(`${a}x${b}`); att++) {
      a = danPool[(i + att) % danPool.length];
      b = randInt(3, 9);
    }
    used.add(`${a}x${b}`);
    const prod = a * b;
    out.push({
      id: i + 1,
      stage: 5 as ProblemStage,
      stageName: unitLabel,
      stageSubtitle: i % 2 === 0 ? '2~5단 곱셈구구' : '6~9단 곱셈구구',
      stageColor: 'indigo',
      type: 'multiplication',
      format: 'horizontal',
      num1: a,
      num2: b,
      answer: prod,
      horizontalExpr: `${a} × ${b} =`,
      displayStr: `${a} × ${b} =`,
      answerStr: String(prod),
      acceptedAnswers: [String(prod)],
    });
  }
  return out;
}

export function getSemesterSummaryTarget(gradeTerm: string): TargetAnalysis {
  const guide = getSemesterSummaryGuide(gradeTerm);
  return {
    id: `semester_summary_${gradeTerm}`,
    unitId: 99,
    chapterNumber: 99,
    title: `[총정리] ${guide.label} 전 단원 총괄`,
    shortLabel: `${guide.label} 총정리`,
    dividendDigits: 3,
    dividendForm: 'threeDigit',
    divisorDigits: 1,
    remainder: 'any',
    borrowing: 'any',
    zeroInDividend: false,
    zeroInQuotient: false,
    description: guide.subtitle,
    example: `${guide.label} 전 ${guide.units.length}개 단원 핵심 9문항 총괄 점검`,
    prerequisiteDescription: `${guide.label} 전 단원 핵심 연산·도형·측정·자료 종합`,
    prerequisiteRule: {
      stage4Type: `semester_summary_${gradeTerm}`,
      stage4Description: `${guide.label} 전 단원 총괄`,
      subtractionBorrowing: false,
    },
  };
}

/**
 * Generates a balanced 9-problem (3×3) full-semester evaluation worksheet covering EVERY unit of `gradeTerm`.
 */
export function generateSemesterSummaryProblems(gradeTerm: string): Problem[] {
  const units = getUnitsForGrade(gradeTerm, 'cumulative');
  const quotas = SEMESTER_UNIT_QUOTAS[gradeTerm] || {};
  const seenKeys = new Set<string>();
  const collected: Problem[] = [];

  for (const unit of units) {
    const need = quotas[unit.id] ?? 1;
    if (need <= 0) continue;

    const shortClean = unit.shortName.replace(/^\d+\.\s*/, '').trim();
    const badgeLabel = `${unit.id}단원 · ${shortClean}`;

    // 2-2 2단원 곱셈구구는 전용 30문항 모듈이므로 3×3 전용 가로셈 문제로 생성
    if (gradeTerm === '2-2' && unit.id === 2) {
      const mulProbs = buildGrade2MulSummaryProblems(need, badgeLabel);
      for (const p of mulProbs) {
        seenKeys.add(problemKey(p));
        collected.push(p);
      }
      continue;
    }

    // 해당 단원의 가장 대표성 높은 [종합] 차시 선정 (3-1 3단원/3-2 3·6단원은 타 단원 혼합 총괄 대신 해당 단원 전용 종합 우선)
    const compSteps = unit.steps.filter(s => s.title.includes('[종합]'));
    let sourceSteps: TargetAnalysis[];
    if (gradeTerm === '3-1' && unit.id === 3) {
      sourceSteps = compSteps.filter(s => !s.title.includes('1, 2, 3단원'));
    } else if (gradeTerm === '3-2' && unit.id === 3) {
      sourceSteps = compSteps.filter(s => !s.title.includes('1·2·3단원'));
    } else if (gradeTerm === '3-2' && unit.id === 6) {
      sourceSteps = compSteps.filter(s => !s.title.includes('3학년 2학기 총괄'));
    } else if (compSteps.length > 0) {
      sourceSteps = [compSteps[compSteps.length - 1]];
    } else {
      sourceSteps = [unit.steps[unit.steps.length - 1]];
    }

    const unitPool: Problem[] = [];
    for (const src of sourceSteps) {
      const batch = generateCumulativeProblems(src);
      unitPool.push(...batch);
    }

    const candidates = shuffleArr(unitPool);
    let added = 0;
    for (const cand of candidates) {
      if (added >= need) break;
      const key = problemKey(cand);
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);
      collected.push({
        ...cand,
        stage: 5 as ProblemStage,
        stageName: badgeLabel,
      });
      added++;
    }
  }

  return collected.slice(0, 9).map((p, idx) => ({
    ...p,
    id: idx + 1,
  }));
}
