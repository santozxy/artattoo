import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { Service } from "@/utils/services";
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

export async function getActiveProfessionalsByCompanyId(companyId: string) {
  const professionalsRef = db
    .collection(Collections.users)
    .doc(companyId)
    .collection(Collections.professionals);

  const querySnapshot = await professionalsRef
    .where("active", "==", true)
    .get();

  return querySnapshot.docs.map((doc) => {
    const data = doc.data();

    return {
      id: doc.id,
      name: data.name as string,
      imageUrl: (data.imageUrl as string | null) || null,
      bio: (data.bio as string | null) || null,
      services: (data.services as Service[]) || [],
      catalog: {
        workImages:
          (data.catalog?.workImages as string[]) ||
          (data.workImages as string[]) ||
          [],
      },
    };
  });
}
