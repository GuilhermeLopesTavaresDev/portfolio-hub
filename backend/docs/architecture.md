# Portfolio Hub — Arquitetura Backend

## Visão Geral

O `portfolio-hub` é o hub central do portfólio de **Guilherme Lopes Tavares Dev**, conectando e monitorando os projetos **ConciliaFlow**, **PulseDesk** e **Worm-Book**.

## Princípios Arquiteturais

1. **Separação Estrita de Responsabilidades**
   - `routes/` → Mapeia endpoints HTTP, aplica middlewares de autenticação, rate limit e validação.
   - `middlewares/` → Validação Zod, autenticação JWT, contexto de auditoria e proteção contra abuso.
   - `controllers/` → Traduz `Request`/`Response` HTTP sem regra de negócio.
   - `services/` → Regras de negócio, orquestração, notificações e auditoria.
   - `repositories/` → Execução exclusiva de arquivos `.sql` externos via `loadSql(...)`.
   - `schemas/` → Contratos Zod fortemente tipados.
   - `sql/` → Queries SQL puras, parametrizadas (`$1`, `$2`, ...) e com colunas explícitas.

2. **Governança de SQL (Zero Inline SQL)**
   - Nenhuma instrução SQL pode existir dentro de arquivos `.ts`.
   - O script `scripts/check-no-inline-sql.mjs` valida essa regra em desenvolvimento, build Docker e CI/CD.
   - O script `scripts/copy-sql.mjs` replica todos os arquivos `.sql` de `src/` para `dist/` mantendo a árvore de diretórios.

3. **Observabilidade e Segurança**
   - Cada requisição recebe um `x-request-id` (UUID v4).
   - Logs estruturados com `pino`, persistidos em `logs/app.log` fora do ambiente de testes.
   - Hardening via `helmet`, `cors` restrito, `express-rate-limit` (global e estrito para contato/auth) e limite de payload JSON de `512kb`.
   - Tratamento centralizado de erros que nunca vaza stack trace ou detalhes de banco em produção.
