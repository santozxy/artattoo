import { AppointmentStatus } from "@/domains/appointments/types";

export const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];

export const statusDotColor: Record<AppointmentStatus, string> = {
  scheduled: "bg-info",
  completed: "bg-success",
  canceled: "bg-destructive",
};

export const statusBadgeClass: Record<AppointmentStatus, string> = {
  scheduled: "bg-info/10 text-info border-info/20",
  completed: "bg-success/10 text-success border-success/20",
  canceled: "bg-destructive/10 text-destructive border-destructive/20",
};
