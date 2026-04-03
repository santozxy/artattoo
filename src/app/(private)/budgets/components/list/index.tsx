"use client";

import { SheetForm } from "@/components/form/containers/sheet-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { getBudgetsPaginated } from "@/domains/budgets/client";
import { Budget } from "@/domains/budgets/types";
import { User } from "@/domains/user/types";
import { usePaginatedFirebaseList } from "@/hooks/use-paginated-firebase-list";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { serviceLabel } from "@/utils/services";
import { DocumentSnapshot } from "firebase/firestore";
import { Pencil, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { CancelBudget } from "../form/cancel";
import { BudgetWhatsappButton } from "../form/send";
import { BudgetUpdateDetails } from "../form/update-details";
import { BudgetViewDialog } from "../view";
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
              <>
                <BudgetViewDialog budget={budget} user={user} />
                <SheetForm
                  title="Editar orçamento"
                  description="Atualize somente os campos principais do orçamento solicitado pelo cliente."
                  formComponent={BudgetUpdateDetails}
                  formProps={{ budget, studioId: user.studio.id }}
                  side="right"
                  className="w-full overflow-y-auto px-4 pb-4 sm:max-w-xl"
                  customButton={
                    <Button
                      size="icon"
                      variant="outline"
                      className="h-8 w-8 sm:hover:bg-transparent"
                      title="Editar orçamento"
                    >
                      <Pencil className="h-4 w-4 text-info" />
                    </Button>
                  }
                />
                <BudgetWhatsappButton studioId={user.studio.id} budget={budget} />
                <CancelBudget budget={budget} studioId={user.studio.id} />
              </>
            )}
          />
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
