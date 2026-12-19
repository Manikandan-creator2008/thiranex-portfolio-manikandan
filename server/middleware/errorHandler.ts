import type { Request, Response, NextFunction } from 'express';

export class HttpError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'HttpError';
  }
}

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({
    ok: false,
    error: 'The requested API endpoint was not found.',
  });
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof HttpError) {
    res.status(err.statusCode).json({
      ok: false,
      error: err.message,
    });
    return;
  }

  if (err instanceof SyntaxError && 'status' in err && (err as { status?: number }).status === 400) {
    res.status(400).json({
      ok: false,
      error: 'Invalid JSON request payload.',
    });
    return;
  }

  console.error('[API Error]', err instanceof Error ? err.message : 'Unexpected server error');
  res.status(500).json({
    ok: false,
    error: 'An unexpected server error occurred. Please try again later.',
  });
}
