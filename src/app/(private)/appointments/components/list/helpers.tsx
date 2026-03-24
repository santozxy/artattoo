import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@/components/ui/data-table";
import { Appointment } from "@/domains/appointments/types";
import {
  appointmentStatusLabel,
  appointmentStatusVariant,
} from "@/utils/appointment";
import { formatDate } from "@/utils/date";
import { serviceLabel } from "@/utils/services";
import { formatCurrency } from "@/utils/text";

export const columns: ColumnDef<Appointment>[] = [
  {
    key: "client",
    header: "Cliente",
    className: "max-w-44 truncate",
    render: (value) => (value as Appointment["client"])?.name || "-",
  },
  {
    key: "service",
    header: "Serviço",
    className: "max-w-36 truncate",
    render: (value) => {
      const service = value as Appointment["service"];
      if (!service) return "-";
      return serviceLabel[service] || "-";
    },
  },
  {
    key: "scheduledAt",
    header: "Data e hora",
    className: "max-w-44 truncate",
    render: (value) => formatDate(value as Date, "dd/MM/yyyy HH:mm"),
  },
  {
    key: "responsible",
    header: "Responsável",
    className: "max-w-44 truncate",
    render: (value) => (value as Appointment["responsible"])?.name || "-",
  },
  {
    key: "price",
    header: "Valor",
    render: (value) => {
      const price = value as number | null;
      if (price == null) return "A combinar";
      return formatCurrency(price);
    },
  },
  {
    key: "status",
    header: "Status",
    render: (value) => {
      const status = value as Appointment["status"];

      return (
        <Badge variant={appointmentStatusVariant[status]}>
          {appointmentStatusLabel[status]}
        </Badge>
      );
    },
  },
];
