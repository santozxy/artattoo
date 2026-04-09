import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getStudioUsageStatus } from "@/domains/limits/server";
import { FeatureItem } from "./components/feature";
import { ResourceCard } from "./components/resource";
import { getFeatures, getResources } from "./helpers";

interface LimitsProps {
  studioId: string;
}

export async function Limits({ studioId }: LimitsProps) {
  const usage = await getStudioUsageStatus(studioId);

  if (!usage) {
    return (
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold tracking-tight">
              Limites do Plano
            </h2>
            <p className="text-sm text-muted-foreground">
              Não foi possivel obter os limites do seu plano no momento, tente
              novamente mais tarde.
            </p>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center">
            <p className="text-sm text-muted-foreground">
              Não foi possivel obter os limites do seu plano no momento, tente
              novamente mais tarde.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }
  const resources = getResources(usage);
  const features = getFeatures(usage);

  return (
    <Card className="border-primary/20 bg-linear-to-br from-primary/5 via-background to-background">
      <CardHeader>
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold tracking-tight">Limites do Plano</h2>
          <CardDescription>
            Acompanhe o uso mensal dos recursos do seu estúdio.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => (
              <ResourceCard
                key={resource.key}
                icon={resource.icon}
                label={resource.label}
                used={resource.value.used}
                limit={resource.value.limit}
                isUnlimited={resource.value.isUnlimited}
                accentColor={resource.accentColor}
              />
            ))}
          </div>
          <Card className="bg-transparent">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                Recursos da Assinatura
              </CardTitle>
              <CardDescription className="text-sm">
                Funcionalidades disponíveis no seu plano atual.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {features.map((feature) => (
                  <FeatureItem
                    key={feature.key}
                    icon={feature.icon}
                    label={feature.label}
                    active={feature.active}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
}
