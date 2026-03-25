import { Collections } from "@/lib/firebase/collections";
import { db } from "@/lib/firebase/firebase";
import { timestampToDate } from "@/utils/firebase";
import { doc, getDoc } from "firebase/firestore";
import { User } from "next-auth";

export async function getUserById(studioId: string) {
  const userRef = doc(db, Collections.users, studioId);
  const userDoc = await getDoc(userRef);

  if (!userDoc.exists) return null;

  const user = userDoc.data();

  if (!user) return null;
  return {
    ...user,
    createdAt: timestampToDate(user.createdAt),
    updatedAt: timestampToDate(user.updatedAt),
    subscription: {
      ...user.subscription,
      start: timestampToDate(user.subscription.start),
      nextCharge: timestampToDate(user.subscription.nextCharge),
    },
  } as User;
}
