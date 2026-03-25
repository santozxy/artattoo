
export interface CatalogSettings {
  primaryColor: string | null;
  workImages: string[];
}

export interface CatalogSettingsForm { 
  primaryColor: string | null;
  workImages: Array<string | File>;
}