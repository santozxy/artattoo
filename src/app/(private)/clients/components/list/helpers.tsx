import { ClientAvatar } from "@/components/ui/client-avatar";
import { ColumnDef } from "@/components/ui/data-table";
import { Client } from "@/domains/clients/types";
import { getFirstAndLastName } from "@/utils/text";

export const columns: ColumnDef<Client>[] = [
  {
    key: "name",
    header: "Nome",
    className: "w-48 max-w-48",
    primary: true,
    render: (value) => {
      const name = value as string;
      return (
        <div className="flex items-center gap-2">
          <ClientAvatar name={name} size="sm" />
          <span className="truncate">{getFirstAndLastName(name)}</span>
        </div>
      );
    },
  },
  {
    key: "email", header: "Email", className: "w-60 max-w-48 truncate",
    render: (value) => {
      const email = value as string | undefined;
      return <span className="truncate">{email || "Não informado"}</span>;
    }

   },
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
