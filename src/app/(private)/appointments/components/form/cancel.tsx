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
import { updateAppointmentStatus } from "@/domains/appointments/actions";
import { Appointment } from "@/domains/appointments/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { Ban } from "lucide-react";
import { useState } from "react";

interface CancelAppointmentProps {
  appointment: Appointment;
  studioId: string;
}

export function CancelAppointment({
  appointment,
  studioId,
}: CancelAppointmentProps) {
  const [open, setOpen] = useState(false);

  const isCanceled =
    appointment.status === "canceled" || appointment.status === "completed";

  const { mutateAsync, isPending } = useServerAction({
    mutationFn: async () =>
      updateAppointmentStatus(studioId, appointment.id, "canceled"),
    onSuccess: async () => {
      await Promise.all([
        refetchQuery(queryKeys.appointments.lists()),
        refetchQuery(queryKeys.budgets.lists()),
      ]);
      setOpen(false);
    },
  });

  const handleCancel = async () => {
    await mutateAsync();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="icon"
          variant="outline"
          className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
          title={
            isCanceled ? "Agendamento já cancelado" : "Cancelar agendamento"
          }
          disabled={isCanceled}
        >
          <Ban className="h-4 w-4 text-destructive" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Cancelar agendamento</DialogTitle>
          <DialogDescription>
            Deseja cancelar o agendamento de {appointment.client.name}? Se
            houver orçamento vinculado, ele voltará para aprovado.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex flex-col gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={isPending}
          >
            Voltar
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
