"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getResume } from "@/domains/reports/client";
import { Report, ReportIdentity } from "@/domains/reports/types";
import { useTypingEffect } from "@/hooks/use-typing";
import { useQuery } from "@tanstack/react-query";
import { FileArchive } from "lucide-react";
import Markdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { ErrorResume } from "./error";
import { InsufficientDataResume } from "./insufficient-data";
import { ResumeSkeleton } from "./loading";

interface ResumeProps {
  report: Report;
  identity: ReportIdentity;
}

export function Resume({ report, identity }: ResumeProps) {
  const hasSufficientData =
    report.movements.length >= 5 &&
    (report.kpis.revenue > 0 ||
      report.kpis.expenses > 0 ||
      report.kpis.appointmentsTotal >= 3);

  const { data: resume, isLoading } = useQuery({
    queryKey: [
      "reports",
      "resume",
      identity.studioName,
      report.filters.year,
      report.filters.month,
      report.kpis.revenue,
      report.kpis.expenses,
      report.kpis.profit,
    ],
    queryFn: () => getResume(report, identity),
    enabled: !!identity.studioName && hasSufficientData,
    staleTime: 300_000,
  });
  const typedResume = useTypingEffect(resume || "", 10);

  if (!hasSufficientData) {
    return <InsufficientDataResume />;
  }

  if (isLoading) {
    return <ResumeSkeleton />;
  }

  if (!resume) {
    return <ErrorResume />;
  }

  return (
    <Card>
      <CardContent className="prose gap-2 flex flex-col">
        <Markdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw]}
          remarkRehypeOptions={{ allowDangerousHtml: true }}
          urlTransform={(url) => {
            return url;
          }}
          components={{
            table: ({ children }) => (
              <ScrollArea className="w-full">
                <Table>{children}</Table>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            ),
            thead: TableHeader,
            tbody: TableBody,
            tr: TableRow,
            th: TableCell,
            td: TableCell,
            tfoot: TableFooter,
            ul: ({ children }) => <ul className="list-disc">{children}</ul>,
            a: ({ children, ...props }) => (
              <div className="p-1 border border-border bg-primary rounded-md flex flex-row items-center gap-1 justify-center">
                <FileArchive className="h-4 w-4 text-white" />
                <a {...props} className="hover:text-opacity-70 text-white p-2">
                  {children}
                </a>
              </div>
            ),
          }}
        >
          {typedResume}
        </Markdown>
      </CardContent>
    </Card>
  );
}
