import { AppointmentStatus } from "@/domains/appointments/types";

export const appointmentStatusLabel: Record<AppointmentStatus, string> = {
  scheduled: "Agendado",
  completed: "Concluído",
  canceled: "Cancelado",
};

export const appointmentStatusVariant: Record<
  AppointmentStatus,
  "info" | "success" | "secondary"
> = {
  scheduled: "info",
  completed: "success",
  canceled: "secondary",
};
