import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@/components/ui/data-table";
import { ReportMovement } from "@/domains/reports/types";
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
  },
  {
    key: "client",
    header: "Cliente",
    className: "max-w-52 truncate",
  },
  {
    key: "status",
    header: "Status",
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
  { value: "1", label: "Janeiro" },
  { value: "2", label: "Fevereiro" },
  { value: "3", label: "Março" },
  { value: "4", label: "Abril" },
  { value: "5", label: "Maio" },
  { value: "6", label: "Junho" },
  { value: "7", label: "Julho" },
  { value: "8", label: "Agosto" },
  { value: "9", label: "Setembro" },
  { value: "10", label: "Outubro" },
  { value: "11", label: "Novembro" },
  { value: "12", label: "Dezembro" },
];
