import { Router, type Request, type Response } from 'express';
import { env } from '../config/env.ts';
import { getDatabaseStateLabel, isDatabaseConnected } from '../config/db.ts';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    environment: env.nodeEnv,
    database: {
      configured: Boolean(env.mongodbUri),
      connected: isDatabaseConnected(),
      state: getDatabaseStateLabel(),
    },
    contactIntegration: {
      configured: Boolean(env.googleAppsScriptUrl && env.googleAppsScriptSecret),
    },
  });
});

export default router;
