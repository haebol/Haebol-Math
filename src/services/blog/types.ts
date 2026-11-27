/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BlogPostPayload {
  title: string;
  body: string;
  hashtags: string;
}

export interface UnitPedagogyGuide {
  /** 이 단원의 핵심 학습 흐름을 담은 한 줄 요약 */
  summary: string;
  /** 이 단원 목표를 위해 A4 한 장 안에 연결되는 선수학습·누적복습 설명 */
  prereqChain: string;
  /** 누적연산 버전의 단원 맞춤 설명 */
  cumulativeFeatureNote: string;
  /** 반복연산 버전의 단원 맞춤 설명 */
  drillFeatureNote: string;
  /** 단원 학습 단계 흐름 한 줄 요약 (A → B → C 형태) */
  flowSummary: string;
  /** 현장에서 아이들이 가장 자주 막히는 지점 (2~3개) */
  hardSpots: string[];
  /** 가정·교실에서 바로 쓰는 발문 팁 */
  questioningTips: string[];
  /** 기초학력 지도 현장 팁 */
  coachingTips: string[];
  /** 단원 맞춤 해시태그 키워드 */
  tags: string[];
}
