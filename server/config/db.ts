import mongoose from 'mongoose';
import { env } from './env.ts';

let connectionAttempted = false;

export function isDatabaseConfigured(): boolean {
  return env.mongodbUri.length > 0;
}

export function isDatabaseConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

export function getDatabaseStateLabel(): 'connected' | 'connecting' | 'disconnected' | 'unconfigured' {
  if (!isDatabaseConfigured()) {
    return 'unconfigured';
  }
  switch (mongoose.connection.readyState) {
    case 1:
      return 'connected';
    case 2:
      return 'connecting';
    default:
      return 'disconnected';
  }
}

export async function connectDatabase(): Promise<boolean> {
  if (!isDatabaseConfigured()) {
    console.info('[Database] MONGODB_URI is not set. Serving verified local project definitions until MongoDB is configured.');
    return false;
  }

  if (isDatabaseConnected()) {
    return true;
  }

  if (connectionAttempted) {
    return false;
  }

  connectionAttempted = true;

  try {
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 5000,
      maxPoolSize: 10,
    });
    console.info('[Database] Connected to MongoDB successfully.');
    return true;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown connection error';
    console.error(`[Database] MongoDB connection failed: ${message}`);
    console.info('[Database] Continuing with verified local project definitions.');
    return false;
  }
}

mongoose.connection.on('error', (err) => {
  console.error('[Database] Runtime MongoDB error:', err.message);
});

mongoose.connection.on('disconnected', () => {
  if (isDatabaseConfigured()) {
    console.warn('[Database] MongoDB disconnected.');
  }
});
