import { NextFunction, Request, Response } from 'express';
import { healthcheckQuerySchema } from '../schemas/healthcheck.schema';
import { healthcheckService } from '../services/healthcheck.service';

export class HealthcheckController {
  async check(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { persist } = healthcheckQuerySchema.parse(req.query);
      const services = await healthcheckService.runLiveProbes(persist);
      res.status(200).json({
        checkedAt: new Date().toISOString(),
        services,
      });
    } catch (error) {
      next(error);
    }
  }

  async snapshots(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const items = await healthcheckService.listLatestSnapshots();
      res.status(200).json({ items });
    } catch (error) {
      next(error);
    }
  }
}

export const healthcheckController = new HealthcheckController();
