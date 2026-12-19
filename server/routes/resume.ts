import fs from 'fs';
import path from 'path';
import { Router, type Request, type Response } from 'express';

const router = Router();
const RESUME_DIR = path.resolve(process.cwd(), 'public', 'resume');
const RESUME_FILENAME = 'Manikandan_V_Resume.pdf';

function resolveResumePath(): string | null {
  const candidate = path.resolve(RESUME_DIR, RESUME_FILENAME);
  if (!candidate.startsWith(RESUME_DIR + path.sep)) {
    return null;
  }
  return fs.existsSync(candidate) ? candidate : null;
}

router.get('/status', (_req: Request, res: Response) => {
  const filePath = resolveResumePath();
  res.json({
    ok: true,
    available: Boolean(filePath),
  });
});

router.get('/', (_req: Request, res: Response) => {
  const filePath = resolveResumePath();
  if (!filePath) {
    res.status(404).json({
      ok: false,
      error: 'Resume PDF has not been uploaded yet.',
    });
    return;
  }

  res.download(filePath, RESUME_FILENAME, (err) => {
    if (err && !res.headersSent) {
      res.status(500).json({
        ok: false,
        error: 'Failed to download resume file.',
      });
    }
  });
});

export default router;
