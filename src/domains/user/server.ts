import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { getUserSession } from "@/lib/next-auth/auth";
import { redirect } from "next/navigation";
import { User, UserBySlugCompany } from "./types";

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
  const companyWithLegacyCatalog = user.company as {
    about?: string | null;
    catalog?: { about?: string | null };
  };

  return {
    ...user,
    company: {
      ...user.company,
      about:
        companyWithLegacyCatalog.about ??
        companyWithLegacyCatalog.catalog?.about ??
        null,
    },
    subscription: {
      ...user.subscription,
      start: user.subscription?.start.toDate(),
    },
    createdAt: user.createdAt.toDate(),
    updatedAt: user.updatedAt
      ? user.updatedAt.toDate()
      : user.createdAt.toDate(),
  } as User;
}

export async function getUserById(userId: string) {
  const userRef = db.collection(Collections.users).doc(userId);
  const userDoc = await userRef.get();

  if (!userDoc.exists) return null;
  const user = userDoc.data();
  if (!user) return null;
  const companyWithLegacyCatalog = user.company as {
    about?: string | null;
    catalog?: { about?: string | null };
  };

  return {
    ...user,
    company: {
      ...user.company,
      about:
        companyWithLegacyCatalog.about ??
        companyWithLegacyCatalog.catalog?.about ??
        null,
    },
    subscription: {
      ...user.subscription,
      start: user.subscription?.start.toDate(),
    },
    createdAt: user.createdAt.toDate(),
    updatedAt: user.updatedAt
      ? user.updatedAt.toDate()
      : user.createdAt.toDate(),
  } as User;
}

export async function getUserBySlugCompany(slug: string) {
  const querySnapshot = await db
    .collection(Collections.users)
    .where("company.slug", "==", slug)
    .get();

  if (querySnapshot.empty) {
    return null;
  }

  const userDoc = querySnapshot.docs[0];
  const user = userDoc.data();
  if (!user) return null;
  const companyWithLegacyCatalog = user.company as {
    about?: string | null;
    catalog?: { about?: string | null };
  };

  return {
    id: userDoc.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    imageUrl: user.imageUrl,
    bio: user.bio,
    workImages: user.workImages || [],
    company: {
      ...user.company,
      about:
        companyWithLegacyCatalog.about ??
        companyWithLegacyCatalog.catalog?.about ??
        null,
    },
    services: user.services,
    subscription: {
      isSubscribed: user.subscription?.isSubscribed,
      isTrial: user.subscription?.isTrial,
    },
  } as UserBySlugCompany;
}
