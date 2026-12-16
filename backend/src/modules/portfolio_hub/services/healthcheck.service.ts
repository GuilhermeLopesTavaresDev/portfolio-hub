import { env } from '../../../config/env';
import { logger } from '../../../logs/logger';
import { notificationDispatcher } from '../../../notifications/dispatcher';
import {
  healthcheckRepository,
  HealthcheckSnapshotRecord,
} from '../repositories/healthcheck.repository';
import { HealthProbeResult, probeServiceHealth } from '../utils/health-probe.util';

export class HealthcheckService {
  async runLiveProbes(persist = true): Promise<HealthProbeResult[]> {
    const targets = [
      { service: 'concilia-flow', url: env.CONCILIA_HEALTH_URL },
      { service: 'pulse-desk', url: env.PULSE_HEALTH_URL },
    ];

    const hubSelf: HealthProbeResult = {
      service: 'portfolio-hub',
      status: 'online',
      latencyMs: 0,
      checkedAt: new Date().toISOString(),
    };

    const probes = await Promise.all(
      targets.map((target) => probeServiceHealth(target, 2000))
    );

    const results = [hubSelf, ...probes];

    if (persist) {
      for (const probe of results) {
        try {
          await healthcheckRepository.insertSnapshot(probe);
        } catch (error) {
          logger.warn({ err: error, service: probe.service }, 'Could not persist healthcheck snapshot');
        }

        if (probe.service !== 'portfolio-hub' && probe.status !== 'online') {
          await notificationDispatcher.dispatchHealthAlert(probe);
        }
      }
    }

    return results;
  }

  async listLatestSnapshots(): Promise<HealthcheckSnapshotRecord[]> {
    return healthcheckRepository.listLatestSnapshots();
  }
}

export const healthcheckService = new HealthcheckService();
