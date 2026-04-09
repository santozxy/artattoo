"use client";

import { fetchClientEvolutionApi } from "@/lib/evolution/client";
import {
  EvolutionChat,
  EvolutionConnection,
  EvolutionContact,
  EvolutionMessage,
  EvolutionSendMessageResponse,
  FindContactsPayload,
  FindMessagesPayload,
} from "./types";

export async function getEvolutionConnection(instanceName: string) {
  const response = await fetchClientEvolutionApi<EvolutionConnection>(
    `/instance/connectionState/${instanceName}`,
    {
      method: "GET",
    },
  );
  return response.instance;
}

export async function getEvolutionChats(instanceName: string) {
  const response = await fetchClientEvolutionApi<EvolutionChat[]>(
    `/chat/findChats/${instanceName}`,
    {
      method: "POST",
      body: {},
    },
  );
  return response || [];
}

export async function getEvolutionContacts(
  instanceName: string,
  payload?: FindContactsPayload,
) {
  const response = await fetchClientEvolutionApi<EvolutionContact[]>(
    `/chat/findContacts/${instanceName}`,
    {
      method: "POST",
      body: payload || {},
    },
  );
  return response || [];
}

export async function getEvolutionMessages(
  instanceName: string,
  remoteJid: string,
) {
  const payload: FindMessagesPayload = {
    where: {
      key: {
        remoteJid,
      },
    },
  };

  const response = await fetchClientEvolutionApi<EvolutionMessage[]>(
    `/chat/findMessages/${instanceName}`,
    {
      method: "POST",
      body: payload,
    },
  );
  return response || [];
}

export async function sendEvolutionTextMessage(
  instanceName: string,
  number: string,
  text: string,
) {
  const response = await fetchClientEvolutionApi<EvolutionSendMessageResponse>(
    `/message/sendText/${instanceName}`,
    {
      method: "POST",
      body: {
        number,
        text,
      },
    },
  );
  return response;
}
