import { Router } from 'express';
import { strictRateLimiter } from '../../../plugins/security.plugin';
import { requireAuth } from '../../users/middlewares/auth.middleware';
import { contatoController } from '../controllers/contato.controller';
import { validateCreateContato } from '../middlewares/contato.middleware';

export const contatoRouter = Router();

contatoRouter.post('/', strictRateLimiter, validateCreateContato, (req, res, next) =>
  contatoController.create(req, res, next)
);
contatoRouter.get('/', requireAuth, (req, res, next) => contatoController.list(req, res, next));
