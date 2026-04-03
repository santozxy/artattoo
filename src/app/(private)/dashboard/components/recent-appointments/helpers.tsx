import { Badge } from "@/components/ui/badge";
import { ClientAvatar } from "@/components/ui/client-avatar";
import { ColumnDef } from "@/components/ui/data-table";
import { Appointment } from "@/domains/appointments/types";
import {
  appointmentStatusLabel,
  appointmentStatusVariant,
} from "@/utils/appointment";
import { formatDate } from "@/utils/date";
import { formatCurrency, getFirstAndLastName } from "@/utils/text";

export const columns: ColumnDef<Appointment>[] = [
  {
    key: "client",
    header: "Cliente",
    className: "font-medium",
    primary: true,
    render: (value) => {
      const client = value as Appointment["client"];
      const name = client?.name || "-";
      return (
        <div className="flex items-center gap-2">
          <ClientAvatar name={name} size="sm" />
          <span className="truncate">{getFirstAndLastName(name)}</span>
        </div>
      );
    },
  },
  {
    key: "date",
    header: "Data",
    render: (value) => formatDate(value as Date, "dd/MM/yyyy HH:mm"),
  },
  {
    key: "price",
    header: "Valor",
    render: (value) => formatCurrency(value as number),
  },
  {
    key: "status",
    header: "Status",
    isStatus: true,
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
