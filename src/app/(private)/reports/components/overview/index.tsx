import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Report } from "@/domains/reports/types";
import { formatCurrency } from "@/utils/text";
import {
  CalendarClock,
  CircleDollarSign,
  HandCoins,
  ReceiptText,
  TrendingUp,
  Users,
} from "lucide-react";

interface OverviewReportsProps {
  report: Report;
}

export function OverviewReports({ report }: OverviewReportsProps) {
  return (
    <div className="grid gap-4 grid-cols-2 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm text-muted-foreground">
            Faturamento
          </CardTitle>
          <div className="rounded-md bg-primary/10 p-2 text-primary">
            <CircleDollarSign className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-xl font-semibold">
            {formatCurrency(report.kpis.revenue)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm text-muted-foreground">
            Despesas
          </CardTitle>
          <div className="rounded-md bg-destructive/10 p-2 text-destructive">
            <ReceiptText className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-xl font-semibold">
            {formatCurrency(report.kpis.expenses)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm text-muted-foreground">Lucro</CardTitle>
          <div className="rounded-md bg-success/10 p-2 text-success">
            <TrendingUp className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-xl font-semibold">
            {formatCurrency(report.kpis.profit)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm text-muted-foreground">
            Ticket médio
          </CardTitle>
          <div className="rounded-md bg-purple-500/10 p-2 text-purple-300">
            <HandCoins className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-xl font-semibold">
            {formatCurrency(report.kpis.averageTicket)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm text-muted-foreground">
            Agendamentos
          </CardTitle>
          <div className="rounded-md bg-warning/10 p-2 text-warning">
            <CalendarClock className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-xl font-semibold">
            {report.kpis.appointmentsTotal}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {report.kpis.appointmentsCompleted} concluídos •{" "}
            {report.kpis.appointmentsCanceled} cancelados
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm text-muted-foreground">
            Clientes
          </CardTitle>
          <div className="rounded-md bg-info/10 p-2 text-info">
            <Users className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-xl font-semibold">{report.kpis.budgetsTotal}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {report.kpis.clientsTotal} clientes novos no período
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
