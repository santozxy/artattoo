"use client";
import { SheetForm } from "@/components/form/containers/sheet-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { RefreshButton } from "@/components/ui/refresh-button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { getClientsPaginated } from "@/domains/clients/client";
import { Client } from "@/domains/clients/types";
import { usePaginatedFirebaseList } from "@/hooks/use-paginated-firebase-list";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { DocumentSnapshot } from "firebase/firestore";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { DeleteClient } from "../form/delete";
import { ClientUpdate } from "../form/update";
import { ClientViewDialog } from "../view";
import { columns } from "./helpers";

export function ClientList({ studioId }: { studioId: string }) {
  const [search, setSearch] = useState("");

  const {
    data: clients,
    isLoading,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    refetch,
    isRefetching,
  } = usePaginatedFirebaseList<Client, DocumentSnapshot>({
    queryKey: queryKeys.clients.paginatedList({ studioId }),
    queryFn: (pageParam) => getClientsPaginated(studioId, pageParam),
  });

  const filteredClients = useMemo(() => {
    const searchLower = search.toLowerCase().trim();

    if (!searchLower) {
      return clients;
    }

    return clients.filter((client) => {
      return (
        client.name.toLowerCase().includes(searchLower) ||
        client.phone.toLowerCase().includes(searchLower) ||
        client.email?.toLowerCase().includes(searchLower) ||
        client.birthday?.toLowerCase().includes(searchLower)
      );
    });
  }, [clients, search]);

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
            <RefreshButton onRefresh={refetch} isRefreshing={isRefetching} />
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <ScrollArea className="pr-4 h-120 lg:h-120">
          <DataTable<Client>
            data={filteredClients}
            columns={columns}
            getRowKey={(client) => client.id}
            loading={isLoading}
            emptyMessage="Nenhum cliente encontrado."
            infiniteScroll
            hasNextPage={hasNextPage}
            isFetchingNextPage={isFetchingNextPage}
            onLoadMore={fetchNextPage}
            actions={(client) => (
              <>
                <ClientViewDialog client={client} />
                <SheetForm
                  title="Editar cliente"
                  description="Atualize as informações do cliente."
                  formComponent={ClientUpdate}
                  formProps={{ studioId, onSuccess: () => {}, client }}
                  isEdit
                />
                <DeleteClient studioId={studioId} client={client} />
              </>
            )}
          />
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
