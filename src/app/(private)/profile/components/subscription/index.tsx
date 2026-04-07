"use client";
import { SecurityDialog } from "@/components/security-dialog/security-dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cancelSubscription } from "@/domains/stripe/actions";
import { User } from "@/domains/user/types";
import { formatCurrency } from "@/utils/text";
import { format, fromUnixTime } from "date-fns";
import { AlertCircle, Calendar, CreditCard, X } from "lucide-react";
import Link from "next/link";

interface DetailsSignatureProps {
  user: User;
}

export function SubscriptionManagement({ user }: DetailsSignatureProps) {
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
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Detalhes da Assinatura</CardTitle>
              <CardDescription>Informações sobre seu plano</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">
                Plano
              </h3>
              <p className="text-base font-medium">{subscription?.plan}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">
                Status
              </h3>
              <Badge
                className={
                  subscription?.status === "active"
                    ? "text-gray-100 bg-success"
                    : "bg-destructive text-gray-100"
                }
              >
                {subscription?.status === "active" ? "Ativo" : "Cancelado"}
              </Badge>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">
                Valor
              </h3>
              <p className="text-base">
                {formatCurrency(subscription?.price || 0)}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">
                Ciclo da assinatura
              </h3>
              <p className="text-base">Mensal</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            {subscription?.start && (
              <div className="flex items-start space-x-4">
                <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="font-medium">Início da assinatura</p>
                  <p className="text-sm text-muted-foreground">
                    {format(startDate, "dd/MM/yyyy") || "Não informado"}
                  </p>
                </div>
              </div>
            )}
            {(isTrial === false || subscription.status === "canceled") && (
              <div className="flex items-start space-x-4">
                <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="font-medium">Próxima cobrança</p>
                  <p className="text-sm text-muted-foreground">
                    {format(nextCharge, "dd/MM/yyyy") || "Não informado"}
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      {subscription?.id && !isTrial && subscription.isSubscribed && (
        <Card>
          <CardHeader>
            <CardTitle>Método de Pagamento</CardTitle>
            <CardDescription>Gerencie seu cartão de crédito</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-start space-x-4">
              <CreditCard className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="font-medium">Informações do cartão</p>
                <p className="text-sm text-muted-foreground">
                  Atualize seu método de pagamento
                </p>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Link
              href={process.env.NEXT_PUBLIC_STRIPE_PORTAL_CLIENT!}
              className="w-full flex items-center justify-center rounded gap-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground p-2 text-center"
            >
              <CreditCard className="w-4 h-4" />
              <span>Atualizar método de pagamento</span>
            </Link>
          </CardFooter>
        </Card>
      )}
      {subscription?.isSubscribed && (
        <Card>
          <CardHeader>
            <CardTitle>Cancelar Assinatura</CardTitle>
            <CardDescription>Cancele sua assinatura atual</CardDescription>
          </CardHeader>
          <CardContent>
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Atenção</AlertTitle>
              <AlertDescription>
                O cancelamento será imediato e você perderá o acesso aos
                recursos do sistema.
              </AlertDescription>
            </Alert>
          </CardContent>
          <CardFooter>
            <SecurityDialog
              action={async () => cancelSubscription(subscription.id)}
              loadingTitle="Cancelando assinatura..."
              actionTitle="Cancelar"
              actionVariant="destructive"
              confirmationText="cancelar"
              messageAlert="O cancelamento será imediato e você perderá o acesso aos recursos do sistema. Se quiser continuar aproveitando os benefícios, pode manter sua assinatura ativa."
              description="Tem certeza de que deseja cancelar sua assinatura?"
              trigger={
                <Button
                  variant="destructive"
                  className="w-full flex items-center justify-center gap-2"
                >
                  <X className="w-4 h-4 border border-destructive-foreground rounded-full" />
                  <span>Cancelar assinatura</span>
                </Button>
              }
            />
          </CardFooter>
        </Card>
      )}
      {subscription?.status === "canceled" && !isTrial && (
        <Card>
          <CardHeader>
            <CardTitle>Assinatura cancelada</CardTitle>
            <CardDescription>Sua assinatura foi cancelada.</CardDescription>
          </CardHeader>
        </Card>
      )}
      {isTrial && (
        <Card>
          <CardHeader>
            <CardTitle>Upgrade de plano</CardTitle>
            <CardDescription>
              Atualize seu plano para ter acesso a mais recursos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Experimente grátis</AlertTitle>
              <AlertDescription>
                Experimente nosso plano premium gratuitamente por 15 dias.
              </AlertDescription>
            </Alert>
          </CardContent>
          <CardFooter>
            <Link
              href={"/upgrade"}
              className="w-full flex items-center justify-center rounded gap-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground p-2 text-center"
            >
              <span>Upgrade de plano</span>
            </Link>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
