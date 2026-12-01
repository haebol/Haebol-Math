/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Client-side helper for Cloudflare Pages Functions admin verification.
 * - Never stores passcodes or unlock flags in localStorage or sessionStorage.
 * - Sends passcode solely to POST /api/admin-verify (functions/api/admin-verify.ts).
 */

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

export async function verifyAdminPasscode(
  passcode: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const res = await fetch('/api/admin-verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ passcode }),
    cache: 'no-store',
  });

  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    error?: string;
  };

  if (res.ok && data.ok === true) {
    return { ok: true };
  }

  return {
    ok: false,
    error: data.error || '비밀번호가 일치하지 않습니다.',
  };
}
