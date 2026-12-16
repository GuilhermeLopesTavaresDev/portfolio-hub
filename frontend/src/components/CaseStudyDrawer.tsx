import { useEffect, useState } from 'react';
import { HealthProbe, Projeto } from '../types/portfolio';
import { Button, ButtonLink } from './ui/Button';
import { StatusPill } from './ui/StatusPill';
import { Tag } from './ui/Tag';

interface CaseStudyDrawerProps {
  projeto: Projeto | null;
  health?: HealthProbe;
  onClose: () => void;
}

type DrawerTabId = 'problema' | 'arquitetura' | 'solucao';

const DRAWER_TABS: Array<{ id: DrawerTabId; label: string }> = [
  { id: 'problema', label: '01 · Problema' },
  { id: 'arquitetura', label: '02 · Arquitetura' },
  { id: 'solucao', label: '03 · Solução & Stack' },
];

export function CaseStudyDrawer({ projeto, health, onClose }: CaseStudyDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTabId>('problema');

  useEffect(() => {
    setActiveTab('problema');
  }, [projeto?.slug]);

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
            <div className="drawer-category">{projeto.categoria}</div>
            <h2 className="drawer-title">{projeto.nome}</h2>
            <p className="drawer-subtitle">{projeto.subtitulo}</p>
          </div>
          <Button variant="secondary" size="sm" onClick={onClose} aria-label="Fechar estudo de caso">
            ESC ✕
          </Button>
        </div>

        <div className="drawer-tabs" role="tablist" aria-label="Seções do estudo de caso">
          {DRAWER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`drawer-tab ${activeTab === tab.id ? 'drawer-tab--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="drawer-body" role="tabpanel">
          {health && (
            <div>
              <StatusPill status={health.status} latencyMs={health.latencyMs} />
            </div>
          )}

          {activeTab === 'problema' && (
            <>
              <div>
                <div className="drawer-reading-label">Contexto &amp; Dor Real</div>
                <p className="drawer-reading-prose">{projeto.problema}</p>
              </div>
              <div className="drawer-summary-box">
                <strong>Resumo executivo:</strong> {projeto.resumo}
              </div>
            </>
          )}

          {activeTab === 'arquitetura' && (
            <div>
              <div className="drawer-reading-label">Decisões Estruturais &amp; Contratos</div>
              <p className="drawer-reading-prose">{projeto.arquitetura}</p>
            </div>
          )}

          {activeTab === 'solucao' && (
            <>
              <div>
                <div className="drawer-reading-label">Entrega em Produção</div>
                <p className="drawer-reading-prose">{projeto.solucao}</p>
              </div>
              <div>
                <div className="drawer-reading-label">Tecnologias &amp; Práticas</div>
                <div className="tag-row">
                  {projeto.stack_tags.map((tag) => (
                    <Tag key={tag} label={tag} />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="drawer-footer">
          <ButtonLink
            href={projeto.github_url}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            size="sm"
          >
            Repositório GitHub ↗
          </ButtonLink>
          {projeto.demo_path && (
            <ButtonLink href={projeto.demo_path} variant="primary" size="sm">
              Abrir Demo ({projeto.demo_path}) →
            </ButtonLink>
          )}
        </div>
      </div>
    </div>
  );
}
