# Hospedagem Segura no Mac (Cloudflare Tunnel + Docker Isolation)

Este documento descreve como os 3 projetos (**Portfolio Hub**, **ConciliaFlow** e **PulseDesk**) são hospedados em um Mac dedicado sem abrir portas no roteador doméstico.

## Topologia de Rede

1. **Zero Port Forwarding**: Nenhuma porta TCP/UDP é aberta no roteador. O container `cloudflared` estabelece uma conexão outbound autenticada com a borda da Cloudflare.
2. **Isolamento de Banco de Dados (`internal_db_net`)**:
   - A rede Docker `internal_db_net` é declarada com `internal: true`.
   - O container `postgres` não publica a porta `5432` para o host (`ports` omitido).
   - Apenas os backends autorizados se conectam à rede interna de banco.
3. **Privilégio Mínimo no PostgreSQL**:
   - `infra-mac/postgres/init-databases.sh` cria 3 bancos independentes (`portfolio_hub`, `concilia_flow`, `pulse_desk`) e 3 usuários distintos, cada um com permissão apenas no seu banco.
4. **Reverse Proxy Hardened (`nginx`)**:
   - Único ponto de entrada interno vindo do `cloudflared`.
   - Roteamento limpo: `/` → Portfolio Hub, `/concilia` → ConciliaFlow, `/pulse` → PulseDesk.
   - Aplica headers de segurança (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) e rate limiting por IP.
5. **Containers Non-Root**:
   - Todos os Dockerfiles de backend executam sob `USER node` em imagens multi-stage Alpine.
