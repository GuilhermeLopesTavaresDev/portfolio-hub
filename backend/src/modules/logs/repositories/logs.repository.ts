import { query } from '../../../config/database';
import { loadSql } from '../../portfolio_hub/utils/sql-loader.util';
import { CreateAuditLogInput } from '../schemas/logs.schema';

export interface AuditLogRecord {
  id: string;
  request_id: string | null;
  actor_id: string | null;
  action: string;
  resource: string;
  status_code: number;
  ip_address: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export class LogsRepository {
  async list(limit: number, offset: number): Promise<AuditLogRecord[]> {
    const sql = loadSql('modules/logs/sql/logs/list_audit_logs.sql');
    const result = await query<AuditLogRecord>(sql, [limit, offset]);
    return result.rows;
  }

  async create(input: CreateAuditLogInput): Promise<AuditLogRecord> {
    const sql = loadSql('modules/logs/sql/logs/create_audit_log.sql');
    const result = await query<AuditLogRecord>(sql, [
      input.requestId ?? null,
      input.actorId ?? null,
      input.action,
      input.resource,
      input.statusCode,
      input.ipAddress ?? null,
      JSON.stringify(input.metadata ?? {}),
    ]);
    return result.rows[0];
  }
}

export const logsRepository = new LogsRepository();
