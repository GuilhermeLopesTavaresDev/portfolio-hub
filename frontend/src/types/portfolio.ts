export type ServiceHealthStatus = 'online' | 'degraded' | 'offline' | 'checking';

export interface Projeto {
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
}

export interface HealthProbe {
  service: string;
  status: ServiceHealthStatus;
  latencyMs: number;
  checkedAt: string;
}

export interface ContatoFormPayload {
  nome: string;
  email: string;
  empresa?: string;
  assunto: string;
  mensagem: string;
}
