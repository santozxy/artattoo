import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";

export async function getTotalAppointments(studioId: string) {
  try {
    const appointmentsRef = await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.appointments)
      .count()
      .get();

    return appointmentsRef.data().count;
  } catch (error) {
    console.error(error);
    throw new Error("Erro ao buscar total de agendamentos");
  }
}
