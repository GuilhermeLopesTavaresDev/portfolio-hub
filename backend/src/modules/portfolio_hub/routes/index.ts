import { Router } from 'express';
import { contatoRouter } from './contato.routes';
import { healthcheckRouter } from './healthcheck.routes';
import { projetosRouter } from './projetos.routes';

export const portfolioHubRouter = Router();

portfolioHubRouter.use('/projetos', projetosRouter);
portfolioHubRouter.use('/healthcheck', healthcheckRouter);
portfolioHubRouter.use('/contato', contatoRouter);
