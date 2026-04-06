"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { validateMonthlyLimit } from "@/domains/limits/server";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { getBodyPlacementLabel } from "@/utils/budget";
import {
    buildBudgetCancelMessage,
    buildBudgetReadyMessage,
    buildPublicBudgetReceivedMessage,
} from "@/utils/evolution-api";
import { serviceLabel } from "@/utils/services";
import { formatCurrency } from "@/utils/text";
import { createClientPublic } from "../clients/actions";
import { getClientById } from "../clients/server";
import { sendWhatsappMessage } from "../evolution-api/actions";
import { uploadImages } from "../storage/actions";
import { Studio } from "../user/types";
import {
    Budget,
    BudgetStatus,
    CreateBudgetFirestore,
    CreateBudgetForm,
    UpdateBudget,
} from "./types";

async function sendBudgetCancelWhatsappMessage(
  userId: string,
  budget: Budget,
) {
  const studioDoc = await db.collection(Collections.users).doc(userId).get();
  const studioName = studioDoc.data()?.studio?.name;

  if (!studioName || !budget.client.phone || !budget.client.name) {
    return;
  }

  await sendWhatsappMessage({
    studioId: userId,
    automation: "cancelBudget",
    number: budget.client.phone,
    text: buildBudgetCancelMessage({
      client: budget.client.name,
      studio: studioName,
      service: serviceLabel[budget.service] || "Serviço",
      bodyPlacement:
        getBodyPlacementLabel(budget.bodyPlacement) || "Não informado",
      price: budget.price ? formatCurrency(budget.price) : null,
    }),
  });
}

export async function createPublicBudget(
  studio: Studio,
  budget: CreateBudgetForm,
) {
  try {
    await validateMonthlyLimit(studio.id, "budgets");

    const createClient = await createClientPublic(studio.id, budget.client);
    if (createClient.status === StatusServer.error) {
      return {
        status: StatusServer.error,
        message: createClient.message,
      };
    }

    const clientId = createClient.data?.id || "";
    const client = await getClientById(studio.id, clientId);
    if (!client) {
      return {
        status: StatusServer.error,
        message: "Cliente não foi encontrado",
      };
    }

    const referenceImages = Array.isArray(budget.referenceImages)
      ? budget.referenceImages
      : [];

    const uploadedUrls = await uploadImages(
      referenceImages,
      `${studio.id}/budgets`,
    );
    const body: CreateBudgetFirestore = {
      bodyPlacement: budget.bodyPlacement,
      description: budget.description || null,
      preferredShifts: budget.preferredShifts,
      preferredWeekDays: budget.preferredWeekDays || [],
      price: budget.price || null,
      size: budget.size,
      status: "pending",
      service: budget.service,
      referenceImages: uploadedUrls,
      client: {
        id: client.id,
        name: client.name,
        email: client.email || null,
        phone: client.phone,
      },
      createdAt: firestore.Timestamp.now(),
      updatedAt: firestore.Timestamp.now(),
    };

    const budgetRef = await db
      .collection(Collections.users)
      .doc(studio.id)
      .collection(Collections.budgets)
      .add(body);

    await sendWhatsappMessage({
      studioId: studio.id,
      automation: "newBudgetCreated",
      number: client.phone,
      text: buildPublicBudgetReceivedMessage({
        clientName: client.name,
        studioName: studio.name,
      }),
    });

    return {
      status: StatusServer.success,
      message: "Orçamento criado com sucesso",
      data: {
        budgetId: budgetRef.id,
        createdAt: new Date().toISOString(),
        studioName: studio.name,
        clientName: client.name,
        service: budget.service,
      },
    };
  } catch (error) {
    console.error("Error creating budget", error);
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function updateBudget(
  userId: string,
  budgetId: string,
  budget: UpdateBudget,
): Promise<ResponseServerAction> {
  try {
    const budgetRef = db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.budgets)
      .doc(budgetId);

    const budgetDoc = await budgetRef.get();
    if (!budgetDoc.exists) {
      return {
        status: StatusServer.error,
        message: "Orçamento não encontrado",
      };
    }

    const currentBudget = budgetDoc.data() as Budget;
    const hasPriceUpdate = Object.prototype.hasOwnProperty.call(
      budget,
      "price",
    );

    const body = {
      ...budget,
      ...(hasPriceUpdate
        ? { status: budget.price ? "quoted" : budget.status || "pending" }
        : {}),
      updatedAt: firestore.Timestamp.now(),
    };

    await budgetRef.update(body);

    if (
      hasPriceUpdate &&
      typeof budget.price === "number" &&
      budget.price > 0
    ) {
      const studioDoc = await db
        .collection(Collections.users)
        .doc(userId)
        .get();
      const studioName = studioDoc.data()?.studio?.name;

      const service = budget.service || currentBudget.service;
      const bodyPlacement = budget.bodyPlacement || currentBudget.bodyPlacement;

      await sendWhatsappMessage({
        studioId: userId,
        automation: "budgetPriceDefined",
        number: currentBudget.client.phone,
        text: buildBudgetReadyMessage({
          clientName: currentBudget.client.name,
          studioName,
          service: serviceLabel[service] || "Serviço",
          bodyPlacement:
            getBodyPlacementLabel(bodyPlacement) || "Não informado",
          price: formatCurrency(budget.price),
        }),
      });
    }

    return {
      status: StatusServer.success,
      message: "Orçamento atualizado com sucesso",
    };
  } catch (error) {
    console.error("Error updating budget", error);
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function sendBudgetToClient(
  userId: string,
  budgetId: string,
): Promise<ResponseServerAction> {
  try {
    const budgetDoc = await db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.budgets)
      .doc(budgetId)
      .get();

    if (!budgetDoc.exists) {
      return {
        status: StatusServer.error,
        message: "Orçamento não encontrado",
      };
    }

    const budget = budgetDoc.data() as Budget;

    if (!budget.price || budget.price <= 0) {
      return {
        status: StatusServer.error,
        message: "Defina o preço antes de enviar o orçamento pelo WhatsApp",
      };
    }

    const studioDoc = await db.collection(Collections.users).doc(userId).get();
    const studioName = studioDoc.data()?.studio?.name;

    const result = await sendWhatsappMessage({
      studioId: userId,
      number: budget.client.phone,
      text: buildBudgetReadyMessage({
        clientName: budget.client.name,
        studioName,
        service: serviceLabel[budget.service] || "Serviço",
        bodyPlacement:
          getBodyPlacementLabel(budget.bodyPlacement) || "Não informado",
        price: formatCurrency(budget.price),
      }),
    });

    if (result.status === StatusServer.error) {
      return result;
    }

    return {
      status: StatusServer.success,
      message: "Orçamento enviado no WhatsApp com sucesso",
    };
  } catch (error) {
    console.error("Error sending budget to WhatsApp", error);
    const err = error as Error;

    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function cancelBudget(
  userId: string,
  budgetId: string,
): Promise<ResponseServerAction> {
  try {
    const budgetRef = db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.budgets)
      .doc(budgetId);

    const budgetDoc = await budgetRef.get();
    if (!budgetDoc.exists) {
      return {
        status: StatusServer.error,
        message: "Orçamento não encontrado",
      };
    }

    const budget = budgetDoc.data() as Budget;

    await budgetRef.update({
      status: "canceled",
      updatedAt: firestore.Timestamp.now(),
    });

    await sendBudgetCancelWhatsappMessage(userId, budget);

    return {
      status: StatusServer.success,
      message: "Orçamento cancelado com sucesso",
    };
  } catch (error) {
    console.error("Error canceling budget", error);
    const err = error as Error;

    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function updateBudgetStatus(
  userId: string,
  budgetId: string,
  status: BudgetStatus,
): Promise<ResponseServerAction> {
  try {
    const budgetRef = db
      .collection(Collections.users)
      .doc(userId)
      .collection(Collections.budgets)
      .doc(budgetId);

    const budgetDoc = await budgetRef.get();
    if (!budgetDoc.exists) {
      return {
        status: StatusServer.error,
        message: "Orçamento não encontrado",
      };
    }

    const budget = budgetDoc.data() as Budget;

    await budgetRef.update({
      status,
      updatedAt: firestore.Timestamp.now(),
    });

    if (status === "canceled") {
      await sendBudgetCancelWhatsappMessage(userId, budget);
    }

    return {
      status: StatusServer.success,
      message: "Status do orçamento atualizado com sucesso",
    };
  } catch (error) {
    console.error("Error updating budget status", error);
    const err = error as Error;

    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}
