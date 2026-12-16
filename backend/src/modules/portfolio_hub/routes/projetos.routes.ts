import { Router } from 'express';
import { requireAuth } from '../../users/middlewares/auth.middleware';
import { projetosController } from '../controllers/projetos.controller';
import { validateCreateProjeto, validateProjetoSlug } from '../middlewares/projetos.middleware';

export const projetosRouter = Router();

projetosRouter.get('/', (req, res, next) => projetosController.list(req, res, next));
projetosRouter.get('/:slug', validateProjetoSlug, (req, res, next) =>
  projetosController.getBySlug(req, res, next)
);
projetosRouter.post('/', requireAuth, validateCreateProjeto, (req, res, next) =>
  projetosController.create(req, res, next)
);
