import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { getUsagePercentage } from "../helpers";
import { CircularProgress } from "./progress";

interface ResourceCardProps {
  icon: React.ElementType;
  label: string;
  used: number;
  limit: number;
  isUnlimited: boolean;
  accentColor: string;
}

export function ResourceCard({
  icon: Icon,
  label,
  used,
  limit,
  isUnlimited,
  accentColor,
}: ResourceCardProps) {
  const percentage = getUsagePercentage(used, limit, isUnlimited);
  const exceeded = !isUnlimited && used >= limit;

  return (
    <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 bg-transparent">
      <CardContent className="flex items-center gap-4 p-4">
        <div
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-xl",
            accentColor,
          )}
        >
          <Icon className="size-5 text-primary-foreground" />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <div className="mt-0.5 flex items-baseline gap-1.5">
            <span className="text-xl font-bold tracking-tight">{used}</span>
            <span className="text-sm text-muted-foreground">
              {isUnlimited ? "utilizados" : `de ${limit}`}
            </span>
          </div>
          {exceeded && (
            <p className="mt-0.5 text-xs font-medium text-destructive">
              Limite atingido
            </p>
          )}
        </div>

        <CircularProgress
          percentage={percentage}
          exceeded={exceeded}
          isUnlimited={isUnlimited}
        />
      </CardContent>
    </Card>
  );
}
