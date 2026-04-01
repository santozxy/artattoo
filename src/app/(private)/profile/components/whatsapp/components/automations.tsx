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
      newAppointment: whatsapp.newAppointment,
      newBudget: whatsapp.newBudget,
    },
  });

  const { mutateAsync: saveSettings, isPending: isSavingSettings } =
    useServerAction<
      Partial<WhatsappAutomationSettings>,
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
    await saveSettings(data);
  };

  return (
    <Card className="w-full border-border/70 shadow-sm">
      <CardHeader className="space-y-1">
        <CardTitle>Automacoes de mensagem</CardTitle>
        <CardDescription>
          Ative os disparos automaticos para orcamento e confirmacao de
          agendamento.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <ControlledSwitch
            control={control}
            name="newBudget"
            label="Novo orcamento"
            description="Dispara mensagem quando um orcamento publico for recebido e quando o preco for definido."
          />

          <ControlledSwitch
            control={control}
            name="newAppointment"
            label="Novo agendamento"
            description="Dispara mensagem de confirmacao quando o agendamento for criado."
          />

          <div className="flex justify-end pt-2 border-t border-border/70">
            <Button
              type="submit"
              disabled={isSavingSettings || !isDirty}
              loading={isSavingSettings}
              loadingTitle="Salvando..."
            >
              Salvar configuracoes
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
