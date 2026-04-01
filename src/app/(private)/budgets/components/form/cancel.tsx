"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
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
}

export function CancelBudget({ budget, studioId }: CancelBudgetProps) {
  const [open, setOpen] = useState(false);

  const { mutateAsync, isPending } = useServerAction({
    mutationFn: async () => cancelBudget(studioId, budget.id),
    onSuccess: async () => {
      await refetchQuery(queryKeys.budgets.lists());
      setOpen(false);
    },
  });

  const handleCancel = async () => {
    await mutateAsync(undefined);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="icon"
          variant="outline"
          className="h-8 w-8 sm:hover:bg-transparent"
          title="Cancelar orçamento"
        >
          <Ban className="h-4 w-4 text-destructive" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Cancelar orçamento</DialogTitle>
          <DialogDescription>
            Tem certeza que deseja cancelar o orçamento de {budget.client.name}? O orçamento será mantido no histórico com status cancelado.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex flex-col gap-2">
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
            Confirmar cancelamento
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
