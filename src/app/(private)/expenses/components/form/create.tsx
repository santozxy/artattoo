"use client";

import { StatusServer } from "@/api/types";
import { ControlledDatePicker } from "@/components/form/controllers/controlled-date-picker";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledSelect } from "@/components/form/controllers/controlled-select";
import { ControlledTextarea } from "@/components/form/controllers/controlled-text-area";
import { Button } from "@/components/ui/button";
import { createExpense } from "@/domains/expenses/actions";
import type { CreateExpense } from "@/domains/expenses/types";
import { User } from "@/domains/user/types";
import { useServerAction } from "@/lib/tanstack-query/hooks";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { useForm, useWatch } from "react-hook-form";

interface CreateExpenseProps {
  user: User;
  onSuccess: () => void;
}

export function CreateExpense({ user, onSuccess }: CreateExpenseProps) {
  const { mutateAsync, isPending } = useServerAction<CreateExpense>({
    mutationFn: (data) => createExpense(user.company.id, data),
    queryKeys: [queryKeys.expenses.lists()],
  });

  const { control, reset, handleSubmit } = useForm<CreateExpense>({
    defaultValues: {
      name: "",
      description: "",
      amount: 1,
      date: new Date(),
      type: "variable",
    },
  });

  const type = useWatch({ control, name: "type" });

  const onSubmit = async (body: CreateExpense) => {
    await mutateAsync(body, {
      onSuccess: (data) => {
        if (data.status === StatusServer.success) {
          onSuccess();
          reset();
        }
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <ControlledInput
        control={control}
        name="name"
        label="Nome da despesa*"
        placeholder="Ex: Aluguel"
        maxLength={60}
        rules={{
          required: "O nome é obrigatório",
        }}
      />

      <ControlledInput
        control={control}
        name="amount"
        label="Valor*"
        placeholder="0,00"
        type="number"
        rules={{
          required: "O valor é obrigatório",
          min: {
            value: 1,
            message: "O valor deve ser maior que zero",
          },
          max: {
            value: 1000000,
            message: "O valor deve ser menor que 1.000.000",
          },
        }}
      />

      <div className="grid grid-cols-2 gap-4">
        <ControlledDatePicker
          control={control}
          name="date"
          label="Data*"
          placeholder="Selecione a data da despesa"
          rules={{
            required: "A data é obrigatória",
          }}
          disabledDate={{ before: user.createdAt }}
        />

        <ControlledSelect
          control={control}
          className="w-full"
          name="type"
          label="Tipo*"
          placeholder="Selecione o tipo da despesa"
          rules={{
            required: "O tipo é obrigatório",
          }}
          options={[
            { name: "Fixa", id: "fixed" },
            { name: "Variável", id: "variable" },
          ]}
        />
      </div>
      {type === "fixed" && (
        <div className="p-4 border border-warning rounded-lg">
          <p className="text-sm text-warning font-semibold">
            Ao criar uma despesa fixa, ela será repetida automaticamente todos
            os meses no dia selecionado.
          </p>
        </div>
      )}
      <ControlledTextarea
        control={control}
        name="description"
        label="Descrição"
        placeholder="Detalhes da despesa"
        limit={120}
      />

      <Button
        type="submit"
        className="w-full"
        disabled={isPending}
        loading={isPending}
      >
        {isPending ? "Criando..." : "Criar Despesa"}
      </Button>
    </form>
  );
}
