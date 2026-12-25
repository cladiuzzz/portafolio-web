"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/translations";
import { Icon } from "@/components/Icons";

type CvToastState = {
  tone: "success" | "info";
  message: string;
} | null;

const SECTION_IDS = [
  "inicio",
  "proyectos",
  "servicios",
  "stack",
  "experiencia",
  "contacto",
] as const;

export function Navbar() {
  const { locale, toggleLocale } = useLanguage();
  const { profile, navLinks, ui } = getPortfolioContent(locale);

  const [cvToast, setCvToast] = useState<CvToastState>(null);
  const [checkingCv, setCheckingCv] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#inicio");

  // Scroll-Spy real mediante IntersectionObserver
  useEffect(() => {
    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleDownloadCv = async () => {
    setCheckingCv(true);
    try {
      const response = await fetch("/cv.pdf", { method: "HEAD" });
      if (response.ok) {
        const link = document.createElement("a");
        link.href = "/cv.pdf";
        link.download = "Claudio_Espinoza_CV.pdf";
        document.body.appendChild(link);
        link.click();
        link.remove();

        setCvToast({
          tone: "success",
          message: ui.nav.cvDownloading,
        });
      } else {
        setCvToast({
          tone: "info",
          message: profile.cvNotice,
        });
      }
    } catch {
      setCvToast({
        tone: "info",
        message: profile.cvNotice,
      });
    } finally {
      setCheckingCv(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-surface-container-lowest/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-[1200px] mx-auto px-page-margin lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-sm">
        <a
          href="#inicio"
          onClick={() => setActiveHref("#inicio")}
          className="flex items-center gap-gutter-sm text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded shrink-0"
        >
          <span
            className="w-8 h-8 rounded bg-primary-container text-on-primary-container flex items-center justify-center font-headline text-title-md font-bold shrink-0"
            aria-hidden="true"
          >
            {profile.initials}
          </span>
          <span className="hidden sm:inline font-headline text-title-md text-on-surface">
            {profile.shortName}
          </span>
        </a>

        <nav
          aria-label={ui.nav.ariaMain}
          className="hidden lg:flex items-center gap-gutter-md"
        >
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                className={`font-body text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded ${
                  isActive
                    ? "text-primary font-semibold"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <Link
            href="/demos/opspulse"
            className="inline-flex items-center gap-1.5 font-label text-label-md text-secondary hover:text-on-surface transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-secondary"
              aria-hidden="true"
            />
            <span>OpsPulse BI</span>
          </Link>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          {/* Selector bilingüe ES | EN */}
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={
              locale === "es" ? "Switch to English" : "Cambiar a Español"
            }
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded bg-surface-container border border-outline-variant hover:border-outline font-label text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span
              className={
                locale === "es" ? "text-primary font-semibold" : "text-outline"
              }
            >
              ES
            </span>
            <span className="text-outline-variant">/</span>
            <span
              className={
                locale === "en" ? "text-primary font-semibold" : "text-outline"
              }
            >
              EN
            </span>
          </button>

          <button
            type="button"
            disabled={checkingCv}
            onClick={() => void handleDownloadCv()}
            className="inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm px-3 sm:px-gutter-md py-2.5 rounded bg-surface-container-high text-primary border border-outline-variant hover:border-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0 disabled:opacity-60"
          >
            <Icon name="download" className="w-4 h-4" />
            <span className="font-body text-label-lg">
              {checkingCv ? ui.nav.checkingCv : ui.nav.downloadCv}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container text-on-surface-variant border border-outline-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Icon name={mobileOpen ? "close" : "menu"} className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Menú móvil / tablet */}
      {mobileOpen && (
        <nav
          aria-label={ui.nav.ariaMobile}
          className="lg:hidden border-t border-outline-variant bg-surface-container-low px-page-margin py-gutter-md"
        >
          <ul className="flex flex-col gap-gutter-sm">
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => {
                      setActiveHref(link.href);
                      setMobileOpen(false);
                    }}
                    className={`block px-3 py-2 rounded font-body text-label-lg transition-colors duration-state-change ease-state-change ${
                      isActive
                        ? "bg-surface-container-high text-primary"
                        : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li>
              <Link
                href="/demos/opspulse"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-gutter-sm px-3 py-2 rounded font-label text-label-md text-secondary hover:bg-surface-container transition-colors duration-state-change ease-state-change"
              >
                <span
                  className="w-2 h-2 rounded-full bg-secondary"
                  aria-hidden="true"
                />
                <span>{ui.nav.demoMobileLabel}</span>
              </Link>
            </li>
          </ul>
        </nav>
      )}

      {/* Notificación elegante al solicitar / descargar CV */}
      {cvToast && (
        <div
          role="status"
          aria-live="polite"
          className="border-t border-outline-variant bg-surface-container-low px-page-margin py-2.5 transition-opacity duration-surface-enter ease-surface-enter"
        >
          <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <Icon
                name={cvToast.tone === "success" ? "check_circle" : "mail"}
                className={`w-4 h-4 ${
                  cvToast.tone === "success" ? "text-secondary" : "text-primary"
                }`}
              />
              <span className="font-body text-body-sm text-on-surface">
                {cvToast.message}
              </span>
              {cvToast.tone === "info" && (
                <a
                  href="#contacto"
                  onClick={() => setCvToast(null)}
                  className="font-label text-label-md text-primary hover:underline ml-1"
                >
                  {ui.nav.goToContact}
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={() => setCvToast(null)}
              aria-label="Cerrar aviso"
              className="text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              <Icon name="close" className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
