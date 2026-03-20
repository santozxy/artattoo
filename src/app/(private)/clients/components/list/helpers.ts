import { ColumnDef } from "@/components/ui/data-table";
import { Client } from "@/domains/clients/types";
import { formatDate } from "@/utils/date";

export const columns: ColumnDef<Client>[] = [
  {
    key: "name",
    header: "Nome",
    className: "w-60 max-w-48 truncate",
  },
  { key: "email", header: "Email", className: "w-60 max-w-48 truncate" },
  {
    key: "phone",
    header: "Telefone",
    className: "w-40 max-w-32 truncate",
  },
  {
    key: "birthday",
    header: "Data de Nascimento",
    className: "w-40 max-w-32",
  },
  {
    key: "appointments",
    header: "Agendamentos",
    className: "w-40 max-w-32",
    render: (_, row) => row.appointments?.length || 0,
  },
  {
    key: "createdAt",
    header: "Criado em",
    className: "w-40 max-w-32",
    render: (_, row) => formatDate(row.createdAt, "dd/MM/yyyy"),
  },
];
