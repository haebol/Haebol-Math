/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Cloudflare Pages Function: POST /api/admin-verify
 *
 * Verifies the submitted admin passcode strictly against the server-side
 * `ADMIN_PASSCODE` environment variable configured in the Cloudflare Pages
 * dashboard (Settings -> Environment variables).
 *
 * - No hardcoded fallback passcode (no '0000', '1234', etc.).
 * - Constant-time SHA-256 digest comparison via Web Crypto API.
 */

interface CloudflareEnv {
  ADMIN_PASSCODE?: string;
}

interface PagesFunctionContext {
  request: Request;
  env: CloudflareEnv;
}

const JSON_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

async function sha256Bytes(value: string): Promise<Uint8Array> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return new Uint8Array(digest);
}

async function constantTimeEqual(a: string, b: string): Promise<boolean> {
  const [hashA, hashB] = await Promise.all([sha256Bytes(a), sha256Bytes(b)]);
  if (hashA.length !== hashB.length) return false;
  let diff = 0;
  for (let i = 0; i < hashA.length; i += 1) {
    diff |= hashA[i] ^ hashB[i];
  }
  return diff === 0;
}

export async function onRequestPost(context: PagesFunctionContext): Promise<Response> {
  const expected =
    typeof context.env?.ADMIN_PASSCODE === 'string' ? context.env.ADMIN_PASSCODE.trim() : '';

  if (!expected) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'Cloudflare 환경 변수(ADMIN_PASSCODE)가 설정되지 않았습니다.',
      }),
      { status: 503, headers: JSON_HEADERS }
    );
  }

  let body: unknown;
  try {
    body = await context.request.json();
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: '잘못된 요청 형식입니다.' }),
      { status: 400, headers: JSON_HEADERS }
    );
  }

  const rawPasscode =
    body && typeof body === 'object' ? (body as Record<string, unknown>).passcode : undefined;

  if (typeof rawPasscode !== 'string') {
    return new Response(
      JSON.stringify({ ok: false, error: '비밀번호를 입력해 주세요.' }),
      { status: 400, headers: JSON_HEADERS }
    );
  }

  const submitted = rawPasscode.trim();
  if (!submitted || submitted.length > 128) {
    return new Response(
      JSON.stringify({ ok: false, error: '비밀번호를 입력해 주세요.' }),
      { status: 400, headers: JSON_HEADERS }
    );
  }

  const matched = await constantTimeEqual(submitted, expected);
  if (!matched) {
    return new Response(
      JSON.stringify({ ok: false, error: '비밀번호가 일치하지 않습니다.' }),
      { status: 401, headers: JSON_HEADERS }
    );
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: JSON_HEADERS,
  });
}
