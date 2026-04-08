"use client";

import { SecurityDialog } from "@/components/security-dialog/security-dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cancelSubscription, StripeInvoice } from "@/domains/stripe/actions";
import { User } from "@/domains/user/types";
import { formatCurrency } from "@/utils/text";
import { format, fromUnixTime } from "date-fns";
import {
  AlertCircle,
  Calendar,
  CreditCard,
  Receipt,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import { InvoicesTable } from "./invoices-table";

interface DetailsSignatureProps {
  user: User;
  invoices: StripeInvoice[];
}

export function SubscriptionManagement({ user, invoices }: DetailsSignatureProps) {
  const { subscription } = user;

  const nextCharge =
    typeof subscription?.nextCharge === "number"
      ? fromUnixTime(subscription.nextCharge)
      : subscription?.nextCharge;
  const startDate =
    typeof subscription?.start === "number"
      ? fromUnixTime(subscription.start)
      : subscription?.start;

  const isTrial = subscription?.isTrial;
  const isActive = subscription?.status === "active";
  const isPaid = subscription?.isSubscribed && !isTrial;

  return (
    <div className="flex flex-col gap-6">
      {/* Header do plano atual */}
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent">
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Sparkles className="h-5 w-5 text-primary" />
                  {subscription?.plan || "Plano"}
                </CardTitle>
                <CardDescription>
                  {isTrial
                    ? "Você está no período de teste gratuito"
                    : isActive
                      ? "Sua assinatura está ativa"
                      : "Sua assinatura foi cancelada"}
                </CardDescription>
              </div>
              <Badge
                className={
                  isActive
                    ? "bg-success text-success-foreground hover:bg-success/80"
                    : "bg-destructive text-destructive-foreground"
                }
              >
                {isActive ? "Ativo" : "Cancelado"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-1">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Valor mensal
                </p>
                <p className="text-2xl font-bold">
                  {formatCurrency(subscription?.price || 0)}
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Ciclo
                </p>
                <p className="text-lg font-medium">Mensal</p>
              </div>

              {subscription?.start && (
                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Início
                  </p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">
                      {format(startDate, "dd/MM/yyyy")}
                    </span>
                  </div>
                </div>
              )}

              {!isTrial && subscription?.nextCharge && (
                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Próxima cobrança
                  </p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">
                      {format(nextCharge, "dd/MM/yyyy")}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </div>
      </Card>

      {/* Grid de ações */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Método de pagamento */}
        {isPaid && subscription?.id && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <CreditCard className="h-4 w-4 text-primary" />
                Método de Pagamento
              </CardTitle>
              <CardDescription className="text-sm">
                Atualize seu cartão de crédito
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" asChild>
                <Link
                  href={process.env.NEXT_PUBLIC_STRIPE_PORTAL_CLIENT!}
                  target="_blank"
                >
                  <CreditCard className="mr-2 h-4 w-4" />
                  Gerenciar pagamento
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Upgrade de plano (trial) */}
        {isTrial && (
          <Card className="border-primary/30 bg-primary/5">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles className="h-4 w-4 text-primary" />
                Faça Upgrade
              </CardTitle>
              <CardDescription className="text-sm">
                Assine para ter acesso completo
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4 border-primary/20 bg-primary/5">
                <AlertCircle className="h-4 w-4 text-primary" />
                <AlertTitle className="text-sm">Período de teste</AlertTitle>
                <AlertDescription className="text-xs">
                  Experimente todos os recursos gratuitamente por 15 dias.
                </AlertDescription>
              </Alert>
              <Button className="w-full" asChild>
                <Link href="/upgrade">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Ver planos
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Cancelar assinatura */}
        {subscription?.isSubscribed && !isTrial && (
          <Card className="border-destructive/20">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base text-destructive">
                <X className="h-4 w-4" />
                Cancelar Assinatura
              </CardTitle>
              <CardDescription className="text-sm">
                O cancelamento é imediato
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-xs">
                  Você perderá acesso a todos os recursos premium.
                </AlertDescription>
              </Alert>
              <SecurityDialog
                action={async () => cancelSubscription(subscription.id)}
                loadingTitle="Cancelando assinatura..."
                actionTitle="Cancelar"
                actionVariant="destructive"
                confirmationText="cancelar"
                messageAlert="O cancelamento será imediato e você perderá o acesso aos recursos do sistema."
                description="Tem certeza de que deseja cancelar sua assinatura?"
                trigger={
                  <Button variant="destructive" className="w-full">
                    <X className="mr-2 h-4 w-4" />
                    Cancelar assinatura
                  </Button>
                }
              />
            </CardContent>
          </Card>
        )}

        {/* Assinatura cancelada - reativar */}
        {subscription?.status === "canceled" && !isTrial && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Reativar Assinatura</CardTitle>
              <CardDescription className="text-sm">
                Volte a ter acesso aos recursos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link href="/upgrade">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Ver planos
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Histórico de faturas */}
      {invoices.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-primary" />
              Histórico de Faturas
            </CardTitle>
            <CardDescription>
              Visualize e baixe suas faturas anteriores
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0 sm:p-6 sm:pt-0">
            <InvoicesTable invoices={invoices} />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
