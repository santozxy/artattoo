import { Button } from "@/components/ui/button";
import { RefreshButton } from "@/components/ui/refresh-button";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

interface HeaderProps {
  currentMonth: Date;
  monthAppointmentsCount: number;
  isLoading: boolean;
  isRefetching: boolean;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
  onRefresh: () => void;
}

export function Header({
  currentMonth,
  monthAppointmentsCount,
  isLoading,
  isRefetching,
  onPrevMonth,
  onNextMonth,
  onToday,
  onRefresh,
}: HeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={onToday}
          className="w-12"
        >
          Hoje
        </Button>
        <Button variant="outline" size="icon" onClick={onPrevMonth}>
          <ChevronLeft className="h-4 w-4 text-primary" />
          <span className="sr-only">Mês anterior</span>
        </Button>
        <h2 className="text-sm font-bold capitalize sm:text-lg">
          {format(currentMonth, "MMMM yyyy", { locale: ptBR })}
        </h2>
        <Button variant="outline" size="icon" onClick={onNextMonth}>
          <ChevronRight className="h-4 w-4 text-primary" />
          <span className="sr-only">Próximo mês</span>
        </Button>
        <RefreshButton onRefresh={onRefresh} isRefreshing={isRefetching} />
        <p className="text-sm text-muted-foreground">
          {isLoading ? (
            <span className="inline-flex items-center gap-1.5">
              <Loader2 className="h-3 w-3 animate-spin" />
              Carregando...
            </span>
          ) : (
            `${monthAppointmentsCount} agendamento${monthAppointmentsCount === 1 ? "" : "s"}`
          )}
        </p>
      </div>
    </div>
  );
}
