import { useEffect, useMemo, useState } from 'react';
import { ArchitectureSection } from './components/ArchitectureSection';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { HeroTelemetryCard } from './components/HeroTelemetryCard';
import { ProjectCard } from './components/ProjectCard';
import { RecruiterContactForm } from './components/RecruiterContactForm';
import { ButtonLink } from './components/ui/Button';
import { SectionHeader } from './components/ui/SectionHeader';
import { TopNav } from './components/ui/TopNav';
import { FALLBACK_PROJECTS } from './data/fallbackProjects';
import { fetchLiveHealth, fetchProjetos } from './services/api';
import { HealthProbe, Projeto, ServiceHealthStatus } from './types/portfolio';

function deriveClusterSummary(
  healthMap: Record<string, HealthProbe>,
  healthLoaded: boolean
): { status: ServiceHealthStatus; label: string; latencyMs?: number } {
  const probes = Object.values(healthMap);
  if (!healthLoaded) {
    return { status: 'checking', label: 'Cluster Mac' };
  }
  const onlineProbes = probes.filter((item) => item.status === 'online');
  if (onlineProbes.length > 0) {
    const avgLatency = Math.round(
      onlineProbes.reduce((acc, item) => acc + item.latencyMs, 0) / onlineProbes.length
    );
    return {
      status: 'online',
      label: `Mac · ${onlineProbes.length}/${probes.length} online`,
      latencyMs: avgLatency,
    };
  }
  return { status: 'offline', label: 'Cluster Mac offline' };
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

  const clusterSummary = useMemo(
    () => deriveClusterSummary(healthMap, healthLoaded),
    [healthMap, healthLoaded]
  );

  return (
    <>
      <TopNav
        clusterStatus={clusterSummary.status}
        clusterLabel={clusterSummary.label}
        clusterLatencyMs={clusterSummary.latencyMs}
      />

      <main id="top">
        <section className="hero">
          <div className="container hero__grid">
            <div className="hero__editorial">
              <div className="hero__kicker">
                <span className="hero__kicker-rule" aria-hidden="true" />
                <span>Engenharia Full-Stack · TypeScript &amp; PostgreSQL</span>
              </div>

              <h1 className="hero__title">
                Problema Real → Arquitetura Limpa → <em>Produção Segura</em>.
              </h1>

              <p className="hero__bio">
                Sou <strong>Guilherme Lopes Tavares</strong>, engenheiro de software focado em
                sistemas transacionais e operacionais com <strong>Node.js</strong>,{' '}
                <strong>PostgreSQL</strong> e <strong>React</strong>. Este hub conecta{' '}
                <strong>ConciliaFlow</strong>, <strong>PulseDesk</strong> e{' '}
                <strong>Worm-Book</strong> com telemetria real, SQL externo auditável e
                hospedagem isolada no Mac.
              </p>

              <div className="hero__actions">
                <ButtonLink href="#projetos" variant="primary">
                  Ver Projetos em Produção ↓
                </ButtonLink>
                <ButtonLink href="#arquitetura" variant="secondary">
                  Inspecionar Arquitetura
                </ButtonLink>
                <ButtonLink href="#contato" variant="ghost">
                  Contato para Recrutadores →
                </ButtonLink>
              </div>

              <div className="hero__principles">
                <div>
                  <div className="hero__principle-label">Disciplina SQL</div>
                  <div className="hero__principle-value">Zero SQL inline</div>
                </div>
                <div>
                  <div className="hero__principle-label">Infraestrutura</div>
                  <div className="hero__principle-value">Cloudflare Tunnel + Docker</div>
                </div>
                <div>
                  <div className="hero__principle-label">Qualidade</div>
                  <div className="hero__principle-value">Strict TS · ESLint · CI</div>
                </div>
              </div>
            </div>

            <HeroTelemetryCard healthMap={healthMap} healthLoaded={healthLoaded} />
          </div>
        </section>

        <section id="projetos" className="section">
          <div className="container">
            <SectionHeader
              eyebrow="01 — Projetos"
              title="Projetos em Produção"
              subtitle="Cada sistema resolve uma dor operacional concreta. Inspecione o resumo Problema → Solução no card ou abra o estudo de caso técnico completo."
            />

            <div className="bento-grid">
              {projetos.map((projeto, index) => (
                <ProjectCard
                  key={projeto.slug}
                  projeto={projeto}
                  index={index}
                  featured={index === 0}
                  probe={
                    projeto.health_service_key ? healthMap[projeto.health_service_key] : undefined
                  }
                  healthLoaded={healthLoaded}
                  onSelectCaseStudy={setSelectedProject}
                />
              ))}
            </div>
          </div>
        </section>

        <ArchitectureSection />
        <RecruiterContactForm />
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <span>© {new Date().getFullYear()} Guilherme Lopes Tavares — Portfolio Hub</span>
          <span className="site-footer__stack">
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
