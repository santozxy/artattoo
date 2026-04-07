"use client";

import { Badge } from "@/components/ui/badge";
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
import { budgetStatusLabel, budgetStatusVariant } from "@/utils/budget";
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
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const {
    data: budgets,
    isLoading,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    refetch,
    isRefetching,
  } = usePaginatedFirebaseList<Budget, DocumentSnapshot>({
    queryKey: queryKeys.budgets.paginatedList({ studioId: user.studio.id }),
    queryFn: (pageParam) => getBudgetsPaginated(user.studio.id, pageParam),
  });

  const filteredBudgets = useMemo(() => {
    let result = budgets;
    const searchLower = search.toLowerCase().trim();

    if (statusFilter !== "all") {
      result = result.filter((budget) => budget.status === statusFilter);
    }

    if (searchLower) {
      result = result.filter((budget) => {
        const service = serviceLabel[budget.service]?.toLowerCase() || "";
        return (
          budget.client.name.toLowerCase().includes(searchLower) ||
          service.includes(searchLower)
        );
      });
    }
    return result;
  }, [budgets, search, statusFilter]);

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center w-full gap-4">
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
            <RefreshButton onRefresh={refetch} isRefreshing={isRefetching} />
          </div>
        </div>
        {/* Badges de filtro por status */}
        <div className="flex flex-wrap gap-2">
          <Badge
            variant={statusFilter === "all" ? "default" : "outline"}
            onClick={() => setStatusFilter("all")}
            className="cursor-pointer select-none"
          >
            Todos
          </Badge>
          {Object.entries(budgetStatusLabel).map(([key, label]) => (
            <Badge
              key={key}
              variant={
                statusFilter === key
                  ? budgetStatusVariant[key as keyof typeof budgetStatusVariant]
                  : "outline"
              }
              onClick={() => setStatusFilter(key)}
              className="cursor-pointer select-none"
            >
              {label}
            </Badge>
          ))}
        </div>
      </CardHeader>

      <CardContent>
        <ScrollArea className="pr-4 h-120 lg:h-120">
          <DataTable<Budget>
            data={filteredBudgets}
            columns={columns}
            getRowKey={(budget) => budget.id}
            loading={isLoading}
            loadingActionsCount={4}
            emptyMessage="Nenhum orçamento encontrado."
            infiniteScroll
            hasNextPage={hasNextPage}
            isFetchingNextPage={isFetchingNextPage}
            onLoadMore={fetchNextPage}
            actions={(budget) => <BudgetActions budget={budget} user={user} />}
          />
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
