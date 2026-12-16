import { NextFunction, Request, Response } from 'express';
import { ZodTypeAny } from 'zod';

export type ValidationTarget = 'body' | 'query' | 'params';

export function validateSchema(schema: ZodTypeAny, target: ValidationTarget = 'body') {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      const parsed = schema.parse(req[target]);
      if (target === 'body') {
        req.body = parsed;
      } else if (target === 'query') {
        req.query = parsed as Request['query'];
      } else {
        req.params = parsed as Request['params'];
      }
      next();
    } catch (error) {
      next(error);
    }
  };
}
