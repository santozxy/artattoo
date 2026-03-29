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
import { Appointment, AppointmentStatus } from "./types";
import { timestampToDate } from "@/utils/firebase";

export async function getAppointments(
  userId: string,
  status?: AppointmentStatus,
  year?: number,
) {
  try {
    const appointmentsRef = collection(
      db,
      Collections.users,
      userId,
      Collections.appointments,
    );

    const constraints: QueryConstraint[] = [];

    if (status) {
      constraints.push(where("status", "==", status));
    }

    if (year) {
      const startOfYear = new Date(year, 0, 1);
      const endOfYear = new Date(year + 1, 0, 1);
      constraints.push(where("date", ">=", startOfYear));
      constraints.push(where("date", "<", endOfYear));
    }

    constraints.push(orderBy("date", "asc"));

    const appointmentsQuery = query(appointmentsRef, ...constraints);
    const querySnapshot = await getDocs(appointmentsQuery);

    return querySnapshot.docs.map((appointmentDoc) => {
      const data = appointmentDoc.data();
      return {
        ...data,
        id: appointmentDoc.id,
        date: data.date.toDate(),
        completedAt: timestampToDate(data.completedAt),
        createdAt: data.createdAt.toDate(),
        updatedAt: timestampToDate(data.updatedAt),
      } as Appointment;
    });
  } catch (error) {
    console.error("Error getting appointments", error);
    return [];
  }
}

export async function getAppointmentById(
  userId: string,
  appointmentId: string,
) {
  try {
    const appointmentRef = doc(
      db,
      Collections.users,
      userId,
      Collections.appointments,
      appointmentId,
    );

    const appointmentDoc = await getDoc(appointmentRef);
    if (!appointmentDoc.exists()) {
      return null;
    }

    const data = appointmentDoc.data();
    return {
      ...data,
      id: appointmentDoc.id,
      date: data.date.toDate(),
      completedAt: data.completedAt ? data.completedAt.toDate() : null,
      createdAt: data.createdAt.toDate(),
      updatedAt: timestampToDate(data.updatedAt),
    } as Appointment;
  } catch (error) {
    console.error("Error getting appointment by id", error);
    return null;
  }
}
