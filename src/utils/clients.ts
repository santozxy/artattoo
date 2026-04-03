import { timestampToDate } from "@/utils/firebase";
import type { ClientAppointment } from "../domains/clients/types";

export function normalizeClientAppointments(
  appointments: ClientAppointment[],
): ClientAppointment[] {
  if (!Array.isArray(appointments) || appointments.length === 0) {
    return [];
  }

  return appointments.map((item) => {
    return {
      ...item,
      date: timestampToDate(item.date),
    };
  });
}
