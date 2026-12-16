import { NextFunction, Request, Response } from 'express';
import { CreateContatoInput, listContatoQuerySchema } from '../schemas/contato.schema';
import { contatoService } from '../services/contato.service';

export class ContatoController {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = req.body as CreateContatoInput;
      const saved = await contatoService.submit(input, {
        requestId: req.requestId,
        ipAddress: req.ip ?? null,
      });
      res.status(201).json({
        message: 'Mensagem recebida com sucesso. Retornarei em breve!',
        contato: {
          id: saved.id,
          nome: saved.nome,
          assunto: saved.assunto,
          createdAt: saved.created_at,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { limit, offset } = listContatoQuerySchema.parse(req.query);
      const items = await contatoService.list(limit, offset);
      res.status(200).json({ items, limit, offset });
    } catch (error) {
      next(error);
    }
  }
}

export const contatoController = new ContatoController();
