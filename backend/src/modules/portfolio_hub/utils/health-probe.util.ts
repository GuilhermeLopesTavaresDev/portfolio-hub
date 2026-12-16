export type ServiceHealthStatus = 'online' | 'degraded' | 'offline';

export interface HealthProbeResult {
  service: string;
  status: ServiceHealthStatus;
  latencyMs: number;
  checkedAt: string;
}

export interface HealthProbeTarget {
  service: string;
  url: string;
}

export async function probeServiceHealth(
  target: HealthProbeTarget,
  timeoutMs = 2000,
  fetchImpl: typeof fetch = fetch
): Promise<HealthProbeResult> {
  const startedAt = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchImpl(target.url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    const latencyMs = Math.max(0, Date.now() - startedAt);
    const status: ServiceHealthStatus = response.ok
      ? 'online'
      : response.status >= 500
        ? 'offline'
        : 'degraded';

    return {
      service: target.service,
      status,
      latencyMs,
      checkedAt: new Date().toISOString(),
    };
  } catch {
    const latencyMs = Math.max(0, Date.now() - startedAt);
    return {
      service: target.service,
      status: 'offline',
      latencyMs,
      checkedAt: new Date().toISOString(),
    };
  } finally {
    clearTimeout(timer);
  }
}
