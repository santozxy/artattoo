import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle } from "lucide-react";
import { PeriodType, periodDescriptions } from "./metrics/helpers";

interface ErrorOverviewProps {
  period: PeriodType;
  isPro: boolean;
  onPeriodChange: (period: PeriodType) => void;
}

export function ErrorOverview({
  period,
  isPro,
  onPeriodChange,
}: ErrorOverviewProps) {
  return (
    <Tabs
      value={period}
      className="gap-4"
      onValueChange={(value) => onPeriodChange(value as PeriodType)}
    >
      <TabsList>
        <TabsTrigger value="month">Mês</TabsTrigger>
        {isPro && <TabsTrigger value="year">Ano</TabsTrigger>}
        {!isPro && (
          <TabsTrigger value="year" disabled>
            Ano (Pro)
          </TabsTrigger>
        )}
      </TabsList>

      <TabsContent value="month" className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {periodDescriptions.month}
        </p>
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Não foi possível carregar a visão geral</AlertTitle>
          <AlertDescription>
            Ocorreu um erro ao buscar os dados do comparativo mensal.
          </AlertDescription>
        </Alert>
      </TabsContent>

      <TabsContent value="year" className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {periodDescriptions.year}
        </p>
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Não foi possível carregar a visão geral</AlertTitle>
          <AlertDescription>
            Ocorreu um erro ao buscar os dados do comparativo anual.
          </AlertDescription>
        </Alert>
      </TabsContent>
    </Tabs>
  );
}
