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
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  DollarSign,
  Expand,
  Eye,
  FileText,
  ImageIcon,
  MapPin,
  MessageSquareText,
  Sparkles,
  User,
} from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { InfoCard } from "./card";

interface AppointmentViewDialogProps {
  appointment: Appointment;
}

export function AppointmentViewDialog({
  appointment,
}: AppointmentViewDialogProps) {
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const service = appointment.service ? serviceLabel[appointment.service] : "-";
  const bodyPlacement = getBodyPlacementLabel(appointment.bodyPlacement) || "-";
  const price = appointment.price
    ? formatCurrency(appointment.price)
    : "A combinar";
  const dateLabel = formatDate(appointment.date, "dd/MM/yyyy HH:mm");
  const duration = formatDuration(appointment.durationMinutes);
  const status = appointmentStatusLabel[appointment.status];

  const quickSummary = useMemo(() => {
    const items = [
      `Status: ${status}`,
      `Sessão em ${dateLabel}`,
      appointment.price ? `Valor previsto: ${price}` : "Valor a combinar",
    ];

    if (appointment.service) {
      items.push(`Serviço: ${service}`);
    }

    return items;
  }, [
    status,
    dateLabel,
    appointment.price,
    price,
    appointment.service,
    service,
  ]);

  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 hover:bg-info/10 hover:text-info"
            title="Visualizar agendamento"
          >
            <Eye className="h-4 w-4 text-primary" />
          </Button>
        </DialogTrigger>
        <DialogContent className="flex max-h-[92vh] w-full flex-col gap-0 overflow-hidden border-border/50 bg-background p-0 sm:max-w-none sm:w-[95vw] 2xl:w-350">
          <DialogHeader className="sr-only">
            <DialogTitle>Detalhes do agendamento</DialogTitle>
            <DialogDescription>
              Visualização completa do agendamento com dados do cliente, sessão
              e referências.
            </DialogDescription>
          </DialogHeader>
          <div className="shrink-0 border-b bg-linear-to-r from-primary/5 via-transparent to-transparent px-6 py-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
                  <h2 className="truncate text-lg font-semibold text-foreground">
                    {appointment.client.name}
                  </h2>
                  <Badge variant={appointmentStatusVariant[appointment.status]}>
                    {status}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {service} • {dateLabel}
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="flex flex-col lg:flex-row">
              <div className="flex-1 p-6">
                <div className="mb-6 rounded-xl border border-primary/20 bg-linear-to-br from-primary/10 via-primary/5 to-transparent p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Valor da sessão
                      </p>
                      <p className="mt-1 text-2xl font-bold text-primary">
                        {price}
                      </p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15">
                      <DollarSign className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <InfoCard
                    icon={User}
                    label="Cliente"
                    value={appointment.client.name}
                  />
                  <InfoCard
                    icon={MapPin}
                    label="Local do corpo"
                    value={bodyPlacement}
                  />
                  <InfoCard
                    icon={CalendarDays}
                    label="Data e hora"
                    value={dateLabel}
                  />
                  <InfoCard icon={Clock3} label="Duração" value={duration} />
                </div>

                <div className="mt-6 space-y-5">
                  <div>
                    <h3 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      <FileText className="h-4 w-4" />
                      Descrição
                    </h3>
                    <div className="rounded-xl border border-border/50 bg-muted/20 p-4">
                      <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                        {appointment.description ||
                          "Nenhuma descrição informada."}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      <MessageSquareText className="h-4 w-4" />
                      Observações
                    </h3>
                    <div className="rounded-xl border border-border/50 bg-muted/20 p-4">
                      <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                        {appointment.notes || "Nenhuma observação informada."}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <ImageIcon className="h-4 w-4" />
                    Referências ({appointment.referenceImages?.length || 0})
                  </h3>
                  {appointment.referenceImages?.length ? (
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                      {appointment.referenceImages.map((imageUrl, index) => (
                        <button
                          key={imageUrl}
                          type="button"
                          onClick={() => setPreviewImage(imageUrl)}
                          className="group relative aspect-square overflow-hidden rounded-lg border border-border/50 bg-muted/30 transition-all hover:border-primary/50 hover:ring-2 hover:ring-primary/20"
                          title={`Abrir referência ${index + 1}`}
                        >
                          <Image
                            src={imageUrl}
                            alt={`Referência ${index + 1}`}
                            fill
                            sizes="(max-width: 640px) 33vw, 25vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/40">
                            <Expand className="h-5 w-5 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-border/70 p-4 text-sm text-muted-foreground">
                      Nenhuma referência adicionada.
                    </div>
                  )}
                </div>
              </div>

              <div className="w-full shrink-0 border-t bg-muted/20 p-6 lg:w-80 lg:border-l lg:border-t-0">
                <h3 className="mb-4 text-sm font-semibold">Resumo rápido</h3>
                <div className="space-y-2">
                  {quickSummary.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 rounded-lg border border-border/50 bg-background p-3 text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-lg border border-border/50 bg-background p-4 text-xs text-muted-foreground">
                  Criado em{" "}
                  {formatDate(appointment.createdAt, "dd/MM/yyyy HH:mm")}
                  <br />
                  Atualizado em{" "}
                  {formatDate(
                    appointment.updatedAt || appointment.createdAt,
                    "dd/MM/yyyy HH:mm",
                  )}
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!previewImage} onOpenChange={() => setPreviewImage(null)}>
        <DialogContent className="max-w-4xl overflow-hidden border p-0">
          <DialogHeader className="sr-only">
            <DialogTitle>Pré-visualização da referência</DialogTitle>
            <DialogDescription>
              Visualização ampliada da imagem de referência do agendamento.
            </DialogDescription>
          </DialogHeader>
          {previewImage ? (
            <div className="relative h-[70vh] w-full">
              <Image
                src={previewImage}
                alt="Referência ampliada"
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
