export interface CfAdminAuthEnv {
  ADMIN_PASSCODE?: string;
  ADMIN_SESSION_SECRET?: string;
}

interface AdminTokenPayload {
  role: 'admin';
  jti: string;
  iat: number;
  exp: number;
  epoch: string;
}

const TOKEN_TTL_MS = 1000 * 60 * 60 * 12;
const LOGIN_WINDOW_MS = 1000 * 60 * 5;
const MAX_LOGIN_FAILURES = 8;

const encoder = new TextEncoder();
const decoder = new TextDecoder();
const loginFailuresByIp = new Map<string, { count: number; resetAt: number }>();

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(input: string): Uint8Array {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  const binary = atob(normalized + '='.repeat(padLen));
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

function toHex(bytes: Uint8Array): string {
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function sha256Bytes(value: string): Promise<Uint8Array> {
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(value));
  return new Uint8Array(digest);
}

async function getAuthEpoch(envPasscode: string): Promise<string> {
  const bytes = await sha256Bytes(`cf-env:${envPasscode}`);
  return toHex(bytes).slice(0, 16);
}

async function getHmacKey(env: CfAdminAuthEnv, envPasscode: string): Promise<CryptoKey> {
  const explicitSecret = env.ADMIN_SESSION_SECRET?.trim() ?? '';
  const keyMaterial =
    explicitSecret.length >= 16
      ? await sha256Bytes(`cf-secret:${explicitSecret}`)
      : await sha256Bytes(`haebol-cf-session-v1:${envPasscode}`);
  const rawBuffer = new Uint8Array(keyMaterial).buffer;

  return crypto.subtle.importKey(
    'raw',
    rawBuffer,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

async function issueToken(env: CfAdminAuthEnv, envPasscode: string): Promise<string> {
  const now = Date.now();
  const payload: AdminTokenPayload = {
    role: 'admin',
    jti: crypto.randomUUID(),
    iat: now,
    exp: now + TOKEN_TTL_MS,
    epoch: await getAuthEpoch(envPasscode),
  };
  const encodedPayload = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await getHmacKey(env, envPasscode);
  const sigBuf = await crypto.subtle.sign('HMAC', key, encoder.encode(encodedPayload));
  const encodedSig = toBase64Url(new Uint8Array(sigBuf));
  return `${encodedPayload}.${encodedSig}`;
}

async function verifyBearerToken(
  request: Request,
  env: CfAdminAuthEnv,
  envPasscode: string
): Promise<AdminTokenPayload | null> {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;

  const encodedPayload = token.slice(0, dotIdx);
  const encodedSig = token.slice(dotIdx + 1);

  try {
    const key = await getHmacKey(env, envPasscode);
    const sigBytes = new Uint8Array(fromBase64Url(encodedSig));
    const ok = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes.buffer,
      encoder.encode(encodedPayload)
    );
    if (!ok) return null;

    const parsed = JSON.parse(
      decoder.decode(fromBase64Url(encodedPayload))
    ) as Partial<AdminTokenPayload>;
    if (
      parsed.role !== 'admin' ||
      typeof parsed.jti !== 'string' ||
      typeof parsed.exp !== 'number' ||
      typeof parsed.epoch !== 'string'
    ) {
      return null;
    }
    if (Date.now() > parsed.exp) return null;
    const expectedEpoch = await getAuthEpoch(envPasscode);
    if (parsed.epoch !== expectedEpoch) return null;
    return parsed as AdminTokenPayload;
  } catch {
    return null;
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = loginFailuresByIp.get(ip);
  if (!entry) return false;
  if (now > entry.resetAt) {
    loginFailuresByIp.delete(ip);
    return false;
  }
  return entry.count >= MAX_LOGIN_FAILURES;
}

function recordLoginFailure(ip: string): void {
  const now = Date.now();
  const entry = loginFailuresByIp.get(ip);
  if (!entry || now > entry.resetAt) {
    loginFailuresByIp.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export async function handleCfAdminAuthRequest(
  request: Request,
  env: CfAdminAuthEnv,
  routeAction?: string
): Promise<Response> {
  const pathname = new URL(request.url).pathname;
  const action =
    routeAction ??
    pathname.replace(/^\/api\/admin\/auth\/?/, '').split('/').filter(Boolean)[0] ??
    '';
  const envPasscode = env.ADMIN_PASSCODE?.trim() ?? '';

  if (request.method === 'GET' && action === 'status') {
    const configured = Boolean(envPasscode);
    const authenticated = configured
      ? Boolean(await verifyBearerToken(request, env, envPasscode))
      : false;

    return jsonResponse({
      configured,
      envManaged: configured,
      cfManagedNotice: !configured,
      authenticated,
    });
  }

  if (request.method === 'POST') {
    if (action === 'logout') {
      return jsonResponse({ ok: true });
    }

    if (action === 'claim' || action === 'change-password') {
      return jsonResponse(
        {
          error:
            'Cloudflare 설정 → 변수 및 비밀의 ADMIN_PASSCODE 변수로 비밀번호를 관리해 주세요.',
          code: 'CF_ENV_REQUIRED',
        },
        409
      );
    }

    if (action === 'login') {
      if (!envPasscode) {
        return jsonResponse(
          {
            error:
              'Cloudflare 설정 → 변수 및 비밀에서 ADMIN_PASSCODE 변수를 먼저 추가해 주세요.',
            code: 'CF_ENV_MISSING',
          },
          409
        );
      }

      const clientIp =
        request.headers.get('CF-Connecting-IP') ||
        request.headers.get('X-Forwarded-For') ||
        'unknown';

      if (isRateLimited(clientIp)) {
        return jsonResponse(
          { error: '비밀번호 입력 시도가 너무 많습니다. 5분 후 다시 시도해 주세요.' },
          429
        );
      }

      let body: { passcode?: unknown } = {};
      try {
        body = (await request.json()) as { passcode?: unknown };
      } catch {
        return jsonResponse({ error: '잘못된 요청 형식입니다.' }, 400);
      }

      const submitted = typeof body.passcode === 'string' ? body.passcode.trim() : '';
      if (!submitted || submitted.length > 64) {
        recordLoginFailure(clientIp);
        await new Promise((r) => setTimeout(r, 150));
        return jsonResponse({ error: '비밀번호가 올바르지 않습니다.' }, 401);
      }

      const [submittedDigest, expectedDigest] = await Promise.all([
        sha256Bytes(submitted),
        sha256Bytes(envPasscode),
      ]);

      if (!constantTimeEqual(submittedDigest, expectedDigest)) {
        recordLoginFailure(clientIp);
        await new Promise((r) => setTimeout(r, 150));
        return jsonResponse({ error: '비밀번호가 올바르지 않습니다.' }, 401);
      }

      loginFailuresByIp.delete(clientIp);
      const token = await issueToken(env, envPasscode);
      return jsonResponse({ token, envManaged: true });
    }
  }

  return jsonResponse({ error: 'Not found' }, 404);
}
