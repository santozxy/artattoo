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

export async function getAppointments(
	userId: string,
	status?: AppointmentStatus,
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

		constraints.push(orderBy("scheduledAt", "asc"));

		const appointmentsQuery = query(appointmentsRef, ...constraints);
		const querySnapshot = await getDocs(appointmentsQuery);

		return querySnapshot.docs.map((appointmentDoc) => {
			const data = appointmentDoc.data();
			return {
				...data,
				id: appointmentDoc.id,
				scheduledAt: data.scheduledAt.toDate(),
				completedAt: data.completedAt ? data.completedAt.toDate() : null,
				createdAt: data.createdAt.toDate(),
				updatedAt: data.updatedAt
					? data.updatedAt.toDate()
					: data.createdAt.toDate(),
			} as Appointment;
		});
	} catch (error) {
		console.error("Error getting appointments", error);
		return [];
	}
}

export async function getAppointmentById(userId: string, appointmentId: string) {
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
			scheduledAt: data.scheduledAt.toDate(),
			completedAt: data.completedAt ? data.completedAt.toDate() : null,
			createdAt: data.createdAt.toDate(),
			updatedAt: data.updatedAt ? data.updatedAt.toDate() : data.createdAt.toDate(),
		} as Appointment;
	} catch (error) {
		console.error("Error getting appointment by id", error);
		return null;
	}
}
