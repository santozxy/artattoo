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
import {
  getWhatsappAutomationStatus,
  regenerateWhatsappQrCode,
} from "@/domains/evolution-api/actions";
import { WhatsappAutomationStatus } from "@/domains/evolution-api/types";
import { useServerAction } from "@/hooks/use-server-action";
import { QrCode, RefreshCw, Smartphone } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { QrCodePanel } from "./qr-code";
import { getConnectionVariant, getConnectionLabel } from "./helpers";

interface ConnectionProps {
  instance: string;
}

export function Connection({ instance }: ConnectionProps) {
  const [data, setData] = useState<WhatsappAutomationStatus | null>(null);

  const { mutateAsync: loadStatus, isPending: isLoadingStatus } =
    useServerAction<void, WhatsappAutomationStatus>({
      mutationFn: async () => getWhatsappAutomationStatus(),
      disableSuccessToast: true,
      onSuccess: (response) => {
        if (!response.data) return;
        setData(response.data);
      },
    });

  const { mutateAsync: refreshQrCode, isPending: isRefreshingQr } =
    useServerAction<void, WhatsappAutomationStatus>({
      mutationFn: async () => regenerateWhatsappQrCode(),
      onSuccess: (response) => {
        if (!response.data) return;
        setData(response.data);
      },
    });

  const state = data?.state || "close";
  const currentInstance = data?.instance || instance;
  const isBusy = isLoadingStatus || isRefreshingQr;
  const canShowQr = useMemo(
    () => Boolean(data?.qrCodeBase64 && state !== "open"),
    [state, data?.qrCodeBase64],
  );

  useEffect(() => {
    void loadStatus(undefined);
  }, [loadStatus]);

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
                onClick={() => void loadStatus(undefined)}
                disabled={isBusy}
                loading={isLoadingStatus}
                loadingTitle="Atualizando..."
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Atualizar status
              </Button>

              <Button
                type="button"
                onClick={() => void refreshQrCode(undefined)}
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
        qrCodeBase64={data?.qrCodeBase64 || null}
        pairingCode={data?.pairingCode || null}
      />
    </div>
  );
}
