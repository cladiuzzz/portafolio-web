export type ProjectCategory = "all" | "fullstack" | "data" | "automation";

export interface ProfileInfo {
  shortName: string;
  fullName: string;
  initials: string;
  roleTitle: string;
  heroHeadline: string;
  heroSummary: string;
  availabilityLabel: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  cvNotice: string;
}

export interface HeroMetric {
  id: string;
  label: string;
  tag: string;
  tagAccent: "primary" | "secondary";
  value: string;
  valueAccent: "surface" | "secondary";
}

export interface ProjectCaseStudy {
  sector: string;
  challenge: string;
  architecture: string[];
  results: {
    metric: string;
    detail: string;
  }[];
}

export interface ProjectItem {
  id: string;
  categories: Exclude<ProjectCategory, "all">[];
  categoryLabel: string;
  categoryAccent: "primary" | "secondary";
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  metricIcon: "trending_up" | "speed" | "bolt" | "savings";
  metricText: string;
  codeUrl?: string;
  demoUrl?: string;
  caseStudy: ProjectCaseStudy;
}

export interface TechStackItem {
  name: string;
  accent: "primary" | "secondary";
}

export interface TechStackGroup {
  id: string;
  title: string;
  description: string;
  icon: "code" | "database" | "cloud_done";
  iconAccent: "primary" | "secondary";
  items: TechStackItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  periodAccent: "secondary" | "muted";
  nodeAccent: "primary-container" | "secondary" | "outline";
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  accent: "secondary" | "primary" | "muted";
}

export interface ServiceItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  deliverables: string[];
  accent: "primary" | "secondary";
  icon: "speed" | "code" | "bolt";
  prefillSubject: string;
}

export const PROFILE: ProfileInfo = {
  shortName: "Claudio Espinoza",
  fullName: "Claudio Roberto Espinoza Misaico",
  initials: "CE",
  roleTitle:
    "Ingeniero de Sistemas | Desarrollador Full-Stack & Especialista en Analítica de Datos / BI",
  heroHeadline:
    "Ingeniería de software, analítica de datos y automatización con impacto medible.",
  heroSummary:
    "Ingeniero de Sistemas Titulado (UNAC), Desarrollador Full-Stack y Especialista en Analítica de Datos / BI. Diseño aplicaciones web en producción, pipelines ETL con Python/SQL/DuckDB y modelos semánticos en Power BI que eliminan fricción operativa y convierten datos en decisiones.",
  availabilityLabel: "Disponible para proyectos y consultoría",
  location: "Lima, Perú · Zona horaria UTC-5",
  email: "claudio.snaida18@gmail.com",
  githubUrl: "https://github.com/cladiuzzz",
  linkedinUrl: "https://www.linkedin.com/in/claudio-espinoza-m",
  cvNotice:
    "El archivo /cv.pdf aún no está cargado en public/cv.pdf. Puedes solicitar el CV actualizado directamente en el formulario de contacto o escribiendo a claudio.snaida18@gmail.com.",
};

export const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#stack", label: "Stack Tecnológico" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#contacto", label: "Contacto" },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "bi-automation",
    tag: "BUSINESS INTELLIGENCE & ETL",
    title: "Dashboards Power BI & Automatización",
    description:
      "Transformo hojas de cálculo lentas y reportes manuales en modelos semánticos en Power BI (DAX / TMDL) y pipelines ETL con Python, SQL y DuckDB.",
    deliverables: [
      "Modelado estrella y medidas DAX optimizadas",
      "Integración automatizada SharePoint / SQL / ERP",
      "Reportes ejecutivos en tiempo real o PPTX en 1 clic",
    ],
    accent: "secondary",
    icon: "speed",
    prefillSubject:
      "Consultoría en Power BI, modelado de datos y automatización ETL",
  },
  {
    id: "fullstack-systems",
    tag: "SOFTWARE FULL-STACK A MEDIDA",
    title: "Portales Operativos & Apps Web",
    description:
      "Diseño y despliego aplicaciones web rápidas y seguras para control operativo, inventarios, cotizadores comerciales y APIs corporativas.",
    deliverables: [
      "Next.js + TypeScript + Tailwind o FastAPI / Node.js",
      "Control de roles, bases de datos SQL/NoSQL y Docker",
      "Despliegue listo para producción en Vercel o VPS Linux",
    ],
    accent: "primary",
    icon: "code",
    prefillSubject:
      "Desarrollo de aplicación web Full-Stack o portal operativo a medida",
  },
  {
    id: "ai-chatbots",
    tag: "IA APLICADA & OMNICANALIDAD",
    title: "Agentes IA, RAG & Chatbots de Ventas",
    description:
      "Implemento asistentes conversacionales con OpenAI/Gemini Tool Calling, búsqueda vectorial (Qdrant) y conexión transaccional a stock y CRM.",
    deliverables: [
      "Integración con Meta Messenger, WhatsApp o web",
      "RAG sobre documentos técnicos/PDFs con 0% alucinaciones",
      "Transacciones seguras contra bases de datos reales",
    ],
    accent: "secondary",
    icon: "bolt",
    prefillSubject:
      "Implementación de Chatbot IA, RAG documental o automatización con LLMs",
  },
];

export const HERO_METRICS: HeroMetric[] = [
  {
    id: "experience",
    label: "Ingeniería de sistemas, software y analítica operativa",
    tag: "FULL-STACK & DATA / BI",
    tagAccent: "primary",
    value: "+5 años",
    valueAccent: "surface",
  },
  {
    id: "systems",
    label: "Sistemas web, pipelines ETL y soluciones corporativas",
    tag: "DESPLIEGUES EN PRODUCCIÓN",
    tagAccent: "secondary",
    value: "+15",
    valueAccent: "secondary",
  },
  {
    id: "work-orders",
    label: "Órdenes de trabajo y procesos trazados en BI / SQL",
    tag: "POWER BI · SQL · DUCKDB",
    tagAccent: "secondary",
    value: "+11,000",
    valueAccent: "surface",
  },
];

export const PROJECT_TABS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "fullstack", label: "Full-Stack Web" },
  { id: "data", label: "Data & BI" },
  { id: "automation", label: "Automatización" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "control-reporte-cmms",
    categories: ["fullstack", "data"],
    categoryLabel: "FULL-STACK WEB · DATA & BI",
    categoryAccent: "primary",
    title: "Plataforma de Control de Reportes y Planificación de Mantenimiento",
    description:
      "Plataforma integral para una operación industrial de gran escala en el sector Energía & Facility Management. Captura de incidencias en campo por código QR sin login, seguimiento con V°B° y sincronización directa a Power BI.",
    image: "/images/project-control-reporte.svg",
    imageAlt:
      "Vista previa de la plataforma de control de reportes y planificación de mantenimiento",
    technologies: [
      "Next.js 15",
      "TypeScript",
      "Firestore",
      "SheetJS",
      "Power Automate",
      "Power BI",
    ],
    metricIcon: "trending_up",
    metricText: "-95% tiempo de captura · +11,000 OTs",
    codeUrl: "https://github.com/cladiuzzz/control-reporte",
    caseStudy: {
      sector: "Operación Industrial · Sector Energía & Facility Management",
      challenge:
        "Las solicitudes de mantenimiento llegaban dispersas por correos, WhatsApp y llamadas radiales, tomando de 10 a 25 minutos por reporte, generando bloqueos de concurrencia en archivos Excel de SharePoint y obligando a copiar filas manualmente para actualizar Power BI.",
      architecture: [
        "Frontend y API Routes en Next.js 15 (App Router), React 19, TypeScript y Tailwind CSS con TanStack Table y Recharts.",
        "Captura en campo vía código QR sin login (/reporte-publico) con autocompletado de ambiente y compresión fotográfica en HTML5 Canvas (<250 KB) para redes móviles en planta.",
        "Base de datos NoSQL en tiempo real en Google Cloud Firestore con AuthGuard por roles (Admin, Planner, Solicitante), hashing Bcrypt y cálculo automático de Horas Hombre (HH) y semana de gestión.",
        "Motor OpenXML con SheetJS en memoria + puente SMTP/Power Automate estándar ($0 en licencias Premium) que actualiza el backlog oficial en SharePoint y refresca el modelo de Power BI.",
      ],
      results: [
        {
          metric: "-95% tiempo de reporte",
          detail: "Reducción de 10–25 min a menos de 45 segundos vía QR móvil.",
        },
        {
          metric: "+11,000 OTs trazadas",
          detail:
            "Histórico consolidado y backlog en vivo alimentando el dashboard gerencial en Power BI.",
        },
        {
          metric: "$0 licencias adicionales",
          detail:
            "Arquitectura serverless con conectores estándar M365 sin licencias Premium.",
        },
        {
          metric: "V°B° auditado (1–5 ★)",
          detail:
            "Portal de seguimiento público con conformidad formal o reapertura automática por observaciones.",
        },
      ],
    },
  },
  {
    id: "cmms-reporte-semanal",
    categories: ["data", "automation"],
    categoryLabel: "DATA & BI · AUTOMATIZACIÓN",
    categoryAccent: "secondary",
    title: "CMMS Offline & Generador de Reportes Semanales",
    description:
      "Sistema offline en Python + SQLite para gestión y trazabilidad semanal de +5,900 OTs. Ingiere plantillas Excel blindadas, ejecuta rollover automático de backlog y genera presentaciones PowerPoint 16:9 y dashboards HTML en 1 clic.",
    image: "/images/project-cmms-offline.svg",
    imageAlt:
      "Vista previa del sistema CMMS Offline y generador automatizado de reportes semanales",
    technologies: [
      "Python 3",
      "SQLite",
      "python-pptx",
      "Matplotlib",
      "ETL Excel",
      "HTML5 / JS",
    ],
    metricIcon: "speed",
    metricText: "+5,900 OTs · PPTX 16:9 en 1 clic",
    caseStudy: {
      sector: "Control de Gestión y Mantenimiento Industrial (Entorno Offline)",
      challenge:
        "En zonas operativas sin conectividad estable, la consolidación manual de hojas de cálculo para la reunión gerencial semanal consumía horas de armado de gráficos, introducía errores de digitación y dificultaba auditar qué tareas pendientes de la semana N-1 se recuperaban en la semana N.",
      architecture: [
        "Plantilla Excel antierrores con listas desplegables, validaciones condicionales y fórmulas bloqueadas para supervisores en campo.",
        "Pipeline ETL en Python que valida, normaliza e ingiere el Excel en una base relacional SQLite portable (mantenimiento.db) con histórico de más de 5,900 OTs.",
        "Motor de trazabilidad y rollover automático (Semana N-1 → Semana N) con taxonomía obligatoria de causa raíz de desvío (repuestos, emergencias, permisos LOTO, ventanas operativas).",
        "Servidor web local multi-hilo en Python + generador nativo con python-pptx y Matplotlib que compila presentaciones ejecutivas 16:9 y tableros HTML interactivos sin conexión a internet.",
      ],
      results: [
        {
          metric: "+5,900 OTs centralizadas",
          detail:
            "Base relacional SQLite 100% offline con consultas instantáneas y respaldo de archivo único.",
        },
        {
          metric: "100% trazabilidad backlog",
          detail:
            "Cruce automatizado entre pendientes de semana previa y recuperación semanal.",
        },
        {
          metric: "1 clic a PPTX + HTML",
          detail:
            "Eliminación del armado manual de diapositivas y gráficos para comités gerenciales.",
        },
      ],
    },
  },
  {
    id: "chatbot-ai-omnicanal",
    categories: ["fullstack", "automation"],
    categoryLabel: "FULL-STACK WEB · AUTOMATIZACIÓN",
    categoryAccent: "primary",
    title: "Agente Conversacional IA Omnicanal — Ventas & Stock",
    description:
      "Chatbot inteligente de atención al cliente y ventas multi-producto conectado a Meta Messenger. Combina OpenAI Function Calling, búsqueda semántica vectorial en Qdrant y transacciones ACID en MySQL 8 sin menús numéricos.",
    image: "/images/project-chatbot.svg",
    imageAlt:
      "Arquitectura del Agente Conversacional IA Omnicanal con OpenAI Function Calling, Qdrant y MySQL 8",
    technologies: [
      "Node.js",
      "Express",
      "OpenAI Tool Calling",
      "Qdrant",
      "MySQL 8",
      "Meta Messenger",
      "Docker",
    ],
    metricIcon: "bolt",
    metricText: "3 Tools IA · Transacciones ACID · Messenger",
    codeUrl: "https://github.com/cladiuzzz/chat-bot",
    caseStudy: {
      sector: "Comercio Minorista / Ferretería & Atención Omnicanal con IA",
      challenge:
        "Los bots tradicionales basados en menús numéricos rígidos frustran a los clientes cuando consultan varios productos o políticas en lenguaje natural, y los asistentes LLM sin herramientas verificadas suelen alucinar precios o provocar sobreventa sin control transaccional de stock.",
      architecture: [
        "Servidor backend en Node.js + Express con arquitectura limpia por capas (routes, controllers, services, repositories, middlewares), Helmet, CORS, Rate Limiting y validación estricta con Zod.",
        "Orquestador autónomo con OpenAI Function Calling (hasta 5 iteraciones de tool calls) sobre 3 herramientas: buscar_faq (embeddings 1536D en Qdrant Vector DB), consultar_stock_productos (matching multi-producto en MySQL 8) y registrar_pedido (transacción ACID con SELECT ... FOR UPDATE).",
        "Integración oficial con Meta Messenger (Graph API v21.0): verificación GET /webhook, ACK inmediato 200 OK con procesamiento asíncrono, verificación criptográfica HMAC-SHA256 (X-Hub-Signature-256), deduplicación por mid e indicador typing_on.",
        "Memoria conversacional persistida por sender_id en MySQL 8, regla estricta de fallback anti-alucinación, despliegue containerizado con Docker Compose (MySQL 8 + Qdrant) y suite automatizada de pruebas unitarias e integración (node:test + Supertest).",
      ],
      results: [
        {
          metric: "0% sobreventa (ACID)",
          detail:
            "Bloqueo pesimista SELECT FOR UPDATE al validar stock, descontar inventario y emitir códigos PED-YYYY-XXXX.",
        },
        {
          metric: "RAG sin alucinaciones",
          detail:
            "Búsqueda semántica en Qdrant con umbral de similitud y fallback controlado si no existe información verificada.",
        },
        {
          metric: "Pedidos multi-producto",
          detail:
            "Consulta simultánea de múltiples ítems, cálculo de subtotales y confirmación natural sin menús numéricos.",
        },
        {
          metric: "Seguridad Meta HMAC",
          detail:
            "Verificación X-Hub-Signature-256, deduplicación de webhooks y cobertura de tests unitarios y HTTP.",
        },
      ],
    },
  },
  {
    id: "alfa-inteligencia-core",
    categories: ["fullstack", "automation"],
    categoryLabel: "FULL-STACK WEB · AUTOMATIZACIÓN",
    categoryAccent: "primary",
    title: "Alfa Inteligencia Core — Monitoreo de Medios con IA",
    description:
      "Plataforma corporativa containerizada para recolección automatizada de medios, clasificación y resumen con Gemini AI, curación editorial con roles JWT, mapas interactivos y emisión automática de boletines ejecutivos PDF.",
    image: "/images/project-alfa-core.svg",
    imageAlt:
      "Vista previa de Alfa Inteligencia Core, plataforma de monitoreo de medios con IA",
    technologies: [
      "FastAPI",
      "PostgreSQL 15",
      "Docker Compose",
      "React 19",
      "Gemini AI",
      "Apify",
      "WeasyPrint",
    ],
    metricIcon: "bolt",
    metricText: "ETL + IA + Boletín PDF automático",
    caseStudy: {
      sector: "Inteligencia Corporativa y Consultoría Estratégica",
      challenge:
        "El monitoreo diario de diarios y portales digitales requería revisión manual repetitiva para filtrar noticias relevantes, redactar resúmenes ejecutivos y maquetar boletines PDF para clientes corporativos.",
      architecture: [
        "Orquestación multi-contenedor con Docker Compose integrando PostgreSQL 15, API REST en Python/FastAPI y frontend SPA en React 19 + Vite + Tailwind CSS v4.",
        "Recolectores asíncronos (httpx, Trafilatura, BeautifulSoup y Apify) que descubren artículos reales, eliminan duplicados y extraen texto limpio.",
        "Módulo de análisis semántico con Google Gemini AI para categorización, extracción de impacto y síntesis ejecutiva, respaldado por autenticación JWT y aprobación editorial.",
        "Visualización geoespacial y analítica con Leaflet y Recharts, más generación bajo demanda de reportes PDF corporativos con Jinja2 y WeasyPrint.",
      ],
      results: [
        {
          metric: "Flujo end-to-end 100% Docker",
          detail:
            "Despliegue reproducible con BD relacional, backend asíncrono y dashboard web.",
        },
        {
          metric: "Curación asistida por IA",
          detail:
            "Clasificación y resumen automático de noticias con control humano previo a publicación.",
        },
        {
          metric: "Boletines PDF instantáneos",
          detail:
            "Generación programática lista para distribución gerencial desde artículos aprobados.",
        },
      ],
    },
  },
  {
    id: "melarq-studio-lima",
    categories: ["fullstack"],
    categoryLabel: "FULL-STACK WEB",
    categoryAccent: "primary",
    title: "MELARQ Studio Lima — Pitch Deck & Cotizador Web",
    description:
      "Sistema comercial dual en Next.js: Pitch Deck ejecutivo para socios y plataforma web B2C/B2B con cotizador interactivo en tiempo real para mobiliario arquitectónico en melamina a medida y cierre directo vía WhatsApp.",
    image: "/images/project-melarq.svg",
    imageAlt:
      "Vista previa de MELARQ Studio Lima con cotizador interactivo de mobiliario arquitectónico",
    technologies: [
      "Next.js 14",
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "SEO Técnico",
    ],
    metricIcon: "savings",
    metricText: "Cotización en tiempo real · Dual Mode",
    caseStudy: {
      sector: "Arquitectura Interior y Mobiliario a Medida (B2C / B2B Lima)",
      challenge:
        "Los prospectos solicitaban precios referenciales sin especificaciones claras, generando largos ciclos de ida y vuelta por chat antes de calificar si el proyecto encajaba con el presupuesto y materiales del taller.",
      architecture: [
        "Arquitectura modular en Next.js (App Router) y TypeScript con conmutador instantáneo entre modo Presentación Ejecutiva (Pitch Deck 16:9 para socios) y Web Comercial.",
        "Cotizador interactivo en cliente que calcula rangos de inversión según tipo de mobiliario, dimensiones y especificaciones técnicas de materiales (RH 18mm, herrajes Soft-Close).",
        "Embudos de conversión directa con pre-llenado contextual hacia WhatsApp y optimización SEO local orientada a búsquedas de alta intención en Lima.",
      ],
      results: [
        {
          metric: "2 productos en 1 base",
          detail:
            "Deck corporativo imprimible y tienda/cotizador comercial compartiendo identidad y datos.",
        },
        {
          metric: "Leads pre-calificados",
          detail:
            "El cliente llega a WhatsApp con medidas, acabados y presupuesto estimado definido.",
        },
        {
          metric: "Carga ultrarrápida",
          detail:
            "Interfaz responsiva sin dependencias pesadas optimizada para tráfico móvil.",
        },
      ],
    },
  },
  {
    id: "auditoria-parque-ti",
    categories: ["automation"],
    categoryLabel: "AUTOMATIZACIÓN",
    categoryAccent: "secondary",
    title: "Evaluación y Auditoría Automatizada de Parque TI",
    description:
      "Pipeline automatizado en Python para consolidar telemetría de hardware multi-equipo (salud SMART de discos, espacio crítico, ciclos de batería, estado de dominio/firewall y logs) y emitir informes preventivos HTML.",
    image: "/images/project-it-audit.svg",
    imageAlt:
      "Diagrama visual del pipeline de evaluación y auditoría de parque TI",
    technologies: [
      "Python 3",
      "ETL CSV",
      "Telemetría SMART",
      "HTML5 / CSS3",
      "Auditoría TI",
    ],
    metricIcon: "bolt",
    metricText: "Diagnóstico multi-equipo + plan preventivo",
    caseStudy: {
      sector: "Infraestructura TI y Soporte Corporativo",
      challenge:
        "Auditar el estado de salud de decenas de estaciones de trabajo y servidores dispersos exigía abrir múltiples reportes CSV/HTML por equipo, elevando el riesgo de pasar por alto discos degradados, equipos fuera de dominio o firewalls desactivados.",
      architecture: [
        "Recolección estandarizada por scripts en cada equipo generando datasets estructurados de inventario, evaluación del sistema y salud de batería.",
        "Motor ETL en Python sin dependencias externas (csv, re, pathlib, html) que cruza fuentes por hostname y aplica reglas determinísticas de severidad (critical, warning, ok).",
        "Generador automático de informe consolidado en HTML con semáforos visuales, alertas accionables y documento técnico de recomendaciones preventivas (mensual, trimestral, semestral y anual).",
      ],
      results: [
        {
          metric: "Detección temprana SMART",
          detail:
            "Identificación inmediata de unidades con <10% libre, discos en revisión y baterías >1,000 ciclos.",
        },
        {
          metric: "Brechas de seguridad visibles",
          detail:
            "Alertas automáticas de equipos en WORKGROUP fuera de dominio o perfiles de firewall inactivos.",
        },
        {
          metric: "100% reproducible",
          detail:
            "Informe ejecutivo regenerable en segundos tras cada jornada de levantamiento en campo.",
        },
      ],
    },
  },
  {
    id: "rag-analyzer-pro",
    categories: ["data", "automation"],
    categoryLabel: "DATA & BI · AUTOMATIZACIÓN",
    categoryAccent: "secondary",
    title: "RAG Analyzer Pro — Motor Documental IA + Analytics",
    description:
      "Aplicación híbrida de análisis documental sobre PDFs técnicos que combina embeddings locales HuggingFace, LangChain LCEL, Gemini API y gráficos interactivos en Plotly para extracción semántica y perfilado de contenido.",
    image: "/images/project-rag-analyzer.svg",
    imageAlt:
      "Vista técnica de RAG Analyzer Pro con pipeline híbrido y gráfico Plotly",
    technologies: [
      "Python",
      "LangChain",
      "Gemini API",
      "HuggingFace",
      "Pandas",
      "Plotly",
      "Streamlit",
    ],
    metricIcon: "speed",
    metricText: "Embeddings locales + RAG en tiempo real",
    caseStudy: {
      sector: "Analítica Documental e Inteligencia Artificial Aplicada",
      challenge:
        "Revisar extensos manuales técnicos, bases de licitación o informes en PDF consume horas de lectura manual y los pipelines RAG tradicionales suelen depender de APIs externas costosas incluso para la fase de vectorización.",
      architecture: [
        "Módulo analítico con PyPDF, Pandas y Plotly que extrae el corpus textual, cuantifica vocabulario técnico y grafica los conceptos predominantes antes de consultar al LLM.",
        "Arquitectura RAG híbrida con RecursiveCharacterTextSplitter (chunks de 1,000 caracteres con overlap de 200) y embeddings locales HuggingFace (all-MiniLM-L6-v2) sobre vector store en memoria (DocArray).",
        "Cadena declarativa LangChain Expression Language (LCEL) conectada a Gemini para responder preguntas técnicas estrictamente acotadas al contexto del documento, desplegada en una interfaz ágil con Streamlit.",
      ],
      results: [
        {
          metric: "$0 en embeddings",
          detail:
            "Vectorización 100% local con HuggingFace sin consumo de cuota ni errores de endpoint externo.",
        },
        {
          metric: "Analítica + Q&A integrados",
          detail:
            "Combina frecuencia cuantitativa de conceptos (Plotly) con consulta semántica contextual.",
        },
        {
          metric: "Base lista para escalar",
          detail:
            "Arquitectura preparada para evolucionar a comparador multi-PDF y extracción estructurada a Excel.",
        },
      ],
    },
  },
];

export const TECH_STACK_GROUPS: TechStackGroup[] = [
  {
    id: "frontend-backend",
    title: "Frontend & Backend",
    description:
      "Aplicaciones web corporativas, APIs tipadas y sistemas full-stack orientados a rendimiento, seguridad y mantenibilidad.",
    icon: "code",
    iconAccent: "primary",
    items: [
      { name: "Next.js", accent: "primary" },
      { name: "React", accent: "primary" },
      { name: "TypeScript", accent: "primary" },
      { name: "Python (FastAPI / Streamlit)", accent: "primary" },
      { name: "Java (Spring Boot)", accent: "primary" },
      { name: "PHP", accent: "primary" },
      { name: "Tailwind CSS", accent: "primary" },
    ],
  },
  {
    id: "databases-etl",
    title: "Bases de Datos & ETL",
    description:
      "Modelado relacional, analítica columnar embebida, pipelines de transformación y persistencia cloud en tiempo real.",
    icon: "database",
    iconAccent: "secondary",
    items: [
      { name: "PostgreSQL", accent: "secondary" },
      { name: "SQL Server", accent: "secondary" },
      { name: "MySQL", accent: "secondary" },
      { name: "SQLite", accent: "secondary" },
      { name: "DuckDB", accent: "secondary" },
      { name: "Firestore", accent: "secondary" },
      { name: "Supabase", accent: "secondary" },
    ],
  },
  {
    id: "analytics-bi-cloud",
    title: "Analítica, BI & Cloud",
    description:
      "Modelos semánticos en Power BI, automatización operativa, despliegue en contenedores e inteligencia artificial aplicada.",
    icon: "cloud_done",
    iconAccent: "primary",
    items: [
      { name: "Power BI (DAX / TMDL / Power Automate)", accent: "secondary" },
      { name: "Pandas", accent: "secondary" },
      { name: "Plotly", accent: "secondary" },
      { name: "Docker", accent: "primary" },
      { name: "Git / GitHub", accent: "primary" },
      { name: "Vercel", accent: "primary" },
      { name: "Gemini AI / LangChain", accent: "secondary" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "facility-energy-ops",
    role: "Coordinador de Proyectos / Maintenance Planner",
    company: "Empresa Multinacional de Facility Management (Sector Energía)",
    period: "Set 2026 — Actualidad",
    periodAccent: "secondary",
    nodeAccent: "primary-container",
    description:
      "Gestión de flujos operativos CMMS, desarrollo de plataformas internas de control de mantenimiento y logística (analítica local en DuckDB/Streamlit) y optimización de modelos semánticos en Power BI (DAX/TMDL).",
  },
  {
    id: "grupo-alfa",
    role: "Líder de Área TI & Desarrollador Full-Stack",
    company: "Grupo Alfa Consultores S.A.C.",
    period: "Feb 2026 — Set 2026",
    periodAccent: "muted",
    nodeAccent: "secondary",
    description:
      "Desarrollo de plataforma de inteligencia con IA (FastAPI, PostgreSQL, Docker, Gemini), hardening de servidores Linux/SSH/Nginx y auditoría automatizada de activos TI.",
  },
  {
    id: "cro-lima-callao",
    role: "Analista de Sistemas",
    company: "Colegio Regional de Obstetras III Lima-Callao",
    period: "May 2024 — Ene 2026",
    periodAccent: "muted",
    nodeAccent: "secondary",
    description:
      "Desarrollo de plataformas institucionales de gestión de eventos y convocatorias (PHP/MySQL/JS), automatización de comunicaciones masivas y migración de seguridad endpoint.",
  },
  {
    id: "spany-sac",
    role: "Encargado de TI y Operaciones de Almacén",
    company: "Spany SAC",
    period: "Ene 2024 — May 2024",
    periodAccent: "muted",
    nodeAccent: "outline",
    description:
      "Implementación de tableros de control de inventarios y KPIs operativos integrando SQL Server y Power BI para trazabilidad de stock y despacho.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "unac-sistemas",
    title: "Ingeniero de Sistemas Titulado (Tercio Superior)",
    issuer: "Universidad Nacional del Callao (UNAC)",
    accent: "secondary",
  },
  {
    id: "powerbi-spec",
    title: "Especialización en Power BI & Modelado BI",
    issuer: "DAX · TMDL · Power Automate",
    accent: "secondary",
  },
  {
    id: "sql-server-spec",
    title: "SQL Server & Analítica de Datos",
    issuer: "Modelado Relacional & Consultas Avanzadas",
    accent: "primary",
  },
  {
    id: "python-data-spec",
    title: "Python para Análisis de Datos",
    issuer: "Pandas · DuckDB · Automatización ETL",
    accent: "secondary",
  },
  {
    id: "excel-empresarial",
    title: "Excel Empresarial Avanzado",
    issuer: "Control Operativo & Automatización",
    accent: "muted",
  },
  {
    id: "fullstack-dev",
    title: "Desarrollo Web Full-Stack",
    issuer: "Next.js · TypeScript · Java · PHP",
    accent: "primary",
  },
];
