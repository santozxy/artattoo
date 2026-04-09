import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";

export function FeatureItem({
  icon: Icon,
  label,
  active,
}: {
  icon: React.ElementType;
  label: string;
  active: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl border p-3.5 transition-all duration-200",
        active
          ? "border-success/30 bg-success/5"
          : "border-border",
      )}
    >
      <div
        className={cn(
          "flex size-9 items-center justify-center rounded-lg",
          active ? "bg-success/10" : "bg-muted",
        )}
      >
        <Icon
          className={cn(
            "size-4",
            active ? "text-success" : "text-muted-foreground",
          )}
        />
      </div>
      <div className="flex-1">
        <p
          className={cn(
            "text-sm font-medium",
            active ? "text-foreground" : "text-muted-foreground",
          )}
        >
          {label}
        </p>
      </div>
      <div
        className={cn(
          "flex size-5 items-center justify-center rounded-full",
          active ? "bg-success" : "bg-muted",
        )}
      >
        {active ? (
          <Check className="size-3 text-primary-foreground" />
        ) : (
          <X className="size-3 text-muted-foreground" />
        )}
      </div>
    </div>
  );
}
