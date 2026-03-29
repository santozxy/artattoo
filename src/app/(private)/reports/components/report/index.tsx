"use client";

import { AIBadge } from "@/components/ui/ai-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UnlockProMonthlyEvolution } from "@/components/unlock-pro/monthly-evolution";
import { UnlockProResume } from "@/components/unlock-pro/resume";
import {
  exportReportToExcel,
  exportReportToPdf,
  getReportData,
} from "@/domains/reports/client";
import { ReportFilters, ReportIdentity } from "@/domains/reports/types";
import { useQuery } from "@tanstack/react-query";
import { Download, FileSpreadsheet } from "lucide-react";
import { useMemo, useState } from "react";
import { MonthlyEvolution } from "../monthly-evolution";
import { OverviewReports } from "../overview";
import { RecentMovements } from "../recent-movements";
import { Resume } from "../resume";
import { ErrorReportsModule } from "./error";
import { buildYearOptions, monthOptions } from "./helpers";
import { LoadingReportsModule } from "./loading";

interface ReportsModuleProps {
  userId: string;
  ownerName: string;
  studioName: string;
  createdAt: Date;
  isPro: boolean;
}

export function ReportsModule({
  userId,
  ownerName,
  studioName,
  createdAt,
  isPro,
}: ReportsModuleProps) {
  const initialYear = createdAt.getFullYear();
  const years = useMemo(() => buildYearOptions(initialYear), [initialYear]);

  const [filters, setFilters] = useState<ReportFilters>({
    year: years[0] ?? new Date().getFullYear(),
    month: "all",
  });

  const {
    data: report,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["reports", userId, filters.year, filters.month],
    queryFn: () => getReportData(userId, filters),
  });

  const identity: ReportIdentity = {
    ownerName,
    studioName,
  };

  if (isLoading) {
    return <LoadingReportsModule />;
  }

  if (isError || !report) {
    return <ErrorReportsModule />;
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Relatórios de desempenho</CardTitle>
          <p className="text-sm text-muted-foreground">
            Gere análises por período e exporte em PDF ou Excel.
          </p>
        </CardHeader>

        <CardContent className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-3 sm:flex-row">
            <Select
              value={String(filters.year)}
              onValueChange={(value) =>
                setFilters((prev) => ({
                  ...prev,
                  year: Number(value),
                }))
              }
            >
              <SelectTrigger className="w-full sm:w-36">
                <SelectValue placeholder="Ano" />
              </SelectTrigger>
              <SelectContent>
                {years.map((year) => (
                  <SelectItem key={year} value={String(year)}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={String(filters.month)}
              onValueChange={(value) =>
                setFilters((prev) => ({
                  ...prev,
                  month: value === "all" ? "all" : Number(value),
                }))
              }
            >
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Período" />
              </SelectTrigger>
              <SelectContent>
                {monthOptions.map((month) => (
                  <SelectItem key={month.value} value={month.value}>
                    {month.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => exportReportToPdf(report, identity)}
            >
              <Download className="h-4 w-4" />
              Exportar PDF
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => exportReportToExcel(report, identity)}
            >
              <FileSpreadsheet className="h-4 w-4" />
              Exportar Excel
            </Button>
          </div>
        </CardContent>
      </Card>

      <OverviewReports report={report} />

      {isPro ? (
        <>
          <MonthlyEvolution report={report} />
          <RecentMovements report={report} />
        </>
      ) : (
        <>
          <RecentMovements report={report} />
          <UnlockProMonthlyEvolution />
        </>
      )}

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold">Resumo Inteligente</h2>
          <AIBadge label="Artattoo IA" />
        </div>

        {isPro ? (
          <Resume report={report} identity={identity} />
        ) : (
          <UnlockProResume />
        )}
      </div>
    </div>
  );
}
