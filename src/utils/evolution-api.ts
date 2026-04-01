import { EvolutionConnectionState } from "@/domains/evolution-api/types";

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

interface AppointmentConfirmationMessageInput {
  clientName: string;
  studioName: string;
  service: string;
  dateTime: string;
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

export function getWhatsappSendErrorMessage(reason?: string) {
  if (reason === "instance-not-connected") {
    return "WhatsApp não está conectado. Gere o QR Code na aba de WhatsApp.";
  }

  if (reason === "phone-invalid") {
    return "Telefone do cliente inválido para envio no WhatsApp.";
  }

  if (reason === "text-invalid") {
    return "Mensagem de WhatsApp inválida.";
  }

  if (reason === "studio-not-found") {
    return "Estúdio não encontrado para envio no WhatsApp.";
  }

  return "Não foi possível enviar mensagem no WhatsApp agora.";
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

export function buildAppointmentConfirmationMessage(
  input: AppointmentConfirmationMessageInput,
) {
  return [
    `Olá, ${input.clientName}! 👋`,
    "",
    `Seu agendamento no estúdio ${input.studioName} está confirmado ✅`,
    "",
    "📌 Detalhes:",
    `• Serviço: ${input.service}`,
    `• Data e horário: ${input.dateTime}`,
    "",
    "Nos vemos em breve! ✨",
    "Se precisar de algo, estou à disposição por aqui 💬",
  ].join("\n");
}
