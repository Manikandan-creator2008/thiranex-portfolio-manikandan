import dotenv from 'dotenv';

dotenv.config();

export interface ServerConfig {
  port: number;
  nodeEnv: string;
  isProduction: boolean;
  appUrl: string;
  allowedOrigins: string[];
  mongodbUri: string;
  googleAppsScriptUrl: string;
  googleAppsScriptSecret: string;
}

function parseAllowedOrigins(raw: string | undefined, appUrl: string): string[] {
  const origins = new Set<string>();

  if (raw) {
    for (const part of raw.split(',')) {
      const trimmed = part.trim().replace(/\/+$/, '');
      if (trimmed) {
        origins.add(trimmed);
      }
    }
  }

  if (appUrl && appUrl !== 'MY_APP_URL') {
    origins.add(appUrl.trim().replace(/\/+$/, ''));
  }

  return Array.from(origins);
}

export const env: ServerConfig = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  appUrl: process.env.APP_URL || '',
  allowedOrigins: parseAllowedOrigins(process.env.ALLOWED_ORIGINS, process.env.APP_URL || ''),
  mongodbUri: (process.env.MONGODB_URI || '').trim(),
  googleAppsScriptUrl: (process.env.GOOGLE_APPS_SCRIPT_URL || '').trim(),
  googleAppsScriptSecret: (process.env.GOOGLE_APPS_SCRIPT_SECRET || '').trim(),
};
