"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { getUser } from "@/domains/user/server";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import {
    DEFAULT_CATALOG_PRIMARY_COLOR,
    DEFAULT_CATALOG_THEME_MODE,
    normalizeHexColor,
    resolveCatalogThemeMode,
} from "@/utils/catalog";
import { deleteImage, uploadImages } from "../storage/actions";
import { CatalogSettings, CatalogSettingsForm } from "./types";

export async function updateCatalog(
  data: CatalogSettingsForm,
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
    const existingUrls = data.workImages.filter(
      (image): image is string => typeof image === "string",
    );
    const newFiles = data.workImages.filter(
      (image): image is File => image instanceof File,
    );
    const uploadedUrls = await uploadImages(newFiles, `${user.id}/catalog`);
    const workImages = [...existingUrls, ...uploadedUrls];

    const nextTheme = resolveCatalogThemeMode(
      data.theme || user.catalog?.theme || DEFAULT_CATALOG_THEME_MODE,
    );

    const currentPrimaryColor =
      user.catalog?.primaryColor || DEFAULT_CATALOG_PRIMARY_COLOR;
    const requestedPrimaryColor = normalizeHexColor(data.primaryColor);
    const nextPrimaryColor = requestedPrimaryColor || currentPrimaryColor;
    const nextShowReviewsSection =
      data.showReviewsSection ??
      user.catalog?.showReviewsSection ??
      user.catalog?.showReviewStars ??
      true;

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
      "catalog.theme": nextTheme,
      "catalog.primaryColor": nextPrimaryColor,
      "catalog.showReviewsSection": nextShowReviewsSection,
      updatedAt: firestore.Timestamp.now(),
    });

    return {
      status: StatusServer.success,
      message: "Configurações do catálogo atualizadas com sucesso!",
      data: {
        theme: nextTheme,
        workImages,
        primaryColor: nextPrimaryColor,
        showReviewsSection: nextShowReviewsSection,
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
