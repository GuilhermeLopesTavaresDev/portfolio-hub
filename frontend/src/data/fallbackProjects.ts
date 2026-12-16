import { Projeto } from '../types/portfolio';

export const FALLBACK_PROJECTS: Projeto[] = [
  {
    id: 'seed-concilia-flow',
    slug: 'concilia-flow',
    nome: 'ConciliaFlow',
    subtitulo: 'Conciliação financeira automatizada com regras de matching e trilha de auditoria',
    categoria: 'FinTech & Automação',
    status_operacional: 'producao',
    resumo:
      'Plataforma full-stack para importar extratos bancários e lançamentos internos, detectar divergências automaticamente e registrar toda decisão de conciliação em trilha auditável.',
    problema:
      'Equipes financeiras perdem horas cruzando planilhas bancárias e ERPs manualmente, gerando erros silenciosos de centavos, atrasos no fechamento mensal e falta de rastreabilidade sobre quem aprovou cada ajuste.',
    arquitetura:
      'Backend modular em Node.js + TypeScript + PostgreSQL com governança estrita de SQL externo (zero inline SQL), motor determinístico de matching por valor/data/referência, transações ACID via pool dedicado e frontend React + Vite servido sob /concilia.',
    solucao:
      'Upload e processamento estruturado de lotes, fila de divergências com filtros por severidade, conciliação assistida em um clique com registro automático em audit_logs e dashboard executivo de taxa de conciliação em tempo real.',
    stack_tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'React 19', 'Docker', 'SQL Governance'],
    github_url: 'https://github.com/GuilhermeLopesTavaresDev/concilia-flow',
    demo_path: '/concilia',
    health_service_key: 'concilia-flow',
    destaque: true,
    ordem: 1,
  },
  {
    id: 'seed-pulse-desk',
    slug: 'pulse-desk',
    nome: 'PulseDesk',
    subtitulo: 'Central de chamados técnicos e gestão de SLA com alertas proativos',
    categoria: 'SaaS & Operações',
    status_operacional: 'producao',
    resumo:
      'Sistema de service desk corporativo com controle de prioridade, cálculo automático de prazo de SLA, histórico de interações e painel operacional para times de suporte.',
    problema:
      'Times de suporte que operam por e-mail ou mensageiros perdem visibilidade sobre chamados críticos, estouram prazos de SLA sem aviso prévio e não conseguem medir gargalos por categoria ou atendente.',
    arquitetura:
      'API REST em Express + TypeScript com validação Zod em todas as bordas, consultas SQL parametrizadas em arquivos dedicados, autenticação JWT + controle de papéis, sistema de notificações internas e SPA React servida em /pulse.',
    solucao:
      'Fluxo completo de abertura, triagem, atribuição e resolução de tickets com indicadores visuais de risco de SLA, linha do tempo auditável de comentários e métricas instantâneas de backlog e tempo médio de atendimento.',
    stack_tags: ['TypeScript', 'Express', 'PostgreSQL', 'Zod', 'React 19', 'JWT'],
    github_url: 'https://github.com/GuilhermeLopesTavaresDev/pulse-desk',
    demo_path: '/pulse',
    health_service_key: 'pulse-desk',
    destaque: true,
    ordem: 2,
  },
  {
    id: 'seed-worm-book',
    slug: 'worm-book',
    nome: 'Worm-Book',
    subtitulo: 'Plataforma editorial e catálogo interativo de leitura com foco em performance',
    categoria: 'Produto Web & Comunidade',
    status_operacional: 'producao',
    resumo:
      'Aplicação web dedicada a leitores para catalogar obras, acompanhar progresso de leitura, organizar estantes temáticas e registrar resenhas estruturadas.',
    problema:
      'Leitores frequentes acabam fragmentando listas de leitura, citações e avaliações entre notas soltas e aplicativos lentos ou poluídos, dificultando o acompanhamento consistente das metas anuais.',
    arquitetura:
      'Arquitetura limpa orientada a domínio com separação clara entre camada de apresentação, regras de negócio e persistência relacional, foco em tipografia editorial, acessibilidade e deploy automatizado.',
    solucao:
      'Experiência fluida de descoberta e organização de livros com filtros rápidos, status de leitura, histórico pessoal de resenhas e interface minimalista pensada para leitura prolongada.',
    stack_tags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Clean Architecture'],
    github_url: 'https://github.com/GuilhermeLopesTavaresDev/Worm-Book',
    demo_path: null,
    health_service_key: null,
    destaque: true,
    ordem: 3,
  },
];
