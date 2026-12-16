export interface ContatoTemplatePayload {
  nome: string;
  email: string;
  empresa?: string | null;
  assunto: string;
  mensagem: string;
}

export function buildContatoRecebidoTemplate(payload: ContatoTemplatePayload): {
  title: string;
  body: string;
} {
  const empresaLabel = payload.empresa ? ` (${payload.empresa})` : '';
  return {
    title: `Novo contato de recrutador: ${payload.nome}${empresaLabel}`,
    body: `Assunto: ${payload.assunto}\nE-mail: ${payload.email}\n\nMensagem:\n${payload.mensagem}`,
  };
}
