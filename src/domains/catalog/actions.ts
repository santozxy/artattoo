"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { getUser } from "@/domains/user/server";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import {
  DEFAULT_APPEARANCE,
  DEFAULT_GALLERY_SETTINGS,
  DEFAULT_HERO_SETTINGS,
  normalizeHexColor,
  resolveCatalogThemeMode,
} from "@/utils/catalog";
import { deleteImage, uploadImages } from "../storage/actions";
import { getCatalogSettings, getDefaultCatalogSettings } from "./server";
import {
  type CatalogSettings,
  type CatalogSettingsForm,
} from "./types";

const SETTINGS_DOC_ID = "settings";

function getCatalogDocRef(userId: string) {
  return db
    .collection(Collections.users)
    .doc(userId)
    .collection(Collections.catalog)
    .doc(SETTINGS_DOC_ID);
}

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
    const currentSettings = await getCatalogSettings(user.id);
    const isPro = Boolean(user.subscription?.isPro);
    const previousWorkImages = currentSettings?.workImages || [];
    // Processar imagens
    const existingUrls = data.workImages.filter(
      (image): image is string => typeof image === "string",
    );
    const newFiles = data.workImages.filter(
      (image): image is File => image instanceof File,
    );
    const uploadedUrls = await uploadImages(newFiles, `${user.id}/catalog`);
    const workImages = [...existingUrls, ...uploadedUrls];

    let heroBackgroundImage = data.hero.backgroundImage;
    if (heroBackgroundImage instanceof File) {
      const [uploadedBg] = await uploadImages(
        [heroBackgroundImage],
        `${user.id}/catalog/hero`,
      );
      heroBackgroundImage = uploadedBg || null;
    }

    // Deletar imagens removidas
    const nextImagesSet = new Set(workImages);
    const imagesToDelete = previousWorkImages.filter(
      (imageUrl) => imageUrl && !nextImagesSet.has(imageUrl),
    );

    if (imagesToDelete.length > 0) {
      await Promise.all(
        imagesToDelete.map((imageUrl) => deleteImage(imageUrl)),
      );
    }

    // Normalizar dados
    const normalizedTheme = resolveCatalogThemeMode(data.appearance.theme);
    const normalizedColor =
      normalizeHexColor(data.appearance.primaryColor) ||
      DEFAULT_APPEARANCE.primaryColor;
    const currentAppearance = currentSettings?.appearance;
    const currentHero = currentSettings?.hero;

    const catalogData = {
      userId: user.id,
      studioId: user.studio.id,
      appearance: {
        theme: normalizedTheme,
        primaryColor: normalizedColor,
        fontStyle: isPro
          ? (data.appearance.fontStyle || DEFAULT_APPEARANCE.fontStyle)
          : (currentAppearance?.fontStyle || DEFAULT_APPEARANCE.fontStyle),
        borderRadius: isPro
          ? (data.appearance.borderRadius || DEFAULT_APPEARANCE.borderRadius)
          : (currentAppearance?.borderRadius || DEFAULT_APPEARANCE.borderRadius),
        showPoweredBy: DEFAULT_APPEARANCE.showPoweredBy,
        showParticles:
          typeof data.appearance.showParticles === "boolean"
            ? data.appearance.showParticles
            : DEFAULT_APPEARANCE.showParticles,
        showGallery:
          typeof data.appearance.showGallery === "boolean"
            ? data.appearance.showGallery
            : DEFAULT_APPEARANCE.showGallery,
        showReviews:
          typeof data.appearance.showReviews === "boolean"
            ? data.appearance.showReviews
            : DEFAULT_APPEARANCE.showReviews,
      },
      hero: {
        layout: DEFAULT_HERO_SETTINGS.layout,
        backgroundImage: isPro
          ? typeof heroBackgroundImage === "string"
            ? heroBackgroundImage
            : DEFAULT_HERO_SETTINGS.backgroundImage
          : (currentHero?.backgroundImage || DEFAULT_HERO_SETTINGS.backgroundImage),
        overlayOpacity:
          isPro &&
          typeof data.hero.overlayOpacity === "number" &&
          Number.isFinite(data.hero.overlayOpacity)
            ? Math.min(Math.max(data.hero.overlayOpacity, 0), 100)
            : (currentHero?.overlayOpacity || DEFAULT_HERO_SETTINGS.overlayOpacity),
        badgeText: isPro
          ? (data.hero.badgeText || DEFAULT_HERO_SETTINGS.badgeText)
          : (currentHero?.badgeText || DEFAULT_HERO_SETTINGS.badgeText),
        ctaText: isPro
          ? (data.hero.ctaText || DEFAULT_HERO_SETTINGS.ctaText)
          : (currentHero?.ctaText || DEFAULT_HERO_SETTINGS.ctaText),
        ctaSecondaryText: isPro
          ? (data.hero.ctaSecondaryText || DEFAULT_HERO_SETTINGS.ctaSecondaryText)
          : (currentHero?.ctaSecondaryText || DEFAULT_HERO_SETTINGS.ctaSecondaryText),
      },
      gallery: {
        layout: data.gallery.layout || DEFAULT_GALLERY_SETTINGS.layout,
        columns: DEFAULT_GALLERY_SETTINGS.columns,
        showCaptions: DEFAULT_GALLERY_SETTINGS.showCaptions,
      },
      workImages,
      seoTitle: isPro ? data.seoTitle || null : (currentSettings?.seoTitle || null),
      seoDescription: isPro
        ? data.seoDescription || null
        : (currentSettings?.seoDescription || null),
      updatedAt: firestore.Timestamp.now(),
    };

    const docRef = getCatalogDocRef(user.id);
    const doc = await docRef.get();

    if (doc.exists) {
      await docRef.update(catalogData);
    } else {
      await docRef.set({
        ...catalogData,
        createdAt: firestore.Timestamp.now(),
      });
    }

    const updatedSettings = await getCatalogSettings(user.id);

    return {
      status: StatusServer.success,
      message: "Configurações do catálogo atualizadas com sucesso!",
      data:
        updatedSettings || getDefaultCatalogSettings(user.id, user.studio.id),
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
