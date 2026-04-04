"use client";

import { cn } from "@/lib/shadcn/utils";
import { RefreshCw } from "lucide-react";
import { Button } from "./button";

interface RefreshButtonProps {
  onRefresh: () => void;
  isRefreshing?: boolean;
  className?: string;
}

export function RefreshButton({
  onRefresh,
  isRefreshing = false,
  className,
}: RefreshButtonProps) {
  return (
    <Button
      variant="outline"
      size="icon"
      onClick={onRefresh}
      disabled={isRefreshing}
      className={cn("shrink-0", className)}
      title="Atualizar"
    >
      <RefreshCw
        className={cn("h-4 w-4 text-primary", isRefreshing && "animate-spin")}
      />
    </Button>
  );
}
