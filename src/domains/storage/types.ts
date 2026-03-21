export interface UploadImageParams {
  base64: string;
  folder: string; // ex: "users/{userId}/profile" ou "budgets/{budgetId}"
  width?: number;
  quality?: number;
}

export interface UploadImage {
  path: string;
  url: string;
}
