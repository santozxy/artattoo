import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

export function ErrorMensalDistribution() {
  return (
    <Alert variant="destructive">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Não foi possível carregar a distribuição mensal</AlertTitle>
      <AlertDescription>
        Tente novamente em alguns instantes para visualizar o gráfico
        analítico de agendamentos.
      </AlertDescription>
    </Alert>
  );
}
