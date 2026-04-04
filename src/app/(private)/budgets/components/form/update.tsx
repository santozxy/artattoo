"use client";

import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { Button } from "@/components/ui/button";
import { updateBudget } from "@/domains/budgets/actions";
import { Budget } from "@/domains/budgets/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { useForm } from "react-hook-form";

interface BudgetUpdateProps {
  studioId: string;
  budget: Budget;
  onSuccess: () => void;
}

interface BudgetUpdateForm {
  price: number | null;
}

export function BudgetUpdate({ studioId, budget, onSuccess }: BudgetUpdateProps) {
  const { mutateAsync, isPending } = useServerAction<BudgetUpdateForm>({
    mutationFn: (data) => updateBudget(studioId, budget.id, data),
    onSuccess: async () => {
      await Promise.all([
        refetchQuery(queryKeys.budgets.lists()),
        refetchQuery(queryKeys.budgets.paginatedList()),
      ]);
      onSuccess();
    },
  });

  const {
    control,
    handleSubmit,
    formState: { isDirty },
  } = useForm<BudgetUpdateForm>({
    defaultValues: {
      price: budget.price,
    },
  });

  const onSubmit = async (data: BudgetUpdateForm) => {
    await mutateAsync(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <ControlledInput
        control={control}
        name="price"
        label="Preço*"
        placeholder="0,00"
        rules={{
          required: "O preço é obrigatório",
          validate: (value) => {
            const numericValue =
              typeof value === "number" ? value : Number(value);

            if (!Number.isFinite(numericValue) || numericValue <= 0) {
              return "Informe um preço maior que zero";
            }

            return true;
          },
        }}
      />
      <Button
        type="submit"
        className="w-full"
        disabled={isPending || !isDirty}
        loading={isPending}
        loadingTitle="Atualizando..."
      >
        Atualizar orçamento
      </Button>
    </form>
  );
}
