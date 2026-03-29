import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle } from "lucide-react";
import { periodDescriptions } from "./metrics/helpers";

export function ErrorOverview() {
  return (
    <Tabs defaultValue="month" className="gap-4">
      <TabsList>
        <TabsTrigger value="month">Mês</TabsTrigger>
        <TabsTrigger value="year">Ano</TabsTrigger>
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
