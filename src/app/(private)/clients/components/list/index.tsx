"use client";
import { getClients } from "@/domains/clients/client";
import { QueryKeys } from "@/lib/tanstack-query/keys";
import { useQuery } from "@tanstack/react-query";

export function ListClients({ userId }: { userId: string }) {
  const { data: clients, isLoading } = useQuery({
    queryKey: [QueryKeys.Clients, userId],
    queryFn: () => getClients(userId),
  });

  console.log("Clients data in ListClients component:", clients);
  return <div>index</div>;
}
