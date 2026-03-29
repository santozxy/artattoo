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
      await refetchQuery([queryKeys.promotions.lists()]);
    },
  });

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
          className="h-8 w-8 sm:hover:bg-transparent"
          title="Excluir"
        >
          <Trash className="h-4 w-4 text-destructive" />
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Excluir promoção</DialogTitle>
          <DialogDescription>
            Deseja remover a promoção {promotion.title}? Esta ação não pode
            ser desfeita.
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
            onClick={handleDelete}
            disabled={isPending}
            loading={isPending}
            loadingTitle="Excluindo..."
          >
            Confirmar exclusão
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
