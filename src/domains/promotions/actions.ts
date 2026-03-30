"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { deleteImage, uploadImage } from "../storage/actions";
import {
    CreatePromotion,
    CreatePromotionFirestore,
    UpdatePromotion,
} from "./types";

export async function createPromotion(
  studioId: string,
  promotion: CreatePromotion,
): Promise<ResponseServerAction<{ id: string }>> {
  try {
    let imageUrl: string | null = null;

    if (promotion.imageUrl) {
      imageUrl = await uploadImage(
        promotion.imageUrl,
        `${studioId}/promotions`,
      );
    }

    const body: CreatePromotionFirestore = {
      ...promotion,
      imageUrl,
      startsAt: firestore.Timestamp.fromDate(promotion.startsAt),
      endsAt: firestore.Timestamp.fromDate(promotion.endsAt),
      createdAt: firestore.Timestamp.now(),
      updatedAt: firestore.Timestamp.now(),
    };

    const promotionRef = await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.promotions)
      .add(body);

    return {
      status: StatusServer.success,
      message: "Promocao criada com sucesso",
      data: { id: promotionRef.id },
    };
  } catch (error) {
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function updatePromotion(
  studioId: string,
  promotionId: string,
  promotion: UpdatePromotion,
): Promise<ResponseServerAction> {
  try {
    const promotionRef = db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.promotions)
      .doc(promotionId);

    const promotionDoc = await promotionRef.get();
    const currentData = promotionDoc.data();

    const body: Record<string, unknown> = {
      updatedAt: firestore.Timestamp.now(),
    };

    if (promotion.title !== undefined) body.title = promotion.title;
    if (promotion.description !== undefined) {
      body.description = promotion.description;
    }
    if (promotion.promotionalPrice !== undefined) {
      body.promotionalPrice = promotion.promotionalPrice;
    }
    if (promotion.originalPrice !== undefined) {
      body.originalPrice = promotion.originalPrice;
    }
    if (promotion.startsAt !== undefined) {
      body.startsAt = firestore.Timestamp.fromDate(promotion.startsAt);
    }
    if (promotion.endsAt !== undefined) {
      body.endsAt = firestore.Timestamp.fromDate(promotion.endsAt);
    }
    if (promotion.active !== undefined) body.active = promotion.active;

    if (promotion.imageUrl !== undefined) {
      if (promotion.imageUrl instanceof File) {
        const uploadedImage = await uploadImage(
          promotion.imageUrl,
          `${studioId}/promotions`,
        );
        body.imageUrl = uploadedImage;

        if (typeof currentData?.imageUrl === "string") {
          await deleteImage(currentData.imageUrl);
        }
      } else {
        body.imageUrl = promotion.imageUrl;

        if (
          promotion.imageUrl === null &&
          typeof currentData?.imageUrl === "string"
        ) {
          await deleteImage(currentData.imageUrl);
        }
      }
    }

    await promotionRef.update(body);

    return {
      status: StatusServer.success,
      message: "Promocao atualizada com sucesso",
    };
  } catch (error) {
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function deletePromotion(
  studioId: string,
  promotionId: string,
): Promise<ResponseServerAction> {
  try {
    const promotionRef = db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.promotions)
      .doc(promotionId);

    const promotionDoc = await promotionRef.get();
    const promotionData = promotionDoc.data();

    if (promotionData?.imageUrl) {
      await deleteImage(promotionData.imageUrl);
    }

    await promotionRef.delete();

    return {
      status: StatusServer.success,
      message: "Promocao removida com sucesso",
    };
  } catch (error) {
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}
