"use client";

import { Button } from "@/components/ui/button";
import { PublicBudgetReceipt } from "@/domains/budgets/types";
import { formatDate } from "@/utils/date";
import { serviceLabel } from "@/utils/services";
import { CheckCircle2Icon, ReceiptTextIcon } from "lucide-react";
import Link from "next/link";

interface BudgetReceiptProps {
  receipt: PublicBudgetReceipt;
  slug: string;
}

export function BudgetReceipt({ receipt, slug }: BudgetReceiptProps) {
  return (
    <section className="mx-auto w-full max-w-6xl overflow-hidden rounded-3xl border border-border/70 bg-card shadow-[0_24px_60px_-40px_rgba(0,0,0,0.45)]">
      <div className="relative border-b border-border/70 bg-linear-to-r from-primary/15 via-primary/5 to-transparent px-6 py-6">
        <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-primary/20 blur-2xl" />

        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
              <ReceiptTextIcon className="size-3.5" />
              Comprovante
            </p>
            <h2 className="mt-3 text-xl font-bold text-foreground sm:text-2xl">
              Solicitação enviada com sucesso
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Guarde este comprovante para acompanhar seu orçamento.
            </p>
          </div>

          <CheckCircle2Icon className="size-9 shrink-0 text-success" />
        </div>
      </div>

      <div className="space-y-5 px-6 py-6">
        <div className="grid gap-3 rounded-2xl border border-dashed border-border/80 bg-muted/20 p-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Protocolo
            </p>
            <p className="text-base uppercase font-semibold tracking-wide text-foreground">
              {receipt.budgetId}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Data do envio
            </p>
            <p className="text-sm font-semibold text-foreground">
              {formatDate(receipt.createdAt)}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Cliente
            </p>
            <p className="text-sm font-semibold text-foreground">
              {receipt.clientName}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Serviço
            </p>
            <p className="text-sm font-semibold text-foreground">
              {receipt.service
                ? serviceLabel[receipt.service]
                : "Não informado"}
            </p>
          </div>

          <div className="sm:col-span-2">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Estúdio
            </p>
            <p className="text-sm font-semibold text-foreground">
              {receipt.studioName}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-primary/25 bg-primary/5 p-4 text-sm text-muted-foreground">
          Prazo médio de retorno: 1 a 2 dias úteis.
        </div>
      </div>

      <div className="border-t border-border/70 bg-muted/20 px-6 py-4">
        <div className="flex items-center justify-between gap-3 max-sm:flex-col max-sm:items-start">
          <p className="text-xs text-muted-foreground">
            Em caso de dúvida, informe o protocolo acima ao estúdio.
          </p>
          <Button asChild variant="outline">
            <Link href={`/${slug}`}>Voltar ao catálogo</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
