import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { timestampToDate } from "@/utils/firebase";
import { Review } from "./types";

export async function getReviewsByStudioId(
  studioId: string,
): Promise<Review[]> {
  const snapshot = await db
    .collection(Collections.users)
    .doc(studioId)
    .collection(Collections.reviews)
    .orderBy("createdAt", "desc")
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      createdAt: timestampToDate(data.createdAt),
      updatedAt: timestampToDate(data.updatedAt),
    } as Review;
  });
}

export async function getPublishedReviewsByStudioId(
  studioId: string,
  maxItems = 8,
): Promise<Review[]> {
  const snapshot = await db
    .collection(Collections.users)
    .doc(studioId)
    .collection(Collections.reviews)
    .where("published", "==", true)
    .orderBy("createdAt", "desc")
    .limit(maxItems)
    .get();

  return snapshot.docs.map((doc): Review => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      createdAt: timestampToDate(data.createdAt),
      updatedAt: timestampToDate(data.updatedAt),
    } as Review;
  });
}
