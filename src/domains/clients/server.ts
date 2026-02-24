import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";

export async function getTotalClients(userId: string) {
  try {
    const clientsRef = await db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.clients)
      .count()
      .get();

    const total = clientsRef.data().count;
    return total;
  } catch (error) {
    throw error;
  }
}
