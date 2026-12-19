import { Router, type Request, type Response, type NextFunction } from 'express';
import { isDatabaseConnected } from '../config/db.ts';
import { ProjectModel } from '../models/Project.ts';
import { SEED_PROJECTS } from '../data/seedProjects.ts';
import { HttpError } from '../middleware/errorHandler.ts';

const router = Router();
const SLUG_PATTERN = /^[a-z0-9-]+$/;

router.get('/', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    if (isDatabaseConnected()) {
      const dbProjects = await ProjectModel.find({ featured: true })
        .sort({ order: 1, createdAt: 1 })
        .select('-_id slug title subtitle shortDescription fullDescription status categories plannedFeatures order featured')
        .lean();

      if (dbProjects.length > 0) {
        res.json({
          ok: true,
          source: 'mongodb',
          projects: dbProjects,
        });
        return;
      }
    }

    res.json({
      ok: true,
      source: 'local',
      projects: SEED_PROJECTS,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:slug', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const rawSlug = typeof req.params.slug === 'string' ? req.params.slug.trim().toLowerCase() : '';
    if (!rawSlug || rawSlug.length > 80 || !SLUG_PATTERN.test(rawSlug)) {
      throw new HttpError(400, 'Invalid project identifier.');
    }

    if (isDatabaseConnected()) {
      const project = await ProjectModel.findOne({ slug: rawSlug })
        .select('-_id slug title subtitle shortDescription fullDescription status categories plannedFeatures order featured')
        .lean();

      if (project) {
        res.json({ ok: true, source: 'mongodb', project });
        return;
      }
    }

    const fallback = SEED_PROJECTS.find((item) => item.slug === rawSlug);
    if (!fallback) {
      throw new HttpError(404, 'Project not found.');
    }

    res.json({ ok: true, source: 'local', project: fallback });
  } catch (error) {
    next(error);
  }
});

export default router;
