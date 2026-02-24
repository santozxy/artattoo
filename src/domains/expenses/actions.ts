"use server";
import { ResponseServerAction, StatusServer } from "@/api/types";
import { db, firebaseAdmin } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { CreateExpense, UpdateExpense } from "./types";

export async function createExpense(userId: string, expense: CreateExpense) {
  try {
    const body = {
      ...expense,
      date: firebaseAdmin.firestore.Timestamp.fromDate(expense.date),
      createdAt: firebaseAdmin.firestore.Timestamp.now(),
    };
    console.log("Creating expense with data:", body);
    await db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.expenses)
      .add(body);

    return {
      status: StatusServer.success,
      message: "Despesa criada com sucesso",
    };
  } catch (error) {
    const err = error as Error;
    console.error("Error creating expense:", err);
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function updateExpense(
  userId: string,
  expenseId: string,
  expense: UpdateExpense,
): Promise<ResponseServerAction> {
  try {
    await db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.expenses)
      .doc(expenseId)
      .update({
        ...expense,
        date: firebaseAdmin.firestore.Timestamp.fromDate(
          expense.date ?? new Date(),
        ),
        updatedAt: firebaseAdmin.firestore.Timestamp.now(),
      });

    return {
      status: StatusServer.success,
      message: "Despesa atualizada com sucesso",
    };
  } catch (error) {
    const err = error as Error;
    console.error(err);

    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function deleteExpense(userId: string, id: string) {
  try {
    await db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.expenses)
      .doc(id)
      .delete();
    console.log("Expense deleted", id);
    return {
      status: StatusServer.success,
      message: "Despesa deletada com sucesso",
    };
  } catch (error) {
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function updateExpenseStatus(
  userId: string,
  expenseId: string,
  active: boolean,
): Promise<ResponseServerAction> {
  try {
    await db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.expenses)
      .doc(expenseId)
      .update({ active: active });

    return {
      status: StatusServer.success,
      message: "Despesa atualizada com sucesso",
    };
  } catch (error) {
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}
