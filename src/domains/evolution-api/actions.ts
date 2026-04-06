"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { fetchServerEvolutionApi } from "@/lib/evolution-api/server";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import {
  getEvolutionErrorMessage,
  isEvolutionInstanceAlreadyExists,
  isEvolutionInstanceNotFound,
  normalizeEvolutionConnectionState,
} from "@/utils/evolution-api";
import { getUser, getUserById } from "../user/server";
import { connectEvolutionInstance, getEvolutionConnection } from "./server";
import {
  EvolutionCreateInstanceResponse,
  EvolutionSendTextPayload,
  EvolutionSendTextResponse,
  SendWhatsappMessageInput,
  WhatsappAutomationSettings,
  WhatsappAutomationStatus,
} from "./types";

const DEFAULT_DELAY = 1000;

async function createEvolutionInstance(instanceName: string) {
  return fetchServerEvolutionApi<EvolutionCreateInstanceResponse>(
    "/instance/create",
    {
      method: "POST",
      body: {
        instanceName,
        qrcode: true,
        integration: "WHATSAPP-BAILEYS",
        rejectCall: false,
        groupsIgnore: false,
        alwaysOnline: false,
        readMessages: false,
        readStatus: false,
        syncFullHistory: false,
      },
    },
  );
}

async function sendEvolutionTextMessage(
  instanceName: string,
  payload: EvolutionSendTextPayload,
) {
  return fetchServerEvolutionApi<EvolutionSendTextResponse>(
    `/message/sendText/${instanceName}`,
    {
      method: "POST",
      body: {
        number: payload.number,
        text: payload.text,
        delay: DEFAULT_DELAY,
      },
    },
  );
}

async function ensureEvolutionInstanceExists(instanceName: string) {
  try {
    await getEvolutionConnection(instanceName);
    return;
  } catch (error) {
    const message = getEvolutionErrorMessage(error);
    if (!isEvolutionInstanceNotFound(message)) {
      throw error;
    }
  }

  try {
    await createEvolutionInstance(instanceName);
  } catch (error) {
    const message = getEvolutionErrorMessage(error);
    if (!isEvolutionInstanceAlreadyExists(message)) {
      throw error;
    }
  }
}

async function dispatchStudioWhatsappMessage(
  instance: string,
  payload: Pick<SendWhatsappMessageInput, "number" | "text">,
): Promise<ResponseServerAction> {
  try {
    await ensureEvolutionInstanceExists(instance);
    const connection = await getEvolutionConnection(instance);
    const state = normalizeEvolutionConnectionState(connection.instance?.state);
    if (state !== "open") {
      return {
        status: StatusServer.error,
        message:
          "WhatsApp não está conectado. Gere o QR Code na aba de WhatsApp.",
      };
    }
    await sendEvolutionTextMessage(instance, payload);
    return {
      status: StatusServer.success,
      message: "Mensagem enviada no WhatsApp com sucesso",
    };
  } catch (error) {
    console.error(
      "Error sending WhatsApp message through Evolution API",
      error,
    );
    return {
      status: StatusServer.error,
      message: getEvolutionErrorMessage(error),
    };
  }
}

export async function sendWhatsappMessage(payload: SendWhatsappMessageInput) {
  const studioUser = await getUserById(payload.studioId);
  if (!studioUser) {
    return {
      status: StatusServer.error,
      message: "Estúdio não encontrado",
    };
  }
  const instance = studioUser.instance;
  const settings: WhatsappAutomationSettings = {
    newAppointment: studioUser.whatsapp?.newAppointment ?? false,
    newBudgetCreated:
      studioUser.whatsapp?.newBudgetCreated ??
      studioUser.whatsapp?.newBudget ??
      false,
    budgetPriceDefined:
      studioUser.whatsapp?.budgetPriceDefined ??
      studioUser.whatsapp?.newBudget ??
      false,
    cancelBudget: studioUser.whatsapp?.cancelBudget ?? false,
    updateAppointment: studioUser.whatsapp?.updateAppointment ?? false,
    cancelAppointment: studioUser.whatsapp?.cancelAppointment ?? false,
    appointmentReview: studioUser.whatsapp?.appointmentReview ?? true,
  };

  if (!studioUser.subscription.limits.whatsapp) {
    return {
      status: StatusServer.error,
      message: "Recurso disponível apenas para assinantes Pro.",
    };
  }

  if (payload.automation && !settings[payload.automation]) {
    return {
      status: StatusServer.error,
      message: "Automação de WhatsApp desativada para este estúdio.",
    };
  }

  return dispatchStudioWhatsappMessage(instance, payload);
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

  if (!user.subscription.limits.whatsapp) {
    return {
      status: StatusServer.error,
      message: "Recurso disponível apenas para assinantes Pro.",
    };
  }

  try {
    const instance = user.instance;

    const settings: WhatsappAutomationSettings = {
      newAppointment: user.whatsapp?.newAppointment ?? false,
      newBudgetCreated:
        user.whatsapp?.newBudgetCreated ?? user.whatsapp?.newBudget ?? false,
      budgetPriceDefined:
        user.whatsapp?.budgetPriceDefined ?? user.whatsapp?.newBudget ?? false,
      cancelBudget: user.whatsapp?.cancelBudget ?? false,
      updateAppointment: user.whatsapp?.updateAppointment ?? false,
      cancelAppointment: user.whatsapp?.cancelAppointment ?? false,
      appointmentReview: user.whatsapp?.appointmentReview ?? true,
    };

    await ensureEvolutionInstanceExists(instance);

    const connection = await getEvolutionConnection(instance).catch(() => null);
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
          qrCode: null,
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
        qrCode: connect.base64 || null,
        pairingCode: connect.code || connect.pairingCode || null,
        settings,
      },
    };
  } catch (error) {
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

  if (!user.subscription.limits.whatsapp) {
    return {
      status: StatusServer.error,
      message: "Recurso disponível apenas para assinantes Pro.",
    };
  }

  try {
    const nextSettings: WhatsappAutomationSettings = {
      newAppointment:
        settings.newAppointment ?? user.whatsapp?.newAppointment ?? false,
      newBudgetCreated:
        settings.newBudgetCreated ??
        user.whatsapp?.newBudgetCreated ??
        user.whatsapp?.newBudget ??
        false,
      budgetPriceDefined:
        settings.budgetPriceDefined ??
        user.whatsapp?.budgetPriceDefined ??
        user.whatsapp?.newBudget ??
        false,
      cancelBudget:
        settings.cancelBudget ?? user.whatsapp?.cancelBudget ?? false,
      updateAppointment:
        settings.updateAppointment ?? user.whatsapp?.updateAppointment ?? false,
      cancelAppointment:
        settings.cancelAppointment ?? user.whatsapp?.cancelAppointment ?? false,
      appointmentReview:
        settings.appointmentReview ?? user.whatsapp?.appointmentReview ?? true,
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
