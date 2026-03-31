"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { createClientPublic } from "../clients/actions";
import { getClientById } from "../clients/server";
import { uploadImages } from "../storage/actions";
import { Studio } from "../user/types";
import {
  BudgetStatus,
  CreateBudgetFirestore,
  CreateBudgetForm,
  UpdateBudget
} from "./types";

export async function createPublicBudget(
  studio: Studio,
  budget: CreateBudgetForm,
) {
  try {
    const createClient = await createClientPublic(studio.id, budget.client);
    const clientId = createClient.data?.id || "";
    const client = await getClientById(studio.id, clientId);
    if (!client) {
      return {
        status: StatusServer.error,
        message: "Cliente não foi encontrado",
      };
    }
    const uploadedUrls = await uploadImages(
      budget.referenceImages,
      `${studio.id}/budgets`,
    );
    const body: CreateBudgetFirestore = {
      bodyPlacement: budget.bodyPlacement,
      description: budget.description || null,
      preferredShifts: budget.preferredShifts,
      preferredWeekDays: budget.preferredWeekDays || [],
      price: budget.price || null,
      size: budget.size,
      status: "pending",
      service: budget.service,
      referenceImages: uploadedUrls,
      client: {
        id: client.id,
        name: client.name,
        email: client.email,
        phone: client.phone,
      },
      createdAt: firestore.Timestamp.now(),
      updatedAt: firestore.Timestamp.now(),
    };

    const budgetRef = await db
      .collection(Collections.users)
      .doc(studio.id)
      .collection(Collections.budgets)
      .add(body);

    return {
      status: StatusServer.success,
      message: "Orçamento criado com sucesso",
      data: {
        budgetId: budgetRef.id,
        createdAt: new Date().toISOString(),
        studioName: studio.name,
        clientName: client.name,
        service: budget.service,
      },
    };
  } catch (error) {
    console.error("Error creating budget", error);
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function updateBudget(
  userId: string,
  budgetId: string,
  budget: UpdateBudget,
): Promise<ResponseServerAction> {
  try {
    const hasPriceUpdate = Object.prototype.hasOwnProperty.call(budget, "price");

    const body = {
      ...budget,
      ...(hasPriceUpdate
        ? { status: budget.price ? "approved" : budget.status || "pending" }
        : {}),
      updatedAt: firestore.Timestamp.now(),
    }

    await db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.budgets)
      .doc(budgetId)
      .update(body);

    return {
      status: StatusServer.success,
      message: "Orçamento atualizado com sucesso",
    };
  } catch (error) {
    console.error("Error updating budget", error);
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function cancelBudget(
  userId: string,
  budgetId: string,
): Promise<ResponseServerAction> {
  try {
    await db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.budgets)
      .doc(budgetId)
      .update({
        status: "canceled",
        updatedAt: firestore.Timestamp.now(),
      });

    return {
      status: StatusServer.success,
      message: "Orçamento cancelado com sucesso",
    };
  } catch (error) {
    console.error("Error canceling budget", error);
    const err = error as Error;

    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function updateBudgetStatus(
  userId: string,
  budgetId: string,
  status: BudgetStatus,
): Promise<ResponseServerAction> {
  try {
    await db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.budgets)
      .doc(budgetId)
      .update({
        status,
        updatedAt: firestore.Timestamp.now(),
      });

    return {
      status: StatusServer.success,
      message: "Status do orçamento atualizado com sucesso",
    };
  } catch (error) {
    console.error("Error updating budget status", error);
    const err = error as Error;

    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}
