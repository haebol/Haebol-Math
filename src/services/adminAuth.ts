/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Client-side helper for Cloudflare Workers `/api/admin/auth/*` endpoints.
 * - Never stores passcodes or Bearer tokens in localStorage or sessionStorage.
 * - Callers hold the signed Bearer token exclusively in React memory (useState).
 */

export interface AdminAuthStatusResponse {
  configured: boolean;
  envManaged: boolean;
  cfManagedNotice: boolean;
  authenticated: boolean;
}

export function purgeLegacyLocalAdminSecrets(): void {
  try {
    localStorage.removeItem('hb_creator_pin_v1');
  } catch {
    // ignore storage errors
  }
  try {
    sessionStorage.removeItem('hb_creator_unlocked_v1');
  } catch {
    // ignore storage errors
  }
}

export async function fetchAdminAuthStatus(
  token: string | null
): Promise<AdminAuthStatusResponse> {
  const headers: Record<string, string> = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch('/api/admin/auth/status', {
    method: 'GET',
    headers,
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('관리자 인증 상태를 확인하지 못했습니다.');
  }

  return (await res.json()) as AdminAuthStatusResponse;
}

export async function loginAdminPasscode(
  passcode: string
): Promise<{ ok: true; token: string } | { ok: false; error: string; code?: string }> {
  const res = await fetch('/api/admin/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ passcode }),
    cache: 'no-store',
  });

  const data = (await res.json().catch(() => ({}))) as {
    token?: string;
    error?: string;
    code?: string;
  };

  if (res.ok && typeof data.token === 'string' && data.token.length > 0) {
    return { ok: true, token: data.token };
  }

  return {
    ok: false,
    error: data.error || '비밀번호가 올바르지 않습니다.',
    code: data.code,
  };
}

export async function logoutAdminSession(token: string | null): Promise<void> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  try {
    await fetch('/api/admin/auth/logout', {
      method: 'POST',
      headers,
      cache: 'no-store',
    });
  } catch {
    // ignore network errors on logout
  }
}
