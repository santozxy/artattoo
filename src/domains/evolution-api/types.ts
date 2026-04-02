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

export interface EvolutionConnectInstanceResponse {
  pairingCode: string | null;
  code: string | null;
  base64: string | null;
  count: number;
}

export interface EvolutionConnectionStateResponse {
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

export interface WhatsappAutomationSettings {
  newAppointment: boolean;
  newBudget: boolean;
}

export type WhatsappAutomationKey = keyof WhatsappAutomationSettings;

export interface WhatsappAutomationStatus {
  instance: string;
  state: EvolutionConnectionState;
  connected: boolean;
  qrCode: string | null;
  pairingCode: string | null;
  settings: WhatsappAutomationSettings;
}

export interface SendWhatsappMessageInput {
  studioId: string;
  number: string;
  text: string;
  automation?: WhatsappAutomationKey;
}
