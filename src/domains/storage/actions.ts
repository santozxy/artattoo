"use server";
import { getStorage } from "firebase-admin/storage";
import { randomUUID } from "crypto";
import sharp from "sharp";
import { UploadImageParams } from "./types";

const storage = getStorage().bucket();

export async function uploadImage({
  base64,
  folder,
  width = 900,
  quality = 60,
}: UploadImageParams) {
  const buffer = Buffer.from(
    base64.replace(/^data:image\/\w+;base64,/, ""),
    "base64",
  );

  const compressedBuffer = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toBuffer();

  const path = `artattoo/${folder}/${randomUUID()}.webp`;

  const file = storage.file(path);

  await file.save(compressedBuffer, {
    contentType: "image/webp",
    resumable: false,
  });

  const [url] = await file.getSignedUrl({
    action: "read",
    expires: "03-01-3000",
  });

  return {
    path,
    url,
  };
}

export async function uploadImages(images: string[], folder: string) {
  const urls: string[] = [];
  for (const image of images) {
    const { url } = await uploadImage({
      base64: image,
      folder,
    });
    urls.push(url);
  }
  return urls;
}

export async function deleteImage(url: string) {
  try {
    const cleanUrl = decodeURIComponent(url.split("?")[0]);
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

export async function deleteImages(urls: string[]) {
  for (const url of urls) {
    await deleteImage(url);
  }
}
