import { cn } from "@/lib/utils";
import { getProgressColor } from "../helpers";
import { Infinity } from "lucide-react";

export function CircularProgress({
  percentage,
  exceeded,
  isUnlimited,
  size = 72,
  strokeWidth = 5,
}: {
  percentage: number;
  exceeded: boolean;
  isUnlimited: boolean;
  size?: number;
  strokeWidth?: number;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  if (isUnlimited) {
    return (
      <div
        className="flex items-center justify-center rounded-full bg-success/10"
        style={{ width: size, height: size }}
      >
        <Infinity className="size-7 text-success" />
      </div>
    );
  }

  const strokeColor = exceeded
    ? "stroke-destructive"
    : percentage >= 80
      ? "stroke-warning"
      : "stroke-success";

  const bgStrokeColor = exceeded
    ? "stroke-destructive/15"
    : percentage >= 80
      ? "stroke-warning/15"
      : "stroke-success/15";

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="-rotate-90" width={size} height={size}>
        <circle
          className={cn("fill-none", bgStrokeColor)}
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className={cn(
            "fill-none transition-all duration-500 ease-out",
            strokeColor,
          )}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={cn(
            "text-base font-bold",
            getProgressColor(percentage, exceeded),
          )}
        >
          {percentage}%
        </span>
      </div>
    </div>
  );
}
