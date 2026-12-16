import { z } from 'zod';

export const listAuditLogsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(50),
  offset: z.coerce.number().int().min(0).default(0),
});

export const createAuditLogSchema = z.object({
  requestId: z.string().max(64).optional(),
  actorId: z.string().uuid().nullable().optional(),
  action: z.string().min(1).max(120),
  resource: z.string().min(1).max(120),
  statusCode: z.number().int().min(100).max(599).default(200),
  ipAddress: z.string().max(64).nullable().optional(),
  metadata: z.record(z.unknown()).default({}),
});

export type ListAuditLogsQuery = z.infer<typeof listAuditLogsQuerySchema>;
export type CreateAuditLogInput = z.infer<typeof createAuditLogSchema>;
