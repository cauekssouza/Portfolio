export interface SkillCategory {
  title: string;
  key: "frontend" | "backend" | "data" | "ai" | "cloud";
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  activities: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  repositoryUrl?: string;
  stack: string[];
}

export const profile = {
  name: "Cauê Souza",
  headline:
    "Software Engineer | Dev Fullstack | Python, Go, TypeScript, Angular, Vue, React, n8n & AWS",
  location: "Curitiba, Paraná, Brasil",
  email: "cauekssouza@gmail.com",
  avatarUrl: "/lovable-uploads/f7aaf314-38ba-4911-bdc8-513a88d7abbb.png",
  links: {
    linkedin: "https://www.linkedin.com/in/cauekssouza",
    github: "https://github.com/cauekssouza",
    awsBuilder: "https://builder.aws.com",
  },
  summary:
    "Sou Desenvolvedor Full Stack e Engenheiro de Software pela PUCPR, em Curitiba. No Chaves na Mão, trabalho com funcionalidades web, integrações de APIs REST, bancos de dados PostgreSQL e automações com n8n e agentes de IA. Em um dos meus projetos, conectei ao SonarQube para classificar e remediar vulnerabilidades em mais de 450 repositórios.",
  highlights: ["Vue.js", "Angular", "LangGraph"],
  skillCategories: [
    {
      title: "Front-end",
      key: "frontend",
      skills: ["React", "TypeScript", "Tailwind CSS", "Vue.js", "Angular"],
    },
    {
      title: "Back-end",
      key: "backend",
      skills: ["Node.js", "Python", "Java", "Spring Boot", "Go", "APIs REST"],
    },
    {
      title: "Dados",
      key: "data",
      skills: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB"],
    },
    {
      title: "IA & Automação",
      key: "ai",
      skills: ["n8n", "LangGraph", "Agentes de IA"],
    },
    {
      title: "Cloud",
      key: "cloud",
      skills: ["AWS"],
    },
  ] as SkillCategory[],
  experiences: [
    {
      company: "Chaves na Mão",
      role: "Estagiário de inteligência artificial e automação de processos",
      period: "Fevereiro de 2026 - Presente",
      location: "Curitiba, Paraná, Brasil",
      activities: [
        "Desenvolvimento e manutenção de funcionalidades web e integrações de APIs REST para as plataformas do portal.",
        "Automação de deploy e de rotinas internas com n8n e agentes de IA.",
        "Modelagem e manutenção de bancos de dados PostgreSQL.",
        "Implantação de novas plataformas e documentação de arquitetura e processos em ambiente ágil.",
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      institution: "Pontifícia Universidade Católica do Paraná (PUCPR)",
      degree: "Bacharelado em Engenharia de Software (Software Engineering)",
      period: "Março de 2023 - Dezembro de 2026",
    },
  ] as EducationItem[],
  certifications: ["Introdução ao Go"],
  languages: [
    { name: "Inglês", level: "Full Professional" },
    { name: "Espanhol", level: "Elementary" },
  ] as LanguageItem[],
  projects: [
    {
      title: "Job Match & Application Copilot",
      description:
        "Copiloto de carreira full-stack com IA para análise de aderência a vagas (LinkedIn, Gupy, etc.) e gestão de candidaturas em português e inglês. Cruza a descrição da vaga com o Perfil Mestre, aponta palavras-chave (ATS) faltantes e rascunha mensagens para recrutadores com respostas em streaming em tempo real.",
      repositoryUrl: "https://github.com/cauekssouza/Agente-IA-de-Vagas",
      stack: [
        "Python",
        "FastAPI",
        "LangGraph",
        "FastMCP",
        "Go",
        "Angular",
        "Vue 3",
        "n8n",
        "Gemini 2.5 Flash",
        "AWS",
      ],
    },
    {
      title: "Chatbot com IA (RAG & Auto-Otimização de Prompt)",
      description:
        "Chatbot com IA que utiliza RAG (Retrieval-Augmented Generation) com Vector Store, integração com APIs externas em tempo real e ciclo de feedback ativo para analisar avaliações do usuário e atualizar dinamicamente o prompt do sistema.",
      repositoryUrl: "https://github.com/cauekssouza/ChatbotIA",
      stack: ["Python", "Gemini API", "RAG", "Vector Store", "Docker"],
    },
    {
      title: "BodyPuzzle",
      description:
        "Aplicação web full-stack para gerenciamento de treinos e rotinas de exercícios.",
      stack: ["React", "Supabase", "Vercel", "Git"],
    },
    {
      title: "ConstructionCon",
      description:
        "Software de gestão de obras no modelo multi-tenant projetado para otimizar a administração de construtoras, centralizando funcionalidades de ERP e CRM para gestão de múltiplos projetos, equipes e clientes em um ambiente unificado.",
      repositoryUrl: "https://github.com/J4kedi/constructioncon",
      stack: [],
    },
    {
      title: "Farmicon",
      description:
        "Aplicação Java para comparar preços de medicamentos em farmácias de Curitiba, com gerenciamento de informações de farmácias, preços atualizados e localização.",
      repositoryUrl: "https://github.com/cauekssouza/Farmicon",
      stack: ["Java"],
    },
    {
      title: "Flavour Hunter (Flavor Stalker)",
      description:
        "Sistema web vinculado à PUCPR (fev. 2024 – jun. 2024) para divulgar estabelecimentos gastronômicos da cidade, promovendo visibilidade a pequenos restaurantes e melhor experiência para turistas.",
      repositoryUrl: "https://github.com/cauekssouza/Flavor_Stalker",
      stack: ["JavaScript", "HTML", "CSS", "PHP", "MySQL"],
    },
    {
      title: "Gerenciador de Tarefas",
      description: "Aplicação para organização e gerenciamento de tarefas.",
      repositoryUrl: "https://github.com/cauekssouza/Gerenciador-deTarefas",
      stack: [],
    },
    {
      title: "Life Runner of Dragons",
      description: "Projeto publicado no GitHub.",
      stack: [],
    },
  ] as ProjectItem[],
} as const;
