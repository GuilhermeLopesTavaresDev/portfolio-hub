import { describe, expect, it, vi } from 'vitest';
import { probeServiceHealth } from '../src/modules/portfolio_hub/utils/health-probe.util';

describe('health-probe.util', () => {
  it('returns online when upstream responds 200', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
    } as Response);

    const result = await probeServiceHealth(
      { service: 'concilia-flow', url: 'http://concilia-backend:3001/health' },
      2000,
      mockFetch as unknown as typeof fetch
    );

    expect(result.service).toBe('concilia-flow');
    expect(result.status).toBe('online');
    expect(result.latencyMs).toBeGreaterThanOrEqual(0);
    expect(() => new Date(result.checkedAt).toISOString()).not.toThrow();
  });

  it('returns degraded when upstream responds 4xx', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
    } as Response);

    const result = await probeServiceHealth(
      { service: 'pulse-desk', url: 'http://pulse-backend:3002/health' },
      2000,
      mockFetch as unknown as typeof fetch
    );

    expect(result.status).toBe('degraded');
  });

  it('returns offline when upstream throws network/timeout error', async () => {
    const mockFetch = vi.fn().mockRejectedValue(new Error('ECONNREFUSED'));

    const result = await probeServiceHealth(
      { service: 'pulse-desk', url: 'http://pulse-backend:3002/health' },
      500,
      mockFetch as unknown as typeof fetch
    );

    expect(result.service).toBe('pulse-desk');
    expect(result.status).toBe('offline');
  });
});
