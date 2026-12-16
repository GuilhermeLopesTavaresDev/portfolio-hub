INSERT INTO audit_logs (
  request_id,
  actor_id,
  action,
  resource,
  status_code,
  ip_address,
  metadata
)
VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb)
RETURNING
  id,
  request_id,
  actor_id,
  action,
  resource,
  status_code,
  ip_address,
  metadata,
  created_at;
