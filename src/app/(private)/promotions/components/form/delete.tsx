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
import { deletePromotion } from "@/domains/promotions/actions";
import { Promotion } from "@/domains/promotions/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { Trash } from "lucide-react";
import { useState } from "react";

interface DeletePromotionProps {
  studioId: string;
  promotion: Promotion;
}

export function DeletePromotion({ studioId, promotion }: DeletePromotionProps) {
  const [open, setOpen] = useState(false);

  const { mutateAsync, isPending } = useServerAction({
    mutationFn: async () => deletePromotion(studioId, promotion.id),
    onSuccess: async () => {
      await refetchQuery(queryKeys.promotions.lists());
    },
  });

  const handleDelete = async () => {
    await mutateAsync(undefined);
    setOpen(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button
          size="icon"
          variant="outline"
          className="h-8 w-8 sm:hover:bg-transparent"
          title="Excluir"
        >
          <Trash className="h-4 w-4 text-destructive" />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir promoção</AlertDialogTitle>
          <AlertDialogDescription>
            Deseja remover a promoção {promotion.title}? Esta ação não pode
            ser desfeita.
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
            onClick={handleDelete}
            disabled={isPending}
            loading={isPending}
            loadingTitle="Excluindo..."
          >
            Confirmar exclusão
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
