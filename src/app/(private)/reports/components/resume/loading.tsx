import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function ResumeSkeleton() {
  return (
    <Card>
      <CardContent className="prose gap-4 flex flex-col">
        {/* Título */}
        <Skeleton className="h-6 w-2/3" />

        {/* Subtítulo */}
        <Skeleton className="h-4 w-1/3" />

        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-10/12" />
        </div>

        {/* Tabela fake */}
        <div className="space-y-2 mt-4">
          <Skeleton className="h-5 w-1/4" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
        </div>

        {/* Lista */}
        <div className="space-y-2 mt-4">
          <Skeleton className="h-5 w-1/4" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/6" />
          <Skeleton className="h-4 w-3/6" />
        </div>
      </CardContent>
    </Card>
  );
}
