import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Subscription } from "@/domains/user/types";
import { formatCurrency } from "@/utils/text";
import { format, fromUnixTime } from "date-fns";
import { Calendar, Sparkles } from "lucide-react";

export default function CurrentPlan({
  subscription,
}: {
  subscription: Subscription;
}) {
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

  return (
    <Card className="bg-transparent">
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
            variant={isTrial ? "warning" : isActive ? "success" : "destructive"}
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
    </Card>
  );
}
