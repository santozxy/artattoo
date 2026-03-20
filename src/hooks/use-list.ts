import { toast } from "@/lib/toast";
import {
  type QueryKey,
  useQuery,
  type UseQueryOptions,
} from "@tanstack/react-query";
import { useEffect } from "react";

interface UseListParams<T> extends UseQueryOptions<T[]> {
  queryKey: QueryKey;
  queryFn: () => Promise<T[]>;
}

export function useList<T>({ queryKey, queryFn, ...rest }: UseListParams<T>) {
  const query = useQuery<T[], Error>({
    queryKey: [...queryKey],
    queryFn: queryFn,
    ...rest,
  });

  useEffect(() => {
    if (query.error) {
      toast.error(
        query.error.message || "Ocorreu um erro ao carregar os dados",
      );
    }
  }, [query.error]);

  const items = query.data ?? [];

  return {
    items,
    ...query,
  };
}
