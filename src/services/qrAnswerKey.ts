/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import QRCode from 'qrcode';
import { Problem } from '../types/math';
import { findUnitMetaByTargetId, getUnitsForGrade } from './unitCatalog';

/**
 * 정답 확인 QR코드 지원 대상: 3학년 2학기(3-2) 전체 단원·전 차시 (누적연산·반복연산·특화·종합 모두 포함)
 */
export function isAnswerQrPilotWorksheet(
  targetId: string,
  _worksheetMode?: 'cumulative' | 'drill'
): boolean {
  const meta = findUnitMetaByTargetId(targetId);
  return meta?.gradeTerm === '3-2';
}

export interface DecodedQrAnswerKey {
  stepId: string;
  gradeTerm: string;
  unitName: string;
  stepTitle: string;
  chapterNumber?: number;
  answers: Array<{ num: number; answerStr: string }>;
}

const PUBLIC_HAEBOL_MATH_ORIGIN = 'https://math.haebol.com';

/**
 * 100% 무손실 자주 쓰이는 수학 답안 압축 토큰 테이블 (긴 문구를 2글자 ASCII로 치환)
 * - ':'를 이스케이프 접두어로 사용 (원본에 ':', ';', '_'가 있어도 '::', ':;', ':_'로 완벽 복원)
 * - 주의: 긴 구문이 짧은 구문보다 앞에 위치해야 함
 */
const COMPACT_TOKENS: ReadonlyArray<readonly [string, string]> = [
  ['셀 수 없이 많다', ':f'],
  ['원의 중심', ':o'],
  ['킬로그램', ':K'],
  [' 나머지 ', ':r'],
  ['나머지 ', ':R'],
  [' kg ', ':k'],
  [' mL', ':m'],
  [' cm', ':c'],
  [' mm', ':n'],
  [' L ', ':l'],
  [' g', ':g'],
  [' t', ':t'],
  ['진분수', ':p'],
  ['가분수', ':i'],
  ['대분수', ':x'],
  ['자연수', ':z'],
  ['반지름', ':a'],
  ['지름', ':d'],
  ['같다', ':e'],
  ['그램', ':G'],
  ['과 ', ':w'],
  ['와 ', ':W'],
  ['개', ':u'],
  ['명', ':h'],
  ['칸', ':b'],
  ['원', ':v'],
  ['시 ', ':s'],
  ['분', ':q'],
];

function compressAnswerText(text: string): string {
  // 1) Escape reserved characters first so decoding is 100% lossless
  let out = text.replace(/:/g, '::').replace(/;/g, ':;').replace(/_/g, ':_');
  // 2) Replace frequent math phrases with 2-char ASCII tokens
  for (const [phrase, token] of COMPACT_TOKENS) {
    if (out.includes(phrase)) {
      out = out.split(phrase).join(token);
    }
  }
  // 3) Replace remaining spaces with '_' (avoids %20 bloat in URL)
  out = out.replace(/ /g, '_');
  return out;
}

function decompressAnswerText(compressed: string): string {
  const tokenMap = new Map<string, string>();
  for (const [phrase, token] of COMPACT_TOKENS) {
    tokenMap.set(token[1], phrase);
  }

  let out = '';
  for (let i = 0; i < compressed.length; i++) {
    const ch = compressed[i];
    if (ch === ':' && i + 1 < compressed.length) {
      const next = compressed[i + 1];
      i++;
      if (next === ':' || next === ';' || next === '_') {
        out += next;
      } else {
        out += tokenMap.get(next) ?? `:${next}`;
      }
    } else if (ch === '_') {
      out += ' ';
    } else {
      out += ch;
    }
  }
  return out;
}

/**
 * 3-2 차시 ID를 2글자 짧은 코드(단원번호 1~6 + 차시인덱스 base36)로 압축
 * (예: threedigit_quotient_twodigit_with_rem -> 2e, 37자 -> 2자)
 */
function encodeGrade32StepShortCode(stepId: string): string | null {
  const units = getUnitsForGrade('3-2');
  for (const unit of units) {
    const idx = unit.steps.findIndex(s => s.id === stepId);
    if (idx >= 0 && idx < 36) {
      return `${unit.id}${idx.toString(36)}`;
    }
  }
  return null;
}

function decodeGrade32StepShortCode(code: string): string | null {
  if (code.length !== 2) return null;
  const unitId = parseInt(code[0], 10);
  const stepIdx = parseInt(code[1], 36);
  if (Number.isNaN(unitId) || Number.isNaN(stepIdx)) return null;
  const units = getUnitsForGrade('3-2');
  const unit = units.find(u => u.id === unitId);
  return unit?.steps[stepIdx]?.id || null;
}

function utf8ToBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToUtf8(b64url: string): string {
  const normalized = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  const binary = atob(normalized + '='.repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

/**
 * 서버·DB 없이 현재 학습지의 모든 문항 정답을 초소형 URL 파라미터(?ak=...)로 인코딩
 * - 인쇄된 종이를 스마트폰으로 스캔해도 항상 열리도록 공개 도메인(https://math.haebol.com) 고정
 * - v2 압축 포맷: 2글자 차시코드 + 수학 어휘 토큰화로 9.5~10mm 인쇄 QR에서도 모듈 수를 29~37 이하로 억제
 *   - 순수 URL-safe ASCII만 남으면: ?ak=a.<stepCode>.<compressed>
 *   - 한글(그림그래프 항목명 등)이 남으면: ?ak=b.<stepCode>.<base64url(compressed)>
 */
export function buildAnswerQrUrl(stepId: string, problems: Problem[]): string {
  const cleanAnswers = problems.map(p => String(p.answerStr ?? '').trim());
  const shortCode = encodeGrade32StepShortCode(stepId) || stepId;
  const compressedJoined = cleanAnswers.map(compressAnswerText).join(';');

  // RFC 3986 query-safe characters that never need %XX encoding (excluding '&', '#', '%', '+', space)
  const isUrlSafeRaw = /^[A-Za-z0-9._~:/,;()\-<>=*!]+$/.test(compressedJoined);
  if (isUrlSafeRaw) {
    return `${PUBLIC_HAEBOL_MATH_ORIGIN}/?ak=a.${shortCode}.${compressedJoined}`;
  }

  const encoded = utf8ToBase64Url(compressedJoined);
  return `${PUBLIC_HAEBOL_MATH_ORIGIN}/?ak=b.${shortCode}.${encoded}`;
}

/**
 * 화면 내 QR 클릭 시 페이지 이동(iframe 오류) 없이 즉시 정답 확인 화면 데이터를 생성
 */
export function buildDecodedQrAnswerKey(
  stepId: string,
  problems: Problem[]
): DecodedQrAnswerKey {
  const meta = findUnitMetaByTargetId(stepId);
  const matchedStep = meta?.unit.steps.find(s => s.id === stepId);
  return {
    stepId,
    gradeTerm: meta?.gradeTerm || '3-2',
    unitName: meta?.unit.shortName || '3-2 연산',
    stepTitle: matchedStep?.title || '정답 확인',
    chapterNumber: matchedStep?.chapterNumber,
    answers: problems.map(p => ({
      num: p.id,
      answerStr: String(p.answerStr ?? '').trim(),
    })),
  };
}

export interface QrSvgData {
  viewBoxSize: number;
  path: string;
}

/**
 * 동기식 crisp SVG 경로 생성 (인쇄 스테이징·PDF 캡처 시 비동기 지연 없음)
 * - URL 길이가 길어질 경우 오류복원 수준을 L로 낮춰 작은 인쇄 크기(10mm)에서도 모듈 선명도 유지
 */
export function buildQrSvgData(url: string): QrSvgData {
  const errorCorrectionLevel = url.length > 85 ? 'L' : 'M';
  const qr = QRCode.create(url, { errorCorrectionLevel });
  const size = qr.modules.size;
  const quiet = 2;
  const parts: string[] = [];
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (qr.modules.get(row, col)) {
        parts.push(`M${col + quiet},${row + quiet}h1v1h-1z`);
      }
    }
  }
  return {
    viewBoxSize: size + quiet * 2,
    path: parts.join(''),
  };
}

function buildResultFromStepAndAnswers(
  stepId: string,
  decodedList: string[]
): DecodedQrAnswerKey | null {
  if (!stepId || decodedList.length === 0 || decodedList.length > 30) return null;
  const meta = findUnitMetaByTargetId(stepId);
  const matchedStep = meta?.unit.steps.find(s => s.id === stepId);
  return {
    stepId,
    gradeTerm: meta?.gradeTerm || '3-2',
    unitName: meta?.unit.shortName || '3-2 연산',
    stepTitle: matchedStep?.title || '정답 확인',
    chapterNumber: matchedStep?.chapterNumber,
    answers: decodedList.map((answerStr, idx) => ({
      num: idx + 1,
      answerStr,
    })),
  };
}

/**
 * URL 쿼리(?ak=...)에서 정답 데이터 복원
 * - v2 포맷(?ak=a.<step>.<raw>, ?ak=b.<step>.<b64>) 및 기존 v1 포맷(?ak=<stepId>~..., ?ak=<stepId>!...) 모두 호환
 */
export function parseAnswerQrFromSearch(search: string): DecodedQrAnswerKey | null {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('ak');
    if (!raw) return null;

    // v2 compact format: a.<stepCode>.<compressed> or b.<stepCode>.<b64url>
    if (raw.startsWith('a.') || raw.startsWith('b.')) {
      const mode = raw[0];
      const secondDot = raw.indexOf('.', 2);
      if (secondDot <= 2) return null;
      const stepToken = raw.slice(2, secondDot).trim();
      const payload = raw.slice(secondDot + 1);
      if (!stepToken || !payload) return null;

      const stepId = decodeGrade32StepShortCode(stepToken) || stepToken;
      const compressedJoined = mode === 'b' ? base64UrlToUtf8(payload) : payload;
      const decodedList = compressedJoined.split(';').map(decompressAnswerText);
      return buildResultFromStepAndAnswers(stepId, decodedList);
    }

    // Legacy v1 format compatibility: <stepId>~... or <stepId>!...
    const bangIdx = raw.indexOf('!');
    const tildeIdx = raw.indexOf('~');
    const useBase64 = bangIdx > 0 && (tildeIdx < 0 || bangIdx < tildeIdx);
    const sepIdx = useBase64 ? bangIdx : tildeIdx;
    if (sepIdx <= 0) return null;

    const stepId = raw.slice(0, sepIdx).trim();
    const ansPart = raw.slice(sepIdx + 1);
    if (!stepId || !ansPart) return null;

    const decodedList = useBase64
      ? base64UrlToUtf8(ansPart).split('\n')
      : ansPart.split(',').map(item => decodeURIComponent(item));

    return buildResultFromStepAndAnswers(stepId, decodedList);
  } catch {
    return null;
  }
}
