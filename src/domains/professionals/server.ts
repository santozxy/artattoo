import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { Professional } from "./types";

export async function getProfessionalById(userId: string) {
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
  } as Professional;
}
