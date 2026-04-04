"use client";

import { Collections } from "@/lib/firebase/collections";
import { db } from "@/lib/firebase/firebase";
import { timestampToDate } from "@/utils/firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { Review } from "./types";

export async function getReviews(studioId: string): Promise<Review[]> {
  const reviewsRef = collection(
    db,
    Collections.users,
    studioId,
    Collections.reviews,
  );

  const reviewsQuery = query(reviewsRef, orderBy("createdAt", "desc"));
  const querySnapshot = await getDocs(reviewsQuery);

  return querySnapshot.docs.map((reviewDoc): Review => {
    const data = reviewDoc.data();
    const createdAt = timestampToDate(data.createdAt) ?? new Date();

    return {
      id: reviewDoc.id,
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