#!/bin/sh
set -eu

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
  -- Portfolio Hub (least-privilege user + dedicated DB)
  DO \$\$
  BEGIN
    IF NOT EXISTS (SELECT FROM pg_catalog.pg_roles WHERE rolname = '${PORTFOLIO_HUB_DB_USER}') THEN
      CREATE ROLE "${PORTFOLIO_HUB_DB_USER}" LOGIN PASSWORD '${PORTFOLIO_HUB_DB_PASS}';
    END IF;
  END
  \$\$;
  SELECT 'CREATE DATABASE portfolio_hub OWNER "${PORTFOLIO_HUB_DB_USER}"'
  WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'portfolio_hub')\gexec
  REVOKE ALL ON DATABASE portfolio_hub FROM PUBLIC;
  GRANT CONNECT, TEMP ON DATABASE portfolio_hub TO "${PORTFOLIO_HUB_DB_USER}";

  -- ConciliaFlow (least-privilege user + dedicated DB)
  DO \$\$
  BEGIN
    IF NOT EXISTS (SELECT FROM pg_catalog.pg_roles WHERE rolname = '${CONCILIA_FLOW_DB_USER}') THEN
      CREATE ROLE "${CONCILIA_FLOW_DB_USER}" LOGIN PASSWORD '${CONCILIA_FLOW_DB_PASS}';
    END IF;
  END
  \$\$;
  SELECT 'CREATE DATABASE concilia_flow OWNER "${CONCILIA_FLOW_DB_USER}"'
  WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'concilia_flow')\gexec
  REVOKE ALL ON DATABASE concilia_flow FROM PUBLIC;
  GRANT CONNECT, TEMP ON DATABASE concilia_flow TO "${CONCILIA_FLOW_DB_USER}";

  -- PulseDesk (least-privilege user + dedicated DB)
  DO \$\$
  BEGIN
    IF NOT EXISTS (SELECT FROM pg_catalog.pg_roles WHERE rolname = '${PULSE_DESK_DB_USER}') THEN
      CREATE ROLE "${PULSE_DESK_DB_USER}" LOGIN PASSWORD '${PULSE_DESK_DB_PASS}';
    END IF;
  END
  \$\$;
  SELECT 'CREATE DATABASE pulse_desk OWNER "${PULSE_DESK_DB_USER}"'
  WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'pulse_desk')\gexec
  REVOKE ALL ON DATABASE pulse_desk FROM PUBLIC;
  GRANT CONNECT, TEMP ON DATABASE pulse_desk TO "${PULSE_DESK_DB_USER}";
EOSQL
