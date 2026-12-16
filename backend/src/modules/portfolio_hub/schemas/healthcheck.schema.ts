import { z } from 'zod';

export const healthcheckQuerySchema = z.object({
  persist: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .default('true'),
});

export const healthSnapshotSchema = z.object({
  service: z.string().min(1).max(64),
  status: z.enum(['online', 'degraded', 'offline']),
  latencyMs: z.number().int().min(0),
  checkedAt: z.string().datetime(),
});

export type HealthcheckQuery = z.infer<typeof healthcheckQuerySchema>;
export type HealthSnapshotDTO = z.infer<typeof healthSnapshotSchema>;
