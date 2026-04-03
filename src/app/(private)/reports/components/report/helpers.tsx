import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@/components/ui/data-table";
import { ReportMovement } from "@/domains/reports/types";
import { monthFullNames } from "@/utils/date";
import { formatCurrency } from "@/utils/text";

const movementTypeLabel = {
  appointment: "Agendamento",
  expense: "Despesa",
} as const;

function getStatusLabel(status: string) {
  const dictionary: Record<string, string> = {
    scheduled: "Agendado",
    completed: "Concluído",
    canceled: "Cancelado",
    fixed: "Fixa",
    variable: "Variável",
  };

  return dictionary[status] ?? status;
}

function getStatusVariant(status: string): "info" | "success" | "secondary" {
  if (status === "completed") return "success";
  if (status === "scheduled") return "info";
  return "secondary";
}

function formatDateTime(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date);
}

export const movementColumns: ColumnDef<ReportMovement>[] = [
  {
    key: "date",
    header: "Data",
    className: "whitespace-nowrap",
    render: (value) => formatDateTime(value as Date),
  },
  {
    key: "type",
    header: "Tipo",
    render: (value) => {
      const type = value as ReportMovement["type"];
      return movementTypeLabel[type];
    },
  },
  {
    key: "description",
    header: "Descrição",
    className: "max-w-56 truncate",
    primary: true,
  },
  {
    key: "client",
    header: "Cliente",
    className: "max-w-52 truncate",
  },
  {
    key: "status",
    header: "Status",
    isStatus: true,
    render: (value) => {
      const status = value as string;
      return (
        <Badge variant={getStatusVariant(status)}>
          {getStatusLabel(status)}
        </Badge>
      );
    },
  },
  {
    key: "amount",
    header: "Valor",
    className: "text-right whitespace-nowrap",
    render: (value) => {
      const amount = value as number;
      return formatCurrency(amount);
    },
  },
];

export function buildYearOptions(initialYear: number) {
  const currentYear = new Date().getFullYear();
  const start = Math.min(initialYear, currentYear);
  const end = Math.max(initialYear, currentYear);

  return Array.from(
    { length: end - start + 1 },
    (_, index) => start + index,
  ).reverse();
}

export const monthOptions = [
  { value: "all", label: "Ano inteiro" },
  ...monthFullNames.map((label, index) => ({
    value: String(index + 1),
    label,
  })),
];
