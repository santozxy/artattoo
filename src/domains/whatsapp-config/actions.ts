"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections, Documents } from "@/lib/firebase/collections";
import { getUser } from "../user/server";
import { DEFAULT_WHATSAPP_CONFIG, WhatsappConfig } from "./types";
import { getWhatsappConfig } from "./server";

export async function updateWhatsappConfig(
  settings: Partial<WhatsappConfig>,
): Promise<ResponseServerAction<WhatsappConfig>> {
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
    const currentConfig = await getWhatsappConfig(user.id);

    const nextConfig: WhatsappConfig = {
      newAppointment:
        settings.newAppointment ?? currentConfig.newAppointment ?? DEFAULT_WHATSAPP_CONFIG.newAppointment,
      newBudgetCreated:
        settings.newBudgetCreated ?? currentConfig.newBudgetCreated ?? DEFAULT_WHATSAPP_CONFIG.newBudgetCreated,
      budgetPriceDefined:
        settings.budgetPriceDefined ?? currentConfig.budgetPriceDefined ?? DEFAULT_WHATSAPP_CONFIG.budgetPriceDefined,
      cancelBudget:
        settings.cancelBudget ?? currentConfig.cancelBudget ?? DEFAULT_WHATSAPP_CONFIG.cancelBudget,
      updateAppointment:
        settings.updateAppointment ?? currentConfig.updateAppointment ?? DEFAULT_WHATSAPP_CONFIG.updateAppointment,
      cancelAppointment:
        settings.cancelAppointment ?? currentConfig.cancelAppointment ?? DEFAULT_WHATSAPP_CONFIG.cancelAppointment,
      appointmentReview:
        settings.appointmentReview ?? currentConfig.appointmentReview ?? DEFAULT_WHATSAPP_CONFIG.appointmentReview,
    };

    const docRef = db
      .collection(Collections.users)
      .doc(user.id)
      .collection(Collections.configurations)
      .doc(Documents.whatsapp);

    await docRef.set(
      {
        ...nextConfig,
        updatedAt: firestore.Timestamp.now(),
      },
      { merge: true },
    );

    return {
      status: StatusServer.success,
      message: "Configurações do WhatsApp atualizadas",
      data: nextConfig,
    };
  } catch (error) {
    console.error("Error updating WhatsApp config", error);
    return {
      status: StatusServer.error,
      message: "Erro ao atualizar configurações do WhatsApp",
    };
  }
}

export async function migrateWhatsappConfigFromUser(): Promise<
  ResponseServerAction
> {
  const user = await getUser();

  if (!user) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  try {
    // Verificar se já existe config na subcollection
    const docRef = db
      .collection(Collections.users)
      .doc(user.id)
      .collection(Collections.configurations)
      .doc(Documents.whatsapp);

    const existing = await docRef.get();
    if (existing.exists) {
      return {
        status: StatusServer.success,
        message: "Configurações já migradas",
      };
    }

    // Pegar configurações do user.whatsapp (legado)
    const legacyConfig = user.whatsapp;
    if (!legacyConfig) {
      return {
        status: StatusServer.success,
        message: "Nenhuma configuração para migrar",
      };
    }

    // Salvar na subcollection
    await docRef.set({
      newAppointment: legacyConfig.newAppointment ?? false,
      newBudgetCreated: legacyConfig.newBudgetCreated ?? false,
      budgetPriceDefined: legacyConfig.budgetPriceDefined ?? false,
      cancelBudget: legacyConfig.cancelBudget ?? false,
      updateAppointment: legacyConfig.updateAppointment ?? false,
      cancelAppointment: legacyConfig.cancelAppointment ?? false,
      appointmentReview: legacyConfig.appointmentReview ?? true,
      updatedAt: firestore.Timestamp.now(),
    });

    return {
      status: StatusServer.success,
      message: "Configurações migradas com sucesso",
    };
  } catch (error) {
    console.error("Error migrating WhatsApp config", error);
    return {
      status: StatusServer.error,
      message: "Erro ao migrar configurações do WhatsApp",
    };
  }
}
