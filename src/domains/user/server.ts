import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { getUserSession } from "@/lib/next-auth/auth";
import { timestampToDate } from "@/utils/firebase";
import { redirect } from "next/navigation";
import { Role } from "./enums";
import { SocialLinks, User, UserBySlugStudio, WhatsappSettings } from "./types";

function normalizeWhatsappSettings(
  whatsapp: Partial<WhatsappSettings> | undefined,
): WhatsappSettings {
  return {
    newAppointment: whatsapp?.newAppointment ?? false,
    newBudgetCreated:
      whatsapp?.newBudgetCreated ?? whatsapp?.newBudget ?? false,
    budgetPriceDefined:
      whatsapp?.budgetPriceDefined ?? whatsapp?.newBudget ?? false,
    cancelBudget: whatsapp?.cancelBudget ?? false,
    updateAppointment: whatsapp?.updateAppointment ?? false,
    cancelAppointment: whatsapp?.cancelAppointment ?? false,
    appointmentReview: whatsapp?.appointmentReview ?? true,
  };
}

function normalizeUserSocialLinks(
  socialLinks: Partial<SocialLinks> | undefined,
): SocialLinks {
  return {
    instagram: socialLinks?.instagram ?? null,
    facebook: socialLinks?.facebook ?? null,
    tiktok: socialLinks?.tiktok ?? null,
    youtube: socialLinks?.youtube ?? null,
    twitter: socialLinks?.twitter ?? null,
  };
}

export async function getUser() {
  const session = await getUserSession();
  if (!session?.id) {
    redirect("/login");
  }
  const userRef = db.collection(Collections.users).doc(session.id);
  const userDoc = await userRef.get();

  if (!userDoc.exists) return null;
  const user = userDoc.data();
  if (!user) return null;

  return {
    ...user,
    whatsapp: normalizeWhatsappSettings(user.whatsapp),
    socialLinks: normalizeUserSocialLinks(user.socialLinks),
    studio: {
      ...user.studio,
      slogan: user.studio?.slogan || null,
      styles: user.studio?.styles || [],
    },
    subscription: {
      ...user.subscription,
      start: timestampToDate(user.subscription?.start),
      updatedAt: timestampToDate(user.subscription?.updatedAt),
    },
    createdAt: timestampToDate(user.createdAt),
    updatedAt: timestampToDate(user.updatedAt),
  } as User;
}

export async function getUserById(userId: string) {
  const userRef = db.collection(Collections.users).doc(userId);
  const userDoc = await userRef.get();

  if (!userDoc.exists) return null;

  const user = userDoc.data();
  if (!user) return null;

  return {
    ...user,
    whatsapp: normalizeWhatsappSettings(user.whatsapp),
    socialLinks: normalizeUserSocialLinks(user.socialLinks),
    subscription: {
      ...user.subscription,
      start: timestampToDate(user.subscription?.start),
      updatedAt: timestampToDate(user.subscription?.updatedAt),
    },
    createdAt: timestampToDate(user.createdAt),
    updatedAt: timestampToDate(user.updatedAt, timestampToDate(user.createdAt)),
  } as User;
}

export async function getUserBySlugStudio(slug: string) {
  const querySnapshot = await db
    .collection(Collections.users)
    .where("studio.slug", "==", slug)
    .where("role", "==", Role.Admin)
    .get();

  if (querySnapshot.empty) {
    return null;
  }

  const ownerDoc = querySnapshot.docs.find(
    (docItem) =>
      (docItem.data().studio as { id?: string } | undefined)?.id === docItem.id,
  );
  const userDoc = ownerDoc || querySnapshot.docs[0];
  const user = userDoc.data();
  if (!user) return null;

  return {
    id: userDoc.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    imageUrl: user.imageUrl,
    bio: user.bio,
    studio: {
      ...user.studio,
      slogan: user.studio?.slogan || null,
      styles: user.studio?.styles || [],
    },
    services: user.services,
    socialLinks: normalizeUserSocialLinks(user.socialLinks),
    subscription: {
      isSubscribed: user.subscription?.isSubscribed,
      isTrial: user.subscription?.isTrial,
    },
  } as UserBySlugStudio;
}
