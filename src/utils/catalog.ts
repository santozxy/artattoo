import type { CSSProperties } from "react";

export const DEFAULT_CATALOG_PRIMARY_COLOR = "#B98A06";
export type CatalogThemeMode = "light" | "dark";
export const DEFAULT_CATALOG_THEME_MODE: CatalogThemeMode = "light";

const CATALOG_LIGHT_VARS = {
  "--background": "oklch(97.614% 0.00011 271.152)",
  "--foreground": "oklch(0.141 0.005 285.823)",
  "--card": "oklch(1 0 0)",
  "--card-foreground": "oklch(0.141 0.005 285.823)",
  "--popover": "oklch(1 0 0)",
  "--popover-foreground": "oklch(0.141 0.005 285.823)",
  "--secondary": "oklch(0.967 0.001 286.375)",
  "--secondary-foreground": "oklch(0.21 0.006 285.885)",
  "--muted": "oklch(0.967 0.001 286.375)",
  "--muted-foreground": "oklch(0.552 0.016 285.938)",
  "--accent": "oklch(0.967 0.001 286.375)",
  "--accent-foreground": "oklch(0.21 0.006 285.885)",
  "--border": "#e4e4e7",
  "--input": "oklch(0.92 0.004 286.32)",
} as const;

const CATALOG_DARK_VARS = {
  "--background": "oklch(0.141 0.005 285.823)",
  "--foreground": "oklch(0.985 0 0)",
  "--card": "oklch(0.21 0.006 285.885)",
  "--card-foreground": "oklch(0.985 0 0)",
  "--popover": "oklch(0.21 0.006 285.885)",
  "--popover-foreground": "oklch(0.985 0 0)",
  "--secondary": "oklch(0.274 0.006 286.033)",
  "--secondary-foreground": "oklch(0.985 0 0)",
  "--muted": "oklch(0.274 0.006 286.033)",
  "--muted-foreground": "oklch(0.705 0.015 286.067)",
  "--accent": "oklch(0.274 0.006 286.033)",
  "--accent-foreground": "oklch(0.985 0 0)",
  "--border": "#ffffff1a",
  "--input": "oklch(1 0 0 / 15%)",
} as const;

export function normalizeHexColor(color?: string | null) {
  if (!color) return null;
  return /^#[0-9A-Fa-f]{6}$/.test(color) ? color.toUpperCase() : null;
}

export function resolveCatalogThemeMode(
  mode?: string | null,
): CatalogThemeMode {
  return mode === "dark" ? "dark" : DEFAULT_CATALOG_THEME_MODE;
}

export function resolveCatalogPrimaryColor(color?: string | null) {
  return normalizeHexColor(color) || DEFAULT_CATALOG_PRIMARY_COLOR;
}

export const getStyleForCatalogColor = (
  color?: string | null,
  mode?: string | null,
) => {
  const normalizedColor = resolveCatalogPrimaryColor(color);
  const resolvedMode = resolveCatalogThemeMode(mode);
  const modeVars = resolvedMode === "dark" ? CATALOG_DARK_VARS : CATALOG_LIGHT_VARS;

  return {
    ...modeVars,
    "--primary": normalizedColor,
    "--ring": normalizedColor,
  } as unknown as CSSProperties;
};
