import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@/components/ui/data-table";
import { StripeInvoice } from "@/domains/stripe/types";
import { formatCurrency } from "@/utils/text";
import { format, fromUnixTime } from "date-fns";
import { ptBR } from "date-fns/locale";

function getStatusBadge(status: string | null) {
  switch (status) {
    case "paid":
      return (
        <Badge variant={"success"}>
          Pago
        </Badge>
      );
    case "open":
      return <Badge variant="secondary">Pendente</Badge>;
    case "draft":
      return <Badge variant="outline">Rascunho</Badge>;
    case "void":
      return <Badge variant="destructive">Cancelada</Badge>;
    case "uncollectible":
      return <Badge variant="destructive">Não cobrável</Badge>;
    default:
      return <Badge variant="outline">{status || "Desconhecido"}</Badge>;
  }
}

export const columns: ColumnDef<StripeInvoice>[] = [
  {
    key: "number",
    header: "Nº Fatura",
    primary: true,
    render: (value) => <span className="font-medium">{value || "—"}</span>,
  },
  {
    key: "created",
    header: "Data",
    render: (value) => {
      if (!value) return "—";
      return format(fromUnixTime(value as number), "dd MMM yyyy", {
        locale: ptBR,
      });
    },
  },
  {
    key: "amount",
    header: "Valor",
    render: (value) => formatCurrency((value as number) / 100),
  },
  {
    key: "status",
    header: "Status",
    isStatus: true,
    render: (value) => getStatusBadge(value as string | null),
  },
];
