"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { Service, serviceLabel } from "@/utils/services";
import { getClientById } from "../clients/server";
import { getUserById } from "../user/server";
import {
    AppointmentStatus,
    CreateAppointment,
    CreateAppointmentFirestore,
    UpdateAppointment,
} from "./types";

interface ClientAppointmentSummary {
	id: string;
	name: string;
	date: Date;
	price: number;
}

function getAppointmentSummaryName(service: Service | null) {
	if (!service) return "Agendamento";

	return serviceLabel[service] || "Agendamento";
}

async function upsertClientAppointmentSummary(
	companyId: string,
	clientId: string,
	summary: ClientAppointmentSummary,
) {
	const clientRef = db
		.collection(Collections.users)
		.doc(companyId)
		.collection(Collections.clients)
		.doc(clientId);

	const clientDoc = await clientRef.get();
	if (!clientDoc.exists) return;

	const clientData = clientDoc.data();
	const currentAppointments = Array.isArray(clientData?.appointments)
		? (clientData.appointments as Array<Record<string, unknown>>)
		: [];

	const nextAppointments = [
		...currentAppointments.filter((item) => item.id !== summary.id),
		{
			id: summary.id,
			name: summary.name,
			date: firestore.Timestamp.fromDate(summary.date),
			price: summary.price,
		},
	];

	await clientRef.update({
		appointments: nextAppointments,
		updatedAt: firestore.Timestamp.now(),
	});
}

async function removeClientAppointmentSummary(
	companyId: string,
	clientId: string,
	appointmentId: string,
) {
	const clientRef = db
		.collection(Collections.users)
		.doc(companyId)
		.collection(Collections.clients)
		.doc(clientId);

	const clientDoc = await clientRef.get();
	if (!clientDoc.exists) return;

	const clientData = clientDoc.data();
	const currentAppointments = Array.isArray(clientData?.appointments)
		? (clientData.appointments as Array<Record<string, unknown>>)
		: [];

	const nextAppointments = currentAppointments.filter(
		(item) => item.id !== appointmentId,
	);

	await clientRef.update({
		appointments: nextAppointments,
		updatedAt: firestore.Timestamp.now(),
	});
}

export async function createAppointment(
	companyId: string,
	appointment: CreateAppointment,
): Promise<ResponseServerAction<{ id: string }>> {
	try {
		const client = await getClientById(companyId, appointment.clientId);
		if (!client) {
			return {
				status: StatusServer.error,
				message: "Cliente não encontrado",
			};
		}

		const responsible = await getUserById(appointment.professionalId);
		if (!responsible) {
			return {
				status: StatusServer.error,
				message: "Profissional responsável não encontrado",
			};
		}

		const body: CreateAppointmentFirestore = {
			status: "scheduled",
			budgetId: appointment.budgetId,
			service: appointment.service,
			bodyPlacement: appointment.bodyPlacement,
			referenceImages: appointment.referenceImages || [],
			size: appointment.size,
			description: appointment.description || null,
			notes: appointment.notes || null,
			durationMinutes: appointment.durationMinutes || null,
			price: appointment.price || null,
			responsible: {
				id: responsible.id,
				name: responsible.name,
			},
			client: {
				id: client.id,
				name: client.name,
				email: client.email,
				phone: client.phone,
			},
			scheduledAt: firestore.Timestamp.fromDate(appointment.scheduledAt),
			completedAt: null,
			createdAt: firestore.Timestamp.now(),
			updatedAt: firestore.Timestamp.now(),
		};

		const appointmentRef = await db
			.collection(Collections.users)
			.doc(companyId)
			.collection(Collections.appointments)
			.add(body);

		await upsertClientAppointmentSummary(companyId, client.id, {
			id: appointmentRef.id,
			name: getAppointmentSummaryName(appointment.service),
			date: appointment.scheduledAt,
			price: appointment.price || 0,
		});

		return {
			status: StatusServer.success,
			message: "Agendamento criado com sucesso",
			data: {
				id: appointmentRef.id,
			},
		};
	} catch (error) {
		console.error("Error creating appointment", error);
		const err = error as Error;

		return {
			status: StatusServer.error,
			message: err.message,
		};
	}
}

export async function updateAppointment(
	companyId: string,
	appointmentId: string,
	appointment: UpdateAppointment,
): Promise<ResponseServerAction> {
	try {
		const appointmentRef = db
			.collection(Collections.users)
			.doc(companyId)
			.collection(Collections.appointments)
			.doc(appointmentId);

		const appointmentDoc = await appointmentRef.get();
		if (!appointmentDoc.exists) {
			return {
				status: StatusServer.error,
				message: "Agendamento não encontrado",
			};
		}

		const currentData = appointmentDoc.data();
		if (!currentData) {
			return {
				status: StatusServer.error,
				message: "Dados do agendamento inválidos",
			};
		}

		const currentClientId =
			(currentData.client as { id?: string } | undefined)?.id || null;
		const currentService =
			(currentData.service as Service | null | undefined) || null;
		const currentPrice =
			typeof currentData.price === "number" ? currentData.price : 0;
		const currentScheduledAt =
			currentData.scheduledAt instanceof firestore.Timestamp
				? currentData.scheduledAt.toDate()
				: new Date();

		const body: Record<string, unknown> = {
			updatedAt: firestore.Timestamp.now(),
		};

		if (appointment.professionalId) {
			const responsible = await getUserById(appointment.professionalId);
			if (!responsible) {
				return {
					status: StatusServer.error,
					message: "Profissional responsável não encontrado",
				};
			}

			body.responsible = {
				id: responsible.id,
				name: responsible.name,
			};
		}

		if (appointment.clientId) {
			const client = await getClientById(companyId, appointment.clientId);
			if (!client) {
				return {
					status: StatusServer.error,
					message: "Cliente não encontrado",
				};
			}

			body.client = {
				id: client.id,
				name: client.name,
				email: client.email,
				phone: client.phone,
			};
		}

		if (appointment.scheduledAt) {
			body.scheduledAt = firestore.Timestamp.fromDate(appointment.scheduledAt);
		}

		if (appointment.completedAt !== undefined) {
			body.completedAt = appointment.completedAt
				? firestore.Timestamp.fromDate(appointment.completedAt)
				: null;
		}

		if (appointment.status) {
			body.status = appointment.status;
			if (appointment.status === "completed" && appointment.completedAt === undefined) {
				body.completedAt = firestore.Timestamp.now();
			}

			if (appointment.status !== "completed" && appointment.completedAt === undefined) {
				body.completedAt = null;
			}
		}

		if (appointment.budgetId !== undefined) body.budgetId = appointment.budgetId;
		if (appointment.service !== undefined) body.service = appointment.service;
		if (appointment.bodyPlacement !== undefined) {
			body.bodyPlacement = appointment.bodyPlacement;
		}
		if (appointment.referenceImages !== undefined) {
			body.referenceImages = appointment.referenceImages;
		}
		if (appointment.size !== undefined) body.size = appointment.size;
		if (appointment.description !== undefined) {
			body.description = appointment.description;
		}
		if (appointment.notes !== undefined) body.notes = appointment.notes;
		if (appointment.durationMinutes !== undefined) {
			body.durationMinutes = appointment.durationMinutes;
		}
		if (appointment.price !== undefined) body.price = appointment.price;

		await appointmentRef.update(body);

		const nextClientId = appointment.clientId || currentClientId;
		const nextService =
			appointment.service !== undefined ? appointment.service : currentService;
		const nextScheduledAt = appointment.scheduledAt || currentScheduledAt;
		const nextPrice =
			appointment.price !== undefined ? (appointment.price || 0) : currentPrice;

		if (currentClientId && nextClientId && currentClientId !== nextClientId) {
			await removeClientAppointmentSummary(companyId, currentClientId, appointmentId);
			await upsertClientAppointmentSummary(companyId, nextClientId, {
				id: appointmentId,
				name: getAppointmentSummaryName(nextService),
				date: nextScheduledAt,
				price: nextPrice,
			});
		} else if (nextClientId) {
			await upsertClientAppointmentSummary(companyId, nextClientId, {
				id: appointmentId,
				name: getAppointmentSummaryName(nextService),
				date: nextScheduledAt,
				price: nextPrice,
			});
		}

		return {
			status: StatusServer.success,
			message: "Agendamento atualizado com sucesso",
		};
	} catch (error) {
		console.error("Error updating appointment", error);
		const err = error as Error;

		return {
			status: StatusServer.error,
			message: err.message,
		};
	}
}

export async function deleteAppointment(
	companyId: string,
	appointmentId: string,
): Promise<ResponseServerAction> {
	try {
		const appointmentRef = db
			.collection(Collections.users)
			.doc(companyId)
			.collection(Collections.appointments)
			.doc(appointmentId);

		const appointmentDoc = await appointmentRef.get();
		if (!appointmentDoc.exists) {
			return {
				status: StatusServer.error,
				message: "Agendamento não encontrado",
			};
		}

		const appointmentData = appointmentDoc.data();
		const clientId = (appointmentData?.client as { id?: string } | undefined)?.id;

		await appointmentRef.delete();

		if (clientId) {
			await removeClientAppointmentSummary(companyId, clientId, appointmentId);
		}

		return {
			status: StatusServer.success,
			message: "Agendamento removido com sucesso",
		};
	} catch (error) {
		console.error("Error deleting appointment", error);
		const err = error as Error;

		return {
			status: StatusServer.error,
			message: err.message,
		};
	}
}

export async function updateAppointmentStatus(
	companyId: string,
	appointmentId: string,
	status: AppointmentStatus,
): Promise<ResponseServerAction> {
	try {
		const body: Record<string, unknown> = {
			status,
			updatedAt: firestore.Timestamp.now(),
		};

		if (status === "completed") {
			body.completedAt = firestore.Timestamp.now();
		}

		if (status !== "completed") {
			body.completedAt = null;
		}

		await db
			.collection(Collections.users)
			.doc(companyId)
			.collection(Collections.appointments)
			.doc(appointmentId)
			.update(body);

		return {
			status: StatusServer.success,
			message: "Status do agendamento atualizado com sucesso",
		};
	} catch (error) {
		console.error("Error updating appointment status", error);
		const err = error as Error;

		return {
			status: StatusServer.error,
			message: err.message,
		};
	}
}
