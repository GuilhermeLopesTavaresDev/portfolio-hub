UPDATE notifications
SET
  is_read = TRUE,
  read_at = NOW()
WHERE id = $1
RETURNING
  id,
  user_id,
  channel,
  title,
  body,
  severity,
  is_read,
  metadata,
  created_at,
  read_at;
