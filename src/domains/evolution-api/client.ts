"use client";

import { fetchClientEvolutionApi } from "@/lib/evolution-api/client";
import {
  getEvolutionErrorMessage,
  isEvolutionInstanceNotFound,
  normalizeEvolutionConnectionState,
} from "@/utils/evolution-api";
import {
  EvolutionConnectionState,
  EvolutionConnectionStateResponse,
  WhatsappAutomationSettings,
  WhatsappAutomationStatus,
} from "./types";

export async function getWhatsappAutomationStatus(
  instance: string,
  settings: WhatsappAutomationSettings,
): Promise<WhatsappAutomationStatus> {
  let state: EvolutionConnectionState = "close";

  try {
    const connection =
      await fetchClientEvolutionApi<EvolutionConnectionStateResponse>(
        `/instance/connectionState/${instance}`,
        {
          method: "GET",
        },
      );

    state = normalizeEvolutionConnectionState(connection.instance?.state);
  } catch (error) {
    const message = getEvolutionErrorMessage(error);

    if (!isEvolutionInstanceNotFound(message)) {
      throw new Error(message);
    }

    return {
      instance,
      state,
      connected: false,
      qrCode: null,
      pairingCode: null,
      settings,
    };
  }

  return {
    instance,
    state,
    connected: state === "open",
    qrCode: null,
    pairingCode: null,
    settings,
  };
}
