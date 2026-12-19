import { Router, type Request, type Response, type NextFunction } from 'express';
import { env } from '../config/env.ts';
import { HttpError } from '../middleware/errorHandler.ts';

const router = Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_SCRIPT_HOSTS = new Set(['script.google.com', 'script.googleusercontent.com']);
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const requestLog = new Map<string, number[]>();

function getClientKey(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(clientKey) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(clientKey, timestamps);
    return true;
  }

  timestamps.push(now);
  requestLog.set(clientKey, timestamps);

  if (requestLog.size > 500) {
    for (const [key, list] of requestLog.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) {
        requestLog.delete(key);
      } else {
        requestLog.set(key, fresh);
      }
    }
  }

  return false;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  // Remove non-printable ASCII control characters except newlines and tabs
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function neutralizeSpreadsheetFormula(value: string): string {
  if (/^[=+\-@\t\r]/.test(value)) {
    return `'${value}`;
  }
  return value;
}

function validateAppsScriptUrl(rawUrl: string): URL {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new HttpError(500, 'Contact service URL configuration is invalid.');
  }

  if (parsed.protocol !== 'https:' || !ALLOWED_SCRIPT_HOSTS.has(parsed.hostname)) {
    throw new HttpError(500, 'Contact service endpoint host is not permitted.');
  }

  return parsed;
}

router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      throw new HttpError(400, 'Invalid form submission payload.');
    }

    // Honeypot check to silently drop basic automated spam bots
    if (typeof req.body.website === 'string' && req.body.website.trim().length > 0) {
      res.status(200).json({
        ok: true,
        message: 'Thank you for your message. It has been received.',
      });
      return;
    }

    const fullName = sanitizeText(req.body.fullName, 100);
    const email = sanitizeText(req.body.email, 160).toLowerCase();
    const subject = sanitizeText(req.body.subject, 160);
    const message = sanitizeText(req.body.message, 3000);

    if (fullName.length < 2) {
      throw new HttpError(400, 'Please enter your full name (at least 2 characters).');
    }
    if (!EMAIL_PATTERN.test(email)) {
      throw new HttpError(400, 'Please enter a valid email address.');
    }
    if (subject.length < 3) {
      throw new HttpError(400, 'Please enter a subject (at least 3 characters).');
    }
    if (message.length < 10) {
      throw new HttpError(400, 'Please enter a message (at least 10 characters).');
    }

    if (isRateLimited(getClientKey(req))) {
      throw new HttpError(429, 'Too many messages sent recently. Please wait a few minutes before trying again.');
    }

    if (!env.googleAppsScriptUrl || !env.googleAppsScriptSecret) {
      throw new HttpError(
        503,
        'Contact form is not configured yet. Please email manikandanvenkatesan271@gmail.com directly.'
      );
    }

    const targetUrl = validateAppsScriptUrl(env.googleAppsScriptUrl);
    const timestamp = new Date().toISOString();

    const payload = {
      token: env.googleAppsScriptSecret,
      timestamp,
      fullName: neutralizeSpreadsheetFormula(fullName),
      email: neutralizeSpreadsheetFormula(email),
      subject: neutralizeSpreadsheetFormula(subject),
      message: neutralizeSpreadsheetFormula(message),
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    let scriptResponse: globalThis.Response;
    try {
      scriptResponse = await fetch(targetUrl.toString(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        redirect: 'follow',
        signal: controller.signal,
      });
    } catch (fetchError) {
      if (fetchError instanceof Error && fetchError.name === 'AbortError') {
        throw new HttpError(504, 'The submission timed out while reaching Google Sheets. Please try again.');
      }
      throw new HttpError(502, 'Could not reach the Google Sheets service. Please try again shortly.');
    } finally {
      clearTimeout(timeoutId);
    }

    const responseText = await scriptResponse.text();
    let parsedBody: Record<string, unknown> | null = null;
    try {
      parsedBody = JSON.parse(responseText) as Record<string, unknown>;
    } catch {
      parsedBody = null;
    }

    if (!scriptResponse.ok) {
      console.error(`[Contact] Apps Script responded with HTTP ${scriptResponse.status}`);
      throw new HttpError(502, 'Google Sheets rejected the submission. Please check the Apps Script deployment.');
    }

    if (
      parsedBody &&
      (parsedBody.status === 'error' ||
        parsedBody.result === 'error' ||
        parsedBody.ok === false ||
        parsedBody.success === false)
    ) {
      console.error('[Contact] Apps Script returned an application-level error.');
      throw new HttpError(502, 'Google Sheets could not save your message. Please verify the script configuration.');
    }

    res.status(200).json({
      ok: true,
      message: 'Your message has been sent and saved successfully. Thank you for reaching out!',
      submittedAt: timestamp,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
