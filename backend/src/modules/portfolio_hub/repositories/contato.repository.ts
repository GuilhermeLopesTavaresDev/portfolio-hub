import { query } from '../../../config/database';
import { CreateContatoInput } from '../schemas/contato.schema';
import { loadSql } from '../utils/sql-loader.util';

export interface MensagemContatoRecord {
  id: string;
  nome: string;
  email: string;
  empresa: string | null;
  assunto: string;
  mensagem: string;
  origem: string;
  ip_address: string | null;
  created_at: string;
}

export class ContatoRepository {
  async create(
    input: CreateContatoInput,
    ipAddress: string | null
  ): Promise<MensagemContatoRecord> {
    const sql = loadSql('modules/portfolio_hub/sql/contato/create_mensagem.sql');
    const empresa = input.empresa && input.empresa.trim().length > 0 ? input.empresa.trim() : null;
    const result = await query<MensagemContatoRecord>(sql, [
      input.nome,
      input.email,
      empresa,
      input.assunto,
      input.mensagem,
      input.origem,
      ipAddress,
    ]);
    return result.rows[0];
  }

  async list(limit: number, offset: number): Promise<MensagemContatoRecord[]> {
    const sql = loadSql('modules/portfolio_hub/sql/contato/list_mensagens.sql');
    const result = await query<MensagemContatoRecord>(sql, [limit, offset]);
    return result.rows;
  }
}

export const contatoRepository = new ContatoRepository();
