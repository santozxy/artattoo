import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Appointment } from "@/domains/appointments/types";
import { User } from "@/domains/user/types";
import { formatDate } from "@/utils/date";
import { formatCurrency } from "@/utils/text";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarCheck, CalendarX } from "lucide-react";
import { AppointmentItem } from "./item";
import { SheetForm } from "@/components/form/containers/sheet-form";
import { AppointmentCreate } from "../form/create";

interface AppointmentsDayProps {
  sheetOpen: boolean;
  selectedDate: Date | null;
  selectedDateAppointments: Appointment[];
  filteredAppointments: Appointment[];
  search: string;
  user: User;
  onOpenChange: (open: boolean) => void;
  onSearchChange: (value: string) => void;
}

export function AppointmentsDay({
  sheetOpen,
  selectedDate,
  selectedDateAppointments,
  filteredAppointments,
  search,
  user,
  onOpenChange,
  onSearchChange,
}: AppointmentsDayProps) {
  const totalRevenue = selectedDateAppointments
    .filter((appointment) => appointment.status === "completed")
    .reduce((acc, appointment) => acc + (appointment.price ?? 0), 0);

  return (
    <Sheet open={sheetOpen} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-lg">
        <SheetHeader className="gap-4 px-4 pt-4 pb-0">
          <SheetTitle className="capitalize">
            <CalendarCheck className="inline mr-2 mb-1 h-5 w-5 text-primary" />
            {selectedDate &&
              format(selectedDate, "EEEE, d 'de' MMMM", { locale: ptBR })}
          </SheetTitle>

          <Input
            placeholder="Pesquise por cliente, serviço, status..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              {selectedDateAppointments.length === 0
                ? "Nenhum agendamento neste dia"
                : `${selectedDateAppointments.length} agendamento${selectedDateAppointments.length === 1 ? "" : "s"}`}
            </span>
            <span className="text-sm">
              Receita do dia:
              <span className="ml-1 font-semibold text-success">
                {formatCurrency(totalRevenue)}
              </span>
            </span>
          </div>
        </SheetHeader>

        <ScrollArea className="max-h-screen px-4 pb-28">
          {filteredAppointments.length === 0 ? (
            <div className="py-16 text-center gap-2 flex flex-col items-center justify-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <CalendarX className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="mb-1 font-medium text-foreground">
                Nenhum agendamento encontrado
              </h3>
              <SheetForm
                title="Adicionar agendamento"
                description="Cadastre um novo agendamento para o cliente."
                formComponent={AppointmentCreate}
                formProps={{ user, date: selectedDate || new Date() }}
                buttonText="Criar novo agendamento"
              />
            </div>
          ) : (
            <div className="space-y-4">
              {filteredAppointments
                .sort((a, b) =>
                  formatDate(a.date, "dd/MM/yyyy HH:mm").localeCompare(
                    formatDate(b.date, "dd/MM/yyyy HH:mm"),
                  ),
                )
                .map((appointment) => (
                  <AppointmentItem
                    key={appointment.id}
                    appointment={appointment}
                    user={user}
                  />
                ))}
            </div>
          )}
          <ScrollBar orientation="vertical" />
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
