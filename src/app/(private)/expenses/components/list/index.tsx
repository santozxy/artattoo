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
import { getExpenses } from "@/domains/expenses/client";
import { Expense } from "@/domains/expenses/types";
import { User } from "@/domains/user/types";
import { useList } from "@/hooks/use-list";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { DeleteExpense } from "../form/delete";
import { UpdateExpense } from "../form/update";
import { columns } from "./helpers";
import { Overview } from "./overview";
import { SelectMonth } from "./select-month";
import { SelectYear } from "./select-year";

interface ExpensesListProps {
  user: User;
}

export function ExpensesList({ user }: ExpensesListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  const { items, isLoading, refetch, isRefetching } = useList({
    queryKey: queryKeys.expenses.list({
      studioId: user.studio.id,
      month: selectedMonth,
      year: selectedYear,
    }),
    queryFn: async () => getExpenses(user.id, selectedMonth, selectedYear),
  });

  const filteredExpenses = useMemo(() => {
    if (!items) return [];

    return items.filter((expense) => {
      const matchesSearch =
        expense.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        expense.description?.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesSearch;
    });
  }, [items, searchQuery]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-2 items-center">
        <SelectYear
          userCreatedAt={user.createdAt}
          value={selectedYear}
          onChange={(year) => {
            console.log("Selected year:", year);
            setSelectedYear(year);
            setSelectedMonth(0);
          }}
        />
        <SelectMonth
          userCreatedAt={user.createdAt}
          selectedYear={selectedYear}
          value={selectedMonth}
          onChange={(month) => {
            console.log("Selected month:", month);
            setSelectedMonth(month);
          }}
        />
      </div>
      <Overview expenses={items || []} isLoading={isLoading} />
      <Card>
        <CardHeader className="flex flex-col gap-3 pb-4">
          <div className="flex flex-row justify-between items-center w-full">
            <div className="flex flex-col gap-1">
              <CardTitle>Despesas</CardTitle>
              <CardDescription>
                Gerencie suas despesas fixas e variáveis
              </CardDescription>
            </div>

            <div className="flex gap-2">
              <Input
                placeholder="Pesquisar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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
          <ScrollArea className="pr-4 h-120">
            <DataTable<Expense>
              data={filteredExpenses}
              columns={columns}
              actions={(expense) => (
                <>
                  <SheetForm
                    title="Editar despesa"
                    description="Atualize as informações da despesa."
                    formComponent={UpdateExpense}
                    formProps={{ user, expense }}
                    isEdit
                  />
                  <DeleteExpense expense={expense} studioId={user.studio.id} />
                </>
              )}
              loading={isLoading}
              getRowKey={(row) => row.id}
              emptyMessage="Nenhuma despesa encontrada"
            />
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
