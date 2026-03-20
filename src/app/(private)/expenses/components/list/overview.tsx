import { SimpleMetric } from "@/components/ui/simple-metric";
import { Expense } from "@/domains/expenses/types";
import { formatCurrency } from "@/utils/text/format";
import { DollarSign, ListOrdered, Pin, TrendingUpDown } from "lucide-react";

interface OverviewProps {
  expenses: Expense[];
  isLoading: boolean;
}
export function Overview({ expenses, isLoading }: OverviewProps) {
  const totalSpent = expenses.reduce((acc, expense) => acc + expense.amount, 0);
  const variableExpenses = expenses.filter(
    (expense) => expense.type === "variable",
  );
  const fixedExpenses = expenses.filter((expense) => expense.type === "fixed");
  const totalVariable = variableExpenses.reduce(
    (acc, expense) => acc + expense.amount,
    0,
  );
  const totalFixed = fixedExpenses.reduce(
    (acc, expense) => acc + expense.amount,
    0,
  );
  const totalExpenses = expenses.length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      <SimpleMetric
        title="Total de despesas"
        value={totalExpenses}
        icon={<ListOrdered className="h-4 w-4 text-destructive" />}
        bgIcon="bg-destructive/10"
        isLoading={isLoading}
      />
      <SimpleMetric
        title="Despesas variáveis"
        value={formatCurrency(totalVariable)}
        icon={<TrendingUpDown className="h-4 w-4 text-warning" />}
        bgIcon="bg-warning/10"
        isLoading={isLoading}
      />
      <SimpleMetric
        title="Despesas fixas"
        value={formatCurrency(totalFixed)}
        icon={<Pin className="h-4 w-4 text-primary" />}
        bgIcon="bg-primary/10"
        isLoading={isLoading}
      />
      <SimpleMetric
        title="Total gasto no mês"
        value={formatCurrency(totalSpent)}
        icon={<DollarSign className="h-4 w-4 text-destructive" />}
        bgIcon="bg-destructive/10"
        isLoading={isLoading}
      />
    </div>
  );
}
