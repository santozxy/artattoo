import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StripeInvoice } from "@/domains/stripe/types";
import { Subscription } from "@/domains/user/types";
import { AlertCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { CancelSubscription } from "./components/cancel-subscription";
import CurrentPlan from "./components/current-plan";
import { InvoicesTable } from "./components/invoice-history";
import { PaymentMethod } from "./components/payment-method";

interface DetailsSignatureProps {
  subscription: Subscription;
  invoices: StripeInvoice[];
}

export function SubscriptionManagement({
  subscription,
  invoices,
}: DetailsSignatureProps) {
  const isTrial = subscription?.isTrial;
  const isPaid = subscription?.isSubscribed && !isTrial;

  return (
    <Card className="border-primary/20 bg-linear-to-br from-primary/5 via-background to-background">
      <CardHeader>
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold tracking-tight">
            Gerenciamento de Assinatura
          </h2>
          <p className="text-sm text-muted-foreground">
            Visualize os detalhes da sua assinatura e gerencie suas faturas.
          </p>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-6">
          <CurrentPlan subscription={subscription} />
          <div className="grid gap-6 md:grid-cols-2">
            {isPaid && subscription?.id && <PaymentMethod />}
            {isTrial && (
              <Card className="border-primary/30 bg-transparent">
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
                    <AlertTitle className="text-sm">
                      Período de teste
                    </AlertTitle>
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
            {subscription?.isSubscribed && !isTrial && (
              <CancelSubscription subscription={subscription} />
            )}
            {subscription?.status === "canceled" && !isTrial && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">
                    Reativar Assinatura
                  </CardTitle>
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
          <InvoicesTable invoices={invoices} />
        </div>
      </CardContent>
    </Card>
  );
}
