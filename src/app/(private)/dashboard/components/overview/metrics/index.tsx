import { OverviewSection } from "@/domains/dashboard/types";
import { CardMetric } from "./card";
import { MetricType, PeriodType } from "./helpers";

interface MetricsProps {
  section: OverviewSection;
  period: PeriodType;
}

const metricsOrder: MetricType[] = ["gains", "budgets", "clients", "expenses"];

export function Metrics({ section, period }: MetricsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metricsOrder.map((metric) => {
        const item = section[metric];

        return (
          <CardMetric
            key={metric}
            metric={metric}
            current={item.current}
            previous={item.previous}
            change={item.change}
            period={period}
          />
        );
      })}
    </div>
  );
}
