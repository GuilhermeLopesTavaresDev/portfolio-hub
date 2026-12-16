import { notificationDispatcher } from '../../../notifications/dispatcher';
import { logsService } from '../../logs/services/logs.service';
import { contatoRepository, MensagemContatoRecord } from '../repositories/contato.repository';
import { CreateContatoInput } from '../schemas/contato.schema';

export class ContatoService {
  async submit(
    input: CreateContatoInput,
    context: { requestId?: string; ipAddress?: string | null }
  ): Promise<MensagemContatoRecord> {
    const saved = await contatoRepository.create(input, context.ipAddress ?? null);

    await Promise.all([
      notificationDispatcher.dispatchRecruiterContact({
        mensagemId: saved.id,
        nome: saved.nome,
        email: saved.email,
        empresa: saved.empresa,
        assunto: saved.assunto,
        mensagem: saved.mensagem,
      }),
      logsService.recordAuditLog({
        requestId: context.requestId,
        actorId: null,
        action: 'CONTATO_SUBMITTED',
        resource: `mensagens_contato:${saved.id}`,
        statusCode: 201,
        ipAddress: context.ipAddress ?? null,
        metadata: {
          email: saved.email,
          empresa: saved.empresa,
          assunto: saved.assunto,
        },
      }),
    ]);

    return saved;
  }

  async list(limit: number, offset: number): Promise<MensagemContatoRecord[]> {
    return contatoRepository.list(limit, offset);
  }
}

export const contatoService = new ContatoService();
