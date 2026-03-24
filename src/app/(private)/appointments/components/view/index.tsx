"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Appointment } from "@/domains/appointments/types";
import {
  appointmentStatusLabel,
  appointmentStatusVariant,
  formatDuration,
} from "@/utils/appointment";
import { getBodyPlacementLabel } from "@/utils/budget";
import { formatDate } from "@/utils/date";
import { serviceLabel } from "@/utils/services";
import { formatCurrency } from "@/utils/text";
import { Eye } from "lucide-react";

interface AppointmentViewDialogProps {
  appointment: Appointment;
}

export function AppointmentViewDialog({ appointment }: AppointmentViewDialogProps) {
  const service = appointment.service ? serviceLabel[appointment.service] : "-";
  const bodyPlacement = getBodyPlacementLabel(appointment.bodyPlacement) || "-";
  const price = appointment.price ? formatCurrency(appointment.price) : "A combinar";

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          title="Visualizar agendamento"
        >
          <Eye className="h-4 w-4 text-primary" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Detalhes do agendamento</DialogTitle>
          <DialogDescription>
            Visualize as informações completas da sessão
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Cliente</p>
              <p className="font-medium">{appointment.client.name}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Responsável</p>
              <p className="font-medium">{appointment.responsible.name}</p>
            </div>
          </div>

          <Separator />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Serviço</p>
              <p>{service}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Local do corpo</p>
              <p>{bodyPlacement}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Data e hora</p>
              <p>{formatDate(appointment.scheduledAt, "dd/MM/yyyy HH:mm")}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Duração</p>
              <p>{formatDuration(appointment.durationMinutes)}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Valor</p>
              <p>{price}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Status</p>
              <Badge variant={appointmentStatusVariant[appointment.status]}>
                {appointmentStatusLabel[appointment.status]}
              </Badge>
            </div>
          </div>

          <Separator />

          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Descrição</p>
            <p className="text-sm">{appointment.description || "-"}</p>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Observações</p>
            <p className="text-sm">{appointment.notes || "-"}</p>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Referências</p>
            {appointment.referenceImages?.length ? (
              <div className="flex flex-wrap gap-2">
                {appointment.referenceImages.map((image, index) => (
                  <a
                    key={`${image}-${index}`}
                    href={image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary underline"
                  >
                    Referência {index + 1}
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-sm">-</p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
