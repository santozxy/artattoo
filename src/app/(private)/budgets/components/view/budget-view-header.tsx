import { Badge } from "@/components/ui/badge";
import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Budget } from "@/domains/budgets/types";
import { budgetStatusLabel, budgetStatusVariant } from "@/utils/budget";
import { Sparkles } from "lucide-react";

interface BudgetViewHeaderProps {
  budget: Budget;
  service: string;
}

export function BudgetViewHeader({ budget, service }: BudgetViewHeaderProps) {
  return (
    <DialogHeader className="shrink-0 border-b border-border/50 bg-linear-to-r from-primary/5 via-transparent to-transparent px-6 py-5 text-left">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
                <DialogTitle className="truncate text-lg font-semibold">
                  {budget.client.name}
                </DialogTitle>
                <Badge variant={budgetStatusVariant[budget.status]}>
                  {budgetStatusLabel[budget.status]}
                </Badge>
              </div>
              <DialogDescription className="mt-2 text-sm sm:mt-0.5">
                {service}
              </DialogDescription>
            </div>
          </div>
        </div>
      </div>
    </DialogHeader>
  );
}
