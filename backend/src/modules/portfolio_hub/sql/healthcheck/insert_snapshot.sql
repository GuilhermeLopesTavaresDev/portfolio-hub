INSERT INTO healthcheck_snapshots (
  service_name,
  status,
  latency_ms,
  checked_at
)
VALUES ($1, $2, $3, $4)
RETURNING
  id,
  service_name,
  status,
  latency_ms,
  checked_at;
