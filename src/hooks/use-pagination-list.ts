import { useInfiniteQuery } from "@tanstack/react-query";

export interface PaginatedResponse<T, TPageParam> {
  items: T[];
  lastVisible: TPageParam | null;
}

interface UsePaginatedListParams<TItem, TPageParam> {
  queryKey: unknown[];
  queryFn: (
    pageParam: TPageParam | null
  ) => Promise<PaginatedResponse<TItem, TPageParam>>;
  enabled?: boolean;
}

export function usePaginatedList<TItem, TPageParam>({
  queryKey,
  queryFn,
  enabled = true,
}: UsePaginatedListParams<TItem, TPageParam>) {
  const query = useInfiniteQuery({
    queryKey,
    queryFn: ({ pageParam }) => queryFn(pageParam as TPageParam | null),
    getNextPageParam: (lastPage) => lastPage.lastVisible ?? undefined,
    initialPageParam: null as TPageParam | null,
    enabled,
  });

  const items = query.data?.pages.flatMap((page) => page.items) ?? [];

  return {
    items,
    hasNextPage: query.hasNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
    fetchNextPage: query.fetchNextPage,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
