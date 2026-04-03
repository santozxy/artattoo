"use client";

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
import { getBudgetsPaginated } from "@/domains/budgets/client";
import { Budget } from "@/domains/budgets/types";
import { User } from "@/domains/user/types";
import { usePaginatedFirebaseList } from "@/hooks/use-paginated-firebase-list";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { serviceLabel } from "@/utils/services";
import { DocumentSnapshot } from "firebase/firestore";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { BudgetActions } from "./actions";
import { columns } from "./helpers";

interface BudgetListProps {
  user: User;
}

export function BudgetList({ user }: BudgetListProps) {
  const [search, setSearch] = useState("");

  const {
    data: budgets,
    isLoading,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    refetch,
    isRefetching,
  } = usePaginatedFirebaseList<Budget, DocumentSnapshot>({
    queryKey: queryKeys.budgets.list({ studioId: user.studio.id }),
    queryFn: (pageParam) => getBudgetsPaginated(user.studio.id, pageParam),
  });

  const filteredBudgets = useMemo(() => {
    const searchLower = search.toLowerCase().trim();

    if (!searchLower) {
      return budgets;
    }

    return budgets.filter((budget) => {
      const service = serviceLabel[budget.service]?.toLowerCase() || "";

      return (
        budget.client.name.toLowerCase().includes(searchLower) ||
        service.includes(searchLower)
      );
    });
  }, [budgets, search]);

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 pb-4">
        <div className="flex flex-row justify-between items-center w-full">
          <div className="flex flex-col gap-1">
            <CardTitle>Orçamentos</CardTitle>
            <CardDescription>
              Gerencie os orçamentos recebidos e seus detalhes
            </CardDescription>
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Pesquisar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              icon={<Search className="h-4 w-4" />}
            />
            <RefreshButton
              onRefresh={refetch}
              isRefreshing={isRefetching}
            />
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <ScrollArea className="pr-4 h-120 lg:h-120">
          <DataTable<Budget>
            data={filteredBudgets}
            columns={columns}
            getRowKey={(budget) => budget.id}
            loading={isLoading}
            emptyMessage="Nenhum orçamento encontrado."
            infiniteScroll
            hasNextPage={hasNextPage}
            isFetchingNextPage={isFetchingNextPage}
            onLoadMore={fetchNextPage}
            actions={(budget) => (
              <BudgetActions budget={budget} user={user} />
            )}
          />
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
