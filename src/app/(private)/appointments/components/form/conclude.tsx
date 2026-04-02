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
import { CheckCircle } from "lucide-react";
import { useState } from "react";

interface ConcludeAppointmentProps {
  appointment: Appointment;
  studioId: string;
}

export function ConcludeAppointment({
  appointment,
  studioId,
}: ConcludeAppointmentProps) {
  const [open, setOpen] = useState(false);

  const isCompleted = appointment.status === "completed";

  const { mutateAsync, isPending } = useServerAction({
    mutationFn: async () =>
      updateAppointmentStatus(studioId, appointment.id, "completed"),
    onSuccess: async () => {
      await refetchQuery(queryKeys.appointments.lists());
      setOpen(false);
    },
  });

  const handleConclude = async () => {
    await mutateAsync();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="icon"
          variant="outline"
          className="h-8 w-8 hover:bg-success/10 hover:text-success"
          title={
            isCompleted ? "Agendamento já concluído" : "Concluir agendamento"
          }
          disabled={isCompleted}
        >
          <CheckCircle className="h-4 w-4 text-success" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Concluir agendamento</DialogTitle>
          <DialogDescription>
            Deseja marcar o agendamento de {appointment.client.name} como
            concluído?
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
            variant="success"
            onClick={handleConclude}
            disabled={isPending}
            loading={isPending}
            loadingTitle="Concluindo..."
          >
            Confirmar conclusão
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
