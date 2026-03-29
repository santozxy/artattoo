"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { getRecentAppointments } from "@/domains/appointments/client";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { useQuery } from "@tanstack/react-query";
import { CalendarClock } from "lucide-react";
import { ErrorRecentAppointments } from "./error";
import { columns } from "./helpers";
import { LoadingRecentAppointments } from "./loading";

interface RecentAppointmentsProps {
  userId: string;
}

export function RecentAppointments({ userId }: RecentAppointmentsProps) {
  const { data, isLoading, isError } = useQuery({
    queryKey: queryKeys.dashboard.recentAppointments({ userId }),
    queryFn: () => getRecentAppointments(userId, 20),
  });

  if (isLoading) {
    return <LoadingRecentAppointments />;
  }

  if (isError) {
    return <ErrorRecentAppointments />;
  }

  const appointments = data ?? [];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 text-base">
          <CalendarClock className="h-4 w-4 text-primary" />
          Agendamentos recentes
        </CardTitle>
      </CardHeader>

      <CardContent>
        <DataTable
          data={appointments}
          columns={columns}
          getRowKey={(appointment) => appointment.id}
          emptyMessage="Nenhum agendamento recente encontrado."
        />
      </CardContent>
    </Card>
  );
}
