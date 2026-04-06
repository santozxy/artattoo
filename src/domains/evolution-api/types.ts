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

export interface EvolutionConnection{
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
  newBudgetCreated: boolean;
  budgetPriceDefined: boolean;
  cancelBudget: boolean;
  updateAppointment: boolean;
  cancelAppointment: boolean;
  appointmentReview: boolean;
}

export type WhatsappAutomationKey = keyof WhatsappAutomationSettings;

export interface WhatsappAutomationStatus {
  instance: string;
  state: "connecting" | "open" | "close";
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
