import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { timestampToDate } from "@/utils/firebase";
import { Promotion } from "./types";

export async function getPromotionsByStudioId(
  studioId: string,
): Promise<Promotion[]> {
  const snapshot = await db
    .collection(Collections.users)
    .doc(studioId)
    .collection(Collections.promotions)
    .orderBy("createdAt", "desc")
    .get();

  return snapshot.docs.map((docItem): Promotion => {
    const data = docItem.data();
    const startsAt = timestampToDate(data.startsAt) ?? new Date();
    const endsAt = timestampToDate(data.endsAt) ?? startsAt;
    const createdAt = timestampToDate(data.createdAt) ?? startsAt;

    return {
      id: docItem.id,
      title: data.title,
      description: data.description ?? null,
      imageUrl: data.imageUrl ?? null,
      promotionalPrice: data.promotionalPrice,
      originalPrice: data.originalPrice ?? null,
      startsAt,
      endsAt,
      active: Boolean(data.active),
      createdAt,
      updatedAt: timestampToDate(data.updatedAt),
    };
  });
}

export async function getActivePromotionsByStudioId(
  studioId: string,
): Promise<Promotion[]> {
  const promotions = await getPromotionsByStudioId(studioId);
  const now = new Date();

  return promotions.filter(
    (promotion) =>
      promotion.active && promotion.startsAt <= now && promotion.endsAt >= now,
  );
}
