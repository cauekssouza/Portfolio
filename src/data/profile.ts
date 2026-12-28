import type { Language } from "@/contexts/language-context";

export interface SkillCategory {
  title: string;
  key: "languages" | "frontend" | "backend" | "data" | "ai" | "tools";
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

export interface CertificationItem {
  title: string;
  issuer?: string;
  workload?: string;
}

export interface LeadershipItem {
  title: string;
  detail: string;
  type: "leadership" | "international";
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

export interface ProfileHighlightCard {
  key: "education" | "experience" | "security" | "languages";
  title: string;
  line1: string;
  line2: string;
}

export interface LocalizedProfile {
  meta: {
    title: string;
  };
  nav: {
    about: string;
    skills: string;
    experience: string;
    projects: string;
    contact: string;
    languageSwitcherLabel: string;
    menuLabel: string;
  };
  hero: {
    headline: string;
    summary: string;
    ctaExperience: string;
    ctaContact: string;
    scrollAriaLabel: string;
    emailLabel: string;
  };
  about: {
    heading: string;
    subheading: string;
    trajectoryHeading: string;
    secondaryParagraph: string;
    highlights: ProfileHighlightCard[];
  };
  skills: {
    heading: string;
    subheading: string;
    topSkillsLabel: string;
  };
  experience: {
    heading: string;
    subheading: string;
    professionalHeading: string;
    educationHeading: string;
    certificationsHeading: string;
    certificationBadge: string;
    leadershipHeading: string;
    languagesHeading: string;
  };
  projects: {
    heading: string;
    subheading: string;
    viewRepository: string;
  };
  contact: {
    heading: string;
    subheading: string;
    infoHeading: string;
    emailLabel: string;
    locationLabel: string;
    connectHeading: string;
    connectDescription: string;
    sendEmailCta: string;
    focusHeading: string;
    focusDescription: string;
  };
  location: string;
  summary: string;
  highlights: string[];
  skillCategories: SkillCategory[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  leadership: LeadershipItem[];
  languages: LanguageItem[];
  projects: ProjectItem[];
}

export const profileBase = {
  shortName: "Cauê Souza",
  fullName: "Cauê Klosoviski Stadler de Souza",
  email: "cauekssouza@gmail.com",
  avatarUrl: "/lovable-uploads/f7aaf314-38ba-4911-bdc8-513a88d7abbb.png",
  links: {
    linkedin: "https://www.linkedin.com/in/cauekssouza",
    github: "https://github.com/cauekssouza",
    awsBuilder: "https://builder.aws.com",
  },
} as const;

export const profileData: Record<Language, LocalizedProfile> = {
  pt: {
    meta: {
      title: "Cauê Souza | Engenheiro de Software & Desenvolvedor Full Stack",
    },
    nav: {
      about: "Sobre",
      skills: "Competências",
      experience: "Experiência",
      projects: "Projetos",
      contact: "Contato",
      languageSwitcherLabel: "Selecionar idioma",
      menuLabel: "Abrir menu de navegação",
    },
    hero: {
      headline:
        "Engenheiro de Software | Desenvolvedor Full Stack | React, TypeScript, Node.js, Python, Java & n8n",
      summary:
        "Engenheiro de Software pela PUCPR e Desenvolvedor Full Stack atuando em aplicações web de alto tráfego, APIs RESTful, PostgreSQL, automações com n8n e agentes de IA.",
      ctaExperience: "Ver Experiência",
      ctaContact: "Entrar em Contato",
      scrollAriaLabel: "Ir para Sobre Mim",
      emailLabel: "E-mail",
    },
    about: {
      heading: "Sobre Mim",
      subheading:
        "Engenharia de Software, desenvolvimento Full Stack e automação inteligente com foco em performance e impacto real.",
      trajectoryHeading: "Minha Trajetória",
      secondaryParagraph:
        "Comprometido com Clean Code, arquitetura modular de componentes e entregas consistentes — combinando engenharia web moderna, segurança de aplicações e automação inteligente de processos.",
      highlights: [
        {
          key: "education",
          title: "Formação",
          line1: "Eng. de Software",
          line2: "PUCPR (Conclusão: 2026)",
        },
        {
          key: "experience",
          title: "Atuação Atual",
          line1: "Chaves na Mão LTDA",
          line2: "IA & Automação",
        },
        {
          key: "security",
          title: "Segurança em Escala",
          line1: "+450 Repositórios",
          line2: "SonarQube & CWEs",
        },
        {
          key: "languages",
          title: "Idiomas",
          line1: "Inglês Avançado",
          line2: "Espanhol Básico",
        },
      ],
    },
    skills: {
      heading: "Competências & Stack",
      subheading:
        "Tecnologias, linguagens, arquiteturas e ferramentas que utilizo para construir aplicações web escaláveis e automações com IA",
      topSkillsLabel: "Principais Destaques:",
    },
    experience: {
      heading: "Experiência, Formação & Qualificações",
      subheading:
        "Trajetória profissional, formação acadêmica, certificações, liderança, vivências internacionais e idiomas",
      professionalHeading: "Experiência Profissional",
      educationHeading: "Formação Acadêmica",
      certificationsHeading: "Certificações & Cursos",
      certificationBadge: "Certificado",
      leadershipHeading: "Liderança & Experiência Internacional",
      languagesHeading: "Idiomas",
    },
    projects: {
      heading: "Projetos em Destaque",
      subheading:
        "Projetos full-stack, automação, segurança de código e inteligência artificial",
      viewRepository: "Ver Repositório",
    },
    contact: {
      heading: "Vamos Conversar?",
      subheading:
        "Estou aberto a conexões, troca de ideias sobre engenharia de software, automação com IA e novos desafios técnicos.",
      infoHeading: "Contato & Links",
      emailLabel: "E-mail",
      locationLabel: "Localização",
      connectHeading: "Conecte-se comigo",
      connectDescription:
        "Quer conversar sobre desenvolvimento Full Stack, integrações de APIs RESTful, automação com n8n, agentes de IA com LangGraph ou soluções em AWS? Envie um e-mail ou me chame no LinkedIn.",
      sendEmailCta: "Enviar E-mail",
      focusHeading: "Áreas de Atuação",
      focusDescription:
        "Engenharia de Software Full Stack com foco em aplicações web modernas (React.js, TypeScript, Vue.js, Angular), serviços back-end escaláveis (Node.js, Python, Java/Spring Boot), bancos de dados relacionais e não relacionais, automação de processos com n8n, agentes de IA com LangGraph e Cloud AWS.",
    },
    location: "Curitiba, PR",
    summary:
      "Engenheiro de Software formado pela PUCPR e Desenvolvedor Full Stack, com experiência prática em IA e automação no Chaves na Mão, atuando na evolução e manutenção de aplicações web de alto tráfego. Domínio no desenvolvimento front-end com React.js e TypeScript, serviços back-end em Node.js e integração de APIs RESTful conectadas a bancos relacionais e não relacionais, além de automações com IA e n8n. Orientado a Clean Code, arquitetura modular de componentes e metodologias ágeis, com foco em performance e experiência do usuário.",
    highlights: ["JavaScript", "n8n", "Python", "Java"],
    skillCategories: [
      {
        title: "Linguagens",
        key: "languages",
        skills: ["JavaScript", "TypeScript", "Python", "Java", "PHP"],
      },
      {
        title: "Front-end",
        key: "frontend",
        skills: [
          "React.js",
          "Vite",
          "HTML5",
          "CSS3",
          "Tailwind CSS",
          "Styled Components",
          "Vue.js",
          "Angular",
        ],
      },
      {
        title: "Back-end & Arquitetura",
        key: "backend",
        skills: [
          "Node.js",
          "Spring Boot",
          "APIs RESTful",
          "Arquitetura Modular",
          "Clean Code",
        ],
      },
      {
        title: "Bancos de Dados",
        key: "data",
        skills: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB"],
      },
      {
        title: "IA & Automação",
        key: "ai",
        skills: ["n8n", "LangGraph"],
      },
      {
        title: "Ferramentas & Métodos",
        key: "tools",
        skills: [
          "Git/GitHub",
          "Vercel",
          "AWS",
          "Figma",
          "Power BI",
          "Scrum",
          "Kanban",
        ],
      },
    ],
    experiences: [
      {
        company: "Chaves na Mão LTDA",
        role: "Estagiário de IA e Automação",
        period: "Fev/2026 - Atual",
        location: "Curitiba, PR",
        activities: [
          "Desenvolvimento e manutenção de funcionalidades web e integrações de APIs RESTful para suporte às plataformas do portal.",
          "Implantação de novas plataformas tecnológicas e automação de processos de deploy e rotinas internas utilizando fluxos no n8n.",
          "Modelagem, atualização e manutenção de bancos de dados PostgreSQL, assegurando integridade e consistência de dados quantitativos e qualitativos.",
          "Apoio ao gerenciamento de projetos ágeis, alinhamentos técnicos entre equipes e documentação de arquitetura e processos.",
        ],
      },
    ],
    education: [
      {
        institution: "Pontifícia Universidade Católica do Paraná (PUCPR)",
        degree: "Bacharelado em Engenharia de Software",
        period: "Conclusão: 2026",
      },
    ],
    certifications: [
      {
        title: "Ciência da Computação",
        issuer: "Harvard / Fundação Estudar",
        workload: "70h",
      },
      {
        title: "React, Spring Boot 3 e PostgreSQL",
        issuer: "Alura",
        workload: "32h",
      },
      {
        title: "Gestão de Projetos e Métodos Ágeis",
        issuer: "Santander Open Academy",
      },
      {
        title: "Introdução ao Go",
      },
    ],
    leadership: [
      {
        title: "Representante de Turma na PUCPR",
        detail: "2023–2024",
        type: "leadership",
      },
      {
        title: "Vivências no exterior",
        detail: "Estados Unidos (2024), Portugal (2024) e Reino Unido (2021)",
        type: "international",
      },
    ],
    languages: [
      { name: "Português", level: "Nativo" },
      { name: "Inglês", level: "Avançado" },
      { name: "Espanhol", level: "Básico" },
    ],
    projects: [
      {
        title: "Job Match & Application Copilot",
        description:
          "Copiloto de carreira full-stack com IA para análise de aderência a vagas (LinkedIn, Gupy) e gestão de candidaturas em PT/EN, com streaming em tempo real.",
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
        title: "Análise de Vulnerabilidades em Código (CWEs)",
        description:
          "Análise de vulnerabilidades (CWEs) em mais de 450 repositórios usando SonarQube e GitHub para identificar e classificar falhas de segurança em PHP.",
        stack: ["SonarQube", "GitHub", "PHP", "CWE"],
      },
      {
        title: "BodyPuzzle",
        description:
          "Aplicação web full stack para gestão de treinos, mobilidade e blocos de aquecimento com arquitetura modular, persistência de dados e deploy contínuo na Vercel.",
        stack: ["React", "Supabase", "Git", "Vercel"],
      },
      {
        title: "Chatbot com IA (RAG & Auto-Otimização de Prompt)",
        description:
          "RAG com Vector Store, APIs externas em tempo real e ciclo de feedback ativo para auto-otimização de prompt.",
        repositoryUrl: "https://github.com/cauekssouza/ChatbotIA",
        stack: ["Python", "Gemini API", "Docker"],
      },
      {
        title: "ConstructionCon",
        description:
          "Software de gestão de obras multi-tenant (ERP e CRM) projetado para centralizar projetos, equipes e clientes em um ambiente unificado.",
        repositoryUrl: "https://github.com/J4kedi/constructioncon",
        stack: [],
      },
      {
        title: "Farmicon — Comparador de Preços",
        description:
          "Aplicação web em Java para comparação de preços de medicamentos e busca de estabelecimentos regionais em Curitiba com APIs e bancos relacionais.",
        repositoryUrl: "https://github.com/cauekssouza/Farmicon",
        stack: ["Java"],
      },
      {
        title: "Flavour Hunter (Flavor Stalker)",
        description:
          "Sistema web PUCPR (fev. 2024 – jun. 2024) para divulgação de estabelecimentos gastronômicos da cidade.",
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
    ],
  },
  en: {
    meta: {
      title: "Cauê Souza | Software Engineer & Full Stack Developer",
    },
    nav: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
      languageSwitcherLabel: "Select language",
      menuLabel: "Toggle navigation menu",
    },
    hero: {
      headline:
        "Software Engineer | Full Stack Developer | React, TypeScript, Node.js, Python, Java & n8n",
      summary:
        "Software Engineer graduated from PUCPR and Full Stack Developer building high-traffic web applications, RESTful APIs, PostgreSQL databases, n8n automations, and AI agents.",
      ctaExperience: "View Experience",
      ctaContact: "Get in Touch",
      scrollAriaLabel: "Go to About Me",
      emailLabel: "Email",
    },
    about: {
      heading: "About Me",
      subheading:
        "Software Engineering, Full Stack development, and intelligent automation focused on performance and real-world impact.",
      trajectoryHeading: "My Background",
      secondaryParagraph:
        "Committed to Clean Code, modular component architecture, and consistent delivery — combining modern web engineering, application security, and intelligent process automation.",
      highlights: [
        {
          key: "education",
          title: "Education",
          line1: "Software Engineering",
          line2: "PUCPR (Graduated: 2026)",
        },
        {
          key: "experience",
          title: "Current Role",
          line1: "Chaves na Mão LTDA",
          line2: "AI & Automation",
        },
        {
          key: "security",
          title: "Security at Scale",
          line1: "450+ Repositories",
          line2: "SonarQube & CWEs",
        },
        {
          key: "languages",
          title: "Languages",
          line1: "Advanced English",
          line2: "Basic Spanish",
        },
      ],
    },
    skills: {
      heading: "Skills & Tech Stack",
      subheading:
        "Languages, frameworks, architectures, and tools I use to build scalable web applications and AI automations",
      topSkillsLabel: "Top Skills:",
    },
    experience: {
      heading: "Experience, Education & Qualifications",
      subheading:
        "Professional background, academic degree, certifications, leadership, international experience, and languages",
      professionalHeading: "Professional Experience",
      educationHeading: "Education",
      certificationsHeading: "Certifications & Courses",
      certificationBadge: "Certified",
      leadershipHeading: "Leadership & International Experience",
      languagesHeading: "Languages",
    },
    projects: {
      heading: "Featured Projects",
      subheading:
        "Full-stack engineering, automation, code security, and artificial intelligence projects",
      viewRepository: "View Repository",
    },
    contact: {
      heading: "Let's Connect?",
      subheading:
        "I'm open to connecting, discussing software engineering, AI automation, and exploring new technical challenges.",
      infoHeading: "Contact & Links",
      emailLabel: "Email",
      locationLabel: "Location",
      connectHeading: "Get in touch",
      connectDescription:
        "Interested in discussing Full Stack development, RESTful API integrations, n8n automation, LangGraph AI agents, or AWS solutions? Send me an email or reach out on LinkedIn.",
      sendEmailCta: "Send Email",
      focusHeading: "Areas of Focus",
      focusDescription:
        "Full Stack Software Engineering focused on modern web applications (React.js, TypeScript, Vue.js, Angular), scalable back-end services (Node.js, Python, Java/Spring Boot), relational and non-relational databases, process automation with n8n, LangGraph AI agents, and AWS Cloud.",
    },
    location: "Curitiba, PR, Brazil",
    summary:
      "Software Engineer graduated from PUCPR and Full Stack Developer with hands-on experience in AI and automation at Chaves na Mão, working on the evolution and maintenance of high-traffic web applications. Proficient in front-end development with React.js and TypeScript, back-end services in Node.js, and RESTful API integrations connected to relational and non-relational databases, as well as AI and n8n automations. Driven by Clean Code, modular component architecture, and agile methodologies, focused on performance and user experience.",
    highlights: ["JavaScript", "n8n", "Python", "Java"],
    skillCategories: [
      {
        title: "Languages",
        key: "languages",
        skills: ["JavaScript", "TypeScript", "Python", "Java", "PHP"],
      },
      {
        title: "Front-end",
        key: "frontend",
        skills: [
          "React.js",
          "Vite",
          "HTML5",
          "CSS3",
          "Tailwind CSS",
          "Styled Components",
          "Vue.js",
          "Angular",
        ],
      },
      {
        title: "Back-end & Architecture",
        key: "backend",
        skills: [
          "Node.js",
          "Spring Boot",
          "RESTful APIs",
          "Modular Architecture",
          "Clean Code",
        ],
      },
      {
        title: "Databases",
        key: "data",
        skills: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB"],
      },
      {
        title: "AI & Automation",
        key: "ai",
        skills: ["n8n", "LangGraph"],
      },
      {
        title: "Tools & Methods",
        key: "tools",
        skills: [
          "Git/GitHub",
          "Vercel",
          "AWS",
          "Figma",
          "Power BI",
          "Scrum",
          "Kanban",
        ],
      },
    ],
    experiences: [
      {
        company: "Chaves na Mão LTDA",
        role: "AI and Automation Intern",
        period: "Feb 2026 - Present",
        location: "Curitiba, PR, Brazil",
        activities: [
          "Development and maintenance of web features and RESTful API integrations supporting the portal's platforms.",
          "Deployment of new technological platforms and automation of deployment processes and internal routines using n8n workflows.",
          "Modeling, updating, and maintaining PostgreSQL databases, ensuring integrity and consistency of quantitative and qualitative data.",
          "Support for agile project management, technical alignment across teams, and architecture/process documentation.",
        ],
      },
    ],
    education: [
      {
        institution: "Pontifícia Universidade Católica do Paraná (PUCPR)",
        degree: "B.Sc. in Software Engineering",
        period: "Graduated: 2026",
      },
    ],
    certifications: [
      {
        title: "Computer Science",
        issuer: "Harvard / Fundação Estudar",
        workload: "70h",
      },
      {
        title: "React, Spring Boot 3 & PostgreSQL",
        issuer: "Alura",
        workload: "32h",
      },
      {
        title: "Project Management & Agile Methods",
        issuer: "Santander Open Academy",
      },
      {
        title: "Introduction to Go",
      },
    ],
    leadership: [
      {
        title: "Class Representative at PUCPR",
        detail: "2023–2024",
        type: "leadership",
      },
      {
        title: "International experience",
        detail: "United States (2024), Portugal (2024), and United Kingdom (2021)",
        type: "international",
      },
    ],
    languages: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "Advanced" },
      { name: "Spanish", level: "Basic" },
    ],
    projects: [
      {
        title: "Job Match & Application Copilot",
        description:
          "Full-stack AI career copilot for job fit analysis (LinkedIn, Gupy) and application management in PT/EN, with real-time streaming.",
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
        title: "Code Vulnerability Analysis (CWEs)",
        description:
          "Vulnerability analysis (CWEs) across 450+ repositories using SonarQube and GitHub to identify and classify security flaws in PHP.",
        stack: ["SonarQube", "GitHub", "PHP", "CWE"],
      },
      {
        title: "BodyPuzzle",
        description:
          "Full-stack web application for managing workouts, mobility, and warm-up blocks with modular architecture, data persistence, and continuous deployment on Vercel.",
        stack: ["React", "Supabase", "Git", "Vercel"],
      },
      {
        title: "AI Chatbot (RAG & Prompt Self-Optimization)",
        description:
          "RAG with Vector Store, real-time external APIs, and an active feedback loop for dynamic prompt self-optimization.",
        repositoryUrl: "https://github.com/cauekssouza/ChatbotIA",
        stack: ["Python", "Gemini API", "Docker"],
      },
      {
        title: "ConstructionCon",
        description:
          "Multi-tenant construction management software (ERP and CRM) designed to centralize projects, teams, and clients in a unified environment.",
        repositoryUrl: "https://github.com/J4kedi/constructioncon",
        stack: [],
      },
      {
        title: "Farmicon — Price Comparator",
        description:
          "Java web application for comparing medication prices and searching local pharmacies in Curitiba using APIs and relational databases.",
        repositoryUrl: "https://github.com/cauekssouza/Farmicon",
        stack: ["Java"],
      },
      {
        title: "Flavour Hunter (Flavor Stalker)",
        description:
          "PUCPR web system (Feb 2024 – Jun 2024) designed to showcase local dining establishments across the city.",
        repositoryUrl: "https://github.com/cauekssouza/Flavor_Stalker",
        stack: ["JavaScript", "HTML", "CSS", "PHP", "MySQL"],
      },
      {
        title: "Task Manager",
        description: "Application for organizing and managing tasks.",
        repositoryUrl: "https://github.com/cauekssouza/Gerenciador-deTarefas",
        stack: [],
      },
      {
        title: "Life Runner of Dragons",
        description: "Project published on GitHub.",
        stack: [],
      },
    ],
  },
};
