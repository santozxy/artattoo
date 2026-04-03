import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { timestampToDate } from "@/utils/firebase";
import { normalizeClientAppointments } from "../../utils/clients";
import { Client } from "./types";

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

export async function getClientById(userId: string, clientId: string) {
  try {
    const clientDoc = await db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.clients)
      .doc(clientId)
      .get();

    if (!clientDoc.exists) {
      return null;
    }
    const client = clientDoc.data();

    if (!client) {
      return null;
    }

    return {
      ...client,
      id: clientDoc.id,
      appointments: normalizeClientAppointments(client.appointments),
      createdAt: timestampToDate(client.createdAt) ?? new Date(),
      updatedAt: timestampToDate(client.updatedAt),
    } as Client;
  } catch (error) {
    throw error;
  }
}
