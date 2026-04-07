"use client";

import { SheetForm } from "@/components/form/containers/sheet-form";
import { Button } from "@/components/ui/button";
import { Budget } from "@/domains/budgets/types";
import { User } from "@/domains/user/types";
import { Pencil } from "lucide-react";
import { CancelBudget } from "../form/cancel";
import { BudgetWhatsappButton } from "../form/send";
import { BudgetUpdateDetails } from "../form/update-details";
import { BudgetViewDialog } from "../view";

interface BudgetActionsProps {
  budget: Budget;
  user: User;
}

export function BudgetActions({ budget, user }: BudgetActionsProps) {
  // Orçamentos finalizados ou cancelados não podem ser editados, reenviados ou cancelados
  const isDisabled = budget.status === "completed" || budget.status === "canceled";

  return (
    <>
      <BudgetViewDialog budget={budget} user={user} />

      <SheetForm
        title="Editar orçamento"
        description="Atualize somente os campos principais do orçamento solicitado pelo cliente."
        formComponent={BudgetUpdateDetails}
        formProps={{ budget, studioId: user.studio.id }}
        side="right"
        className="w-full overflow-y-auto px-4 pb-4 sm:max-w-xl"
        customButton={
          <Button
            size="icon"
            variant="outline"
            className="h-8 w-8 sm:hover:bg-transparent"
            title="Editar orçamento"
            disabled={isDisabled}
          >
            <Pencil className="h-4 w-4 text-info" />
          </Button>
        }
      />

      <BudgetWhatsappButton studioId={user.studio.id} budget={budget} disabled={isDisabled} />

      <CancelBudget budget={budget} studioId={user.studio.id} disabled={isDisabled} />
    </>
  );
}
