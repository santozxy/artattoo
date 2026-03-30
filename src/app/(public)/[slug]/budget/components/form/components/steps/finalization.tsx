"use client";

import { CreateBudgetForm } from "@/domains/budgets/types";
import { formatPreferredShifts, formatPreferredWeekDays } from "@/utils/budget";
import { serviceLabel } from "@/utils/services";
import { useFormContext } from "react-hook-form";

export function FinalizationStep() {
  const { watch } = useFormContext<CreateBudgetForm>();

  const clientName = watch("client.name");
  const service = watch("service");
  const preferredShifts = watch("preferredShifts");
  const preferredWeekDays = watch("preferredWeekDays");

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-border/70 bg-muted/30 p-4">
        <h3 className="text-base font-semibold">Finalização do pedido</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Revise as informações abaixo e clique em
          {" "}&quot;Finalizar orçamento&quot; para enviar sua solicitação.
        </p>
      </div>

      <div className="grid gap-3 rounded-xl border border-border/70 p-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Cliente
          </p>
          <p className="text-sm font-medium text-foreground">
            {clientName || "Não informado"}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Serviço
          </p>
          <p className="text-sm font-medium text-foreground">
            {service ? serviceLabel[service] : "Não informado"}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Turnos preferidos
          </p>
          <p className="text-sm font-medium text-foreground">
            {formatPreferredShifts(preferredShifts)}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Dias preferidos
          </p>
          <p className="text-sm font-medium text-foreground">
            {formatPreferredWeekDays(preferredWeekDays)}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
        <h4 className="text-sm font-semibold text-primary">Observações</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>O retorno do orçamento pode levar de 1 a 2 dias úteis.</li>
          <li>
            Você receberá uma confirmação visual (comprovante) logo após o envio.
          </li>
          <li>
            Em caso de muitos pedidos, o estúdio pode entrar em contato para
            complementar informações.
          </li>
        </ul>
      </div>
    </div>
  );
}
