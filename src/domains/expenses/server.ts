import { db, firebaseAdmin } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";

export async function getTotalExpensesPerPeriod(
  userId: string,
  year: number,
  month: number,
) {
  const initialDate = new Date(year, month, 1, 0, 0, 0);
  const finalDate = new Date(year, month + 1, 0, 23, 59, 59);

  try {
    const query = await db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.expenses)
      .where("date", ">=", initialDate)
      .where("date", "<=", finalDate)
      .aggregate({
        expenses: firebaseAdmin.firestore.AggregateField.sum("amount"),
      })
      .get();

    const expenses = query.data().expenses;
    return expenses;
  } catch (error) {
    console.error(error);
    throw new Error("Erro ao buscar despesas");
  }
}
