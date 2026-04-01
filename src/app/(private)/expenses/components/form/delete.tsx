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
import { deleteExpense } from "@/domains/expenses/actions";
import type { Expense } from "@/domains/expenses/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { Trash } from "lucide-react";
import { useState } from "react";

interface DeleteExpenseProps {
  expense: Expense;
  buttonText?: string;
  studioId: string;
}

export function DeleteExpense({
  expense,
  studioId,
  buttonText,
}: DeleteExpenseProps) {
  const { mutateAsync, isPending } = useServerAction({
    mutationFn: async () => deleteExpense(studioId, expense.id),
    onSuccess: async () => {
      await refetchQuery(queryKeys.expenses.lists());
    },
  });
  const [open, setOpen] = useState(false);

  const handleDelete = async () => {
    await mutateAsync(undefined);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="icon"
          variant="outline"
          className=" w-8 h-8 sm:hover:bg-transparent "
          title="Excluir"
        >
          <Trash className="h-4 w-4 text-destructive" />
          {buttonText}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirmar exclusão</DialogTitle>
          <DialogDescription>
            Tem certeza que deseja excluir este expensee? Esta ação não pode ser
            desfeita.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className=" flex flex-col gap-2">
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
            onClick={handleDelete}
            disabled={isPending}
            loading={isPending}
            loadingTitle="Excluindo..."
          >
            Confirmar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
