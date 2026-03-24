"use client";

import { ControlledCombobox } from "@/components/form/controllers/controlled-combobox";
import { ControlledDatePicker } from "@/components/form/controllers/controlled-date-picker";
import { ControlledInput } from "@/components/form/controllers/controlled-input";
import { ControlledSelect } from "@/components/form/controllers/controlled-select";
import { ControlledTextarea } from "@/components/form/controllers/controlled-text-area";
import { Button } from "@/components/ui/button";
import { updateAppointment } from "@/domains/appointments/actions";
import { Appointment, UpdateAppointment } from "@/domains/appointments/types";
import { getBudgets } from "@/domains/budgets/client";
import { BodyPlacement } from "@/domains/budgets/types";
import { getClients } from "@/domains/clients/client";
import { getProfessionalsForSelect } from "@/domains/professionals/client";
import { User } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { refetchQuery } from "@/lib/tanstack-query/methods";
import { bodyPlacements } from "@/utils/budget";
import { Service, services, serviceLabel } from "@/utils/services";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";

interface UpdateAppointmentProps {
  user: User;
  appointment: Appointment;
  onSuccess: () => void;
}

interface AppointmentUpdateFormData {
  budgetId: string;
  clientId: string;
  professionalId: string;
  service: Service | "";
  bodyPlacement: BodyPlacement | "";
  scheduledDate: Date;
  scheduledTime: string;
  durationMinutes: number;
  price: number | null;
  size: number | null;
  description: string;
  notes: string;
}

function parseTime(date: Date) {
  const hours = `${date.getHours()}`.padStart(2, "0");
  const minutes = `${date.getMinutes()}`.padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function AppointmentUpdate({
  user,
  appointment,
  onSuccess,
}: UpdateAppointmentProps) {
  const { data: budgets = [] } = useQuery({
    queryKey: [queryKeys.budgets.list({ companyId: user.company.id })],
    queryFn: () => getBudgets(user.company.id),
  });

  const { data: clients = [] } = useQuery({
    queryKey: [queryKeys.clients.list({ companyId: user.company.id })],
    queryFn: () => getClients(user.company.id),
  });

  const { data: responsibleOptions = [] } = useQuery({
    queryKey: queryKeys.professionals.select(user.company.id),
    queryFn: async () => getProfessionalsForSelect(user.company.id),
    select: (data) => {
      const merged = [
        { id: user.id, name: user.name },
        ...data.map((professional) => ({
          id: professional.id,
          name: professional.name,
        })),
      ];

      const unique = new Map<string, { id: string; name: string }>();
      merged.forEach((item) => unique.set(item.id, item));

      return Array.from(unique.values());
    },
  });

  const { control, handleSubmit, setValue, reset, formState: { isDirty } } =
    useForm<AppointmentUpdateFormData>({
      defaultValues: {
        budgetId: appointment.budgetId || "",
        clientId: appointment.client.id,
        professionalId: appointment.responsible.id,
        service: appointment.service || "",
        bodyPlacement: appointment.bodyPlacement || "",
        scheduledDate: appointment.scheduledAt,
        scheduledTime: parseTime(appointment.scheduledAt),
        durationMinutes: appointment.durationMinutes || 120,
        price: appointment.price || null,
        size: appointment.size || null,
        description: appointment.description || "",
        notes: appointment.notes || "",
      },
    });

  const budgetId = useWatch({ control, name: "budgetId" });
  const selectedService = useWatch({ control, name: "service" });

  const selectedBudget = useMemo(
    () => budgets.find((budget) => budget.id === budgetId),
    [budgets, budgetId],
  );

  useEffect(() => {
    if (!selectedBudget) return;

    setValue("clientId", selectedBudget.client.id, { shouldDirty: true });
    setValue("professionalId", selectedBudget.responsible.id, {
      shouldDirty: true,
    });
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

  const bodyPlacementOptions = useMemo(() => {
    if (!selectedService) return [];

    const options = bodyPlacements[selectedService as Service] || [];

    return options.map((option) => ({
      id: option.id,
      name: option.name,
    }));
  }, [selectedService]);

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

  const clientOptions = useMemo(
    () =>
      clients.map((client) => ({
        id: client.id,
        name: client.name,
      })),
    [clients],
  );

  const { mutateAsync, isPending } = useServerAction<UpdateAppointment>({
    mutationFn: (data) => updateAppointment(user.company.id, appointment.id, data),
    onSuccess: async () => {
      await Promise.all([
        refetchQuery([queryKeys.appointments.lists()]),
        refetchQuery([queryKeys.clients.lists()]),
      ]);
      onSuccess();
    },
  });

  const onSubmit = async (data: AppointmentUpdateFormData) => {
    const [hours, minutes] = data.scheduledTime.split(":").map(Number);

    const scheduledAt = new Date(data.scheduledDate);
    scheduledAt.setHours(hours || 0, minutes || 0, 0, 0);

    await mutateAsync({
      budgetId: data.budgetId || null,
      clientId: data.clientId,
      professionalId: data.professionalId,
      service: data.service ? (data.service as Service) : null,
      bodyPlacement: data.bodyPlacement ? (data.bodyPlacement as BodyPlacement) : null,
      scheduledAt,
      durationMinutes:
        data.durationMinutes && data.durationMinutes > 0
          ? Number(data.durationMinutes)
          : null,
      price: data.price && data.price > 0 ? Number(data.price) : null,
      size: data.size && data.size > 0 ? Number(data.size) : null,
      description: data.description.trim() || null,
      notes: data.notes.trim() || null,
      referenceImages: selectedBudget?.referenceImages || appointment.referenceImages,
    });

    reset(data);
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ControlledSelect
          control={control}
          name="clientId"
          label="Cliente*"
          placeholder="Selecione o cliente"
          rules={{
            required: "O cliente é obrigatório",
          }}
          options={clientOptions}
        />
        <ControlledSelect
          control={control}
          name="professionalId"
          label="Responsável*"
          placeholder="Selecione o responsável"
          rules={{
            required: "O responsável é obrigatório",
          }}
          options={responsibleOptions}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ControlledSelect
          control={control}
          name="service"
          label="Serviço*"
          placeholder="Selecione o serviço"
          rules={{
            required: "O serviço é obrigatório",
          }}
          options={services}
        />

        <ControlledSelect
          control={control}
          name="bodyPlacement"
          label="Local do corpo*"
          placeholder="Selecione o local"
          rules={{
            required: "O local é obrigatório",
          }}
          options={bodyPlacementOptions}
          disabled={!selectedService}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ControlledDatePicker
          control={control}
          name="scheduledDate"
          label="Data*"
          placeholder="Selecione a data"
          rules={{
            required: "A data é obrigatória",
          }}
        />

        <ControlledInput
          control={control}
          name="scheduledTime"
          label="Horário*"
          placeholder="Ex: 14:30"
          maskType="time"
          rules={{
            required: "O horário é obrigatório",
            pattern: {
              value: /^([01]\d|2[0-3]):([0-5]\d)$/,
              message: "Informe um horário válido",
            },
          }}
        />

        <ControlledInput
          control={control}
          name="durationMinutes"
          type="number"
          min={30}
          max={600}
          label="Duração (min)*"
          placeholder="Ex: 120"
          rules={{
            required: "A duração é obrigatória",
            min: {
              value: 30,
              message: "A duração mínima é de 30 minutos",
            },
          }}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ControlledInput
          control={control}
          name="price"
          type="number"
          min={0}
          label="Valor"
          placeholder="Ex: 350"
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
        label="Descrição"
        placeholder="Descreva os detalhes do agendamento"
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
        disabled={isPending || !isDirty}
        loading={isPending}
      >
        {isPending ? "Atualizando..." : "Atualizar agendamento"}
      </Button>
    </form>
  );
}
