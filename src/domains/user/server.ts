import { DEFAULT_CATALOG_PRIMARY_COLOR } from "@/domains/catalog/utils";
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
  const catalog = {
    workImages: (user.catalog?.workImages as string[] | undefined) || [],
    primaryColor:
      (user.catalog?.primaryColor as string | null | undefined) ||
      DEFAULT_CATALOG_PRIMARY_COLOR,
  };

  return {
    ...user,
    catalog,
    company: {
      ...user.company,
      about: (user.company?.about as string | null | undefined) ?? null,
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

  if (!userDoc.exists) {
    const professionalRef = db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.professionals)
      .doc(userId);
    const professionalDoc = await professionalRef.get();
    if (!professionalDoc.exists) {
      return null;
    }
    const professional = professionalDoc.data();
    if (!professional) {
      return null;
    }
    return {
      ...professional,
      subscription: {
        ...professional.subscription,
        start: professional.subscription?.start.toDate(),
      },
      createdAt: professional.createdAt.toDate(),
      updatedAt: professional.updatedAt
        ? professional.updatedAt.toDate()
        : professional.createdAt.toDate(),
    } as User;
  }
  const user = userDoc.data();
  if (!user) return null;

  return {
    ...user,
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

  return {
    id: userDoc.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    imageUrl: user.imageUrl,
    bio: user.bio,
    catalog: user.catalog,
    company: {
      ...user.company,
      about: (user.company?.about as string | null | undefined) ?? null,
    },
    services: user.services,
    subscription: {
      isSubscribed: user.subscription?.isSubscribed,
      isTrial: user.subscription?.isTrial,
    },
  } as UserBySlugCompany;
}
