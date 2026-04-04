"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { Appointment } from "@/domains/appointments/types";
import { getUserBySlugStudio } from "@/domains/user/server";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { buildReviewCookieName } from "@/utils/reviews";
import { cookies } from "next/headers";
import { getUser } from "../user/server";
import { CreatePublicReview, CreateReviewFirestore } from "./types";

const REVIEW_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export async function createPublicReview(
  slug: string,
  review: CreatePublicReview,
): Promise<ResponseServerAction<{ id: string }>> {
  try {
    const studio = await getUserBySlugStudio(slug);
    if (!studio) {
      return {
        status: StatusServer.error,
        message: "Estúdio não encontrado",
      };
    }

    if (!review.appointmentId) {
      return {
        status: StatusServer.error,
        message: "Link de avaliação inválido",
      };
    }

    if (review.rating < 1 || review.rating > 5) {
      return {
        status: StatusServer.error,
        message: "Selecione uma nota entre 1 e 5",
      };
    }

    const appointmentRef = db
      .collection(Collections.users)
      .doc(studio.id)
      .collection(Collections.appointments)
      .doc(review.appointmentId);

    const appointmentDoc = await appointmentRef.get();
    if (!appointmentDoc.exists) {
      return {
        status: StatusServer.error,
        message: "Agendamento não encontrado",
      };
    }

    const appointment = appointmentDoc.data() as Appointment;
    if (appointment.status !== "completed") {
      return {
        status: StatusServer.error,
        message: "A avaliação só pode ser enviada após o atendimento",
      };
    }

    const existingReview = await db
      .collection(Collections.users)
      .doc(studio.id)
      .collection(Collections.reviews)
      .where("appointmentId", "==", review.appointmentId)
      .limit(1)
      .get();

    if (!existingReview.empty) {
      return {
        status: StatusServer.error,
        message: "Esta avaliação já foi enviada",
      };
    }

    const body: CreateReviewFirestore = {
      appointmentId: review.appointmentId,
      clientId: appointment.client.id,
      clientName: appointment.client.name,
      clientPhone: appointment.client.phone,
      service: appointment.service,
      rating: review.rating,
      comment: review.comment?.trim() || null,
      published: true,
      createdAt: firestore.Timestamp.now(),
      updatedAt: firestore.Timestamp.now(),
    };

    const reviewRef = await db
      .collection(Collections.users)
      .doc(studio.id)
      .collection(Collections.reviews)
      .add(body);

    const cookieStore = await cookies();
    cookieStore.set(buildReviewCookieName(slug, review.appointmentId), reviewRef.id, {
      maxAge: REVIEW_COOKIE_MAX_AGE,
      sameSite: "lax",
      httpOnly: true,
      path: `/${slug}/review`,
    });

    return {
      status: StatusServer.success,
      message: "Avaliação enviada com sucesso. Obrigado pelo feedback!",
      data: {
        id: reviewRef.id,
      },
    };
  } catch (error) {
    console.error("Error creating public review", error);
    const err = error as Error;

    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function deleteReview(
  studioId: string,
  reviewId: string,
): Promise<ResponseServerAction> {
  const user = await getUser();
  if (!user) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  if (user.studio.id !== studioId) {
    return {
      status: StatusServer.error,
      message: "Você não tem permissão para gerenciar essas avaliações",
    };
  }

  try {
    await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.reviews)
      .doc(reviewId)
      .delete();

    return {
      status: StatusServer.success,
      message: "Avaliação removida com sucesso",
    };
  } catch (error) {
    console.error("Error deleting review", error);
    const err = error as Error;

    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}