"use client";

import { Collections } from "@/lib/firebase/collections";
import { db } from "@/lib/firebase/firebase";
import { timestampToDate } from "@/utils/firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { Promotion } from "./types";

export async function getPromotions(studioId: string): Promise<Promotion[]> {
  const promotionsRef = collection(
    db,
    Collections.users,
    studioId,
    Collections.promotions,
  );

  const q = query(promotionsRef, orderBy("createdAt", "desc"));
  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map((promotionDoc): Promotion => {
    const data = promotionDoc.data();
    const startsAt = timestampToDate(data.startsAt) ?? new Date();
    const endsAt = timestampToDate(data.endsAt) ?? startsAt;
    const createdAt = timestampToDate(data.createdAt) ?? startsAt;

    return {
      id: promotionDoc.id,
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
