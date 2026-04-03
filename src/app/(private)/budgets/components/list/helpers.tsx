import { Badge } from "@/components/ui/badge";
import { ClientAvatar } from "@/components/ui/client-avatar";
import { ColumnDef } from "@/components/ui/data-table";
import { Budget, BudgetStatus } from "@/domains/budgets/types";
import {
  budgetStatusLabel,
  budgetStatusVariant,
  getBodyPlacementLabel,
} from "@/utils/budget";
import { serviceLabel } from "@/utils/services";
import { formatCurrency, getFirstAndLastName } from "@/utils/text";

export const columns: ColumnDef<Budget>[] = [
  {
    key: "client",
    header: "Cliente",
    className: "max-w-44",
    primary: true,
    render: (value) => {
      const client = value as Budget["client"];
      const name = client?.name || "-";
      return (
        <div className="flex items-center gap-2">
          <ClientAvatar name={name} size="sm" />
          <span className="truncate">{getFirstAndLastName(name)}</span>
        </div>
      );
    },
  },
  {
    key: "service",
    header: "Serviço",
    className: "max-w-36",
    render: (value) => (
      <Badge variant="secondary">
        {serviceLabel[value as keyof typeof serviceLabel] || "-"}
      </Badge>
    ),
  },
  {
    key: "bodyPlacement",
    header: "Local",
    className: "max-w-44 truncate",
    render: (value) => getBodyPlacementLabel(value as string) || "-",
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
    isStatus: true,
    render: (value) => {
      const status = value as BudgetStatus;

      return (
        <Badge variant={budgetStatusVariant[status]}>
          {budgetStatusLabel[status]}
        </Badge>
      );
    },
  },
];
