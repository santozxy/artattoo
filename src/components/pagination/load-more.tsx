"use client";

import { Spinner } from "@/components/ui/spinner";
import { useInView } from "react-intersection-observer";

interface LoadMoreProps {
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  fetchNextPage: () => void;
}

export function LoadMore({
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
}: LoadMoreProps) {
  const { ref } = useInView({
    threshold: 0,
    onChange: (inView) => {
      if (inView && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
  });

  if (!hasNextPage) return null;

  return (
    <div ref={ref} className="flex justify-center py-6">
      {isFetchingNextPage ? <Spinner /> : null}
    </div>
  );
}
