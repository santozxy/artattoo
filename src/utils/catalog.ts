import type { CSSProperties } from "react";
import type {
  AppearanceSettings,
  CatalogSettings,
  GallerySettings,
  HeroSettings,
} from "@/domains/catalog/types";

export const DEFAULT_CATALOG_PRIMARY_COLOR = "#B98A06";
export type CatalogThemeMode = "light" | "dark";
export const DEFAULT_CATALOG_THEME_MODE: CatalogThemeMode = "light";
export const DEFAULT_HERO_SETTINGS: HeroSettings = {
  layout: "centered",
  backgroundImage: null,
  overlayOpacity: 60,
  badgeText: "Catálogo ativo",
  ctaText: "Solicitar orçamento",
  ctaSecondaryText: "Ver trabalhos",
};

export const DEFAULT_GALLERY_SETTINGS: GallerySettings = {
  layout: "grid",
  columns: 3,
  showCaptions: false,
};

export const DEFAULT_APPEARANCE: AppearanceSettings = {
  theme: "dark",
  primaryColor: DEFAULT_CATALOG_PRIMARY_COLOR,
  fontStyle: "modern",
  borderRadius: "large",
  showParticles: true,
  showGallery: true,
  showReviews: true,
};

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

export function getDefaultCatalogSettings(): CatalogSettings {
  return {
    appearance: DEFAULT_APPEARANCE,
    hero: DEFAULT_HERO_SETTINGS,
    gallery: DEFAULT_GALLERY_SETTINGS,
    workImages: [],
    seoTitle: null,
    seoDescription: null,
  };
}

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

function hexToRgb(hex: string) {
  const normalizedHex = hex.replace("#", "");
  const r = parseInt(normalizedHex.slice(0, 2), 16);
  const g = parseInt(normalizedHex.slice(2, 4), 16);
  const b = parseInt(normalizedHex.slice(4, 6), 16);
  return { r, g, b };
}

function toLinearRgbChannel(channel: number) {
  const normalized = channel / 255;
  return normalized <= 0.03928
    ? normalized / 12.92
    : ((normalized + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const rl = toLinearRgbChannel(r);
  const gl = toLinearRgbChannel(g);
  const bl = toLinearRgbChannel(b);
  return 0.2126 * rl + 0.7152 * gl + 0.0722 * bl;
}

function contrastRatio(colorA: string, colorB: string) {
  const luminanceA = relativeLuminance(colorA);
  const luminanceB = relativeLuminance(colorB);
  const lightest = Math.max(luminanceA, luminanceB);
  const darkest = Math.min(luminanceA, luminanceB);
  return (lightest + 0.05) / (darkest + 0.05);
}

function getAccessibleForeground(primaryHex: string) {
  const lightText = "#FFFFFF";
  const darkText = "#111827";
  const contrastWithLight = contrastRatio(primaryHex, lightText);
  const contrastWithDark = contrastRatio(primaryHex, darkText);
  return contrastWithLight >= contrastWithDark ? lightText : darkText;
}

export const getStyleForCatalogColor = (
  color?: string | null,
  mode?: string | null,
) => {
  const normalizedColor = resolveCatalogPrimaryColor(color);
  const resolvedMode = resolveCatalogThemeMode(mode);
  const modeVars =
    resolvedMode === "dark" ? CATALOG_DARK_VARS : CATALOG_LIGHT_VARS;
  const primaryForeground = getAccessibleForeground(normalizedColor);

  return {
    ...modeVars,
    "--primary": normalizedColor,
    "--primary-foreground": primaryForeground,
    "--ring": normalizedColor,
  } as unknown as CSSProperties;
};
