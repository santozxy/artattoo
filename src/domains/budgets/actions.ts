"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { BudgetStatus, CreateBudget, UpdateBudget } from "./types";

export async function createBudget(
  companyId: string,
  budget: CreateBudget,
): Promise<ResponseServerAction<{ budgetId: string }>> {
  try {
    const body = {
      ...budget,
      createdAt: firestore.Timestamp.now(),
      updatedAt: firestore.Timestamp.now(),
    };

    const docRef = await db
      .collection(Collections.users)
      .doc(companyId)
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
