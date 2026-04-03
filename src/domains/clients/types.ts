import type { Service } from "@/utils/services";
import type { AppointmentStatus } from "../appointments/types";

export interface Client {
  id: string;
  name: string;
  email?: string;
  phone: string;
  birthday?: string;
  appointments: ClientAppointment[];
  createdAt: Date;
  updatedAt: Date | null;
}

export interface ClientAppointment {
  id: string;
  status: AppointmentStatus;
  service: Service;
  date: Date | null;
  price: number;
}

export interface CreateClient {
  name: string;
  email?: string;
  phone: string;
  birthday?: string;
}

export type UpdateClient = Partial<CreateClient>
