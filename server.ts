import path from 'path';
import fs from 'fs';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './server/config/env.ts';
import { connectDatabase } from './server/config/db.ts';
import projectsRouter from './server/routes/projects.ts';
import contactRouter from './server/routes/contact.ts';
import resumeRouter from './server/routes/resume.ts';
import healthRouter from './server/routes/health.ts';
import { errorHandler, notFoundHandler } from './server/middleware/errorHandler.ts';

async function bootstrap() {
  const app = express();

  app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: false,
      frameguard: false,
      crossOriginEmbedderPolicy: false,
      crossOriginResourcePolicy: { policy: 'same-origin' },
    })
  );

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) {
          callback(null, true);
          return;
        }
        const normalized = origin.replace(/\/+$/, '');
        if (!env.isProduction) {
          callback(null, true);
          return;
        }
        if (env.allowedOrigins.includes(normalized)) {
          callback(null, true);
          return;
        }
        callback(null, false);
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
    })
  );

  app.use(express.json({ limit: '64kb' }));
  app.use(express.urlencoded({ extended: false, limit: '64kb' }));

  // REST API routes
  app.use('/api/health', healthRouter);
  app.use('/api/projects', projectsRouter);
  app.use('/api/contact', contactRouter);
  app.use('/api/resume', resumeRouter);
  app.use('/api', notFoundHandler);

  if (env.isProduction) {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.use(errorHandler);

  app.listen(env.port, '0.0.0.0', () => {
    console.info(`[Server] Listening on http://0.0.0.0:${env.port} (${env.nodeEnv})`);
  });

  // Attempt MongoDB connection without blocking server startup
  void connectDatabase();
}

bootstrap().catch((error) => {
  console.error('[Server] Fatal startup error:', error);
  process.exit(1);
});
