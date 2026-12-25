"use client";

import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/translations";
import { Icon } from "@/components/Icons";

export function TechStack() {
  const { locale } = useLanguage();
  const { techStack, ui } = getPortfolioContent(locale);

  return (
    <section
      id="stack"
      className="border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-[1200px] mx-auto px-page-margin lg:px-gutter-xl py-16 lg:py-section flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            {ui.stack.heading}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {ui.stack.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {techStack.map((group) => (
            <article
              key={group.id}
              className="flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-md bg-surface-container-low border border-outline-variant h-full"
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-md">
                  <h3 className="font-headline text-title-lg text-on-surface">
                    {group.title}
                  </h3>
                  <Icon
                    name={group.icon}
                    className={`w-5 h-5 ${
                      group.iconAccent === "primary"
                        ? "text-primary"
                        : "text-secondary"
                    }`}
                  />
                </header>
                <p className="font-body text-body-md text-on-surface-variant">
                  {group.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-gutter-sm">
                {group.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="px-3 py-2 rounded bg-surface-container border border-outline-variant flex items-center gap-gutter-sm"
                  >
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        tech.accent === "primary"
                          ? "bg-primary"
                          : "bg-secondary"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-md text-on-surface">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
