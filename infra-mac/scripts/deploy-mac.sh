#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INFRA_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
REPOS_ROOT="$(cd "${INFRA_DIR}/../.." && pwd)"
ENV_FILE="${INFRA_DIR}/.env.prod"
COMPOSE_FILE="${INFRA_DIR}/docker-compose.prod.yml"

if [[ ! -f "${ENV_FILE}" ]]; then
  echo "[deploy-mac] Missing ${ENV_FILE}. Copy .env.prod.example to .env.prod first."
  exit 1
fi

echo "[deploy-mac] 1/5 Pulling latest changes across repositories..."
for repo in portfolio-hub concilia-flow pulse-desk; do
  if [[ -d "${REPOS_ROOT}/${repo}/.git" ]]; then
    echo "  -> git pull in ${repo}"
    git -C "${REPOS_ROOT}/${repo}" pull --ff-only
  fi
done

echo "[deploy-mac] 2/5 Building production containers..."
docker compose --env-file "${ENV_FILE}" -f "${COMPOSE_FILE}" build

echo "[deploy-mac] 3/5 Starting unified stack..."
docker compose --env-file "${ENV_FILE}" -f "${COMPOSE_FILE}" up -d

echo "[deploy-mac] 4/5 Running database migrations..."
docker compose --env-file "${ENV_FILE}" -f "${COMPOSE_FILE}" exec -T portfolio-hub-backend npx tsx scripts/migrate.ts
docker compose --env-file "${ENV_FILE}" -f "${COMPOSE_FILE}" exec -T concilia-flow-backend npx tsx scripts/migrate.ts || true
docker compose --env-file "${ENV_FILE}" -f "${COMPOSE_FILE}" exec -T pulse-desk-backend npx tsx scripts/migrate.ts || true

echo "[deploy-mac] 5/5 Verifying internal health endpoints..."
docker compose --env-file "${ENV_FILE}" -f "${COMPOSE_FILE}" exec -T nginx wget -qO- http://127.0.0.1/health
echo ""
echo "[deploy-mac] Deployment completed successfully."
