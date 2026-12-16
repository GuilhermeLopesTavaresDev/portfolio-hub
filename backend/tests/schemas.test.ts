import { describe, expect, it } from 'vitest';
import { createContatoSchema } from '../src/modules/portfolio_hub/schemas/contato.schema';
import {
  createProjetoSchema,
  projetoSlugParamSchema,
} from '../src/modules/portfolio_hub/schemas/projetos.schema';
import { registerUserSchema } from '../src/modules/users/schemas/users.schema';

describe('Zod Schemas', () => {
  it('validates a recruiter contact message', () => {
    const parsed = createContatoSchema.parse({
      nome: 'Marina Silva',
      email: 'marina@empresa.com.br',
      empresa: 'Acme Tech',
      assunto: 'Vaga Engenheiro Full-Stack Sênior',
      mensagem: 'Olá Guilherme, vimos sua arquitetura no ConciliaFlow e gostaríamos de conversar.',
    });

    expect(parsed.nome).toBe('Marina Silva');
    expect(parsed.origem).toBe('portfolio_hub');
  });

  it('rejects invalid contact email and short message', () => {
    const result = createContatoSchema.safeParse({
      nome: 'M',
      email: 'invalido',
      assunto: 'Oi',
      mensagem: 'Curto',
    });

    expect(result.success).toBe(false);
  });

  it('validates project slug format', () => {
    expect(projetoSlugParamSchema.safeParse({ slug: 'concilia-flow' }).success).toBe(true);
    expect(projetoSlugParamSchema.safeParse({ slug: 'INVALID_SLUG!' }).success).toBe(false);
  });

  it('validates project creation payload', () => {
    const result = createProjetoSchema.safeParse({
      slug: 'novo-projeto',
      nome: 'Novo Projeto',
      subtitulo: 'Subtítulo descritivo do projeto',
      categoria: 'Infraestrutura',
      resumo: 'Resumo completo com mais de dez caracteres para validação.',
      problema: 'Descrição detalhada do problema resolvido em produção.',
      arquitetura: 'Descrição detalhada da arquitetura modular utilizada.',
      solucao: 'Descrição da solução entregue aos usuários finais.',
      stackTags: ['TypeScript', 'PostgreSQL'],
      githubUrl: 'https://github.com/GuilhermeLopesTavaresDev/novo-projeto',
    });

    expect(result.success).toBe(true);
  });

  it('rejects weak password on user registration', () => {
    const result = registerUserSchema.safeParse({
      name: 'Guilherme',
      email: 'dev@example.com',
      password: '123',
    });

    expect(result.success).toBe(false);
  });
});
