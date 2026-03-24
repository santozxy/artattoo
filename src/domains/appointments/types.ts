import { Service } from "@/utils/services";
import { BodyPlacement, BudgetClient } from "../budgets/types";

export type AppointmentStatus = "scheduled" | "completed" | "canceled";

export interface AppointmentResponsible {
	id: string;
	name: string;
}

export interface Appointment {
	id: string;
	status: AppointmentStatus;
	budgetId: string | null;
	service: Service | null;
	bodyPlacement: BodyPlacement | null;
	referenceImages: string[];
	size: number | null;
	description: string | null;
	notes: string | null;
	durationMinutes: number | null;
	price: number | null;
	responsible: AppointmentResponsible;
	client: BudgetClient;
	scheduledAt: Date;
	completedAt: Date | null;
	createdAt: Date;
	updatedAt: Date | null;
}

export interface CreateAppointment {
	budgetId: string | null;
	service: Service | null;
	bodyPlacement: BodyPlacement | null;
	referenceImages: string[];
	size: number | null;
	description: string | null;
	notes: string | null;
	durationMinutes: number | null;
	price: number | null;
	clientId: string;
	professionalId: string;
	scheduledAt: Date;
}

export type UpdateAppointment = Partial<CreateAppointment> & {
	status?: AppointmentStatus;
	completedAt?: Date | null;
};

export interface CreateAppointmentFirestore
	extends Omit<
		Appointment,
		"id" | "createdAt" | "updatedAt" | "scheduledAt" | "completedAt" | "bodyPlacement"
	> {
	bodyPlacement: string | null;
	createdAt: FirebaseFirestore.Timestamp;
	updatedAt: FirebaseFirestore.Timestamp;
	scheduledAt: FirebaseFirestore.Timestamp;
	completedAt: FirebaseFirestore.Timestamp | null;
}
