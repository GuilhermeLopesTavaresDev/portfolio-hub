import jwt from 'jsonwebtoken';
import { env } from '../../../config/env';

export interface AuthTokenPayload {
  sub: string;
  email: string;
  role: string;
}

const TOKEN_TTL_SECONDS = 60 * 60 * 8;

export function signAuthToken(payload: AuthTokenPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: TOKEN_TTL_SECONDS,
    issuer: 'portfolio-hub',
  });
}

export function verifyAuthToken(token: string): AuthTokenPayload {
  const decoded = jwt.verify(token, env.JWT_SECRET, {
    issuer: 'portfolio-hub',
  });

  if (typeof decoded === 'string' || !decoded.sub) {
    throw new Error('Invalid token payload');
  }

  return {
    sub: String(decoded.sub),
    email: String(decoded.email ?? ''),
    role: String(decoded.role ?? 'admin'),
  };
}
