import type { CatalogThemeMode } from "@/utils/catalog";

// Layout do hero
export type HeroLayout = "centered" | "split" | "fullwidth";

// Configurações do Hero
export interface HeroSettings {
  layout: HeroLayout;
  backgroundImage: string | null;
  overlayOpacity: number; // 0-100
  badgeText: string | null;
  ctaText: string | null;
  ctaSecondaryText: string | null;
}

// Configurações da Galeria
export interface GallerySettings {
  layout: "grid" | "masonry" | "carousel";
  columns: 2 | 3 | 4;
  showCaptions: boolean;
}

// Configurações de aparência
export interface AppearanceSettings {
  theme: CatalogThemeMode;
  primaryColor: string;
  fontStyle: "modern" | "classic" | "bold";
  borderRadius: "none" | "small" | "medium" | "large";
  showPoweredBy: boolean;
  showParticles: boolean;
  showGallery: boolean;
  showReviews: boolean;
}

// Configuração completa do catálogo/landing page
export interface CatalogSettings {
  // Identificação
  userId: string;
  studioId: string;

  // Aparência
  appearance: AppearanceSettings;

  // Hero
  hero: HeroSettings;

  // Galeria
  gallery: GallerySettings;
  workImages: string[];

  // SEO
  seoTitle: string | null;
  seoDescription: string | null;

  // Timestamps
  createdAt: Date;
  updatedAt: Date | null;
}

// Formulário para atualização do catálogo
export interface CatalogSettingsForm {
  appearance: AppearanceSettings;
  hero: Omit<HeroSettings, "backgroundImage"> & {
    backgroundImage: string | File | null;
  };
  gallery: GallerySettings;
  workImages: Array<string | File>;
  seoTitle: string | null;
  seoDescription: string | null;
}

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
  primaryColor: "#B98A06",
  fontStyle: "modern",
  borderRadius: "large",
  showPoweredBy: true,
  showParticles: true,
  showGallery: true,
  showReviews: true,
};
