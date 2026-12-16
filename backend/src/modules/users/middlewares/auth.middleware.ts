import { NextFunction, Request, Response } from 'express';
import { AppError } from '../../../plugins/error-handler.plugin';
import { AuthTokenPayload, verifyAuthToken } from '../utils/jwt.util';

declare global {
  namespace Express {
    interface Request {
      authUser?: AuthTokenPayload;
    }
  }
}

export function requireAuth(req: Request, _res: Response, next: NextFunction): void {
  const header = req.header('authorization');
  if (!header || !header.startsWith('Bearer ')) {
    next(new AppError('Token de autenticação ausente.', 401, 'UNAUTHORIZED'));
    return;
  }

  const token = header.slice('Bearer '.length).trim();
  if (!token) {
    next(new AppError('Token de autenticação inválido.', 401, 'UNAUTHORIZED'));
    return;
  }

  try {
    req.authUser = verifyAuthToken(token);
    next();
  } catch {
    next(new AppError('Token de autenticação inválido ou expirado.', 401, 'UNAUTHORIZED'));
  }
}
