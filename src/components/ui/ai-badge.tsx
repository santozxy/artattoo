import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

interface AIBadgeProps {
  className?: string;
  label?: string;
}

export function AIBadge({ className, label = "IA" }: AIBadgeProps) {
  return (
    <span
      className={cn(
        "relative inline-flex items-center overflow-hidden rounded-full border border-primary/30 bg-linear-to-r from-primary/20 via-primary/10 to-primary/20 px-3 py-1 text-xs font-semibold text-primary",
        "shadow-[0_8px_20px_-12px_hsl(var(--primary)/0.75)]",
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-white/25 to-transparent opacity-60" />
      <span className="relative z-10 flex items-center gap-1.5">
        <Sparkles className="h-3.5 w-3.5" />
        <span className="tracking-wide">{label}</span>
      </span>
    </span>
  );
}
