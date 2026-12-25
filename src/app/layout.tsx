import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { PROFILE } from "@/data/portfolio";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://portafolio-web-xi.vercel.app");

const defaultTitle = `${PROFILE.shortName} — Ingeniero de Sistemas, Full-Stack & Especialista en Datos / BI`;
const defaultDescription =
  "Portafolio de Claudio Espinoza: desarrollo Full-Stack (Next.js, TypeScript, FastAPI, Java), Ingeniería de Datos (Python, SQL, DuckDB) y Power BI (DAX/TMDL). +15 sistemas en producción y +11,000 OTs trazadas.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${PROFILE.shortName}`,
  },
  description: defaultDescription,
  keywords: [
    "Claudio Espinoza",
    "Ingeniero de Sistemas",
    "Desarrollador Full-Stack",
    "Analista de Datos",
    "Power BI DAX TMDL",
    "Next.js TypeScript",
    "Python FastAPI DuckDB",
    "Automatización ETL",
    "Consultoría BI Lima Perú",
  ],
  authors: [{ name: PROFILE.fullName, url: PROFILE.githubUrl }],
  creator: PROFILE.fullName,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/",
    siteName: `${PROFILE.shortName} — Portafolio de Ingeniería & Datos`,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE.shortName} — Ingeniería Full-Stack, Datos y Power BI`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`dark scroll-smooth ${spaceGrotesk.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-primary-container selection:text-on-primary-container overflow-x-hidden">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
