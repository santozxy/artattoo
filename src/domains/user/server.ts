import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { getUserSession } from "@/lib/next-auth/auth";
import { redirect } from "next/navigation";
import { User } from "./types";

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

export async function getUserById(userId: string, isProfessional = false) {
  if (isProfessional) {
    const professionalRef = db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.profissionals)
      .doc(userId);
    const professionalDoc = await professionalRef.get();

    if (!professionalDoc.exists) return null;
    const professional = professionalDoc.data();
    if (!professional) return null;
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
  const userRef = db.collection(Collections.users).doc(userId);
  const userDoc = await userRef.get();

  if (!userDoc.exists) return null;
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
