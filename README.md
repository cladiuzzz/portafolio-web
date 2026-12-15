# Portafolio Profesional — Claudio Espinoza

Portafolio web interactivo de **Claudio Roberto Espinoza Misaico** (*Ingeniero de Sistemas | Desarrollador Full-Stack & Especialista en Analítica de Datos / BI*), diseñado bajo el sistema visual **Aether Systems** ([DESIGN.md](./DESIGN.md)) e integrado con **OpsPulse BI**, una demo analítica en vivo impulsada por **DuckDB-WASM** en el navegador.

---

## Características Principales

* **Diseño Aether Systems (Modo Oscuro):** Jerarquía tonal en pizarra nocturna (`#0B1326` / `#060E20`), acentos funcionales azul eléctrico (`#4D8EFF` / `#ADC6FF`) y esmeralda (`#4EDEA3`), con tipografía técnica (`Space Grotesk`, `Geist`, `Geist Mono`) y cifras tabulares (`tabular-nums`).
* **Portafolio Interactivo con Casos de Estudio:** 6 proyectos reales con filtrado multicategoría (`Todos`, `Full-Stack Web`, `Data & BI`, `Automatización`) y modal de detalle (*Reto Técnico*, *Arquitectura e Implementación* y *Resultados Cuantificables*).
* **OpsPulse BI (`/demos/opspulse`):** Aplicación analítica interactiva de Control Operativo, Mantenimiento y SLA ejecutada 100% en cliente:
  * Motor SQL en navegador con **`@duckdb/duckdb-wasm`** (con fallback resiliente in-memory) y telemetría de queries y latencia en `ms`.
  * Dataset sintético realista de **5,000 Órdenes de Trabajo (OTs)** + carga de archivos propios **`.csv` / `.xlsx`** (SheetJS) y plantilla CSV descargable.
  * 4 KPIs dinámicos, Pareto 80/20 de Causas Raíz, Tendencia Mensual (Cerradas vs. Backlog y % SLA) y Distribución de Horas Hombre por Especialidad (**Recharts**).
  * Consola SQL rápida colapsable con 3 consultas analíticas en 1 clic y editor SQL `SELECT`.
  * Exportación ejecutiva a **CSV** y **Excel multi-hoja (`.xlsx`)** + CTA hacia `#contacto` con asunto prellenado.
* **Formulario de Contacto con API Server-Side (`/api/contact`):** Validación y sanitización estricta en servidor con soporte opcional listo para producción vía **Resend** o **SMTP (Nodemailer)**.
* **SEO & OpenGraph Ready:** Metadatos completos, tarjetas dinámicas OpenGraph/Twitter (`1200×630`) en `/` y `/demos/opspulse`, más `robots.txt` y `sitemap.xml` automáticos.

---

## Stack Tecnológico

| Capa | Tecnologías |
| :--- | :--- |
| **Framework & UI** | Next.js 15 (App Router), React 19, TypeScript 5, Tailwind CSS 3 |
| **Analítica en Cliente** | DuckDB-WASM (`@duckdb/duckdb-wasm`), Recharts, SheetJS (`xlsx`) |
| **Backend & Correo** | Next.js Route Handlers, Resend API (opcional), Nodemailer SMTP (opcional) |
| **SEO & Media** | `next/font/google`, `next/og` (`ImageResponse`), `next/image` |
| **Despliegue** | Vercel |

---

## Estructura del Proyecto

```text
portafolio-web/
├── DESIGN.md                               # Tokens y especificaciones Aether Systems
├── .env.example                            # Plantilla de variables de entorno
├── public/
│   ├── cv.pdf                              # <-- Coloca aquí tu CV en PDF (ver sección CV)
│   └── images/                             # Previews de proyectos
└── src/
    ├── app/
    │   ├── layout.tsx                      # RootLayout, fuentes y SEO/OpenGraph
    │   ├── page.tsx                        # Página principal del portafolio
    │   ├── opengraph-image.tsx             # Tarjeta OG 1200x630 para "/"
    │   ├── robots.ts / sitemap.ts          # SEO técnico
    │   ├── api/contact/route.ts            # Endpoint POST con validación + Resend/SMTP
    │   └── demos/opspulse/
    │       ├── page.tsx                    # Demo interactiva OpsPulse BI
    │       └── opengraph-image.tsx         # Tarjeta OG 1200x630 para OpsPulse BI
    ├── components/
    │   ├── Navbar.tsx                      # Navegación sticky + descarga de /cv.pdf
    │   ├── Hero.tsx                        # Propuesta de valor + panel KPI
    │   ├── ProjectGrid.tsx                 # Grid filtrable + modal de Caso de Estudio
    │   ├── TechStack.tsx                   # Stack en 3 dominios
    │   ├── ExperienceTimeline.tsx          # Trayectoria profesional + formación UNAC
    │   ├── ContactForm.tsx                 # Formulario conectado a /api/contact
    │   ├── Footer.tsx                      # Enlaces a GitHub y LinkedIn
    │   └── opspulse/OpsPulseDashboard.tsx  # Dashboard interactivo DuckDB-WASM
    ├── data/portfolio.ts                   # Perfil, proyectos, stack y experiencia
    └── lib/opspulse/
        ├── dataset.ts                      # Generador de 5,000 OTs + parser CSV/Excel
        └── engine.ts                       # Motor DuckDB-WASM + presets SQL
```

---

## Ejecución en Local

Requisitos: **Node.js 20+** y **npm 10+**.

```bash
# 1. Instalar dependencias
npm install

# 2. (Opcional) Crear archivo de variables locales
cp .env.example .env.local

# 3. Levantar entorno de desarrollo
npm run dev
```

Abrir en el navegador:
* Portafolio principal: `http://localhost:3000`
* Demo interactiva OpsPulse BI: `http://localhost:3000/demos/opspulse`

Comandos de verificación antes de desplegar:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## Variables de Entorno (Resend / SMTP y SEO)

Copia `.env.example` como `.env.local` (o configúralas en **Vercel → Settings → Environment Variables**). Si ninguna credencial de correo está definida en local, `POST /api/contact` valida el formulario y registra los mensajes en consola sin fallar.

| Variable | Requerida | Descripción |
| :--- | :---: | :--- |
| `NEXT_PUBLIC_SITE_URL` | Recomendada | URL final de producción (ej. `https://claudioespinoza.dev`) usada por OpenGraph y `sitemap.xml`. |
| `CONTACT_TO_EMAIL` | Opcional | Bandeja destino (por defecto: `claudio.snaida18@gmail.com`). |
| `CONTACT_FROM_EMAIL` | Opcional | Remitente visible (en Resend, dominio verificado o `onboarding@resend.dev`). |
| `RESEND_API_KEY` | Opción 1 | API Key de [Resend](https://resend.com) — método recomendado en Vercel. |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` / `SMTP_USER` / `SMTP_PASS` | Opción 2 | Credenciales SMTP para envío vía Nodemailer (por ejemplo, Gmail App Password). |

---

## Cómo habilitar la descarga del CV (`/cv.pdf`)

El botón **Descargar CV** de la barra de navegación apunta automáticamente a `/cv.pdf`:

1. Coloca tu currículum actualizado en **`public/cv.pdf`**.
2. Al hacer clic en **Descargar CV**, el navegador descargará `Claudio_Espinoza_CV.pdf`.
3. Si el archivo aún no existe en `public/cv.pdf`, se muestra un aviso elegante dirigiendo al visitante a la sección `#contacto`.

---

## Despliegue en Vercel

1. Sube este repositorio a GitHub (`cladiuzzz`).
2. Importa el repositorio en [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**).
3. Configura `NEXT_PUBLIC_SITE_URL` y `RESEND_API_KEY` (o variables `SMTP_*`) en las variables de entorno del proyecto.
4. Haz clic en **Deploy**.
