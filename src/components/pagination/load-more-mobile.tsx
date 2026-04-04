"use client";

import { Spinner } from "@/components/ui/spinner";
import { useInView } from "react-intersection-observer";

interface LoadMoreMobileProps {
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  fetchNextPage: () => void;
}

export function LoadMoreMobile({
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
}: LoadMoreMobileProps) {
  const { ref } = useInView({
    threshold: 0,
    onChange: (inView) => {
      if (inView && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
  });

  if (!hasNextPage) {
    return null;
  }

  return (
    <div
      ref={ref}
      className="flex items-center justify-center gap-2 py-6 rounded-lg border border-border bg-card"
    >
      <span className="text-muted-foreground text-sm">
        {isFetchingNextPage ? "Carregando dados..." : "Role para carregar mais"}
      </span>
      {isFetchingNextPage && <Spinner className="text-primary h-5 w-5" />}
    </div>
  );
}
