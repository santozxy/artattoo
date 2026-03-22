"use client";

import { Button } from "@/components/ui/button";
import { Budget, BudgetStatus } from "@/domains/budgets/types";
import { getBodyPlacementLabel } from "@/utils/budget";
import { serviceLabel } from "@/utils/services";
import { cleanPhoneNumber, formatCurrency } from "@/utils/text";
import { MessageCircle } from "lucide-react";
import { useMemo } from "react";

interface BudgetWhatsappButtonProps {
  budget: Budget;
}

const statusLabel: Record<BudgetStatus, string> = {
  pending: "Pendente",
  approved: "Aprovado",
  rejected: "Rejeitado",
  canceled: "Cancelado",
};

function buildBudgetWhatsappMessage(budget: Budget) {
  const service = serviceLabel[budget.service] || "Serviço";
  const bodyPlacement = getBodyPlacementLabel(budget.bodyPlacement) || "Não informado";
  const price = budget.price == null ? "A combinar" : formatCurrency(budget.price);

  return [
    `Olá ${budget.client.name}, tudo bem?`,
    "",
    "Segue o seu orçamento:",
    `Serviço: ${service}`,
    `Local do corpo: ${bodyPlacement}`,
    `Valor: ${price}`,
    `Responsável: ${budget.responsible.name}`,
    `Status: ${statusLabel[budget.status]}`,
    "",
    "Se quiser, podemos continuar por aqui.",
  ].join("\n");
}

export function BudgetWhatsappButton({
  budget,
}: BudgetWhatsappButtonProps) {
  const whatsappLink = useMemo(() => {
    const clientPhone = budget.client.phone;

    if (!clientPhone) return null;

    const phone = cleanPhoneNumber(clientPhone);
    if (!phone) return null;

    const message = buildBudgetWhatsappMessage(budget);

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }, [budget]);

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="h-8 w-8 sm:hover:bg-transparent"
      title={
        whatsappLink
          ? "Enviar orçamento no WhatsApp"
          : "Cliente sem telefone para WhatsApp"
      }
      disabled={!whatsappLink}
      onClick={() => {
        if (!whatsappLink) return;
        window.open(whatsappLink, "_blank", "noopener,noreferrer");
      }}
    >
      <MessageCircle className="h-4 w-4 text-success" />
    </Button>
  );
}
