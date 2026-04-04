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
import { deleteClient } from "@/domains/clients/actions";
import { Client } from "@/domains/clients/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { Trash } from "lucide-react";
import { useState } from "react";

interface DeleteClientProps {
  studioId: string;
  client: Client;
}

export function DeleteClient({ studioId, client }: DeleteClientProps) {
  const [open, setOpen] = useState(false);
  const hasAppointments = (client.appointments?.length || 0) > 0;

  const { mutateAsync, isPending } = useServerAction({
    mutationFn: async () => deleteClient(studioId, client.id),
    onSuccess: async () => {
      await Promise.all([
        refetchQuery(queryKeys.clients.lists()),
        refetchQuery(queryKeys.clients.paginatedList()),
      ]);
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
          <AlertDialogTitle>
            {hasAppointments ? "Cliente com agendamentos" : "Excluir cliente"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {hasAppointments
              ? `Não é possível remover ${client.name} porque existem agendamentos vinculados a este cliente.`
              : `Deseja remover o cliente ${client.name}? Esta ação não pode ser desfeita.`}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={isPending}
          >
            {hasAppointments ? "Fechar" : "Cancelar"}
          </Button>
          {!hasAppointments && (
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
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
