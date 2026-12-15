import { CERTIFICATIONS, EXPERIENCES } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

const NODE_ACCENT_CLASS = {
  "primary-container": "bg-primary-container",
  secondary: "bg-secondary",
  outline: "bg-outline",
} as const;

const CERT_ACCENT_CLASS = {
  secondary: "text-secondary",
  primary: "text-primary",
  muted: "text-on-surface-variant",
} as const;

export function ExperienceTimeline() {
  return (
    <section
      id="experiencia"
      className="border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-[1200px] mx-auto px-page-margin lg:px-gutter-xl py-16 lg:py-section flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Experiencia y Formación
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Trayectoria liderando sistemas de control operativo, ingeniería
            full-stack, plataformas de datos con IA y modelos analíticos en
            Power BI y SQL.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Línea de tiempo vertical (8 columnas) */}
          <div className="lg:col-span-8 relative pl-gutter-xl border-l border-outline-variant flex flex-col gap-gutter-xl">
            {EXPERIENCES.map((item) => (
              <article
                key={item.id}
                className="relative flex flex-col gap-gutter-sm p-gutter-lg rounded-md bg-surface-container border border-outline-variant"
              >
                <span
                  className={`absolute -left-[41px] top-7 w-4 h-4 rounded-full border-4 border-surface-container-lowest ${
                    NODE_ACCENT_CLASS[item.nodeAccent]
                  }`}
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <h3 className="font-headline text-title-lg text-on-surface">
                    {item.role}
                  </h3>
                  <span
                    className={`font-label text-label-md tabular-nums ${
                      item.periodAccent === "secondary"
                        ? "text-secondary"
                        : "text-on-surface-variant"
                    }`}
                  >
                    {item.period}
                  </span>
                </div>

                <p className="font-body text-title-md text-primary">
                  {item.company}
                </p>

                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          {/* Formación & Certificaciones (4 columnas) */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-surface-container-low border border-outline-variant">
            <header className="flex items-center justify-between border-b border-outline-variant pb-gutter-md">
              <h3 className="font-headline text-title-lg text-on-surface">
                Formación &amp; Certificaciones
              </h3>
              <Icon name="verified" className="w-5 h-5 text-secondary" />
            </header>

            <ul className="flex flex-col gap-gutter-md">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.id}
                  className="p-gutter-md rounded bg-surface-container border border-outline-variant flex flex-col gap-gutter-xs"
                >
                  <span className="font-body text-title-md text-on-surface">
                    {cert.title}
                  </span>
                  <span
                    className={`font-label text-label-md ${
                      CERT_ACCENT_CLASS[cert.accent]
                    }`}
                  >
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
