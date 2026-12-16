import { Router } from 'express';
import { strictRateLimiter } from '../../../plugins/security.plugin';
import { usersController } from '../controllers/users.controller';
import { requireAuth } from '../middlewares/auth.middleware';

export const usersRouter = Router();

usersRouter.post('/register', strictRateLimiter, (req, res, next) =>
  usersController.register(req, res, next)
);
usersRouter.post('/login', strictRateLimiter, (req, res, next) =>
  usersController.login(req, res, next)
);
usersRouter.get('/me', requireAuth, (req, res, next) =>
  usersController.me(req, res, next)
);
