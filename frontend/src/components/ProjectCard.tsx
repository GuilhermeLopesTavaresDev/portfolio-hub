import { HealthProbe, Projeto, ServiceHealthStatus } from '../types/portfolio';
import { Button, ButtonLink } from './ui/Button';
import { StatusPill } from './ui/StatusPill';
import { Tag } from './ui/Tag';

interface ProjectCardProps {
  projeto: Projeto;
  index: number;
  featured: boolean;
  probe?: HealthProbe;
  healthLoaded: boolean;
  onSelectCaseStudy: (projeto: Projeto) => void;
}

function getCardHealth(
  projeto: Projeto,
  probe: HealthProbe | undefined,
  healthLoaded: boolean
): { status: ServiceHealthStatus; label?: string; latencyMs?: number } {
  if (!projeto.health_service_key) {
    return { status: 'online', label: 'Publicado' };
  }
  if (probe) {
    return { status: probe.status, latencyMs: probe.latencyMs };
  }
  return { status: healthLoaded ? 'offline' : 'checking' };
}

export function ProjectCard({
  projeto,
  index,
  featured,
  probe,
  healthLoaded,
  onSelectCaseStudy,
}: ProjectCardProps) {
  const health = getCardHealth(projeto, probe, healthLoaded);
  const numberLabel = String(index + 1).padStart(2, '0');

  const mainContent = (
    <div className="project-card__main">
      <div className="project-card__meta">
        <span className="project-card__index">
          {numberLabel} · {projeto.categoria}
        </span>
        <StatusPill
          status={health.status}
          label={health.label}
          latencyMs={health.latencyMs}
        />
      </div>

      <h3 className="project-card__title">{projeto.nome}</h3>
      <p className="project-card__subtitle">{projeto.subtitulo}</p>

      <div className="project-card__flow">
        <div className="project-card__flow-item">
          <span className="project-card__flow-label">Problema</span>
          {projeto.problema}
        </div>
        <div className="project-card__flow-item">
          <span className="project-card__flow-label">Solução</span>
          {projeto.solucao}
        </div>
      </div>
    </div>
  );

  const sideContent = (
    <div className="project-card__side">
      <div>
        <div className="telemetry-card__subhead">Stack &amp; Disciplina</div>
        <div className="tag-row">
          {projeto.stack_tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
      </div>

      <div className="project-card__actions">
        <Button
          variant="primary"
          size="sm"
          onClick={() => onSelectCaseStudy(projeto)}
        >
          Ler Estudo de Caso →
        </Button>

        {projeto.demo_path && (
          <ButtonLink href={projeto.demo_path} variant="secondary" size="sm">
            Abrir Demo
          </ButtonLink>
        )}

        <ButtonLink
          href={projeto.github_url}
          target="_blank"
          rel="noreferrer"
          variant="ghost"
          size="sm"
        >
          GitHub ↗
        </ButtonLink>
      </div>
    </div>
  );

  return (
    <article className={`project-card ${featured ? 'project-card--featured' : ''}`}>
      {mainContent}
      {sideContent}
    </article>
  );
}
