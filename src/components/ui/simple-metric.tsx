import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "./skeleton";

interface SimpleMetricProps {
  title: string;
  value: string | number;
  description?: string;
  icon: React.ReactNode;
  bgIcon?: string;
  isLoading?: boolean;
}

export function SimpleMetric({
  description,
  icon,
  title,
  value,
  bgIcon,
  isLoading = false,
}: SimpleMetricProps) {
  return (
    <Card className="gap-4 max-sm:py-4">
      <CardHeader className="flex flex-row items-center justify-between max-sm:px-4">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div
          className={`flex p-2 items-center justify-center rounded-md ${bgIcon || "bg-secondary"}`}
        >
          {icon}
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 max-sm:px-4">
        {isLoading ? (
          <Skeleton className="h-8 w-24" />
        ) : (
          <div className="text-2xl font-bold">{value}</div>
        )}
        {description && <Badge>{description}</Badge>}
      </CardContent>
    </Card>
  );
}
