import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";

export async function getTotalBudgets(studioId: string) {
  try {
    const budgetsRef = await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.budgets)
      .count()
      .get();

    return budgetsRef.data().count;
  } catch (error) {
    console.error(error);
    throw new Error("Erro ao buscar total de orçamentos");
  }
}
