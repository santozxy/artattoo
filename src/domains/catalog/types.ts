export interface UserCatalog {
  workImages: string[];
}

export interface CatalogSettings extends UserCatalog {
  primaryColor: string | null;
}
