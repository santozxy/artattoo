import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@/components/ui/data-table";
import { Budget, BudgetStatus } from "@/domains/budgets/types";
import { getBodyPlacementLabel } from "@/utils/budget";
import { serviceLabel } from "@/utils/services";
import { formatCurrency } from "@/utils/text";

const statusLabel: Record<BudgetStatus, string> = {
  pending: "Pendente",
  approved: "Aprovado",
  rejected: "Rejeitado",
  canceled: "Cancelado",
};

const statusVariant: Record<
  BudgetStatus,
  "warning" | "success" | "destructive" | "secondary"
> = {
  pending: "warning",
  approved: "success",
  rejected: "destructive",
  canceled: "secondary",
};

export const columns: ColumnDef<Budget>[] = [
  {
    key: "client",
    header: "Cliente",
    className: "max-w-44 truncate",
    render: (value) => (value as Budget["client"])?.name || "-",
  },
  {
    key: "service",
    header: "Serviço",
    className: "max-w-36 truncate",
    render: (value) => serviceLabel[value as keyof typeof serviceLabel] || "-",
  },
  {
    key: "bodyPlacement",
    header: "Local",
    className: "max-w-44 truncate",
    render: (value) => getBodyPlacementLabel(value as string) || "-",
  },
  {
    key: "responsible",
    header: "Responsável",
    className: "max-w-44 truncate",
    render: (value) => (value as Budget["responsible"])?.name || "-",
  },
  {
    key: "price",
    header: "Preço",
    render: (value) => {
      const price = value as number | null;
      if (price == null) return "A combinar";
      return formatCurrency(price);
    },
  },
  {
    key: "status",
    header: "Status",
    render: (value) => {
      const status = value as BudgetStatus;

      return <Badge variant={statusVariant[status]}>{statusLabel[status]}</Badge>;
    },
  },
];
