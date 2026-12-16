import { query } from '../../../config/database';
import { CreateProjetoInput } from '../schemas/projetos.schema';
import { loadSql } from '../utils/sql-loader.util';

export interface ProjetoRecord {
  id: string;
  slug: string;
  nome: string;
  subtitulo: string;
  categoria: string;
  status_operacional: string;
  resumo: string;
  problema: string;
  arquitetura: string;
  solucao: string;
  stack_tags: string[];
  github_url: string;
  demo_path: string | null;
  health_service_key: string | null;
  destaque: boolean;
  ordem: number;
  created_at: string;
  updated_at: string;
}

export class ProjetosRepository {
  async list(destaque: boolean | null, categoria: string | null): Promise<ProjetoRecord[]> {
    const sql = loadSql('modules/portfolio_hub/sql/projetos/list_projetos.sql');
    const result = await query<ProjetoRecord>(sql, [destaque, categoria]);
    return result.rows;
  }

  async findBySlug(slug: string): Promise<ProjetoRecord | null> {
    const sql = loadSql('modules/portfolio_hub/sql/projetos/get_projeto_by_slug.sql');
    const result = await query<ProjetoRecord>(sql, [slug]);
    return result.rows[0] ?? null;
  }

  async create(input: CreateProjetoInput): Promise<ProjetoRecord> {
    const sql = loadSql('modules/portfolio_hub/sql/projetos/create_projeto.sql');
    const result = await query<ProjetoRecord>(sql, [
      input.slug,
      input.nome,
      input.subtitulo,
      input.categoria,
      input.statusOperacional,
      input.resumo,
      input.problema,
      input.arquitetura,
      input.solucao,
      input.stackTags,
      input.githubUrl,
      input.demoPath ?? null,
      input.healthServiceKey ?? null,
      input.destaque,
      input.ordem,
    ]);
    return result.rows[0];
  }
}

export const projetosRepository = new ProjetosRepository();
