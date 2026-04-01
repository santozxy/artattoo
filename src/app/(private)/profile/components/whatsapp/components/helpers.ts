import { WhatsappAutomationStatus } from "@/domains/evolution-api/types";

export function getConnectionLabel(state: WhatsappAutomationStatus["state"]) {
  if (state === "open") return "Conectado";
  if (state === "connecting") return "Conectando";
  return "Desconectado";
}

export function getConnectionVariant(state: WhatsappAutomationStatus["state"]) {
  if (state === "open") return "success" as const;
  if (state === "connecting") return "warning" as const;
  return "destructive" as const;
}
