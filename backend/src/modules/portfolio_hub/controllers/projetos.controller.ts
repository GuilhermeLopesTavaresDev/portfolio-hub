import { NextFunction, Request, Response } from 'express';
import { CreateProjetoInput, listProjetosQuerySchema } from '../schemas/projetos.schema';
import { projetosService } from '../services/projetos.service';

export class ProjetosController {
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { destaque, categoria } = listProjetosQuerySchema.parse(req.query);
      const items = await projetosService.list(destaque, categoria);
      res.status(200).json({ items });
    } catch (error) {
      next(error);
    }
  }

  async getBySlug(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const slug = String(req.params.slug);
      const projeto = await projetosService.getBySlug(slug);
      res.status(200).json({ projeto });
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = req.body as CreateProjetoInput;
      const projeto = await projetosService.create(input, {
        requestId: req.requestId,
        actorId: req.authUser?.sub,
        ipAddress: req.ip,
      });
      res.status(201).json({ projeto });
    } catch (error) {
      next(error);
    }
  }
}

export const projetosController = new ProjetosController();
