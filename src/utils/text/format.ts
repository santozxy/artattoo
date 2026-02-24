import { differenceInDays, differenceInHours, format } from "date-fns";
import { ptBR } from "date-fns/locale";

export function formatCurrency(value?: number | string): string {
  if (!value) return "R$ 0,00";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(value));
}

export function formatDifferenceDate(date: Date | null) {
  if (!date) return "Nenhum reserva ";

  if (differenceInHours(new Date(), date) < 24) {
    return `${differenceInHours(new Date(), date)} hora(s) atrás`;
  }
  if (differenceInDays(new Date(), date) < 30) {
    return `${differenceInDays(new Date(), date)} dia(s) atrás`;
  }

  if (differenceInDays(new Date(), date) >= 30) {
    const months = Math.floor(differenceInDays(new Date(), date) / 30);
    return `${months} mês(es) atrás`;
  }

  return format(date, "dd 'de' MMM 'de' yyyy", { locale: ptBR });
}

export function correctionObject(values: Record<string, string | number>) {
  const object: Record<string, string | number> = {};
  Object.entries(values).forEach(([key, value]) => {
    object[key] = isNaN(Number(value)) ? value : Number(value);
  });
  return object;
}

export function separateWords(value: string, quantity: number): string {
  return value.split(" ").slice(0, quantity).join(" ");
}

export function getFirstAndLastName(name?: string) {
  if (!name) return "";
  const names = name.split(" ");
  const firstName = names[0];
  const lastName = names[names.length - 1];
  const concat =
    firstName === lastName ? firstName : `${firstName} ${lastName}`.trim();

  return concat;
}

export const formatUpperFromLowerUpper = (value: string): string => {
  if (!value) return "";
  return value
    .toLowerCase()
    .split(" ")
    .map((palavra) => palavra.charAt(0).toUpperCase() + palavra.slice(1))
    .join(" ");
};

export const getPercentage = (value: number, total: number): string => {
  if (total === 0) return "0%";
  const percentage = (value / total) * 100;
  return `${percentage.toFixed(2)}%`;
};

export const cleanPhoneNumber = (phone: string): string => {
  // Remove todos os caracteres que não sejam dígitos
  const cleaned = phone.replace(/\D/g, "");

  if (!cleaned.startsWith("55") && cleaned.length >= 10) {
    return "55" + cleaned;
  }
  return cleaned;
};

export function getUserInitials(fullName: string): string {
  const names = fullName.trim().split(" ");

  if (names.length > 1) {
    return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
  }

  return names[0].substring(0, 2).toUpperCase();
}
