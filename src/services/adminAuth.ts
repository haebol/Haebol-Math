/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Client-side helper for Cloudflare Workers `/api/admin/auth/*` endpoints.
 * - Never stores raw passcodes in client code, localStorage, or sessionStorage.
 * - Persists only the server-issued HMAC-signed Bearer token (12h TTL) in localStorage
 *   so the same browser stays signed in across refreshes, learner round-trips, and new tabs,
 *   always re-verified against `/api/admin/auth/status` and cleared immediately on lock.
 */

export const ADMIN_SESSION_STORAGE_KEY = 'hb_admin_session_v1';
const ADMIN_SESSION_TTL_MS = 1000 * 60 * 60 * 12;

export interface AdminAuthStatusResponse {
  configured: boolean;
  envManaged: boolean;
  cfManagedNotice: boolean;
  authenticated: boolean;
}

interface StoredAdminSession {
  token: string;
  expiresAt: number;
}

function extractTokenExpiry(token: string): number {
  const fallback = Date.now() + ADMIN_SESSION_TTL_MS;
  try {
    const dotIdx = token.indexOf('.');
    if (dotIdx <= 0) return fallback;
    const normalized = token.slice(0, dotIdx).replace(/-/g, '+').replace(/_/g, '/');
    const padLen = (4 - (normalized.length % 4)) % 4;
    const json = atob(normalized + '='.repeat(padLen));
    const parsed = JSON.parse(json) as { exp?: unknown };
    if (typeof parsed.exp === 'number' && Number.isFinite(parsed.exp) && parsed.exp > Date.now()) {
      return Math.min(parsed.exp, fallback);
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function getStoredAdminToken(): string | null {
  try {
    const raw = localStorage.getItem(ADMIN_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredAdminSession>;
    if (
      typeof parsed.token !== 'string' ||
      parsed.token.length === 0 ||
      typeof parsed.expiresAt !== 'number' ||
      !Number.isFinite(parsed.expiresAt)
    ) {
      localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
      return null;
    }
    if (Date.now() >= parsed.expiresAt) {
      localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
      return null;
    }
    return parsed.token;
  } catch {
    try {
      localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    return null;
  }
}

export function hasStoredAdminToken(): boolean {
  return Boolean(getStoredAdminToken());
}

export function saveStoredAdminToken(token: string): void {
  try {
    const payload: StoredAdminSession = {
      token,
      expiresAt: extractTokenExpiry(token),
    };
    localStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage errors
  }
}

export function clearStoredAdminToken(): void {
  try {
    localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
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
