"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { getUser } from "@/domains/user/server";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { normalizeHexColor, resolveCatalogThemeMode } from "@/utils/catalog";
import { deleteImage, uploadImages } from "../storage/actions";
import { getCatalogSettings, getDefaultCatalogSettings } from "./server";
import {
  DEFAULT_APPEARANCE,
  DEFAULT_CTA_SETTINGS,
  DEFAULT_GALLERY_SETTINGS,
  DEFAULT_HERO_SETTINGS,
  DEFAULT_SECTIONS,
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
    const previousWorkImages = currentSettings?.workImages || [];
    const currentSections = currentSettings?.sections || DEFAULT_SECTIONS;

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

    const isReviewsEnabled =
      data.sections.find((section) => section.id === "reviews")?.enabled ??
      currentSections.find((section) => section.id === "reviews")?.enabled ??
      true;
    const isGalleryEnabled =
      data.sections.find((section) => section.id === "gallery")?.enabled ??
      currentSections.find((section) => section.id === "gallery")?.enabled ??
      true;

    const normalizedSections = DEFAULT_SECTIONS.map((section) => {
      if (section.id === "reviews") {
        return { ...section, enabled: isReviewsEnabled };
      }
      if (section.id === "gallery") {
        return { ...section, enabled: isGalleryEnabled };
      }
      return section;
    });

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

    const catalogData = {
      userId: user.id,
      studioId: user.studio.id,
      appearance: {
        theme: normalizedTheme,
        primaryColor: normalizedColor,
        fontStyle: data.appearance.fontStyle || DEFAULT_APPEARANCE.fontStyle,
        borderRadius:
          data.appearance.borderRadius || DEFAULT_APPEARANCE.borderRadius,
        showPoweredBy: DEFAULT_APPEARANCE.showPoweredBy,
        showParticles:
          typeof data.appearance.showParticles === "boolean"
            ? data.appearance.showParticles
            : DEFAULT_APPEARANCE.showParticles,
      },
      sections: normalizedSections,
      hero: {
        layout: DEFAULT_HERO_SETTINGS.layout,
        backgroundImage:
          typeof heroBackgroundImage === "string"
            ? heroBackgroundImage
            : DEFAULT_HERO_SETTINGS.backgroundImage,
        overlayOpacity:
          typeof data.hero.overlayOpacity === "number" &&
          Number.isFinite(data.hero.overlayOpacity)
            ? Math.min(Math.max(data.hero.overlayOpacity, 0), 100)
            : DEFAULT_HERO_SETTINGS.overlayOpacity,
        showAvatar: DEFAULT_HERO_SETTINGS.showAvatar,
        showRating: DEFAULT_HERO_SETTINGS.showRating,
        showBadge: DEFAULT_HERO_SETTINGS.showBadge,
        badgeText: DEFAULT_HERO_SETTINGS.badgeText,
        ctaText: DEFAULT_HERO_SETTINGS.ctaText,
        ctaSecondaryText: DEFAULT_HERO_SETTINGS.ctaSecondaryText,
      },
      gallery: {
        layout: data.gallery.layout || DEFAULT_GALLERY_SETTINGS.layout,
        columns: DEFAULT_GALLERY_SETTINGS.columns,
        showCaptions: DEFAULT_GALLERY_SETTINGS.showCaptions,
      },
      workImages,
      cta: {
        enabled: DEFAULT_CTA_SETTINGS.enabled,
        title: DEFAULT_CTA_SETTINGS.title,
        description: DEFAULT_CTA_SETTINGS.description,
        buttonText: DEFAULT_CTA_SETTINGS.buttonText,
        showWhatsapp: DEFAULT_CTA_SETTINGS.showWhatsapp,
      },
      socialLinks: {
        instagram: data.socialLinks.instagram || null,
        facebook: data.socialLinks.facebook || null,
        tiktok: data.socialLinks.tiktok || null,
        youtube: data.socialLinks.youtube || null,
        twitter: data.socialLinks.twitter || null,
      },
      seoTitle: data.seoTitle || null,
      seoDescription: data.seoDescription || null,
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
