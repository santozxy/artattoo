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

  return querySnapshot.docs.map((doc): Review => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      createdAt: timestampToDate(data.createdAt),
      updatedAt: timestampToDate(data.updatedAt),
    } as Review;
  });
}
