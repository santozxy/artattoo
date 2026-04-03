import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getStudioUsageStatus } from "@/domains/limits/server";
import { User } from "@/domains/user/types";

interface LimitsProps {
  user: User;
}

function getUsagePercentage(used: number, limit: number, isUnlimited: boolean) {
  if (isUnlimited || limit <= 0) return 0;
  return Math.min(100, Math.round((used / limit) * 100));
}

function formatLimit(limit: number, isUnlimited: boolean) {
  return isUnlimited ? "Ilimitado" : `${limit}/mês`;
}

export async function Limits({ user }: LimitsProps) {
  const usage = await getStudioUsageStatus(user.studio.id);

  if (!usage) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Limites mensais</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Não foi possível carregar os limites neste momento.
          </p>
        </CardContent>
      </Card>
    );
  }

  const resources = [
    { key: "budgets", label: "Orçamentos", value: usage.budgets },
    { key: "appointments", label: "Agendamentos", value: usage.appointments },
    { key: "clients", label: "Clientes", value: usage.clients },
  ] as const;

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Limites mensais do plano</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {resources.map((resource) => {
            const percentage = getUsagePercentage(
              resource.value.used,
              resource.value.limit,
              resource.value.isUnlimited,
            );
            const exceeded =
              !resource.value.isUnlimited &&
              resource.value.used >= resource.value.limit;

            return (
              <div key={resource.key} className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium">{resource.label}</p>
                  <p className="text-sm text-muted-foreground">
                    {resource.value.used} de{" "}
                    {formatLimit(resource.value.limit, resource.value.isUnlimited)}
                  </p>
                </div>
                {!resource.value.isUnlimited && <Progress value={percentage} />}
                <div className="flex justify-end">
                  <Badge variant={exceeded ? "destructive" : "secondary"}>
                    {resource.value.isUnlimited
                      ? "Sem limite"
                      : exceeded
                        ? "Limite atingido"
                        : "Disponível"}
                  </Badge>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recursos por assinatura</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Recurso</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Controle de despesas</TableCell>
                <TableCell>
                  <Badge variant={usage.expenses ? "default" : "secondary"}>
                    {usage.expenses ? "Ativo" : "Indisponível"}
                  </Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Integração WhatsApp</TableCell>
                <TableCell>
                  <Badge variant={usage.whatsapp ? "default" : "secondary"}>
                    {usage.whatsapp ? "Ativo" : "Indisponível"}
                  </Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>IA (preço e resumo)</TableCell>
                <TableCell>
                  <Badge variant={usage.ai ? "default" : "secondary"}>
                    {usage.ai ? "Ativo" : "Indisponível"}
                  </Badge>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
