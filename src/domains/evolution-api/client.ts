"use client";

import { fetchClientEvolutionApi } from "@/lib/evolution-api/client";
import {
  getEvolutionErrorMessage,
  isEvolutionInstanceNotFound,
  normalizeEvolutionConnectionState,
} from "@/utils/evolution-api";
import {
  EvolutionConnectInstanceResponse,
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
  let qrCode: string | null = null;
  let pairingCode: string | null = null;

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

  if (state !== "open") {
    try {
      const connect =
        await fetchClientEvolutionApi<EvolutionConnectInstanceResponse>(
          `/instance/connect/${instance}`,
          {
            method: "GET",
          },
        );

      qrCode = connect.base64 || null;
      pairingCode = connect.code || connect.pairingCode || null;

      if (qrCode || pairingCode) {
        state = "connecting";
      }
    } catch (error) {
      throw new Error(getEvolutionErrorMessage(error));
    }
  }

  return {
    instance,
    state,
    connected: state === "open",
    qrCode,
    pairingCode,
    settings,
  };
}
