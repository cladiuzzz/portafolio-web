"use client";

import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/translations";
import { Icon } from "@/components/Icons";

export function Hero() {
  const { locale } = useLanguage();
  const { profile, heroMetrics, ui } = getPortfolioContent(locale);

  return (
    <section
      id="inicio"
      className="border-b border-outline-variant bg-surface"
    >
      <div className="max-w-[1200px] mx-auto px-page-margin lg:px-gutter-xl py-16 lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Columna izquierda: perfil, propuesta de valor y CTAs */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center gap-gutter-sm px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant text-secondary"
              >
                <span
                  className="w-2 h-2 rounded-full bg-secondary"
                  aria-hidden="true"
                />
                <span className="font-label text-label-md">
                  {profile.availabilityLabel}
                </span>
              </span>

              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant font-label text-label-md text-primary">
                {ui.hero.locationPill}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <p className="font-label text-label-md text-primary uppercase tracking-wider">
                {profile.roleTitle}
              </p>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                {profile.heroHeadline}
              </h1>
            </div>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {profile.heroSummary}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#proyectos"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary-container text-on-primary-container font-body font-semibold hover:bg-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="font-body text-label-lg font-semibold">
                  {ui.hero.ctaProjects}
                </span>
                <Icon name="arrow_downward" className="w-4 h-4" />
              </a>

              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-surface-container text-on-surface border border-outline-variant font-body font-medium hover:bg-surface-container-high hover:border-outline transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="font-body text-label-lg">
                  {ui.hero.ctaContact}
                </span>
              </a>
            </div>
          </div>

          {/* Columna derecha: Panel de Métricas Clave */}
          <div className="lg:col-span-5">
            <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-md">
                <span className="font-label text-label-md text-on-surface-variant">
                  {ui.hero.impactHeader}
                </span>
                <Icon name="terminal" className="w-5 h-5 text-primary" />
              </div>

              <div className="grid grid-cols-1 gap-gutter-md">
                {heroMetrics.map((metric) => (
                  <div
                    key={metric.id}
                    className="p-gutter-md rounded bg-surface-container border border-outline-variant flex items-center justify-between gap-gutter-md"
                  >
                    <div className="flex flex-col gap-gutter-xs min-w-0">
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {metric.label}
                      </span>
                      <span
                        className={`font-label text-label-md ${
                          metric.tagAccent === "primary"
                            ? "text-primary"
                            : "text-secondary"
                        }`}
                      >
                        {metric.tag}
                      </span>
                    </div>
                    <span
                      className={`font-metric text-metric-lg-mobile lg:text-metric-lg tabular-nums shrink-0 ${
                        metric.valueAccent === "secondary"
                          ? "text-secondary"
                          : "text-on-surface"
                      }`}
                    >
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
