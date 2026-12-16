import { app } from './app';
import { closeDatabase } from './config/database';
import { env } from './config/env';
import { logger } from './logs/logger';

const server = app.listen(env.PORT, () => {
  logger.info(
    { port: env.PORT, nodeEnv: env.NODE_ENV },
    'Portfolio Hub backend listening'
  );
});

async function shutdown(signal: string): Promise<void> {
  logger.info({ signal }, 'Graceful shutdown initiated');
  server.close(async () => {
    try {
      await closeDatabase();
      logger.info('Database pool closed');
      process.exit(0);
    } catch (error) {
      logger.error({ err: error }, 'Error closing database pool');
      process.exit(1);
    }
  });
}

process.on('SIGINT', () => {
  void shutdown('SIGINT');
});
process.on('SIGTERM', () => {
  void shutdown('SIGTERM');
});
