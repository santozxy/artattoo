"use client";

import { SheetForm } from "@/components/form/containers/sheet-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { getAppointments } from "@/domains/appointments/client";
import { Appointment } from "@/domains/appointments/types";
import { User } from "@/domains/user/types";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { appointmentStatusLabel } from "@/utils/appointment";
import { serviceLabel } from "@/utils/services";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { CancelAppointment } from "../form/cancel";
import { ConcludeAppointment } from "../form/conclude";
import { AppointmentUpdate } from "../form/update";
import { AppointmentViewDialog } from "../view";
import { columns } from "./helpers";

interface AppointmentsListProps {
  user: User;
}

export function AppointmentsList({ user }: AppointmentsListProps) {
  const [search, setSearch] = useState("");

  const { data: appointments, isLoading } = useQuery({
    queryKey: [queryKeys.appointments.list({ studioId: user.studio.id })],
    queryFn: () => getAppointments(user.studio.id),
  });

  const filteredAppointments = useMemo(() => {
    const appointmentsData = appointments || [];
    const searchLower = search.toLowerCase().trim();

    if (!searchLower) {
      return appointmentsData;
    }

    return appointmentsData.filter((appointment) => {
      const service = appointment.service
        ? serviceLabel[appointment.service]?.toLowerCase() || ""
        : "";

      const status = appointmentStatusLabel[appointment.status].toLowerCase();

      return (
        appointment.client.name.toLowerCase().includes(searchLower) ||
        service.includes(searchLower) ||
        status.includes(searchLower)
      );
    });
  }, [appointments, search]);

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 pb-4">
        <div className="flex flex-row flex-wrap gap-4 justify-between items-center w-full">
          <div className="flex flex-col gap-1">
            <CardTitle>Agendamentos</CardTitle>
            <CardDescription>
              Gerencie seus horários e andamento das sessões
            </CardDescription>
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Pesquisar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              icon={<Search className="h-4 w-4" />}
            />
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <ScrollArea className="pr-4 h-120">
          <DataTable<Appointment>
            data={filteredAppointments}
            columns={columns}
            getRowKey={(appointment) => appointment.id}
            loading={isLoading}
            emptyMessage="Nenhum agendamento encontrado."
            actions={(appointment) => (
              <>
                <AppointmentViewDialog appointment={appointment} />
                <SheetForm
                  title="Editar agendamento"
                  description="Atualize as informações do agendamento."
                  formComponent={AppointmentUpdate}
                  formProps={{ user, appointment }}
                  isEdit
                />
                <ConcludeAppointment
                  appointment={appointment}
                  studioId={user.studio.id}
                />
                <CancelAppointment
                  appointment={appointment}
                  studioId={user.studio.id}
                />
              </>
            )}
          />
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
