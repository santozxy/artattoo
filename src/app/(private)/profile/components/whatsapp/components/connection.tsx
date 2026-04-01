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
import { queryKeys } from "@/lib/tanstack-query/keys";
import { useQuery } from "@tanstack/react-query";
import { QrCode, RefreshCw, Smartphone } from "lucide-react";
import { useMemo, useState } from "react";
import { getConnectionLabel, getConnectionVariant } from "./helpers";
import { QrCodePanel } from "./qr-code";

interface ConnectionProps {
  instance: string;
  settings: WhatsappAutomationSettings;
}

export function Connection({ instance, settings }: ConnectionProps) {
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [isQrDialogOpen, setIsQrDialogOpen] = useState(false);

  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: queryKeys.whatsapp.status({ instance }),
    queryFn: () => getWhatsappAutomationStatus(instance, settings),
    refetchInterval: (query) => {
      const currentState = query.state.data?.state;
      if (!currentState || currentState === "open") {
        return false;
      }
      return 3000;
    },
  });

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

  const state = data?.state || "close";
  const currentQrCode = state === "open" ? null : qrCode;
  const isQrModalOpen =
    isQrDialogOpen && Boolean(currentQrCode) && state !== "open";

  const canShowQr = useMemo(() => Boolean(currentQrCode), [currentQrCode]);

  return (
    <div className="flex flex-col gap-6">
      <Card className="w-full border-border/70 shadow-sm">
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
                className="w-fit capitalize"
              >
                {getConnectionLabel(state)}
              </Badge>
            </div>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Button
                type="button"
                onClick={() => refreshQrCode()}
                disabled={isRefreshingQr || state === "open"}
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
      {canShowQr ? (
        <QrCodePanel
          open={isQrModalOpen}
          onOpenChange={setIsQrDialogOpen}
          qrCode={currentQrCode}
        />
      ) : null}
    </div>
  );
}
