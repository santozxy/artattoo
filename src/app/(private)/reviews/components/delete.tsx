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
import { deleteReview } from "@/domains/reviews/actions";
import { Review } from "@/domains/reviews/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { Trash2Icon } from "lucide-react";
import { useState } from "react";

interface DeleteReviewDialogProps {
  studioId: string;
  review: Review;
}

export function DeleteReviewDialog({
  studioId,
  review,
}: DeleteReviewDialogProps) {
  const [open, setOpen] = useState(false);

  const { mutateAsync: mutateDelete, isPending: isDeleting } = useServerAction<{
    reviewId: string;
  }>({
    mutationFn: (data) => deleteReview(studioId, data.reviewId),
    onSuccess: async () => {
      await refetchQuery(queryKeys.reviews.lists());
    },
  });

  const handleDelete = async () => {
    await mutateDelete({ reviewId: review.id });
    setOpen(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button
          size="icon"
          variant="outline"
          title="Remover avaliação"
          disabled={isDeleting}
        >
          <Trash2Icon className="size-4 text-destructive" />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogDescription>Confirmação</AlertDialogDescription>
          <AlertDialogTitle>
            Excluir avaliação de {review.client.name}?
          </AlertDialogTitle>
          <AlertDialogDescription>
            Esta ação não pode ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting}
            loading={isDeleting}
            loadingTitle="Excluindo..."
          >
            Excluir
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={isDeleting}
          >
            Cancelar
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
