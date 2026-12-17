import 'dotenv/config';
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createApiRouter } from './server/app.ts';

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const IS_PROD = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  // Mount simulator & admin API routes
  app.use('/api', createApiRouter());

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', async (_req, res) => {
      const indexHtml = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');
      res.setHeader('Content-Type', 'text/html; charset=utf-8').send(indexHtml);
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`[ZIBANO] Server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[ZIBANO] Failed to start server:', err);
  process.exit(1);
});
