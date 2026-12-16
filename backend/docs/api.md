# Portfolio Hub — Documentação da API

Base URL local: `http://localhost:3000`

## Health

- `GET /health` — Verifica a saúde do próprio backend do `portfolio-hub`.
- `GET /api/healthcheck` — Executa sondagem segura (timeout de 2s) nos serviços configurados (`ConciliaFlow` e `PulseDesk`), grava snapshots quando o banco está disponível e retorna status sanitizado.
- `GET /api/healthcheck/snapshots` — Retorna os snapshots mais recentes gravados em banco.

## Projetos

- `GET /api/projetos` — Lista todos os projetos do portfólio (com suporte opcional a `?destaque=true` e `?categoria=...`).
- `GET /api/projetos/:slug` — Retorna detalhes completos de um projeto (`problema`, `arquitetura`, `solucao`, `stack`, links de GitHub e Demo).
- `POST /api/projetos` *(Autenticado: Bearer JWT)* — Cadastra um novo projeto no catálogo.

## Contato (Recrutadores)

- `POST /api/contato` *(Rate limit estrito)* — Registra mensagem de contato, cria notificação interna via dispatcher e registra log de auditoria.
- `GET /api/contato` *(Autenticado: Bearer JWT)* — Lista mensagens recebidas.

## Usuários & Autenticação

- `POST /api/users/register` *(Rate limit estrito)* — Cria usuário administrador/operador.
- `POST /api/users/login` *(Rate limit estrito)* — Autentica com email/senha e retorna token JWT.
- `GET /api/users/me` *(Autenticado: Bearer JWT)* — Retorna perfil do usuário autenticado.

## Notificações & Logs de Auditoria

- `GET /api/notifications` *(Autenticado)* — Lista notificações internas.
- `PATCH /api/notifications/:id/read` *(Autenticado)* — Marca notificação como lida.
- `GET /api/logs` *(Autenticado)* — Lista logs de auditoria estruturados.
