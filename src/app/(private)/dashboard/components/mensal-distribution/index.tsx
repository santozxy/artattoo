"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { getAppointments } from "@/domains/appointments/client";
import { useQuery } from "@tanstack/react-query";
import { ChartColumnIncreasing } from "lucide-react";
import { useMemo } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ErrorMensalDistribution } from "./error";
import { LoadingMensalDistribution } from "./loading";

interface MensalDistributionProps {
  userId: string;
}

const monthLabels = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

export function MensalDistribution({ userId }: MensalDistributionProps) {
  const currentYear = new Date().getFullYear();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboard-mensal-distribution", userId, currentYear],
    queryFn: () => getAppointments(userId, undefined, currentYear),
  });

  const appointments = useMemo(() => data ?? [], [data]);

  const appointmentsByMonth = useMemo(() => {
    const base = monthLabels.map((month) => ({
      month,
      scheduled: 0,
      completed: 0,
      canceled: 0,
    }));

    appointments.forEach((appointment) => {
      const monthIndex = appointment.date.getMonth();
      const status = appointment.status;

      base[monthIndex][status] += 1;
    });

    return base;
  }, [appointments]);

  if (isLoading) {
    return <LoadingMensalDistribution />;
  }

  if (isError) {
    return <ErrorMensalDistribution />;
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 text-base">
          <ChartColumnIncreasing className="h-4 w-4 text-primary" />
          Distribuição mensal de agendamentos
        </CardTitle>
        <Badge variant="secondary">Pro</Badge>
      </CardHeader>

      <CardContent>
        <ChartContainer
          className="h-80 w-full"
          config={{
            scheduled: { label: "Agendados", color: "var(--warning)" },
            completed: { label: "Concluídos", color: "var(--success)" },
            canceled: { label: "Cancelados", color: "var(--destructive)" },
          }}
        >
          <BarChart data={appointmentsByMonth} barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" interval={0} />
            <YAxis allowDecimals={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="scheduled"
              fill="var(--color-scheduled)"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="completed"
              fill="var(--color-completed)"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="canceled"
              fill="var(--color-canceled)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
