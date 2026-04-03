import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@/components/ui/data-table";
import { Expense } from "@/domains/expenses/types";
import { formatCurrency } from "@/utils/text";

export const columns: ColumnDef<Expense>[] = [
  {
    key: "name",
    header: "Nome",
    primary: true,
  },
  {
    key: "description",
    header: "Descrição",
    className: "max-w-60 truncate",
    render: (value) => (value as string) || "\u2014",
  },
  {
    key: "type",
    header: "Tipo",
    isStatus: true,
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
    render: (value) => {
      const date = value as Date;
      return date.toLocaleDateString("pt-BR");
    },
  },
  {
    key: "amount",
    header: "Valor",
    render: (value) => formatCurrency(value as number),
  },
];
