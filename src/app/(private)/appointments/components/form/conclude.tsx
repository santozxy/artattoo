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
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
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
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Concluir agendamento</AlertDialogTitle>
          <AlertDialogDescription>
            Deseja marcar o agendamento de {appointment.client.name} como
            concluído?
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
            variant="success"
            onClick={handleConclude}
            disabled={isPending}
            loading={isPending}
            loadingTitle="Concluindo..."
          >
            Confirmar conclusão
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
