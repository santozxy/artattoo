"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { StripeInvoice } from "@/domains/stripe/actions";
import { formatCurrency } from "@/utils/text";
import { format, fromUnixTime } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Download, ExternalLink } from "lucide-react";

interface InvoicesTableProps {
  invoices: StripeInvoice[];
  loading?: boolean;
}

function getStatusBadge(status: string | null) {
  switch (status) {
    case "paid":
      return (
        <Badge className="bg-success text-success-foreground hover:bg-success/80">
          Pago
        </Badge>
      );
    case "open":
      return (
        <Badge variant="secondary">
          Pendente
        </Badge>
      );
    case "draft":
      return (
        <Badge variant="outline">
          Rascunho
        </Badge>
      );
    case "void":
      return (
        <Badge variant="destructive">
          Cancelada
        </Badge>
      );
    case "uncollectible":
      return (
        <Badge variant="destructive">
          Não cobrável
        </Badge>
      );
    default:
      return (
        <Badge variant="outline">
          {status || "Desconhecido"}
        </Badge>
      );
  }
}

const columns: ColumnDef<StripeInvoice>[] = [
  {
    key: "number",
    header: "Nº Fatura",
    primary: true,
    render: (value) => (
      <span className="font-medium">{value || "—"}</span>
    ),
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

export function InvoicesTable({ invoices, loading }: InvoicesTableProps) {
  const actions = (invoice: StripeInvoice) => (
    <>
      {invoice.pdfUrl && (
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          asChild
        >
          <a
            href={invoice.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Baixar PDF"
          >
            <Download className="h-4 w-4" />
          </a>
        </Button>
      )}
      {invoice.hostedInvoiceUrl && (
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          asChild
        >
          <a
            href={invoice.hostedInvoiceUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Ver fatura"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      )}
    </>
  );

  return (
    <DataTable
      data={invoices}
      columns={columns}
      actions={actions}
      actionsHeader="Ações"
      loading={loading}
      loadingRows={5}
      getRowKey={(row) => row.id}
      emptyMessage="Nenhuma fatura encontrada."
    />
  );
}
