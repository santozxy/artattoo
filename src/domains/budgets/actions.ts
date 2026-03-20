"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { createClientPublic } from "../clients/actions";
import {
  BudgetStatus,
  CreateBudgetFirestore,
  CreateBudgetForm,
  UpdateBudget,
} from "./types";
import { Company } from "../user/types";

export async function createPublicBudget(
  company: Company,
  budget: CreateBudgetForm,
): Promise<ResponseServerAction<{ budgetId: string }>> {
  try {
    const client = await createClientPublic(company.id, budget.client);
    let responsible =
      company.id === budget.responsibleId
        ? { id: company.id, name: company.name }
        : null;

    if (!responsible) {
      responsible = await db
        .collection(Collections.users)
        .doc(company.id)
        .collection(Collections.profissionals)
        .doc(budget.responsibleId)
        .get()
        .then((doc) => {
          if (doc.exists) {
            const data = doc.data();
            return { id: doc.id, name: data?.name || "Responsável" };
          }
          return null;
        });
    }
    const body: CreateBudgetFirestore = {
      bodyPlacement: budget.bodyPlacement,
      description: budget.description,
      height: budget.height,
      preferredShifts: budget.preferredShifts,
      preferredWeekDays: budget.preferredWeekDays,
      price: budget.price,
      style: budget.style,
      width: budget.width,
      status: budget.status,
      type: budget.type,
      referenceImages: budget.referenceImages,
      responsible: {
        id: responsible?.id || "",
        name: responsible?.name || "Responsável não encontrado",
      },
      client: {
        id: client.data?.clientId || "",
        name: budget.client.name,
      },
      createdAt: firestore.Timestamp.now(),
      updatedAt: firestore.Timestamp.now(),
    };

    const docRef = await db
      .collection(Collections.users)
      .doc(company.id)
      .collection(Collections.budgets)
      .add(body);

    return {
      status: StatusServer.success,
      message: "Orçamento criado com sucesso",
      data: {
        budgetId: docRef.id,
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
