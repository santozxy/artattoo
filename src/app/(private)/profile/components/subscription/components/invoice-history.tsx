"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { StripeInvoice } from "@/domains/stripe/types";
import { ExternalLink, Receipt } from "lucide-react";
import Link from "next/link";
import { columns } from "../helpers";

interface InvoicesTableProps {
  invoices: StripeInvoice[];
  loading?: boolean;
}

export function InvoicesTable({ invoices, loading }: InvoicesTableProps) {
  return (
    <Card className="border-primary/20 bg-transparent">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Receipt className="h-5 w-5 text-primary" />
          Histórico de Faturas
        </CardTitle>
        <CardDescription>
          Visualize e baixe suas faturas anteriores
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0 sm:p-6 sm:pt-0">
        <DataTable
          data={invoices}
          className="bg-transparent"
          columns={columns}
          actions={(invoice) => (
            <>
              <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                <Link
                  href={invoice.hostedInvoiceUrl || ""}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Ver fatura"
                >
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </Button>
            </>
          )}
          actionsHeader="Ações"
          loading={loading}
          loadingRows={5}
          getRowKey={(row) => row.id}
          emptyMessage="Nenhuma fatura encontrada."
        />
      </CardContent>
    </Card>
  );
}
