import type { Metadata } from "next";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { OpsPulseDashboard } from "@/components/opspulse/OpsPulseDashboard";
import { Footer } from "@/components/Footer";

const opsTitle = "OpsPulse BI — Demo Interactiva DuckDB-WASM";
const opsDescription =
  "Prueba en vivo el analizador interactivo de 5,000 Órdenes de Trabajo (OTs), cumplimiento SLA, Pareto 80/20 de causas raíz y consola SQL ejecutada con DuckDB-WASM en el navegador. Sube tu propio CSV/Excel y exporta reportes ejecutivos.";

export const metadata: Metadata = {
  title: opsTitle,
  description: opsDescription,
  alternates: {
    canonical: "/demos/opspulse",
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/demos/opspulse",
    siteName: `${PROFILE.shortName} — Portafolio de Ingeniería & Datos`,
    title: `${opsTitle} | ${PROFILE.shortName}`,
    description: opsDescription,
    images: [
      {
        url: "/demos/opspulse/opengraph-image",
        width: 1200,
        height: 630,
        alt: "OpsPulse BI — Analizador Operativo de OTs y Cumplimiento SLA con DuckDB-WASM",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${opsTitle} | ${PROFILE.shortName}`,
    description: opsDescription,
    images: ["/demos/opspulse/opengraph-image"],
  },
};

export default function OpsPulseDemoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface overflow-x-hidden">
      <header className="sticky top-0 z-50 bg-surface-container-lowest/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-[1200px] mx-auto px-page-margin lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
          <Link
            href="/"
            className="flex items-center gap-gutter-sm text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change min-w-0"
          >
            <span
              className="w-8 h-8 rounded bg-primary-container text-on-primary-container flex items-center justify-center font-headline text-title-md font-bold shrink-0"
              aria-hidden="true"
            >
              {PROFILE.initials}
            </span>
            <span className="hidden sm:inline font-headline text-title-md text-on-surface truncate">
              {PROFILE.shortName}
            </span>
          </Link>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <Link
              href="/#proyectos"
              className="inline-flex items-center gap-gutter-sm px-3 sm:px-gutter-md py-2 rounded bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high hover:border-outline font-body text-label-lg transition-colors duration-state-change ease-state-change"
            >
              <span className="sm:hidden">← Portafolio</span>
              <span className="hidden sm:inline">Volver al portafolio</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <OpsPulseDashboard />
      </main>

      <Footer />
    </div>
  );
}
