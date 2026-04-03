import { useInfiniteQuery } from "@tanstack/react-query";

export interface PaginatedResponse<T, TPageParam> {
  items: T[];
  lastVisible: TPageParam | null;
}

interface UsePaginatedFirebaseListParams<TItem, TPageParam> {
  queryKey: readonly unknown[];
  queryFn: (
    pageParam: TPageParam | null,
  ) => Promise<PaginatedResponse<TItem, TPageParam>>;
  enabled?: boolean;
}

export const pageSize = 10;

export function usePaginatedFirebaseList<TItem, TPageParam>({
  queryKey,
  queryFn,
  enabled = true,
}: UsePaginatedFirebaseListParams<TItem, TPageParam>) {
  const query = useInfiniteQuery({
    queryKey,
    queryFn: ({ pageParam }) => queryFn(pageParam as TPageParam | null),
    getNextPageParam: (lastPage) => lastPage.lastVisible ?? undefined,
    initialPageParam: null as TPageParam | null,
    enabled,
  });

  const items = query.data?.pages.flatMap((page) => page.items) ?? [];

  return {
    data: items,
    hasNextPage: query.hasNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
    fetchNextPage: query.fetchNextPage,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    isRefetching: query.isRefetching,
  };
}
