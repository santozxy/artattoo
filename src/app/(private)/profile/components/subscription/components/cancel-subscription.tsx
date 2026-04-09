"use client";
import { SecurityDialog } from "@/components/security-dialog/security-dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cancelSubscription } from "@/domains/stripe/actions";
import { Subscription } from "@/domains/user/types";
import { AlertCircle, X } from "lucide-react";

interface CancelSubscriptionProps {
  subscription: Subscription;
}

export function CancelSubscription({ subscription }: CancelSubscriptionProps) {
  return (
    <Card className="border-destructive/20 bg-destructive/5">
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
  );
}
