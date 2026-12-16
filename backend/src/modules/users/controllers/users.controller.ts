import { NextFunction, Request, Response } from 'express';
import { AppError } from '../../../plugins/error-handler.plugin';
import { loginUserSchema, registerUserSchema } from '../schemas/users.schema';
import { usersService } from '../services/users.service';

export class UsersController {
  async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const payload = registerUserSchema.parse(req.body);
      const result = await usersService.register(payload);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const payload = loginUserSchema.parse(req.body);
      const result = await usersService.login(payload);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async me(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.authUser) {
        throw new AppError('Usuário não autenticado.', 401, 'UNAUTHORIZED');
      }
      const user = await usersService.getProfile(req.authUser.sub);
      res.status(200).json({ user });
    } catch (error) {
      next(error);
    }
  }
}

export const usersController = new UsersController();
