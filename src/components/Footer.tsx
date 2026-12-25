"use client";

import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioContent } from "@/data/translations";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

export function Footer() {
  const { locale } = useLanguage();
  const { profile, ui } = getPortfolioContent(locale);

  const isLinkedinConfigured =
    profile.linkedinUrl.startsWith("http://") ||
    profile.linkedinUrl.startsWith("https://");

  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest">
      <div className="max-w-[1200px] mx-auto px-page-margin lg:px-gutter-xl py-8 flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="font-label text-label-md text-on-surface-variant">
            © 2026 {profile.fullName} · {ui.footer.tagline}
          </span>
        </div>

        <div className="flex items-center gap-gutter-md">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs px-3 py-2 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-outline transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <GitHubIcon className="w-4 h-4" />
            <span className="font-body text-label-lg">GitHub</span>
          </a>

          {isLinkedinConfigured && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-3 py-2 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <LinkedInIcon className="w-4 h-4" />
              <span className="font-body text-label-lg">LinkedIn</span>
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
