"use client";

import { pageSize, PaginatedResponse } from "@/hooks/use-paginated-firebase-list";
import { Collections } from "@/lib/firebase/collections";
import { db } from "@/lib/firebase/firebase";
import { timestampToDate } from "@/utils/firebase";
import {
  collection,
  doc,
  DocumentSnapshot,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  QueryConstraint,
  startAfter,
  where,
} from "firebase/firestore";
import {
  Budget,
  BudgetPriceSuggestion,
  BudgetPriceSuggestionInput,
  BudgetStatus,
} from "./types";


export async function getBudgets(userId: string, status?: BudgetStatus) {
  try {
    const budgetsRef = collection(
      db,
      Collections.users,
      userId,
      Collections.budgets,
    );

    const constraints: QueryConstraint[] = [];

    if (status) {
      constraints.push(where("status", "==", status));
    }

    constraints.push(orderBy("createdAt", "desc"));

    const budgetsQuery = query(budgetsRef, ...constraints);
    const querySnapshot = await getDocs(budgetsQuery);

    const budgets = querySnapshot.docs.map((doc) => {
      const data = doc.data();
      const createdAt = timestampToDate(data.createdAt) ?? new Date();

      return {
        ...data,
        id: doc.id,
        createdAt,
        updatedAt: timestampToDate(data.updatedAt),
      };
    });
    return budgets as Budget[];
  } catch (error) {
    console.error("Error getting budgets", error);
    return [];
  }
}

export async function getBudgetsPaginated(
  userId: string,
  pageParam: DocumentSnapshot | null,
  status?: BudgetStatus,
): Promise<PaginatedResponse<Budget, DocumentSnapshot>> {
  try {
    const budgetsRef = collection(
      db,
      Collections.users,
      userId,
      Collections.budgets,
    );

    const constraints: QueryConstraint[] = [];

    if (status) {
      constraints.push(where("status", "==", status));
    }

    constraints.push(orderBy("createdAt", "asc")); 
    constraints.push(limit(pageSize));

    if (pageParam) {
      constraints.push(startAfter(pageParam));
    }

    const budgetsQuery = query(budgetsRef, ...constraints);
    const querySnapshot = await getDocs(budgetsQuery);

    const items = querySnapshot.docs.map((doc) => {
      const data = doc.data();
      const createdAt = timestampToDate(data.createdAt) ?? new Date();

      return {
        ...data,
        id: doc.id,
        createdAt,
        updatedAt: timestampToDate(data.updatedAt),
      } as Budget;
    });

    const lastDoc = querySnapshot.docs[querySnapshot.docs.length - 1] ?? null;

    return {
      items,
      lastVisible: querySnapshot.docs.length === pageSize ? lastDoc : null,
    };
  } catch (error) {
    console.error("Error getting budgets paginated", error);
    return { items: [], lastVisible: null };
  }
}

export async function getBudgetById(userId: string, budgetId: string) {
  try {
    const budgetRef = doc(
      db,
      Collections.users,
      userId,
      Collections.budgets,
      budgetId,
    );
    const budgetDoc = await getDoc(budgetRef);

    if (!budgetDoc.exists()) {
      return null;
    }

    const data = budgetDoc.data();
    const createdAt = timestampToDate(data.createdAt) ?? new Date();

    return {
      ...data,
      id: budgetDoc.id,
      createdAt,
      updatedAt: timestampToDate(data.updatedAt) ?? createdAt,
    } as Budget;
  } catch (error) {
    console.error("Error getting budget by id", error);
    return null;
  }
}

export async function getBudgetPriceSuggestion(
  payload: BudgetPriceSuggestionInput,
): Promise<BudgetPriceSuggestion> {
  try {
    const response = await fetch("/api/gemini/budget/price", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ budget: payload }),
    });

    if (!response.ok) {
      throw new Error("Falha ao gerar sugestão de preço com IA");
    }

    const data = (await response.json()) as BudgetPriceSuggestion;

    return {
      suggestedPrice:
        typeof data.suggestedPrice === "number" && Number.isFinite(data.suggestedPrice)
          ? data.suggestedPrice
          : null,
      reason:
        typeof data.reason === "string" && data.reason.trim().length
          ? data.reason.trim()
          : "A IA não conseguiu informar uma justificativa no momento.",
    };
  } catch (error) {
    console.error("Error getting budget price suggestion", error);
    throw new Error("Erro ao buscar sugestão de preço com IA");
  }
}
