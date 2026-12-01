import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import crypto from 'node:crypto';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig, type Plugin } from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

/**
 * Dev-only mirror of Cloudflare Pages Function `functions/api/admin-verify.ts`.
 * Not included in production static builds; Cloudflare Pages serves `functions/api/admin-verify.ts` directly.
 */
function devAdminVerifyMirrorPlugin(): Plugin {
  return {
    name: 'dev-admin-verify-mirror',
    configureServer(server) {
      server.middlewares.use('/api/admin-verify', (req, res, next) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
          return;
        }

        const expected =
          typeof process.env.ADMIN_PASSCODE === 'string'
            ? process.env.ADMIN_PASSCODE.trim()
            : '';

        if (!expected) {
          res.statusCode = 503;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(
            JSON.stringify({
              ok: false,
              error: 'Cloudflare 환경 변수(ADMIN_PASSCODE)가 설정되지 않았습니다.',
            })
          );
          return;
        }

        let rawBody = '';
        req.on('data', chunk => {
          rawBody += String(chunk);
          if (rawBody.length > 4096) {
            req.destroy();
          }
        });
        req.on('end', () => {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          let parsed: Record<string, unknown>;
          try {
            parsed = JSON.parse(rawBody) as Record<string, unknown>;
          } catch {
            res.statusCode = 400;
            res.end(JSON.stringify({ ok: false, error: '잘못된 요청 형식입니다.' }));
            return;
          }
          const submitted = typeof parsed?.passcode === 'string' ? parsed.passcode.trim() : '';
          if (!submitted || submitted.length > 128) {
            res.statusCode = 400;
            res.end(JSON.stringify({ ok: false, error: '비밀번호를 입력해 주세요.' }));
            return;
          }
          const a = crypto.createHash('sha256').update(submitted).digest();
          const b = crypto.createHash('sha256').update(expected).digest();
          if (!crypto.timingSafeEqual(a, b)) {
            res.statusCode = 401;
            res.end(JSON.stringify({ ok: false, error: '비밀번호가 일치하지 않습니다.' }));
            return;
          }
          res.statusCode = 200;
          res.end(JSON.stringify({ ok: true }));
        });
        req.on('error', () => next());
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), devAdminVerifyMirrorPlugin()],
    resolve: {
      alias: {
        '@': rootDir,
      },
    },
    server: {
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
