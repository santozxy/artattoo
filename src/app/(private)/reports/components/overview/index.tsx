import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Report } from "@/domains/reports/types";
import { formatCurrency } from "@/utils/text";

interface OverviewReportsProps {
  report: Report;
}

export function OverviewReports({ report }: OverviewReportsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">
            Faturamento
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xl font-semibold">
            {formatCurrency(report.kpis.revenue)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">
            Despesas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xl font-semibold">
            {formatCurrency(report.kpis.expenses)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">Lucro</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xl font-semibold">
            {formatCurrency(report.kpis.profit)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">
            Ticket médio
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xl font-semibold">
            {formatCurrency(report.kpis.averageTicket)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">
            Agendamentos
          </CardTitle>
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
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">
            Orçamentos
          </CardTitle>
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
