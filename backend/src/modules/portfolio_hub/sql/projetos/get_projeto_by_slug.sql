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
WHERE slug = $1
LIMIT 1;
