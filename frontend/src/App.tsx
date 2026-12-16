import { useEffect, useMemo, useState } from 'react';
import { ArchitectureSection } from './components/ArchitectureSection';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { RecruiterContactForm } from './components/RecruiterContactForm';
import { FALLBACK_PROJECTS } from './data/fallbackProjects';
import { fetchLiveHealth, fetchProjetos } from './services/api';
import { HealthProbe, Projeto, ServiceHealthStatus } from './types/portfolio';

function formatStatusLabel(status: ServiceHealthStatus): string {
  if (status === 'online') return 'Online';
  if (status === 'degraded') return 'Degradado';
  if (status === 'offline') return 'Offline';
  return 'Verificando';
}

export function App() {
  const [projetos, setProjetos] = useState<Projeto[]>(FALLBACK_PROJECTS);
  const [healthMap, setHealthMap] = useState<Record<string, HealthProbe>>({});
  const [healthLoaded, setHealthLoaded] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Projeto | null>(null);

  useEffect(() => {
    let active = true;

    fetchProjetos()
      .then((items) => {
        if (active && items.length > 0) {
          setProjetos(items);
        }
      })
      .catch(() => {
        // Keeps seeded fallback showcase if backend is not yet running locally
      });

    fetchLiveHealth()
      .then((services) => {
        if (!active) return;
        const mapped: Record<string, HealthProbe> = {};
        for (const item of services) {
          mapped[item.service] = item;
        }
        setHealthMap(mapped);
        setHealthLoaded(true);
      })
      .catch(() => {
        if (active) {
          setHealthLoaded(true);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const onlineServicesCount = useMemo(
    () => Object.values(healthMap).filter((item) => item.status === 'online').length,
    [healthMap]
  );

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-mark">
            <span className="brand-dot" />
            <span>Guilherme Lopes</span>
            <span className="brand-handle">/ portfolio-hub</span>
          </a>

          <nav className="nav-links" aria-label="Navegação principal">
            <a href="#projetos">Projetos</a>
            <a href="#arquitetura">Arquitetura & Mac</a>
            <a href="#contato">Contato</a>
            <a
              href="https://github.com/GuilhermeLopesTavaresDev"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
              style={{ padding: '7px 14px', fontSize: '0.82rem' }}
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container">
            <div className="hero-eyebrow">
              <span className="pulse-indicator" />
              <span>
                GuilhermeLopesTavaresDev ·{' '}
                {healthLoaded && onlineServicesCount > 0
                  ? `${onlineServicesCount} serviço(s) online em tempo real`
                  : 'Hub Central de Engenharia Full-Stack'}
              </span>
            </div>

            <h1 className="hero-title">
              Sistemas web construídos para <em>produção</em>, governança de SQL e operação real.
            </h1>

            <p className="hero-subtitle">
              Engenheiro Full-Stack focado em TypeScript, Node.js, PostgreSQL e React. Este hub
              conecta meus principais projetos — <strong>ConciliaFlow</strong>,{' '}
              <strong>PulseDesk</strong> e <strong>Worm-Book</strong> — com monitoramento de saúde,
              arquitetura auditável e self-hosting seguro no Mac.
            </p>

            <div className="hero-actions">
              <a href="#projetos" className="btn btn-primary">
                Explorar Projetos em Produção ↓
              </a>
              <a href="#arquitetura" className="btn btn-secondary">
                Ver Arquitetura & Segurança
              </a>
              <a href="#contato" className="btn btn-ghost">
                Falar com Guilherme
              </a>
            </div>

            <div className="hero-metrics">
              <div className="metric-card">
                <div className="metric-label">SQL Governance</div>
                <div className="metric-value">0% Inline SQL</div>
              </div>
              <div className="metric-card">
                <div className="metric-label">Ecossistema</div>
                <div className="metric-value">3 Sistemas Conectados</div>
              </div>
              <div className="metric-card">
                <div className="metric-label">Infraestrutura</div>
                <div className="metric-value">Docker + Cloudflare Tunnel</div>
              </div>
              <div className="metric-card">
                <div className="metric-label">Segurança DB</div>
                <div className="metric-value">internal_db_net Isolada</div>
              </div>
            </div>
          </div>
        </section>

        <section id="projetos" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-kicker">Vitrine Técnica</div>
                <h2 className="section-title">Projetos em Produção</h2>
              </div>
              <p className="section-desc">
                Cada sistema abaixo resolve um problema operacional concreto. Abra o estudo de caso
                para inspecionar o fluxo <strong>Problema → Arquitetura → Solução</strong>.
              </p>
            </div>

            <div className="projects-grid">
              {projetos.map((projeto) => {
                const probe = projeto.health_service_key
                  ? healthMap[projeto.health_service_key]
                  : undefined;

                const badgeStatus: ServiceHealthStatus = projeto.health_service_key
                  ? probe?.status ?? (healthLoaded ? 'offline' : 'checking')
                  : 'online';

                return (
                  <article key={projeto.slug} className="project-card">
                    <div>
                      <div className="project-card-top">
                        <span className="project-category">{projeto.categoria}</span>
                        <span className="health-badge">
                          <span className={`health-dot ${badgeStatus}`} />
                          <span>
                            {projeto.health_service_key
                              ? `${formatStatusLabel(badgeStatus)}${
                                  probe ? ` · ${probe.latencyMs}ms` : ''
                                }`
                              : 'Publicado'}
                          </span>
                        </span>
                      </div>

                      <h3 className="project-name">{projeto.nome}</h3>
                      <p className="project-subtitle">{projeto.subtitulo}</p>
                      <p className="project-summary">{projeto.resumo}</p>

                      <div className="tag-list">
                        {projeto.stack_tags.map((tag) => (
                          <span key={tag} className="tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="project-actions">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => setSelectedProject(projeto)}
                      >
                        Estudo de Caso (Problema → Solução)
                      </button>

                      <div className="project-links-row">
                        <a
                          href={projeto.github_url}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-secondary"
                        >
                          GitHub ↗
                        </a>
                        {projeto.demo_path ? (
                          <a href={projeto.demo_path} className="btn btn-ghost">
                            Demo ({projeto.demo_path})
                          </a>
                        ) : (
                          <a
                            href={projeto.github_url}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-ghost"
                          >
                            Ver Código
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <ArchitectureSection />
        <RecruiterContactForm />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Guilherme Lopes Tavares Dev · Portfolio Hub</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
            TypeScript · PostgreSQL · React 19 · Docker · Cloudflare Tunnel
          </span>
        </div>
      </footer>

      <CaseStudyDrawer
        projeto={selectedProject}
        health={
          selectedProject?.health_service_key
            ? healthMap[selectedProject.health_service_key]
            : undefined
        }
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

export default App;
