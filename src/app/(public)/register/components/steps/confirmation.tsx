import { CheckCircle2, AlertTriangle } from "lucide-react";

export function Confirmation() {
  return (
    <div className="flex flex-col gap-6">
      {/* Cabeçalho */}
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-1 h-6 w-6 text-success" />
        <div>
          <h2 className="text-lg font-semibold">Finalizar cadastro</h2>
          <p className="text-sm text-muted-foreground">
            Esta é a última etapa. Revise atentamente antes de concluir.
          </p>
        </div>
      </div>

      {/* Box de revisão */}
      <div className="rounded-lg border bg-muted/30 p-4">
        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <span>Dados pessoais preenchidos</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <span>Informações de contato válidas</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <span>Configurações confirmadas</span>
          </li>
        </ul>
      </div>

      {/* Aviso */}
      <div className="flex items-start gap-3 rounded-lg border  p-4 bg-muted/30  text-warning">
        <AlertTriangle className="mt-0.5 h-5 w-5" />
        <p className="text-sm">
          Após a confirmação, algumas informações podem não ser editáveis.
          Certifique-se de que tudo está correto.
        </p>
      </div>
    </div>
  );
}
