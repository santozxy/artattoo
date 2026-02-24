export interface StatusColor {
  [key: string]: {
    variant: "success" | "warning" | "destructive" | "info";
    label: string;
  };
}

export const statusColor: StatusColor = {
  completed: {
    variant: "success",
    label: "Concluído",
  },
  scheduled: {
    variant: "warning",
    label: "Agendado",
  },
  cancelled: {
    variant: "destructive",
    label: "Cancelado",
  },
  rescheduled: {
    variant: "info",
    label: "Reagendado",
  },
  progress: {
    variant: "info",
    label: "Em atendimento",
  },
};
