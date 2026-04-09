"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ControlledSwitch } from "@/components/form/controllers/controlled-switch";
import { regenerateWhatsappQrCode } from "@/domains/evolution/actions";
import { getEvolutionConnection } from "@/domains/evolution/client";
import { WhatsappAutomationStatus } from "@/domains/evolution/types";
import { updateWhatsappConfig } from "@/domains/whatsapp/actions";
import { WhatsappConfig } from "@/domains/whatsapp/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { useQuery } from "@tanstack/react-query";
import {
  Bot,
  QrCode,
  RefreshCw,
  Settings2,
  Smartphone,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { getConnectionLabel, getConnectionVariant } from "../../helpers";
import { QrCodePanel } from "../qr-code";

interface ConfigurationsProps {
  instance: string;
  whatsappConfig: WhatsappConfig;
}

export function Configurations({
  instance,
  whatsappConfig,
}: ConfigurationsProps) {
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [isQrDialogOpen, setIsQrDialogOpen] = useState(false);

  // Connection Query
  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: queryKeys.whatsapp.status({ instance }),
    queryFn: () => getEvolutionConnection(instance),
    refetchInterval: (query) => {
      const currentState = query.state.data?.state;
      if (!currentState || currentState === "open") {
        return false;
      }
      return 6000;
    },
  });

  const state = data?.state || "close";
  const isConnected = state === "open";

  // QR Code regeneration
  const { mutateAsync: refreshQrCode, isPending: isRefreshingQr } =
    useServerAction<void, WhatsappAutomationStatus>({
      mutationFn: async () => regenerateWhatsappQrCode(),
      onSuccess: (response) => {
        if (!response.data) return;
        setQrCode(response.data.qrCode || null);
        setIsQrDialogOpen(Boolean(response.data.qrCode));
        refetch();
      },
    });

  // Automations Form
  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm<WhatsappConfig>({
    defaultValues: {
      ...whatsappConfig,
    },
  });

  const { mutateAsync: saveSettings, isPending: isSavingSettings } =
    useServerAction<WhatsappConfig, WhatsappConfig>({
      mutationFn: async (data) => updateWhatsappConfig(data),
      onSuccess: (response) => {
        const settings = response.data;
        if (!settings) return;
        reset(settings);
      },
    });

  const onSubmit = async (data: WhatsappConfig) => {
    await saveSettings(data);
  };

  const currentQrCode = state === "open" ? null : qrCode;
  const isQrModalOpen =
    isQrDialogOpen && Boolean(currentQrCode) && state !== "open";
  const canShowQr = useMemo(() => Boolean(currentQrCode), [currentQrCode]);

  return (
    <div className="flex flex-col gap-6">
      {/* Connection Card */}
      <Card className="border-border/70 shadow-sm">
        <CardHeader className="space-y-1">
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            Conexão do WhatsApp
          </CardTitle>
          <CardDescription>
            Gere um QR Code e escaneie no WhatsApp para ativar os disparos.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="rounded-2xl border border-border/70 bg-muted/15 p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium">Status da conexão</p>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  A leitura do QR é detectada automaticamente.
                </p>
              </div>

              <Badge
                variant={getConnectionVariant(state)}
                className="w-fit gap-1.5 capitalize"
              >
                {isConnected ? (
                  <Wifi className="h-3 w-3" />
                ) : (
                  <WifiOff className="h-3 w-3" />
                )}
                {getConnectionLabel(state)}
              </Badge>
            </div>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Button
                type="button"
                onClick={() => refreshQrCode()}
                disabled={isRefreshingQr || isConnected}
                loading={isRefreshingQr}
                loadingTitle="Gerando..."
                className="w-full sm:w-auto"
              >
                <QrCode className="mr-2 h-4 w-4" />
                Gerar novo QR Code
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => refetch()}
                disabled={isRefreshingQr}
                loading={isLoading || isFetching}
                loadingTitle="Atualizando..."
                className="w-full sm:w-auto"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Atualizar agora
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Automations Card */}
      <Card className="border-border/70 shadow-sm">
        <CardHeader className="space-y-1">
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            Automações de mensagens
          </CardTitle>
          <CardDescription>
            Ative os disparos automáticos para orçamento, cancelamento e
            confirmação de agendamento.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="rounded-2xl border border-border/70 bg-muted/15 p-4 sm:p-5">
              <div className="flex items-center gap-2 pb-4 mb-4 border-b border-border/50">
                <Settings2 className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">
                  Orçamentos
                </span>
              </div>
              <div className="space-y-4">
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
              </div>
            </div>

            <div className="rounded-2xl border border-border/70 bg-muted/15 p-4 sm:p-5">
              <div className="flex items-center gap-2 pb-4 mb-4 border-b border-border/50">
                <Settings2 className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">
                  Agendamentos
                </span>
              </div>
              <div className="space-y-4">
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
                  description="Dispara uma mensagem apenas quando o agendamento for editado (ex.: data/horário)."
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
                  description="Dispara uma mensagem ao concluir com o link para avaliar o serviço."
                />
              </div>
            </div>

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

      {canShowQr && (
        <QrCodePanel
          open={isQrModalOpen}
          onOpenChange={setIsQrDialogOpen}
          qrCode={currentQrCode}
        />
      )}
    </div>
  );
}
