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
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { getBudgets } from "@/domains/budgets/client";
import { Budget } from "@/domains/budgets/types";
import { User } from "@/domains/user/types";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { serviceLabel } from "@/utils/services";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { DeleteBudget } from "../form/delete";
import { BudgetWhatsappButton } from "../form/send";
import { BudgetUpdate } from "../form/update";
import { BudgetViewDialog } from "../form/view";
import { columns } from "./helpers";

interface BudgetListProps {
  user: User;
}

export function BudgetList({ user }: BudgetListProps) {
  const [search, setSearch] = useState("");

  const { data: budgets, isLoading } = useQuery({
    queryKey: [queryKeys.budgets.list({ companyId: user.company.id })],
    queryFn: () => getBudgets(user.company.id),
  });
    

  const filteredBudgets = useMemo(() => {
    const budgetsData = budgets || [];
    const searchLower = search.toLowerCase().trim();

    if (!searchLower) {
      return budgetsData;
    }

    return budgetsData.filter((budget) => {
      const service = serviceLabel[budget.service]?.toLowerCase() || "";

      return (
        budget.client.name.toLowerCase().includes(searchLower) ||
        budget.responsible.name.toLowerCase().includes(searchLower) ||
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
              Gerencie os orçamentos recebidos e seus responsáveis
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
          <DataTable<Budget>
            data={filteredBudgets}
            columns={columns}
            getRowKey={(budget) => budget.id}
            loading={isLoading}
            emptyMessage="Nenhum orçamento encontrado."
            actions={(budget) => (
              <>
                <BudgetViewDialog
                  budget={budget}
                  user={user}
                />
                <SheetForm
                  title="Editar orçamento"
                  description="Atualize o preço e o responsável pelo orçamento."
                  formComponent={BudgetUpdate}
                  formProps={{
                    companyId: user.company.id,
                    user,
                    budget,
                  }}
                  isEdit
                />
                <BudgetWhatsappButton
                  budget={budget}
                />
                <DeleteBudget budget={budget} companyId={user.company.id} />
              </>
            )}
          />
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
