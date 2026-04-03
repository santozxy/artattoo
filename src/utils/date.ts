import { differenceInDays, differenceInHours } from "date-fns";
import { format, formatInTimeZone } from "date-fns-tz";
import { ptBR } from "date-fns/locale";

const TIMEZONE = "America/Sao_Paulo";

export const monthShortNames = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
] as const;

export const monthFullNames = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
] as const;

export function formatDate(
  dateStr?: string | Date | null,
  format = "dd/MM/yyyy",
) {
  if (!dateStr) return "N/A";
  return formatInTimeZone(dateStr, TIMEZONE, format, {
    locale: ptBR,
  });
}

export function validateDate(value?: string): string | boolean {
  if (!value) return true; // campo opcional

  const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
  const match = value.match(regex);

  if (!match) return "Data inválida.";

  const day = Number(match[1]);
  const month = Number(match[2]) - 1;
  const year = Number(match[3]);

  const date = new Date(year, month, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month ||
    date.getDate() !== day
  ) {
    return "Data inválida.";
  }

  return true;
}

const now = new Date();

export const startOfDay = new Date(
  now.getFullYear(),
  now.getMonth(),
  now.getDate(),
  0,
  0,
  0,
  0,
);
export const endOfDay = new Date(
  now.getFullYear(),
  now.getMonth(),
  now.getDate(),
  23,
  59,
  59,
  999,
);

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

export function generateYears(reference: number, difference: number) {
  const years = [];
  for (let i = 0; i <= difference; i++) {
    years.push((reference + i).toString());
  }
  return years;
}
