import { Badge } from "@/components/ui/badge";
import { ClientAvatar } from "@/components/ui/client-avatar";
import { ColumnDef } from "@/components/ui/data-table";
import { Budget } from "@/domains/budgets/types";
import {
  budgetStatusLabel,
  budgetStatusVariant,
  getBodyPlacementLabel,
} from "@/utils/budget";
import { formatDate } from "@/utils/date";
import { serviceLabel } from "@/utils/services";
import { formatCurrency, getFirstAndLastName } from "@/utils/text";

export const columns: ColumnDef<Budget>[] = [
  {
    key: "client",
    header: "Cliente",
    className: "w-48 max-w-48",
    primary: true,
    render: (_, row) => {
      const client = row.client;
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
    key: "createdAt",
    header: "Data",
    className: "w-36 max-w-36 whitespace-nowrap",
    render: (_, row) => formatDate(row.createdAt, "dd/MM/yyyy HH:mm"),
  },
  {
    key: "service",
    header: "Serviço",
    className: "w-36 max-w-36",
    render: (_, row) => (
      <Badge variant="secondary">{serviceLabel[row.service] || "-"}</Badge>
    ),
  },
  {
    key: "bodyPlacement",
    header: "Local",
    className: "w-44 max-w-44 truncate",
    render: (_, row) => getBodyPlacementLabel(row.bodyPlacement) || "-",
  },
  {
    key: "price",
    header: "Preço",
    className: "w-32 max-w-32",

    render: (_, row) => {
      const price = row.price;
      if (!price) return "A combinar";
      return formatCurrency(price);
    },
  },
  {
    key: "status",
    header: "Status",
    isStatus: true,
    className: "w-32 max-w-32",
    render: (_, row) => (
      <Badge variant={budgetStatusVariant[row.status]}>
        {budgetStatusLabel[row.status]}
      </Badge>
    ),
  },
];
