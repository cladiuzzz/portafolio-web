"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/translations";
import { GitHubIcon, Icon, LinkedInIcon } from "@/components/Icons";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot anti-spam (oculto)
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
  website: "",
};

const CALENDAR_URL = process.env.NEXT_PUBLIC_CALENDAR_URL || "";
const WHATSAPP_URL = process.env.NEXT_PUBLIC_WHATSAPP_URL || "";

export function ContactForm() {
  const { locale } = useLanguage();
  const { profile, ui } = getPortfolioContent(locale);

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

    const handlePrefill = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (typeof custom.detail === "string" && custom.detail.trim()) {
        setStatusMessage(null);
        setIsError(false);
        setFieldErrors((prev) => ({ ...prev, subject: undefined }));
        setFormData((prev) => ({ ...prev, subject: custom.detail.trim() }));
      }
    };

    window.addEventListener("prefill-contact-subject", handlePrefill);
    return () =>
      window.removeEventListener("prefill-contact-subject", handlePrefill);
  }, []);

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
        setStatusMessage(data.message || ui.contact.networkError);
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
      setStatusMessage(ui.contact.networkError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contacto"
      className="border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-[1200px] mx-auto px-page-margin lg:px-gutter-xl py-16 lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Información de contacto y canales directos */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {ui.contact.heading}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {ui.contact.subheading}
            </p>

            <div className="flex flex-col gap-gutter-sm pt-gutter-sm">
              <div className="flex items-center gap-gutter-sm text-on-surface-variant">
                <Icon name="mail" className="w-5 h-5 text-primary" />
                <a
                  href={`mailto:${profile.email}`}
                  className="font-body text-body-md text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change break-all"
                >
                  {profile.email}
                </a>
              </div>
              <div className="flex items-center gap-gutter-sm text-on-surface-variant">
                <Icon name="schedule" className="w-5 h-5 text-secondary" />
                <span className="font-body text-body-md text-on-surface-variant">
                  {profile.location}
                </span>
              </div>
            </div>

            {/* Accesos rápidos */}
            <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-outline-variant">
              <span className="font-label text-label-sm text-on-surface-variant">
                {ui.contact.quickChannelsLabel}
              </span>
              <div className="flex flex-wrap gap-gutter-sm">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs px-3 py-2 rounded bg-surface-container border border-outline-variant text-on-surface hover:border-primary hover:text-primary font-body text-label-lg transition-colors duration-state-change ease-state-change"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs px-3 py-2 rounded bg-surface-container border border-outline-variant text-on-surface hover:border-outline font-body text-label-lg transition-colors duration-state-change ease-state-change"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                {CALENDAR_URL && (
                  <a
                    href={CALENDAR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs px-3 py-2 rounded bg-surface-container-high border border-secondary/40 text-secondary hover:border-secondary font-body text-label-lg transition-colors duration-state-change ease-state-change"
                  >
                    <Icon name="schedule" className="w-4 h-4" />
                    <span>{ui.contact.scheduleCall}</span>
                  </a>
                )}
                {WHATSAPP_URL && (
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs px-3 py-2 rounded bg-surface-container-high border border-secondary/40 text-secondary hover:border-secondary font-body text-label-lg transition-colors duration-state-change ease-state-change"
                  >
                    <Icon name="send" className="w-4 h-4" />
                    <span>{ui.contact.whatsappDirect}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Formulario limpio con validación servidor + anti-spam */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-gutter-lg lg:p-gutter-xl rounded-md bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-md"
            >
              {/* Campo Honeypot anti-spam oculto para usuarios humanos */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => handleFieldChange("website", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface-variant">
                    {ui.contact.nameLabel}
                  </span>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleFieldChange("name", e.target.value)}
                    placeholder={ui.contact.namePlaceholder}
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
                    {ui.contact.emailLabel}
                  </span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    placeholder={ui.contact.emailPlaceholder}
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
                  {ui.contact.subjectLabel}
                </span>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => handleFieldChange("subject", e.target.value)}
                  placeholder={ui.contact.subjectPlaceholder}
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
                  {ui.contact.messageLabel}
                </span>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => handleFieldChange("message", e.target.value)}
                  placeholder={ui.contact.messagePlaceholder}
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
                    {isSubmitting
                      ? ui.contact.submitLoading
                      : ui.contact.submitIdle}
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
