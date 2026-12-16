import { AppError } from '../../../plugins/error-handler.plugin';
import { logsService } from '../../logs/services/logs.service';
import { ProjetoRecord, projetosRepository } from '../repositories/projetos.repository';
import { CreateProjetoInput } from '../schemas/projetos.schema';

export class ProjetosService {
  async list(destaque?: boolean, categoria?: string): Promise<ProjetoRecord[]> {
    return projetosRepository.list(destaque ?? null, categoria ?? null);
  }

  async getBySlug(slug: string): Promise<ProjetoRecord> {
    const projeto = await projetosRepository.findBySlug(slug);
    if (!projeto) {
      throw new AppError(`Projeto "${slug}" não encontrado.`, 404, 'PROJETO_NOT_FOUND');
    }
    return projeto;
  }

  async create(
    input: CreateProjetoInput,
    context: { requestId?: string; actorId?: string; ipAddress?: string }
  ): Promise<ProjetoRecord> {
    const existing = await projetosRepository.findBySlug(input.slug);
    if (existing) {
      throw new AppError(`Já existe um projeto com o slug "${input.slug}".`, 409, 'PROJETO_EXISTS');
    }

    const created = await projetosRepository.create(input);

    await logsService.recordAuditLog({
      requestId: context.requestId,
      actorId: context.actorId ?? null,
      action: 'PROJETO_CREATED',
      resource: `projetos:${created.slug}`,
      statusCode: 201,
      ipAddress: context.ipAddress ?? null,
      metadata: { slug: created.slug, nome: created.nome },
    });

    return created;
  }
}

export const projetosService = new ProjetosService();
