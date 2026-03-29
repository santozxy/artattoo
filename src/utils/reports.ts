import { Appointment } from "@/domains/appointments/types";
import { Expense } from "@/domains/expenses/types";
import {
    ReportFilters,
    ReportMonthlyPoint,
    ReportMovement,
} from "@/domains/reports/types";

const monthLabels = [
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
];

export function normalizeFilters(filters: ReportFilters): ReportFilters {
  const normalizedYear = Number.isFinite(filters.year)
    ? filters.year
    : new Date().getFullYear();

  if (filters.month === "all") {
    return {
      year: normalizedYear,
      month: "all",
    };
  }

  const normalizedMonth = Math.min(12, Math.max(1, Number(filters.month) || 1));

  return {
    year: normalizedYear,
    month: normalizedMonth,
  };
}

export function isDateInPeriod(date: Date, filters: ReportFilters) {
  if (date.getFullYear() !== filters.year) {
    return false;
  }

  if (filters.month === "all") {
    return true;
  }

  return date.getMonth() + 1 === filters.month;
}

export function getPeriodLabel(filters: ReportFilters) {
  if (filters.month === "all") {
    return `Ano de ${filters.year}`;
  }

  return `${monthLabels[filters.month - 1]} de ${filters.year}`;
}

export function buildMonthly(
  appointments: Appointment[],
  expenses: Expense[],
  filters: ReportFilters,
): ReportMonthlyPoint[] {
  const monthIndexes =
    filters.month === "all"
      ? Array.from({ length: 12 }, (_, i) => i)
      : [filters.month - 1];

  return monthIndexes.map((monthIndex) => {
    const revenue = appointments
      .filter(
        (appointment) =>
          appointment.status === "completed" &&
          appointment.date.getMonth() === monthIndex,
      )
      .reduce((acc, appointment) => acc + (appointment.price ?? 0), 0);

    const expensesTotal = expenses
      .filter((expense) => expense.date.getMonth() === monthIndex)
      .reduce((acc, expense) => acc + expense.amount, 0);

    return {
      monthIndex,
      monthLabel: monthLabels[monthIndex],
      revenue,
      expenses: expensesTotal,
      profit: revenue - expensesTotal,
    };
  });
}

export function buildMovements(
  appointments: Appointment[],
  expenses: Expense[],
): ReportMovement[] {
  const appointmentRows: ReportMovement[] = appointments.map((appointment) => ({
    id: `appointment-${appointment.id}`,
    date: appointment.date,
    type: "appointment",
    description: appointment.service
      ? `Sessão ${appointment.service}`
      : "Sessão agendada",
    client: appointment.client.name,
    status: appointment.status,
    amount: appointment.price ?? 0,
  }));

  const expenseRows: ReportMovement[] = expenses.map((expense) => ({
    id: `expense-${expense.id}`,
    date: expense.date,
    type: "expense",
    description: expense.name,
    client: "-",
    status: expense.type,
    amount: expense.amount * -1,
  }));

  return [...appointmentRows, ...expenseRows]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 300);
}

export function getFileSuffix(filters: ReportFilters) {
  if (filters.month === "all") {
    return `${filters.year}`;
  }

  return `${filters.year}_${String(filters.month).padStart(2, "0")}`;
}

export function getMovementStatusLabel(status: string) {
  const dictionary: Record<string, string> = {
    scheduled: "Agendado",
    completed: "Concluído",
    canceled: "Cancelado",
    fixed: "Fixa",
    variable: "Variável",
  };

  return dictionary[status] ?? status;
}
