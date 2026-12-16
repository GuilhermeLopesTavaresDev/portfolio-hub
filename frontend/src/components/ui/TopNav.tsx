import { ServiceHealthStatus } from '../../types/portfolio';
import { ButtonLink } from './Button';
import { StatusPill } from './StatusPill';

interface TopNavProps {
  clusterStatus: ServiceHealthStatus;
  clusterLabel: string;
  clusterLatencyMs?: number;
}

export function TopNav({ clusterStatus, clusterLabel, clusterLatencyMs }: TopNavProps) {
  return (
    <header className="top-nav">
      <div className="container top-nav__inner">
        <a href="#top" className="top-nav__brand">
          <span className="top-nav__monogram" aria-hidden="true">
            GL
          </span>
          <span>Guilherme Lopes</span>
          <span className="top-nav__handle">/ portfolio-hub</span>
        </a>

        <nav className="top-nav__links" aria-label="Navegação principal">
          <a href="#projetos" className="top-nav__link">
            Projetos
          </a>
          <a href="#arquitetura" className="top-nav__link">
            Arquitetura
          </a>
          <a href="#contato" className="top-nav__link">
            Contato
          </a>
        </nav>

        <div className="top-nav__right">
          <StatusPill
            status={clusterStatus}
            label={clusterLabel}
            latencyMs={clusterLatencyMs}
          />
          <ButtonLink
            href="https://github.com/GuilhermeLopesTavaresDev"
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            size="sm"
          >
            GitHub ↗
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
