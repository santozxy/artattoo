"use client";

import { SheetForm } from "@/components/form/containers/sheet-form";
import { Appointment } from "@/domains/appointments/types";
import { User } from "@/domains/user/types";
import { CancelAppointment } from "./cancel";
import { ConcludeAppointment } from "./conclude";
import { AppointmentUpdate } from "./update";
import { AppointmentViewDialog } from "../view";

interface AppointmentsActionsProps {
  appointment: Appointment;
  user: User;
}

export function AppointmentsActions({
  appointment,
  user,
}: AppointmentsActionsProps) {
  return (
    <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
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
  );
}
