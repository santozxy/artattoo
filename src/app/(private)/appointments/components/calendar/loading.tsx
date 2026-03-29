import { Skeleton } from "@/components/ui/skeleton";

export function CalendarLoading() {
  return (
    <div className="grid grid-cols-7 border border-border rounded-xl overflow-hidden">
      {Array.from({ length: 35 }).map((_, index) => (
        <div key={index} className="min-h-24 border-b border-r border-border p-2">
          <Skeleton className="h-5 w-5 rounded-full" />
          <div className="mt-2 space-y-1">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
