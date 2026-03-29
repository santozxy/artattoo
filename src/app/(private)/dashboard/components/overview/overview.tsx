"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getDashboardOverview } from "@/domains/dashboard/client";
import { useQuery } from "@tanstack/react-query";
import { ErrorOverview } from "./error";
import { LoadingOverview } from "./loading";
import { Metrics } from "./metrics/metrics";

interface OverviewProps {
  userId: string;
}

export function Overview({ userId }: OverviewProps) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboard-overview", userId],
    queryFn: () => getDashboardOverview(userId),
  });

  if (isLoading) {
    return <LoadingOverview />;
  }

  if (isError || !data) {
    return <ErrorOverview />;
  }

  return (
    <Tabs defaultValue="month" className="gap-4">
      <TabsList>
        <TabsTrigger value="month">Mês</TabsTrigger>
        <TabsTrigger value="year">Ano</TabsTrigger>
      </TabsList>
      <TabsContent value="month" className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Comparativo do mês atual com o mês anterior.
        </p>
        <Metrics section={data.month} period="month" />
      </TabsContent>

      <TabsContent value="year" className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Comparativo do ano atual com o ano anterior.
        </p>
        <Metrics section={data.year} period="year" />
      </TabsContent>
    </Tabs>
  );
}
