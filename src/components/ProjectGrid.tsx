"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/translations";
import type { ProjectCategory, ProjectItem } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

export function ProjectGrid() {
  const { locale } = useLanguage();
  const { projectTabs, projects, ui } = getPortfolioContent(locale);

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );

  const selectedProject: ProjectItem | null =
    projects.find((p) => p.id === selectedProjectId) ?? null;

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) =>
          project.categories.includes(activeCategory),
        );

  useEffect(() => {
    if (!selectedProjectId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProjectId(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProjectId]);

  const handleConsultSimilar = (projectTitle: string) => {
    const prefix =
      locale === "en" ? "Similar solution to: " : "Consulta sobre solución similar a: ";
    window.dispatchEvent(
      new CustomEvent("prefill-contact-subject", {
        detail: `${prefix}${projectTitle}`,
      }),
    );
    setSelectedProjectId(null);
  };

  return (
    <section
      id="proyectos"
      className="border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-[1200px] mx-auto px-page-margin lg:px-gutter-xl py-16 lg:py-section flex flex-col gap-gutter-xl">
        {/* Encabezado y pestañas de filtro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {ui.projects.heading}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {ui.projects.subheading}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={ui.projects.heading}
            className="inline-flex flex-wrap items-center gap-gutter-xs p-1.5 rounded-md bg-surface-container-low border border-outline-variant"
          >
            {projectTabs.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls="projects-panel"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-gutter-md py-2 rounded font-body text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? "bg-primary-container text-on-primary-container font-semibold"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high font-medium"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid de proyectos */}
        <div
          id="projects-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch"
        >
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProjectId(project.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProjectId(project.id);
                }
              }}
              aria-label={`${ui.projects.viewCase}: ${project.title}`}
              className="group cursor-pointer flex flex-col justify-between h-full rounded-md bg-surface-container border border-outline-variant overflow-hidden hover:border-primary/70 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div>
                <div className="relative h-52 bg-surface-container-lowest border-b border-outline-variant overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter ease-surface-enter"
                  />
                </div>

                <div className="p-gutter-lg flex flex-col gap-gutter-md">
                  <header className="flex flex-col gap-gutter-xs">
                    <span
                      className={`font-label text-label-md ${
                        project.categoryAccent === "primary"
                          ? "text-primary"
                          : "text-secondary"
                      }`}
                    >
                      {project.categoryLabel}
                    </span>
                    <h3 className="font-headline text-title-lg text-on-surface group-hover:text-primary transition-colors duration-state-change ease-state-change">
                      {project.title}
                    </h3>
                  </header>

                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center px-2.5 py-1 rounded-sm bg-surface-container-high text-on-surface-variant border border-outline-variant font-label text-label-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <footer className="px-gutter-lg py-gutter-md border-t border-outline-variant bg-surface-container-low flex flex-wrap items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-xs text-secondary">
                  <Icon name={project.metricIcon} className="w-4 h-4" />
                  <span className="font-label text-label-md tabular-nums">
                    {project.metricText}
                  </span>
                </div>

                <div className="flex items-center gap-gutter-md">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProjectId(project.id);
                    }}
                    className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    <span>{ui.projects.viewCase}</span>
                    <Icon name="north_east" className="w-4 h-4" />
                  </button>

                  {project.codeUrl && (
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                    >
                      <span>{ui.projects.code}</span>
                    </a>
                  )}
                </div>
              </footer>
            </article>
          ))}
        </div>

        {/* Banner interactivo OpsPulse BI */}
        <div className="rounded-md bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-high border border-outline-variant font-label text-label-sm text-secondary">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-secondary"
                  aria-hidden="true"
                />
                {ui.projects.demoBannerTag}
              </span>
              <span className="font-label text-label-md text-primary">
                Next.js + DuckDB-WASM
              </span>
            </div>
            <h3 className="font-headline text-title-lg text-on-surface">
              {ui.projects.demoBannerTitle}
            </h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {ui.projects.demoBannerDesc}
            </p>
          </div>

          <Link
            href="/demos/opspulse"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-surface-container-high text-primary border border-outline-variant hover:border-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
          >
            <span className="font-body text-label-lg">
              {ui.projects.demoBannerCta}
            </span>
            <Icon name="north_east" className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Modal interactivo de Caso de Estudio */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProjectId(null)}
          className="fixed inset-0 z-50 bg-surface-container-lowest/85 backdrop-blur-sm flex items-center justify-center p-gutter-md md:p-gutter-lg overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg bg-surface-container-low border border-outline-variant shadow-2xl flex flex-col"
          >
            {/* Cabecera del Modal */}
            <div className="sticky top-0 z-10 bg-surface-container-low/95 backdrop-blur-sm border-b border-outline-variant px-gutter-md sm:px-gutter-lg py-gutter-md flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <span
                  className={`font-label text-label-md ${
                    selectedProject.categoryAccent === "primary"
                      ? "text-primary"
                      : "text-secondary"
                  }`}
                >
                  {selectedProject.categoryLabel}
                </span>
                <h3
                  id="case-study-title"
                  className="font-headline text-title-lg sm:text-headline-md text-on-surface"
                >
                  {selectedProject.title}
                </h3>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {selectedProject.caseStudy.sector}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                aria-label={ui.projects.modalClose}
                className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container text-on-surface-variant border border-outline-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
              >
                <Icon name="close" className="w-4 h-4" />
              </button>
            </div>

            {/* Contenido del Caso de Estudio */}
            <div className="p-gutter-lg flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-primary uppercase">
                  {ui.projects.modalChallenge}
                </span>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {selectedProject.caseStudy.challenge}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-primary uppercase">
                  {ui.projects.modalArchitecture}
                </span>
                <ul className="flex flex-col gap-gutter-sm">
                  {selectedProject.caseStudy.architecture.map((point, idx) => (
                    <li
                      key={idx}
                      className="p-gutter-md rounded bg-surface-container border border-outline-variant flex items-start gap-gutter-sm"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-body text-body-md text-on-surface">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center px-2.5 py-1 rounded-sm bg-surface-container-high text-on-surface-variant border border-outline-variant font-label text-label-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-secondary uppercase">
                  {ui.projects.modalResults}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {selectedProject.caseStudy.results.map((item) => (
                    <div
                      key={item.metric}
                      className="p-gutter-md rounded bg-surface-container border border-outline-variant flex flex-col gap-gutter-xs"
                    >
                      <span className="font-headline text-title-md text-secondary tabular-nums">
                        {item.metric}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {item.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer del Modal */}
            <div className="border-t border-outline-variant bg-surface-container-lowest/60 px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-xs text-secondary">
                <Icon name={selectedProject.metricIcon} className="w-4 h-4" />
                <span className="font-label text-label-md tabular-nums">
                  {selectedProject.metricText}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm">
                {selectedProject.codeUrl && (
                  <a
                    href={selectedProject.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high hover:border-outline font-body text-label-lg transition-colors duration-state-change ease-state-change"
                  >
                    <span>{ui.projects.modalRepo}</span>
                    <Icon name="north_east" className="w-4 h-4" />
                  </a>
                )}

                <a
                  href="#contacto"
                  onClick={() => handleConsultSimilar(selectedProject.title)}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded bg-primary-container text-on-primary-container font-body text-label-lg font-semibold hover:bg-primary transition-colors duration-state-change ease-state-change"
                >
                  <span>{ui.projects.modalConsult}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
