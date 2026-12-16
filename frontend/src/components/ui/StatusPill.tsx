import { ServiceHealthStatus } from '../../types/portfolio';

interface StatusPillProps {
  status: ServiceHealthStatus;
  label?: string;
  latencyMs?: number;
}

const DEFAULT_LABELS: Record<ServiceHealthStatus, string> = {
  online: 'Online',
  degraded: 'Degradado',
  offline: 'Offline',
  checking: 'Verificando',
};

export function StatusPill({ status, label, latencyMs }: StatusPillProps) {
  const displayLabel = label ?? DEFAULT_LABELS[status];

  return (
    <span className={`status-pill status-pill--${status}`}>
      <span className="status-pill__dot" aria-hidden="true" />
      <span>{displayLabel}</span>
      {typeof latencyMs === 'number' && (
        <span className="status-pill__latency">{latencyMs}ms</span>
      )}
    </span>
  );
}
