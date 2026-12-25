import { NextResponse } from "next/server";
import { getPortfolioContent } from "@/data/translations";
import type { Locale } from "@/context/LanguageContext";

interface AssistantRequest {
  question?: unknown;
  locale?: unknown;
}

const RATE_WINDOW_MS = 5 * 60 * 1000;
const RATE_MAX = 20;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS,
  );
  if (recent.length >= RATE_MAX) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function buildKnowledgeContext(locale: Locale): string {
  const data = getPortfolioContent(locale);
  const projectLines = data.projects
    .map(
      (p) =>
        `- ${p.title} (${p.categoryLabel}): ${p.description} | Métrica: ${p.metricText} | Stack: ${p.technologies.join(", ")}`,
    )
    .join("\n");
  const expLines = data.experiences
    .map(
      (e) =>
        `- ${e.role} @ ${e.company} (${e.period}): ${e.description}`,
    )
    .join("\n");
  const stackLines = data.techStack
    .map((g) => `- ${g.title}: ${g.items.map((i) => i.name).join(", ")}`)
    .join("\n");

  return `PERFIL: ${data.profile.fullName} — ${data.profile.roleTitle}. Ubicación: ${data.profile.location}. Email: ${data.profile.email}. GitHub: ${data.profile.githubUrl}. LinkedIn: ${data.profile.linkedinUrl}. CV: /cv.pdf.
MÉTRICAS: ${data.heroMetrics.map((m) => `${m.value} (${m.label})`).join(" | ")}.
PROYECTOS:\n${projectLines}
STACK:\n${stackLines}
EXPERIENCIA:\n${expLines}
FORMACIÓN: ${data.certifications.map((c) => `${c.title} (${c.issuer})`).join("; ")}.
DEMO EN VIVO: OpsPulse BI en /demos/opspulse (DuckDB-WASM en navegador, 5,000 OTs, Pareto 80/20, consola SQL y medidas DAX).`;
}

async function askGeminiIfConfigured(
  question: string,
  locale: Locale,
): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const context = buildKnowledgeContext(locale);
  const langInstruction =
    locale === "en"
      ? "Reply concisely in professional English (max 120 words)."
      : "Responde de forma clara, directa y profesional en español (máximo 120 palabras).";

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Eres el asistente técnico del portafolio de Claudio Espinoza. Usa ÚNICAMENTE esta información verificada (nunca inventes datos ni menciones nombres confidenciales fuera de este texto). ${langInstruction}\n\nBASE DE CONOCIMIENTO:\n${context}\n\nPREGUNTA DEL VISITANTE:\n${question}`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 260,
        },
      }),
    },
  );

  if (!response.ok) return null;
  const json = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const answer = json.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  return answer || null;
}

function buildDeterministicAnswer(question: string, locale: Locale): string {
  const q = normalize(question);
  const isEn = locale === "en";

  if (
    /(contact|correo|email|cv|curriculum|resume|linkedin|github|contratar|hire|disponib|availab|ubicacion|location)/.test(
      q,
    )
  ) {
    return isEn
      ? "Claudio Espinoza is based in Lima, Peru (UTC-5) and is available for Software/Data roles and B2B consulting. You can email claudio.snaida18@gmail.com, connect on LinkedIn (linkedin.com/in/claudio-espinoza-m), inspect his repos on GitHub (github.com/cladiuzzz), download his resume at /cv.pdf, or use the #contacto form."
      : "Claudio Espinoza está ubicado en Lima, Perú (UTC-5) y disponible para roles de ingeniería y consultoría B2B. Puedes escribirle a claudio.snaida18@gmail.com, conectar en LinkedIn (linkedin.com/in/claudio-espinoza-m), ver su GitHub (github.com/cladiuzzz), descargar su CV en /cv.pdf o usar el formulario de la sección Contacto.";
  }

  if (
    /(power\s*bi|dax|tmdl|sql|duckdb|opspulse|datos|data|bi\b|etl|excel|dashboard|tablero)/.test(
      q,
    )
  ) {
    return isEn
      ? "Claudio specializes in Power BI (DAX, TMDL, Power Automate), SQL Server, PostgreSQL, SQLite, DuckDB, and Python/Pandas ETL. He has tracked +11,000 work orders in BI/SQL platforms, built an offline Python+SQLite CMMS generating 16:9 PPTX decks in 1 click (+5,900 WOs), and shipped the live DuckDB-WASM demo OpsPulse BI at /demos/opspulse (including a Star Schema & DAX panel)."
      : "Claudio es especialista en Power BI (DAX, TMDL, Power Automate), SQL Server, PostgreSQL, SQLite, DuckDB y pipelines ETL en Python/Pandas. Ha trazado +11,000 OTs en plataformas BI/SQL, creó un CMMS offline con generación de PPTX 16:9 en 1 clic (+5,900 OTs) y puedes probar su demo en vivo OpsPulse BI en /demos/opspulse con DuckDB-WASM y medidas DAX.";
  }

  if (
    /(chatbot|rag|ia\b|ai\b|openai|gemini|langchain|qdrant|messenger|agente|llm)/.test(
      q,
    )
  ) {
    return isEn
      ? "In Applied AI, Claudio built 3 production-ready systems: (1) an Omnichannel Sales & Stock AI Agent on Meta Messenger using OpenAI Function Calling, Qdrant vector RAG, and ACID MySQL 8 transactions; (2) Alfa Intelligence Core (FastAPI + Gemini AI + Docker + automated PDF briefings); and (3) RAG Analyzer Pro (local HuggingFace embeddings + LangChain LCEL + Gemini + Plotly)."
      : "En IA aplicada, Claudio desarrolló 3 soluciones concretas: (1) Agente Conversacional IA Omnicanal para Meta Messenger con OpenAI Function Calling, Qdrant Vector DB y transacciones ACID en MySQL 8; (2) Alfa Inteligencia Core (FastAPI + Gemini AI + Docker + boletines PDF); y (3) RAG Analyzer Pro (embeddings locales HuggingFace + LangChain + Gemini + Plotly).";
  }

  if (
    /(stack|tecnolog|next|react|typescript|python|fastapi|java|spring|php|docker|full.?stack)/.test(
      q,
    )
  ) {
    return isEn
      ? "His stack spans 3 core pillars: Frontend & Backend (Next.js, React, TypeScript, Python/FastAPI/Streamlit, Java/Spring Boot, PHP, Tailwind CSS), Databases & ETL (PostgreSQL, SQL Server, MySQL, SQLite, DuckDB, Firestore, Supabase), and Analytics, BI & Cloud (Power BI DAX/TMDL, Pandas, Plotly, Docker, Git/GitHub, Vercel, Gemini AI & LangChain)."
      : "Su stack cubre 3 pilares: Frontend & Backend (Next.js, React, TypeScript, Python/FastAPI/Streamlit, Java/Spring Boot, PHP, Tailwind CSS), Bases de Datos & ETL (PostgreSQL, SQL Server, MySQL, SQLite, DuckDB, Firestore, Supabase) y Analítica, BI & Cloud (Power BI DAX/TMDL, Pandas, Plotly, Docker, Git/GitHub, Vercel, Gemini AI y LangChain).";
  }

  if (
    /(experienc|trabajo|empresa|trayectoria|formacion|universidad|unac|estudio|titulo|certif)/.test(
      q,
    )
  ) {
    return isEn
      ? "Claudio is a licensed Systems Engineer (Top Third Honors, UNAC) with +5 years of experience. He has served as Project Coordinator / Maintenance Planner in a multinational Energy Facility Management operation, IT Lead & Full-Stack Developer at Grupo Alfa Consultores, Systems Analyst at CRO III Lima-Callao, and IT & Warehouse Operations Lead at Spany SAC."
      : "Claudio es Ingeniero de Sistemas Titulado (Tercio Superior, UNAC) con +5 años de experiencia. Ha trabajado como Coordinador de Proyectos / Maintenance Planner en una multinacional de Facility Management (sector Energía), Líder TI & Full-Stack en Grupo Alfa Consultores, Analista de Sistemas en el CRO III Lima-Callao y Encargado TI y Almacén en Spany SAC.";
  }

  if (/(servicio|consultor|precio|cotiz|ayuda|b2b|empresa)/.test(q)) {
    return isEn
      ? "Claudio offers 3 B2B consulting tracks: (1) Power BI semantic modeling (DAX/TMDL) & ETL reporting automation, (2) custom Full-Stack web portals, estimators & APIs (Next.js / FastAPI / Node.js), and (3) AI Chatbots & Document RAG integrated with live databases. You can request a quote directly in the #servicios or #contacto section."
      : "Claudio brinda 3 líneas de consultoría B2B: (1) Dashboards Power BI (DAX/TMDL) y automatización ETL, (2) desarrollo de portales operativos, cotizadores y apps Full-Stack a medida, y (3) Agentes IA, RAG documental y chatbots omnicanal conectados a bases de datos reales. Puedes solicitar diagnóstico en #servicios o #contacto.";
  }

  // Default: highest-impact projects summary
  return isEn
    ? "Claudio's highest-impact projects include: (1) Maintenance Reporting & Planning Platform (-95% capture time via login-free QR, +11,000 WOs synced to Power BI at $0 extra license cost), (2) Offline CMMS & Weekly PPTX Generator (+5,900 WOs in Python + SQLite), (3) Omnichannel AI Sales Agent (OpenAI Tool Calling + Qdrant + MySQL ACID), and (4) OpsPulse BI live demo (/demos/opspulse) running DuckDB-WASM in your browser."
    : "Entre los proyectos de mayor impacto de Claudio destacan: (1) Plataforma de Control de Reportes y Mantenimiento (-95% tiempo de captura vía QR sin login y +11,000 OTs conectadas a Power BI con $0 en licencias extra), (2) CMMS Offline + generador de PPTX 16:9 (+5,900 OTs en Python + SQLite), (3) Agente Conversacional IA Omnicanal (OpenAI Tool Calling + Qdrant + MySQL ACID) y (4) la demo en vivo OpsPulse BI (/demos/opspulse) con DuckDB-WASM.";
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          reply:
            "Has realizado varias consultas seguidas. Espera un momento e intenta nuevamente.",
        },
        { status: 429 },
      );
    }

    const body = (await request.json().catch(() => ({}))) as AssistantRequest;
    const rawQuestion =
      typeof body.question === "string" ? body.question.trim() : "";
    const locale: Locale = body.locale === "en" ? "en" : "es";

    if (rawQuestion.length < 2 || rawQuestion.length > 400) {
      return NextResponse.json(
        {
          ok: false,
          reply:
            locale === "en"
              ? "Please enter a question between 2 and 400 characters."
              : "Escribe una pregunta de entre 2 y 400 caracteres.",
        },
        { status: 400 },
      );
    }

    const llmReply = await askGeminiIfConfigured(rawQuestion, locale).catch(
      () => null,
    );
    const reply = llmReply ?? buildDeterministicAnswer(rawQuestion, locale);

    return NextResponse.json(
      {
        ok: true,
        mode: llmReply ? "gemini" : "grounded-local",
        reply,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        reply:
          "No se pudo procesar tu consulta en este momento. Intenta nuevamente.",
      },
      { status: 500 },
    );
  }
}
