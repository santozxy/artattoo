import { formatCurrency } from "@/utils/text";
import {
  FileText,
  Minus,
  TrendingDown,
  TrendingUp,
  Users,
  Wallet,
  WalletCards,
} from "lucide-react";

export type PeriodType = "month" | "year";

export type MetricType = "clients" | "budgets" | "gains" | "expenses";

export const metricLabels: Record<MetricType, string> = {
  clients: "Clientes",
  budgets: "Orçamentos",
  gains: "Ganhos",
  expenses: "Despesas",
};

export const periodDescriptions: Record<PeriodType, string> = {
  month: "Comparativo com o mês anterior",
  year: "Comparativo com o ano anterior",
};

export const getMetricImpact = (metric: MetricType, change: number) => {
  if (change === 0) {
    return {
      variant: "secondary" as const,
      icon: Minus,
    };
  }

  const positiveImpact = metric === "expenses" ? change < 0 : change > 0;

  return {
    variant: positiveImpact ? ("success" as const) : ("destructive" as const),
    icon: positiveImpact ? TrendingUp : TrendingDown,
  };
};

export const formatMetricValue = (metric: MetricType, value: number) => {
  if (metric === "gains" || metric === "expenses") {
    return formatCurrency(value);
  }

  return new Intl.NumberFormat("pt-BR").format(value);
};

export const formatPercentage = (change: number) => {
  const rounded = Number(change.toFixed(1));

  if (rounded > 0) {
    return `+${rounded}%`;
  }

  return `${rounded}%`;
};

export const titleIconByMetric = {
  gains: WalletCards,
  budgets: FileText,
  clients: Users,
  expenses: Wallet,
} as const;

export const titleIconClassByMetric = {
  gains: "text-success",
  budgets: "text-warning",
  clients: "text-primary",
  expenses: "text-destructive",
} as const;

export const titleIconBgClassByMetric = {
  gains: "bg-success/10",
  budgets: "bg-warning/10",
  clients: "bg-primary/10",
  expenses: "bg-destructive/10",
} as const;
