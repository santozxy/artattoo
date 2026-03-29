import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  MetricType,
  PeriodType,
  formatMetricValue,
  formatPercentage,
  getMetricImpact,
  metricLabels,
  titleIconBgClassByMetric,
  titleIconByMetric,
  titleIconClassByMetric,
} from "./helpers";

interface CardMetricProps {
  metric: MetricType;
  current: number;
  previous: number;
  change: number;
  period: PeriodType;
}

export function CardMetric({
  metric,
  current,
  previous,
  change,
  period,
}: CardMetricProps) {
  const impact = getMetricImpact(metric, change);
  const TrendIcon = impact.icon;
  const title = metricLabels[metric];
  const value = formatMetricValue(metric, current);
  const previousValue = formatMetricValue(metric, previous);
  const percentageChange = formatPercentage(change);
  const periodLabel = period === "month" ? "Mês" : "Ano";

  const TitleIcon = titleIconByMetric[metric];
  const titleIconClassName = titleIconClassByMetric[metric];
  const titleIconBgClassName = titleIconBgClassByMetric[metric];

  return (
    <Card className="gap-4 max-sm:py-4">
      <CardContent className="max-sm:px-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div
              className={`flex items-center justify-center rounded-md p-1.5 ${titleIconBgClassName}`}
            >
              <TitleIcon
                className={`size-4 text-muted-foreground ${titleIconClassName || ""}`}
              />
            </div>
            <p className="text-muted-foreground">{title}</p>
          </div>

          <Badge variant={impact.variant} className="gap-1">
            <TrendIcon className="size-3" />
            {percentageChange}
          </Badge>
        </div>

        <p className="text-xl  font-semibold">{value}</p>
        <p className="mt-2 text-xs text-muted-foreground">
          {periodLabel} anterior: {previousValue}
        </p>
      </CardContent>
    </Card>
  );
}
