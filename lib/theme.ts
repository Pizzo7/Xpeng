import type { CSSProperties } from "react";
import theme from "@/site/theme.json";

export { theme };

/** Colours from site/theme.json as the CSS variables used in tailwind.config.ts. */
export const themeVars = {
  "--ink": theme.background,
  "--ink-soft": theme.backgroundSoft,
  "--ink-muted": theme.backgroundMuted,
  "--mist": theme.text,
  "--mist-dim": theme.textDim,
  "--placeholder": theme.placeholder,
  "--line": theme.line,
  "--line-strong": theme.lineStrong,
  "--accent": theme.accent,
  "--accent-bright": theme.accentBright,
  "--accent-soft": theme.accentSoft,
  "--accent-light": theme.accentLight,
  "--panel": theme.panel,
  "--panel-warm": theme.panelWarm,
  "--panel-cool": theme.panelCool,
  "--panel-light": theme.panelLight,
} as CSSProperties;
