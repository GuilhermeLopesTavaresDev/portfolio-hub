import fs from 'node:fs';
import path from 'node:path';
import pino from 'pino';
import { env } from '../config/env';

function buildLogger(): pino.Logger {
  const baseOptions: pino.LoggerOptions = {
    level: env.NODE_ENV === 'test' ? 'silent' : env.LOG_LEVEL,
    base: { service: 'portfolio-hub-backend' },
    timestamp: pino.stdTimeFunctions.isoTime,
  };

  if (env.NODE_ENV === 'test') {
    return pino(baseOptions);
  }

  const logsDir = path.resolve(process.cwd(), 'logs');
  fs.mkdirSync(logsDir, { recursive: true });
  const logFilePath = path.join(logsDir, 'app.log');

  const fileStream = fs.createWriteStream(logFilePath, { flags: 'a' });
  const streams: pino.StreamEntry[] = [
    { stream: process.stdout },
    { stream: fileStream },
  ];

  return pino(baseOptions, pino.multistream(streams));
}

export const logger = buildLogger();
