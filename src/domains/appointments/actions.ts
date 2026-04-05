"use server";

import { ResponseServerAction, StatusServer } from "@/api/types";
import { validateMonthlyLimit } from "@/domains/limits/server";
import { env } from "@/env";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { formatDate } from "@/utils/date";
import {
  buildAppointmentCancelMessage,
  buildAppointmentConfirmationMessage,
  buildAppointmentReviewRequestMessage,
  buildAppointmentUpdateMessage,
} from "@/utils/evolution-api";
import { timestampToDate } from "@/utils/firebase";
import { Service, serviceLabel } from "@/utils/services";
import { getClientById } from "../clients/server";
import { Client } from "../clients/types";
import { sendWhatsappMessage } from "../evolution-api/actions";
import { getUser } from "../user/server";
import {
  Appointment,
  AppointmentStatus,
  CreateAppointment,
  CreateAppointmentFirestore,
  UpdateAppointment,
} from "./types";

interface ClientAppointmentSummary {
  id: string;
  status: AppointmentStatus;
  service: Service;
  date: Date;
  price: number;
}

async function upsertClientAppointmentSummary(
  studioId: string,
  clientId: string,
  summary: ClientAppointmentSummary,
) {
  const clientRef = db
    .collection(Collections.users)
    .doc(studioId)
    .collection(Collections.clients)
    .doc(clientId);

  const clientDoc = await clientRef.get();
  if (!clientDoc.exists) return;

  const clientData = clientDoc.data();
  const currentAppointments = Array.isArray(clientData?.appointments)
    ? (clientData.appointments as Array<Record<string, unknown>>)
    : [];

  const nextAppointments = [
    ...currentAppointments.filter((item) => item.id !== summary.id),
    {
      id: summary.id,
      status: summary.status,
      service: summary.service,
      date: firestore.Timestamp.fromDate(summary.date),
      price: summary.price,
    },
  ];

  await clientRef.update({
    appointments: nextAppointments,
    updatedAt: firestore.Timestamp.now(),
  });
}

async function removeClientAppointmentSummary(
  studioId: string,
  clientId: string,
  appointmentId: string,
) {
  const clientRef = db
    .collection(Collections.users)
    .doc(studioId)
    .collection(Collections.clients)
    .doc(clientId);

  const clientDoc = await clientRef.get();
  if (!clientDoc.exists) return;

  const clientData = clientDoc.data() as Client;
  const currentAppointments = clientData.appointments || [];

  const nextAppointments = currentAppointments.filter(
    (item) => item.id !== appointmentId,
  );

  await clientRef.update({
    appointments: nextAppointments,
    updatedAt: firestore.Timestamp.now(),
  });
}

export async function createAppointment(
  appointment: CreateAppointment,
): Promise<ResponseServerAction<{ id: string }>> {
  const user = await getUser();
  if (!user) {
    return {
      status: StatusServer.error,
      message: "Usuário não autenticado",
    };
  }

  if (!appointment.service) {
    return {
      status: StatusServer.error,
      message: "O serviço é obrigatório",
    };
  }

  try {
    await validateMonthlyLimit(user.id, "appointments");
    const client = await getClientById(user.id, appointment.clientId);
    if (!client) {
      return {
        status: StatusServer.error,
        message: "Cliente não encontrado",
      };
    }

    const body: CreateAppointmentFirestore = {
      status: "scheduled",
      budgetId: appointment.budgetId || null,
      service: appointment.service as Service,
      bodyPlacement: appointment.bodyPlacement || null,
      referenceImages: appointment.referenceImages || [],
      size: appointment.size,
      description: appointment.description || null,
      notes: appointment.notes || null,
      price: appointment.price || null,
      client: {
        id: client.id,
        name: client.name,
        email: client.email,
        phone: client.phone,
      },
      date: firestore.Timestamp.fromDate(appointment.date),
      completedAt: null,
      createdAt: firestore.Timestamp.now(),
      updatedAt: firestore.Timestamp.now(),
    };

    const appointmentRef = db
      .collection(Collections.users)
      .doc(user.id)
      .collection(Collections.appointments)
      .doc();

    const batch = db.batch();
    batch.set(appointmentRef, body);

    if (appointment.budgetId) {
      const budgetRef = db
        .collection(Collections.users)
        .doc(user.id)
        .collection(Collections.budgets)
        .doc(appointment.budgetId);

      batch.update(budgetRef, {
        status: "scheduled",
        updatedAt: firestore.Timestamp.now(),
      });
    }

    await batch.commit();

    await upsertClientAppointmentSummary(user.id, client.id, {
      id: appointmentRef.id,
      status: "scheduled",
      service: appointment.service,
      date: appointment.date,
      price: appointment.price || 0,
    });

    sendWhatsappMessage({
      studioId: user.id,
      automation: "newAppointment",
      number: client.phone,
      text: buildAppointmentConfirmationMessage({
        client: client.name,
        studio: user.studio.name,
        service: serviceLabel[appointment.service || ""],
        date: formatDate(appointment.date, "PPPP 'às' p"),
      }),
    });

    return {
      status: StatusServer.success,
      message: "Agendamento criado com sucesso",
      data: {
        id: appointmentRef.id,
      },
    };
  } catch (error) {
    console.error("Error creating appointment", error);
    const err = error as Error;

    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function updateAppointment(
  studioId: string,
  appointmentId: string,
  appointment: UpdateAppointment,
): Promise<ResponseServerAction> {
  try {
    const appointmentRef = db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.appointments)
      .doc(appointmentId);

    const appointmentDoc = await appointmentRef.get();
    if (!appointmentDoc.exists) {
      return {
        status: StatusServer.error,
        message: "Agendamento não encontrado",
      };
    }

    const currentData = appointmentDoc.data() as Appointment;
    if (!currentData) {
      return {
        status: StatusServer.error,
        message: "Dados do agendamento inválidos",
      };
    }

    const currentClientId = currentData.client.id || null;
    const currentService = currentData.service;
    const currentStatus = currentData.status;
    const currentPrice = currentData.price || 0;
    const currentDate = timestampToDate(currentData.date) ?? new Date();

    const body: Record<string, unknown> = {
      updatedAt: firestore.Timestamp.now(),
    };

    if (appointment.clientId) {
      const client = await getClientById(studioId, appointment.clientId);
      if (!client) {
        return {
          status: StatusServer.error,
          message: "Cliente não encontrado",
        };
      }

      body.client = {
        id: client.id,
        name: client.name,
        email: client.email,
        phone: client.phone,
      };
    }

    if (appointment.date) {
      body.date = firestore.Timestamp.fromDate(appointment.date);
    }

    if (appointment.completedAt !== undefined) {
      body.completedAt = appointment.completedAt
        ? firestore.Timestamp.fromDate(appointment.completedAt)
        : null;
    }

    if (appointment.status) {
      body.status = appointment.status;
      if (
        appointment.status === "completed" &&
        appointment.completedAt === undefined
      ) {
        body.completedAt = firestore.Timestamp.now();
      }

      if (
        appointment.status !== "completed" &&
        appointment.completedAt === undefined
      ) {
        body.completedAt = null;
      }
    }

    if (appointment.budgetId !== undefined)
      body.budgetId = appointment.budgetId;
    if (appointment.service !== undefined) body.service = appointment.service;
    if (appointment.bodyPlacement !== undefined) {
      body.bodyPlacement = appointment.bodyPlacement;
    }
    if (appointment.referenceImages !== undefined) {
      body.referenceImages = appointment.referenceImages;
    }
    if (appointment.size !== undefined) body.size = appointment.size;
    if (appointment.description !== undefined) {
      body.description = appointment.description;
    }
    if (appointment.notes !== undefined) body.notes = appointment.notes;
    if (appointment.price !== undefined) body.price = appointment.price;

    await appointmentRef.update(body);

    const nextClientId = appointment.clientId || currentClientId;
    const nextService =
      appointment.service !== undefined ? appointment.service : currentService;
    const nextStatus = appointment.status || currentStatus;
    const nextDate = appointment.date || currentDate;
    const nextPrice =
      appointment.price !== undefined ? appointment.price || 0 : currentPrice;

    // Verifica se houve mudança relevante para notificar o cliente (data/horário)
    const dateChanged =
      appointment.date && currentDate.getTime() !== appointment.date.getTime();

    if (dateChanged) {
      const user = await getUser();
      const clientPhone =
        (body.client as { phone?: string })?.phone || currentData.client.phone;

      if (clientPhone && user?.studio?.name) {
        await sendWhatsappMessage({
          studioId,
          automation: "updateAppointment",
          number: clientPhone,
          text: buildAppointmentUpdateMessage({
            client:
              (body.client as { name?: string })?.name ||
              currentData.client.name,
            studio: user.studio.name,
            service: serviceLabel[nextService] || "Serviço",
            date: formatDate(nextDate, "PPPp"),
          }),
        });
      }
    }

    if (currentClientId && nextClientId && currentClientId !== nextClientId) {
      await removeClientAppointmentSummary(
        studioId,
        currentClientId,
        appointmentId,
      );
      await upsertClientAppointmentSummary(studioId, nextClientId, {
        id: appointmentId,
        status: nextStatus,
        service: nextService,
        date: nextDate,
        price: nextPrice,
      });
    } else if (nextClientId) {
      await upsertClientAppointmentSummary(studioId, nextClientId, {
        id: appointmentId,
        status: nextStatus,
        service: nextService,
        date: nextDate,
        price: nextPrice,
      });
    }

    return {
      status: StatusServer.success,
      message: "Agendamento atualizado com sucesso",
    };
  } catch (error) {
    console.error("Error updating appointment", error);
    const err = error as Error;

    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function deleteAppointment(
  studioId: string,
  appointmentId: string,
): Promise<ResponseServerAction> {
  try {
    const appointmentRef = db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.appointments)
      .doc(appointmentId);

    const appointmentDoc = await appointmentRef.get();
    if (!appointmentDoc.exists) {
      return {
        status: StatusServer.error,
        message: "Agendamento não encontrado",
      };
    }

    const appointment = appointmentDoc.data() as Appointment;
    const clientId = appointment.client.id || null;
    const budgetId = appointment.budgetId || null;

    const batch = db.batch();
    batch.delete(appointmentRef);

    if (budgetId) {
      const budgetRef = db
        .collection(Collections.users)
        .doc(studioId)
        .collection(Collections.budgets)
        .doc(budgetId);

      batch.update(budgetRef, {
        status: "quoted",
        updatedAt: firestore.Timestamp.now(),
      });
    }

    await batch.commit();

    if (clientId) {
      await removeClientAppointmentSummary(studioId, clientId, appointmentId);
    }

    return {
      status: StatusServer.success,
      message: "Agendamento removido com sucesso",
    };
  } catch (error) {
    console.error("Error deleting appointment", error);
    const err = error as Error;

    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function updateAppointmentStatus(
  studioId: string,
  appointmentId: string,
  status: AppointmentStatus,
): Promise<ResponseServerAction> {
  try {
    const appointmentRef = db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.appointments)
      .doc(appointmentId);

    const appointmentDoc = await appointmentRef.get();
    if (!appointmentDoc.exists) {
      return {
        status: StatusServer.error,
        message: "Agendamento não encontrado",
      };
    }

    const appointmentData = appointmentDoc.data() as Appointment;
    const budgetId = appointmentData?.budgetId || null;

    const body: Record<string, unknown> = {
      status,
      updatedAt: firestore.Timestamp.now(),
    };

    if (status === "completed") {
      body.completedAt = firestore.Timestamp.now();
    }

    if (status !== "completed") {
      body.completedAt = null;
    }

    const batch = db.batch();
    batch.update(appointmentRef, body);

    if (status === "canceled" && budgetId) {
      const budgetRef = db
        .collection(Collections.users)
        .doc(studioId)
        .collection(Collections.budgets)
        .doc(budgetId);

      batch.update(budgetRef, {
        status: "quoted",
        updatedAt: firestore.Timestamp.now(),
      });
    }

    if (status === "completed" && budgetId) {
      const budgetRef = db
        .collection(Collections.users)
        .doc(studioId)
        .collection(Collections.budgets)
        .doc(budgetId);

      batch.update(budgetRef, {
        status: "completed",
        updatedAt: firestore.Timestamp.now(),
      });
    }

    await batch.commit();

    const clientId = appointmentData?.client?.id;
    if (clientId) {
      await upsertClientAppointmentSummary(studioId, clientId, {
        id: appointmentId,
        status,
        service: appointmentData.service,
        date: timestampToDate(appointmentData.date) ?? new Date(),
        price: appointmentData.price || 0,
      });
    }

    if (status === "canceled") {
      const user = await getUser();
      const appointmentDate =
        timestampToDate(appointmentData?.date) ?? new Date();
      const clientPhone = appointmentData?.client?.phone;
      const clientName = appointmentData?.client?.name;
      const appointmentService = appointmentData?.service;

      if (
        clientPhone &&
        clientName &&
        user?.studio?.name &&
        appointmentService
      ) {
        await sendWhatsappMessage({
          studioId,
          automation: "cancelAppointment",
          number: clientPhone,
          text: buildAppointmentCancelMessage({
            client: clientName,
            studio: user.studio.name,
            service: serviceLabel[appointmentService] || "Serviço",
            date: formatDate(appointmentDate, "PPPp"),
          }),
        });
      }
    }

    if (status === "completed") {
      const user = await getUser();
      const clientPhone = appointmentData?.client?.phone;
      const clientName = appointmentData?.client?.name;

      if (clientPhone && clientName && user?.studio?.name && user?.studio?.slug) {
        const appUrl = env.NEXT_PUBLIC_BASE_URL.replace(/\/$/, "");
        const reviewUrl = `${appUrl}/${user.studio.slug}/review/${encodeURIComponent(appointmentId)}`;

        await sendWhatsappMessage({
          studioId,
          automation: "appointmentReview",
          number: clientPhone,
          text: buildAppointmentReviewRequestMessage({
            client: clientName,
            studio: user.studio.name,
            reviewUrl,
          }),
        });
      }
    }

    return {
      status: StatusServer.success,
      message: "Status do agendamento atualizado com sucesso",
    };
  } catch (error) {
    console.error("Error updating appointment status", error);
    const err = error as Error;

    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}
