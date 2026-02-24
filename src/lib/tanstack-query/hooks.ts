import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { QueryKeys } from "@/lib/tanstack-query/keys";
import type { useRouter } from "next/navigation";
import { handleServerActionResponse } from "@/api/handler";
import { ResponseServerAction } from "@/api/types";

type MutationFactoryParams<TInput, TOutput> = {
  mutationFn: (data: TInput) => Promise<ResponseServerAction<TOutput>>;
  queryKeys?: QueryKeys[];
  router?: ReturnType<typeof useRouter>;
  redirectUrl?: string;
};

export function useServerAction<TInput = unknown, TOutput = unknown>({
  mutationFn,
  queryKeys,
  router,
  redirectUrl,
}: MutationFactoryParams<TInput, TOutput>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: async (response) => {
      await handleServerActionResponse(
        queryClient,
        response,
        queryKeys,
        router,
        redirectUrl,
      );
    },
  });
}
