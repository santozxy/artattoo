"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getResume } from "@/domains/reports/client";
import { Report, ReportIdentity } from "@/domains/reports/types";
import { useTypingEffect } from "@/hooks/use-typing";
import { hasSufficientReportData } from "@/utils/reports";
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
  const hasSufficientData = hasSufficientReportData(report);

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
      <CardContent>
        <Markdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw]}
          remarkRehypeOptions={{ allowDangerousHtml: true }}
          urlTransform={(url) => {
            return url;
          }}
          components={{
            table: ({ children }) => (
              <ScrollArea className="w-full rounded-md border border-border/80">
                <Table className="min-w-160">{children}</Table>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            ),
            thead: TableHeader,
            tbody: TableBody,
            tr: TableRow,
            th: TableHead,
            td: TableCell,
            tfoot: TableFooter,
            h1: ({ children }) => (
              <h1 className="mb-2 text-2xl font-bold tracking-tight">
                {children}
              </h1>
            ),
            h2: ({ children }) => (
              <h2 className="mt-4 mb-1 text-xl font-semibold tracking-tight">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="mt-3 mb-1 text-base font-semibold">{children}</h3>
            ),
            p: ({ children }) => (
              <p className="leading-relaxed text-foreground/95">{children}</p>
            ),
            hr: () => <hr className="my-4 border-border/70" />,
            blockquote: ({ children }) => (
              <blockquote className="rounded-md border-l-4 border-primary/50 bg-primary/5 px-3 py-2 text-sm text-foreground/90">
                {children}
              </blockquote>
            ),
            ul: ({ children }) => (
              <ul className="list-disc space-y-1 pl-5">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal space-y-1 pl-5">{children}</ol>
            ),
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
