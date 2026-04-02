"use client";

import { Collections } from "@/lib/firebase/collections";
import { db } from "@/lib/firebase/firebase";
import { timestampToDate } from "@/utils/firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  QueryConstraint,
  where,
} from "firebase/firestore";
import { Appointment, AppointmentStatus } from "./types";

export async function getAppointments(
  userId: string,
  status?: AppointmentStatus,
  year?: number,
  month?: number,
  calendarStart?: Date,
  calendarEnd?: Date,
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

    // Se datas de calendário forem fornecidas, usa o intervalo visual completo
    if (calendarStart && calendarEnd) {
      constraints.push(where("date", ">=", calendarStart));
      constraints.push(where("date", "<=", calendarEnd));
    } else if (year && month) {
      const normalizedMonth = Math.min(12, Math.max(1, month));
      const startOfMonth = new Date(year, normalizedMonth - 1, 1);
      const endOfMonth = new Date(year, normalizedMonth, 1);

      constraints.push(where("date", ">=", startOfMonth));
      constraints.push(where("date", "<", endOfMonth));
    } else if (year) {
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
      const date = timestampToDate(data.date) ?? new Date();
      const createdAt = timestampToDate(data.createdAt) ?? date;

      return {
        ...data,
        id: appointmentDoc.id,
        date,
        completedAt: timestampToDate(data.completedAt),
        createdAt,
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
    const date = timestampToDate(data.date) ?? new Date();
    const createdAt = timestampToDate(data.createdAt) ?? date;

    return {
      ...data,
      id: appointmentDoc.id,
      date,
      completedAt: timestampToDate(data.completedAt),
      createdAt,
      updatedAt: timestampToDate(data.updatedAt),
    } as Appointment;
  } catch (error) {
    console.error("Error getting appointment by id", error);
    return null;
  }
}

export async function getRecentAppointments(userId: string, maxItems = 20) {
  try {
    const appointmentsRef = collection(
      db,
      Collections.users,
      userId,
      Collections.appointments,
    );

    const appointmentsQuery = query(
      appointmentsRef,
      orderBy("date", "desc"),
      limit(maxItems),
    );

    const querySnapshot = await getDocs(appointmentsQuery);

    return querySnapshot.docs.map((appointmentDoc) => {
      const data = appointmentDoc.data();
      const date = timestampToDate(data.date) ?? new Date();
      const createdAt = timestampToDate(data.createdAt) ?? date;

      return {
        ...data,
        id: appointmentDoc.id,
        date,
        completedAt: timestampToDate(data.completedAt),
        createdAt,
        updatedAt: timestampToDate(data.updatedAt),
      } as Appointment;
    });
  } catch (error) {
    console.error("Error getting recent appointments", error);
    return [];
  }
}
