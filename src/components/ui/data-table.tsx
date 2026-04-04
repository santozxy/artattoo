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
import { LoadMoreMobile } from "../pagination/load-more-mobile";

type Primitive = string | number | boolean | bigint | symbol | null | undefined;
type AnyFunction = (...args: unknown[]) => unknown;
type NonNestedValue =
  | Primitive
  | Date
  | RegExp
  | AnyFunction
  | readonly unknown[]
  | Map<unknown, unknown>
  | Set<unknown>
  | WeakMap<object, unknown>
  | WeakSet<object>;
type StringKeyOf<T> = Extract<keyof T, string>;

export type NestedKeyOf<T> = T extends object
  ? {
      [K in StringKeyOf<T>]: NonNullable<T[K]> extends NonNestedValue
        ? K
        : K | `${K}.${NestedKeyOf<NonNullable<T[K]>>}`;
    }[StringKeyOf<T>]
  : never;

export type PathValue<T, P extends string> = P extends `${infer Head}.${infer Tail}`
  ? Head extends keyof T
    ? PathValue<NonNullable<T[Head]>, Tail>
    : never
  : P extends keyof T
    ? T[P]
    : never;

function getValueByColumnKey<T, K extends NestedKeyOf<T>>(
  row: T,
  key: K,
): PathValue<T, K> {
  const path = key.split(".");

  const value = path.reduce<unknown>((currentValue, pathPart) => {
    if (
      currentValue !== null &&
      typeof currentValue === "object" &&
      pathPart in currentValue
    ) {
      return (currentValue as Record<string, unknown>)[pathPart];
    }

    return undefined;
  }, row as unknown);

  return value as PathValue<T, K>;
}

export interface ColumnDef<T, K extends NestedKeyOf<T> = NestedKeyOf<T>> {
  key: K;
  header: string;
  render?: (value: PathValue<T, K>, row: T) => ReactNode;
  className?: HTMLTableCellElement["className"];
  /** Se true, esta coluna será destacada como título no card mobile */
  primary?: boolean;
  /** Se true, esta coluna será exibida como status no canto superior direito */
  isStatus?: boolean;
  /** Se true, esta coluna não será exibida no modo mobile */
  hideOnMobile?: boolean;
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

  const primaryColumn = columns.find((col) => col.primary) || columns[0];
  const statusColumn = columns.find((col) => col.isStatus);
  const secondaryColumns = columns.filter(
    (col) => col !== primaryColumn && !col.isStatus && !col.hideOnMobile,
  );

  return (
    <>
      {/* Desktop Table View */}
      <div
        className={cn(
          "hidden lg:block rounded-md border border-border",
          className,
        )}
      >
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
                      const value = getValueByColumnKey(row, col.key);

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
                      <TableCell
                        className={cn("text-center", actionsClassName)}
                      >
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

      {/* Mobile/Tablet Card List View */}
      <div className={cn("lg:hidden", className)}>
        {/* Loading State */}
        {loading && (
          <div className="space-y-3">
            {Array.from({ length: loadingRows }).map((_, idx) => (
              <div
                key={`mobile-skeleton-${idx}`}
                className="rounded-lg border border-border bg-card p-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <Skeleton className="h-5 w-[65%] rounded" />
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </div>

                  <div className="flex flex-wrap items-start gap-4">
                    <div className="flex flex-col gap-1">
                      <Skeleton className="h-3 w-20 rounded" />
                      <Skeleton className="h-4 w-28 rounded" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <Skeleton className="h-3 w-16 rounded" />
                      <Skeleton className="h-4 w-24 rounded" />
                    </div>
                  </div>

                  {hasActions && (
                    <div className="mt-3 flex justify-end gap-1 border-t border-border pt-3">
                      <Skeleton className="h-9 w-9 rounded-md" />
                      <Skeleton className="h-9 w-9 rounded-md" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && data.length === 0 && (
          <div className="flex h-32 items-center justify-center rounded-lg border border-border bg-card">
            <p className="text-sm text-muted-foreground">{emptyMessage}</p>
          </div>
        )}

        {/* Data List */}
        {!loading && data.length > 0 && (
          <div className="space-y-3">
            {data.map((row, rowIdx) => {
              const key = getRowKey ? getRowKey(row, rowIdx) : rowIdx;
              const primaryValue = getValueByColumnKey(row, primaryColumn.key);
              const statusValue = statusColumn
                ? getValueByColumnKey(row, statusColumn.key)
                : null;

              return (
                <div
                  key={key}
                  className="rounded-lg border border-border bg-card p-4 transition-colors active:bg-muted/50"
                >
                  {/* Header: Title + Status */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="font-medium text-foreground truncate flex-1 min-w-0">
                      {primaryColumn.render
                        ? primaryColumn.render(primaryValue, row)
                        : String(primaryValue ?? "")}
                    </div>

                    {statusColumn && statusValue !== null && (
                      <div className="shrink-0">
                        {statusColumn.render
                          ? statusColumn.render(statusValue, row)
                          : String(statusValue ?? "")}
                      </div>
                    )}
                  </div>

                  {/* Middle: Secondary Fields */}
                  {secondaryColumns.length > 0 && (
                    <div className="flex flex-wrap items-start gap-4 mt-3">
                      {secondaryColumns.map((col) => {
                        const value = getValueByColumnKey(row, col.key);
                        const renderedValue = col.render
                          ? col.render(value, row)
                          : String(value ?? "");

                        if (!renderedValue && renderedValue !== 0) return null;

                        return (
                          <div
                            key={String(col.key)}
                            className="flex flex-col gap-1 text-sm"
                          >
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium shrink-0">
                              {col.header}:
                            </span>
                            <span className="text-foreground truncate">
                              {renderedValue}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Footer: Actions */}
                  {hasActions && (
                    <div className="mt-3 pt-3 border-t border-border flex justify-end gap-1">
                      {actions(row)}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Infinite Scroll for Mobile */}
            {infiniteScroll && onLoadMore && (
              <LoadMoreMobile
                hasNextPage={hasNextPage}
                isFetchingNextPage={isFetchingNextPage}
                fetchNextPage={onLoadMore}
              />
            )}
          </div>
        )}
      </div>
    </>
  );
}
