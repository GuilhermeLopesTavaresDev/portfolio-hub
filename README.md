# Portfolio Hub — Guilherme Lopes Tavares Dev

Hub central de portfólio full-stack que conecta, documenta e monitora os projetos **ConciliaFlow**, **PulseDesk** e **Worm-Book**, com governança estrita de SQL, CI/CD e hospedagem segura no Mac via Docker + Cloudflare Tunnel.

## Projetos Conectados

- **ConciliaFlow** (`/concilia`) — [GitHub](https://github.com/GuilhermeLopesTavaresDev/concilia-flow)
- **PulseDesk** (`/pulse`) — [GitHub](https://github.com/GuilhermeLopesTavaresDev/pulse-desk)
- **Worm-Book** — [GitHub](https://github.com/GuilhermeLopesTavaresDev/Worm-Book)

## Destaques Técnicos

- **Zero Inline SQL**: toda query vive em arquivos `.sql` com colunas explícitas e parâmetros posicionais (`$1`, `$2`), validado por `backend/scripts/check-no-inline-sql.mjs`.
- **Arquitetura Modular**: separação estrita em `controllers/`, `middlewares/`, `repositories/`, `routes/`, `schemas/`, `services/`, `sql/`, `templates/` e `utils/`.
- **Segurança & Observabilidade**: `helmet`, `cors`, `express-rate-limit`, `x-request-id`, `pino` (stdout + `logs/app.log`) e handler centralizado de erros.
- **Self-Hosting Seguro no Mac**: `infra-mac/docker-compose.prod.yml` com PostgreSQL isolado na rede `internal_db_net` (`internal: true`, sem porta `5432` exposta), 3 bancos/usuários segregados, Nginx hardened e `cloudflared` sem port forwarding.

## Execução Local

### Backend

```bash
cd backend
cp .env.example .env
npm install
npm run check:sql
npm run migrate
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Stack Unificada de Produção no Mac

```bash
cd infra-mac
cp .env.prod.example .env.prod
# Preencha as credenciais e o CLOUDFLARE_TUNNEL_TOKEN em .env.prod
bash scripts/deploy-mac.sh
```
