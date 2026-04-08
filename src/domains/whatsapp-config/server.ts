import { db } from "@/lib/firebase/admin";
import { Collections, Documents } from "@/lib/firebase/collections";
import { DEFAULT_WHATSAPP_CONFIG, WhatsappConfig } from "./types";

function normalizeWhatsappData(data: Record<string, unknown>): WhatsappConfig {
  return {
    newAppointment: (data.newAppointment as boolean) ?? DEFAULT_WHATSAPP_CONFIG.newAppointment,
    newBudgetCreated: (data.newBudgetCreated as boolean) ?? (data.newBudget as boolean) ?? DEFAULT_WHATSAPP_CONFIG.newBudgetCreated,
    budgetPriceDefined: (data.budgetPriceDefined as boolean) ?? (data.newBudget as boolean) ?? DEFAULT_WHATSAPP_CONFIG.budgetPriceDefined,
    cancelBudget: (data.cancelBudget as boolean) ?? DEFAULT_WHATSAPP_CONFIG.cancelBudget,
    updateAppointment: (data.updateAppointment as boolean) ?? DEFAULT_WHATSAPP_CONFIG.updateAppointment,
    cancelAppointment: (data.cancelAppointment as boolean) ?? DEFAULT_WHATSAPP_CONFIG.cancelAppointment,
    appointmentReview: (data.appointmentReview as boolean) ?? DEFAULT_WHATSAPP_CONFIG.appointmentReview,
  };
}

export async function getWhatsappConfig(
  userId: string,
): Promise<WhatsappConfig> {
  // Primeiro, tenta ler da subcollection configurations/whatsapp
  const configDocRef = db
    .collection(Collections.users)
    .doc(userId)
    .collection(Collections.configurations)
    .doc(Documents.whatsapp);

  const configDocSnap = await configDocRef.get();

  if (configDocSnap.exists) {
    const data = configDocSnap.data();
    if (data) {
      return normalizeWhatsappData(data);
    }
  }

  // Fallback: ler do documento do user (legado)
  const userDocRef = db.collection(Collections.users).doc(userId);
  const userDocSnap = await userDocRef.get();

  if (userDocSnap.exists) {
    const userData = userDocSnap.data();
    if (userData?.whatsapp) {
      return normalizeWhatsappData(userData.whatsapp);
    }
  }

  return DEFAULT_WHATSAPP_CONFIG;
}

export async function getWhatsappConfigByUserId(
  userId: string,
): Promise<WhatsappConfig> {
  return getWhatsappConfig(userId);
}
