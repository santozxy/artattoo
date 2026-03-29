
import type { CatalogThemeMode } from "@/utils/catalog";

export interface CatalogSettings {
  theme: CatalogThemeMode;
  primaryColor: string | null;
  workImages: string[];
}

export interface CatalogSettingsForm {
  theme: CatalogThemeMode;
  primaryColor: string | null;
  workImages: Array<string | File>;
}