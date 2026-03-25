"use client";

import { Collections } from "@/lib/firebase/collections";
import { db } from "@/lib/firebase/firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  QueryConstraint,
  where,
} from "firebase/firestore";
import { Budget, BudgetStatus } from "./types";
import { timestampToDate } from "@/utils/firebase";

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
      return {
        ...data,
        id: doc.id,
        createdAt: timestampToDate(data.createdAt),
        updatedAt: timestampToDate(data.updatedAt),
      };
    });
    return budgets as Budget[];
  } catch (error) {
    console.error("Error getting budgets", error);
    return [];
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

    return {
      ...budgetDoc.data(),
      id: budgetDoc.id,
      createdAt: budgetDoc.data().createdAt.toDate(),
      updatedAt: budgetDoc.data().updatedAt
        ? budgetDoc.data().updatedAt.toDate()
        : budgetDoc.data().createdAt.toDate(),
    } as Budget;
  } catch (error) {
    console.error("Error getting budget by id", error);
    return null;
  }
}
