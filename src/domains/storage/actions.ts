"use server";
import { getStorage } from "firebase-admin/storage";
import { randomUUID } from "crypto";
import sharp from "sharp";

type UploadImageParams = {
  base64: string;
  folder: string; // ex: "employees", "spaces", "users"
  userId: string;
  width?: number;
  quality?: number;
};

type UploadImageResult = {
  path: string;
  url: string;
};

const storage = getStorage().bucket();

export async function uploadImage({
  base64,
  folder,
  userId,
  width = 900,
  quality = 60,
}: UploadImageParams): Promise<UploadImageResult | null> {
  if (!base64) return null;

  const buffer = Buffer.from(
    base64.replace(/^data:image\/\w+;base64,/, ""),
    "base64",
  );

  const compressedBuffer = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toBuffer();

  const path = `rentz/${userId}/${folder}/${randomUUID()}.webp`;

  const file = storage.file(path);

  await file.save(compressedBuffer, {
    contentType: "image/webp",
    resumable: false,
  });

  const [url] = await file.getSignedUrl({
    action: "read",
    expires: "03-01-2500",
  });

  return {
    path,
    url,
  };
}

export async function deleteImage(url: string) {
  if (!url) return;

  try {
    // 1. Remove query params
    const cleanUrl = decodeURIComponent(url.split("?")[0]);

    // 2. Remove domínio e bucket
    const path = cleanUrl.replace(
      /^https:\/\/storage\.googleapis\.com\/[^/]+\//,
      "",
    );

    if (!path) {
      console.error("Path inválido para delete");
      return;
    }

    await storage.file(path).delete();
  } catch (error) {
    console.error("Erro ao deletar imagem:", error);
  }
}

