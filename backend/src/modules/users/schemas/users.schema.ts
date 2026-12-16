import { z } from 'zod';

export const registerUserSchema = z.object({
  name: z.string().trim().min(2, 'Nome deve ter pelo menos 2 caracteres').max(120),
  email: z.string().trim().email('E-mail inválido').max(180),
  password: z.string().min(8, 'Senha deve ter pelo menos 8 caracteres').max(128),
  role: z.enum(['admin', 'operator']).default('admin'),
});

export const loginUserSchema = z.object({
  email: z.string().trim().email('E-mail inválido').max(180),
  password: z.string().min(1, 'Senha é obrigatória').max(128),
});

export type RegisterUserInput = z.infer<typeof registerUserSchema>;
export type LoginUserInput = z.infer<typeof loginUserSchema>;
