"use client";

import { handleServerActionError } from "@/api/client";
import { HandleError } from "@/api/error";
import type { ResponseServerAction } from "@/api/types";
import { toast } from "@/lib/toast";
import {
  useMutation,
  type UseMutationOptions,
  type UseMutationResult,
} from "@tanstack/react-query";

type ServerActionResult<T> = ResponseServerAction<T>;

interface UseServerActionProps<
  TVariables,
  TData = unknown,
  TContext = unknown,
> extends Omit<
  UseMutationOptions<
    ResponseServerAction<TData>,
    HandleError,
    TVariables,
    TContext
  >,
  "mutationFn"
> {
  mutationFn: (variables: TVariables) => Promise<ServerActionResult<TData>>;

  /** Mensagem de erro custom - É recomendado retornar a mensagem do servidor(Backend) para ações de erro */
  errorMessage?: string;

  /** Mensagem de sucesso custom - É recomendado retornar a mensagem do servidor(Backend) para ações de sucesso */
  successMessage?: string;

  /** Desabilitar toast automático de sucesso */
  disableSuccessToast?: boolean;
}

export function useServerAction<
  TVariables = void,
  TData = unknown,
  TContext = unknown,
>({
  mutationFn,
  errorMessage,
  successMessage,
  disableSuccessToast,
  onError,
  onSuccess,
  ...options
}: UseServerActionProps<TVariables, TData, TContext>): UseMutationResult<
  ResponseServerAction<TData>,
  HandleError,
  TVariables,
  TContext
> {
  return useMutation<ResponseServerAction<TData>, HandleError, TVariables, TContext>({
    ...options,

    mutationFn: async (variables) => {
      const response = await mutationFn(variables);
      await handleServerActionError(response);
      return response as ResponseServerAction<TData>;
    },

    onSuccess: (data, variables, onMutateResult, context) => {
      if (!disableSuccessToast) {
        toast.success(successMessage || data.message || "Sucesso");
      }

      onSuccess?.(data, variables, onMutateResult, context);
    },

    onError: (error, variables, onMutateResult, context) => {
      toast.error(errorMessage || error.message);
      onError?.(error, variables, onMutateResult, context);
    },
  });
}
