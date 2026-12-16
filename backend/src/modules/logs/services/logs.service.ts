import { logger } from '../../../logs/logger';
import { AuditLogRecord, logsRepository } from '../repositories/logs.repository';
import { CreateAuditLogInput } from '../schemas/logs.schema';

export class LogsService {
  async listAuditLogs(limit: number, offset: number): Promise<AuditLogRecord[]> {
    return logsRepository.list(limit, offset);
  }

  async recordAuditLog(input: CreateAuditLogInput): Promise<AuditLogRecord | null> {
    try {
      return await logsRepository.create(input);
    } catch (error) {
      logger.warn({ err: error, action: input.action }, 'Failed to persist audit log');
      return null;
    }
  }
}

export const logsService = new LogsService();
