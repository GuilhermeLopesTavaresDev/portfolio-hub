import { Router } from 'express';
import { requireAuth } from '../../users/middlewares/auth.middleware';
import { logsController } from '../controllers/logs.controller';

export const logsRouter = Router();

logsRouter.get('/', requireAuth, (req, res, next) => logsController.list(req, res, next));
