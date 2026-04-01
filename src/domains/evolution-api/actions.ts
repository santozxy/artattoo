"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { fetchEvolutionApi } from "@/lib/evolution-api/fetch";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import {
  getEvolutionErrorMessage,
  isEvolutionInstanceAlreadyExists,
  isEvolutionInstanceNotFound,
  normalizeEvolutionConnectionState,
} from "@/utils/evolution-api";
import { cleanPhoneNumber } from "@/utils/text";
import { getUser } from "../user/server";
import {
  connectEvolutionInstance,
  getEvolutionConnectionState,
} from "./server";
import {
  EvolutionConnectionState,
  EvolutionCreateInstanceResponse,
  EvolutionSendTextPayload,
  EvolutionSendTextResponse,
  SendStudioWhatsappAutomationMessageInput,
  SendStudioWhatsappMessageInput,
  SendStudioWhatsappMessageResult,
  StudioWhatsappData,
  WhatsappAutomationSettings,
  WhatsappAutomationStatus,
} from "./types";

const DEFAULT_DELAY = 100;

async function createEvolutionInstance(instanceName: string) {
  return fetchEvolutionApi<EvolutionCreateInstanceResponse>(
    "/instance/create",
    {
      method: "POST",
      body: {
        instanceName,
        qrcode: true,
        integration: "WHATSAPP-BAILEYS",
      },
    },
  );
}

async function sendEvolutionTextMessage(
  instanceName: string,
  payload: EvolutionSendTextPayload,
) {
  return fetchEvolutionApi<EvolutionSendTextResponse>(
    `/message/sendText/${instanceName}`,
    {
      method: "POST",
      body: {
        number: payload.number,
        text: payload.text,
        delay: payload.delay ?? DEFAULT_DELAY,
      },
    },
  );
}

async function ensureEvolutionInstanceExists(instance: string) {
  try {
    await getEvolutionConnectionState(instance);
    return;
  } catch (error) {
    const message = getEvolutionErrorMessage(error);

    if (!isEvolutionInstanceNotFound(message)) {
      throw error;
    }
  }

  try {
    await createEvolutionInstance(instance);
  } catch (error) {
    const createMessage = getEvolutionErrorMessage(error);
    if (!isEvolutionInstanceAlreadyExists(createMessage)) {
      throw error;
    }
  }
}

async function sendWhatsappMessageByStudioData(
  studioWhatsappData: StudioWhatsappData,
  payload: Pick<SendStudioWhatsappMessageInput, "number" | "text" | "delay">,
): Promise<SendStudioWhatsappMessageResult> {
  if (!studioWhatsappData.instance) {
    return {
      sent: false,
      reason: "instance-missing",
    };
  }

  const normalizedPhone = cleanPhoneNumber(payload.number || "");
  if (!normalizedPhone || normalizedPhone.length < 12) {
    return {
      sent: false,
      reason: "phone-invalid",
    };
  }

  const normalizedText = payload.text?.trim();
  if (!normalizedText) {
    return {
      sent: false,
      reason: "text-invalid",
    };
  }

  try {
    await ensureEvolutionInstanceExists(studioWhatsappData.instance);

    const connection = await getEvolutionConnectionState(
      studioWhatsappData.instance,
    );
    const state = normalizeEvolutionConnectionState(connection.instance?.state);

    if (state !== "open") {
      return {
        sent: false,
        reason: "instance-not-connected",
      };
    }

    await sendEvolutionTextMessage(studioWhatsappData.instance, {
      number: normalizedPhone,
      text: normalizedText,
      delay: payload.delay,
    });

    return {
      sent: true,
    };
  } catch (error) {
    console.error(
      "Error sending WhatsApp message through Evolution API",
      error,
    );

    return {
      sent: false,
      reason: "send-failed",
    };
  }
}

async function buildWhatsappAutomationStatus(
  instance: string,
  settings: WhatsappAutomationSettings,
): Promise<WhatsappAutomationStatus> {
  let state: EvolutionConnectionState = "close";
  let qrCodeBase64: string | null = null;
  let pairingCode: string | null = null;

  await ensureEvolutionInstanceExists(instance);

  try {
    const connection = await getEvolutionConnectionState(instance);
    state = normalizeEvolutionConnectionState(connection.instance?.state);
  } catch {
    state = "close";
  }

  if (state !== "open") {
    try {
      const connect = await connectEvolutionInstance(instance);
      qrCodeBase64 = connect.base64 || null;
      pairingCode = connect.code || connect.pairingCode || null;

      if (qrCodeBase64 || pairingCode) {
        state = "connecting";
      }
    } catch (error) {
      console.error("Error getting WhatsApp qr code", error);
    }
  }

  return {
    instance,
    state,
    connected: state === "open",
    qrCodeBase64,
    pairingCode,
    settings,
  };
}

export async function createWhatsappInstance(): Promise<
  ResponseServerAction<WhatsappAutomationStatus>
> {
  const user = await getUser();

  if (!user) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  try {
    const instance = user.instance;

    if (user.instance !== instance) {
      await db.collection(Collections.users).doc(user.id).update({
        instance,
        updatedAt: firestore.Timestamp.now(),
      });
    }

    const settings: WhatsappAutomationSettings = {
      newAppointment: Boolean(user.whatsapp?.newAppointment),
      newBudget: Boolean(user.whatsapp?.newBudget),
    };

    try {
      await createEvolutionInstance(instance);
    } catch (error) {
      const message = getEvolutionErrorMessage(error);
      if (!isEvolutionInstanceAlreadyExists(message)) {
        throw error;
      }
    }

    const status = await buildWhatsappAutomationStatus(instance, settings);

    return {
      status: StatusServer.success,
      message: "Instância do WhatsApp preparada com sucesso",
      data: status,
    };
  } catch (error) {
    console.error("Error creating WhatsApp instance", error);

    return {
      status: StatusServer.error,
      message: getEvolutionErrorMessage(error),
    };
  }
}

export async function getWhatsappAutomationStatus(): Promise<
  ResponseServerAction<WhatsappAutomationStatus>
> {
  const user = await getUser();

  if (!user) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  try {
    const instance = user.instance;

    if (user.instance !== instance) {
      await db.collection(Collections.users).doc(user.id).update({
        instance,
        updatedAt: firestore.Timestamp.now(),
      });
    }

    const settings: WhatsappAutomationSettings = {
      newAppointment: Boolean(user.whatsapp?.newAppointment),
      newBudget: Boolean(user.whatsapp?.newBudget),
    };

    const status = await buildWhatsappAutomationStatus(instance, settings);

    return {
      status: StatusServer.success,
      message: "Status do WhatsApp carregado",
      data: status,
    };
  } catch (error) {
    console.error("Error loading WhatsApp status", error);

    return {
      status: StatusServer.error,
      message: getEvolutionErrorMessage(error),
    };
  }
}

export async function regenerateWhatsappQrCode(): Promise<
  ResponseServerAction<WhatsappAutomationStatus>
> {
  const user = await getUser();

  if (!user) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  try {
    const instance = user.instance;

    if (user.instance !== instance) {
      await db.collection(Collections.users).doc(user.id).update({
        instance,
        updatedAt: firestore.Timestamp.now(),
      });
    }

    const settings: WhatsappAutomationSettings = {
      newAppointment: Boolean(user.whatsapp?.newAppointment),
      newBudget: Boolean(user.whatsapp?.newBudget),
    };

    await ensureEvolutionInstanceExists(instance);

    const connection = await getEvolutionConnectionState(instance).catch(
      () => null,
    );
    const state = normalizeEvolutionConnectionState(
      connection?.instance?.state,
    );

    if (state === "open") {
      return {
        status: StatusServer.success,
        message: "Instância já está conectada",
        data: {
          instance,
          state,
          connected: true,
          qrCodeBase64: null,
          pairingCode: null,
          settings,
        },
      };
    }

    const connect = await connectEvolutionInstance(instance);

    return {
      status: StatusServer.success,
      message: "QR Code atualizado",
      data: {
        instance,
        state: "connecting",
        connected: false,
        qrCodeBase64: connect.base64 || null,
        pairingCode: connect.code || connect.pairingCode || null,
        settings,
      },
    };
  } catch (error) {
    console.error("Error refreshing WhatsApp qr code", error);

    return {
      status: StatusServer.error,
      message: getEvolutionErrorMessage(error),
    };
  }
}

export async function updateWhatsappAutomationSettings(
  settings: Partial<WhatsappAutomationSettings>,
): Promise<ResponseServerAction<WhatsappAutomationSettings>> {
  const user = await getUser();

  if (!user) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  try {
    const nextSettings: WhatsappAutomationSettings = {
      newAppointment:
        settings.newAppointment ?? Boolean(user.whatsapp?.newAppointment),
      newBudget: settings.newBudget ?? Boolean(user.whatsapp?.newBudget),
    };

    await db.collection(Collections.users).doc(user.id).update({
      whatsapp: nextSettings,
      updatedAt: firestore.Timestamp.now(),
    });

    return {
      status: StatusServer.success,
      message: "Configurações do WhatsApp atualizadas",
      data: nextSettings,
    };
  } catch (error) {
    console.error("Error updating WhatsApp settings", error);

    return {
      status: StatusServer.error,
      message: getEvolutionErrorMessage(error),
    };
  }
}

export async function sendStudioWhatsappMessage(
  payload: SendStudioWhatsappMessageInput,
): Promise<SendStudioWhatsappMessageResult> {
  const user = await getUser();

  if (!user) {
    return {
      sent: false,
      reason: "studio-not-found",
    };
  }

  const instance = user.instance;

  if (user.instance !== instance) {
    await db.collection(Collections.users).doc(user.id).update({
      instance,
      updatedAt: firestore.Timestamp.now(),
    });
  }

  const studioWhatsappData: StudioWhatsappData = {
    instance,
    settings: {
      newAppointment: Boolean(user.whatsapp?.newAppointment),
      newBudget: Boolean(user.whatsapp?.newBudget),
    },
  };

  return sendWhatsappMessageByStudioData(studioWhatsappData, payload);
}

export async function sendStudioWhatsappAutomationMessage(
  payload: SendStudioWhatsappAutomationMessageInput,
): Promise<SendStudioWhatsappMessageResult> {
  const user = await getUser();

  if (!user) {
    return {
      sent: false,
      reason: "studio-not-found",
    };
  }

  const instance = user.instance;

  if (user.instance !== instance) {
    await db.collection(Collections.users).doc(user.id).update({
      instance,
      updatedAt: firestore.Timestamp.now(),
    });
  }

  const studioWhatsappData: StudioWhatsappData = {
    instance,
    settings: {
      newAppointment: Boolean(user.whatsapp?.newAppointment),
      newBudget: Boolean(user.whatsapp?.newBudget),
    },
  };

  if (!studioWhatsappData.settings[payload.automation]) {
    return {
      sent: false,
      reason: "automation-disabled",
    };
  }

  return sendWhatsappMessageByStudioData(studioWhatsappData, payload);
}
