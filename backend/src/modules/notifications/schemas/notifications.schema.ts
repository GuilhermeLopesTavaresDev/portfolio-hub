import { z } from 'zod';

export const listNotificationsQuerySchema = z.object({
  isRead: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional(),
  limit: z.coerce.number().int().min(1).max(200).default(50),
  offset: z.coerce.number().int().min(0).default(0),
});

export const createNotificationSchema = z.object({
  userId: z.string().uuid().nullable().optional(),
  channel: z.enum(['in_app', 'email', 'webhook']).default('in_app'),
  title: z.string().trim().min(2).max(180),
  body: z.string().trim().min(2).max(4000),
  severity: z.enum(['info', 'warning', 'critical']).default('info'),
  metadata: z.record(z.unknown()).default({}),
});

export const notificationIdParamSchema = z.object({
  id: z.string().uuid('ID de notificação inválido'),
});

export type ListNotificationsQuery = z.infer<typeof listNotificationsQuerySchema>;
export type CreateNotificationInput = z.infer<typeof createNotificationSchema>;
