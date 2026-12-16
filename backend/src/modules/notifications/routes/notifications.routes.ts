import { Router } from 'express';
import { requireAuth } from '../../users/middlewares/auth.middleware';
import { notificationsController } from '../controllers/notifications.controller';
import { validateNotificationIdParam } from '../middlewares/notifications.middleware';

export const notificationsRouter = Router();

notificationsRouter.get('/', requireAuth, (req, res, next) =>
  notificationsController.list(req, res, next)
);

notificationsRouter.patch(
  '/:id/read',
  requireAuth,
  validateNotificationIdParam,
  (req, res, next) => notificationsController.markRead(req, res, next)
);
