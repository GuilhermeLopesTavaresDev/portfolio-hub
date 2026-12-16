import { HealthProbe, ServiceHealthStatus } from '../types/portfolio';
import { StatusPill } from './ui/StatusPill';

interface HeroTelemetryCardProps {
  healthMap: Record<string, HealthProbe>;
  healthLoaded: boolean;
}

interface ProbeDefinition {
  key: string;
  name: string;
  route: string;
}

const SERVICE_PROBES: ProbeDefinition[] = [
  { key: 'portfolio-hub', name: 'Portfolio Hub', route: '/api/healthcheck' },
  { key: 'concilia-flow', name: 'ConciliaFlow', route: '/concilia' },
  { key: 'pulse-desk', name: 'PulseDesk', route: '/pulse' },
];

const ENGINEERING_PROOFS = [
  { value: '169', label: 'arquivos .ts' },
  { value: '0', label: 'SQL inline' },
  { value: '71', label: 'queries .sql por tela' },
  { value: '3', label: 'pipelines CI verdes' },
];

function resolveProbeStatus(
  probe: HealthProbe | undefined,
  healthLoaded: boolean
): ServiceHealthStatus {
  if (probe) return probe.status;
  return healthLoaded ? 'offline' : 'checking';
}

export function HeroTelemetryCard({ healthMap, healthLoaded }: HeroTelemetryCardProps) {
  return (
    <aside className="telemetry-card" aria-label="Telemetria do cluster e métricas de engenharia">
      <div className="telemetry-card__header">
        <span className="telemetry-card__title">Telemetria &amp; Prova de Engenharia</span>
        <span className="probe-row__route">mac-node · prod</span>
      </div>

      <div className="telemetry-card__section">
        <div className="telemetry-card__subhead">Sondas de Saúde em Tempo Real</div>
        <ul className="probe-list">
          {SERVICE_PROBES.map((service) => {
            const probe = healthMap[service.key];
            const status = resolveProbeStatus(probe, healthLoaded);
            return (
              <li key={service.key} className="probe-row">
                <div>
                  <div className="probe-row__name">{service.name}</div>
                  <div className="probe-row__route">{service.route}</div>
                </div>
                <StatusPill status={status} latencyMs={probe?.latencyMs} />
              </li>
            );
          })}
        </ul>
      </div>

      <div className="telemetry-card__section">
        <div className="telemetry-card__subhead">Governança &amp; Qualidade no Ecossistema</div>
        <div className="proof-grid">
          {ENGINEERING_PROOFS.map((metric) => (
            <div key={metric.label} className="proof-cell">
              <div className="proof-cell__value">{metric.value}</div>
              <div className="proof-cell__label">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
