"use client";

import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/shadcn/utils";
import type { ReactNode } from "react";
import { LoadMore } from "../pagination/load-more";

export interface ColumnDef<T, K extends keyof T = keyof T> {
  key: K;
  header: string;
  render?: (value: T[K], row: T) => ReactNode;
  className?: HTMLTableCellElement["className"];
}

export interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  actions?: (row: T) => ReactNode;
  actionsHeader?: string;
  actionsClassName?: string;
  loading?: boolean;
  loadingRows?: number;
  getRowKey?: (row: T, index: number) => string | number;
  emptyMessage?: string;
  className?: string;
  infiniteScroll?: boolean;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  onLoadMore?: () => void;
}

export function DataTable<T>({
  data,
  columns,
  actions,
  actionsHeader = "Ações",
  actionsClassName,
  loading = false,
  loadingRows = 10,
  getRowKey,
  emptyMessage = "Nenhum registro encontrado.",
  className,
  infiniteScroll = false,
  hasNextPage = false,
  isFetchingNextPage = false,
  onLoadMore,
}: DataTableProps<T>) {
  const hasActions = !!actions;
  const totalColumns = columns.length + (hasActions ? 1 : 0);

  return (
    <div className={cn("rounded-md border border-border", className)}>
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((col) => (
              <TableHead
                key={String(col.key)}
                className={cn("font-semibold", col.className)}
              >
                {col.header}
              </TableHead>
            ))}

            {hasActions && (
              <TableHead className={cn("text-center", actionsClassName)}>
                {actionsHeader}
              </TableHead>
            )}
          </TableRow>
        </TableHeader>

        <TableBody>
          {loading &&
            Array.from({ length: loadingRows }).map((_, rowIdx) => (
              <TableRow key={`skeleton-${rowIdx}`}>
                {columns.map((col) => (
                  <TableCell key={String(col.key)} className={col.className}>
                    <Skeleton className="h-4 w-[60%] rounded" />
                  </TableCell>
                ))}

                {hasActions && (
                  <TableCell className={cn("text-center", actionsClassName)}>
                    <div className="flex items-center justify-center gap-2">
                      <Skeleton className="h-8 w-8 rounded" />
                      <Skeleton className="h-8 w-8 rounded" />
                    </div>
                  </TableCell>
                )}
              </TableRow>
            ))}

          {!loading && data.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={totalColumns}
                className="h-24 text-center text-muted-foreground"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          )}

          {!loading &&
            data.map((row, rowIdx) => {
              const key = getRowKey ? getRowKey(row, rowIdx) : rowIdx;

              return (
                <TableRow key={key}>
                  {columns.map((col) => {
                    const value = row[col.key];

                    return (
                      <TableCell
                        key={String(col.key)}
                        className={col.className}
                      >
                        {col.render
                          ? col.render(value, row)
                          : String(value ?? "")}
                      </TableCell>
                    );
                  })}

                  {hasActions && (
                    <TableCell className={cn("text-center", actionsClassName)}>
                      <div className="flex items-center justify-center gap-2">
                        {actions(row)}
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              );
            })}

          {infiniteScroll && onLoadMore && (
            <LoadMore
              hasNextPage={hasNextPage}
              isFetchingNextPage={isFetchingNextPage}
              fetchNextPage={onLoadMore}
              colSpan={totalColumns}
            />
          )}
        </TableBody>
      </Table>
    </div>
  );
}
