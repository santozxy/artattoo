import Link from "next/link";
import React from "react";
import { cn } from "@/lib/utils";

interface PoweredByProps {
  compact?: boolean;
  className?: string;
}

export default function PoweredBy({ compact = false, className }: PoweredByProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-2 text-center",
        compact ? "px-2 py-1.5" : "px-4 py-4",
        className
      )}
    >
      <p
        className={cn(
          "font-semibold uppercase tracking-[0.2em] text-muted-foreground",
          compact ? "text-[10px]" : "text-xs"
        )}
      >
        Powered by
      </p>
      <Link href="/" className="flex items-center gap-2 font-medium">
        <span
          className={cn(
            "font-(family-name:--font-unbounded) font-bold tracking-tight bg-linear-to-r from-primary via-primary/50 to-primary bg-clip-text text-transparent dark:via-yellow-200/80 cursor-pointer",
            compact ? "text-sm" : ""
          )}
        >
          Artattoo
        </span>
      </Link>
    </div>
  );
}
