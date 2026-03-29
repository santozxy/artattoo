"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getAnnualGains } from "@/domains/dashboard/client";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { generateYears } from "@/utils/date";
import { formatCurrency } from "@/utils/text";
import { useQuery } from "@tanstack/react-query";
import { AreaChartIcon, BarChart2 } from "lucide-react";
import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import { Loading } from "./loading";

interface AnnualComparativeProps {
  userId: string;
  createdAt: Date;
}

export function AnnualComparative({
  userId,
  createdAt,
}: AnnualComparativeProps) {
  const currentYear = new Date().getFullYear();
  const difference = currentYear - createdAt.getFullYear();

  const [selectedYear, setSelectedYear] = useState(currentYear.toString());
  const [chartType, setChartType] = useState("area");

  const { data, isLoading } = useQuery({
    queryKey: queryKeys.dashboard.annualGains({ userId, selectedYear }),
    queryFn: () => getAnnualGains(userId, parseInt(selectedYear)),
  });

  const years = useMemo(() => {
    return generateYears(createdAt.getFullYear(), difference);
  }, [createdAt, difference]);

  // 🔢 Totais
  const totals = useMemo(() => {
    if (!data) return { revenue: 0, expenses: 0, profit: 0 };

    return data.reduce(
      (acc, item) => {
        acc.revenue += item.revenue;
        acc.expenses += item.expenses;
        acc.profit += item.profit;
        return acc;
      },
      { revenue: 0, expenses: 0, profit: 0 },
    );
  }, [data]);

  if (isLoading) {
    return <Loading />;
  }

  const hasData =
    totals.revenue > 0 || totals.expenses > 0 || totals.profit !== 0;

  return (
    <Card>
      <CardHeader className="flex max-sm:flex-col flex-row items-center justify-between max-sm:gap-6">
        <CardTitle className="space-x-1">
          <span>Comparativo anual</span>
          <span className="text-sm text-muted-foreground">
            (Lucro total: {formatCurrency(totals.profit)})
          </span>
        </CardTitle>

        <div className="flex items-center space-x-2">
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-24">
              <SelectValue placeholder="Ano" />
            </SelectTrigger>
            <SelectContent>
              {years.map((year) => (
                <SelectItem key={year} value={year}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Tabs value={chartType} onValueChange={setChartType}>
            <TabsList>
              <TabsTrigger value="area">
                <AreaChartIcon
                  className={`h-4 w-4 mr-2 ${
                    chartType === "area" ? "text-primary" : ""
                  }`}
                />
                Área
              </TabsTrigger>
              <TabsTrigger value="bar">
                <BarChart2
                  className={`h-4 w-4 mr-2 ${
                    chartType === "bar" ? "text-primary" : ""
                  }`}
                />
                Barras
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        {!hasData && (
          <div className="flex h-96 items-center justify-center text-muted-foreground">
            Nenhuma informação encontrada.
          </div>
        )}

        {hasData && (
          <ScrollArea className="h-full w-full">
            <div className="h-96">
              <ChartContainer
                config={{
                  revenue: { label: "Faturado" },
                  expenses: { label: "Gastos" },
                  profit: { label: "Lucro" },
                }}
                className="h-full w-full"
              >
                {chartType === "area" ? (
                  <AreaChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />

                    <XAxis dataKey="month" interval={0} />

                    <YAxis
                      tickFormatter={(value) => `R$ ${value}`}
                      type="number"
                    />

                    <ChartTooltip
                      content={<ChartTooltipContent indicator="line" />}
                    />

                    <ChartLegend content={<ChartLegendContent />} />

                    {/* Receita */}
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="var(--primary)"
                      fill="var(--primary)"
                      fillOpacity={0.25}
                      strokeWidth={2}
                    />

                    {/* Despesas */}
                    <Area
                      type="monotone"
                      dataKey="expenses"
                      stroke="var(--destructive)"
                      fill="var(--destructive)"
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />

                    <Area
                      type="monotone"
                      dataKey="profit"
                      stroke="var(--success)"
                      fill="var(--success)"
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                  </AreaChart>
                ) : (
                  <BarChart data={data} barCategoryGap="20%">
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />

                    <XAxis dataKey="month" interval={0} />

                    <YAxis
                      tickFormatter={(value) => `R$ ${value}`}
                      type="number"
                    />

                    <ChartTooltip content={<ChartTooltipContent />} />

                    <ChartLegend content={<ChartLegendContent />} />

                    <Bar
                      dataKey="revenue"
                      fill="var(--primary)"
                      radius={[6, 6, 0, 0]}
                    />

                    <Bar
                      dataKey="expenses"
                      fill="var(--destructive)"
                      radius={[6, 6, 0, 0]}
                    />

                    <Bar
                      dataKey="profit"
                      fill="var(--success)"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                )}
              </ChartContainer>

              <ScrollBar orientation="horizontal" />
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
