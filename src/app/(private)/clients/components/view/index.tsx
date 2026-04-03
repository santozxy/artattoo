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
import { Client } from "@/domains/clients/types";
import {
  appointmentStatusLabel,
  appointmentStatusVariant,
} from "@/utils/appointment";
import { formatDate } from "@/utils/date";
import { serviceLabel } from "@/utils/services";
import { formatCurrency } from "@/utils/text";
import { CalendarDays, Eye, Mail, Phone, Sparkles, User } from "lucide-react";
import { useMemo } from "react";

interface ClientViewDialogProps {
  client: Client;
}

export function ClientViewDialog({ client }: ClientViewDialogProps) {
  const appointments = useMemo(() => {
    return [...(client.appointments || [])].sort(
      (a, b) => (b.date?.getTime() || 0) - (a.date?.getTime() || 0),
    );
  }, [client.appointments]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 hover:bg-primary/10 hover:text-primary"
          title="Visualizar cliente"
        >
          <Eye className="h-4 w-4 text-primary" />
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-hidden p-0 sm:max-w-3xl">
        <DialogHeader className="border-b px-6 py-5">
          <DialogTitle className="flex items-center gap-2 text-lg">
            <Sparkles className="h-4 w-4 text-primary" />
            Detalhes do cliente
          </DialogTitle>
          <DialogDescription>
            Informações de contato e histórico de agendamentos.
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[calc(90vh-96px)] space-y-6 overflow-y-auto p-6">
          <section className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border bg-muted/20 p-4">
              <p className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">
                Nome
              </p>
              <p className="flex items-center gap-2 font-medium">
                <User className="h-4 w-4 text-primary" />
                {client.name}
              </p>
            </div>

            <div className="rounded-lg border bg-muted/20 p-4">
              <p className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">
                Telefone
              </p>
              <p className="flex items-center gap-2 font-medium">
                <Phone className="h-4 w-4 text-primary" />
                {client.phone}
              </p>
            </div>

            <div className="rounded-lg border bg-muted/20 p-4">
              <p className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">
                Email
              </p>
              <p className="flex items-center gap-2 font-medium">
                <Mail className="h-4 w-4 text-primary" />
                {client.email || "Não informado"}
              </p>
            </div>

            <div className="rounded-lg border bg-muted/20 p-4">
              <p className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">
                Aniversário
              </p>
              <p className="flex items-center gap-2 font-medium">
                <CalendarDays className="h-4 w-4 text-primary" />
                {client.birthday || "Não informado"}
              </p>
            </div>
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold">Agendamentos</h3>
              <Badge variant="secondary">{appointments.length}</Badge>
            </div>

            {appointments.length ? (
              <div className="space-y-3">
                {appointments.map((appointment) => {
                  const service =
                    serviceLabel[appointment.service] ||
                    "Serviço não informado";

                  return (
                    <div
                      key={appointment.id}
                      className="rounded-lg border bg-background p-4"
                    >
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <Badge
                          variant={appointmentStatusVariant[appointment.status]}
                        >
                          {appointmentStatusLabel[appointment.status]}
                        </Badge>
                        <Badge variant="outline">{service}</Badge>
                      </div>

                      <p className="text-sm text-muted-foreground">
                        {formatDate(appointment.date, "dd/MM/yyyy 'às' HH:mm")}
                      </p>
                      <p className="mt-1 font-medium">
                        {formatCurrency(appointment.price)}
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                Nenhum agendamento vinculado a este cliente.
              </div>
            )}
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}
