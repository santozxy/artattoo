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
import { regenerateWhatsappQrCode } from "@/domains/evolution-api/actions";
import { getWhatsappAutomationStatus } from "@/domains/evolution-api/client";
import {
  WhatsappAutomationSettings,
  WhatsappAutomationStatus,
} from "@/domains/evolution-api/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryClient } from "@/lib/tanstack-query/client";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { useQuery } from "@tanstack/react-query";
import { QrCode, RefreshCw, Smartphone } from "lucide-react";
import { useMemo } from "react";
import { getConnectionLabel, getConnectionVariant } from "./helpers";
import { QrCodePanel } from "./qr-code";

interface ConnectionProps {
  instance: string;
  settings: WhatsappAutomationSettings;
}

export function Connection({ instance, settings }: ConnectionProps) {
  const { data, isLoading, isFetching, refetch } =
    useQuery<WhatsappAutomationStatus>({
      queryKey: queryKeys.whatsapp.status({ instance }),
      queryFn: () => getWhatsappAutomationStatus(instance, settings),
    });

  const { mutateAsync: refreshQrCode, isPending: isRefreshingQr } =
    useServerAction<void, WhatsappAutomationStatus>({
      mutationFn: async () => regenerateWhatsappQrCode(),
      onSuccess: (response) => {
        if (!response.data) return;
        queryClient.setQueryData(
          queryKeys.whatsapp.status({ instance }),
          response.data,
        );
      },
    });

  const state = data?.state || "close";
  const currentInstance = data?.instance || instance;
  const isLoadingStatus = isLoading || isFetching;
  const isBusy = isLoadingStatus || isRefreshingQr;
  const canShowQr = useMemo(
    () => Boolean(data?.qrCode && state !== "open"),
    [state, data?.qrCode],
  );

  return (
    <div className="flex flex-col gap-6">
      <Card className="w-full border-border/70 shadow-sm">
        <CardHeader className="space-y-1">
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            Conexao do WhatsApp
          </CardTitle>
          <CardDescription>
            Conecte sua instancia para enviar mensagens automaticas para os
            clientes.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-muted/20 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm text-muted-foreground">Instancia</p>
                <p className="font-medium">{currentInstance}</p>
              </div>

              <Badge
                variant={getConnectionVariant(state)}
                className="capitalize"
              >
                {getConnectionLabel(state)}
              </Badge>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => void refetch()}
                disabled={isBusy}
                loading={isLoadingStatus}
                loadingTitle="Atualizando..."
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Atualizar status
              </Button>

              <Button
                type="button"
                onClick={() => refreshQrCode()}
                disabled={isBusy || state === "open"}
                loading={isRefreshingQr}
                loadingTitle="Gerando..."
              >
                <QrCode className="mr-2 h-4 w-4" />
                Gerar QR Code
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <QrCodePanel
        visible={canShowQr}
        qrCode={data?.qrCode || null}
        pairingCode={data?.pairingCode || null}
      />
    </div>
  );
}
