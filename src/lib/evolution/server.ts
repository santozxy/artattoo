import { HandleError } from "@/api/error";
import { StatusServer } from "@/api/types";

export async function fetchServerEvolutionApi<T>(
  path: string,
  options?: Omit<RequestInit, "body"> & { body?: object },
) {
  const baseUrl = process.env.EVOLUTION_API_BASE_URL;
  const apiKey = process.env.EVOLUTION_API_KEY;
  const url = `${baseUrl}${path}`;

  const headers = {
    Accept: "application/json",
    ...(apiKey && { apiKey }),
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

  const raw = await response.text().catch(() => "");

  let data: T | null = null;
  if (raw) {
    try {
      data = JSON.parse(raw) as T;
    } catch {
      data = raw as T;
    }
  }

  if (!response.ok) {
    console.error("Fetch error response:", {
      url,
      status: response.status,
      body: options?.body,
      response: data,
    });
    const errorData = data as
      | {
          message?: string;
          status?: number;
        }
      | string
      | null;

    const parsedMessage =
      typeof errorData === "string"
        ? errorData
        : errorData?.message || `Erro na requisição (${response.status})`;

    if (options?.method !== "GET") {
      throw {
        message: parsedMessage,
        status: response.status,
      };
    }

    throw new HandleError({
      message: parsedMessage,
      status: StatusServer.error,
    });
  }

  return data as T;
}
