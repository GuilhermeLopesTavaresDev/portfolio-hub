import { AppError } from '../../../plugins/error-handler.plugin';
import {
  NotificationRecord,
  notificationsRepository,
} from '../repositories/notifications.repository';
import { CreateNotificationInput } from '../schemas/notifications.schema';

export class NotificationsService {
  async list(
    isRead: boolean | undefined,
    limit: number,
    offset: number
  ): Promise<NotificationRecord[]> {
    return notificationsRepository.list(isRead ?? null, limit, offset);
  }

  async create(input: CreateNotificationInput): Promise<NotificationRecord> {
    return notificationsRepository.create(input);
  }

  async markRead(id: string): Promise<NotificationRecord> {
    const updated = await notificationsRepository.markAsRead(id);
    if (!updated) {
      throw new AppError('Notificação não encontrada.', 404, 'NOTIFICATION_NOT_FOUND');
    }
    return updated;
  }
}

export const notificationsService = new NotificationsService();
