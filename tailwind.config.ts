import type { Config } from "tailwindcss";

/** Lets classes like text-mist/70 work with CSS variable colours. */
const withAlpha = (name: string) =>
  `color-mix(in srgb, var(${name}) calc(<alpha-value> * 100%), transparent)`;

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
          DEFAULT: withAlpha("--ink"),
          soft: withAlpha("--ink-soft"),
          muted: withAlpha("--ink-muted"),
        },
        mist: {
          DEFAULT: withAlpha("--mist"),
          dim: withAlpha("--mist-dim"),
        },
        accent: {
          DEFAULT: withAlpha("--accent"),
          bright: withAlpha("--accent-bright"),
          soft: withAlpha("--accent-soft"),
          light: withAlpha("--accent-light"),
        },
        panel: {
          DEFAULT: withAlpha("--panel"),
          warm: withAlpha("--panel-warm"),
          cool: withAlpha("--panel-cool"),
          light: withAlpha("--panel-light"),
        },
        line: {
          DEFAULT: withAlpha("--line"),
          strong: withAlpha("--line-strong"),
        },
        placeholder: withAlpha("--placeholder"),
        "surface-hover": withAlpha("--surface-hover"),
      },
      fontFamily: {
        display: ["var(--font-site)", "system-ui", "sans-serif"],
        sans: ["var(--font-site)", "system-ui", "sans-serif"],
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
    },
  },
  plugins: [],
};

export default config;
