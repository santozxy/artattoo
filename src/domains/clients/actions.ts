"use server";
import { ResponseServerAction, StatusServer } from "@/api/types";
import { validateMonthlyLimit } from "@/domains/limits/server";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { CreateClient, UpdateClient } from "./types";

export async function createClient(
  studioId: string,
  client: CreateClient,
): Promise<ResponseServerAction<{ clientId: string }>> {
  try {
    await validateMonthlyLimit(studioId, "clients");

    const clientsRef = await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.clients)
      .where("phone", "==", client.phone)
      .get();

    if (!clientsRef.empty) {
      throw new Error("Um cliente com esse telefone já existe");
    }

    const body = {
      ...client,
      createdAt: firestore.Timestamp.now(),
    };
    const docRef = await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.clients)
      .add(body);

    return {
      status: StatusServer.success,
      message: "Cliente criado com sucesso",
      data: {
        clientId: docRef.id,
      },
    };
  } catch (error) {
    console.error("Error creating client", error);
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function createClientPublic(
  studioId: string,
  client: CreateClient,
): Promise<ResponseServerAction<{ id: string }>> {
  try {
    const clientsRef = await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.clients)
      .where("phone", "==", client.phone)
      .get();

    if (!clientsRef.empty) {
      const clientDoc = clientsRef.docs.map((doc) => {
        return {
          id: doc.id,
          ...doc.data(),
          ...client,
        };
      })[0];
      await db
        .collection(Collections.users)
        .doc(studioId)
        .collection(Collections.clients)
        .doc(clientsRef.docs[0].id)
        .update({
          ...clientDoc,
        });
      return {
        status: StatusServer.empty,
        message: "",
        data: {
          id: clientsRef.docs[0].id,
        },
      };
    }

    await validateMonthlyLimit(studioId, "clients");

    const body = {
      ...client,
      createdAt: firestore.Timestamp.now(),
    };
    const docRef = await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.clients)
      .add(body);

    return {
      status: StatusServer.empty,
      message: "",
      data: {
        id: docRef.id,
      },
    };
  } catch (error) {
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function updateClient(
  studioId: string,
  clientId: string,
  client: UpdateClient,
): Promise<ResponseServerAction> {
  try {
    const clientsRef = await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.clients)
      .where("phone", "==", client.phone)
      .get();

    const clients = clientsRef.docs.map((doc) => {
      return {
        id: doc.id,
        ...doc.data(),
      };
    });
    const hasClient = clients.find((c) => c.id !== clientId);
    if (hasClient) {
      throw new Error("Um cliente com esse cpf já existe");
    }

    const body = {
      ...client,
      updatedAt: firestore.Timestamp.now(),
    };

    await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.clients)
      .doc(clientId)
      .update(body);

    return {
      status: StatusServer.success,
      message: "Cliente atualizado com sucesso",
    };
  } catch (error) {
    console.error("Error updating client", error);
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}

export async function deleteClient(
  studioId: string,
  clientId: string,
): Promise<ResponseServerAction> {
  try {
    const hasAppointmentsRef = await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.appointments)
      .where("client.id", "==", clientId)
      .limit(1)
      .get();

    if (!hasAppointmentsRef.empty) {
      throw new Error(
        "Não é possível remover cliente com agendamentos vinculados",
      );
    }

    await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.clients)
      .doc(clientId)
      .delete();
    return {
      status: StatusServer.success,
      message: "Cliente deletado com sucesso",
    };
  } catch (error) {
    console.error("Error deleting client", error);
    const err = error as Error;
    return {
      status: StatusServer.error,
      message: err.message,
    };
  }
}
