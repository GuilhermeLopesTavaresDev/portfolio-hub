import { Router } from 'express';
import { healthcheckController } from '../controllers/healthcheck.controller';

export const healthcheckRouter = Router();

healthcheckRouter.get('/', (req, res, next) => healthcheckController.check(req, res, next));
healthcheckRouter.get('/snapshots', (req, res, next) =>
  healthcheckController.snapshots(req, res, next)
);
