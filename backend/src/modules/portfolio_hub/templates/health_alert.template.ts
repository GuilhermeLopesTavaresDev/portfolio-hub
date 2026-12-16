export interface HealthAlertTemplatePayload {
  service: string;
  status: string;
  latencyMs: number;
  checkedAt: string;
}

export function buildHealthAlertTemplate(payload: HealthAlertTemplatePayload): {
  title: string;
  body: string;
} {
  return {
    title: `Alerta de disponibilidade: ${payload.service} (${payload.status})`,
    body: `O serviço ${payload.service} respondeu com status "${payload.status}" (${payload.latencyMs}ms) em ${payload.checkedAt}.`,
  };
}
