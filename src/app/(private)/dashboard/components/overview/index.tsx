"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getDashboardOverview } from "@/domains/dashboard/client";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ErrorOverview } from "./error";
import { LoadingOverview } from "./loading";
import { Metrics } from "./metrics";
import { PeriodType } from "./metrics/helpers";

interface OverviewProps {
  userId: string;
  isPro: boolean;
}

export function Overview({ userId, isPro }: OverviewProps) {
  const [type, setType] = useState<PeriodType>("month");
  const { data, isLoading, isError } = useQuery({
    queryKey: queryKeys.dashboard.overview({ userId, type }),
    queryFn: () => getDashboardOverview(userId, type),
  });

  if (isLoading) {
    return <LoadingOverview />;
  }

  if (isError || !data) {
    return <ErrorOverview period={type} isPro={isPro} onPeriodChange={setType} />;
  }

  return (
    <Tabs
      value={type}
      className="gap-4"
      onValueChange={(value) => setType(value as PeriodType)}
    >
      <TabsList>
        <TabsTrigger value="month">Mês</TabsTrigger>
        {isPro && <TabsTrigger value="year">Ano</TabsTrigger>}
        {!isPro && (
          <TabsTrigger value="year" disabled>
            Ano (Pro)
          </TabsTrigger>
        )}
      </TabsList>
      <TabsContent value="month" className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Comparativo do mês atual com o mês anterior.
        </p>
        <Metrics section={data} period="month" />
      </TabsContent>

      <TabsContent value="year" className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Comparativo do ano atual com o ano anterior.
        </p>
        <Metrics section={data} period="year" />
      </TabsContent>
    </Tabs>
  );
}
