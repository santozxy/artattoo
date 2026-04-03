"use client";
import {
  pageSize,
  PaginatedResponse,
} from "@/hooks/use-paginated-firebase-list";
import { Collections } from "@/lib/firebase/collections";
import { db } from "@/lib/firebase/firebase";
import { timestampToDate } from "@/utils/firebase";
import {
  collection,
  doc,
  DocumentSnapshot,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  QueryConstraint,
  startAfter,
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

export async function getClientsPaginated(
  userId: string,
  pageParam: DocumentSnapshot | null,
): Promise<PaginatedResponse<Client, DocumentSnapshot>> {
  const clientsRef = collection(
    db,
    Collections.users,
    userId,
    Collections.clients,
  );

  const constraints: QueryConstraint[] = [
    orderBy("createdAt", "desc"),
    limit(pageSize),
  ];

  if (pageParam) {
    constraints.push(startAfter(pageParam));
  }

  const q = query(clientsRef, ...constraints);
  const querySnapshot = await getDocs(q);

  const items = querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      appointments: normalizeClientAppointments(data.appointments),
      createdAt: timestampToDate(data.createdAt) ?? new Date(),
      updatedAt: timestampToDate(data.updatedAt),
      id: doc.id,
    } as Client;
  });

  const lastDoc = querySnapshot.docs[querySnapshot.docs.length - 1] ?? null;

  return {
    items,
    lastVisible: querySnapshot.docs.length === pageSize ? lastDoc : null,
  };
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
