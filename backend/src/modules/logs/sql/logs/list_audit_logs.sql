SELECT
  id,
  request_id,
  actor_id,
  action,
  resource,
  status_code,
  ip_address,
  metadata,
  created_at
FROM audit_logs
ORDER BY created_at DESC
LIMIT $1 OFFSET $2;
