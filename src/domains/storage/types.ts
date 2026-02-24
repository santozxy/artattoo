export interface UploadImageParams {
  base64: string;
  folder: string; // ex: "employees", "spaces", "users"
  userId: string;
  width?: number;
  quality?: number;
}

export interface UploadImage {
  path: string;
  url: string;
}
