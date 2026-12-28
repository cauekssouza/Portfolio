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
        "Assistente de carreira full-stack com IA para análise de aderência a vagas (LinkedIn/Gupy) e gestão de candidaturas em português e inglês. Arquitetura em monorepo com FastMCP (Python), FastAPI + LangGraph (Gemini 2.5 Flash), gateway SSE em Go, interfaces em Angular e Vue 3 e automações via n8n, com deploy planejado em AWS (EC2, Docker Compose, Caddy e Amplify).",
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
      title: "BodyPuzzle",
      description:
        "Aplicação web full-stack para gerenciamento de treinos e rotinas de exercícios.",
      stack: ["React", "Supabase", "Vercel", "Git"],
    },
  ] as ProjectItem[],
} as const;
