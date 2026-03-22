"use client";
import { DataTable } from "@/components/ui/data-table";
import { getClients } from "@/domains/clients/client";
import { Client } from "@/domains/clients/types";
import { useQuery } from "@tanstack/react-query";
import { columns } from "./helpers";
import { queryKeys } from "@/lib/tanstack-query/keys";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Search } from "lucide-react";
import { useState } from "react";
import { SheetForm } from "@/components/form/containers/sheet-form";
import { ClientUpdate } from "../form/update";

export function ClientList({ companyId }: { companyId: string }) {
  const [search, setSearch] = useState("");
  const { data: clients, isLoading } = useQuery({
    queryKey: [queryKeys.clients.list({ companyId })],
    queryFn: () => getClients(companyId),
  });

  const filteredClients =
    clients?.filter((client) => {
      const searchLower = search.toLowerCase();
      return (
        client.name.toLowerCase().includes(searchLower) ||
        client.phone.toLowerCase().includes(searchLower) ||
        client.email?.toLowerCase().includes(searchLower) ||
        client.birthday?.toLowerCase().includes(searchLower)
      );
    }) || [];

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 pb-4">
        <div className="flex flex-row justify-between items-center w-full">
          <div className="flex flex-col gap-1">
            <CardTitle>Clientes</CardTitle>
            <CardDescription>
              Gerencie seus clientes e informações
            </CardDescription>
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Pesquisar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              icon={<Search className="h-4 w-4" />}
            />
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <ScrollArea className="pr-4 h-120">
          <DataTable<Client>
            data={filteredClients}
            columns={columns}
            getRowKey={(client) => client.id}
            loading={isLoading}
            emptyMessage="Nenhum cliente encontrado."
            actions={(client) => (
              <>
                <SheetForm
                  title="Editar cliente"
                  description="Atualize as informações do cliente."
                  formComponent={ClientUpdate}
                  formProps={{ companyId, onSuccess: () => {}, client }}
                  isEdit
                />
              </>
            )}
          />
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
