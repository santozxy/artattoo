import { Appointment } from "@/domains/appointments/types";
import { cn } from "@/lib/utils";
import { serviceLabel } from "@/utils/services";
import { format } from "date-fns";
import { statusDotColor } from "./helpers";

interface DayProps {
  day: Date;
  index: number;
  isCurrentMonth: boolean;
  isSelected: boolean;
  dayIsToday: boolean;
  dayAppointments: Appointment[];
  onDayClick: (date: Date) => void;
}

export function Day({
  day,
  index,
  isCurrentMonth,
  isSelected,
  dayIsToday,
  dayAppointments,
  onDayClick,
}: DayProps) {
  return (
    <button
      type="button"
      onClick={() => onDayClick(day)}
      className={cn(
        "relative min-h-24 border-r border-b border-border p-2 text-left transition-colors hover:bg-accent/40 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary sm:min-h-28",
        !isCurrentMonth && "bg-muted/30",
        isSelected && "ring-2 ring-primary ring-inset bg-primary/5",
        index % 7 === 6 && "border-r-0",
      )}
    >
      <div
        className={cn(
          "flex h-7 w-7 items-center justify-center rounded-full text-sm font-medium",
          !isCurrentMonth && "text-muted-foreground",
          dayIsToday && "bg-primary text-primary-foreground font-bold",
        )}
      >
        {format(day, "d")}
      </div>

      {dayAppointments.length > 0 && (
        <div className="mt-1.5 space-y-1">
          {dayAppointments.slice(0, 3).map((appointment) => (
            <div
              key={appointment.id}
              className={cn(
                "flex items-center gap-1.5 rounded px-1.5 py-0.5",
                `${statusDotColor[appointment.status]}/10`,
              )}
            >
              <div
                className={cn(
                  "h-2.5 w-2.5 rounded-full shrink-0",
                  statusDotColor[appointment.status],
                )}
              />
              <span className="truncate text-xs text-foreground sm:text-sm">
                {format(appointment.date, "HH:mm")} - {appointment.client.name.split(" ")[0]}
                {appointment.service ? ` (${serviceLabel[appointment.service]})` : ""}
              </span>
            </div>
          ))}

          {dayAppointments.length > 3 && (
            <span className="pl-1.5 text-xs text-muted-foreground sm:text-sm">
              +{dayAppointments.length - 3} mais
            </span>
          )}
        </div>
      )}
    </button>
  );
}
