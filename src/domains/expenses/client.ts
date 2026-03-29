"use client";
import { Collections } from "@/lib/firebase/collections";
import { db } from "@/lib/firebase/firebase";
import { timestampToDate } from "@/utils/firebase";
import { collection, getDocs, orderBy, query, where } from "firebase/firestore";
import { Expense } from "./types";

export async function getExpenses(
  userId: string,
  month?: number,
  year?: number,
) {
  try {
    const expensesRef = collection(
      db,
      Collections.users,
      userId,
      Collections.expenses,
    );
    const constraints = [];
    if (!month && !year) {
      constraints.push(orderBy("date", "desc"));
    }

    if (month !== undefined && year) {
      const initialDate = new Date(year, month, 1);
      console.log("Initial date:", initialDate);
      const finalDate = new Date(year, month + 1, 0, 23, 59, 59);
      console.log("Final date:", finalDate);
      constraints.push(where("date", ">=", initialDate));
      constraints.push(where("date", "<=", finalDate));
    }

    if (month !== undefined && !year) {
      const currentYear = new Date().getFullYear();
      const initialDate = new Date(currentYear, month, 1);
      const finalDate = new Date(currentYear, month + 1, 0, 23, 59, 59);
      constraints.push(where("date", ">=", initialDate));
      constraints.push(where("date", "<=", finalDate));
    }
    if (!month && year) {
      const initialDate = new Date(year, 0, 1);
      const finalDate = new Date(year, 11, 31, 23, 59, 59);
      constraints.push(where("date", ">=", initialDate));
      constraints.push(where("date", "<=", finalDate));
    }

    const q = query(expensesRef, ...constraints);

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => {
      const data = doc.data();
      const date = timestampToDate(data.date) ?? new Date();
      const createdAt = timestampToDate(data.createdAt) ?? date;
      return {
        ...data,
        id: doc.id,
        date,
        createdAt,
        updatedAt: timestampToDate(data.updatedAt) ?? createdAt,
      } as Expense;
    });
  } catch (error) {
    console.error("Error getting expenses: ", error);
    return [];
  }
}
