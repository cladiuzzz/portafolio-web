import type { Locale } from "@/context/LanguageContext";
import {
  CERTIFICATIONS,
  EXPERIENCES,
  HERO_METRICS,
  NAV_LINKS,
  PROFILE,
  PROJECT_TABS,
  PROJECTS,
  SERVICES,
  TECH_STACK_GROUPS,
  type CertificationItem,
  type ExperienceItem,
  type HeroMetric,
  type ProfileInfo,
  type ProjectCategory,
  type ProjectItem,
  type ServiceItem,
  type TechStackGroup,
} from "./portfolio";

export interface UiDictionary {
  nav: {
    ariaMain: string;
    ariaMobile: string;
    downloadCv: string;
    checkingCv: string;
    cvDownloading: string;
    goToContact: string;
    demoMobileLabel: string;
  };
  hero: {
    locationPill: string;
    ctaProjects: string;
    ctaContact: string;
    impactHeader: string;
  };
  projects: {
    heading: string;
    subheading: string;
    viewCase: string;
    code: string;
    demoBannerTag: string;
    demoBannerTitle: string;
    demoBannerDesc: string;
    demoBannerCta: string;
    modalChallenge: string;
    modalArchitecture: string;
    modalResults: string;
    modalRepo: string;
    modalConsult: string;
    modalClose: string;
  };
  services: {
    heading: string;
    subheading: string;
    cta: string;
  };
  stack: {
    heading: string;
    subheading: string;
  };
  experience: {
    heading: string;
    subheading: string;
    certificationsHeading: string;
  };
  contact: {
    heading: string;
    subheading: string;
    quickChannelsLabel: string;
    scheduleCall: string;
    whatsappDirect: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitIdle: string;
    submitLoading: string;
    networkError: string;
  };
  footer: {
    tagline: string;
  };
  assistant: {
    launcherLabel: string;
    title: string;
    subtitle: string;
    welcome: string;
    placeholder: string;
    send: string;
    quickPrompts: string[];
  };
}

export interface LocalizedPortfolioContent {
  profile: ProfileInfo;
  navLinks: readonly { href: string; label: string }[];
  heroMetrics: HeroMetric[];
  projectTabs: { id: ProjectCategory; label: string }[];
  projects: ProjectItem[];
  services: ServiceItem[];
  techStack: TechStackGroup[];
  experiences: ExperienceItem[];
  certifications: CertificationItem[];
  ui: UiDictionary;
}

const ES_CONTENT: LocalizedPortfolioContent = {
  profile: PROFILE,
  navLinks: NAV_LINKS,
  heroMetrics: HERO_METRICS,
  projectTabs: PROJECT_TABS,
  projects: PROJECTS,
  services: SERVICES,
  techStack: TECH_STACK_GROUPS,
  experiences: EXPERIENCES,
  certifications: CERTIFICATIONS,
  ui: {
    nav: {
      ariaMain: "Navegación principal",
      ariaMobile: "Navegación móvil",
      downloadCv: "Descargar CV",
      checkingCv: "Verificando...",
      cvDownloading:
        "Descargando Claudio_Espinoza_CV.pdf — si no inicia automáticamente, haz clic nuevamente.",
      goToContact: "Ir a Contacto →",
      demoMobileLabel: "Demo en Vivo: OpsPulse BI",
    },
    hero: {
      locationPill: "Claudio Espinoza · Lima, Perú",
      ctaProjects: "Ver Proyectos",
      ctaContact: "Contactar",
      impactHeader: "RESUMEN DE IMPACTO",
    },
    projects: {
      heading: "Proyectos Destacados",
      subheading:
        "Casos reales de software full-stack, ingeniería de datos y automatización construidos para operaciones industriales y empresas. Haz clic en cualquier proyecto para explorar el reto técnico, la arquitectura y los resultados.",
      viewCase: "Ver Caso",
      code: "Código",
      demoBannerTag: "DEMO INTERACTIVA EN VIVO · DUCKDB-WASM",
      demoBannerTitle:
        "OpsPulse BI — Analizador Interactivo de OTs & Cumplimiento SLA",
      demoBannerDesc:
        "Laboratorio analítico en vivo para explorar 5,000 OTs, Pareto 80/20 de causas raíz, SQL y medidas DAX directamente en tu navegador.",
      demoBannerCta: "Abrir Demo en Vivo",
      modalChallenge: "01 · Reto Técnico y de Negocio",
      modalArchitecture: "02 · Arquitectura e Implementación",
      modalResults: "03 · Resultados Cuantificables",
      modalRepo: "Ver Repositorio",
      modalConsult: "Consultar solución similar",
      modalClose: "Cerrar caso de estudio",
    },
    services: {
      heading: "Servicios & Consultoría B2B",
      subheading:
        "Soluciones llave en mano para empresas que necesitan modernizar reportes, digitalizar operaciones de campo o integrar inteligencia artificial con datos reales.",
      cta: "Solicitar diagnóstico",
    },
    stack: {
      heading: "Stack Tecnológico",
      subheading:
        "Tecnologías aplicadas en producción para construir sistemas full-stack mantenibles, pipelines ETL confiables y modelos analíticos de alto impacto.",
    },
    experience: {
      heading: "Experiencia y Formación",
      subheading:
        "Trayectoria liderando sistemas de control operativo, ingeniería full-stack, plataformas de datos con IA y modelos analíticos en Power BI y SQL.",
      certificationsHeading: "Formación & Certificaciones",
    },
    contact: {
      heading: "Hablemos de tu próximo proyecto",
      subheading:
        "Disponible para roles de Ingeniería de Software / Datos, consultoría en Power BI & ETL, desarrollo Full-Stack y automatización de procesos operativos. Respondo en menos de 24 horas hábiles.",
      quickChannelsLabel: "CANALES DIRECTOS",
      scheduleCall: "Agendar llamada",
      whatsappDirect: "Escribir por WhatsApp",
      nameLabel: "Nombre completo",
      namePlaceholder: "Ej. María Fernández",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "maria@empresa.com",
      subjectLabel: "Asunto o tipo de proyecto",
      subjectPlaceholder:
        "Ej. Sistema web a medida, tablero Power BI o automatización ETL",
      messageLabel: "Mensaje",
      messagePlaceholder:
        "Cuéntame brevemente los objetivos técnicos, plazos o el rol disponible.",
      submitIdle: "Enviar Mensaje",
      submitLoading: "Enviando...",
      networkError:
        "No se pudo conectar con el servidor. Intenta nuevamente en unos segundos.",
    },
    footer: {
      tagline: "Ingeniería de Sistemas, Full-Stack & Data / BI",
    },
    assistant: {
      launcherLabel: "Preguntar sobre Claudio",
      title: "Asistente IA del Portafolio",
      subtitle: "Basado en el perfil y casos reales de Claudio",
      welcome:
        "¡Hola! Soy el asistente técnico del portafolio de Claudio Espinoza. Pregúntame sobre su experiencia en Full-Stack, Power BI, Python/SQL/DuckDB, Chatbots IA o sus casos de estudio.",
      placeholder: "Ej. ¿Qué experiencia tiene en Power BI y FastAPI?",
      send: "Enviar",
      quickPrompts: [
        "¿Qué experiencia tiene en Power BI y SQL?",
        "Resumen de proyectos de mayor impacto",
        "¿Cuál es su stack Full-Stack e IA?",
        "¿Cómo contactarlo o descargar su CV?",
      ],
    },
  },
};

const EN_CONTENT: LocalizedPortfolioContent = {
  profile: {
    ...PROFILE,
    roleTitle:
      "Systems Engineer | Full-Stack Developer & Data Analytics / BI Specialist",
    heroHeadline:
      "Software engineering, data analytics, and automation built for measurable impact.",
    heroSummary:
      "Licensed Systems Engineer (UNAC, Top Third), Full-Stack Developer, and Data / BI Specialist. I design production web applications, Python/SQL/DuckDB ETL pipelines, and Power BI semantic models that eliminate operational friction and turn raw data into decisions.",
    availabilityLabel: "Available for projects & consulting",
    location: "Lima, Peru · UTC-5 Timezone",
    cvNotice:
      "The file /cv.pdf is not uploaded yet. Request the latest resume via the Contact section or at claudio.snaida18@gmail.com.",
  },
  navLinks: [
    { href: "#inicio", label: "Home" },
    { href: "#proyectos", label: "Projects" },
    { href: "#servicios", label: "Services" },
    { href: "#stack", label: "Tech Stack" },
    { href: "#experiencia", label: "Experience" },
    { href: "#contacto", label: "Contact" },
  ],
  heroMetrics: [
    {
      id: "experience",
      label: "Systems engineering, software delivery & operational analytics",
      tag: "FULL-STACK & DATA / BI",
      tagAccent: "primary",
      value: "+5 yrs",
      valueAccent: "surface",
    },
    {
      id: "systems",
      label: "Web apps, ETL pipelines & corporate solutions deployed",
      tag: "PRODUCTION DEPLOYMENTS",
      tagAccent: "secondary",
      value: "+15",
      valueAccent: "secondary",
    },
    {
      id: "work-orders",
      label: "Work orders & operational processes tracked in BI / SQL",
      tag: "POWER BI · SQL · DUCKDB",
      tagAccent: "secondary",
      value: "+11,000",
      valueAccent: "surface",
    },
  ],
  projectTabs: [
    { id: "all", label: "All" },
    { id: "fullstack", label: "Full-Stack Web" },
    { id: "data", label: "Data & BI" },
    { id: "automation", label: "Automation" },
  ],
  projects: [
    {
      ...PROJECTS[0],
      categoryLabel: "FULL-STACK WEB · DATA & BI",
      title: "Maintenance Reporting & Work-Order Planning Platform",
      description:
        "End-to-end platform for a large-scale Energy & Facility Management operation. Login-free QR field capture (<45s), HTML5 Canvas image compression (<250 KB), sign-off tracking, and 1-click Power BI sync.",
      metricText: "-95% capture time · +11,000 WOs",
      caseStudy: {
        sector: "Industrial Operations · Energy & Facility Management",
        challenge:
          "Maintenance tickets arrived scattered across email, WhatsApp, and radio calls, taking 10–25 minutes per report, causing SharePoint Excel concurrency locks, and forcing manual copy-paste updates for Power BI.",
        architecture: [
          "Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS with TanStack Table and Recharts.",
          "Login-free QR field reporting (/reporte-publico) with automatic location prefill and client-side HTML5 Canvas image compression (<250 KB) for low-bandwidth industrial sites.",
          "Real-time Firestore NoSQL database with RBAC AuthGuard (Admin, Planner, Requester), Bcrypt hashing, and automated Man-Hour (MH) and management-week calculations.",
          "In-memory SheetJS OpenXML engine + standard M365 Power Automate bridge ($0 extra licensing) updating SharePoint backlog and refreshing executive Power BI dashboards.",
        ],
        results: [
          {
            metric: "-95% reporting time",
            detail: "Cut from 10–25 minutes down to under 45 seconds via mobile QR.",
          },
          {
            metric: "+11,000 WOs tracked",
            detail:
              "Historical work orders + live backlog feeding executive Power BI reporting.",
          },
          {
            metric: "$0 extra licenses",
            detail:
              "Serverless architecture using standard M365 connectors without Premium fees.",
          },
          {
            metric: "Audited Sign-Off (1–5 ★)",
            detail:
              "Public tracking timeline with client rating or automatic rework reopening.",
          },
        ],
      },
    },
    {
      ...PROJECTS[1],
      categoryLabel: "DATA & BI · AUTOMATION",
      title: "Offline CMMS & Automated Weekly Executive Reporting",
      description:
        "Offline Python + SQLite engine managing weekly scheduling and backlog traceability across +5,900 work orders. Ingests validated Excel workbooks, automates backlog rollover, and builds 16:9 PPTX decks in 1 click.",
      metricText: "+5,900 WOs · 1-click 16:9 PPTX",
      caseStudy: {
        sector: "Industrial Maintenance Control (Offline Site Environment)",
        challenge:
          "In remote sites without reliable internet, consolidating weekly spreadsheets for Friday executive reviews took hours of manual chart building, introduced typing errors, and obscured Week N-1 → N backlog recovery.",
        architecture: [
          "Error-proof Excel field template with dropdown validations, conditional alerts, and protected formulas.",
          "Python ETL pipeline normalizing field spreadsheets into a portable SQLite relational database (+5,900 WOs).",
          "Automated backlog rollover engine (Week N-1 → N) enforcing root-cause taxonomy for deferred tasks.",
          "Multi-threaded local Python web server + native python-pptx and Matplotlib generator creating executive 16:9 slides and standalone HTML dashboards completely offline.",
        ],
        results: [
          {
            metric: "+5,900 WOs centralized",
            detail:
              "100% offline SQLite relational store with instant queries and single-file backup.",
          },
          {
            metric: "100% backlog traceability",
            detail:
              "Automated cross-check between prior-week carryovers and weekly completion.",
          },
          {
            metric: "1-click PPTX + HTML",
            detail:
              "Eliminated manual slide assembly and chart formatting for management meetings.",
          },
        ],
      },
    },
    {
      ...PROJECTS[2],
      categoryLabel: "FULL-STACK WEB · AUTOMATION",
      title: "Omnichannel Conversational AI Agent — Sales & Inventory",
      description:
        "Autonomous customer-service and multi-product sales chatbot connected to Meta Messenger. Combines OpenAI Function Calling, Qdrant vector RAG, and ACID transactions in MySQL 8 without rigid numeric menus.",
      metricText: "3 AI Tools · ACID TX · Messenger",
      caseStudy: {
        sector: "Retail / Hardware Commerce & Omnichannel AI Support",
        challenge:
          "Traditional menu-based bots frustrate shoppers asking in natural language about multiple products or store policies, while ungrounded LLMs risk hallucinating prices or overselling inventory without transactional locks.",
        architecture: [
          "Layered Node.js + Express REST API & Webhook (routes, controllers, services, repositories, middlewares) with Helmet, CORS, Rate Limiting, and Zod schema validation.",
          "Autonomous OpenAI Function Calling orchestrator invoking 3 tools: buscar_faq (1536D embeddings in Qdrant Vector DB), consultar_stock_productos (multi-item matching in MySQL 8), and registrar_pedido (ACID transaction with SELECT ... FOR UPDATE).",
          "Official Meta Messenger integration (Graph API v21.0): GET /webhook verification, immediate 200 OK ACK with async processing, HMAC-SHA256 verification (X-Hub-Signature-256), mid deduplication, and typing indicators.",
          "Persistent conversation memory per sender_id in MySQL 8, strict anti-hallucination fallback, Docker Compose setup (MySQL 8 + Qdrant), and automated unit + HTTP integration test suite (node:test + Supertest).",
        ],
        results: [
          {
            metric: "0% overselling (ACID)",
            detail:
              "Pessimistic row locking (SELECT FOR UPDATE) validating stock and issuing unique order codes.",
          },
          {
            metric: "Grounded RAG (0% guesses)",
            detail:
              "Qdrant semantic threshold search paired with strict fallback when verified data is absent.",
          },
          {
            metric: "Multi-item natural orders",
            detail:
              "Real-time stock checks, subtotals, and conversational checkout without rigid menus.",
          },
          {
            metric: "Meta HMAC Security",
            detail:
              "Cryptographic X-Hub-Signature-256 validation, deduplication, and automated tests.",
          },
        ],
      },
    },
    {
      ...PROJECTS[3],
      categoryLabel: "FULL-STACK WEB · AUTOMATION",
      title: "Alfa Intelligence Core — AI Media Monitoring Platform",
      description:
        "Containerized corporate intelligence platform for automated news ingestion, Gemini AI classification and summarization, JWT editorial curation, interactive geospatial maps, and automated PDF executive briefings.",
      metricText: "ETL + AI + Automated PDF Briefing",
      caseStudy: {
        sector: "Corporate Intelligence & Strategic Advisory",
        challenge:
          "Daily monitoring of digital newspapers and portals required hours of repetitive reading, manual filtering, executive summarizing, and PDF layout formatting.",
        architecture: [
          "Docker Compose multi-container stack combining PostgreSQL 15, Python/FastAPI REST API, and React 19 + Vite + Tailwind v4 frontend.",
          "Async web scrapers (httpx, Trafilatura, BeautifulSoup, Apify) discovering clean article content and removing duplicates.",
          "Google Gemini AI semantic analysis for categorization, impact tagging, and summarization behind JWT-authenticated editorial approval.",
          "Leaflet geospatial maps and Recharts analytics paired with on-demand PDF report generation via Jinja2 + WeasyPrint.",
        ],
        results: [
          {
            metric: "100% Dockerized E2E",
            detail:
              "Reproducible multi-service deployment for DB, async backend, and analytics UI.",
          },
          {
            metric: "Human-in-the-loop AI",
            detail:
              "Automated tagging and executive summaries reviewed before client distribution.",
          },
          {
            metric: "Instant PDF Briefings",
            detail:
              "Programmatic corporate PDF generation directly from approved articles.",
          },
        ],
      },
    },
    {
      ...PROJECTS[4],
      categoryLabel: "FULL-STACK WEB",
      title: "MELARQ Studio Lima — Pitch Deck & Real-Time Estimator",
      description:
        "Dual-mode Next.js commercial platform: printable 16:9 investor pitch deck + B2C/B2B website featuring a real-time custom cabinetry cost estimator and direct WhatsApp lead capture.",
      metricText: "Real-Time Estimator · Dual Mode",
      caseStudy: {
        sector: "Interior Architecture & Custom Cabinetry (B2C / B2B)",
        challenge:
          "Prospective buyers asked for rough quotes without sharing dimensions or finishes, creating slow back-and-forth chats before qualifying project budget fit.",
        architecture: [
          "Modular Next.js (App Router) and TypeScript architecture switching seamlessly between an executive 16:9 Pitch Deck and a commercial storefront.",
          "Client-side interactive estimator computing price ranges by furniture type, dimensions, and material specs (18mm RH melamine, Soft-Close hardware).",
          "Contextual WhatsApp funnel pre-filling dimensions and estimated budget alongside local SEO optimization.",
        ],
        results: [
          {
            metric: "2 apps in 1 codebase",
            detail:
              "Investor deck and commercial configurator sharing design tokens and data.",
          },
          {
            metric: "Pre-qualified leads",
            detail:
              "Prospects arrive on WhatsApp with dimensions, finishes, and budget defined.",
          },
          {
            metric: "Fast mobile UX",
            detail: "Lightweight responsive interface tuned for mobile ad traffic.",
          },
        ],
      },
    },
    {
      ...PROJECTS[5],
      categoryLabel: "AUTOMATION",
      title: "Automated IT Fleet Telemetry & Health Audit Pipeline",
      description:
        "Zero-dependency Python pipeline consolidating multi-workstation telemetry (SMART disk health, free storage, battery wear cycles, domain/firewall posture, and system logs) into severity-ranked HTML audit reports.",
      metricText: "Multi-asset audit + preventive plan",
      caseStudy: {
        sector: "IT Infrastructure & Corporate Endpoint Governance",
        challenge:
          "Auditing dozens of workstations required inspecting fragmented CSV/HTML dumps per device, risking missed SMART disk warnings, unmanaged endpoints, or disabled firewalls.",
        architecture: [
          "Standardized field collection scripts emitting structured inventory, system health, and battery datasets per workstation.",
          "Pure Python ETL engine joining datasets by hostname and evaluating deterministic severity rules (critical, warning, ok).",
          "Automated HTML health matrix generator with visual alerts and quarterly/annual preventive maintenance schedules.",
        ],
        results: [
          {
            metric: "Early SMART detection",
            detail:
              "Instant flags for drives <10% free, unhealthy disks, and batteries >1,000 cycles.",
          },
          {
            metric: "Security posture visibility",
            detail:
              "Automatic alerts for out-of-domain hosts and disabled firewall profiles.",
          },
          {
            metric: "Seconds to regenerate",
            detail:
              "Repeatable executive audit report after every field inventory run.",
          },
        ],
      },
    },
    {
      ...PROJECTS[6],
      categoryLabel: "DATA & BI · AUTOMATION",
      title: "RAG Analyzer Pro — Hybrid Document AI + Analytics",
      description:
        "Hybrid PDF document intelligence app combining local HuggingFace embeddings, LangChain LCEL, Gemini API, and interactive Plotly charts for semantic Q&A and key-term profiling.",
      metricText: "Local embeddings + Real-time RAG",
      caseStudy: {
        sector: "Document Intelligence & Applied Generative AI",
        challenge:
          "Reviewing lengthy technical manuals, RFPs, or compliance PDFs consumes hours of manual reading, while cloud-only RAG stacks incur recurring embedding costs.",
        architecture: [
          "PyPDF + Pandas + Plotly analytics module profiling document vocabulary before LLM querying.",
          "Hybrid RAG pipeline using RecursiveCharacterTextSplitter (1,000-char chunks, 200 overlap) and local HuggingFace embeddings (all-MiniLM-L6-v2) in an in-memory vector store.",
          "Declarative LangChain LCEL chain powered by Gemini for strictly context-grounded answers in a clean Streamlit UI.",
        ],
        results: [
          {
            metric: "$0 embedding cost",
            detail:
              "100% local vectorization with HuggingFace eliminating external embedding quotas.",
          },
          {
            metric: "Analytics + Q&A unified",
            detail:
              "Combines quantitative concept charts (Plotly) with grounded semantic search.",
          },
          {
            metric: "Ready to scale",
            detail:
              "Designed to evolve into multi-PDF vendor quote comparison and Excel export.",
          },
        ],
      },
    },
  ],
  services: [
    {
      id: "bi-automation",
      tag: "BUSINESS INTELLIGENCE & ETL",
      title: "Power BI Dashboards & Reporting Automation",
      description:
        "I turn slow spreadsheets and manual weekly reports into optimized Power BI semantic models (DAX / TMDL) and automated Python, SQL, and DuckDB ETL pipelines.",
      deliverables: [
        "Star-schema modeling and optimized DAX measures",
        "Automated SharePoint / SQL Server / ERP data flows",
        "Live executive dashboards or 1-click PPTX decks",
      ],
      accent: "secondary",
      icon: "speed",
      prefillSubject:
        "Power BI consulting, data modeling, and ETL automation",
    },
    {
      id: "fullstack-systems",
      tag: "CUSTOM FULL-STACK SOFTWARE",
      title: "Operational Portals & B2B Web Apps",
      description:
        "I architect and deploy fast, secure web platforms for operational tracking, inventory control, interactive quote estimators, and corporate REST APIs.",
      deliverables: [
        "Next.js + TypeScript + Tailwind or FastAPI / Node.js",
        "RBAC security, SQL/NoSQL databases & Docker",
        "Production deployment on Vercel or Linux VPS",
      ],
      accent: "primary",
      icon: "code",
      prefillSubject:
        "Custom Full-Stack web application or operational portal",
    },
    {
      id: "ai-chatbots",
      tag: "APPLIED AI & OMNICHANNEL",
      title: "AI Agents, Document RAG & Sales Chatbots",
      description:
        "I build autonomous conversational agents with OpenAI/Gemini Tool Calling, Qdrant vector search, and transactional database integration.",
      deliverables: [
        "Meta Messenger, WhatsApp, or Web chat integration",
        "Zero-hallucination RAG over technical PDFs & FAQs",
        "ACID-safe database queries for live stock & orders",
      ],
      accent: "secondary",
      icon: "bolt",
      prefillSubject:
        "AI Chatbot, document RAG, or LLM workflow automation",
    },
  ],
  techStack: [
    {
      ...TECH_STACK_GROUPS[0],
      title: "Frontend & Backend",
      description:
        "Corporate web apps, strongly typed APIs, and full-stack systems engineered for performance, security, and maintainability.",
    },
    {
      ...TECH_STACK_GROUPS[1],
      title: "Databases & ETL",
      description:
        "Relational modeling, embedded columnar analytics, automated ETL pipelines, and real-time cloud persistence.",
    },
    {
      ...TECH_STACK_GROUPS[2],
      title: "Analytics, BI & Cloud",
      description:
        "Power BI semantic models, operational automation, containerized deployments, and applied Generative AI.",
    },
  ],
  experiences: [
    {
      id: "facility-energy-ops",
      role: "Project Coordinator / Maintenance Planner",
      company: "Multinational Facility Management Company (Energy Sector)",
      period: "Sep 2026 — Present",
      periodAccent: "secondary",
      nodeAccent: "primary-container",
      description:
        "Managing CMMS operational workflows, building internal maintenance and logistics control platforms (local DuckDB/Streamlit analytics), and optimizing Power BI semantic models (DAX/TMDL).",
    },
    {
      id: "grupo-alfa",
      role: "IT Area Lead & Full-Stack Developer",
      company: "Grupo Alfa Consultores S.A.C.",
      period: "Feb 2026 — Sep 2026",
      periodAccent: "muted",
      nodeAccent: "secondary",
      description:
        "Architected an AI-powered intelligence platform (FastAPI, PostgreSQL, Docker, Gemini), hardened Linux/SSH/Nginx servers, and automated IT asset health audits.",
    },
    {
      id: "cro-lima-callao",
      role: "Systems Analyst",
      company: "Colegio Regional de Obstetras III Lima-Callao",
      period: "May 2024 — Jan 2026",
      periodAccent: "muted",
      nodeAccent: "secondary",
      description:
        "Developed institutional event and recruitment web platforms (PHP/MySQL/JS), automated mass communications, and led endpoint security migration.",
    },
    {
      id: "spany-sac",
      role: "IT & Warehouse Operations Lead",
      company: "Spany SAC",
      period: "Jan 2024 — May 2024",
      periodAccent: "muted",
      nodeAccent: "outline",
      description:
        "Built inventory control and operational KPI dashboards integrating SQL Server and Power BI for end-to-end stock and dispatch visibility.",
    },
  ],
  certifications: [
    {
      id: "unac-sistemas",
      title: "B.S. in Systems Engineering (Top Third Honors)",
      issuer: "Universidad Nacional del Callao (UNAC)",
      accent: "secondary",
    },
    {
      id: "powerbi-spec",
      title: "Power BI & Semantic BI Modeling Specialization",
      issuer: "DAX · TMDL · Power Automate",
      accent: "secondary",
    },
    {
      id: "sql-server-spec",
      title: "SQL Server & Data Analytics",
      issuer: "Relational Modeling & Advanced Querying",
      accent: "primary",
    },
    {
      id: "python-data-spec",
      title: "Python for Data Analysis",
      issuer: "Pandas · DuckDB · ETL Automation",
      accent: "secondary",
    },
    {
      id: "excel-empresarial",
      title: "Advanced Enterprise Excel",
      issuer: "Operational Control & Automation",
      accent: "muted",
    },
    {
      id: "fullstack-dev",
      title: "Full-Stack Web Development",
      issuer: "Next.js · TypeScript · Java · PHP",
      accent: "primary",
    },
  ],
  ui: {
    nav: {
      ariaMain: "Main navigation",
      ariaMobile: "Mobile navigation",
      downloadCv: "Download CV",
      checkingCv: "Checking...",
      cvDownloading:
        "Downloading Claudio_Espinoza_CV.pdf — click again if it does not start automatically.",
      goToContact: "Go to Contact →",
      demoMobileLabel: "Live Demo: OpsPulse BI",
    },
    hero: {
      locationPill: "Claudio Espinoza · Lima, Peru",
      ctaProjects: "View Projects",
      ctaContact: "Contact Me",
      impactHeader: "IMPACT SUMMARY",
    },
    projects: {
      heading: "Featured Projects",
      subheading:
        "Real-world full-stack software, data engineering, and automation solutions built for industrial operations and businesses. Click any card to inspect the technical challenge, architecture, and measurable results.",
      viewCase: "Case Study",
      code: "Code",
      demoBannerTag: "LIVE INTERACTIVE DEMO · DUCKDB-WASM",
      demoBannerTitle:
        "OpsPulse BI — Interactive Work-Order & SLA Analytics Engine",
      demoBannerDesc:
        "Live analytics lab to query 5,000 work orders, inspect 80/20 root-cause Pareto, run SQL, and explore Power BI DAX measures right in your browser.",
      demoBannerCta: "Open Live Demo",
      modalChallenge: "01 · Business & Technical Challenge",
      modalArchitecture: "02 · Architecture & Implementation",
      modalResults: "03 · Quantifiable Results",
      modalRepo: "View Repository",
      modalConsult: "Discuss a similar solution",
      modalClose: "Close case study",
    },
    services: {
      heading: "B2B Services & Consulting",
      subheading:
        "Turnkey engineering solutions for teams looking to modernize reporting, digitize field operations, or ship AI agents grounded in live business data.",
      cta: "Request a quote",
    },
    stack: {
      heading: "Tech Stack",
      subheading:
        "Production-proven technologies used to deliver maintainable full-stack applications, reliable ETL pipelines, and high-impact analytics.",
    },
    experience: {
      heading: "Experience & Education",
      subheading:
        "Track record leading operational control systems, full-stack web engineering, AI data platforms, and Power BI / SQL analytics models.",
      certificationsHeading: "Education & Specializations",
    },
    contact: {
      heading: "Let's build your next system",
      subheading:
        "Available for Software / Data Engineering roles, Power BI & ETL consulting, Full-Stack development, and operational automation. I reply within 24 business hours.",
      quickChannelsLabel: "DIRECT CHANNELS",
      scheduleCall: "Book a call",
      whatsappDirect: "Chat on WhatsApp",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Alex Rivera",
      emailLabel: "Email address",
      emailPlaceholder: "alex@company.com",
      subjectLabel: "Subject or project type",
      subjectPlaceholder:
        "e.g. Custom web app, Power BI dashboard, or ETL automation",
      messageLabel: "Message",
      messagePlaceholder:
        "Share your technical goals, timeline, or open role briefly.",
      submitIdle: "Send Message",
      submitLoading: "Sending...",
      networkError:
        "Could not reach the server. Please try again in a few seconds.",
    },
    footer: {
      tagline: "Systems Engineering, Full-Stack & Data / BI",
    },
    assistant: {
      launcherLabel: "Ask about Claudio",
      title: "Portfolio AI Assistant",
      subtitle: "Grounded in Claudio's real profile & case studies",
      welcome:
        "Hi! I'm Claudio Espinoza's portfolio assistant. Ask me about his Full-Stack, Power BI, Python/SQL/DuckDB, or AI Chatbot experience and real project metrics.",
      placeholder: "e.g. What is his experience with Power BI and FastAPI?",
      send: "Send",
      quickPrompts: [
        "What is his Power BI & SQL experience?",
        "Summary of highest-impact projects",
        "What is his Full-Stack & AI stack?",
        "How can I contact him or get his CV?",
      ],
    },
  },
};

export function getPortfolioContent(locale: Locale): LocalizedPortfolioContent {
  return locale === "en" ? EN_CONTENT : ES_CONTENT;
}
