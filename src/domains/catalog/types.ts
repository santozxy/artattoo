export interface ProfessionalCatalog {
  workImages: string[];
}

export interface CatalogSettings extends ProfessionalCatalog {
  primaryColor: string | null;
}
