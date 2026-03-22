"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { createClientPublic } from "../clients/actions";
import { getProfessionalById } from "../professionals/server";
import { uploadImage } from "../storage/actions";
import { getUserById } from "../user/server";
import { Company } from "../user/types";
import {
  BudgetStatus,
  CreateBudgetFirestore,
  CreateBudgetForm,
  UpdateBudget,
} from "./types";

export async function createPublicBudget(
  company: Company,
  budget: CreateBudgetForm,
) {
  try {
    const client = await createClientPublic(company.id, budget.client);
    const responsible =
      company.id === budget.professionalId
        ? await getUserById(budget.professionalId)
        : await getProfessionalById(budget.professionalId);

    const imagesURL = await Promise.all(
      budget.referenceImages.map((base64) =>
        uploadImage({
          base64,
          folder: `${company.id}/budgets`,
        }),
      ),
    );

    const body: CreateBudgetFirestore = {
      bodyPlacement: budget.bodyPlacement,
      description: budget.description,
      preferredShifts: budget.preferredShifts,
      preferredWeekDays: budget.preferredWeekDays,
      price: budget.price || null,
      size: budget.size,
      status: "pending",
      serviceType: budget.serviceType,
      referenceImages: imagesURL.map((img) => img.url) || [],
      responsible: {
        id: responsible?.id || "",
        name: responsible?.name || "Responsável desconhecido",
      },
      client: {
        id: client.data?.id || "",
        name: client.data?.name || "Cliente desconhecido",
      },
      createdAt: firestore.Timestamp.now(),
      updatedAt: firestore.Timestamp.now(),
    };

    await db
      .collection(Collections.users)
      .doc(company.id)
      .collection(Collections.budgets)
      .add(body);

    return {
      status: StatusServer.success,
      message: "Orçamento criado com sucesso",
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
    const body = {
      ...budget,
      updatedAt: firestore.Timestamp.now(),
    };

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

export async function deleteBudget(
  userId: string,
  budgetId: string,
): Promise<ResponseServerAction> {
  try {
    await db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.budgets)
      .doc(budgetId)
      .delete();

    return {
      status: StatusServer.success,
      message: "Orçamento deletado com sucesso",
    };
  } catch (error) {
    console.error("Error deleting budget", error);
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
