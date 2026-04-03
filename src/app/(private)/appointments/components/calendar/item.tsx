"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Appointment } from "@/domains/appointments/types";
import { User } from "@/domains/user/types";
import { cn } from "@/lib/shadcn/utils";
import { appointmentStatusLabel } from "@/utils/appointment";
import { formatDate } from "@/utils/date";
import { serviceLabel } from "@/utils/services";
import {
  formatCurrency,
  getFirstAndLastName,
  getUserInitials,
} from "@/utils/text";
import { AppointmentsActions } from "../form/actions";
import { statusBadgeClass } from "./helpers";

interface AppointmentItemProps {
  appointment: Appointment;
  user: User;
}

const priceColor: Record<Appointment["status"], string> = {
  scheduled: "text-foreground",
  completed: "text-success",
  canceled: "text-muted-foreground line-through",
};

export function AppointmentItem({ appointment, user }: AppointmentItemProps) {
  const startTime = formatDate(appointment.date, "HH:mm");

  return (
    <Card className="overflow-hidden py-4">
      <div className="flex flex-col gap-3 px-4">
        {/* Header: Avatar + Info + Status/Price */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-primary/20 to-primary/5 text-primary font-bold text-base shrink-0">
              {getUserInitials(appointment.client.name)}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-semibold text-foreground truncate">
                {getFirstAndLastName(appointment.client.name)}
              </span>
              <span className="text-xs text-muted-foreground">
                {formatDate(appointment.date, "dd/MM/yyyy")} às {startTime}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <Badge
              variant="outline"
              className={cn("text-xs", statusBadgeClass[appointment.status])}
            >
              {appointmentStatusLabel[appointment.status]}
            </Badge>
            <span className={cn("font-bold text-sm", priceColor[appointment.status])}>
              {formatCurrency(appointment.price || 0)}
            </span>
          </div>
        </div>

        <div className="h-px bg-border" />

        {/* Service */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
            Serviço
          </span>
          <Badge variant="secondary" className="w-fit">
            {appointment.service ? serviceLabel[appointment.service] : "Não informado"}
          </Badge>
        </div>

        {/* Actions */}
        <AppointmentsActions appointment={appointment} user={user} />
      </div>
    </Card>
  );
}
