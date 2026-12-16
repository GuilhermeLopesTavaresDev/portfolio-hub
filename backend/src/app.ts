import express, { Express } from 'express';
import { httpRequestLoggerMiddleware } from './modules/logs/middlewares/logs.middleware';
import { logsRouter } from './modules/logs/routes/logs.routes';
import { notificationsRouter } from './modules/notifications/routes/notifications.routes';
import { portfolioHubRouter } from './modules/portfolio_hub/routes';
import { usersRouter } from './modules/users/routes/users.routes';
import { errorHandler, notFoundHandler } from './plugins/error-handler.plugin';
import { requestIdMiddleware } from './plugins/request-id.plugin';
import { applySecurityPlugins } from './plugins/security.plugin';

export function createApp(): Express {
  const app = express();

  app.use(requestIdMiddleware);
  applySecurityPlugins(app);
  app.use(httpRequestLoggerMiddleware);

  app.get('/health', (_req, res) => {
    res.status(200).json({
      service: 'portfolio-hub',
      status: 'ok',
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api', portfolioHubRouter);
  app.use('/api/users', usersRouter);
  app.use('/api/logs', logsRouter);
  app.use('/api/notifications', notificationsRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export const app = createApp();
