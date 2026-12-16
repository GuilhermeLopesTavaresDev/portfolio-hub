SELECT
  id,
  slug,
  nome,
  subtitulo,
  categoria,
  status_operacional,
  resumo,
  problema,
  arquitetura,
  solucao,
  stack_tags,
  github_url,
  demo_path,
  health_service_key,
  destaque,
  ordem,
  created_at,
  updated_at
FROM projetos
WHERE ($1::boolean IS NULL OR destaque = $1)
  AND ($2::text IS NULL OR categoria = $2)
ORDER BY ordem ASC, created_at DESC;
