"use server";
import { ResponseServerAction, StatusServer } from "@/api/types";
import { db, firestore } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { CreateClient, UpdateClient } from "./types";

export async function createClient(
  companyId: string,
  client: CreateClient,
): Promise<ResponseServerAction<{ clientId: string }>> {
  try {
    const clientsRef = await db
      .collection(Collections.users)
      .doc(companyId)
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
      .doc(companyId)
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
  companyId: string,
  client: CreateClient,
): Promise<ResponseServerAction<{ clientId: string }>> {
  try {
    const clientsRef = await db
      .collection(Collections.users)
      .doc(companyId)
      .collection(Collections.clients)
      .where("phone", "==", client.phone)
      .get();

    if (!clientsRef.empty) {
      const clientExist = clientsRef.docs[0].data();
      const name =
        client.name === clientExist.name ? clientExist.name : client.name;

      await db
        .collection(Collections.users)
        .doc(companyId)
        .collection(Collections.clients)
        .doc(clientsRef.docs[0].id)
        .update({
          phone: client.phone,
          name,
        });
      return {
        status: StatusServer.empty,
        message: "",
        data: {
          clientId: clientsRef.docs[0].id,
        },
      };
    }

    if (clientsRef.empty) {
      const body = {
        ...client,
        createdAt: firestore.Timestamp.now(),
      };
      const docRef = await db
        .collection(Collections.users)
        .doc(companyId)
        .collection(Collections.clients)
        .add(body);

      return {
        status: StatusServer.empty,
        message: "",
        data: {
          clientId: docRef.id,
        },
      };
    }

    return {
      status: StatusServer.empty,
      message: "",
      data: {
        clientId: clientsRef.docs[0].id,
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

export async function updateClient(
  companyId: string,
  clientId: string,
  client: UpdateClient,
): Promise<ResponseServerAction> {
  try {
    const clientsRef = await db
      .collection(Collections.users)
      .doc(companyId)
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
      .doc(companyId)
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
  companyId: string,
  clientId: string,
): Promise<ResponseServerAction> {
  try {
    await db
      .collection(Collections.users)
      .doc(companyId)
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
