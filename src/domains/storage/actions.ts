"use server";
import { randomUUID } from "crypto";
import { getStorage } from "firebase-admin/storage";
import sharp from "sharp";

const storage = getStorage().bucket();

export async function uploadImage(base64: string | File, folder: string) {
  const quality = 80;

  if (base64 instanceof File) {
    const buffer = await base64.arrayBuffer();
    const compressedBuffer = await sharp(Buffer.from(buffer))
      .resize({ withoutEnlargement: true })
      .webp({ quality })
      .toBuffer();

    const path = `artattoo/${folder}/${randomUUID()}.webp`;

    const file = storage.file(path);
    await file.save(compressedBuffer, {
      contentType: "image/webp",
      resumable: true,
    });

    const [url] = await file.getSignedUrl({
      action: "read",
      expires: "03-01-3000",
    });
    return url;
  }

  const buffer = Buffer.from(
    base64.replace(/^data:image\/\w+;base64,/, ""),
    "base64",
  );

  const compressedBuffer = await sharp(buffer)
    .resize({ withoutEnlargement: true })
    .webp({ quality })
    .toBuffer();

  const path = `artattoo/${folder}/${randomUUID()}.webp`;

  const file = storage.file(path);

  await file.save(compressedBuffer, {
    contentType: "image/webp",
    resumable: true,
  });

  const [url] = await file.getSignedUrl({
    action: "read",
    expires: "03-01-3000",
  });

  return url;
}

export async function uploadImages(
  images: (string | File)[] | null | undefined,
  folder: string,
) {
  if (!Array.isArray(images) || images.length === 0) {
    return [];
  }

  const urls: string[] = [];
  for (const image of images) {
    const url = await uploadImage(image, folder);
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
