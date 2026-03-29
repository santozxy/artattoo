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
      ...data,
      id: docItem.id,
      startsAt,
      endsAt,
      createdAt,
      updatedAt: timestampToDate(data.updatedAt),
    } as Promotion;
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
