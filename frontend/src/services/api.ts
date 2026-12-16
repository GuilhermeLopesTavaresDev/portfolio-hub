import { ContatoFormPayload, HealthProbe, Projeto } from '../types/portfolio';

export async function fetchProjetos(): Promise<Projeto[]> {
  const response = await fetch('/api/projetos?destaque=true', {
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const data = (await response.json()) as { items?: Projeto[] };
  return data.items ?? [];
}

export async function fetchLiveHealth(): Promise<HealthProbe[]> {
  const response = await fetch('/api/healthcheck?persist=false', {
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const data = (await response.json()) as { services?: HealthProbe[] };
  return data.services ?? [];
}

export interface ContatoSubmitResult {
  message: string;
  contato: {
    id: string;
    nome: string;
    assunto: string;
    createdAt: string;
  };
}

export async function submitContato(payload: ContatoFormPayload): Promise<ContatoSubmitResult> {
  const response = await fetch('/api/contato', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json()) as {
    message?: string;
    details?: Array<{ path: string; message: string }>;
    contato?: ContatoSubmitResult['contato'];
  };

  if (!response.ok) {
    const detailText =
      data.details && data.details.length > 0
        ? data.details.map((d) => `${d.path}: ${d.message}`).join(' • ')
        : data.message || 'Não foi possível enviar a mensagem.';
    throw new Error(detailText);
  }

  return {
    message: data.message ?? 'Mensagem enviada com sucesso.',
    contato: data.contato!,
  };
}
