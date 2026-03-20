"use client";
import { DataTable } from "@/components/ui/data-table";
import { getClients } from "@/domains/clients/client";
import { Client } from "@/domains/clients/types";
import { QueryKeys } from "@/lib/tanstack-query/keys";
import { useQuery } from "@tanstack/react-query";
import { columns } from "./helpers";

export function ClientList({ companyId }: { companyId: string }) {
  const { data: clients, isLoading } = useQuery({
    queryKey: [QueryKeys.Clients, companyId],
    queryFn: () => getClients(companyId),
  });

  return (
    <DataTable<Client>
      data={clients || []}
      columns={columns}
      getRowKey={(client) => client.id}
      loading={isLoading}
    />
  );
}
