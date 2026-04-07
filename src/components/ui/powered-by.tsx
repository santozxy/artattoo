import { cn } from "@/lib/utils";
import { Logo } from "../logo";

interface PoweredByProps {
  compact?: boolean;
  className?: string;
}

export default function PoweredBy({
  compact = false,
  className,
}: PoweredByProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-2 text-center",
        compact ? "px-2 py-1.5" : "px-4 py-4",
        className,
      )}
    >
      <p
        className={cn(
          "font-semibold uppercase tracking-[0.2em] text-muted-foreground",
          compact ? "text-[10px]" : "text-xs",
        )}
      >
        Powered by
      </p>
      <Logo className={cn("w-20", compact ? "w-16" : "w-23")} />
    </div>
  );
}
