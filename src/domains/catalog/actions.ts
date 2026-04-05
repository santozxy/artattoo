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
  type CatalogSettingsForm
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
  data: CatalogSettingsForm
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
      (image): image is string => typeof image === "string"
    );
    const newFiles = data.workImages.filter(
      (image): image is File => image instanceof File
    );
    const uploadedUrls = await uploadImages(newFiles, `${user.id}/catalog`);
    const workImages = [...existingUrls, ...uploadedUrls];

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
      (imageUrl) => imageUrl && !nextImagesSet.has(imageUrl)
    );

    if (imagesToDelete.length > 0) {
      await Promise.all(imagesToDelete.map((imageUrl) => deleteImage(imageUrl)));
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
      },
      sections: normalizedSections,
      hero: {
        layout: DEFAULT_HERO_SETTINGS.layout,
        backgroundImage: DEFAULT_HERO_SETTINGS.backgroundImage,
        overlayOpacity: DEFAULT_HERO_SETTINGS.overlayOpacity,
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
      data: updatedSettings || getDefaultCatalogSettings(user.id, user.studio.id),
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

// Migrar dados antigos do user.catalog para a nova collection
export async function migrateCatalogData(): Promise<
  ResponseServerAction<CatalogSettings>
> {
  const user = await getUser();

  if (!user) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  try {
    // Verificar se já existe na nova collection
    const existingSettings = await getCatalogSettings(user.id);
    if (existingSettings) {
      return {
        status: StatusServer.success,
        message: "Dados já migrados",
        data: existingSettings,
      };
    }

    // Buscar dados antigos do documento do usuário
    const userDoc = await db.collection(Collections.users).doc(user.id).get();
    const userData = userDoc.data();
    const oldCatalog = userData?.catalog;

    // Criar nova configuração com dados antigos ou padrões
    const newSettings: Omit<CatalogSettings, "createdAt" | "updatedAt"> = {
      userId: user.id,
      studioId: user.studio.id,
      appearance: {
        theme: oldCatalog?.theme || DEFAULT_APPEARANCE.theme,
        primaryColor: oldCatalog?.primaryColor || DEFAULT_APPEARANCE.primaryColor,
        fontStyle: DEFAULT_APPEARANCE.fontStyle,
        borderRadius: DEFAULT_APPEARANCE.borderRadius,
        showPoweredBy: true,
      },
      sections: DEFAULT_SECTIONS.map((section) => ({
        ...section,
        enabled:
          section.id === "reviews"
            ? oldCatalog?.showReviewsSection ?? true
            : true,
      })),
      hero: DEFAULT_HERO_SETTINGS,
      gallery: DEFAULT_GALLERY_SETTINGS,
      workImages: oldCatalog?.workImages || [],
      cta: DEFAULT_CTA_SETTINGS,
      socialLinks: {
        instagram: user.studio.instagram || null,
        facebook: user.studio.facebook || null,
        tiktok: null,
        youtube: null,
        twitter: null,
      },
      seoTitle: null,
      seoDescription: null,
    };

    const docRef = getCatalogDocRef(user.id);
    await docRef.set({
      ...newSettings,
      createdAt: firestore.Timestamp.now(),
      updatedAt: null,
    });

    const createdSettings = await getCatalogSettings(user.id);

    return {
      status: StatusServer.success,
      message: "Dados migrados com sucesso!",
      data: createdSettings || getDefaultCatalogSettings(user.id, user.studio.id),
    };
  } catch (error) {
    console.error("Erro ao migrar dados do catálogo:", error);
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message || "Erro ao migrar dados do catálogo",
    };
  }
}
