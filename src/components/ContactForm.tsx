"use client";

import { useEffect, useState, type FormEvent } from "react";
import { PROFILE } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ApiResponse {
  ok: boolean;
  message: string;
  errors?: Partial<Record<keyof FormState, string>>;
}

const INITIAL_FORM_STATE: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [formData, setFormData] = useState<FormState>(INITIAL_FORM_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const presetSubject = params.get("asunto")?.trim();
    if (presetSubject) {
      setFormData((prev) =>
        prev.subject ? prev : { ...prev, subject: presetSubject },
      );
    }
  }, []);

  const isEmailConfigured =
    PROFILE.email.includes("@") && !PROFILE.email.includes("COMPLETAR");

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setStatusMessage(null);
    setIsError(false);
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);
    setIsError(false);
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = (await response.json()) as ApiResponse;

      if (!response.ok || !data.ok) {
        setIsError(true);
        setStatusMessage(
          data.message || "Revisa los campos del formulario e intenta de nuevo.",
        );
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        return;
      }

      setIsError(false);
      setStatusMessage(data.message);
      setFormData(INITIAL_FORM_STATE);
    } catch {
      setIsError(true);
      setStatusMessage(
        "No se pudo conectar con el servidor. Intenta nuevamente en unos segundos.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="bg-surface">
      <div className="max-w-[1200px] mx-auto px-page-margin lg:px-gutter-xl py-16 lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Información de contacto */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Hablemos de tu próximo proyecto
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Disponible para roles de Ingeniería de Software / Datos,
              consultoría en Power BI &amp; ETL, desarrollo Full-Stack y
              automatización de procesos operativos. Respondo en menos de 24
              horas hábiles.
            </p>

            <div className="flex flex-col gap-gutter-sm pt-gutter-sm">
              <div className="flex items-center gap-gutter-sm text-on-surface-variant">
                <Icon name="mail" className="w-5 h-5 text-primary" />
                {isEmailConfigured ? (
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-body text-body-md text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change"
                  >
                    {PROFILE.email}
                  </a>
                ) : (
                  <span
                    title="Actualiza PROFILE.email en src/data/portfolio.ts"
                    className="font-label text-label-md text-primary"
                  >
                    {PROFILE.email}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-gutter-sm text-on-surface-variant">
                <Icon name="schedule" className="w-5 h-5 text-secondary" />
                <span className="font-body text-body-md text-on-surface-variant">
                  {PROFILE.location}
                </span>
              </div>
            </div>
          </div>

          {/* Formulario limpio con validación servidor */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-gutter-lg lg:p-gutter-xl rounded-md bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-md"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Nombre completo
                  </span>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleFieldChange("name", e.target.value)}
                    placeholder="Ej. María Fernández"
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="w-full px-gutter-md py-3 rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-state-change ease-state-change"
                  />
                  {fieldErrors.name && (
                    <span className="font-body text-body-sm text-error">
                      {fieldErrors.name}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Correo electrónico
                  </span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    placeholder="maria@empresa.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="w-full px-gutter-md py-3 rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-state-change ease-state-change"
                  />
                  {fieldErrors.email && (
                    <span className="font-body text-body-sm text-error">
                      {fieldErrors.email}
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-on-surface-variant">
                  Asunto o tipo de proyecto
                </span>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => handleFieldChange("subject", e.target.value)}
                  placeholder="Ej. Sistema web a medida, tablero Power BI o automatización ETL"
                  aria-invalid={Boolean(fieldErrors.subject)}
                  className="w-full px-gutter-md py-3 rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-state-change ease-state-change"
                />
                {fieldErrors.subject && (
                  <span className="font-body text-body-sm text-error">
                    {fieldErrors.subject}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-on-surface-variant">
                  Mensaje
                </span>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => handleFieldChange("message", e.target.value)}
                  placeholder="Cuéntame brevemente los objetivos técnicos, plazos o el rol disponible."
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="w-full px-gutter-md py-3 rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-state-change ease-state-change resize-y"
                />
                {fieldErrors.message && (
                  <span className="font-body text-body-sm text-error">
                    {fieldErrors.message}
                  </span>
                )}
              </label>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                {statusMessage && (
                  <span
                    role="status"
                    aria-live="polite"
                    className={`font-body text-body-sm ${
                      isError ? "text-error" : "text-secondary"
                    }`}
                  >
                    {statusMessage}
                  </span>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="ml-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary-container text-on-primary-container font-body font-semibold hover:bg-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-40 disabled:pointer-events-none"
                >
                  <span className="font-body text-label-lg font-semibold">
                    {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                  </span>
                  <Icon name="send" className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
