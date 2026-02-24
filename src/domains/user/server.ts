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
    createdAt: user.createdAt.toDate(),
  } as User;
}
