"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { createClientPublic } from "../clients/actions";
import { uploadImage } from "../storage/actions";
import { getUserById } from "../user/server";
import { Company } from "../user/types";
import {
  BudgetStatus,
  CreateBudgetFirestore,
  CreateBudgetForm,
  UpdateBudget,
} from "./types";
import { getClientById } from "../clients/server";

export async function createPublicBudget(
  company: Company,
  budget: CreateBudgetForm,
) {
  try {
    const createClient = await createClientPublic(company.id, budget.client);
    const clientId = createClient.data?.id || "";
    const client = await getClientById(company.id, clientId);
    if (!client) {
      return {
        status: StatusServer.error,
        message: "Cliente não foi encontrado",
      };
    }

    const responsible = await getUserById(company.id);
    if (!responsible) {
      return {
        status: StatusServer.error,
        message: "Responsável não encontrado",
      };
    }

    const imagesURL = budget.referenceImages
      ? await Promise.all(
          budget.referenceImages.map((base64) =>
            uploadImage({
              base64,
              folder: `${company.id}/budgets`,
            }),
          ),
        )
      : [];

    const body: CreateBudgetFirestore = {
      bodyPlacement: budget.bodyPlacement,
      description: budget.description,
      preferredShifts: budget.preferredShifts,
      preferredWeekDays: budget.preferredWeekDays,
      price: budget.price || null,
      size: budget.size,
      status: "pending",
      service: budget.service,
      referenceImages: imagesURL.map((img) => img.url) || [],
      responsible: {
        id: responsible.id,
        name: responsible.name,
      },
      client: {
        id: client.id,
        name: client.name,
        email: client.email,
        phone: client.phone,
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
    const { professionalId, ...budgetData } = budget;

    const body = {
      ...budgetData,
      updatedAt: firestore.Timestamp.now(),
    } as Record<string, unknown>;

    if (professionalId) {
      const responsible = await getUserById(professionalId);
      if (!responsible) {
        return {
          status: StatusServer.error,
          message: "Profissional responsável não encontrado",
        };
      }

      body.responsible = responsible;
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
