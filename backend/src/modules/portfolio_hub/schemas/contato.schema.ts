import { z } from 'zod';

export const createContatoSchema = z.object({
  nome: z.string().trim().min(2, 'Informe seu nome completo').max(120),
  email: z.string().trim().email('Informe um e-mail válido').max(180),
  empresa: z.string().trim().max(140).optional().or(z.literal('')),
  assunto: z.string().trim().min(3, 'Informe um assunto').max(180),
  mensagem: z
    .string()
    .trim()
    .min(10, 'Escreva uma mensagem com pelo menos 10 caracteres')
    .max(3000),
  origem: z.string().trim().max(64).default('portfolio_hub'),
});

export const listContatoQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(50),
  offset: z.coerce.number().int().min(0).default(0),
});

export type CreateContatoInput = z.infer<typeof createContatoSchema>;
export type ListContatoQuery = z.infer<typeof listContatoQuerySchema>;
