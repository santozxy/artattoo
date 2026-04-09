export type EvolutionConnectionState = "connecting" | "open" | "close";

export interface EvolutionCreateInstancePayload {
  instanceName: string;
  qrcode: boolean;
  integration: "WHATSAPP-BAILEYS";
}

export interface EvolutionCreateInstanceResponse {
  instance?: {
    instanceName?: string;
  };
  [key: string]: unknown;
}

export interface EvolutionConnectQrCode {
  pairingCode: string | null;
  code: string | null;
  base64: string | null;
  count: number;
}

export interface EvolutionConnection {
  instance: {
    instanceName: string;
    state: EvolutionConnectionState;
  };
}

export interface EvolutionSendTextPayload {
  number: string;
  text: string;
  delay?: number;
}

export interface EvolutionSendTextResponse {
  [key: string]: unknown;
}

import { WhatsappConfig } from "../whatsapp/types";

export type WhatsappAutomationKey = keyof WhatsappConfig;

export interface WhatsappAutomationStatus {
  instance: string;
  state: "connecting" | "open" | "close";
  connected: boolean;
  qrCode: string | null;
  pairingCode: string | null;
  settings: WhatsappConfig;
}

export interface SendWhatsappMessageInput {
  studioId: string;
  number: string;
  text: string;
  automation?: WhatsappAutomationKey;
}

// Chat types
export interface EvolutionChat {
  id: string;
  remoteJid?: string;
  name?: string;
  pushName?: string;
  profilePicUrl?: string;
  unreadMessages?: number;
  lastMsgTimestamp?: number;
  lastMsgContent?: string;
  labels?: string[];
}

export interface EvolutionContact {
  id: string;
  remoteJid: string;
  pushName?: string;
  profilePicUrl?: string;
  owner?: string;
}

export interface EvolutionMessageKey {
  remoteJid: string;
  fromMe: boolean;
  id: string;
  participant?: string;
}

export interface EvolutionMessage {
  key: EvolutionMessageKey;
  pushName?: string;
  messageType?: string;
  message?: {
    conversation?: string;
    extendedTextMessage?: {
      text?: string;
    };
    imageMessage?: {
      caption?: string;
      url?: string;
    };
    audioMessage?: {
      url?: string;
    };
    videoMessage?: {
      caption?: string;
      url?: string;
    };
    documentMessage?: {
      fileName?: string;
      url?: string;
    };
  };
  contextInfo?: {
    quotedMessage?: EvolutionMessage;
  };
  messageTimestamp?: number | string;
  status?: string;
}

export interface EvolutionSendMessageResponse {
  key: EvolutionMessageKey;
  message: {
    extendedTextMessage?: {
      text: string;
    };
  };
  messageTimestamp: string;
  status: string;
}

export interface FindChatsResponse {
  chats: EvolutionChat[];
}

export interface FindMessagesPayload {
  where: {
    key: {
      remoteJid: string;
    };
  };
}

export interface FindContactsPayload {
  where?: {
    id?: string;
  };
}
