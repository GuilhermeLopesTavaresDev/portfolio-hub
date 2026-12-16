INSERT INTO notifications (
  user_id,
  channel,
  title,
  body,
  severity,
  metadata
)
VALUES ($1, $2, $3, $4, $5, $6::jsonb)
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
