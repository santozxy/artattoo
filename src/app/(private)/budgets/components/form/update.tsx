"use client";

import { ControlledInputCurrency } from "@/components/form/controllers/controlled-input-currency";
import { ControlledSelect } from "@/components/form/controllers/controlled-select";
import { Button } from "@/components/ui/button";
import { updateBudget } from "@/domains/budgets/actions";
import { Budget } from "@/domains/budgets/types";
import { getProfessionalsForSelect } from "@/domains/professionals/client";
import { User } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

interface BudgetUpdateProps {
  companyId: string;
  user: User;
  budget: Budget;
  onSuccess: () => void;
}

interface BudgetUpdateForm {
  price: number | null;
  professionalId: string;
}

export function BudgetUpdate({ companyId, user, budget, onSuccess }: BudgetUpdateProps) {
  const { mutateAsync, isPending } = useServerAction<BudgetUpdateForm>({
    mutationFn: (data) => updateBudget(companyId, budget.id, data),
    onSuccess: async () => {
      await refetchQuery([queryKeys.budgets.lists()]);
      onSuccess();
    },
  });

  const { data: responsibleOptions, isLoading: isLoadingResponsible } = useQuery({
    queryKey: [queryKeys.professionals.list({ companyId }), "budget-responsible"],
    queryFn: async () => {
      const professionals = await getProfessionalsForSelect(companyId);
      const options = [
        { id: user.id, name: user.name },
        ...professionals.map((professional) => ({
          id: professional.id,
          name: professional.name,
        })),
      ];

      return Array.from(new Map(options.map((option) => [option.id, option])).values());
    },
  });

  const {
    control,
    handleSubmit,
    formState: { isDirty },
  } = useForm<BudgetUpdateForm>({
    defaultValues: {
      price: budget.price,
      professionalId: budget.responsible.id,
    },
  });

  const onSubmit = async (data: BudgetUpdateForm) => {
    await mutateAsync(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <ControlledInputCurrency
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

      <ControlledSelect
        control={control}
        name="professionalId"
        label="Responsável*"
        placeholder="Selecione o responsável"
        loading={isLoadingResponsible}
        options={responsibleOptions}
        rules={{ required: "O responsável é obrigatório" }}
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
