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
    className: "w-48 max-w-48 font-medium",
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
    className: "w-44 max-w-44 whitespace-nowrap",
    render: (value) => formatDate(value as Date, "dd/MM/yyyy HH:mm"),
  },
  {
    key: "price",
    header: "Valor",
    className: "w-32 max-w-32",
    render: (value) => formatCurrency(value as number),
  },
  {
    key: "status",
    header: "Status",
    isStatus: true,
    className: "w-32 max-w-32",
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
