import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

export function ErrorReportsModule() {
  return (
    <Alert variant="destructive">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Não foi possível carregar os relatórios</AlertTitle>
      <AlertDescription>
        Ocorreu um erro ao montar os dados do relatório. Tente novamente em
        alguns instantes.
      </AlertDescription>
    </Alert>
  );
}
