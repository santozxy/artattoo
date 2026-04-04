"use client";

import { ControlledCombobox } from "@/components/form/controllers/controlled-combobox";
import { ControlledDateTimePicker } from "@/components/form/controllers/controlled-date-time-picker";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledSelect } from "@/components/form/controllers/controlled-select";
import { ControlledTextarea } from "@/components/form/controllers/controlled-text-area";
import { Button } from "@/components/ui/button";
import { createAppointment } from "@/domains/appointments/actions";
import { CreateAppointment } from "@/domains/appointments/types";
import { getBudgets } from "@/domains/budgets/client";
import { getClients } from "@/domains/clients/client";
import { User } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { bodyPlacements } from "@/utils/budget";
import { Service, serviceLabel, services } from "@/utils/services";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";

interface CreateAppointmentProps {
  user: User;
  onSuccess: () => void;
  date?: Date;
}

export function AppointmentCreate({
  user,
  onSuccess,
  date,
}: CreateAppointmentProps) {
  const { data: budgets = [] } = useQuery({
    queryKey: queryKeys.budgets.list({
      studioId: user.studio.id,
      status: "quoted",
    }),
    queryFn: () => getBudgets(user.studio.id, "quoted"),
  });

  const { data: clients = [] } = useQuery({
    queryKey: queryKeys.clients.list({ studioId: user.studio.id }),
    queryFn: () => getClients(user.studio.id),
  });

  const { control, handleSubmit, reset, setValue } = useForm<CreateAppointment>(
    {
      defaultValues: {
        date: date || new Date(),
      },
    },
  );

  const budgetId = useWatch({ control, name: "budgetId" });
  const selectedService = useWatch({ control, name: "service" });

  const selectedBudget = useMemo(
    () => budgets.find((budget) => budget.id === budgetId),
    [budgets, budgetId],
  );

  useEffect(() => {
    if (!selectedBudget) return;

    setValue("clientId", selectedBudget.client.id, { shouldDirty: true });
    setValue("service", selectedBudget.service || "", { shouldDirty: true });
    setValue("bodyPlacement", selectedBudget.bodyPlacement || "", {
      shouldDirty: true,
    });
    setValue("description", selectedBudget.description || "", {
      shouldDirty: true,
    });
    setValue("size", selectedBudget.size || null, { shouldDirty: true });
    setValue("price", selectedBudget.price || null, { shouldDirty: true });
  }, [selectedBudget, setValue]);

  const budgetOptions = useMemo(
    () =>
      budgets.map((budget) => ({
        id: budget.id,
        name: `${budget.client.name} - ${
          budget.service ? serviceLabel[budget.service] : "Serviço"
        }`,
      })),
    [budgets],
  );

  const { mutateAsync, isPending } = useServerAction<CreateAppointment>({
    mutationFn: (data) => createAppointment(data),
    onSuccess: async () => {
      await Promise.all([
        refetchQuery(queryKeys.appointments.lists()),
        refetchQuery(queryKeys.budgets.lists()),
        refetchQuery(queryKeys.budgets.paginatedList()),
        refetchQuery(queryKeys.clients.lists()),
        refetchQuery(queryKeys.clients.paginatedList()),
      ]);
      onSuccess();
      reset();
    },
  });

  const onSubmit = async (data: CreateAppointment) => {
    await mutateAsync({
      ...data,
      referenceImages: selectedBudget?.referenceImages || [],
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <ControlledCombobox
        control={control}
        name="budgetId"
        label="Orçamento"
        placeholder="Selecione um orçamento (opcional)"
        searchPlaceholder="Buscar orçamento..."
        noOptionsMessage="Nenhum orçamento encontrado"
        options={budgetOptions}
      />

      <ControlledCombobox
        control={control}
        name="clientId"
        label="Cliente*"
        placeholder="Selecione o cliente"
        rules={{
          required: "O cliente é obrigatório",
        }}
        className="w-full"
        options={clients}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ControlledSelect
          control={control}
          name="service"
          label="Serviço*"
          placeholder="Selecione o serviço"
          rules={{
            required: "O serviço é obrigatório",
          }}
          className="w-full"
          options={services}
        />

        <ControlledCombobox
          control={control}
          name="bodyPlacement"
          label="Local do corpo"
          placeholder="Selecione o local"
          rules={{
            required: "O local é obrigatório",
          }}
          className="w-full"
          options={bodyPlacements[selectedService as Service]}
          disabled={!selectedService}
        />
      </div>

      <ControlledDateTimePicker
        control={control}
        name="date"
        label="Data e horário"
        placeholder="Selecione a data e horário"
        rules={{
          required: "A data é obrigatória",
        }}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ControlledInput
          control={control}
          name="price"
          type="number"
          min={0}
          label="Valor"
          placeholder="Ex: 350"
          rules={{
            required: "É necessário um preço para o agendamento",
          }}
        />

        <ControlledInput
          control={control}
          name="size"
          type="number"
          min={0}
          label="Tamanho (cm)"
          placeholder="Ex: 12"
        />
      </div>

      <ControlledTextarea
        control={control}
        name="description"
        label="Descrição do cliente"
        placeholder="Descreva os detalhes do que o cliente deseja (opcional)"
        limit={240}
      />

      <ControlledTextarea
        control={control}
        name="notes"
        label="Observações"
        placeholder="Observações internas (opcional)"
        limit={200}
      />

      <Button
        type="submit"
        className="w-full"
        disabled={isPending}
        loading={isPending}
      >
        {isPending ? "Criando..." : "Criar agendamento"}
      </Button>
    </form>
  );
}
