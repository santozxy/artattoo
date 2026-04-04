import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { timestampToDate } from "@/utils/firebase";
import { Review } from "./types";

export async function getReviewsByStudioId(studioId: string): Promise<Review[]> {
  const snapshot = await db
    .collection(Collections.users)
    .doc(studioId)
    .collection(Collections.reviews)
    .orderBy("createdAt", "desc")
    .get();

  return snapshot.docs.map((docItem): Review => {
    const data = docItem.data();
    const createdAt = timestampToDate(data.createdAt) ?? new Date();

    return {
      id: docItem.id,
      appointmentId: String(data.appointmentId || ""),
      clientId: String(data.clientId || ""),
      clientName: String(data.clientName || "Cliente"),
      clientPhone: String(data.clientPhone || ""),
      service: data.service,
      rating: Number(data.rating || 0),
      comment: data.comment ?? null,
      published: Boolean(data.published),
      createdAt,
      updatedAt: timestampToDate(data.updatedAt),
    };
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

  return snapshot.docs.map((docItem): Review => {
    const data = docItem.data();
    const createdAt = timestampToDate(data.createdAt) ?? new Date();

    return {
      id: docItem.id,
      appointmentId: String(data.appointmentId || ""),
      clientId: String(data.clientId || ""),
      clientName: String(data.clientName || "Cliente"),
      clientPhone: String(data.clientPhone || ""),
      service: data.service,
      rating: Number(data.rating || 0),
      comment: data.comment ?? null,
      published: true,
      createdAt,
      updatedAt: timestampToDate(data.updatedAt),
    };
  });
}