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

export function formatDuration(durationMinutes?: number | null) {
  if (!durationMinutes) return "Não informado";

  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;

  if (!hours) {
    return `${minutes} min`;
  }

  if (!minutes) {
    return `${hours}h`;
  }

  return `${hours}h ${minutes}min`;
}
