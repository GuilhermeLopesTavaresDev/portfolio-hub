import { query } from '../../../config/database';
import { loadSql } from '../../portfolio_hub/utils/sql-loader.util';
import { CreateNotificationInput } from '../schemas/notifications.schema';

export interface NotificationRecord {
  id: string;
  user_id: string | null;
  channel: string;
  title: string;
  body: string;
  severity: string;
  is_read: boolean;
  metadata: Record<string, unknown>;
  created_at: string;
  read_at: string | null;
}

export class NotificationsRepository {
  async list(
    isRead: boolean | null,
    limit: number,
    offset: number
  ): Promise<NotificationRecord[]> {
    const sql = loadSql('modules/notifications/sql/notifications/list_notifications.sql');
    const result = await query<NotificationRecord>(sql, [isRead, limit, offset]);
    return result.rows;
  }

  async create(input: CreateNotificationInput): Promise<NotificationRecord> {
    const sql = loadSql('modules/notifications/sql/notifications/create_notification.sql');
    const result = await query<NotificationRecord>(sql, [
      input.userId ?? null,
      input.channel,
      input.title,
      input.body,
      input.severity,
      JSON.stringify(input.metadata ?? {}),
    ]);
    return result.rows[0];
  }

  async markAsRead(id: string): Promise<NotificationRecord | null> {
    const sql = loadSql('modules/notifications/sql/notifications/mark_notification_read.sql');
    const result = await query<NotificationRecord>(sql, [id]);
    return result.rows[0] ?? null;
  }
}

export const notificationsRepository = new NotificationsRepository();
