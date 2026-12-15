import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ADC6FF",
        "on-primary": "#002E6A",
        "primary-container": "#4D8EFF",
        "on-primary-container": "#001C46",
        secondary: "#4EDEA3",
        "on-secondary": "#003824",
        "secondary-container": "#00A572",
        "on-secondary-container": "#002114",
        tertiary: "#FFB786",
        "on-tertiary": "#502400",
        error: "#FFB4AB",
        "on-error": "#690005",
        background: "#0B1326",
        "on-background": "#DAE2FD",
        surface: "#0B1326",
        "surface-dim": "#0B1326",
        "surface-bright": "#31394D",
        "surface-container-lowest": "#060E20",
        "surface-container-low": "#131B2E",
        "surface-container": "#171F33",
        "surface-container-high": "#222A3D",
        "surface-container-highest": "#2D3449",
        "on-surface": "#DAE2FD",
        "surface-variant": "#424754",
        "on-surface-variant": "#C2C6D6",
        outline: "#8C909F",
        "outline-variant": "#424754",
        "inverse-surface": "#DAE2FD",
        "inverse-on-surface": "#283044",
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "96px",
        "page-margin": "24px",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        headline: ["var(--font-space-grotesk)", "sans-serif"],
        title: ["var(--font-geist)", "sans-serif"],
        body: ["var(--font-geist)", "sans-serif"],
        label: ["var(--font-geist-mono)", "monospace"],
        metric: ["var(--font-space-grotesk)", "sans-serif"],
      },
      fontSize: {
        "display-lg": [
          "56px",
          { lineHeight: "62px", letterSpacing: "-1.2px", fontWeight: "700" },
        ],
        "display-lg-mobile": [
          "32px",
          { lineHeight: "38px", letterSpacing: "-0.6px", fontWeight: "700" },
        ],
        "headline-lg": [
          "36px",
          { lineHeight: "44px", letterSpacing: "-0.5px", fontWeight: "700" },
        ],
        "headline-lg-mobile": [
          "28px",
          { lineHeight: "34px", letterSpacing: "-0.3px", fontWeight: "700" },
        ],
        "headline-md": [
          "24px",
          { lineHeight: "32px", letterSpacing: "-0.2px", fontWeight: "600" },
        ],
        "title-lg": ["20px", { lineHeight: "28px", fontWeight: "600" }],
        "title-md": ["16px", { lineHeight: "24px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["15px", { lineHeight: "24px", fontWeight: "400" }],
        "body-sm": ["13px", { lineHeight: "20px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "20px", fontWeight: "500" }],
        "label-md": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.3px", fontWeight: "500" },
        ],
        "label-sm": [
          "11px",
          { lineHeight: "16px", letterSpacing: "0.4px", fontWeight: "500" },
        ],
        "metric-lg": [
          "36px",
          { lineHeight: "42px", letterSpacing: "-0.5px", fontWeight: "700" },
        ],
        "metric-lg-mobile": ["28px", { lineHeight: "34px", fontWeight: "700" }],
      },
      transitionDuration: {
        "state-change": "120ms",
        "surface-enter": "200ms",
      },
      transitionDelay: {
        "state-change": "0ms",
        "surface-enter": "0ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
