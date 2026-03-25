"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { getUser } from "@/domains/user/server";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { deleteImage } from "../storage/actions";
import { CatalogSettings } from "./types";
import { DEFAULT_CATALOG_PRIMARY_COLOR, normalizeHexColor } from "./utils";

export async function updateCatalog(
  data: CatalogSettings,
): Promise<ResponseServerAction<CatalogSettings>> {
  const user = await getUser();

  if (!user) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  try {
    const previousWorkImages = user.catalog?.workImages || [];

    const hasBase64Image = data.workImages.some((image) =>
      image.startsWith("data:"),
    );

    if (hasBase64Image) {
      return {
        status: StatusServer.error,
        message:
          "Foram encontradas imagens não enviadas. Faça o upload antes de salvar o catálogo.",
      };
    }

    const workImages = data.workImages.filter((image) =>
      image.startsWith("https:"),
    );
    const currentPrimaryColor =
      user.catalog?.primaryColor || DEFAULT_CATALOG_PRIMARY_COLOR;
    const requestedPrimaryColor = normalizeHexColor(data.primaryColor);
    const nextPrimaryColor = requestedPrimaryColor || currentPrimaryColor;

    const nextImagesSet = new Set(workImages);
    const imagesToDelete = previousWorkImages.filter(
      (imageUrl) => imageUrl && !nextImagesSet.has(imageUrl),
    );

    if (imagesToDelete.length > 0) {
      await Promise.all(
        imagesToDelete.map((imageUrl) => deleteImage(imageUrl)),
      );
    }

    await db.collection(Collections.users).doc(user.id).update({
      "catalog.workImages": workImages,
      "catalog.primaryColor": nextPrimaryColor,
      updatedAt: firestore.Timestamp.now(),
    });

    return {
      status: StatusServer.success,
      message: "Configurações do catálogo atualizadas com sucesso!",
      data: {
        workImages,
        primaryColor: nextPrimaryColor,
      },
    };
  } catch (error) {
    console.error("Erro ao atualizar configurações do catálogo:", error);
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message || "Erro ao atualizar configurações do catálogo",
    };
  }
}
