import type { NextFunction, Request, Response } from 'express';
import { verifyJwt, type JwtUserPayload } from '../utils/jwt';

export type AuthenticatedRequest = Request & {
  user?: JwtUserPayload;
};

export function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): void {
  const header = req.header('Authorization');

  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Missing or invalid Authorization header' });
    return;
  }

  const token = header.slice('Bearer '.length);

  try {
    req.user = verifyJwt(token);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}
