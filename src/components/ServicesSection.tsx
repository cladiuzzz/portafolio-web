"use client";

import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/translations";
import { Icon } from "@/components/Icons";

export function ServicesSection() {
  const { locale } = useLanguage();
  const { services, ui } = getPortfolioContent(locale);

  const handleSelectService = (subject: string) => {
    window.dispatchEvent(
      new CustomEvent("prefill-contact-subject", { detail: subject }),
    );
    const contactEl = document.getElementById("contacto");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="servicios"
      className="border-b border-outline-variant bg-surface"
    >
      <div className="max-w-[1200px] mx-auto px-page-margin lg:px-gutter-xl py-16 lg:py-section flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            {ui.services.heading}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {ui.services.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {services.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-md bg-surface-container-low border border-outline-variant hover:border-outline transition-colors duration-state-change ease-state-change h-full"
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex items-start justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      className={`font-label text-label-sm ${
                        service.accent === "primary"
                          ? "text-primary"
                          : "text-secondary"
                      }`}
                    >
                      {service.tag}
                    </span>
                    <h3 className="font-headline text-title-lg text-on-surface">
                      {service.title}
                    </h3>
                  </div>
                  <Icon
                    name={service.icon}
                    className={`w-5 h-5 mt-1 ${
                      service.accent === "primary"
                        ? "text-primary"
                        : "text-secondary"
                    }`}
                  />
                </header>

                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {service.description}
                </p>

                <ul className="flex flex-col gap-gutter-sm">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-gutter-sm font-body text-body-sm text-on-surface"
                    >
                      <span
                        className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                          service.accent === "primary"
                            ? "bg-primary"
                            : "bg-secondary"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelectService(service.prefillSubject)}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-surface-container text-primary border border-outline-variant hover:bg-surface-container-high hover:border-primary font-body text-label-lg font-medium transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>{ui.services.cta}</span>
                <Icon name="north_east" className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
