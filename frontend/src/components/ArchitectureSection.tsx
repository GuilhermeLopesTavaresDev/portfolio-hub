import { useState } from 'react';
import { SectionHeader } from './ui/SectionHeader';

type ArchitectureTabId = 'modular' | 'sql' | 'mac-security';

interface ArchitectureTab {
  id: ArchitectureTabId;
  label: string;
  title: string;
  description: string;
  bullets: string[];
  codeTitle?: string;
  codeLang?: string;
}

const ARCH_TABS: ArchitectureTab[] = [
  {
    id: 'modular',
    label: 'Estrutura Modular',
    title: 'Fronteiras explícitas por módulo de domínio',
    description:
      'Todos os sistemas compartilham a mesma disciplina física de diretórios: controllers finos, services desacoplados, repositories puros e validação Zod nas bordas HTTP.',
    bullets: [
      'Rotas isolam autenticação JWT, validação Zod e rate limiting antes do controller.',
      'Erros tratados de forma centralizada com AppError sem expor stack trace em produção.',
      'Observabilidade ponta a ponta via x-request-id (UUID) e logs estruturados em Pino.',
    ],
    codeTitle: 'backend/src/ — árvore de módulos',
    codeLang: 'tree',
  },
  {
    id: 'sql',
    label: 'Governança SQL (.sql por tela)',
    title: 'Zero SQL inline validado automaticamente no CI',
    description:
      'Cada consulta vive em um arquivo .sql dedicado com colunas explícitas e parâmetros posicionais ($1, $2), carregado com cache em memória pelo sql-loader.',
    bullets: [
      'check-no-inline-sql.mjs bloqueia o pipeline se qualquer query surgir em arquivos .ts.',
      'copy-sql.mjs replica a árvore .sql de src/ para dist/ preservando o mapeamento.',
      '71 queries .sql organizadas por módulo/tela nos 3 projetos em produção.',
    ],
    codeTitle: 'get_projeto_by_slug.sql & CI SQL Guard',
    codeLang: 'sql',
  },
  {
    id: 'mac-security',
    label: 'Blindagem no Mac (Zero Portas)',
    title: 'Self-hosting endurecido sem abrir portas no roteador',
    description:
      'Portfolio Hub, ConciliaFlow e PulseDesk rodam no Mac dedicado atrás de túnel outbound autenticado da Cloudflare, proxy reverso Nginx e rede Docker interna isolada.',
    bullets: [
      'Zero port forwarding no roteador doméstico: apenas tráfego outbound via cloudflared.',
      'PostgreSQL conectado exclusivamente à rede internal_db_net (internal: true), sem porta 5432 no host.',
      'Três bancos segregados (portfolio_hub, concilia_flow, pulse_desk) com credenciais independentes.',
    ],
  },
];

const TOPOLOGY_STEPS = [
  {
    step: '01 · Origem',
    name: 'Internet (HTTPS / TLS 1.3)',
    detail: 'Domínio público + HSTS',
    isolated: false,
  },
  {
    step: '02 · Borda',
    name: 'Cloudflare WAF & Edge',
    detail: 'Rate limit + proteção DDoS',
    isolated: false,
  },
  {
    step: '03 · Túnel',
    name: 'Cloudflare Tunnel (cloudflared)',
    detail: 'Conexão outbound · 0 portas abertas',
    isolated: false,
  },
  {
    step: '04 · Proxy',
    name: 'Nginx Hardened Reverse Proxy',
    detail: '/ (Hub) · /concilia · /pulse',
    isolated: false,
  },
  {
    step: '05 · Dados',
    name: 'Docker internal_db_net → PostgreSQL 16',
    detail: 'internal: true · 3 DBs / 3 users',
    isolated: true,
  },
];

function ModularCodeBlock() {
  return (
    <div className="code-window">
      <div className="code-window__bar">
        <span>backend/src/ — estrutura modular</span>
        <span>TypeScript · strict</span>
      </div>
      <pre className="code-window__pre">
        <code>
          <span className="code-token--keyword">backend/src/</span>
          {'\n├── config/          '}
          <span className="code-token--comment"># env.ts (Zod) + database.ts (Pool &amp; TX)</span>
          {'\n├── plugins/         '}
          <span className="code-token--comment"># helmet, cors, rate-limit, request-id</span>
          {'\n├── logs/            '}
          <span className="code-token--comment"># pino logger -&gt; stdout + logs/app.log</span>
          {'\n├── notifications/   '}
          <span className="code-token--comment"># dispatcher interno de eventos</span>
          {'\n└── modules/'}
          {'\n    ├── users/       '}
          <span className="code-token--comment"># JWT + scrypt + auth.middleware</span>
          {'\n    ├── logs/        '}
          <span className="code-token--comment"># audit_logs + HTTP request logger</span>
          {'\n    └── portfolio_hub/'}
          {'\n        ├── controllers/  ├── services/    ├── repositories/'}
          {'\n        ├── middlewares/  ├── schemas/     ├── routes/'}
          {'\n        └── '}
          <span className="code-token--ok">sql/</span>
          {'          '}
          <span className="code-token--comment"># queries externas por tela</span>
        </code>
      </pre>
    </div>
  );
}

function SqlGovernanceCodeBlock() {
  return (
    <div className="code-window">
      <div className="code-window__bar">
        <span>modules/portfolio_hub/sql/projetos/get_projeto_by_slug.sql</span>
        <span>PostgreSQL · CI Guard</span>
      </div>
      <pre className="code-window__pre">
        <code>
          <span className="code-token--comment">
            {'-- Consulta isolada em arquivo .sql dedicado (sem SQL inline em .ts)\n'}
          </span>
          <span className="code-token--keyword">SELECT</span>
          {' id, slug, nome, subtitulo, problema, arquitetura, solucao\n'}
          <span className="code-token--keyword">FROM</span>
          {' projetos\n'}
          <span className="code-token--keyword">WHERE</span>
          {' slug = $1\n'}
          <span className="code-token--keyword">LIMIT</span>
          {' 1;\n\n'}
          <span className="code-token--comment">{'# Saída real do guardião no pipeline CI\n'}</span>
          {'$ npm run check:sql\n'}
          <span className="code-token--ok">
            {'[check-no-inline-sql] OK: scanned 41 .ts file(s), 0 inline SQL statements found.'}
          </span>
          {'\n$ npm run build\n'}
          <span className="code-token--ok">
            {'[copy-sql] Copied 17 .sql file(s) from src/ to dist/.'}
          </span>
        </code>
      </pre>
    </div>
  );
}

function MacTopologyDiagram() {
  return (
    <div className="topology-flow" aria-label="Fluxo de rede segura no Mac">
      {TOPOLOGY_STEPS.map((node, idx) => (
        <div key={node.step}>
          <div className={`topology-node ${node.isolated ? 'topology-node--isolated' : ''}`}>
            <div>
              <div className="topology-node__step">{node.step}</div>
              <div className="topology-node__name">{node.name}</div>
            </div>
            <div className="topology-node__detail">{node.detail}</div>
          </div>
          {idx < TOPOLOGY_STEPS.length - 1 && (
            <div className="topology-arrow" aria-hidden="true">
              ↓
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function ArchitectureSection() {
  const [activeId, setActiveId] = useState<ArchitectureTabId>('modular');
  const current = ARCH_TABS.find((tab) => tab.id === activeId) ?? ARCH_TABS[0];

  return (
    <section id="arquitetura" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="02 — Arquitetura"
          title="Arquitetura &amp; Hospedagem Segura no Mac"
          subtitle="Decisões reais de engenharia aplicadas de ponta a ponta: disciplina de pastas, governança estrita de SQL em arquivos dedicados e isolamento de rede sem portas expostas."
        />

        <div className="arch-tabs" role="tablist" aria-label="Pilares de arquitetura">
          {ARCH_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tab.id === activeId}
              className={`arch-tab ${tab.id === activeId ? 'arch-tab--active' : ''}`}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="arch-panel" role="tabpanel">
          <div className="arch-panel__copy">
            <h3 className="arch-panel__title">{current.title}</h3>
            <p className="arch-panel__desc">{current.description}</p>
            <ul className="arch-panel__bullets">
              {current.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="arch-panel__visual">
            {activeId === 'modular' && <ModularCodeBlock />}
            {activeId === 'sql' && <SqlGovernanceCodeBlock />}
            {activeId === 'mac-security' && <MacTopologyDiagram />}
          </div>
        </div>
      </div>
    </section>
  );
}
