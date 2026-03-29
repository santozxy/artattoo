import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

export function ErrorRecentAppointments() {
  return (
    <Alert variant="destructive">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Não foi possível carregar os agendamentos recentes</AlertTitle>
      <AlertDescription>
        Tente novamente em alguns instantes para visualizar os últimos
        agendamentos.
      </AlertDescription>
    </Alert>
  );
}
