import { Collections } from "@/lib/firebase/collections";
import { db } from "@/lib/firebase/firebase";
import { doc, getDoc } from "firebase/firestore";
import { User } from "next-auth";

export async function getUserById(companyId: string) {
  const userRef = doc(db, Collections.users, companyId);
  const userDoc = await getDoc(userRef);

  if (!userDoc.exists) return null;

  const user = userDoc.data();

  if (!user) return null;
  return {
    ...user,
    createdAt: user.createdAt.toDate(),
    subscription: {
      ...user.subscription,
      start: user.subscription.start.toDate(),
      nextCharge: user.subscription.nextCharge.toDate(),
    },
  } as User;
}
