import { EvolutionConnectionState } from "@/domains/evolution/types";
import { WhatsappConfig } from "@/domains/whatsapp/types";

interface PublicBudgetMessageInput {
  clientName: string;
  studioName: string;
}

interface BudgetReadyMessageInput {
  clientName: string;
  studioName: string;
  service: string;
  bodyPlacement: string;
  price: string;
}

interface BudgetCancelMessageInput {
  client: string;
  studio: string;
  service: string;
  bodyPlacement: string;
  price?: string | null;
}

interface AppointmentConfirmationMessageInput {
  client: string;
  studio: string;
  service: string;
  date: string;
}

interface AppointmentUpdateMessageInput {
  client: string;
  studio: string;
  service: string;
  date: string;
}

interface AppointmentCancelMessageInput {
  client: string;
  studio: string;
  service: string;
  date: string;
}

interface AppointmentReviewRequestMessageInput {
  client: string;
  studio: string;
  reviewUrl: string;
}

export function normalizeEvolutionConnectionState(
  state: string | undefined,
): EvolutionConnectionState {
  if (state === "open" || state === "connecting" || state === "close") {
    return state;
  }

  return "close";
}

export function isEvolutionInstanceAlreadyExists(message: string) {
  return /already|exists|existente|existe|duplic/i.test(message);
}

export function isEvolutionInstanceNotFound(message: string) {
  return /\b404\b|not\s*found|nao\s*encontrad|não\s*encontrad|instance\s*not\s*found|instan(cia|ce).*(nao|não|not)/i.test(
    message,
  );
}

export function getEvolutionErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "object" && error && "message" in error) {
    const message = (error as { message?: unknown }).message;
    return typeof message === "string"
      ? message
      : "Erro ao integrar com WhatsApp";
  }

  return "Erro ao integrar com WhatsApp";
}

export function buildPublicBudgetReceivedMessage(
  input: PublicBudgetMessageInput,
) {
  return [
    `Olá, ${input.clientName}! 👋`,
    "",
    `Recebemos seu orçamento no estúdio ${input.studioName} 🖤`,
    "",
    "✨ Obrigado pelo interesse no nosso trabalho!",
    "Em breve entraremos em contato para alinhar os próximos passos.",
    "",
    "Se quiser adiantar alguma informação, é só responder por aqui 💬",
  ].join("\n");
}

export function buildBudgetReadyMessage(input: BudgetReadyMessageInput) {
  return [
    `Olá, ${input.clientName}! 👋`,
    "",
    `Seu orçamento no estúdio ${input.studioName} foi atualizado ✅`,
    "",
    "🧾 Resumo do orçamento:",
    `• Serviço: ${input.service}`,
    `• Local do corpo: ${input.bodyPlacement}`,
    `• Valor: ${input.price}`,
    "",
    "Se tiver dúvidas, seguimos o atendimento por aqui 💬",
  ].join("\n");
}

export function buildBudgetCancelMessage(input: BudgetCancelMessageInput) {
  return [
    `Olá, ${input.client}! 👋`,
    "",
    `Seu orçamento no estúdio ${input.studio} foi cancelado.`,
    "",
    "📌 Detalhes do orçamento cancelado:",
    `• Serviço: ${input.service}`,
    `• Local do corpo: ${input.bodyPlacement}`,
    ...(input.price ? [`• Valor: ${input.price}`] : []),
    "",
    "Se quiser continuar o atendimento, é só chamar por aqui 💬",
  ].join("\n");
}

export function buildAppointmentConfirmationMessage(
  input: AppointmentConfirmationMessageInput,
) {
  return [
    `Olá, ${input.client}! 👋`,
    "",
    `Seu agendamento no estúdio ${input.studio} está confirmado ✅`,
    "",
    "📌 Detalhes:",
    `• Serviço: ${input.service}`,
    `• Data e horário: ${input.date}`,
    "",
    "Nos vemos em breve! ✨",
    "Se precisar de algo, estou à disposição por aqui 💬",
  ].join("\n");
}

export function buildAppointmentUpdateMessage(
  input: AppointmentUpdateMessageInput,
) {
  return [
    `Olá, ${input.client}! 👋`,
    "",
    `Seu agendamento no estúdio ${input.studio} foi alterado 📝`,
    "",
    "📌 Novos detalhes:",
    `• Serviço: ${input.service}`,
    `• Data e horário: ${input.date}`,
    "",
    "Se tiver alguma dúvida, estou à disposição por aqui 💬",
  ].join("\n");
}

export function buildAppointmentCancelMessage(
  input: AppointmentCancelMessageInput,
) {
  return [
    `Olá, ${input.client}! 👋`,
    "",
    `Seu agendamento no estúdio ${input.studio} foi cancelado.`,
    "",
    "📌 Detalhes do agendamento cancelado:",
    `• Serviço: ${input.service}`,
    `• Data e horário: ${input.date}`,
    "",
    "Se quiser, podemos te ajudar a remarcar por aqui 💬",
  ].join("\n");
}

export function buildAppointmentReviewRequestMessage(
  input: AppointmentReviewRequestMessageInput,
) {
  return [
    `Olá, ${input.client}! 👋`,
    "",
    `Seu atendimento no estúdio ${input.studio} foi concluído com sucesso ✅`,
    "",
    "Sua opinião é muito importante para nós.",
    "Leva menos de 1 minuto para avaliar 👇",
    input.reviewUrl,
    "",
    "Obrigado pela confiança! 🖤",
  ].join("\n");
}

export const whatsappDefaultConfig: WhatsappConfig = {
  newAppointment: false,
  newBudgetCreated: false,
  budgetPriceDefined: false,
  cancelBudget: false,
  updateAppointment: false,
  cancelAppointment: false,
  appointmentReview: true,
};

export function getDefaultWhatsappConfig(): WhatsappConfig {
  return {
    newAppointment: false,
    newBudgetCreated: false,
    budgetPriceDefined: false,
    cancelBudget: false,
    updateAppointment: false,
    cancelAppointment: false,
    appointmentReview: true,
  };
}
