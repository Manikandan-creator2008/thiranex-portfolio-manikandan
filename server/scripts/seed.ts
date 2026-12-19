import mongoose from 'mongoose';
import { env } from '../config/env.ts';
import { ProjectModel } from '../models/Project.ts';
import { SEED_PROJECTS } from '../data/seedProjects.ts';

async function runSeed() {
  if (!env.mongodbUri) {
    console.error('[Seed] MONGODB_URI is missing. Add it to your .env file before running npm run seed.');
    process.exit(1);
  }

  try {
    await mongoose.connect(env.mongodbUri, { serverSelectionTimeoutMS: 8000 });
    console.info('[Seed] Connected to MongoDB.');

    for (const project of SEED_PROJECTS) {
      await ProjectModel.findOneAndUpdate(
        { slug: project.slug },
        { $set: project },
        { upsert: true, new: true, runValidators: true }
      );
      console.info(`[Seed] Upserted project: ${project.title}`);
    }

    console.info('[Seed] Finished seeding portfolio projects.');
  } catch (error) {
    console.error('[Seed] Error seeding database:', error instanceof Error ? error.message : error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

runSeed();
