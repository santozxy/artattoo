import type { CatalogThemeMode } from "@/utils/catalog";

// Tipos de seções disponíveis na landing page
export type LandingSectionType =
  | "hero"
  | "about"
  | "services"
  | "gallery"
  | "promotions"
  | "reviews"
  | "location"
  | "cta";

// Configuração de cada seção
export interface LandingSection {
  id: LandingSectionType;
  enabled: boolean;
  order: number;
  customTitle?: string | null;
  customDescription?: string | null;
}

// Layout do hero
export type HeroLayout = "centered" | "split" | "fullwidth";

// Configurações do Hero
export interface HeroSettings {
  layout: HeroLayout; 
  backgroundImage: string | null;
  overlayOpacity: number; // 0-100
  showAvatar: boolean;
  showRating: boolean;
  showBadge: boolean;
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

// Configurações do CTA
export interface CtaSettings {
  enabled: boolean;
  title: string | null;
  description: string | null;
  buttonText: string | null;
  showWhatsapp: boolean;
}

// Configurações de redes sociais
export interface SocialLinks {
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
  youtube: string | null;
  twitter: string | null;
}

// Configurações de aparência
export interface AppearanceSettings {
  theme: CatalogThemeMode;
  primaryColor: string;
  fontStyle: "modern" | "classic" | "bold";
  borderRadius: "none" | "small" | "medium" | "large";
  showPoweredBy: boolean;
  showParticles: boolean;
}

// Configuração completa do catálogo/landing page
export interface CatalogSettings {
  // Identificação
  userId: string;
  studioId: string;

  // Aparência
  appearance: AppearanceSettings;

  // Seções
  sections: LandingSection[];

  // Hero
  hero: HeroSettings;

  // Galeria
  gallery: GallerySettings;
  workImages: string[];

  // CTA
  cta: CtaSettings;

  // Redes sociais
  socialLinks: SocialLinks;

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
  sections: LandingSection[];
  hero: Omit<HeroSettings, "backgroundImage"> & {
    backgroundImage: string | File | null;
  };
  gallery: GallerySettings;
  workImages: Array<string | File>;
  cta: CtaSettings;
  socialLinks: SocialLinks;
  seoTitle: string | null;
  seoDescription: string | null;
}

// Valores padrão para novas configurações
export const DEFAULT_SECTIONS: LandingSection[] = [
  { id: "hero", enabled: true, order: 0 },
  { id: "about", enabled: true, order: 1 },
  { id: "services", enabled: true, order: 2 },
  { id: "gallery", enabled: true, order: 3 },
  { id: "promotions", enabled: true, order: 4 },
  { id: "reviews", enabled: true, order: 5 },
  { id: "location", enabled: true, order: 6 },
  { id: "cta", enabled: true, order: 7 },
];

export const DEFAULT_HERO_SETTINGS: HeroSettings = {
  layout: "centered",
  backgroundImage: null,
  overlayOpacity: 60,
  showAvatar: true,
  showRating: true,
  showBadge: true,
  badgeText: "Catálogo ativo",
  ctaText: "Solicitar orçamento",
  ctaSecondaryText: "Ver trabalhos",
};

export const DEFAULT_GALLERY_SETTINGS: GallerySettings = {
  layout: "grid",
  columns: 3,
  showCaptions: false,
};

export const DEFAULT_CTA_SETTINGS: CtaSettings = {
  enabled: true,
  title: "Pronto para sua próxima tattoo?",
  description: "Entre em contato e vamos transformar sua ideia em arte.",
  buttonText: "Solicitar orçamento",
  showWhatsapp: true,
};

export const DEFAULT_SOCIAL_LINKS: SocialLinks = {
  instagram: null,
  facebook: null,
  tiktok: null,
  youtube: null,
  twitter: null,
};

export const DEFAULT_APPEARANCE: AppearanceSettings = {
  theme: "dark",
  primaryColor: "#B98A06",
  fontStyle: "modern",
  borderRadius: "large",
  showPoweredBy: true,
  showParticles: true,
};

// Labels para exibição
export const SECTION_LABELS: Record<LandingSectionType, string> = {
  hero: "Hero",
  about: "Sobre",
  services: "Serviços",
  gallery: "Galeria",
  promotions: "Promoções",
  reviews: "Avaliações",
  location: "Localização",
  cta: "Chamada para ação",
};
