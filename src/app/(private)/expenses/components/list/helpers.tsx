import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@/components/ui/data-table";
import { Expense } from "@/domains/expenses/types";
import { formatCurrency } from "@/utils/text";

export const columns: ColumnDef<Expense>[] = [
  {
    key: "name",
    header: "Nome",
    className: "w-44 max-w-44",
    primary: true,
  },
  {
    key: "description",
    header: "Descrição",
    className: "w-60 max-w-60 truncate",
    render: (value) => (value as string) || "\u2014",
  },
  {
    key: "type",
    header: "Tipo",
    isStatus: true,
    className: "w-28 max-w-28",
    render: (value) => {
      const type = value as Expense["type"];
      return (
        <Badge variant={type === "fixed" ? "default" : "warning"}>
          {type === "fixed" ? "Fixa" : "Variavel"}
        </Badge>
      );
    },
  },
  {
    key: "date",
    header: "Data",
    className: "w-36 max-w-36 whitespace-nowrap",
    render: (value) => {
      const date = value as Date;
      return date.toLocaleDateString("pt-BR");
    },
  },
  {
    key: "amount",
    header: "Valor",
    className: "w-32 max-w-32 text-right",
    render: (value) => formatCurrency(value as number),
  },
];
