import { useState } from 'react';

interface ArchitectureTab {
  id: string;
  label: string;
  title: string;
  description: string;
  bullets: string[];
  code: string;
}

const ARCH_TABS: ArchitectureTab[] = [
  {
    id: 'layout',
    label: 'Estrutura Backend',
    title: 'Separação estrita por responsabilidade',
    description:
      'Cada módulo de domínio segue o mesmo contrato físico de diretórios — controllers enxutos, services desacoplados, repositories sem SQL inline e schemas Zod nas fronteiras.',
    bullets: [
      'Rotas HTTP isolam validação, autenticação JWT e rate limit antes do controller.',
      'Erros centralizados com AppError e formatação Zod sem vazar stack trace em produção.',
      'Rastreabilidade completa com x-request-id (UUID) e logs estruturados via Pino.',
    ],
    code: `backend/src/
├── config/          # env.ts (Zod) + database.ts (Pool & TX)
├── plugins/         # helmet, cors, rate-limit, request-id, errors
├── logs/            # pino logger -> stdout + logs/app.log
├── notifications/   # dispatcher interno para alertas e contato
└── modules/
    ├── users/       # JWT + scrypt + auth.middleware
    ├── logs/        # audit_logs + HTTP request logger
    ├── notifications/
    └── portfolio_hub/
        ├── controllers/  ├── services/    ├── repositories/
        ├── middlewares/  ├── schemas/     ├── routes/
        ├── templates/    ├── utils/       └── sql/`,
  },
  {
    id: 'sql',
    label: 'Governança SQL',
    title: 'Zero Inline SQL garantido em build e CI',
    description:
      'Toda consulta SQL vive em arquivos .sql dedicados com colunas explícitas e parâmetros posicionais ($1, $2), carregados com cache em memória pelo sql-loader.',
    bullets: [
      'check-no-inline-sql.mjs bloqueia o build caso qualquer query apareça em arquivos .ts.',
      'copy-sql.mjs replica toda a árvore .sql de src/ para dist/ preservando caminhos.',
      'Migrations versionadas (001_init.sql, 002_seed.sql) executadas de forma idempotente.',
    ],
    code: `$ npm run check:sql
[check-no-inline-sql] OK: scanned 41 .ts file(s), 0 inline SQL statements found.

$ npm run build
> tsc && node scripts/copy-sql.mjs
[copy-sql] Copied 17 .sql file(s) from src/ to dist/.

-- modules/portfolio_hub/sql/projetos/get_projeto_by_slug.sql
SELECT id, slug, nome, subtitulo, problema, arquitetura, solucao
FROM projetos
WHERE slug = $1
LIMIT 1;`,
  },
  {
    id: 'cicd',
    label: 'Pipeline CI/CD',
    title: 'Validação contínua antes de chegar ao servidor',
    description:
      'Cada push e pull request passa por verificação estática de tipos, guarda de SQL, suíte de testes Vitest/Supertest e validação de build do frontend.',
    bullets: [
      'TypeScript em modo strict no backend e no frontend React 19.',
      'Testes automatizados cobrindo contratos Zod, sql-loader, health probes e rotas HTTP.',
      'Script deploy-mac.sh automatiza pull, build multi-stage, migrations e healthcheck final.',
    ],
    code: `# .github/workflows/ci.yml
jobs:
  backend-verify:
    steps:
      - run: npm ci
      - run: npm run check:sql
      - run: npm run typecheck
      - run: npm test
      - run: npm run build

  frontend-verify:
    steps:
      - run: npm ci
      - run: npm run typecheck
      - run: npm run build`,
  },
  {
    id: 'mac-security',
    label: 'Mac + Cloudflare Tunnel',
    title: 'Self-hosting seguro sem abrir portas no roteador',
    description:
      'Os três sistemas rodam juntos em um Mac dedicado com isolamento real de rede Docker, bancos segregados por usuário e exposição exclusiva via túnel autenticado.',
    bullets: [
      'Zero port forwarding: cloudflared abre túnel outbound até a borda da Cloudflare.',
      'PostgreSQL conectado apenas à rede internal_db_net (internal: true), sem porta 5432 no host.',
      'Três bancos independentes (portfolio_hub, concilia_flow, pulse_desk) com credenciais próprias.',
    ],
    code: `Internet ──► Cloudflare Edge ══(Outbound Tunnel)══► cloudflared
                                                        │
                                                        ▼
                                            nginx (hardened proxy)
                                       ┌─────────┼──────────────┐
                                       ▼         ▼              ▼
                                     / (Hub)  /concilia       /pulse
                                       │         │              │
                              ═════════╧═════════╧══════════════╧═════════
                              internal_db_net (internal: true, no host port)
                                                 │
                                    PostgreSQL 16 (3 DBs / 3 users)`,
  },
];

export function ArchitectureSection() {
  const [activeId, setActiveId] = useState<string>(ARCH_TABS[0].id);
  const current = ARCH_TABS.find((tab) => tab.id === activeId) ?? ARCH_TABS[0];

  return (
    <section id="arquitetura" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">Engenharia & Infraestrutura</div>
            <h2 className="section-title">Arquitetura & Segurança no Mac</h2>
          </div>
          <p className="section-desc">
            Decisões reais de produção aplicadas de ponta a ponta: da disciplina de pastas e SQL
            auditável ao isolamento de rede via Docker e Cloudflare Tunnel.
          </p>
        </div>

        <div className="arch-tabs" role="tablist" aria-label="Pilares de arquitetura">
          {ARCH_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tab.id === activeId}
              className={`arch-tab ${tab.id === activeId ? 'active' : ''}`}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="arch-panel" role="tabpanel">
          <div>
            <h3>{current.title}</h3>
            <p>{current.description}</p>
            <ul className="arch-bullets">
              {current.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <pre className="code-block">
            <code>{current.code}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
