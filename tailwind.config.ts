import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "var(--ink)",
          soft: "var(--ink-soft)",
          muted: "var(--ink-muted)",
        },
        mist: {
          DEFAULT: "var(--mist)",
          dim: "var(--mist-dim)",
          soft: "var(--mist-soft)",
        },
        silver: {
          DEFAULT: "var(--silver)",
          bright: "var(--silver-bright)",
          dark: "var(--silver-dark)",
        },
        gold: {
          DEFAULT: "var(--gold)",
          soft: "var(--gold-soft)",
          dim: "var(--gold-dim)",
        },
        "on-gold": "var(--on-gold)",
        "surface-hover": "var(--surface-hover)",
      },
      fontFamily: {
        display: ["Lato", "Segoe UI", "Helvetica", "Arial", "sans-serif"],
        sans: ["Lato", "Segoe UI", "Helvetica", "Arial", "sans-serif"],
      },
      spacing: {
        section: "2.25rem",
        "section-sm": "1.25rem",
      },
      maxWidth: {
        content: "72rem",
        narrow: "42rem",
      },
      letterSpacing: {
        brand: "0.08em",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        shimmer: "shimmer 1.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
