import type { CSSProperties } from "react";

export const DEFAULT_CATALOG_PRIMARY_COLOR = "#B98A06";

export function normalizeHexColor(color?: string | null) {
  if (!color) return null;
  return /^#[0-9A-Fa-f]{6}$/.test(color) ? color.toUpperCase() : null;
}

export function resolveCatalogPrimaryColor(color?: string | null) {
  return normalizeHexColor(color) || DEFAULT_CATALOG_PRIMARY_COLOR;
}

export const getStyleForCatalogColor = (color?: string | null) => {
  const normalizedColor = resolveCatalogPrimaryColor(color);

  return {
    "--primary": normalizedColor,
    "--ring": normalizedColor,
  } as CSSProperties;
};
