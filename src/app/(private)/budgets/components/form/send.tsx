"use client";

import { Button } from "@/components/ui/button";
import { sendBudgetToClient } from "@/domains/budgets/actions";
import { Budget } from "@/domains/budgets/types";
import { useServerAction } from "@/hooks/use-server-action";
import { MessageCircle } from "lucide-react";

interface BudgetWhatsappButtonProps {
  studioId: string;
  budget: Budget;
  disabled?: boolean;
}

export function BudgetWhatsappButton({
  studioId,
  budget,
  disabled,
}: BudgetWhatsappButtonProps) {
  const hasPhone = Boolean(budget.client.phone);
  const hasPrice = budget.price && budget.price > 0;
  const canSend = hasPhone && hasPrice;

  const { mutateAsync, isPending } = useServerAction({
    mutationFn: async () => sendBudgetToClient(studioId, budget.id),
  });

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="h-8 w-8 sm:hover:bg-transparent"
      title={
        canSend
          ? "Enviar orçamento no WhatsApp"
          : !hasPrice
            ? "Defina o preço antes de enviar"
            : "Cliente sem telefone para WhatsApp"
      }
      disabled={!canSend || isPending || !!disabled}
      loading={isPending}
      loadingTitle="Enviando..."
      onClick={async () => {
        if (!canSend || !!disabled) return;
        await mutateAsync(undefined);
      }}
    >
      <MessageCircle className="h-4 w-4 text-success" />
    </Button>
  );
}
