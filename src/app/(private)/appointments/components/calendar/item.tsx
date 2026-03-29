"use client";

import { SheetForm } from "@/components/form/containers/sheet-form";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Appointment } from "@/domains/appointments/types";
import { User } from "@/domains/user/types";
import { appointmentStatusLabel } from "@/utils/appointment";
import { formatDate } from "@/utils/date";
import { serviceLabel } from "@/utils/services";
import { formatCurrency } from "@/utils/text";
import { CancelAppointment } from "../form/cancel";
import { ConcludeAppointment } from "../form/conclude";
import { AppointmentUpdate } from "../form/update";
import { AppointmentViewDialog } from "../view";
import { statusBadgeClass } from "./helpers";

interface AppointmentItemProps {
  appointment: Appointment;
  user: User;
}

export function AppointmentItem({ appointment, user }: AppointmentItemProps) {
  return (
    <Card className="overflow-hidden p-4">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col">
            <span className="font-semibold text-foreground">
              {appointment.client.name}
            </span>
            <span className="text-xs text-muted-foreground">
              {formatDate(appointment.date, "dd/MM/yyyy HH:mm")}
            </span>
          </div>
          <Badge variant="outline" className={statusBadgeClass[appointment.status]}>
            {appointmentStatusLabel[appointment.status]}
          </Badge>
        </div>

        <div className="grid gap-2 text-sm sm:grid-cols-2">
          <p>
            <span className="text-muted-foreground">Serviço:</span>{" "}
            {appointment.service ? serviceLabel[appointment.service] : "-"}
          </p>
          <p>
            <span className="text-muted-foreground">Valor:</span>{" "}
            {appointment.price ? formatCurrency(appointment.price) : "A combinar"}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <AppointmentViewDialog appointment={appointment} />
          <SheetForm
            title="Editar agendamento"
            description="Atualize as informações do agendamento."
            formComponent={AppointmentUpdate}
            formProps={{ user, appointment }}
            isEdit
          />
          <ConcludeAppointment appointment={appointment} studioId={user.studio.id} />
          <CancelAppointment appointment={appointment} studioId={user.studio.id} />
        </div>
      </div>
    </Card>
  );
}
