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

interface TimestampLike {
  toDate: () => Date;
}

interface FirestoreBudgetData extends Omit<
  Budget,
  "id" | "createdAt" | "updatedAt"
> {
  createdAt: TimestampLike;
  updatedAt?: TimestampLike;
}

function isTimestampLike(value: unknown): value is TimestampLike {
  if (typeof value !== "object" || value === null) return false;
  if (!("toDate" in value)) return false;
  return typeof (value as { toDate?: unknown }).toDate === "function";
}

function parseDate(value: unknown, fallback: Date): Date {
  if (isTimestampLike(value)) {
    return value.toDate();
  }

  return fallback;
}

function mapBudgetFromDoc(id: string, data: FirestoreBudgetData): Budget {
  const createdAt = parseDate(data.createdAt, new Date());
  const updatedAt = parseDate(data.updatedAt, createdAt);

  return {
    ...data,
    id,
    createdAt,
    updatedAt,
  };
}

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
        createdAt: data.createdAt.toDate(),
        updatedAt: data.updatedAt
          ? data.updatedAt.toDate()
          : data.createdAt.toDate(),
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

    return mapBudgetFromDoc(
      budgetDoc.id,
      budgetDoc.data() as FirestoreBudgetData,
    );
  } catch (error) {
    console.error("Error getting budget by id", error);
    return null;
  }
}
