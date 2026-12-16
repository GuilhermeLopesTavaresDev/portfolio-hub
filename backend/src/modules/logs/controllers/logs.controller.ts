import { NextFunction, Request, Response } from 'express';
import { listAuditLogsQuerySchema } from '../schemas/logs.schema';
import { logsService } from '../services/logs.service';

export class LogsController {
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { limit, offset } = listAuditLogsQuerySchema.parse(req.query);
      const items = await logsService.listAuditLogs(limit, offset);
      res.status(200).json({ items, limit, offset });
    } catch (error) {
      next(error);
    }
  }
}

export const logsController = new LogsController();
