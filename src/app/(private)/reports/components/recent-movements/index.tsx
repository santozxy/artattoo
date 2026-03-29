import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Report } from "@/domains/reports/types";
import { movementColumns } from "../report/helpers";

interface RecentMovementsProps {
  report: Report;
}

export function RecentMovements({ report }: RecentMovementsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Movimentações recentes</CardTitle>
      </CardHeader>

      <CardContent>
        <DataTable
          data={report.movements}
          columns={movementColumns}
          getRowKey={(movement) => movement.id}
          emptyMessage="Nenhuma movimentação para o período selecionado."
        />
      </CardContent>
    </Card>
  );
}
