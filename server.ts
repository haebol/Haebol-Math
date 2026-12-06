/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';
import { handleCfAdminAuthRequest } from './shared/cfAdminAuth.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const distDir = path.resolve(__dirname, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');
const isDev = process.env.NODE_ENV === 'development';
const useProductionStatic =
  process.env.NODE_ENV === 'production' ||
  (!isDev && fs.existsSync(indexHtmlPath));

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));

app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({ ok: true });
});

/**
 * Local dev & preview adapter delegating `/api/admin/auth/*` directly to the
 * shared Cloudflare Worker handler so dev and production behave identically.
 */
app.use('/api/admin/auth', async (req: Request, res: Response) => {
  try {
    const host = req.headers.host || `localhost:${PORT}`;
    const fullUrl = new URL(req.originalUrl, `http://${host}`);

    const headers = new Headers();
    if (typeof req.headers.authorization === 'string') {
      headers.set('Authorization', req.headers.authorization);
    }
    if (typeof req.headers['content-type'] === 'string') {
      headers.set('Content-Type', req.headers['content-type']);
    }
    if (typeof req.headers['cf-connecting-ip'] === 'string') {
      headers.set('CF-Connecting-IP', req.headers['cf-connecting-ip']);
    }
    const forwarded =
      typeof req.headers['x-forwarded-for'] === 'string'
        ? req.headers['x-forwarded-for']
        : req.ip || req.socket.remoteAddress || 'unknown';
    headers.set('X-Forwarded-For', forwarded);

    const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
    const webRequest = new globalThis.Request(fullUrl.toString(), {
      method: req.method,
      headers,
      body: hasBody ? JSON.stringify(req.body ?? {}) : undefined,
    });

    const webResponse = await handleCfAdminAuthRequest(webRequest, {
      ADMIN_PASSCODE: process.env.ADMIN_PASSCODE,
      ADMIN_SESSION_SECRET: process.env.ADMIN_SESSION_SECRET,
    });

    res.status(webResponse.status);
    webResponse.headers.forEach((value, key) => {
      res.setHeader(key, value);
    });
    const text = await webResponse.text();
    res.send(text);
  } catch (err) {
    console.error('[haebol-math] Admin auth handler error:', err);
    res.status(500).json({ error: '서버 인증 처리 중 오류가 발생했습니다.' });
  }
});

async function startServer(): Promise<void> {
  if (!useProductionStatic) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.use((req: Request, res: Response, next) => {
      if ((req.method !== 'GET' && req.method !== 'HEAD') || req.path.startsWith('/api/')) {
        next();
        return;
      }
      if (fs.existsSync(indexHtmlPath)) {
        res.sendFile(indexHtmlPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[haebol-math] Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[haebol-math] Failed to start server:', err);
  process.exit(1);
});
