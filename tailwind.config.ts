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
          soft: withAlpha("--mist-soft"),
        },
        silver: {
          DEFAULT: withAlpha("--silver"),
          bright: withAlpha("--silver-bright"),
          dark: withAlpha("--silver-dark"),
        },
        gold: {
          DEFAULT: withAlpha("--gold"),
          soft: withAlpha("--gold-soft"),
          dim: withAlpha("--gold-dim"),
        },
        "on-gold": withAlpha("--on-gold"),
        "surface-hover": withAlpha("--surface-hover"),
      },
      fontFamily: {
        display: ["var(--font-figtree)", "system-ui", "sans-serif"],
        sans: ["var(--font-figtree)", "system-ui", "sans-serif"],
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
