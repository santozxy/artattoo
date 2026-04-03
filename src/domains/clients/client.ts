"use client";
import { Collections } from "@/lib/firebase/collections";
import { db } from "@/lib/firebase/firebase";
import { timestampToDate } from "@/utils/firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";
import { normalizeClientAppointments } from "../../utils/clients";
import type { Client } from "./types";

export async function getClients(userId: string) {
  const clientsRef = collection(
    db,
    Collections.users,
    userId,
    Collections.clients,
  );
  const q = query(clientsRef, orderBy("createdAt", "desc"));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      appointments: normalizeClientAppointments(data.appointments),
      createdAt: timestampToDate(data.createdAt) ?? new Date(),
      updatedAt: timestampToDate(data.updatedAt),
      id: doc.id,
    } as Client;
  });
}

export async function getClientById(userId: string, clientId: string) {
  const clientRef = doc(
    db,
    Collections.users,
    userId,
    Collections.clients,
    clientId,
  );
  const clientDoc = await getDoc(clientRef);
  if (!clientDoc.exists()) {
    return null;
  }
  return {
    ...clientDoc.data(),
    id: clientDoc.id,
    appointments: normalizeClientAppointments(clientDoc.data().appointments),
    createdAt: timestampToDate(clientDoc.data().createdAt) ?? new Date(),
    updatedAt: timestampToDate(clientDoc.data().updatedAt),
  } as Client;
}
