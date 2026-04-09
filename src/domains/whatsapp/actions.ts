"use server";

import { StatusServer } from "@/api/types";
import { db } from "@/lib/firebase/admin";
import { Collections, Documents } from "@/lib/firebase/collections";
import { getUser } from "../user/server";
import { WhatsappConfig } from "./types";
import { getDefaultWhatsappConfig } from "@/utils/whatsapp";

export async function createWhatsappConfig(userId: string) {
  await db
    .collection(Collections.users)
    .doc(userId)
    .collection(Collections.configurations)
    .doc(Documents.whatsapp)
    .set(getDefaultWhatsappConfig());
}

export async function updateWhatsappConfig(settings: Partial<WhatsappConfig>) {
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
    const docRef = db
      .collection(Collections.users)
      .doc(user.id)
      .collection(Collections.configurations)
      .doc(Documents.whatsapp);

    await docRef.update(settings);

    return {
      status: StatusServer.success,
      message: "Configurações do WhatsApp atualizadas",
      data: settings as WhatsappConfig,
    };
  } catch (error) {
    console.error("Error updating WhatsApp config", error);
    return {
      status: StatusServer.error,
      message: "Erro ao atualizar configurações do WhatsApp",
    };
  }
}
