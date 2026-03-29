import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { timestampToDate } from "@/utils/firebase";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return new NextResponse("Unauthorized", { status: 401 });
  }
  try {
    const usersSnapshot = await db.collection(Collections.users).get();

    for (const userDoc of usersSnapshot.docs) {
      const user = userDoc.data();
      const now = new Date();

      // Mês anterior para buscar as despesas
      const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const startOfLastMonth = new Date(
        lastMonth.getFullYear(),
        lastMonth.getMonth(),
        1,
      );
      const endOfLastMonth = new Date(
        lastMonth.getFullYear(),
        lastMonth.getMonth() + 1,
        0,
        23,
        59,
        59,
      );

      const expensesRef = db
        .collection(Collections.users)
        .doc(user.id)
        .collection(Collections.expenses);

      const q = await expensesRef
        .where("type", "==", "fixed")
        .where("date", ">=", startOfLastMonth)
        .where("date", "<=", endOfLastMonth)
        .get();

      const batch = db.batch();

      q.docs.forEach((doc) => {
        const data = doc.data();
        const oldDate = timestampToDate(data.date);
        if (!oldDate) return;

        const newDate = new Date(
          now.getFullYear(),
          now.getMonth(),
          oldDate.getDate(),
          oldDate.getHours(),
          oldDate.getMinutes(),
          oldDate.getSeconds(),
        );

        const newExpenseRef = expensesRef.doc();
        batch.set(newExpenseRef, {
          ...data,
          date: firestore.Timestamp.fromDate(newDate),
          createdAt: firestore.Timestamp.now(),
        });
      });

      await batch.commit();
      console.log(
        `Novas despesas fixas sincronizadas para o usuário: ${user.name}`,
      );
    }

    return NextResponse.json({ success: true, message: "Expenses synced" });
  } catch (error) {
    const err = error as Error;
    console.error("Cron Error:", error);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
