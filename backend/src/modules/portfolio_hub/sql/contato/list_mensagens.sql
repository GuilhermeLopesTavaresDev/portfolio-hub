SELECT
  id,
  nome,
  email,
  empresa,
  assunto,
  mensagem,
  origem,
  ip_address,
  created_at
FROM mensagens_contato
ORDER BY created_at DESC
LIMIT $1 OFFSET $2;
