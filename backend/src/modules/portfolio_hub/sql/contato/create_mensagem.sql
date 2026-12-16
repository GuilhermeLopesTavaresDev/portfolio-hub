INSERT INTO mensagens_contato (
  nome,
  email,
  empresa,
  assunto,
  mensagem,
  origem,
  ip_address
)
VALUES ($1, $2, $3, $4, $5, $6, $7)
RETURNING
  id,
  nome,
  email,
  empresa,
  assunto,
  mensagem,
  origem,
  ip_address,
  created_at;
