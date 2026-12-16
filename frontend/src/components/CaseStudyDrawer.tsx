import { useEffect } from 'react';
import { HealthProbe, Projeto } from '../types/portfolio';

interface CaseStudyDrawerProps {
  projeto: Projeto | null;
  health?: HealthProbe;
  onClose: () => void;
}

export function CaseStudyDrawer({ projeto, health, onClose }: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!projeto) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [projeto, onClose]);

  if (!projeto) {
    return null;
  }

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Estudo de caso de ${projeto.nome}`}
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(event) => event.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <div className="project-category">{projeto.categoria}</div>
            <h2 className="project-name" style={{ marginTop: 6 }}>
              {projeto.nome}
            </h2>
            <p className="project-subtitle" style={{ marginBottom: 0 }}>
              {projeto.subtitulo}
            </p>
          </div>
          <button type="button" className="drawer-close" onClick={onClose}>
            ESC ✕
          </button>
        </div>

        {health && (
          <div className="health-badge" style={{ width: 'fit-content' }}>
            <span className={`health-dot ${health.status}`} />
            <span>
              Serviço {health.status} • {health.latencyMs}ms
            </span>
          </div>
        )}

        <div className="case-stage">
          <div className="case-stage-label">01 · Problema</div>
          <p>{projeto.problema}</p>
        </div>

        <div className="case-stage">
          <div className="case-stage-label">02 · Arquitetura</div>
          <p>{projeto.arquitetura}</p>
        </div>

        <div className="case-stage">
          <div className="case-stage-label">03 · Solução Entregue</div>
          <p>{projeto.solucao}</p>
        </div>

        <div>
          <div className="metric-label" style={{ marginBottom: 10 }}>
            Stack & Engenharia
          </div>
          <div className="tag-list" style={{ marginBottom: 0 }}>
            {projeto.stack_tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="project-links-row" style={{ marginTop: 'auto', paddingTop: 12 }}>
          <a
            href={projeto.github_url}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
          >
            Repositório GitHub ↗
          </a>
          {projeto.demo_path && (
            <a href={projeto.demo_path} className="btn btn-primary">
              Abrir Demo ({projeto.demo_path}) →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
