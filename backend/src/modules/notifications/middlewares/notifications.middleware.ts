import { NextFunction, Request, Response } from 'express';
import { notificationIdParamSchema } from '../schemas/notifications.schema';

export function validateNotificationIdParam(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  try {
    notificationIdParamSchema.parse(req.params);
    next();
  } catch (error) {
    next(error);
  }
}
