import { Skeleton } from "@/components/ui/skeleton";

export function LoadingOverview() {
  return (
    <div className="w-full space-y-4">
      <div className="inline-flex h-10 items-center gap-1 rounded-lg border bg-muted/50 p-1">
        <Skeleton className="h-8 w-12 rounded-md" />
        <Skeleton className="h-8 w-12 rounded-md" />
      </div>
      <Skeleton className="h-4 w-56" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Skeleton className="h-36 w-full rounded-xl" />
        <Skeleton className="h-36 w-full rounded-xl" />
        <Skeleton className="h-36 w-full rounded-xl" />
        <Skeleton className="h-36 w-full rounded-xl" />
      </div>
    </div>
  );
}
