interface WeekProps {
  weekDays: string[];
}

export function Week({ weekDays }: WeekProps) {
  return (
    <div className="grid grid-cols-7 border-b border-border bg-muted/50">
      {weekDays.map((day) => (
        <div
          key={day}
          className="px-2 py-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground"
        >
          {day}
        </div>
      ))}
    </div>
  );
}
