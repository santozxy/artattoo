"use client";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { cancelBudget } from "@/domains/budgets/actions";
import type { Budget } from "@/domains/budgets/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { Ban } from "lucide-react";
import { useState } from "react";


interface CancelBudgetProps {
  budget: Budget;
  studioId: string;
  disabled?: boolean;
}

export function CancelBudget({
  budget,
  studioId,
  disabled,
}: CancelBudgetProps) {
  const [open, setOpen] = useState(false);

  const { mutateAsync, isPending } = useServerAction({
    mutationFn: async () => cancelBudget(studioId, budget.id),
    onSuccess: async () => {
      await Promise.all([
        refetchQuery(queryKeys.budgets.lists()),
        refetchQuery(queryKeys.budgets.paginatedList()),
      ]);
      setOpen(false);
    },
  });

  const handleCancel = async () => {
    await mutateAsync();
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button
          size="icon"
          variant="outline"
          className="h-8 w-8 sm:hover:bg-transparent"
          title="Cancelar orçamento"
           disabled={!!disabled}
        >
          <Ban className="h-4 w-4 text-destructive" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Cancelar orçamento</AlertDialogTitle>
          <AlertDialogDescription>
            Tem certeza que deseja cancelar o orçamento de {budget.client.name}?
            O orçamento será mantido no histórico com status cancelado.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={isPending}
          >
            Cancelar
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleCancel}
            disabled={isPending}
            loading={isPending}
            loadingTitle="Cancelando..."
          >
            Confirmar
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
