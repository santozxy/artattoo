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

export interface SendStudioWhatsappMessageInput {
  studioId: string;
  number: string;
  text: string;
  delay?: number;
}

export interface SendStudioWhatsappAutomationMessageInput extends SendStudioWhatsappMessageInput {
  automation: WhatsappAutomationKey;
}

export interface SendStudioWhatsappMessageResult {
  sent: boolean;
  reason?:
    | "feature-locked"
    | "studio-not-found"
    | "instance-missing"
    | "phone-invalid"
    | "text-invalid"
    | "instance-not-connected"
    | "automation-disabled"
    | "send-failed";
}

export interface StudioWhatsappData {
  instance: string;
  settings: WhatsappAutomationSettings;
}
