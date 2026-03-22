import type { ResponseServerAction } from "./types";

export class HandleError extends Error {
  public readonly status: string;

  constructor(errorData: ResponseServerAction<unknown>) {
    const message =
      typeof errorData === "string"
        ? normalizeMessage(errorData)
        : normalizeMessage(errorData.message || "Erro desconhecido");
    const finalMessage = `${message}`;

    super(finalMessage);

    this.name = "ApiError";
    this.status =
      typeof errorData === "object" ? (errorData.status ?? "error") : "error";

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, HandleError);
    }
  }
}

function normalizeMessage(message: string) {
  switch (message) {
    case "Failed to fetch":
    case "NetworkError when attempting to fetch resource.":
      return "Não foi possível conectar ao servidor. Verifique sua conexão com a internet e tente novamente.";
    case "Unauthorized":
      return "Sua sessão expirou. Faça login novamente.";
    case "fetch failed":
      return "Não foi possível conectar ao servidor. Verifique sua conexão!";
    default:
      return message;
  }
}
