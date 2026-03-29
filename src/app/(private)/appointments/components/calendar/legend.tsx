export function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-4 text-sm">
      <div className="flex items-center gap-1.5">
        <div className="h-2.5 w-2.5 rounded-full bg-info" />
        <span className="text-muted-foreground">Agendado</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="h-2.5 w-2.5 rounded-full bg-success" />
        <span className="text-muted-foreground">Concluído</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="h-2.5 w-2.5 rounded-full bg-destructive" />
        <span className="text-muted-foreground">Cancelado</span>
      </div>
    </div>
  );
}
