SELECT
  id,
  user_id,
  channel,
  title,
  body,
  severity,
  is_read,
  metadata,
  created_at,
  read_at
FROM notifications
WHERE ($1::boolean IS NULL OR is_read = $1)
ORDER BY created_at DESC
LIMIT $2 OFFSET $3;
