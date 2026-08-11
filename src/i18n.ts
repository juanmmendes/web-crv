/**
 * Textos da página nos três idiomas.
 *
 * O português é a fonte: `en` e `es` são tipados como `typeof pt`, então o
 * TypeScript reclama se alguma chave for esquecida numa tradução. Adicionar
 * texto novo em uma língua só passa a ser erro de compilação, não algo que
 * aparece quebrado na tela.
 *
 * `**assim**` vira negrito na renderização (componente Rich).
 */

export type Lang = "pt" | "en" | "es";

export const LANGS: { code: Lang; label: string; title: string }[] = [
  { code: "pt", label: "PT", title: "Português (original)" },
  { code: "en", label: "EN", title: "English" },
  { code: "es", label: "ES", title: "Español" },
];

const pt = {
  htmlLang: "pt-BR",
  docTitle: "Juan Mendes | Automation Developer",

  nav: {
    role: "Automation Developer",
    projects: "Projetos",
    experience: "Experiência",
    education: "Formação",
    contact: "Contato",
    switchLabel: "Idioma",
  },

  hero: {
    role: "Automation Developer • n8n, AI Agents & API Integration",
    bio: "Construo fluxos e agentes autônomos que rodam em produção, integrando APIs, bancos de dados, CRMs e modelos de IA para automatizar processos de ponta a ponta. Hoje faço isso na **Marinho Mendes Advogados**, enquanto curso Sistemas de Informação no UNASP.",
    cta: "Fale comigo",
  },

  contact: {
    title: "Contato e Redes",
    subtitle: "Networking e colaboração",
    email: "E-mail",
    phone: "Telefone",
    discord: "Discord",
    steam: "Steam",
    steamValue: "Perfil",
    copyId: "Copiar ID",
  },

  about: {
    title: "Sobre mim",
    subtitle: "O que eu venho entregando, e o que ainda estou aprendendo",
    bio: "Comecei em suporte e hardware, passei por dados e hoje trabalho ligando sistemas que não foram feitos para conversar entre si. O que me interessa é processo manual virando fluxo que roda sozinho e continua rodando quando ninguém está olhando.",
    deliveries: "Entregas recentes",
    deliveryList: [
      "Fluxos e agentes em **n8n** com OAuth2 e captura multicanal (WhatsApp, Sheets, APIs internas).",
      "APIs **REST** em Node.js/TypeScript sobre **PostgreSQL**, com logs estruturados e filas.",
      "Pipelines de dados e painéis que respondem perguntas de operação.",
    ],
    languages: "Idiomas",
    langList: ["Português (nativo)", "Inglês (conversacional)", "Espanhol (conversacional)"],
    soft: "Soft skills",
    softList: [
      "Comunicação",
      "Colaboração",
      "Resolução de Problemas",
      "Curiosidade Técnica",
      "Atenção a Detalhes",
      "Pensamento Analítico",
    ],
    certs: "Certificações",
    certsFrom: "cursos pela Fundação Bradesco",
    certList: [
      "Administrando Banco de Dados",
      "Implementação de Banco de Dados",
      "Análise de Dados no Power BI",
      "Visualizando Dados no Power BI",
      "Inteligência Artificial e o Novo Contexto da Cultura Digital",
      "IA para seu Novo Emprego: do Currículo à Entrevista",
      "Lei Geral de Proteção de Dados (LGPD)",
      "Segurança em Tecnologia da Informação",
      "SharePoint",
      "Oficina de Língua Portuguesa (Gramática)",
      "Curso Postura e Imagem Profissional",
    ],
  },

  projects: {
    title: "Projetos em Destaque (GitHub)",
    fallbackSubtitle: "Integração via API pública do GitHub",
    repos: "repositórios",
    noDescription: "Sem descrição.",
    updated: "Atualizado",
    rateLimited: "O GitHub limitou as consultas deste endereço por agora.",
    openGithub: "Ver os repositórios no GitHub",
  },

  languagesCard: {
    title: "Linguagens em Evidência",
    subtitle: "Distribuição por repositórios",
    empty: "Sem dados de linguagens disponíveis.",
  },

  experience: {
    title: "Experiência",
    jobs: [
      {
        title: "Desenvolvedor de software na Marinho Mendes Advogados",
        period: "jun/2025 até hoje",
        location: "Campinas/SP",
        bullets: [
          "Arquitetando automações jurídicas com Node.js/TypeScript, PostgreSQL (Supabase) e N8N.",
          "Implementação de arquitetura orientada a eventos e microserviços para otimização operacional.",
          "Stack: Node.js • PostgreSQL • N8N • Docker • RESTful APIs • WebHooks • OAuth 2.0.",
          "Arquitetura: Event Sourcing • DDD • CI/CD • Filas • Integração Multicanal.",
        ],
      },
      {
        title: "Auxiliar administrativo no Condomínio Monterrey Reserva",
        period: "out/2024 a jun/2025",
        location: "Monte Mor/SP",
        bullets: [
          "Atendimento a condôminos e fornecedores; suporte administrativo, financeiro e operacional.",
          "Organização de contratos, relatórios e correspondências; apoio a assembleias e reuniões.",
          "Acompanhamento de serviços terceirizados e rotinas de manutenção das áreas comuns.",
        ],
      },
      {
        title: "Estagiário de TI no UNASP Hortolândia",
        period: "jan/2022 a nov/2024",
        location: "Hortolândia/SP",
        bullets: [
          "Participação em manutenção de sistemas, suporte a hardware/software e atendimento a usuários.",
          "Aplicação prática de conhecimentos e fortalecimento de trabalho em equipe e resolução de problemas.",
        ],
      },
    ],
  },

  stack: {
    title: "Com o que eu construo",
    subtitle: "O que eu utilizo no meu dia a dia",
    groups: ["Automação & IA", "Back-end", "Dados", "Front-end & Infra"],
  },

  services: {
    title: "JotaFlows",
    subtitle: "Meu site de serviços de automação",
    text: "Onde eu atendo quem precisa tirar processo manual do caminho: fluxos em n8n, integrações entre sistemas e agentes de IA rodando em produção.",
  },

  achievements: {
    title: "Conquistas & Números",
    subtitle: "GitHub em tempo real",
    commits: "Commits (12 meses)",
    repos: "Repositórios",
    followers: "Followers",
    since: "No GitHub desde",
  },

  linkedin: {
    title: "LinkedIn",
    subtitle: "Onde eu escrevo sobre o que construo",
    headline: "Automation Developer | n8n, AI Agents & API Integration",
    about:
      "Lá eu publico os bastidores das automações que coloco no ar. Chega junto para trocar ideia. Vamos nos conectar.",
    cta: "Vamos nos conectar",
  },

  blog: {
    title: "Artigos do Blog",
    subtitle: "Textos que escrevi sobre LGPD, segurança e IA. Boa leitura.",
    read: "Ler artigo",
    articles: [
      {
        title: "Ransomware e Vazamento de Dados: como proteger sua organização",
        excerpt:
          "O que acontece depois do sequestro dos dados: do primeiro acesso indevido ao dever de comunicar a ANPD e os titulares.",
        tags: ["Segurança", "LGPD", "Risco"],
      },
      {
        title: "LGPD na Era da IA Generativa: riscos, limites e boas práticas",
        excerpt:
          "Onde a base legal para tratar dados pessoais esbarra em modelos que aprendem com tudo que recebem.",
        tags: ["LGPD", "IA", "Governança"],
      },
      {
        title: "O uso da IA Generativa: como garantir a segurança e a precisão?",
        excerpt:
          "Alucinação de modelo em contexto jurídico não é curiosidade técnica: é risco de peça errada protocolada.",
        tags: ["LGPD", "Compliance"],
      },
      {
        title: "Advocacia & Tecnologia: visão prática",
        excerpt:
          "O que realmente muda na rotina do escritório quando a automação entra, e o que continua sendo trabalho humano.",
        tags: ["Tecnologia", "Prática Jurídica"],
      },
    ],
  },

  education: {
    title: "Formação Acadêmica",
    bachelor: "Bacharelado em Sistemas da Informação (em curso)",
    bachelorAt: "Centro Universitário Adventista de São Paulo, fev/2025 a dez/2028",
    technical: "Técnico Integrado em Ciências da Computação e Informática",
    technicalAt: "Centro Universitário Adventista de São Paulo, jan/2022 a dez/2024",
    tccTitle: "Projeto de TCC: Quick Location (Controle de Acesso por QR Code)",
    tccIntro:
      "Desenvolvi uma plataforma web de **check-in/out por QR Code** com **rastreamento em tempo real**, trilha de auditoria e painéis de presença, com foco em **segurança, escalabilidade e usabilidade**.",
    tccBullets: [
      "**Arquitetura e MVP:** full-stack em **arquitetura MVC** (PHP, Node.js/Express, HTML/CSS/JS, BD relacional) e **MVP já publicado e funcional**, com landing e planos.",
      "**Dados & SQL:** consultas para presença/ausência, entradas sem saída e inconsistências.",
      "**Segurança:** HTTPS, criptografia em repouso (AES-256), MFA, RBAC, logging e monitoramento.",
      "**Mapas & QR:** Leaflet/Google Maps + QRCode.js/ZXing; visualização espacial e rastreio em tempo real.",
      "**Operação & relatórios:** permanência, rotas, áreas visitadas; rotinas administrativas e pontos de instalação de QR.",
    ],
    demo: "Ver site / demo",
  },

  footer: "Feito com muito Red Bull e cuidado.",
};

const en: typeof pt = {
  htmlLang: "en",
  docTitle: "Juan Mendes | Automation Developer",

  nav: {
    role: "Automation Developer",
    projects: "Projects",
    experience: "Experience",
    education: "Education",
    contact: "Contact",
    switchLabel: "Language",
  },

  hero: {
    role: "Automation Developer • n8n, AI Agents & API Integration",
    bio: "I build autonomous workflows and agents that run in production, wiring together APIs, databases, CRMs and AI models to automate business processes end to end. I do that at **Marinho Mendes Advogados**, while studying Information Systems at UNASP.",
    cta: "Get in touch",
  },

  contact: {
    title: "Contact & Networks",
    subtitle: "Networking and collaboration",
    email: "Email",
    phone: "Phone",
    discord: "Discord",
    steam: "Steam",
    steamValue: "Profile",
    copyId: "Copy ID",
  },

  about: {
    title: "About me",
    subtitle: "What I have been shipping, and what I am still learning",
    bio: "I started in IT support and hardware, moved through data, and today I spend my time connecting systems that were never meant to talk to each other. What interests me is a manual process turning into a workflow that runs on its own and keeps running when nobody is watching.",
    deliveries: "Recent work",
    deliveryList: [
      "Workflows and agents in **n8n** with OAuth2 and multichannel capture (WhatsApp, Sheets, internal APIs).",
      "**REST** APIs in Node.js/TypeScript on **PostgreSQL**, with structured logging and queues.",
      "Data pipelines and dashboards that answer real operational questions.",
    ],
    languages: "Languages",
    langList: ["Portuguese (native)", "English (conversational)", "Spanish (conversational)"],
    soft: "Soft skills",
    softList: [
      "Communication",
      "Collaboration",
      "Problem Solving",
      "Technical Curiosity",
      "Attention to Detail",
      "Analytical Thinking",
    ],
    certs: "Certifications",
    certsFrom: "courses from Fundação Bradesco",
    certList: [
      "Database Administration",
      "Database Implementation",
      "Data Analysis in Power BI",
      "Data Visualization in Power BI",
      "Artificial Intelligence and the New Digital Culture",
      "AI for Your Next Job: from Résumé to Interview",
      "Brazilian Data Protection Law (LGPD)",
      "Information Technology Security",
      "SharePoint",
      "Portuguese Language Workshop (Grammar)",
      "Professional Presence and Image",
    ],
  },

  projects: {
    title: "Featured Projects (GitHub)",
    fallbackSubtitle: "Pulled from the public GitHub API",
    repos: "repositories",
    noDescription: "No description.",
    updated: "Updated",
    rateLimited: "GitHub has rate limited requests from this address for now.",
    openGithub: "See the repositories on GitHub",
  },

  languagesCard: {
    title: "Top Languages",
    subtitle: "Distribution across repositories",
    empty: "No language data available.",
  },

  experience: {
    title: "Experience",
    jobs: [
      {
        title: "Software Developer at Marinho Mendes Advogados",
        period: "Jun 2025 to present",
        location: "Campinas, Brazil",
        bullets: [
          "Building legal automations with Node.js/TypeScript, PostgreSQL (Supabase) and N8N.",
          "Event-driven architecture and microservices to streamline operations.",
          "Stack: Node.js • PostgreSQL • N8N • Docker • RESTful APIs • WebHooks • OAuth 2.0.",
          "Architecture: Event Sourcing • DDD • CI/CD • Queues • Multichannel Integration.",
        ],
      },
      {
        title: "Administrative Assistant at Condomínio Monterrey Reserva",
        period: "Oct 2024 to Jun 2025",
        location: "Monte Mor, Brazil",
        bullets: [
          "Support for residents and suppliers across administrative, financial and operational routines.",
          "Organised contracts, reports and correspondence; supported meetings and assemblies.",
          "Followed up on outsourced services and maintenance of common areas.",
        ],
      },
      {
        title: "IT Intern at UNASP Hortolândia",
        period: "Jan 2022 to Nov 2024",
        location: "Hortolândia, Brazil",
        bullets: [
          "System maintenance, hardware/software support and end-user assistance.",
          "Hands-on practice that strengthened teamwork and problem solving.",
        ],
      },
    ],
  },

  stack: {
    title: "What I build with",
    subtitle: "What I actually use day to day",
    groups: ["Automation & AI", "Back-end", "Data", "Front-end & Infra"],
  },

  services: {
    title: "JotaFlows",
    subtitle: "My automation services site",
    text: "Where I help people get manual processes out of the way: n8n workflows, system integrations and AI agents running in production.",
  },

  achievements: {
    title: "Numbers",
    subtitle: "Live from GitHub",
    commits: "Commits (12 months)",
    repos: "Repositories",
    followers: "Followers",
    since: "On GitHub since",
  },

  linkedin: {
    title: "LinkedIn",
    subtitle: "Where I write about what I build",
    headline: "Automation Developer | n8n, AI Agents & API Integration",
    about:
      "That is where I post the behind the scenes of the automations I ship. Come say hello. Let's connect.",
    cta: "Let's connect",
  },

  blog: {
    title: "Blog Articles",
    subtitle: "Pieces I wrote on data protection, security and AI. Enjoy.",
    read: "Read article",
    articles: [
      {
        title: "Ransomware and Data Breaches: how to protect your organisation",
        excerpt:
          "What happens after the data is held hostage: from the first unauthorised access to the duty of notifying the regulator and the people affected.",
        tags: ["Security", "Data Protection", "Risk"],
      },
      {
        title: "Data Protection in the Age of Generative AI: risks, limits and good practice",
        excerpt:
          "Where the legal basis for processing personal data collides with models that learn from everything they are fed.",
        tags: ["Data Protection", "AI", "Governance"],
      },
      {
        title: "Using Generative AI: how to ensure security and accuracy?",
        excerpt:
          "Model hallucination in a legal context is not a technical curiosity: it is the risk of filing the wrong document.",
        tags: ["Data Protection", "Compliance"],
      },
      {
        title: "Law & Technology: a practical view",
        excerpt:
          "What actually changes in a law firm's routine when automation arrives, and what remains human work.",
        tags: ["Technology", "Legal Practice"],
      },
    ],
  },

  education: {
    title: "Education",
    bachelor: "BSc in Information Systems (in progress)",
    bachelorAt: "Centro Universitário Adventista de São Paulo, Feb 2025 to Dec 2028",
    technical: "Technical Degree in Computer Science and Computing",
    technicalAt: "Centro Universitário Adventista de São Paulo, Jan 2022 to Dec 2024",
    tccTitle: "Final Project: Quick Location (QR Code Access Control)",
    tccIntro:
      "I built a web platform for **QR code check-in/out** with **real-time tracking**, an audit trail and attendance dashboards, focused on **security, scalability and usability**.",
    tccBullets: [
      "**Architecture and MVP:** full-stack in **MVC architecture** (PHP, Node.js/Express, HTML/CSS/JS, relational DB), with a **working MVP already published**, landing page and plans.",
      "**Data & SQL:** queries for attendance/absence, entries without exit and inconsistencies.",
      "**Security:** HTTPS, encryption at rest (AES-256), MFA, RBAC, logging and monitoring.",
      "**Maps & QR:** Leaflet/Google Maps + QRCode.js/ZXing; spatial view and real-time tracking.",
      "**Operations & reports:** dwell time, routes, areas visited; admin routines and QR installation points.",
    ],
    demo: "View site / demo",
  },

  footer: "Made with a lot of Red Bull and care.",
};

const es: typeof pt = {
  htmlLang: "es",
  docTitle: "Juan Mendes | Automation Developer",

  nav: {
    role: "Automation Developer",
    projects: "Proyectos",
    experience: "Experiencia",
    education: "Formación",
    contact: "Contacto",
    switchLabel: "Idioma",
  },

  hero: {
    role: "Automation Developer • n8n, AI Agents & API Integration",
    bio: "Construyo flujos y agentes autónomos que corren en producción, integrando APIs, bases de datos, CRMs y modelos de IA para automatizar procesos de punta a punta. Hoy lo hago en **Marinho Mendes Advogados**, mientras estudio Sistemas de Información en la UNASP.",
    cta: "Hablemos",
  },

  contact: {
    title: "Contacto y Redes",
    subtitle: "Networking y colaboración",
    email: "Correo",
    phone: "Teléfono",
    discord: "Discord",
    steam: "Steam",
    steamValue: "Perfil",
    copyId: "Copiar ID",
  },

  about: {
    title: "Sobre mí",
    subtitle: "Lo que vengo entregando, y lo que sigo aprendiendo",
    bio: "Empecé en soporte y hardware, pasé por datos y hoy trabajo conectando sistemas que nunca fueron pensados para hablar entre sí. Lo que me interesa es un proceso manual convertido en un flujo que corre solo y sigue corriendo cuando nadie está mirando.",
    deliveries: "Trabajos recientes",
    deliveryList: [
      "Flujos y agentes en **n8n** con OAuth2 y captura multicanal (WhatsApp, Sheets, APIs internas).",
      "APIs **REST** en Node.js/TypeScript sobre **PostgreSQL**, con logs estructurados y colas.",
      "Pipelines de datos y paneles que responden preguntas reales de operación.",
    ],
    languages: "Idiomas",
    langList: ["Portugués (nativo)", "Inglés (conversacional)", "Español (conversacional)"],
    soft: "Habilidades blandas",
    softList: [
      "Comunicación",
      "Colaboración",
      "Resolución de Problemas",
      "Curiosidad Técnica",
      "Atención al Detalle",
      "Pensamiento Analítico",
    ],
    certs: "Certificaciones",
    certsFrom: "cursos de la Fundação Bradesco",
    certList: [
      "Administración de Bases de Datos",
      "Implementación de Bases de Datos",
      "Análisis de Datos en Power BI",
      "Visualización de Datos en Power BI",
      "Inteligencia Artificial y el Nuevo Contexto de la Cultura Digital",
      "IA para tu Nuevo Empleo: del Currículum a la Entrevista",
      "Ley General de Protección de Datos (LGPD)",
      "Seguridad en Tecnología de la Información",
      "SharePoint",
      "Taller de Lengua Portuguesa (Gramática)",
      "Postura e Imagen Profesional",
    ],
  },

  projects: {
    title: "Proyectos Destacados (GitHub)",
    fallbackSubtitle: "Integración vía API pública de GitHub",
    repos: "repositorios",
    noDescription: "Sin descripción.",
    updated: "Actualizado",
    rateLimited: "GitHub limitó las consultas desde esta dirección por ahora.",
    openGithub: "Ver los repositorios en GitHub",
  },

  languagesCard: {
    title: "Lenguajes Destacados",
    subtitle: "Distribución por repositorios",
    empty: "Sin datos de lenguajes disponibles.",
  },

  experience: {
    title: "Experiencia",
    jobs: [
      {
        title: "Desarrollador de software en Marinho Mendes Advogados",
        period: "jun/2025 hasta hoy",
        location: "Campinas, Brasil",
        bullets: [
          "Construyendo automatizaciones jurídicas con Node.js/TypeScript, PostgreSQL (Supabase) y N8N.",
          "Arquitectura orientada a eventos y microservicios para optimizar la operación.",
          "Stack: Node.js • PostgreSQL • N8N • Docker • RESTful APIs • WebHooks • OAuth 2.0.",
          "Arquitectura: Event Sourcing • DDD • CI/CD • Colas • Integración Multicanal.",
        ],
      },
      {
        title: "Auxiliar administrativo en Condomínio Monterrey Reserva",
        period: "oct/2024 a jun/2025",
        location: "Monte Mor, Brasil",
        bullets: [
          "Atención a residentes y proveedores; soporte administrativo, financiero y operativo.",
          "Organización de contratos, informes y correspondencia; apoyo a asambleas y reuniones.",
          "Seguimiento de servicios tercerizados y mantenimiento de las áreas comunes.",
        ],
      },
      {
        title: "Pasante de TI en UNASP Hortolândia",
        period: "ene/2022 a nov/2024",
        location: "Hortolândia, Brasil",
        bullets: [
          "Mantenimiento de sistemas, soporte de hardware/software y atención a usuarios.",
          "Práctica que fortaleció el trabajo en equipo y la resolución de problemas.",
        ],
      },
    ],
  },

  stack: {
    title: "Con qué construyo",
    subtitle: "Lo que uso en el día a día",
    groups: ["Automatización e IA", "Back-end", "Datos", "Front-end e Infra"],
  },

  services: {
    title: "JotaFlows",
    subtitle: "Mi sitio de servicios de automatización",
    text: "Donde ayudo a quien necesita sacar el proceso manual del camino: flujos en n8n, integraciones entre sistemas y agentes de IA en producción.",
  },

  achievements: {
    title: "Números",
    subtitle: "GitHub en tiempo real",
    commits: "Commits (12 meses)",
    repos: "Repositorios",
    followers: "Seguidores",
    since: "En GitHub desde",
  },

  linkedin: {
    title: "LinkedIn",
    subtitle: "Donde escribo sobre lo que construyo",
    headline: "Automation Developer | n8n, AI Agents & API Integration",
    about:
      "Ahí publico el detrás de escena de las automatizaciones que pongo en producción. Pasa a saludar. Conectemos.",
    cta: "Conectemos",
  },

  blog: {
    title: "Artículos del Blog",
    subtitle: "Textos que escribí sobre protección de datos, seguridad e IA. Buena lectura.",
    read: "Leer artículo",
    articles: [
      {
        title: "Ransomware y Filtración de Datos: cómo proteger tu organización",
        excerpt:
          "Qué pasa después del secuestro de los datos: del primer acceso indebido al deber de notificar al regulador y a los titulares.",
        tags: ["Seguridad", "Protección de Datos", "Riesgo"],
      },
      {
        title: "Protección de Datos en la Era de la IA Generativa: riesgos, límites y buenas prácticas",
        excerpt:
          "Dónde la base legal para tratar datos personales choca con modelos que aprenden de todo lo que reciben.",
        tags: ["Protección de Datos", "IA", "Gobernanza"],
      },
      {
        title: "El uso de la IA Generativa: ¿cómo garantizar seguridad y precisión?",
        excerpt:
          "La alucinación del modelo en contexto jurídico no es una curiosidad técnica: es el riesgo de presentar el documento equivocado.",
        tags: ["Protección de Datos", "Cumplimiento"],
      },
      {
        title: "Abogacía y Tecnología: una visión práctica",
        excerpt:
          "Qué cambia de verdad en la rutina del despacho cuando entra la automatización, y qué sigue siendo trabajo humano.",
        tags: ["Tecnología", "Práctica Jurídica"],
      },
    ],
  },

  education: {
    title: "Formación Académica",
    bachelor: "Licenciatura en Sistemas de Información (en curso)",
    bachelorAt: "Centro Universitário Adventista de São Paulo, feb/2025 a dic/2028",
    technical: "Técnico Integrado en Ciencias de la Computación e Informática",
    technicalAt: "Centro Universitário Adventista de São Paulo, ene/2022 a dic/2024",
    tccTitle: "Proyecto Final: Quick Location (Control de Acceso por Código QR)",
    tccIntro:
      "Desarrollé una plataforma web de **check-in/out por código QR** con **rastreo en tiempo real**, registro de auditoría y paneles de asistencia, enfocada en **seguridad, escalabilidad y usabilidad**.",
    tccBullets: [
      "**Arquitectura y MVP:** full-stack en **arquitectura MVC** (PHP, Node.js/Express, HTML/CSS/JS, BD relacional) y **MVP publicado y funcional**, con landing y planes.",
      "**Datos y SQL:** consultas de asistencia/ausencia, entradas sin salida e inconsistencias.",
      "**Seguridad:** HTTPS, cifrado en reposo (AES-256), MFA, RBAC, logging y monitoreo.",
      "**Mapas y QR:** Leaflet/Google Maps + QRCode.js/ZXing; visualización espacial y rastreo en tiempo real.",
      "**Operación e informes:** permanencia, rutas, áreas visitadas; rutinas administrativas y puntos de instalación de QR.",
    ],
    demo: "Ver sitio / demo",
  },

  footer: "Hecho con mucho Red Bull y cuidado.",
};

export const dict: Record<Lang, typeof pt> = { pt, en, es };
