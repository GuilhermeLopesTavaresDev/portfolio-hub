import { NextFunction, Request, Response } from 'express';
import { listNotificationsQuerySchema } from '../schemas/notifications.schema';
import { notificationsService } from '../services/notifications.service';

export class NotificationsController {
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { isRead, limit, offset } = listNotificationsQuerySchema.parse(req.query);
      const items = await notificationsService.list(isRead, limit, offset);
      res.status(200).json({ items, limit, offset });
    } catch (error) {
      next(error);
    }
  }

  async markRead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = String(req.params.id);
      const notification = await notificationsService.markRead(id);
      res.status(200).json({ notification });
    } catch (error) {
      next(error);
    }
  }
}

export const notificationsController = new NotificationsController();
