import { z } from 'zod';

export const listProjetosQuerySchema = z.object({
  destaque: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional(),
  categoria: z.string().trim().min(1).max(64).optional(),
});

export const projetoSlugParamSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, 'Slug deve conter apenas letras minúsculas, números e hífen'),
});

export const createProjetoSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, 'Slug inválido'),
  nome: z.string().trim().min(2).max(120),
  subtitulo: z.string().trim().min(4).max(200),
  categoria: z.string().trim().min(2).max(64),
  statusOperacional: z.enum(['producao', 'beta', 'arquivado']).default('producao'),
  resumo: z.string().trim().min(10).max(1000),
  problema: z.string().trim().min(10).max(2000),
  arquitetura: z.string().trim().min(10).max(2000),
  solucao: z.string().trim().min(10).max(2000),
  stackTags: z.array(z.string().trim().min(1).max(40)).min(1).max(15),
  githubUrl: z.string().url('URL do GitHub inválida').max(255),
  demoPath: z.string().trim().max(120).nullable().optional(),
  healthServiceKey: z.string().trim().max(64).nullable().optional(),
  destaque: z.boolean().default(true),
  ordem: z.number().int().min(0).max(999).default(10),
});

export type ListProjetosQuery = z.infer<typeof listProjetosQuerySchema>;
export type CreateProjetoInput = z.infer<typeof createProjetoSchema>;
