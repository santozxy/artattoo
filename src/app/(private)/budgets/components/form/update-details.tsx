"use client";

import { ControlledCheckbox } from "@/components/form/controllers/controlled-checkbox";
import { ControlledCombobox } from "@/components/form/controllers/controlled-combobox";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledMultiSelect } from "@/components/form/controllers/controlled-multi-select";
import { ControlledTextarea } from "@/components/form/controllers/controlled-text-area";
import { Button } from "@/components/ui/button";
import { updateBudget } from "@/domains/budgets/actions";
import {
    BodyPlacement,
    Budget,
    PreferredShift,
    WeekDay,
} from "@/domains/budgets/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { bodyPlacements } from "@/utils/budget";
import { Service, services } from "@/utils/services";
import { useEffect, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";

interface BudgetUpdateDetailsProps {
  studioId: string;
  budget: Budget;
  onSuccess: () => void;
}

interface BudgetUpdateDetailsForm {
  service: Service | null;
  bodyPlacement: BodyPlacement | null;
  size: number | null;
  description: string | null;
  preferredWeekDays: WeekDay[];
  preferredShifts: PreferredShift[];
}

const weekDaysOptions = [
  { id: "sunday", name: "Domingo" },
  { id: "monday", name: "Segunda-feira" },
  { id: "tuesday", name: "Terça-feira" },
  { id: "wednesday", name: "Quarta-feira" },
  { id: "thursday", name: "Quinta-feira" },
  { id: "friday", name: "Sexta-feira" },
  { id: "saturday", name: "Sábado" },
];

const shiftsOptions = [
  { id: "morning", name: "Manhã" },
  { id: "afternoon", name: "Tarde" },
  { id: "evening", name: "Noite" },
];

export function BudgetUpdateDetails({
  studioId,
  budget,
  onSuccess,
}: BudgetUpdateDetailsProps) {
  const { mutateAsync, isPending } = useServerAction<BudgetUpdateDetailsForm>({
    mutationFn: (data) =>
      updateBudget(studioId, budget.id, {
        ...data,
        description: data.description?.trim() || null,
      }),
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
    setValue,
    formState: { isDirty },
  } = useForm<BudgetUpdateDetailsForm>({
    defaultValues: {
      service: budget.service,
      bodyPlacement: budget.bodyPlacement,
      size: budget.size,
      description: budget.description,
      preferredWeekDays: budget.preferredWeekDays ?? [],
      preferredShifts: budget.preferredShifts ?? [],
    },
  });

  const selectedService = useWatch({ control, name: "service" });
  const selectedBodyPlacement = useWatch({ control, name: "bodyPlacement" });
  const isTattooService =
    selectedService === Service.tattoo ||
    selectedService === Service.micropigmentation ||
    selectedService === Service.removal;

  const bodyPlacementOptions = useMemo(
    () => (selectedService ? bodyPlacements[selectedService] : []),
    [selectedService],
  );

  useEffect(() => {
    if (!isTattooService) {
      setValue("size", null);
    }

    if (
      selectedBodyPlacement &&
      !bodyPlacementOptions.some(
        (option) => option.id === selectedBodyPlacement,
      )
    ) {
      setValue("bodyPlacement", null);
    }
  }, [bodyPlacementOptions, isTattooService, selectedBodyPlacement, setValue]);

  const onSubmit = async (data: BudgetUpdateDetailsForm) => {
    await mutateAsync({
      ...data,
      preferredWeekDays: data.preferredWeekDays || [],
      preferredShifts: data.preferredShifts || [],
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <ControlledCheckbox
        control={control}
        name="service"
        label="Serviço*"
        options={services}
        orientation="horizontal"
        single
        rules={{ required: "Serviço é obrigatório" }}
      />

      <ControlledCombobox
        control={control}
        name="bodyPlacement"
        label="Local do corpo*"
        placeholder="Selecione o local"
        options={bodyPlacementOptions}
        rules={{ required: "Local do corpo é obrigatório" }}
      />

      {isTattooService ? (
        <ControlledInput
          control={control}
          name="size"
          label="Tamanho (cm)*"
          placeholder="Tamanho em cm"
          type="number"
          rules={{
            required: "Tamanho é obrigatório",
            min: { value: 1, message: "O tamanho deve ser no mínimo 1 cm" },
          }}
        />
      ) : null}

      <ControlledTextarea
        control={control}
        name="description"
        label="Descrição"
        placeholder="Descreva os ajustes solicitados pelo cliente"
        limit={500}
      />

      <ControlledMultiSelect
        control={control}
        name="preferredWeekDays"
        label="Dias preferidos"
        options={weekDaysOptions}
        placeholder="Selecione os dias"
      />

      <ControlledCheckbox
        control={control}
        name="preferredShifts"
        label="Turnos preferidos*"
        options={shiftsOptions}
        orientation="horizontal"
        rules={{ required: "Turno preferido é obrigatório" }}
      />

      <Button
        type="submit"
        className="w-full"
        disabled={isPending || !isDirty}
        loading={isPending}
        loadingTitle="Salvando alterações..."
      >
        Salvar orçamento
      </Button>
    </form>
  );
}
