"use client";

import { ControlledSwitch } from "@/components/form/controllers/controlled-switch";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { updateWhatsappAutomationSettings } from "@/domains/evolution-api/actions";
import { WhatsappAutomationSettings } from "@/domains/evolution-api/types";
import { WhatsappSettings } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import { useForm } from "react-hook-form";

interface AutomationsProps {
  whatsapp: WhatsappSettings;
}

export function Automations({ whatsapp }: AutomationsProps) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm<WhatsappAutomationSettings>({
    defaultValues: {
      ...whatsapp,
      appointmentReview: whatsapp.appointmentReview ?? true,
    },
  });

  const { mutateAsync, isPending: isSavingSettings } = useServerAction<
    WhatsappAutomationSettings,
    WhatsappAutomationSettings
  >({
    mutationFn: async (data) => updateWhatsappAutomationSettings(data),
    onSuccess: (response) => {
      const settings = response.data;
      if (!settings) return;
      reset(settings);
    },
  });

  const onSubmit = async (data: WhatsappAutomationSettings) => {
    await mutateAsync(data);
  };

  return (
    <Card className="w-full border-border/70 shadow-sm">
      <CardHeader className="space-y-1">
        <CardTitle>Automações de mensagens</CardTitle>
        <CardDescription>
          Ative os disparos automáticos para orçamento, cancelamento e
          confirmação de agendamento.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <ControlledSwitch
            control={control}
            name="newBudgetCreated"
            label="Criação de orçamento"
            description="Dispara uma mensagem quando um orçamento público é recebido."
          />

          <ControlledSwitch
            control={control}
            name="budgetPriceDefined"
            label="Preço definido no orçamento"
            description="Dispara uma mensagem quando o preço do orçamento é definido."
          />

          <ControlledSwitch
            control={control}
            name="cancelBudget"
            label="Cancelamento de orçamento"
            description="Dispara uma mensagem quando um orçamento for cancelado."
          />

          <ControlledSwitch
            control={control}
            name="newAppointment"
            label="Novo agendamento"
            description="Dispara uma mensagem de confirmação quando o agendamento for criado."
          />

          <ControlledSwitch
            control={control}
            name="updateAppointment"
            label="Alteração de agendamento"
            description="Dispara uma mensagem apenas quando o agendamento for editado (ex.: data/horário). Não inclui cancelamento ou conclusão."
          />

          <ControlledSwitch
            control={control}
            name="cancelAppointment"
            label="Cancelamento de agendamento"
            description="Dispara uma mensagem quando o agendamento for cancelado."
          />

          <ControlledSwitch
            control={control}
            name="appointmentReview"
            label="Pedido de avaliação"
            description="Dispara uma mensagem ao concluir o agendamento com o link para o cliente avaliar o serviço."
          />

          <div className="flex justify-end pt-2 border-t border-border/70">
            <Button
              type="submit"
              disabled={isSavingSettings || !isDirty}
              loading={isSavingSettings}
              loadingTitle="Salvando..."
            >
              Salvar configurações
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
