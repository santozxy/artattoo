import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import {
  DEFAULT_APPEARANCE,
  DEFAULT_CTA_SETTINGS,
  DEFAULT_GALLERY_SETTINGS,
  DEFAULT_HERO_SETTINGS,
  DEFAULT_SECTIONS,
  DEFAULT_SOCIAL_LINKS,
  type CatalogSettings,
} from "./types";

const SETTINGS_DOC_ID = "settings";

function getCatalogDocRef(userId: string) {
  return db
    .collection(Collections.users)
    .doc(userId)
    .collection(Collections.catalog)
    .doc(SETTINGS_DOC_ID);
}

export async function getCatalogSettings(
  userId: string
): Promise<CatalogSettings | null> {
  const docRef = getCatalogDocRef(userId);
  const doc = await docRef.get();

  if (!doc.exists) {
    return null;
  }

  const data = doc.data();
  if (!data) return null;

  return {
    userId: data.userId,
    studioId: data.studioId,
    appearance: {
      ...DEFAULT_APPEARANCE,
      ...data.appearance,
    },
    sections: data.sections || DEFAULT_SECTIONS,
    hero: {
      ...DEFAULT_HERO_SETTINGS,
      ...data.hero,
    },
    gallery: {
      ...DEFAULT_GALLERY_SETTINGS,
      ...data.gallery,
    },
    workImages: data.workImages || [],
    cta: {
      ...DEFAULT_CTA_SETTINGS,
      ...data.cta,
    },
    socialLinks: {
      ...DEFAULT_SOCIAL_LINKS,
      ...data.socialLinks,
    },
    seoTitle: data.seoTitle || null,
    seoDescription: data.seoDescription || null,
    createdAt: data.createdAt?.toDate() || new Date(),
    updatedAt: data.updatedAt?.toDate() || null,
  } as CatalogSettings;
}

export async function getCatalogSettingsBySlug(
  slug: string
): Promise<CatalogSettings | null> {
  // Primeiro, encontra o usuário pelo slug
  const usersSnapshot = await db
    .collection(Collections.users)
    .where("studio.slug", "==", slug)
    .limit(1)
    .get();

  if (usersSnapshot.empty) {
    return null;
  }

  const userId = usersSnapshot.docs[0].id;
  return getCatalogSettings(userId);
}

export function getDefaultCatalogSettings(
  userId: string,
  studioId: string
): CatalogSettings {
  return {
    userId,
    studioId,
    appearance: DEFAULT_APPEARANCE,
    sections: DEFAULT_SECTIONS,
    hero: DEFAULT_HERO_SETTINGS,
    gallery: DEFAULT_GALLERY_SETTINGS,
    workImages: [],
    cta: DEFAULT_CTA_SETTINGS,
    socialLinks: DEFAULT_SOCIAL_LINKS,
    seoTitle: null,
    seoDescription: null,
    createdAt: new Date(),
    updatedAt: null,
  };
}
