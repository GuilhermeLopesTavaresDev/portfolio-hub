import { logger } from '../logs/logger';
import { notificationsService } from '../modules/notifications/services/notifications.service';
import {
  buildContatoRecebidoTemplate,
  ContatoTemplatePayload,
} from '../modules/portfolio_hub/templates/contato_recebido.template';
import {
  buildHealthAlertTemplate,
  HealthAlertTemplatePayload,
} from '../modules/portfolio_hub/templates/health_alert.template';

export class NotificationDispatcher {
  async dispatchRecruiterContact(
    payload: ContatoTemplatePayload & { mensagemId: string }
  ): Promise<void> {
    const rendered = buildContatoRecebidoTemplate(payload);
    try {
      await notificationsService.create({
        channel: 'in_app',
        title: rendered.title,
        body: rendered.body,
        severity: 'info',
        metadata: {
          type: 'recruiter_contact',
          mensagemId: payload.mensagemId,
          email: payload.email,
          empresa: payload.empresa ?? null,
        },
      });
    } catch (error) {
      logger.warn({ err: error, mensagemId: payload.mensagemId }, 'Failed to dispatch contact notification');
    }
  }

  async dispatchHealthAlert(payload: HealthAlertTemplatePayload): Promise<void> {
    const rendered = buildHealthAlertTemplate(payload);
    try {
      await notificationsService.create({
        channel: 'in_app',
        title: rendered.title,
        body: rendered.body,
        severity: payload.status === 'offline' ? 'critical' : 'warning',
        metadata: {
          type: 'health_alert',
          service: payload.service,
          status: payload.status,
          latencyMs: payload.latencyMs,
        },
      });
    } catch (error) {
      logger.warn({ err: error, service: payload.service }, 'Failed to dispatch health alert notification');
    }
  }
}

export const notificationDispatcher = new NotificationDispatcher();
