import React from "react";

export type IconName =
  | "download"
  | "check_circle"
  | "close"
  | "menu"
  | "arrow_downward"
  | "terminal"
  | "trending_up"
  | "speed"
  | "bolt"
  | "savings"
  | "north_east"
  | "code"
  | "database"
  | "cloud_done"
  | "verified"
  | "mail"
  | "schedule"
  | "send";

interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className = "w-5 h-5" }: IconProps) {
  const shared = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: `shrink-0 ${className}`,
  };

  switch (name) {
    case "download":
      return (
        <svg {...shared}>
          <path d="M12 4v11" />
          <path d="m7.5 11.5 4.5 4.5 4.5-4.5" />
          <path d="M4 19h16" />
        </svg>
      );
    case "check_circle":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <path d="m8.5 12.2 2.4 2.4 4.8-5.1" />
        </svg>
      );
    case "close":
      return (
        <svg {...shared}>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      );
    case "menu":
      return (
        <svg {...shared}>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </svg>
      );
    case "arrow_downward":
      return (
        <svg {...shared}>
          <path d="M12 5v14" />
          <path d="m6 13 6 6 6-6" />
        </svg>
      );
    case "terminal":
      return (
        <svg {...shared}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="m7 9 3 3-3 3" />
          <path d="M12 15h5" />
        </svg>
      );
    case "trending_up":
      return (
        <svg {...shared}>
          <path d="m3 17 6-6 4 4 8-8" />
          <path d="M15 7h6v6" />
        </svg>
      );
    case "speed":
      return (
        <svg {...shared}>
          <path d="M4.6 17a9 9 0 1 1 14.8 0" />
          <path d="m12 14 4-5" />
          <circle cx="12" cy="14" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "bolt":
      return (
        <svg {...shared}>
          <path d="M13 2 4 14h7l-1 8 10-12h-7l0-8Z" />
        </svg>
      );
    case "savings":
      return (
        <svg {...shared}>
          <path d="M19 11c0-3.3-3.1-6-7-6-2.8 0-5.2 1.4-6.3 3.4L3 9.5V13l2.2.7c.7 1.4 1.9 2.5 3.3 3.1V19h2.5v-1.5c.3 0 .7.1 1 .1.8 0 1.6-.1 2.3-.3V19H17v-2.6c1.3-1.2 2-2.9 2-5.4Z" />
          <path d="M10.5 8.5h3" />
          <circle cx="15.5" cy="10.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "north_east":
      return (
        <svg {...shared}>
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
        </svg>
      );
    case "code":
      return (
        <svg {...shared}>
          <path d="m8 8-4 4 4 4" />
          <path d="m16 8 4 4-4 4" />
          <path d="m14 5-4 14" />
        </svg>
      );
    case "database":
      return (
        <svg {...shared}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
          <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
        </svg>
      );
    case "cloud_done":
      return (
        <svg {...shared}>
          <path d="M7 18h10a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.2 8.7 4 4 0 0 0 7 18Z" />
          <path d="m9.5 13 1.8 1.8 3.7-3.8" />
        </svg>
      );
    case "verified":
      return (
        <svg {...shared}>
          <path d="M12 2.8 14.5 4.4l3-.2 1.2 2.7 2.5 1.7-.7 2.9.7 2.9-2.5 1.7-1.2 2.7-3-.2L12 21.2l-2.5-1.6-3 .2-1.2-2.7-2.5-1.7.7-2.9-.7-2.9 2.5-1.7 1.2-2.7 3 .2L12 2.8Z" />
          <path d="m9 12.2 2 2 4.2-4.4" />
        </svg>
      );
    case "mail":
      return (
        <svg {...shared}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );
    case "schedule":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.5 2" />
        </svg>
      );
    case "send":
      return (
        <svg {...shared}>
          <path d="M21 3 10 14" />
          <path d="m21 3-7 18-4-7-7-4 18-7Z" />
        </svg>
      );
  }
}

export function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={`fill-current shrink-0 ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={`fill-current shrink-0 ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}
