SELECT DISTINCT ON (service_name)
  id,
  service_name,
  status,
  latency_ms,
  checked_at
FROM healthcheck_snapshots
ORDER BY service_name, checked_at DESC;
