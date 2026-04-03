import { ColumnDef } from "@/components/ui/data-table";
import { Client } from "@/domains/clients/types";

export const columns: ColumnDef<Client>[] = [
  {
    key: "name",
    header: "Nome",
    className: "w-48 max-w-48 truncate",
    primary: true,
  },
  { key: "email", header: "Email", className: "w-60 max-w-48 truncate" },
  {
    key: "phone",
    header: "Telefone",
    className: "w-40 max-w-36 truncate",
  },
  {
    key: "birthday",
    header: "Aniversário",
    className: "w-40 max-w-36",
  },
];
