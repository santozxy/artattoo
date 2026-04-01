"use client";
import { HandleError } from "@/api/error";
import { StatusServer } from "@/api/types";

export async function fetchClientEvolutionApi<T>(
  path: string,
  options?: Omit<RequestInit, "body"> & { body?: object },
) {
  const baseUrl = "https://nextasync-evolution.cloudfy.live";
  const apiKey = "ECDze0YN2juZ6Qtijb5U89I8H3b7H5XU";

  const url = `${baseUrl}${path}`;

  const headers = {
    Accept: "application/json",
    apiKey,
    ...options?.headers,
    ...(options?.body && { "Content-Type": "application/json" }),
  };

  const response = await fetch(url, {
    headers,
    ...options,
    body: options?.body ? JSON.stringify(options.body) : undefined,
  }).catch((e) => {
    console.error("Fetch error:", e);
    throw new HandleError({
      message:
        "Não foi possível conectar ao servidor. Verifique sua conexão com a internet e tente novamente.",
      status: StatusServer.error,
    });
  });

  const data: T = await response.json().catch(() => null);

  if (!response.ok) {
    const errorData = data as {
      message: string;
      status: number;
    };
    if (options?.method !== "GET") {
      throw {
        message: errorData?.message,
        status: errorData?.status,
      };
    }
    throw new HandleError({
      message: errorData?.message || "Erro ao processar a requisição.",
      status: StatusServer.error,
    });
  }

  return data;
}
